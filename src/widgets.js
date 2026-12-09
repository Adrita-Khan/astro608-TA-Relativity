/* ---------- shared helpers for the interactives ---------- */
const { T, L, C, E, R, P, A, poly, head, Plot, range } = K;
const PI = Math.PI, TAU = 2 * Math.PI;
const reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const S = (w, h, body, label, max) => `<svg class="fg" viewBox="0 0 ${w} ${h}" style="max-width:${max || Math.round(w * 1.15)}px" role="img" aria-label="${label}">${body}</svg>`;
const add = (root, tag, cls = '', html = '') => { const n = el(tag, cls ? { class: cls } : {}, html); root.appendChild(n); return n; };
function slider(ctl, label, min, max, step, value, fmt, onInput) {
  const l = add(ctl, 'label', '', `<span>${label}</span>`);
  const i = el('input', { type: 'range', min, max, step }), o = el('output');
  i.value = value; o.textContent = fmt(+value);
  l.append(i, o);
  i.oninput = () => { o.textContent = fmt(+i.value); onInput(+i.value); };
  return { input: i, set(v) { i.value = v; o.textContent = fmt(+i.value); } };
}
function choice(ctl, items, onPick, first = 0) {
  const wrap = add(ctl, 'span', 'row');
  wrap.style.margin = '0';
  const bs = items.map((name, k) => { const b = add(wrap, 'button', k === first ? 'on' : '', name); b.type = 'button'; b.onclick = () => { bs.forEach(x => x.classList.toggle('on', x === b)); onPick(k); }; return b; });
  return { clear() { bs.forEach(x => x.classList.remove('on')); } };
}
const readout = (root) => { const d = add(root, 'div', 'readout'); return items => { d.innerHTML = items.map(([k, v]) => `<div>${k}<b>${v}</b></div>`).join(''); }; };
function animate(root, ctl, step) {
  let playing = !reduced, last = null;
  const b = add(ctl, 'button', '', playing ? '❚❚ Pause' : '▶ Play');
  b.type = 'button';
  b.onclick = () => { playing = !playing; b.textContent = playing ? '❚❚ Pause' : '▶ Play'; };
  const frame = t => {
    const dt = last === null ? 0 : Math.min(0.05, (t - last) / 1000);
    last = t;
    if (playing && root.offsetParent) step(dt);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
const sci = (v, d = 2) => {
  if (v === 0) return '0';
  const e = Math.floor(Math.log10(Math.abs(v)));
  if (e >= -2 && e < 5) return String(+v.toPrecision(d + 1));
  return (v / 10 ** e).toFixed(d) + ' × 10' + String(e).split('').map(ch => ({ '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' })[ch]).join('');
};

/* ---------- chapter 1 ---------- */
W.gamma = root => {
  const ctl = add(root, 'div', 'ctl'), pair = add(root, 'div', 'pair'), a = add(pair, 'div'), b = add(pair, 'div'), out = readout(root);
  const g = v => 1 / Math.sqrt(1 - v * v);
  const draw = beta => {
    const p = Plot({ x0: 44, w: 300, h: 200, xr: [0, 1], yr: [1, 10], xticks: [0, 0.25, 0.5, 0.75, 1], yticks: [1, 2, 4, 6, 8, 10], xlabel: 'β = *v*/*c*', ylabel: 'γ' });
    a.innerHTML = S(360, 256, p.frame() + p.curve(range(0, 0.999, 400).map(v => [v, g(v)]), 's-acc thick') + C(p.X(beta), p.Y(Math.min(10, g(beta))), 6, 'f-pen'), 'Lorentz factor against speed');
    const k = 1 / g(beta);
    b.innerHTML = S(320, 170, T(10, 24, 'ruler at rest', 'tm', 'start') + R(10, 32, 280, 18, 'f-mutsoft') + T(10, 76, 'same ruler in motion', 'tm', 'start') + R(10, 84, 280 * k, 18, 'f-acc')
      + T(10, 128, 'moving clock advances per second of rest time', 'tm', 'start') + R(10, 136, 280, 18, 's-grid') + R(10, 136, 280 * k, 18, 'f-amb'), 'Length contraction and time dilation');
    out([['γ', g(beta).toFixed(3)], ['length L/L₀', k.toFixed(3)], ['clock rate dτ/dt', k.toFixed(3)], ['speed', sci(beta * 299792.458, 3) + ' km/s']]);
  };
  slider(ctl, 'β', 0, 0.995, 0.005, 0.6, v => v.toFixed(3), draw);
  draw(0.6);
};

W.boost = root => {
  const ctl = add(root, 'div', 'ctl'), a = add(root, 'div'), out = readout(root);
  const s = 42, cx = 230, cy = 230, X = (x, t) => [cx + s * x, cy - s * t], lim = 5;
  const ev = [['A', 1, 2], ['B', 3.5, 2]];
  const draw = beta => {
    const g = 1 / Math.sqrt(1 - beta * beta);
    const clipLine = (p0, d, cls) => {
      let lo = -50, hi = 50;
      for (let k = 0; k < 2; k++) { if (Math.abs(d[k]) < 1e-9) continue; const u = (-lim - p0[k]) / d[k], v = (lim - p0[k]) / d[k]; lo = Math.max(lo, Math.min(u, v)); hi = Math.min(hi, Math.max(u, v)); }
      if (hi <= lo) return '';
      return L(...X(p0[0] + lo * d[0], p0[1] + lo * d[1]), ...X(p0[0] + hi * d[0], p0[1] + hi * d[1]), cls);
    };
    let q = '';
    for (let k = -8; k <= 8; k++) q += clipLine([g * beta * k, g * k], [1, beta], 's-ambfaint') + clipLine([g * k, g * beta * k], [beta, 1], 's-ambfaint');
    q += clipLine([0, 0], [1, 1], 's-pen dash') + clipLine([0, 0], [-1, 1], 's-pen dash');
    q += A(...X(-lim, 0), ...X(lim, 0), 'ink') + A(...X(0, -lim), ...X(0, lim), 'ink') + T(...X(lim + 0.2, -0.1), '*x*', 'tb') + T(...X(0.28, lim - 0.1), '*t*', 'tb');
    q += clipLine([0, 0], [1, beta], 's-amb thick') + clipLine([0, 0], [beta, 1], 's-amb thick');
    q += T(...X(4.6, 4.6 * beta + 0.2), '*x*′', 'ta2 tb') + T(...X(4.6 * beta + 0.3, 4.6), '*t*′', 'ta2 tb');
    for (const [n, x, t] of ev) { q += clipLine([x, t], [1, beta], 's-acc dash') + C(...X(x, t), 6, 'f-acc') + T(...X(x, t + 0.28), n, 'tb ta'); }
    a.innerHTML = S(470, 462, q, 'Boosted spacetime diagram', 470);
    const tp = ev.map(([, x, t]) => g * (t - beta * x));
    out([['γ', g.toFixed(3)], ['t′ of A', tp[0].toFixed(2)], ['t′ of B', tp[1].toFixed(2)], ['order seen in S′', Math.abs(beta) < 0.005 ? 'simultaneous' : tp[0] < tp[1] ? 'A first' : 'B first']]);
  };
  slider(ctl, 'boost β', -0.8, 0.8, 0.01, 0.4, v => v.toFixed(2), draw);
  draw(0.4);
};

/* ---------- chapter 2 ---------- */
const ringShape = (cx, cy, r, sx, sy, cls, dots) => {
  let q = E(cx, cy, r * sx, r * sy, cls);
  if (dots) for (let k = 0; k < 12; k++) q += C(cx + r * sx * Math.cos(k * PI / 6), cy + r * sy * Math.sin(k * PI / 6), 5, dots);
  return q;
};
W.tidal = root => {
  const ctl = add(root, 'div', 'ctl'), a = add(root, 'div'), out = readout(root);
  const draw = s => {
    const e = 0.22 * s * s, cy = 90 + 70 * s * s;
    let q = C(210, 375, 65, 'f-accsoft') + C(210, 375, 65, 's-acc') + T(210, 355, 'mass', 'tb ta');
    q += ringShape(210, cy, 55, 1, 1, 's-mut dash') + ringShape(210, cy, 55, 1 - e, 1 + 2 * e, 's-pen thick', 'f-pen') + C(210, cy, 3);
    const H = 55 * (1 + 2 * e), V = 55 * (1 - e);
    q += A(210, cy - H - 6, 210, cy - H - 28, 'amb') + A(210, cy + H + 6, 210, cy + H + 28, 'amb') + A(210 - V - 40, cy, 210 - V - 10, cy, 'acc') + A(210 + V + 40, cy, 210 + V + 10, cy, 'acc');
    q += T(330, cy - 50, 'stretch along', 'ta2', 'start') + T(330, cy - 33, 'the radius', 'ta2', 'start') + T(330, cy + 44, 'squeeze', 'ta', 'start') + T(330, cy + 61, 'sideways', 'ta', 'start');
    a.innerHTML = S(430, 400, q, 'Tidal deformation of a falling ring', 460);
    out([['radial size', (1 + 2 * e).toFixed(2) + ' ×'], ['sideways size', (1 - e).toFixed(2) + ' ×'], ['change ratio', '2 : 1']]);
  };
  slider(ctl, 'time', 0, 1, 0.01, 0.6, v => v.toFixed(2), draw);
  draw(0.6);
};

W.redshiftcalc = root => {
  const ctl = add(root, 'div', 'ctl'), out = readout(root), note = add(root, 'div', 'note');
  const draw = lg => {
    const h = 10 ** lg, RE = 6.371e6, z = 4.435e-3 * h / (RE * (RE + h)), gain = z * 86400;
    const t = gain < 1e-9 ? sci(gain * 1e12) + ' ps' : gain < 1e-6 ? sci(gain * 1e9) + ' ns' : sci(gain * 1e6) + ' μs';
    out([['height h', h < 1000 ? sci(h) + ' m' : sci(h / 1000) + ' km'], ['fractional shift Δf/f', sci(z)], ['Doppler speed that cancels it', sci(z * 2.998e8 * 1000) + ' mm/s'], ['higher clock gains per day', t]]);
    note.textContent = h < 1e5 ? 'Close to the ground this is just gh/c².' : 'At this height g is no longer constant, so the potential difference GM(1/R − 1/(R+h))/c² is used. Orbital motion adds a separate special-relativistic effect that is not included.';
  };
  const sl = slider(ctl, 'height (log scale)', -2, 7.6, 0.001, Math.log10(22.5), v => { const h = 10 ** v; return h < 1000 ? +h.toPrecision(3) + ' m' : +(h / 1000).toPrecision(3) + ' km'; }, draw);
  const presets = [[1 / 3], [22.5], [8849], [2.02e7]];
  choice(ctl, ['33 cm (optical clocks)', 'Pound–Rebka', 'Everest', 'GPS orbit'], k => { sl.set(Math.log10(presets[k][0])); draw(Math.log10(presets[k][0])); }, 1);
  draw(Math.log10(22.5));
};

W.disk = root => {
  const ctl = add(root, 'div', 'ctl'), a = add(root, 'div'), out = readout(root);
  let beta = 0.6, ang = 0;
  const draw = () => {
    const g = 1 / Math.sqrt(1 - beta * beta), N = Math.round(24 * g), r = 120, len = TAU * r / N * 0.82;
    let q = C(160, 145, r, 'f-accsoft') + C(160, 145, r, 's-ink');
    for (let k = 0; k < N; k++) { const t = ang + k / N * TAU; q += `<g transform="translate(${160 + r * Math.cos(t)} ${145 + r * Math.sin(t)}) rotate(${t * 180 / PI + 90})">${R(-len / 2, -5, len, 10, 'f-pen', 2)}</g>`; }
    for (let i = 0; i < 4; i++) q += `<g transform="translate(160 145) rotate(${ang * 180 / PI})">${R(8 + i * 27, -4, 23, 8, 'f-amb', 2)}</g>`;
    q += T(320, 100, `${N} rim rods fit`, 'tp big', 'start') + T(320, 126, `(${24} when at rest)`, 'tm', 'start') + T(320, 170, '4 radial rods:', 'ta2', 'start') + T(320, 188, 'always the same', 'ta2', 'start');
    a.innerHTML = S(460, 290, q, 'Rotating disk with rods', 480);
  };
  const info = () => { const g = 1 / Math.sqrt(1 - beta * beta); out([['γ at the rim', g.toFixed(3)], ['rider’s circumference', g.toFixed(3) + ' × 2πR'], ['circumference / radius', (TAU * g).toFixed(3)], ['Euclidean value', TAU.toFixed(3)]]); };
  slider(ctl, 'rim speed ωR/c', 0, 0.9, 0.01, beta, v => v.toFixed(2), v => { beta = v; info(); draw(); });
  animate(root, ctl, dt => { ang += dt * beta * 1.6; draw(); });
  info(); draw();
};

/* ---------- chapter 3 ---------- */
function dragPoint(svgHost, onMove) {
  let active = false;
  const at = ev => { const svg = svgHost.querySelector('svg'); const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(svg.getScreenCTM().inverse()); onMove(p.x, p.y); };
  svgHost.style.touchAction = 'none'; svgHost.style.cursor = 'crosshair';
  svgHost.addEventListener('pointerdown', ev => { active = true; svgHost.setPointerCapture(ev.pointerId); at(ev); });
  svgHost.addEventListener('pointermove', ev => { if (active) at(ev); });
  svgHost.addEventListener('pointerup', () => active = false);
  svgHost.addEventListener('pointercancel', () => active = false);
}
W.polar = root => {
  const ctl = add(root, 'div', 'ctl'), a = add(root, 'div'), out = readout(root);
  const s = 70, cx = 230, cy = 190;
  let px = 1.4, py = 0.8, vx = 1, vy = 0.4;
  const X = (x, y) => [cx + s * x, cy - s * y];
  const draw = () => {
    const r = Math.max(0.15, Math.hypot(px, py)), th = Math.atan2(py, px), c = Math.cos(th), sn = Math.sin(th);
    let q = '';
    for (const k of [0.5, 1, 1.5, 2, 2.5]) q += C(cx, cy, k * s, 's-grid');
    for (let k = 0; k < 12; k++) q += L(cx, cy, ...X(2.6 * Math.cos(k * PI / 6), 2.6 * Math.sin(k * PI / 6)), 's-grid');
    q += L(cx, cy, ...X(px, py), 's-mut dash') + T(...X(px / 2 - 0.14 * sn, py / 2 + 0.14 * c), '*r*', 'tm');
    q += A(...X(px, py), ...X(px + c * 0.7, py + sn * 0.7), 'acc', 'thick') + T(...X(px + c * 0.92, py + sn * 0.92), '*e*_{r}', 'ta tb');
    const k = r * 0.7;
    q += A(...X(px, py), ...X(px - sn * k, py + c * k), 'amb', 'thick') + T(...X(px - sn * (k + 0.22), py + c * (k + 0.22)), '*e*_{θ}', 'ta2 tb');
    q += A(...X(px, py), ...X(px + vx * 0.9, py + vy * 0.9), 'pen', 'thick') + T(...X(px + vx * 1.1, py + vy * 1.1), '**v**', 'tp tb') + C(...X(px, py), 8, 'f-ink');
    a.innerHTML = S(460, 380, q, 'Polar basis at a draggable point', 460);
    out([['point (r, θ)', `${r.toFixed(2)}, ${(th * 180 / PI).toFixed(0)}°`], ['Cartesian (vˣ, vʸ)', `${vx.toFixed(2)}, ${vy.toFixed(2)}`], ['vʳ', (vx * c + vy * sn).toFixed(2)], ['vᶿ', ((-vx * sn + vy * c) / r).toFixed(2)], ['|eθ|', r.toFixed(2)]]);
  };
  slider(ctl, 'vˣ', -1.5, 1.5, 0.05, vx, v => v.toFixed(2), v => { vx = v; draw(); });
  slider(ctl, 'vʸ', -1.5, 1.5, 0.05, vy, v => v.toFixed(2), v => { vy = v; draw(); });
  dragPoint(a, (x, y) => { px = Math.max(-2.4, Math.min(2.4, (x - cx) / s)); py = Math.max(-2.2, Math.min(2.2, (cy - y) / s)); draw(); });
  draw();
};

W.covector = root => {
  const ctl = add(root, 'div', 'ctl'), a = add(root, 'div'), out = readout(root);
  const s = 52, cx = 230, cy = 180, X = (x, y) => [cx + s * x, cy - s * y];
  let ang = 20, len = 3, s1 = 1, s2 = 0.5;
  const draw = () => {
    const vx = len * Math.cos(ang * PI / 180), vy = len * Math.sin(ang * PI / 180), n2 = s1 * s1 + s2 * s2;
    let q = '';
    const val = s1 * vx + s2 * vy;
    if (n2 > 0.01) for (let k = -14; k <= 14; k++) {
      let lo = -30, hi = 30;
      const p0 = [k * s1 / n2, k * s2 / n2], d = [-s2, s1], lim = [4.3, 3.3];
      let ok = true;
      for (let i = 0; i < 2; i++) { if (Math.abs(d[i]) < 1e-9) { if (Math.abs(p0[i]) > lim[i]) ok = false; continue; } const u = (-lim[i] - p0[i]) / d[i], v = (lim[i] - p0[i]) / d[i]; lo = Math.max(lo, Math.min(u, v)); hi = Math.min(hi, Math.max(u, v)); }
      if (!ok || hi <= lo) continue;
      const crossed = (val > 0 && k > 0 && k <= val) || (val < 0 && k < 0 && k >= val);
      q += L(...X(p0[0] + lo * d[0], p0[1] + lo * d[1]), ...X(p0[0] + hi * d[0], p0[1] + hi * d[1]), k === 0 ? 's-ink' : crossed ? 's-acc thick' : 's-grid');
      const tt = hi; q += T(...X(p0[0] + tt * d[0], p0[1] + tt * d[1]), String(k), 'tm small');
    }
    q += A(...X(0, 0), ...X(vx, vy), 'pen', 'thick') + T(...X(vx * 1.12, vy * 1.12), '**v**', 'tp tb') + C(cx, cy, 4);
    a.innerHTML = S(460, 360, q, 'Covector level lines and a vector', 460);
    out([['σ = (σ₁, σ₂)', `${s1.toFixed(1)}, ${s2.toFixed(1)}`], ['v = (v¹, v²)', `${vx.toFixed(2)}, ${vy.toFixed(2)}`], ['σ(v) = σ₁v¹ + σ₂v²', val.toFixed(2)]]);
  };
  slider(ctl, 'direction of v', -180, 180, 1, ang, v => v + '°', v => { ang = v; draw(); });
  slider(ctl, 'length of v', 0.2, 3.4, 0.1, len, v => v.toFixed(1), v => { len = v; draw(); });
  slider(ctl, 'σ₁', -1.5, 1.5, 0.1, s1, v => v.toFixed(1), v => { s1 = v; draw(); });
  slider(ctl, 'σ₂', -1.5, 1.5, 0.1, s2, v => v.toFixed(1), v => { s2 = v; draw(); });
  draw();
};

W.metric = root => {
  const ctl = add(root, 'div', 'ctl'), a = add(root, 'div'), note = add(root, 'div', 'note');
  const s = 90, cx = 255, cy = 175, eps = 0.2;
  const list = [
    ['Euclidean', (x, y) => [[1, 0], [0, 1]], 'g = δ: the same circle everywhere. Flat.'],
    ['Sheared', (x, y) => [[1, 0.6], [0.6, 1]], 'g₁₂ = 0.6: constant ellipses. Still flat, the coordinate axes are just not perpendicular.'],
    ['diag(1, 1+x²)', (x, y) => [[1, 0], [0, 1 + x * x]], 'Away from x = 0 a step in y is longer than it looks. The ellipses change from place to place; this metric is in fact curved, K = −1/(1+x²)².'],
    ['Sphere (stereographic)', (x, y) => { const w = 4 / (1 + x * x + y * y) ** 2; return [[w, 0], [0, w]]; }, 'Far from the origin a coordinate step covers less real distance on the sphere, so the unit circles grow. Angles are preserved: the circles stay round.']
  ];
  const draw = k => {
    let q = '';
    for (let x = -2; x <= 2; x++) q += L(cx + s * x, 10, cx + s * x, 340, 's-grid') + T(cx + s * x + 4, 346, String(x), 'tm small', 'start');
    for (const y of [-1.5, -0.75, 0, 0.75, 1.5]) q += L(45, cy - s * y, 465, cy - s * y, 's-grid') + T(40, cy - s * y + 4, String(y), 'tm small', 'end');
    for (let x = -2; x <= 2; x++) for (const y of [-1.5, -0.75, 0, 0.75, 1.5]) {
      const g = list[k][1](x, y), e = k === 3 ? 0.11 : eps;
      const pts = range(0, TAU, 48).map(t => { const c = Math.cos(t), sn = Math.sin(t), n = Math.sqrt(g[0][0] * c * c + 2 * g[0][1] * c * sn + g[1][1] * sn * sn); return [cx + s * (x + e * c / n), cy - s * (y + e * sn / n)]; });
      q += poly(pts, 'f-accsoft', true) + poly(pts, 's-acc', true) + C(cx + s * x, cy - s * y, 2);
    }
    a.innerHTML = S(485, 355, q, 'Unit ellipses of the chosen metric', 480);
    note.textContent = list[k][2];
  };
  choice(ctl, list.map(l => l[0]), draw);
  draw(0);
};

W.transport = root => {
  const ctl = add(root, 'div', 'ctl'), a = add(root, 'div'), out = readout(root);
  let th = 60 * PI / 180, phi = 0;
  const az = 0.5, el0 = 0.55, r = 135, cx = 210, cy = 160;
  const cam = [Math.cos(el0) * Math.cos(az), Math.cos(el0) * Math.sin(az), Math.sin(el0)], right = [-Math.sin(az), Math.cos(az), 0], up = [-Math.sin(el0) * Math.cos(az), -Math.sin(el0) * Math.sin(az), Math.cos(el0)];
  const dot = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
  const pr = p => [cx + r * dot(p, right), cy - r * dot(p, up)];
  const pt = (t, f) => [Math.sin(t) * Math.cos(f), Math.sin(t) * Math.sin(f), Math.cos(t)];
  const circle = (t, from, to, cls) => {
    let q = '', run = [], vis = null;
    for (const f of range(from, to, 120)) {
      const p = pt(t, f), v = dot(p, cam) >= 0;
      if (vis !== null && v !== vis) { run.push(pr(p)); q += poly(run, vis ? cls : cls + ' dash'); run = []; }
      run.push(pr(p)); vis = v;
    }
    return q + (run.length > 1 ? poly(run, vis ? cls : cls + ' dash') : '');
  };
  const arrow = (f, col) => {
    const al = -Math.cos(th) * f, p = pt(th, f);
    const et = [Math.cos(th) * Math.cos(f), Math.cos(th) * Math.sin(f), -Math.sin(th)], ef = [-Math.sin(f), Math.cos(f), 0];
    const tip = p.map((v, i) => v + 0.36 * (Math.cos(al) * et[i] + Math.sin(al) * ef[i]));
    return A(...pr(p), ...pr(tip), col, 'thick') + C(...pr(p), 3.5);
  };
  const draw = () => {
    let q = C(cx, cy, r, 'f-mutsoft') + C(cx, cy, r, 's-mut');
    q += circle(PI / 2, 0, TAU, 's-grid') + circle(th, 0, TAU, 's-mut') + circle(th, 0, phi, 's-acc thick');
    q += arrow(0, 'amb') + arrow(phi, 'pen') + T(...pr([0, 0, 1.1]), 'N', 'tb');
    // dial: direction measured in the local (south, east) frame
    const al = -Math.cos(th) * phi, dx = 420, dy = 110;
    q += C(dx, dy, 45, 's-grid') + A(dx, dy, dx, dy + 42, 'amb') + A(dx, dy, dx + 42 * Math.sin(al), dy + 42 * Math.cos(al), 'pen', 'thick') + T(dx, dy + 62, 'south', 'tm small') + T(dx + 58, dy + 4, 'east', 'tm small') + T(dx, dy - 56, 'local compass', 'tm');
    q += T(400, 220, 'amber: at the start', 'ta2') + T(400, 240, 'purple: now', 'tp');
    a.innerHTML = S(500, 320, q, 'Parallel transport around a latitude circle', 520);
  };
  const info = () => { const turn = 360 * (1 - Math.cos(th)); out([['colatitude θ', (th * 180 / PI).toFixed(0) + '°'], ['enclosed area / a²', (TAU * (1 - Math.cos(th))).toFixed(3) + ' sr'], ['rotation after one lap', turn.toFixed(1) + '°'], ['same as (mod 360°)', (turn % 360).toFixed(1) + '°']]); };
  slider(ctl, 'colatitude θ', 5, 175, 1, 60, v => v + '°', v => { th = v * PI / 180; info(); draw(); });
  const lap = slider(ctl, 'how far round', 0, 360, 1, 0, v => v.toFixed(0) + '°', v => { phi = v * PI / 180; draw(); });
  animate(root, ctl, dt => { phi = (phi + dt * 0.8) % (TAU + 0.8); const shown = Math.min(phi, TAU); lap.set(shown * 180 / PI); const keep = phi; phi = shown; draw(); phi = keep; });
  info(); draw();
};

W.christoffel = root => {
  const ctl = add(root, 'div', 'ctl'), body = add(root, 'div');
  const items = [
    ['Plane (polar)', '\\d s^2=\\d r^2+r^2\\d\\theta^2', ['\\Gamma^r{}_{\\theta\\theta}=-r', '\\Gamma^\\theta{}_{r\\theta}=\\Gamma^\\theta{}_{\\theta r}=\\dfrac1r'], 'K=0', 'Non-zero Christoffel symbols but zero curvature: they come from the coordinates, not the surface.'],
    ['Sphere', '\\d s^2=a^2(\\d\\theta^2+\\sin^2\\theta\\,\\d\\phi^2)', ['\\Gamma^\\theta{}_{\\phi\\phi}=-\\sin\\theta\\cos\\theta', '\\Gamma^\\phi{}_{\\theta\\phi}=\\Gamma^\\phi{}_{\\phi\\theta}=\\cot\\theta'], 'K=\\dfrac1{a^2},\\quad R=\\dfrac{2}{a^2}', 'Constant positive curvature: nearby geodesics converge.'],
    ['Cylinder', '\\d s^2=a^2\\d\\phi^2+\\d z^2', ['\\text{all }\\Gamma=0'], 'K=0', 'Looks bent from outside but is intrinsically flat: it can be unrolled.'],
    ['Cone', '\\d s^2=\\d r^2+\\alpha^2r^2\\d\\phi^2', ['\\Gamma^r{}_{\\phi\\phi}=-\\alpha^2r', '\\Gamma^\\phi{}_{r\\phi}=\\dfrac1r'], 'K=0\\ (r>0)', 'Flat everywhere except the apex, where the curvature is concentrated.'],
    ['Hyperbolic plane', '\\d s^2=\\dfrac{\\d x^2+\\d y^2}{y^2}', ['\\Gamma^x{}_{xy}=-\\dfrac1y', '\\Gamma^y{}_{xx}=\\dfrac1y', '\\Gamma^y{}_{yy}=-\\dfrac1y'], 'K=-1', 'Constant negative curvature: geodesics diverge exponentially.'],
    ['Torus', '\\d s^2=b^2\\d\\theta^2+(a+b\\cos\\theta)^2\\d\\phi^2', ['\\Gamma^\\theta{}_{\\phi\\phi}=\\dfrac{(a+b\\cos\\theta)\\sin\\theta}{b}', '\\Gamma^\\phi{}_{\\theta\\phi}=-\\dfrac{b\\sin\\theta}{a+b\\cos\\theta}'], 'K=\\dfrac{\\cos\\theta}{b\\,(a+b\\cos\\theta)}', 'Positive curvature on the outer side, negative on the inner side.'],
    ['diag(1, 1+x²)', '\\d s^2=\\d x^2+(1+x^2)\\,\\d y^2', ['\\Gamma^x{}_{yy}=-x', '\\Gamma^y{}_{xy}=\\dfrac{x}{1+x^2}'], 'K=-\\dfrac{1}{(1+x^2)^2}', 'Curved, with negative curvature strongest at x = 0.']
  ];
  const draw = k => {
    const [, metric, gam, curv, note] = items[k];
    body.innerHTML = `<div class="dm">${metric}</div><div class="cols"><div class="box"><p class="bt">Christoffel symbols</p>${gam.map(g => `<div class="dm">${g}</div>`).join('')}</div><div class="box"><p class="bt">Gaussian curvature</p><div class="dm">${curv}</div><p>${note}</p></div></div>`;
    renderMath(body);
  };
  choice(ctl, items.map(i => i[0]), draw, 1);
  draw(1);
};

W.jacobi = root => {
  const ctl = add(root, 'div', 'ctl'), a = add(root, 'div'), out = readout(root);
  const w = (k, s) => k > 1e-6 ? Math.cos(Math.sqrt(k) * s) : k < -1e-6 ? Math.cosh(Math.sqrt(-k) * s) : 1;
  const draw = k => {
    const p = Plot({ x0: 52, w: 410, h: 240, xr: [0, 5], yr: [-2, 4], xticks: [0, 1, 2, 3, 4, 5], yticks: [-2, -1, 0, 1, 2, 3, 4], xlabel: 'distance *s* along the geodesics', ylabel: 'separation *w*/*w*_{0}' });
    const ss = range(0, 5, 300);
    a.innerHTML = S(480, 300, p.frame() + L(p.X(0), p.Y(0), p.X(5), p.Y(0), 's-axis') + p.curve(ss.map(s => [s, w(k, s)]), 's-pen thick'), 'Geodesic separation against distance', 500);
    out([['curvature K', k.toFixed(2)], ['behaviour', k > 1e-6 ? 'converge (cosine)' : k < -1e-6 ? 'diverge (cosh)' : 'stay parallel'], ['first crossing', k > 1e-6 && PI / (2 * Math.sqrt(k)) < 50 ? 's = ' + (PI / (2 * Math.sqrt(k))).toFixed(2) : 'never']]);
  };
  slider(ctl, 'curvature K', -1, 1, 0.05, 0.5, v => v.toFixed(2), draw);
  draw(0.5);
};

/* ---------- chapter 4 ---------- */
W.tmunu = root => {
  const grid = add(root, 'div', 'tgrid ctl'), pair = add(root, 'div', 'pair'), a = add(pair, 'div'), note = add(pair, 'div', 'note');
  const ax = ['t', 'x', 'y', 'z'], dirs = { 1: [1, 0, 0], 2: [0, 1, 0], 3: [0, 0, 1] };
  const pr = (x, y, z) => [120 + 90 * x + 45 * y, 180 - 90 * z - 32 * y];
  const faces = { 1: [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]], 2: [[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]], 3: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]] };
  const draw = (m, n) => {
    let q = '';
    const F = f => f.map(v => pr(...v));
    if (n === 0) for (const k of [1, 2, 3]) q += poly(F(faces[k]), 'f-ambsoft', true); else q += poly(F(faces[n]), 'f-ambsoft', true) + poly(F(faces[n]), 's-amb thick', true);
    const V = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
    for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) if (V[i].reduce((s, v, k) => s + Math.abs(v - V[j][k]), 0) === 1) q += L(...pr(...V[i]), ...pr(...V[j]), 's-ink');
    const c = n ? faces[n].reduce((s, v) => s.map((x, i) => x + v[i] / 4), [0, 0, 0]) : [0.5, 0.5, 0.5];
    if (m) { const d = dirs[m]; q += A(...pr(...c), ...pr(...c.map((v, i) => v + d[i] * 0.6)), 'pen', 'thick', 11) + T(...pr(...c.map((v, i) => v + d[i] * 0.78)), '*p*^{' + ax[m] + '}', 'tp tb'); }
    else q += C(...pr(...c), 9, 'f-pen') + T(pr(...c)[0], pr(...c)[1] - 15, 'energy', 'tp tb');
    q += A(20, 220, 60, 220, 'mut') + T(68, 224, '*x*', 'tm') + A(20, 220, 40, 206, 'mut') + T(48, 203, '*y*', 'tm') + A(20, 220, 20, 180, 'mut') + T(20, 172, '*z*', 'tm');
    a.innerHTML = S(320, 232, q, 'Flux of four-momentum through a surface', 340);
    let name, text;
    if (!m && !n) { name = 'Energy density'; text = 'Energy per unit volume. For slow matter it is ρc², which is what gravitates in the Newtonian limit.'; }
    else if (!m) { name = `Energy flux in ${ax[n]}, divided by c`; text = `Energy crossing unit area facing ${ax[n]} per unit time, divided by c.`; }
    else if (!n) { name = `${ax[m]}-momentum density, times c`; text = `c times the amount of ${ax[m]}-momentum per unit volume. Symmetry makes it equal to the energy flux T^0${ax[m]}.`; }
    else if (m === n) { name = `Normal stress (pressure) along ${ax[m]}`; text = `${ax[m]}-momentum crossing unit area facing ${ax[n]} per unit time: a push perpendicular to the face.`; }
    else { name = `Shear stress`; text = `${ax[m]}-momentum crossing unit area facing ${ax[n]} per unit time: a force along ${ax[m]} on a face whose normal is ${ax[n]}.`; }
    note.innerHTML = `<b>T<sup>${ax[m]}${ax[n]}</sup>: ${name}</b><br>${text}`;
  };
  const bs = [];
  for (let m = 0; m < 4; m++) for (let n = 0; n < 4; n++) {
    const b = add(grid, 'button', '', `T<sup>${ax[m]}${ax[n]}</sup>`);
    b.type = 'button'; bs.push(b);
    b.onclick = () => { bs.forEach(x => x.classList.toggle('on', x === b)); draw(m, n); };
  }
  bs[0].classList.add('on'); draw(0, 0);
};

