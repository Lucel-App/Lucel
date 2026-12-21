// Fills in the icons and draws the two animated images. window.frame(id, t) sets the picture for second t of the loop,
// so render.cjs can take every frame exactly. Open cards.html in a browser to watch it play.
document.documentElement.classList.toggle('inter', !/Mac/.test(navigator.platform));
document.querySelectorAll('[data-i]').forEach((el) => { el.innerHTML = `<svg><use href="#${el.dataset.i}"/></svg>`; });

const $ = (q, root = document) => root.querySelector(q);
const $$ = (q, root = document) => [...root.querySelectorAll(q)];
// Torn edge of the receipt
$$('.receipt').forEach((el) => {
  const n = 18, edge = Array.from({ length: n * 2 + 1 }, (_, i) => `${100 - (i * 50) / n}% ${i % 2 ? '100%' : 'calc(100% - 10px)'}`);
  el.style.clipPath = `polygon(0 0, 100% 0, ${edge.join(', ')})`;
});
const clamp = (v) => Math.min(1, Math.max(0, v));
const out = (v) => 1 - Math.pow(1 - clamp(v), 4);
const soft = (v) => { const x = clamp(v); return x * x * (3 - 2 * x); };
const mix = (a, b, v) => a + (b - a) * v;
// 0 → 1 after `from`, back to 0 before `to`.
const span = (t, from, to, inn = 0.55, outt = 0.35) => out((t - from) / inn) * (1 - soft((t - to + outt) / outt));

function hero(t) {
  const root = $('#hero'), T = 16, at = [0, 4, 7, 10, 13, 16];
  $('.ringx', root).style.transform = `rotateY(${-11.25 - 180 * (t / T)}deg)`;

  // Captions and progress
  $$('.caps p', root).forEach((p, i) => {
    const a = soft((t - at[i]) / 0.3) * (1 - soft((t - at[i + 1] + 0.25) / 0.25));
    p.style.opacity = i === 0 && t < 0.3 ? 1 : a;
    p.style.transform = `translateY(${(1 - out((t - at[i]) / 0.5)) * (i ? 10 : 0)}px)`;
  });
  $$('.steps i', root).forEach((s, i) => { s.style.transform = `scaleX(${clamp((t - at[i]) / (at[i + 1] - at[i]))})`; });

  // 1. The agent asks, the cursor allows it
  const open = span(t, 0.15, 3.35, 0.6, 0.4), done = out((t - 2.95) / 0.4) * (1 - soft((t - 3.75) / 0.25));
  const notch = $('.notch', root), w = Math.max(mix(18, 66, open), mix(18, 38, done)), h = Math.max(mix(4.4, 27.8, open), mix(4.4, 6.6, done));
  notch.style.cssText = `width:${w}cqw;height:${h}cqw;border-radius:0 0 ${mix(1.4, 4.2, open)}cqw ${mix(1.4, 4.2, open)}cqw;opacity:${1 - soft((t - 7) / 0.3) * (1 - soft((t - 9.8) / 0.3))}`;
  const [ask, ok] = $$('.np', root);
  ask.style.opacity = soft((t - 0.4) / 0.3) * (1 - soft((t - 2.8) / 0.25));
  ok.style.opacity = soft((t - 3.05) / 0.2) * (1 - soft((t - 3.65) / 0.25));
  const go = out((t - 1.3) / 1), press = soft((t - 2.45) / 0.12) * (1 - soft((t - 2.6) / 0.15));
  const cur = $('.cursor', root);
  cur.style.cssText = `left:${mix(82, 65, go)}cqw;top:${mix(54, 22.4, go)}cqw;transform:scale(${1 - press * 0.18});opacity:${soft((t - 1.2) / 0.3) * (1 - soft((t - 3.1) / 0.3))}`;
  $('.btns b:last-child', ask).style.filter = `brightness(${1 + 0.35 * press + 0.12 * soft((t - 2.1) / 0.2)})`;
  $('.btns b:last-child', ask).style.transform = `scale(${1 - press * 0.05})`;

  // 2. Dock
  const d = span(t, 4, 7);
  const dock = $('.dock', root);
  dock.style.cssText = `opacity:${d > 0.01 ? 1 : 0};transform:translate(-50%, ${(1 - d) * 160}%)`;
  [...dock.children].forEach((c, i) => { c.style.transform = `translateY(${(1 - out((t - 4.1 - i * 0.07) / 0.7)) * 9}cqw)`; });
  $$('.dock > *', root).forEach((c, i) => { const b = soft((t - 5.2 - i * 0.16) / 0.22) * (1 - soft((t - 5.45 - i * 0.16) / 0.28)); c.style.translate = `0 ${-1.8 * b}cqw`; });

  // 3. Launcher
  const l = span(t, 7, 10);
  const grid = $('.grid', root);
  grid.style.opacity = l;
  $$('.apps .ico', grid).forEach((c, i) => { const v = out((t - 7.05 - (Math.abs((i % 7) - 3) + Math.floor(i / 7)) * 0.06) / 0.6); c.style.opacity = v; c.style.transform = `scale(${mix(0.55, 1, v)})`; });
  $('.wall', root).style.filter = `blur(${l * 1.1}cqw)`;
  $('.mbar', root).style.opacity = 1 - l;

  // 4. Snap: two windows glide into their halves
  const s = span(t, 10, 13, 0.4), snap = out((t - 10.95) / 0.75), snapB = out((t - 11.5) / 0.75);
  const place = (el, a, b, v) => { const k = ['left', 'top', 'width', 'height']; el.style.cssText = k.map((n, i) => `${n}:${mix(a[i], b[i], v)}cqw`).join(';') + `;opacity:${s};transform:scale(${mix(0.94, 1, s)})`; };
  place($('#winA'), [16, 13, 44, 38], [1.2, 5.6, 48.2, 55.6], snap);
  place($('#winB'), [40, 20, 44, 34], [50.6, 5.6, 48.2, 55.6], snapB);
  const zone = soft((t - 10.5) / 0.25) * (1 - soft((t - 11.35) / 0.25));
  $('.zone', root).style.cssText = `left:1.2cqw;top:5.6cqw;width:48.2cqw;height:55.6cqw;opacity:${zone * s}`;
  $('.keys', root).style.opacity = soft((t - 10.4) / 0.25) * s;

  // 5. Clipboard
  const c = span(t, 13, 15.95, 0.5, 0.35);
  const clip = $('.clip', root);
  clip.style.cssText = `opacity:${c};transform:translate(-50%, -48%) scale(${mix(0.93, 1, c)})`;
  $$('.row', clip).forEach((r, i) => {
    const v = out((t - 13.15 - i * 0.07) / 0.5);
    const on = Math.min(2, Math.max(0, Math.floor((t - 14.1) / 0.42)));
    r.style.opacity = v; r.style.transform = `translateY(${(1 - v) * 1.4}cqw)`;
    r.classList.toggle('on', i === on);
  });
}

