// Particle network background
const cv = document.getElementById('bg'), ctx = cv.getContext('2d');
let W, H, pts = [];
function size() {
  W = cv.width = innerWidth * devicePixelRatio;
  H = cv.height = innerHeight * devicePixelRatio;
  const n = Math.min(90, Math.floor(innerWidth / 14));
  pts = Array.from({ length: n }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    vx: (Math.random() - .5) * .4 * devicePixelRatio, vy: (Math.random() - .5) * .4 * devicePixelRatio
  }));
}
function draw() {
  ctx.clearRect(0, 0, W, H);
  const max = 130 * devicePixelRatio;
  for (const p of pts) {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > W) p.vx *= -1;
    if (p.y < 0 || p.y > H) p.vy *= -1;
    ctx.fillStyle = 'rgba(0,208,132,.7)';
    ctx.fillRect(p.x, p.y, 2 * devicePixelRatio, 2 * devicePixelRatio);
  }
  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
    const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
    if (d < max) {
      ctx.strokeStyle = `rgba(6,147,227,${(1 - d / max) * .25})`;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
  }
  requestAnimationFrame(draw);
}
addEventListener('resize', size); size();
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) draw();

// Typing effect in hero
const words = ['a website.', 'AI visuals.', 'motion.', 'a brand.', 'connections.'];
const el = document.getElementById('typed');
let wi = 0, ci = words[0].length, del = true;
function type() {
  const w = words[wi];
  el.textContent = w.slice(0, ci);
  if (del) { ci--; if (ci === 0) { del = false; wi = (wi + 1) % words.length; } }
  else { ci++; if (ci > words[wi].length) { del = true; return setTimeout(type, 1800); } }
  setTimeout(type, del ? 45 : 90);
}
setTimeout(type, 2200);

// Scroll reveal + counters
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  const b = e.target.querySelector('[data-count]');
  if (b) {
    const end = +b.dataset.count; let v = 0; const step = Math.max(1, Math.ceil(end / 40));
    const t = setInterval(() => { v = Math.min(end, v + step); b.textContent = v; if (v >= end) clearInterval(t); }, 30);
  }
  io.unobserve(e.target);
}), { threshold: .15 });
document.querySelectorAll('.reveal').forEach((r, i) => { r.style.transitionDelay = (i % 4) * 80 + 'ms'; io.observe(r); });

// Cursor glow, card tilt, service spotlight
const glow = document.querySelector('.cursor-glow');
addEventListener('pointermove', e => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; });
document.querySelectorAll('.tilt').forEach(c => {
  c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });
  c.addEventListener('pointerleave', () => c.style.transform = '');
});
document.querySelectorAll('.svc').forEach(s => s.addEventListener('pointermove', e => {
  const r = s.getBoundingClientRect();
  s.style.setProperty('--mx', e.clientX - r.left + 'px'); s.style.setProperty('--my', e.clientY - r.top + 'px');
}));
document.getElementById('yr').textContent = new Date().getFullYear();