W.dustball = root => {
  const ctl = add(root, 'div', 'ctl'), a = add(root, 'div'), out = readout(root);
  const draw = s => {
    const d = 0.3 * s * s, e = 0.2 * s * s, r = 70;
    let q = T(130, 24, 'inside matter (Ricci)', 'tb') + T(390, 24, 'in vacuum near a star (Weyl)', 'tb');
    q += ringShape(130, 150, r, 1, 1, 's-mut dash') + ringShape(130, 150, r, 1 - d, 1 - d, 's-acc thick', 'f-acc');
    q += ringShape(390, 150, r, 1, 1, 's-mut dash') + ringShape(390, 150, r, Math.exp(-e), Math.exp(2 * e), 's-pen thick', 'f-pen');
    q += C(390, 330, 28, 'f-ambsoft') + C(390, 330, 28, 's-amb') + T(390, 335, 'star', 'ta2 tb') + T(130, 300, 'all directions shrink together', 'tm');
    a.innerHTML = S(520, 365, q, 'Ricci focusing compared with Weyl tidal distortion', 540);
    out([['volume, inside matter', ((1 - d) ** 3).toFixed(2) + ' × start'], ['volume, vacuum', '1.00 × start'], ['shape, vacuum', (Math.exp(3 * e)).toFixed(2) + ' : 1']]);
  };
  slider(ctl, 'time', 0, 1, 0.01, 0.7, v => v.toFixed(2), draw);
  draw(0.7);
};

