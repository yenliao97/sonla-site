// POST /api/inquiry — receives the brief, checks it is from a person, emails it
// to the studio inbox, and (optionally) files it in Notion. Runs on demand on
// Cloudflare; everything else on the site stays static.
export const prerender = false;

import type { APIRoute } from 'astro';
import { getSecret, INQUIRY_FROM, INQUIRY_TO } from 'astro:env/server';

const RESEND_URL = 'https://api.resend.com/emails';
const TURNSTILE_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const NOTION_URL = 'https://api.notion.com/v1/pages';

type Brief = {
  name: string; company: string; email: string; needs: string[];
  budget: string; timeline: string; message: string; locale: string;
};

const clip = (v: unknown, n: number) => String(v ?? '').trim().slice(0, n);
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] as string));
const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);

async function readBody(request: Request) {
  const ct = request.headers.get('content-type') ?? '';
  const out: Record<string, string | string[]> = {};
  if (ct.includes('application/json')) {
    const j = (await request.json()) as Record<string, unknown>;
    for (const [k, v] of Object.entries(j)) out[k] = Array.isArray(v) ? v.map(String) : String(v ?? '');
    return out;
  }
  const fd = await request.formData();
  for (const k of new Set(fd.keys())) {
    const all = fd.getAll(k).map(String);
    out[k] = all.length > 1 ? all : (all[0] ?? '');
  }
  return out;
}

function toBrief(b: Record<string, string | string[]>): Brief {
  const needs = (Array.isArray(b.needs) ? b.needs : b.needs ? [b.needs] : []).map((s) => clip(s, 40)).slice(0, 12);
  return {
    name: clip(b.name, 120), company: clip(b.company, 160), email: clip(b.email, 200).toLowerCase(),
    needs, budget: clip(b.budget, 40), timeline: clip(b.timeline, 40), message: clip(b.message, 5000),
    locale: clip(b.locale, 5) === 'zh' ? 'zh' : 'en',
  };
}

async function verifyTurnstile(token: string, ip: string | null) {
  const secret = getSecret('TURNSTILE_SECRET_KEY');
  if (!secret) return true; // not configured: skip (local dev)
  if (!token) return false;
  // remoteip is deliberately not sent: dual-stack visitors can solve the
  // challenge over IPv6 and submit over IPv4, which then fails verification.
  const body = new URLSearchParams({ secret, response: token });
  void ip;
  const r = await fetch(TURNSTILE_URL, { method: 'POST', body });
  const j = (await r.json()) as { success?: boolean; 'error-codes'?: string[] };
  if (!j.success) console.error('[inquiry] turnstile rejected:', (j['error-codes'] ?? []).join(',') || 'no-codes');
  return !!j.success;
}

function render(b: Brief) {
  const rows: [string, string][] = [
    ['Name', b.name], ['Company', b.company || '—'], ['Email', b.email],
    ['Needs', b.needs.join(', ') || '—'], ['Budget', b.budget || '—'], ['Timeline', b.timeline || '—'],
    ['Language', b.locale === 'zh' ? '中文' : 'English'],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n') + `\n\nMessage:\n${b.message || '—'}\n`;
  const html =
    `<div style="font:15px/1.6 -apple-system,Helvetica,Arial,sans-serif;color:#242D51">` +
    `<h2 style="font-weight:500;margin:0 0 16px">New brief from ${esc(b.name)}</h2>` +
    `<table style="border-collapse:collapse">` +
    rows.map(([k, v]) => `<tr><td style="padding:4px 14px 4px 0;color:#7a7f95">${k}</td><td style="padding:4px 0">${esc(v)}</td></tr>`).join('') +
    `</table><p style="white-space:pre-wrap;margin:18px 0 0;padding-top:14px;border-top:1px solid #e3e0d8">${esc(b.message || '—')}</p></div>`;
  return { text, html };
}

async function sendEmail(b: Brief) {
  const key = getSecret('RESEND_API_KEY');
  if (!key) return { sent: false as const, reason: 'no-mailer' as const };
  const { text, html } = render(b);
  const r = await fetch(RESEND_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: INQUIRY_FROM, to: INQUIRY_TO, reply_to: b.email,
      subject: `New brief: ${b.name}${b.company ? ' · ' + b.company : ''}`, text, html,
    }),
  });
  if (!r.ok) {
    console.error('[inquiry] resend rejected:', r.status, (await r.text()).slice(0, 300));
    return { sent: false as const, reason: `resend-${r.status}` as const };
  }
  return { sent: true as const };
}

async function fileInNotion(b: Brief) {
  const token = getSecret('NOTION_TOKEN'), db = getSecret('NOTION_LEADS_DB');
  if (!token || !db) return false;
  const rt = (s: string) => [{ text: { content: s.slice(0, 1900) } }];
  const r = await fetch(NOTION_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'Notion-Version': '2022-06-28' },
    body: JSON.stringify({
      parent: { database_id: db },
      properties: {
        Name: { title: rt(b.name) },
        Email: { email: b.email },
        Company: { rich_text: rt(b.company) },
        Needs: { multi_select: b.needs.map((n) => ({ name: n })) },
        ...(b.budget ? { Budget: { select: { name: b.budget } } } : {}),
        ...(b.timeline ? { Timeline: { select: { name: b.timeline } } } : {}),
        Message: { rich_text: rt(b.message) },
        Language: { select: { name: b.locale === 'zh' ? '中文' : 'English' } },
        Received: { date: { start: new Date().toISOString() } },
        Status: { select: { name: 'New' } },
      },
    }),
  });
  return r.ok;
}

export const POST: APIRoute = async ({ request, clientAddress, redirect }) => {
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');
  const reply = (status: number, body: Record<string, unknown>, back?: string) =>
    wantsJson || !back
      ? new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })
      : redirect(`${back}${back.includes('?') ? '&' : '?'}${status < 300 ? 'sent=1' : 'error=1'}`, 303);

  let raw: Record<string, string | string[]>;
  try { raw = await readBody(request); } catch { return reply(400, { ok: false, error: 'bad-body' }); }
  const back = clip(raw.return, 120).startsWith('/') ? clip(raw.return, 120) : undefined;

  if (clip(raw.website, 10)) return reply(200, { ok: true, dropped: true }, back); // honeypot: pretend success
  const b = toBrief(raw);
  if (!b.name) return reply(400, { ok: false, error: 'name' }, back);
  if (!isEmail(b.email)) return reply(400, { ok: false, error: 'email' }, back);

  let ip: string | null = null;
  try { ip = request.headers.get('cf-connecting-ip') ?? clientAddress; } catch { ip = null; }
  if (!(await verifyTurnstile(clip(raw['cf-turnstile-response'], 4000), ip))) {
    return reply(400, { ok: false, error: 'turnstile' }, back);
  }

  const mail = await sendEmail(b);
  if (!mail.sent && !import.meta.env.DEV) return reply(502, { ok: false, error: mail.reason }, back);

  let filed = false;
  try { filed = await fileInNotion(b); } catch { filed = false; }

  if (import.meta.env.DEV && !mail.sent) console.log('[inquiry] dry run (no RESEND_API_KEY):', b);
  return reply(200, { ok: true, sent: mail.sent, filed, dryRun: !mail.sent }, back);
};
