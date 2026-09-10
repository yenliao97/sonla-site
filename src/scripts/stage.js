// Everything that moves on the home page, in one place:
//   the star field and mirrored brand star (canvas), the brand cursor,
//   the hero parallax, the scroll-driven marquee and the navy→pearl flip.
// Respects prefers-reduced-motion and coarse pointers throughout.
(function () {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  const $ = (id) => document.getElementById(id);

  /* ---------- mobile menu ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('menu');
  if (toggle && menu) {
    const set = (open) => {
      menu.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      root.classList.toggle('menu-open', open);
    };
    toggle.addEventListener('click', () => set(menu.hidden));
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => set(false)));
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) set(false); });
  }

  /* ---------- brand cursor ---------- */
  const cur = document.querySelector('.cursor');
  if (cur && fine && !reduce) {
    let seen = false;
    addEventListener('pointermove', (e) => {
      if (!seen) { seen = true; root.classList.add('has-cursor'); }
      cur.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0) translate(-50%,-50%)`;
      const link = e.target.closest && e.target.closest('a,button,input,textarea,label');
      root.classList.toggle('on-link', !!link);
    }, { passive: true });
  }

  /* ---------- services: one line open at a time ---------- */
  const svcSec = $('services');
  if (svcSec) {
    const rows = [...svcSec.querySelectorAll('.svc-row')];
    const details = [...svcSec.querySelectorAll('.svc-panel .svc-detail')];
    const set = (i) => {
      rows.forEach((r, k) => {
        const on = k === i;
        r.classList.toggle('is-active', on);
        r.querySelector('button').setAttribute('aria-expanded', String(on));
      });
      details.forEach((d, k) => d.classList.toggle('is-active', k === i));
    };
    rows.forEach((r, i) => {
      const b = r.querySelector('button');
      if (fine) r.addEventListener('pointerenter', () => set(i));
      b.addEventListener('focus', () => set(i));
      b.addEventListener('click', () => set(i));
    });
  }

  /* ---------- star field + mirrored brand star ---------- */
  const canvas = $('sky');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const STAR = 'M50,0L4.16,1.72L12.02,12.02L1.72,4.16L0,50L-1.72,4.16L-12.02,12.02L-4.16,1.72L-50,0L-4.16,-1.72L-12.02,-12.02L-1.72,-4.16L0,-50L1.72,-4.16L12.02,-12.02L4.16,-1.72Z';
  const star = new Path2D(STAR);
  const conic = typeof ctx.createConicGradient === 'function';
  const GOLD = [210, 154, 85], GOLD_HI = [242, 220, 178], SKY = [145, 186, 220];
  let dust = [], w = 0, h = 0, dpr = 1, mx = 0, my = 0, tx = 0, ty = 0, scrolled = 0, t0 = 0;

  // three counter-rotating shells give the eight-point mark a mirrored-metal read
  const SHELLS = [{ k: 1.0, sp: 0.0038, a: 0.85 }, { k: 0.63, sp: -0.0071, a: 0.62 }, { k: 0.33, sp: 0.0122, a: 0.5 }];
  const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a.toFixed(3)})`;

  function build() {
    const n = w < 720 ? 10 : 17;
    dust = [];
    for (let i = 0; i < n; i++) {
      const big = i % 6 === 0;
      dust.push({
        x: Math.random(), y: Math.random(),
        r: (big ? 38 + Math.random() * 54 : 8 + Math.random() * 20) / 50,
        sx: 0.86 + Math.random() * 0.5, rot: (Math.random() - 0.5) * 0.6,
        col: i % 3 === 0 ? GOLD : SKY,
        a: big ? 0.09 + Math.random() * 0.06 : 0.12 + Math.random() * 0.13,
        ph: Math.random() * Math.PI * 2, sp: 0.22 + Math.random() * 0.4,
        depth: big ? 26 : 11,
      });
    }
  }
  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    build();
    if (reduce) draw(0);
  }
  function bigStar(t, intro) {
    const narrow = w < 1000;
    const bx = w * (narrow ? 0.72 : 0.78), by = h * (narrow ? 0.30 : 0.44);
    const base = Math.min(w, h) * (narrow ? 0.46 : 0.62);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.translate(bx + tx * 34, by + ty * 34 - scrolled * 0.06);
    for (const s of SHELLS) {
      const R = base * s.k * intro;
      ctx.save();
      ctx.rotate(t * s.sp + tx * 0.16);
      let g;
      if (conic) {
        g = ctx.createConicGradient(0, 0, 0);
        g.addColorStop(0.00, rgba(GOLD, 0.020 * s.a));
        g.addColorStop(0.12, rgba(GOLD_HI, 0.30 * s.a));
        g.addColorStop(0.25, rgba(GOLD, 0.045 * s.a));
        g.addColorStop(0.38, rgba(SKY, 0.17 * s.a));
        g.addColorStop(0.50, rgba(GOLD, 0.030 * s.a));
        g.addColorStop(0.62, rgba(GOLD_HI, 0.26 * s.a));
        g.addColorStop(0.75, rgba(GOLD, 0.040 * s.a));
        g.addColorStop(0.88, rgba(SKY, 0.13 * s.a));
        g.addColorStop(1.00, rgba(GOLD, 0.020 * s.a));
      } else {
        g = ctx.createRadialGradient(0, 0, 0, 0, 0, R);
        g.addColorStop(0, rgba(GOLD_HI, 0.20 * s.a));
        g.addColorStop(1, rgba(GOLD, 0.02 * s.a));
      }
      ctx.fillStyle = g;
      ctx.scale(R / 50, R / 50);
      ctx.fill(star);
      ctx.restore();
    }
    ctx.restore();
  }
  function draw(t) {
    if (!t0) t0 = t;
    let intro = reduce ? 1 : Math.min(1, (t - t0) / 1500);
    intro = 0.86 + 0.14 * (1 - Math.pow(1 - intro, 3));
    ctx.clearRect(0, 0, w, h);
    tx += (mx - tx) * 0.05; ty += (my - ty) * 0.05;
    bigStar(t, intro);
    for (const s of dust) {
      const pulse = reduce ? 1 : 0.62 + 0.38 * Math.sin(t * 0.001 * s.sp + s.ph);
      ctx.save();
      ctx.translate(s.x * w + tx * s.depth, s.y * h + ty * s.depth - scrolled * 0.10);
      ctx.rotate(s.rot);
      ctx.scale(s.r * s.sx, s.r);
      ctx.fillStyle = rgba(s.col, s.a * pulse);
      ctx.fill(star);
      ctx.restore();
    }
  }

  /* ---------- marquee: base drift, and scrolling shoves it along ---------- */
  const track = $('track');
  let mOff = 0, mVel = 0, half = 0, paused = false;
  const measure = () => { half = track ? track.scrollWidth / 2 : 0; };
  measure();
  if (track && fine) {
    track.addEventListener('pointerenter', () => { paused = true; });
    track.addEventListener('pointerleave', () => { paused = false; });
  }
  function marquee() {
    if (!track || half <= 0) return;
    if (!paused) mOff += 0.55 + mVel;
    mVel *= 0.90;
    if (mOff >= half) mOff -= half;
    if (mOff < 0) mOff += half;
    track.style.transform = `translate3d(${(-mOff).toFixed(2)}px,0,0)`;
  }

  /* ---------- flip: pearl wipes up over navy as the seam crosses ---------- */
  const flip = $('flip'), flipOver = $('flipOver');
  function flipTick() {
    if (!flip || !flipOver) return;
    const r = flip.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (innerHeight - r.top) / innerHeight));
    flipOver.style.clipPath = `inset(${((1 - p) * 100).toFixed(2)}% 0 0 0)`;
  }
  if (reduce && flipOver) flipOver.style.clipPath = 'inset(0 0 0 0)';

  /* ---------- hero parallax ---------- */
  const heroBox = $('heroBox');
  let lastY = scrollY;
  if (!reduce) {
    addEventListener('scroll', () => {
      scrolled = Math.min(scrollY, innerHeight);
      if (heroBox) {
        heroBox.style.transform = `translate3d(0,${scrolled * 0.16}px,0)`;
        heroBox.style.opacity = String(Math.max(0, 1 - scrolled / (innerHeight * 0.85)));
      }
      mVel += (scrollY - lastY) * 0.30; lastY = scrollY;
      flipTick();
    }, { passive: true });
    addEventListener('pointermove', (e) => {
      mx = (e.clientX / innerWidth - 0.5) * 2; my = (e.clientY / innerHeight - 0.5) * 2;
    }, { passive: true });
  }

  /* ---------- loop, paused for the canvas once the hero has scrolled away ---------- */
  let stageOn = true;
  const stage = document.querySelector('.stage');
  if ('IntersectionObserver' in window && stage) {
    new IntersectionObserver((en) => { stageOn = en[0].isIntersecting; }, { threshold: 0 }).observe(stage);
  }
  function loop(t) { if (stageOn) draw(t); marquee(); flipTick(); requestAnimationFrame(loop); }

  addEventListener('resize', () => { resize(); measure(); }, { passive: true });
  resize();
  if (!reduce) requestAnimationFrame(loop);
})();