/* ---------- chapter 5 ---------- */
W.rs = root => {
  const ctl = add(root, 'div', 'ctl'), a = add(root, 'div'), out = readout(root), ctl2 = add(root, 'div', 'ctl');
  ctl2.style.marginTop = '10px';
  let lm = 0, lr = Math.log10(6.96e8);
  const len = v => v < 1 ? sci(v * 1000) + ' mm' : v < 1000 ? sci(v) + ' m' : v < 1.5e10 ? sci(v / 1000) + ' km' : sci(v / 1.496e11) + ' au';
  const draw = () => {
    const rs = 2953 * 10 ** lm, rad = 10 ** lr, c = rs / rad;
    out([['mass', sci(10 ** lm) + ' M⊙'], ['radius R', len(rad)], ['Schwarzschild radius', len(rs)], ['compactness r_s / R', sci(Math.min(c, 1e12))], ['surface clock rate', c < 1 ? (c < 1e-3 ? '1 − ' + sci(c / 2) : Math.sqrt(1 - c).toFixed(4)) : 'inside horizon']]);
    const X = v => 30 + (Math.max(-10, Math.min(0, v)) + 10) * 44;
    let q = L(30, 40, 470, 40, 's-ink') + T(30, 16, 'compactness r_{s}/R (log scale)', 'tm', 'start');
    for (let k = -10; k <= 0; k += 2) q += L(X(k), 36, X(k), 44, 's-ink') + T(X(k), 60, k ? '10^{' + String(k).replace('-', '−') + '}' : '1', 'tm small');
    q += C(X(Math.log10(c)), 40, 8, c >= 0.999 ? 'f-ink' : 'f-pen') + (c >= 0.999 ? T(470, 16, 'black hole', 'tb', 'end') : '');
    a.innerHTML = S(500, 70, q, 'Compactness scale', 540);
  };
  const m = slider(ctl, 'mass (log M⊙)', -6, 10, 0.01, lm, v => sci(10 ** v, 1), v => { lm = v; draw(); });
  const rr = slider(ctl, 'radius (log m)', 2, 14, 0.01, lr, v => len(10 ** v), v => { lr = v; draw(); });
  const pre = [['Earth', 3.0e-6, 6.371e6], ['Sun', 1, 6.96e8], ['White dwarf (Sirius B)', 1.02, 5.8e6], ['Neutron star', 1.4, 1.2e4], ['Sgr A*', 4.3e6, null], ['M87*', 6.5e9, null]];
  choice(ctl2, pre.map(p => p[0]), k => { const [, mass, rad] = pre[k]; lm = Math.log10(mass); lr = Math.log10(rad || 2953 * mass); m.set(lm); rr.set(lr); draw(); }, 1);
  draw();
};