function notch(t) {
  const root = $('#notch'), big = $('.big', root), asks = $$('[data-ask]', root), pill = $('[data-pill]', root), cur = $('.cursor', root), phone = innerWidth <= 600;
  const full = big.dataset.w ? +big.dataset.w : (big.dataset.w = big.offsetWidth);
  const heights = asks.map((a) => a.offsetHeight);
  const steps = [[0, 3.9], [4.3, 7.5]];
  const o = steps.map(([a, b], i) => (i === 0 ? 1 - soft((t - b + 0.4) / 0.4) + out((t - 7.5) / 0.5) : span(t, a, b, 0.55, 0.4)));
  const v = clamp(Math.max(...o)), i = t >= 4.1 && t < 7.5 ? 1 : 0;
  const small = phone ? 230 : 290;
  const width = mix(small, full, v);
  big.style.width = width + 'px'; big.style.marginLeft = -width / 2 + 'px';
  big.style.height = mix(phone ? 44 : 48, heights[i], v) + 'px';
  asks.forEach((a, k) => { a.style.cssText = `position:absolute;left:50%;top:0;width:${full}px;margin-left:${-full / 2}px;opacity:${k === i ? soft((v - 0.55) / 0.4) : 0}`; });
  pill.style.opacity = 1 - soft(v / 0.35);
  pill.style.height = (phone ? 44 : 48) + 'px';
  // Cursor: allow, step aside, allow again
  const hit = [2.9, 6.6];
  const press = hit.reduce((s, h) => s + soft((t - h) / 0.12) * (1 - soft((t - h - 0.16) / 0.16)), 0);
  const near = clamp(out((t - 1.7) / 1) * (1 - soft((t - 3.6) / 0.8)) + out((t - 5.4) / 1) * (1 - soft((t - 7.2) / 0.8)));
  const bx = full / 2 - full * 0.15, by = heights[i] - (phone ? 32 : 40);
  cur.style.cssText = `left:calc(50% + ${mix(full / 2 + (phone ? -20 : 50), bx, near)}px);top:${mix(phone ? 392 : 380, by, near)}px;transform:scale(${1 - press * 0.16})`;
  asks.forEach((a) => { const b = $('.big__btns b:last-child', a); b.style.filter = `brightness(${1 + press * 0.4})`; b.style.transform = `scale(${1 - press * 0.05})`; });
}

const draw = { hero, notch };
window.frame = (id, t) => draw[id](t);
window.still = () => $$('[data-loop]').forEach((s) => window.frame(s.id, +s.dataset.still));
window.still();
if (!navigator.webdriver) (function play(now) { $$('[data-loop]').forEach((s) => window.frame(s.id, (now / 1000) % +s.dataset.loop)); requestAnimationFrame(play); })(0);
