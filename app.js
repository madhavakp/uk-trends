{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const t = d => { const [y, m] = d.split('-').map(Number); return y + (m - 1) / 12; };
const fmtD = d => { const [y, m] = d.split('-').map(Number); return MON[m - 1] + ' ' + y; };
const fmtV = (v, u) => u === '£' ? '£' + v.toLocaleString('en-GB') : u === '£k' ? '£' + v + 'k' : u === 'k' ? v + 'k' : u === 'm' ? v + 'm' : v + '%';

let topic = null, hot = -1;

// --- search: score each topic by keyword hits in the question ---
function match(q) {
  q = ' ' + q.toLowerCase().replace(/[^a-z0-9&\-\s]/g, ' ').replace(/\s+/g, ' ') + ' ';
  let best = null, bs = 0;
  for (const tp of TOPICS) {
    let s = 0;
    for (const k of tp.keywords) if (q.includes(' ' + k + ' ') || q.includes(' ' + k + 's ')) s += k.split(' ').length;
    if (s > bs) { bs = s; best = tp; }
  }
  return best;
}

$('chips').innerHTML = TOPICS.map(tp => `<button type="button" data-id="${tp.id}" aria-pressed="false">${esc(tp.name)}</button>`).join('');
$('chips').addEventListener('click', e => { const b = e.target.closest('button'); if (b) location.hash = b.dataset.id; });
$('f').addEventListener('submit', e => {
  e.preventDefault();
  const q = $('s').value.trim(); if (!q) return;
  const tp = match(q);
  if (!tp) { show(null); return; }
  if (location.hash === '#' + tp.id) show(tp, q); else { pendingQ = q; location.hash = tp.id; }
});
let pendingQ = '';
function route() {
  const tp = TOPICS.find(x => '#' + x.id === location.hash) || TOPICS[0];
  show(tp, pendingQ); pendingQ = '';
}
addEventListener('hashchange', route);

function show(tp, q) {
  $('none').style.display = tp ? 'none' : 'block';
  $('res').style.display = tp ? '' : 'none';
  for (const b of $('chips').children) b.setAttribute('aria-pressed', tp && b.dataset.id === tp.id);
  if (!tp) return;
  topic = tp; hot = -1;
  $('q').textContent = q ? '“' + q + '”' : 'UK · ' + tp.name;
  $('finding').textContent = tp.finding;
  const p = tp.points, last = p[p.length - 1], prev = p[p.length - 2];
  const peak = p.reduce((a, b) => b[1] > a[1] ? b : a), low = p.reduce((a, b) => b[1] < a[1] ? b : a);
  const ch = last[1] - prev[1];
  $('figs').innerHTML = [
    ['hot', fmtV(last[1], tp.unit), 'Latest · ' + fmtD(last[0])],
    ['', (ch > 0 ? '+' : ch < 0 ? '−' : '') + fmtV(Math.round(Math.abs(ch) * 100) / 100, tp.unit), 'Change since ' + fmtD(prev[0])],
    ['', fmtV(peak[1], tp.unit), 'Peak · ' + fmtD(peak[0])],
    ['', fmtV(low[1], tp.unit), 'Low · ' + fmtD(low[0])]
  ].map(([c, v, l]) => `<div class="${c}"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('');
  $('lab').textContent = tp.label + ' — hover the chart; orange dots mark key events';
  $('c').setAttribute('aria-label', tp.label + '. ' + tp.finding);
  $('events').innerHTML = tp.events.map((e, i) => `<li><button type="button" data-i="${i}"><time>${esc(fmtD(e[0]))}</time><span><span class="tag ${e[1]}">${e[1] === 'up' ? '▲ pushed up' : '▼ pushed down'}</span><strong>${esc(e[2])}</strong><small>${esc(e[3])}</small></span></button></li>`).join('');
  $('src').innerHTML = 'Source: ' + esc(tp.source) + ` <a href="${esc(tp.sourceUrl)}">Official data</a>. Figures are approximate and rounded; event explanations are a plain-English summary of widely reported causes, not a formal attribution.`;
  draw(); hide();
}

// --- chart ---
let geo = null;
function valAt(tp, x) { // value of series at decimal year x
  const p = tp.points;
  if (x <= t(p[0][0])) return p[0][1];
  for (let i = 1; i < p.length; i++) {
    const a = t(p[i - 1][0]), b = t(p[i][0]);
    if (x < b) return tp.step ? p[i - 1][1] : p[i - 1][1] + (p[i][1] - p[i - 1][1]) * (x - a) / (b - a);
  }
  return p[p.length - 1][1];
}
function draw() {
  const svg = $('c'), tp = topic; if (!tp) return;
  const W = svg.clientWidth, H = svg.clientHeight, m = { l: 48, r: 16, t: 16, b: 30 };
  const xs = tp.points.map(p => t(p[0])), ys = tp.points.map(p => p[1]);
  const x0 = xs[0], x1 = xs[xs.length - 1];
  let y0 = Math.min(0, ...ys), y1 = Math.max(...ys);
  const step = nice((y1 - y0) / 5); y1 = Math.ceil(y1 / step) * step; y0 = Math.floor(y0 / step) * step;
  const X = v => m.l + (v - x0) / (x1 - x0) * (W - m.l - m.r), Y = v => H - m.b - (v - y0) / (y1 - y0) * (H - m.t - m.b);
  let g = '';
  for (let v = y0; v <= y1 + 1e-9; v += step) {
    const vv = Math.round(v * 100) / 100;
    g += `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(vv)}" y2="${Y(vv)}" stroke="var(--grid)" ${vv === 0 ? 'stroke-width="1.5" stroke="var(--mute)"' : ''}/><text x="${m.l - 8}" y="${Y(vv) + 4}" text-anchor="end">${esc(fmtV(vv, tp.unit))}</text>`;
  }
  const yStep = Math.max(1, Math.ceil((x1 - x0) / (W / 70)));
  for (let y = Math.ceil(x0); y <= x1; y += yStep) g += `<text x="${X(y)}" y="${H - 8}" text-anchor="middle">${y}</text>`;
  let d = '';
  tp.points.forEach((p, i) => {
    const px = X(t(p[0])), py = Y(p[1]);
    if (i === 0) d = `M${px},${py}`;
    else d += tp.step ? `H${px}V${py}` : `L${px},${py}`;
  });
  if (tp.step) d += `H${W - m.r}`;
  const area = d + `V${Y(Math.max(y0, 0))}H${X(xs[0])}Z`;
  g += `<path d="${area}" fill="var(--line)" opacity=".07"/><path d="${d}" fill="none" stroke="var(--line)" stroke-width="2.5" stroke-linejoin="round"/>`;
  g += `<line id="xh" y1="${m.t}" y2="${H - m.b}" stroke="var(--mute)" stroke-dasharray="3 3" opacity="0"/><circle id="dot" r="5" fill="var(--line)" stroke="var(--bg)" stroke-width="2" opacity="0"/>`;
  const evs = tp.events.map((e, i) => { const et = Math.max(x0, t(e[0])), ex = X(et), ey = Y(valAt(tp, et)); return { ex, ey, i }; });
  g += evs.map(o => `<circle data-i="${o.i}" cx="${o.ex}" cy="${o.ey}" r="${o.i === hot ? 9 : 6.5}" fill="var(--acc)" stroke="var(--bg)" stroke-width="2"/>`).join('');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.innerHTML = g;
  geo = { X, Y, m, W, H, evs, xs };
}
function nice(r) { const p = 10 ** Math.floor(Math.log10(r)), f = r / p; return (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * p; }

// --- hover: crosshair snaps to nearest datapoint; an event dot near the pointer wins ---
function hover(px, py) {
  if (!geo) return;
  const tp = topic;
  let ev = null, bd = 28;
  for (const o of geo.evs) { const dd = Math.hypot(o.ex - px, (o.ey - py) * 0.35); if (dd < bd) { bd = dd; ev = o; } }
  let ni = 0, nd = 1e9;
  geo.xs.forEach((x, i) => { const dd = Math.abs(geo.X(x) - px); if (dd < nd) { nd = dd; ni = i; } });
  const p = tp.points[ni];
  let cx = geo.X(geo.xs[ni]), cy = geo.Y(p[1]);
  let html = `<div class="v">${esc(fmtV(p[1], tp.unit))}</div><div class="d">${esc(tp.name)} · ${esc(fmtD(p[0]))}</div>`;
  if (ev) {
    const e = tp.events[ev.i]; cx = ev.ex; cy = ev.ey;
    html = `<div class="d">${esc(fmtD(e[0]))} · ${esc(tp.name)} ≈ ${esc(fmtV(Math.round(valAt(tp, t(e[0])) * 100) / 100, tp.unit))}</div><div class="ev"><span class="tag ${e[1]}">${e[1] === 'up' ? '▲ pushed up' : '▼ pushed down'}</span><h3>${esc(e[2])}</h3><p>${esc(e[3])}</p></div>`;
  }
  setHot(ev ? ev.i : -1);
  const xh = $('xh'), dot = $('dot');
  xh.setAttribute('x1', cx); xh.setAttribute('x2', cx); xh.setAttribute('opacity', 1);
  dot.setAttribute('cx', cx); dot.setAttribute('cy', cy); dot.setAttribute('opacity', ev ? 0 : 1);
  const tip = $('tip'); tip.innerHTML = html; tip.classList.add('on');
  const box = $('c').getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
  let left = cx + 16; if (left + tw > box.width) left = cx - tw - 16; if (left < 0) left = Math.max(0, Math.min(box.width - tw, cx - tw / 2));
  let top = Math.max(0, Math.min(box.height - th, cy - th / 2));
  tip.style.left = left + 'px'; tip.style.top = top + 'px';
}
function setHot(i) {
  if (i === hot) return; hot = i;
  for (const c of $('c').querySelectorAll('circle[data-i]')) c.setAttribute('r', +c.dataset.i === i ? 9 : 6.5);
  for (const b of $('events').querySelectorAll('button')) b.classList.toggle('on', +b.dataset.i === i);
}
function hide() { $('tip').classList.remove('on'); const xh = $('xh'), dot = $('dot'); if (xh) { xh.setAttribute('opacity', 0); dot.setAttribute('opacity', 0); } setHot(-1); }
$('c').addEventListener('pointermove', e => { const r = e.currentTarget.getBoundingClientRect(); hover(e.clientX - r.left, e.clientY - r.top); });
$('c').addEventListener('pointerleave', hide);
const evPoint = b => { const o = geo.evs[+b.dataset.i]; hover(o.ex, o.ey); };
$('events').addEventListener('pointerover', e => { const b = e.target.closest('button'); if (b) evPoint(b); });
$('events').addEventListener('focusin', e => { const b = e.target.closest('button'); if (b) evPoint(b); });
$('events').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { evPoint(b); $('c').scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } });
$('events').addEventListener('pointerleave', hide);
$('events').addEventListener('focusout', hide);

const ro = new ResizeObserver(() => draw()); ro.observe($('c'));
route();
}