W.clocks = root => {
  const ctl = add(root, 'div', 'ctl'), pair = add(root, 'div', 'pair'), a = add(pair, 'div'), b = add(pair, 'div'), out = readout(root);
  let x = 2, t = 0;
  const f = v => Math.sqrt(1 - 1 / v);
  const face = (cx, ang, name, col) => C(cx, 80, 55, 's-ink thick') + A(cx, 80, cx + 44 * Math.sin(ang), 80 - 44 * Math.cos(ang), col, 'thick') + C(cx, 80, 3) + T(cx, 160, name, 'tb');
  const clocks = () => b.innerHTML = S(300, 170, face(75, t, 'far away', 'acc') + face(225, t * f(x), 'at radius r', 'pen'), 'Two clocks running at different rates', 320);
  const draw = () => {
    const p = Plot({ x0: 44, w: 280, h: 180, xr: [1, 10], yr: [0, 1], xticks: [1, 2, 4, 6, 8, 10], yticks: [0, 0.25, 0.5, 0.75, 1], xlabel: '*r* / *r*_{s}', ylabel: 'd*τ*/d*t*' });
    a.innerHTML = S(340, 236, p.frame() + p.curve([...range(1, 1.2, 80), ...range(1.21, 10, 200)].map(v => [v, f(v)]), 's-acc thick') + C(p.X(x), p.Y(f(x)), 6, 'f-pen'), 'Clock rate against radius', 360);
    out([['r / r_s', x.toFixed(3)], ['clock rate dτ/dt', f(x).toFixed(4)], ['redshift z seen far away', (1 / f(x) - 1).toFixed(4)], ['local g_tt', (-(1 - 1 / x)).toFixed(3)]]);
    clocks();
  };
  slider(ctl, 'r / r_s', 1.001, 10, 0.001, x, v => v.toFixed(3), v => { x = v; draw(); });
  animate(root, ctl, dt => { t += dt * 2; clocks(); });
  draw();
};

