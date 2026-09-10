// Upgrades the brief form: inline validation, fetch submit, in-place success.
// Without JavaScript the form still posts and comes back to ?sent=1.
(function () {
  const form = document.getElementById('brief');
  if (!form) return;
  const msg = form.querySelector('.form-msg');
  const btn = form.querySelector('button[type="submit"]');
  const done = () => { form.classList.add('is-done'); form.querySelector('.done').hidden = false; form.scrollIntoView({ block: 'start', behavior: 'smooth' }); };

  if (form.dataset.sent === '1') { done(); return; }
  if (new URL(location.href).searchParams.get('error') === '1') msg.textContent = msg.dataset.error;

  const field = (name) => form.querySelector(`[name="${name}"]`)?.closest('.field');
  const mark = (name, text) => {
    const f = field(name); if (!f) return;
    f.classList.toggle('is-invalid', !!text);
    let e = f.querySelector('.err');
    if (!e) { e = document.createElement('span'); e.className = 'err'; f.appendChild(e); }
    e.textContent = text || '';
  };
  const validate = () => {
    let ok = true;
    const name = form.name.value.trim(), email = form.email.value.trim();
    mark('name', name ? '' : msg.dataset.required); ok = ok && !!name;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    mark('email', email ? (emailOk ? '' : msg.dataset.email) : msg.dataset.required); ok = ok && emailOk;
    return ok;
  };
  form.name.addEventListener('input', () => mark('name', ''));
  form.email.addEventListener('input', () => mark('email', ''));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.textContent = '';
    if (!validate()) { form.querySelector('.is-invalid input')?.focus(); return; }
    form.classList.add('is-busy'); btn.textContent = btn.dataset.sending;
    try {
      const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) { done(); return; }
      if (j.error === 'email') mark('email', msg.dataset.email);
      else if (j.error === 'name') mark('name', msg.dataset.required);
      else msg.textContent = msg.dataset.error;
      if (j.error === 'turnstile' && window.turnstile) window.turnstile.reset();
    } catch { msg.textContent = msg.dataset.error; }
    finally { form.classList.remove('is-busy'); btn.textContent = btn.dataset.label; }
  });
})();