W.orbit = root => {
  const ctl = add(root, 'div', 'ctl'), ctl2 = add(root, 'div', 'ctl'), pre = add(root, 'div', 'ctl'), pair = add(root, 'div', 'pair'), a = add(pair, 'div'), b = add(pair, 'div'), out = readout(root);
  let light = false, l = 2, En = 0.975, bb = 3, path = [], idx = 0, end = '', scale = 1;
  const V = r => light ? bb * bb * (1 - 1 / r) / (r * r) : (1 - 1 / r) * (1 + l * l / (r * r));
  const dV = r => light ? bb * bb * (-2 / r ** 3 + 3 / r ** 4) : 1 / r ** 2 - 2 * l * l / r ** 3 + 3 * l * l / r ** 4;
  const E2 = () => light ? 1 : En * En;
  const solve = () => {
    const e2 = E2(), L0 = light ? bb : l;
    let r, v;
    const far = 25;
    if (e2 >= V(far)) { r = far; v = -Math.sqrt(Math.max(0, e2 - V(r))); }
    else {
      let hi = far, lo = far;
      while (lo > 1.0005 && V(lo) > e2) { hi = lo; lo -= 0.01; }
      for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (V(m) <= e2) lo = m; else hi = m; }
      r = lo; v = 0;
    }
    let phi = light ? PI - Math.asin(Math.min(1, bb / far)) : 0;
    path = []; end = 'orbiting';
    const acc = x => -0.5 * dV(x), phi0 = phi;
    for (let i = 0; i < 12000; i++) {
      path.push([r, phi]);
      const h = 0.012 * Math.max(1, r) ** 1.5;
      const k1r = v, k1v = acc(r), k2r = v + h / 2 * k1v, k2v = acc(r + h / 2 * k1r), k3r = v + h / 2 * k2v, k3v = acc(r + h / 2 * k2r), k4r = v + h * k3v, k4v = acc(r + h * k3r);
      const r1 = r + h / 6 * (k1r + 2 * k2r + 2 * k3r + k4r);
      phi += h * L0 / 2 * (1 / (r * r) + 1 / (r1 * r1));
      r = r1; v += h / 6 * (k1v + 2 * k2v + 2 * k3v + k4v);
      if (r <= 1) { path.push([1, phi]); end = 'falls through the horizon'; break; }
      if (r > far * 1.02 && v > 0) { end = 'escapes'; break; }
      if (Math.abs(phi - phi0) > 14 * PI) break;
    }
    idx = 0;
    scale = Math.max(3.4, Math.min(26, 1.08 * Math.max(...path.map(p => p[0]))));
  };
  const drawStatic = () => {
    const e2 = E2(), rmax = scale < 8 ? 8 : scale;
    let ymin, ymax;
    if (light) { ymin = 0; ymax = Math.max(1.6, V(1.5) * 1.15); }
    else {
      const vals = range(1.5, rmax, 200).map(V);
      const s3 = l * l > 3 ? l * Math.sqrt(l * l - 3) : null;
      ymin = Math.min(0.8, e2 - 0.04, s3 ? V(l * l + s3) - 0.02 : 1);
      ymax = Math.max(1.05, e2 + 0.04, s3 ? Math.min(2.2, V(l * l - s3) + 0.03) : 0, vals[vals.length - 1] + 0.02);
    }
    const gap = Math.max(1, Math.round(rmax / 5));
    const p = Plot({ x0: 56, w: 280, h: 250, xr: [1, rmax], yr: [ymin, ymax], xticks: [1, ...range(1, 8, 7).map(k => Math.round(k) * gap).filter(v => v > 1.5 && v <= rmax)], yticks: range(ymin, ymax, 4).map(v => [v, v.toFixed(2)]), xlabel: '*r* / *r*_{s}', ylabel: light ? '*V*  (energy² = 1)' : '*V*_{eff}  and  *E*^{2}' });
    const rs = [...range(1, 4, 200), ...range(4.02, rmax, 200)];
    a.dataset.base = p.frame() + p.curve(rs.map(r => [r, V(r)]), 's-acc thick') + p.curve([[1, e2], [rmax, e2]], 's-amb thick') + T(p.x0 + p.w - 4, p.Y(e2) - 6, light ? 'E²' : 'E² = ' + e2.toFixed(3), 'ta2', 'end');
    a.plot = p;
  };
  const drawMoving = () => {
    const i = Math.min(path.length - 1, Math.floor(idx)), [r, phi] = path[i], p = a.plot;
    a.innerHTML = S(350, 306, a.dataset.base + (p.X(r) <= p.x0 + p.w ? C(p.X(r), p.Y(E2()), 6, 'f-pen') : ''), 'Effective potential with the energy level', 380);
    const s = 145 / scale, XY = ([rr, f]) => [160 + s * rr * Math.cos(f), 153 - s * rr * Math.sin(f)];
    const vis = path.slice(0, i + 1).map(XY).filter(q => q[0] > 2 && q[0] < 318 && q[1] > 2 && q[1] < 304);
    let q = C(160, 153, 1.5 * s, 's-pen dash') + (light ? '' : C(160, 153, 3 * s, 's-mut dash')) + C(160, 153, s, 'f-ink');
    q += poly(path.map(XY).filter(q => q[0] > 2 && q[0] < 318 && q[1] > 2 && q[1] < 304), 's-grid') + (vis.length > 1 ? poly(vis, 's-acc') : '');
    const now = XY(path[i]);
    if (now[0] > 0 && now[0] < 320 && now[1] > 0 && now[1] < 306) q += C(now[0], now[1], 5, 'f-pen');
    q += T(8, 14, light ? 'dashed: photon sphere 1.5' : 'dashed: 1.5 and ISCO 3', 'tm small', 'start');
    b.innerHTML = S(320, 306, q, 'Path in the equatorial plane', 360);
  };
  const update = () => {
    solve(); drawStatic(); drawMoving();
    out([['outcome', end], light ? ['impact parameter b / r_s', bb.toFixed(3)] : ['L / (c r_s)', l.toFixed(3)], light ? ['critical b', '2.598'] : ['E (rest energy = 1)', En.toFixed(4)], ['orbits traced', ((Math.abs(path[path.length - 1][1] - path[0][1])) / TAU).toFixed(2)]]);
  };
  let sl, se, sb, presetBox;
  const build = () => {
    ctl2.innerHTML = ''; pre.innerHTML = '';
    if (light) {
      sb = slider(ctl2, 'impact parameter b', 0.2, 6, 0.001, bb, v => v.toFixed(3), v => { bb = v; presetBox.clear(); update(); });
      const set = [3.6, 2.6, 2.3];
      presetBox = choice(pre, ['Deflected', 'Nearly circles', 'Captured'], k => { bb = set[k]; sb.set(bb); update(); }, -1);
    } else {
      sl = slider(ctl2, 'angular momentum L', 0, 3.5, 0.001, l, v => v.toFixed(3), v => { l = v; presetBox.clear(); update(); });
      se = slider(ctl2, 'energy E', 0.9, 1.1, 0.0001, En, v => v.toFixed(4), v => { En = v; presetBox.clear(); update(); });
      const rp = L0 => L0 * L0 + L0 * Math.sqrt(L0 * L0 - 3), rm = L0 => L0 * L0 - L0 * Math.sqrt(L0 * L0 - 3);
      const Vt = (r, L0) => (1 - 1 / r) * (1 + L0 * L0 / (r * r));
      const set = [[2, Math.sqrt(Vt(rp(2), 2))], [2, 0.975], [1.9, Math.sqrt(Vt(rm(1.9), 1.9)) - 0.00002], [1.6, 0.97], [2.3, 1.03]];
      presetBox = choice(pre, ['Stable circle', 'Precessing ellipse', 'Zoom–whirl', 'Plunge', 'Fly-by'], k => { [l, En] = set[k]; sl.set(l); se.set(En); update(); }, 1);
    }
  };
  choice(ctl, ['Massive particle', 'Light'], k => { light = !!k; build(); update(); });
  animate(root, ctl, dt => { idx += dt * 420; if (idx > path.length + 200) idx = 0; drawMoving(); });
  build(); update();
  if (reduced) { idx = path.length - 1; drawMoving(); }
};

W.infall = root => {
  const ctl = add(root, 'div', 'ctl'), a = add(root, 'div'), out = readout(root);
  const draw = ri => {
    const k = ri / 2 * Math.sqrt(ri), En = Math.sqrt(1 - 1 / ri), r = n => ri / 2 * (1 + Math.cos(n)), tau = n => k * (n + Math.sin(n));
    const etaH = Math.acos(2 / ri - 1), eta1 = Math.acos(Math.max(-1, 2 * 1.002 / ri - 1));
    const proper = range(0, PI, 300).map(n => [tau(n), r(n)]);
    const coord = [[0, ri]];
    let t = 0;
    const N = 4000;
    for (let i = 0; i < N; i++) {
      const n = eta1 * (i + 0.5) / N, dn = eta1 / N;
      t += En / (1 - 1 / r(n)) * k * (1 + Math.cos(n)) * dn;
      if (i % 20 === 19) coord.push([t, r(eta1 * (i + 1) / N)]);
    }
    const tmax = Math.ceil(Math.max(tau(PI), t) * 1.15);
    for (const x of range(t, tmax, 60)) coord.push([x, 1 + 0.002 * Math.exp(-(x - t))]);
    const step = Math.max(1, Math.round(tmax / 8));
    const p = Plot({ x0: 46, w: 420, h: 240, xr: [0, tmax], yr: [0, Math.ceil(ri)], xticks: range(0, Math.floor(tmax / step), Math.floor(tmax / step)).map(v => Math.round(v * step)), yticks: range(0, Math.ceil(ri), Math.ceil(ri)).map(Math.round), xlabel: 'time (units of *r*_{s}/*c*)', ylabel: '*r* / *r*_{s}' });
    let q = p.frame() + L(p.x0, p.Y(1), p.x0 + p.w, p.Y(1), 's-ink dash') + p.curve(proper, 's-pen thick') + p.curve(coord, 's-acc thick');
    q += C(p.X(tau(etaH)), p.Y(1), 5, 'f-pen') + T(p.x0 + p.w - 6, p.Y(1) - 7, 'horizon', 'tm', 'end');
    q += L(250, 26, 276, 26, 's-pen thick') + T(282, 30, 'faller’s clock τ', 'tp', 'start') + L(250, 46, 276, 46, 's-acc thick') + T(282, 50, 'distant clock *t*', 'ta', 'start');
    a.innerHTML = S(490, 296, q, 'Radius against proper time and coordinate time', 540);
    out([['proper time to horizon', tau(etaH).toFixed(2)], ['proper time to r = 0', tau(PI).toFixed(2)], ['coordinate time to horizon', '∞'], ['for 1 M⊙, to horizon', (tau(etaH) * 9.85).toFixed(1) + ' μs']]);
  };
  slider(ctl, 'start radius r_i / r_s', 1.2, 8, 0.1, 3, v => v.toFixed(1), draw);
  draw(3);
};

/* ---------- chapter 6 ---------- */
const wring = (cx, cy, r, hp, hx, n = 16) => {
  const tr = a => { const x = r * Math.cos(a), y = r * Math.sin(a); return [cx + x * (1 + hp / 2) + y * hx / 2, cy - (y * (1 - hp / 2) + x * hx / 2)]; };
  let q = C(cx, cy, r, 's-mut dash') + poly(range(0, TAU, 80).map(tr), 's-acc', true) + C(cx, cy, 3);
  for (let k = 0; k < n; k++) q += C(...tr(k / n * TAU), 6, 'f-pen');
  return q;
};
W.polarization = root => {
  const ctl = add(root, 'div', 'ctl'), pair = add(root, 'div', 'pair'), a = add(pair, 'div'), b = add(pair, 'div');
  let mode = 0, amp = 0.5, t = PI / 5;
  const h = s => mode === 0 ? [amp * Math.cos(s), 0] : mode === 1 ? [0, amp * Math.cos(s)] : [amp * Math.cos(s), amp * Math.sin(s)];
  const draw = () => {
    const [hp, hx] = h(t);
    a.innerHTML = S(300, 260, wring(150, 130, 85, hp, hx), 'Ring of test masses', 320);
    const p = Plot({ x0: 40, w: 270, h: 160, xr: [0, 2 * TAU], yr: [-1, 1], yticks: [-1, 0, 1], xticks: [[0, '0'], [TAU / 2, 'T/2'], [TAU, 'T'], [1.5 * TAU, '3T/2'], [2 * TAU, '2T']] });
    const ss = range(0, 2 * TAU, 160), now = t % (2 * TAU);
    b.innerHTML = S(320, 220, p.frame() + p.curve(ss.map(s => [s, h(s)[0]]), 's-acc thick') + p.curve(ss.map(s => [s, h(s)[1]]), 's-amb thick dash') + L(p.X(now), p.y0, p.X(now), p.y0 + p.h, 's-pen') + T(80, 214, '*h*_{+} (solid)', 'ta') + T(240, 214, '*h*_{×} (dashed)', 'ta2'), 'The two strain components against time', 340);
  };
  choice(ctl, ['Plus +', 'Cross ×', 'Circular'], k => { mode = k; draw(); });
  slider(ctl, 'amplitude (hugely exaggerated)', 0, 0.8, 0.02, amp, v => v.toFixed(2), v => { amp = v; draw(); });
  animate(root, ctl, dt => { t = (t + dt * 2.2) % (2 * TAU); draw(); });
  draw();
};

W.chirp = root => {
  const ctl = add(root, 'div', 'ctl'), pre = add(root, 'div', 'ctl'), a = add(root, 'div'), out = readout(root), note = add(root, 'div', 'note');
  let m1 = 36, m2 = 29, D = 410;
  const MS = 4.9255e-6, c = 2.998e8;
  const draw = () => {
    const M = m1 + m2, mc = Math.pow(m1 * m2, 0.6) / Math.pow(M, 0.2), tm = mc * MS;
    const f = tau => Math.pow(5 / (256 * tau), 3 / 8) * Math.pow(tm, -5 / 8) / PI;
    const tauOf = fr => 5 / 256 * Math.pow(PI * fr, -8 / 3) * Math.pow(tm, -5 / 3);
    const h = fr => 4 / (D * 3.0857e22) * Math.pow(tm * c, 5 / 3) * Math.pow(PI * fr / c, 2 / 3);
    const fisco = 4397 / M, te = tauOf(fisco), tw = Math.max(5 * tm * Math.pow(30 * PI, 1.6), te * 3);
    const e = Math.floor(Math.log10(h(fisco))), unit = 10 ** e, top = Math.ceil(h(fisco) / unit) + 0.5;
    const ts = range(0, 1, 2400).map(u => tw - (tw - te) * u);
    const p = Plot({ x0: 52, y0: 12, w: 430, h: 150, xr: [-tw, 0], yr: [-top, top], yticks: [-Math.floor(top), 0, Math.floor(top)], xticks: range(-tw, 0, 4).map(v => [v, v ? v.toPrecision(2) : '0']), ylabel: '*h* (10^{' + String(e).replace('-', '−') + '})' });
    const fm = Math.ceil(fisco * 1.1 / 50) * 50;
    const q = Plot({ x0: 52, y0: 200, w: 430, h: 120, xr: [-tw, 0], yr: [0, fm], yticks: [0, fm / 2, fm], xticks: range(-tw, 0, 4).map(v => [v, v ? v.toPrecision(2) : '0']), ylabel: '*f* (Hz)', xlabel: 'time before coalescence (s)' });
    a.innerHTML = S(500, 362, p.frame() + p.curve(ts.map(t => [-t, h(f(t)) / unit * Math.cos(-2 * Math.pow(t / (5 * tm), 0.625))]), 's-acc') + q.frame() + q.curve(ts.map(t => [-t, f(t)]), 's-pen thick'), 'Inspiral waveform and frequency', 580);
    const t30 = tauOf(30);
    out([['chirp mass ℳ', mc.toFixed(2) + ' M⊙'], ['total mass M', M.toFixed(1) + ' M⊙'], ['frequency at ISCO', fisco.toFixed(0) + ' Hz'], ['time from 30 Hz to merger', fisco < 30 ? '—' : t30 < 1 ? (t30 * 1000).toFixed(0) + ' ms' : sci(t30) + ' s'], ['strain at ISCO', sci(h(fisco), 1)], ['arm change over 4 km', sci(h(fisco) * 4000, 1) + ' m']]);
    note.textContent = 'Leading-order inspiral only, for an optimally placed, face-on source, with redshift ignored. The curve stops at the innermost stable orbit; the merger and ringdown need numerical relativity.';
  };
  const a1 = slider(ctl, 'm₁ (M⊙)', 1, 80, 0.1, m1, v => v.toFixed(1), v => { m1 = v; draw(); });
  const a2 = slider(ctl, 'm₂ (M⊙)', 1, 80, 0.1, m2, v => v.toFixed(1), v => { m2 = v; draw(); });
  const a3 = slider(ctl, 'distance', 1, 3.5, 0.01, Math.log10(D), v => (10 ** v).toFixed(0) + ' Mpc', v => { D = 10 ** v; draw(); });
  const set = [[36, 29, 410], [1.4, 1.4, 40], [10, 1.4, 250]];
  choice(pre, ['Like GW150914', 'Two neutron stars at 40 Mpc', 'Black hole + neutron star'], k => { [m1, m2, D] = set[k]; a1.set(m1); a2.set(m2); a3.set(Math.log10(D)); draw(); });
  draw();
};

W.interferometer = root => {
  const ctl = add(root, 'div', 'ctl'), pair = add(root, 'div', 'pair'), a = add(pair, 'div'), b = add(pair, 'div');
  let amp = 0.25, t = PI / 5;
  const light = s => Math.sin(PI / 2 * amp / 0.4 * Math.cos(s)) ** 2;
  const draw = () => {
    const h = amp * Math.cos(t), lx = 150 * (1 + h / 2), ly = 150 * (1 - h / 2), bx = 60, by = 220;
    let q = R(4, by - 14, 34, 28, 's-ink', 4) + L(38, by, bx, by, 's-pen thick') + L(bx - 14, by + 14, bx + 14, by - 14, 's-acc thick');
    q += L(bx, by, bx + lx, by, 's-pen thick') + L(bx, by, bx, by - ly, 's-pen thick') + R(bx + lx, by - 18, 8, 36, 'f-ink', 2) + R(bx - 18, by - ly - 8, 36, 8, 'f-ink', 2);
    q += L(bx, by, bx, by + 40, 's-pen dash') + C(bx, by + 60, 20, 's-ink') + C(bx, by + 60, 19, 'f-amb', `style="opacity:${light(t).toFixed(3)}"`);
    q += T(bx + 90, by - 12, '*x* arm', 'tm') + T(bx + 12, by - 100, '*y* arm', 'tm', 'start') + T(bx + 30, by + 66, 'photodetector', '', 'start');
    a.innerHTML = S(290, 305, q, 'Interferometer arms changing length', 320);
    const p = Plot({ x0: 40, y0: 20, w: 270, h: 90, xr: [0, 2 * TAU], yr: [-0.45, 0.45], yticks: [0] });
    const r = Plot({ x0: 40, y0: 150, w: 270, h: 90, xr: [0, 2 * TAU], yr: [0, 1.05], yticks: [0, 1], xticks: [[0, '0'], [TAU, 'T'], [2 * TAU, '2T']] });
    const ss = range(0, 2 * TAU, 200), now = t % (2 * TAU);
    b.innerHTML = S(320, 270, p.frame() + p.curve(ss.map(s => [s, amp * Math.cos(s)]), 's-acc thick') + T(40, 14, 'arm difference ∝ *h*(*t*)', 'ta', 'start') + r.frame() + r.curve(ss.map(s => [s, light(s)]), 's-amb thick') + T(40, 144, 'light at the detector', 'ta2', 'start') + L(p.X(now), 20, p.X(now), 240, 's-pen'), 'Arm difference and output light', 340);
  };
  slider(ctl, 'strain (exaggerated about 10²⁰ times)', 0, 0.4, 0.01, amp, v => v.toFixed(2), v => { amp = v; draw(); });
  animate(root, ctl, dt => { t = (t + dt * 2) % (2 * TAU); draw(); });
  add(root, 'div', 'note', 'At an exactly dark fringe, as drawn, light appears twice per wave cycle. Real detectors add a tiny offset so that the output follows h(t) itself.');
  draw();
};
