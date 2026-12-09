const { T, L, C, E, R, P, A, QA, poly, head, svg, Plot, range, f1 } = require('./lib.js');
const F = {};
const PI = Math.PI;

F.flamm = () => {
  const pr = (r, a) => { const z = 2 * Math.sqrt(r - 1); return [270 + 52 * r * Math.cos(a), 232 + 17 * r * Math.sin(a) - 38 * z]; };
  let b = '';
  for (const r of [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5]) b += poly(range(0, 2 * PI, 90).map(a => pr(r, a)), r === 1 ? 's-pen thick' : 's-acc');
  for (let k = 0; k < 16; k++) b += poly(range(1, 4.5, 50).map(r => pr(r, k * PI / 8)), 's-grid');
  const p = pr(1, PI / 2); b += T(p[0], p[1] + 24, 'throat: *r* = *r*_{s}', 'tp') + T(270, 298, 'circle circumference stays 2π*r*; radial distance is stretched', 'tm');
  return svg(540, 308, b, 'Flamm paraboloid');
};

F.nullDH = () => {
  const p = Plot({ xr: [0, 7], yr: [-6, 6], xticks: [0, 1, 2, 3, 4, 5, 6, 7], yticks: [-6, -3, 0, 3, 6], xlabel: '*r* / *r*_{s}', ylabel: '*ct* / *r*_{s}', h: 300 });
  const g = x => x + Math.log(Math.abs(x - 1)) - (4 + Math.log(3));
  const xs = [...range(1.00001, 1.01, 20), ...range(1.011, 1.2, 30), ...range(1.21, 7, 100)];
  let b = p.frame() + L(p.X(1), p.y0, p.X(1), p.y0 + p.h, 's-ink dash') + p.curve(xs.map(x => [x, g(x)]), 's-acc thick') + p.curve(xs.map(x => [x, -g(x)]), 's-amb thick');
  b += C(p.X(4), p.Y(0), 5, 'f-ink') + T(p.X(5.6), p.Y(3.4), 'outgoing', 'ta tb') + T(p.X(5.6), p.Y(-3.4), 'ingoing', 'ta2 tb') + T(p.X(1) - 6, p.y0 + 16, '*r* = *r*_{s}', '', 'end');
  return svg(530, 356, b, 'Radial null geodesics in Schwarzschild coordinates');
};

F.rpm = () => {
  const p = Plot({ xr: [0, 6], yr: [0, 60], w: 330, h: 270, xticks: [0, 1, 2, 3, 4, 5, 6], yticks: [0, 10, 20, 30, 40, 50, 60], xlabel: 'ℓ = *L* / (*c r*_{s})', ylabel: 'circular-orbit radius *r* / *r*_{s}' });
  const l = range(Math.sqrt(3), 6, 200);
  let b = p.frame() + p.curve(l.map(x => [x, x * x + x * Math.sqrt(Math.max(0, x * x - 3))]), 's-acc thick') + p.curve(l.map(x => [x, x * x - x * Math.sqrt(Math.max(0, x * x - 3))]), 's-amb thick');
  b += C(p.X(Math.sqrt(3)), p.Y(3), 5, 'f-pen') + T(p.X(1.65), p.Y(9), 'ISCO 3*r*_{s}', 'tp', 'end') + T(p.X(4.4), p.Y(45), 'stable *r*_{+}', 'ta tb', 'end') + T(p.X(5), p.Y(6), 'unstable *r*_{−}', 'ta2 tb');
  return svg(400, 326, b, 'Radii of circular orbits against angular momentum');
};

F.veff = () => {
  const p = Plot({ xr: [1, 100], yr: [0, 1.2], xlog: true, w: 330, h: 270, xticks: [1, 3, 10, 30, 100], yticks: [0, 0.2, 0.4, 0.6, 0.8, 1, 1.2], xlabel: '*r* / *r*_{s} (log scale)', ylabel: '*V*_{eff} / *c*^{2}' });
  let b = p.frame() + L(p.X(1.5), p.y0, p.X(1.5), p.y0 + p.h, 's-mut dash') + L(p.X(3), p.y0, p.X(3), p.y0 + p.h, 's-mut dash') + T(p.X(1.5) - 3, p.y0 + 12, '1.5', 'tm small', 'end') + T(p.X(3) + 4, p.y0 + 12, 'ISCO', 'tm small', 'start');
  const xs = range(0, 2, 300).map(e => 10 ** e);
  const ls = [[0, 'mut', 'ℓ = 0'], [1, 'acc', 'ℓ = 1'], [1.75, 'amb', 'ℓ = 1.75'], [2.1, 'pen', 'ℓ = 2.1']];
  ls.forEach(([l, c], i) => {
    const V = x => (1 - 1 / x) * (1 + l * l / (x * x));
    b += p.curve(xs.map(x => [x, V(x)]), 's-' + c + ' thick');
    if (l * l > 3) { const s = l * Math.sqrt(l * l - 3), a = l * l - s, z = l * l + s; b += R(p.X(a) - 4, p.Y(V(a)) - 4, 8, 8, 'f-' + c) + C(p.X(z), p.Y(V(z)), 4.5, 'f-' + c); }
  });
  ls.slice().reverse().forEach(([l, c, n], i) => b += L(p.X(18), p.Y(0.48 - i * 0.1), p.X(26), p.Y(0.48 - i * 0.1), 's-' + c + ' thick') + T(p.X(29), p.Y(0.48 - i * 0.1) + 4, n, '', 'start'));
  return svg(400, 326, b, 'Timelike effective potential');
};

F.vnull = () => {
  const p = Plot({ xr: [1, 8], yr: [0, 0.18], xticks: [1, 1.5, 3, 4, 5, 6, 7, 8], yticks: [0, 0.05, 0.1, 0.15], xlabel: '*r* / *r*_{s}', ylabel: '*V*_{eff} / (*L*^{2}/*r*_{s}^{2})', h: 250 });
  let b = p.frame() + p.curve(range(1, 8, 300).map(x => [x, (1 - 1 / x) / (x * x)]), 's-acc thick') + L(p.X(1.5), p.Y(4 / 27), p.X(1.5), p.Y(0), 's-pen dash') + C(p.X(1.5), p.Y(4 / 27), 5, 'f-pen');
  b += T(p.X(1.65), p.Y(4 / 27) - 6, 'photon sphere: maximum 4/27 (unstable)', 'tp', 'start');
  return svg(530, 306, b, 'Null effective potential');
};

// photon paths from u'' = -u + (3/2) u^2 with r_s = 1
function photon(b, X0) {
  const r0 = Math.hypot(X0, b);
  let phi = PI - Math.asin(b / r0), u = 1 / r0, v = Math.sqrt(Math.max(0, 1 / (b * b) - u * u + u * u * u));
  const pts = [], h = 0.004, acc = u => -u + 1.5 * u * u;
  for (let i = 0; i < 6000; i++) {
    const r = 1 / u;
    pts.push([r * Math.cos(phi), r * Math.sin(phi)]);
    if (r <= 1 || (v < 0 && r > r0 * 1.05)) break;
    const k1u = v, k1v = acc(u), k2u = v + h / 2 * k1v, k2v = acc(u + h / 2 * k1u), k3u = v + h / 2 * k2v, k3v = acc(u + h / 2 * k2u), k4u = v + h * k3v, k4v = acc(u + h * k3u);
    u += h / 6 * (k1u + 2 * k2u + 2 * k3u + k4u); v += h / 6 * (k1v + 2 * k2v + 2 * k3v + k4v); phi -= h;
    if (u <= 0) break;
  }
  return pts;
}
F.impact = () => {
  const s = 38, cx = 300, cy = 190, X = p => [cx + s * p[0], cy - s * p[1]];
  const cut = pts => pts.map(X).filter(p => p[0] > 6 && p[0] < 534 && p[1] > 6 && p[1] < 374);
  let b = C(cx, cy, 1.5 * s, 's-pen dash') + C(cx, cy, s, 'f-ink');
  const bc = 1.5 * Math.sqrt(3);
  for (const [bv, col] of [[1.7, 'amb'], [bc * 1.0004, 'pen'], [3.6, 'acc']]) {
    const q = cut(photon(bv, 12)); b += poly(q, 's-' + col + ' thick');
    const i = q.findIndex(p => p[0] > 90); if (i > 0) b += head(q[i - 1][0] - 4, q[i - 1][1], q[i][0] + 4, q[i][1], col, 10);
  }
  b += L(10, cy, 530, cy, 's-grid dash') + A(30, cy, 30, cy - 3.6 * s, 'ink') + T(40, cy - 90, '*b*', 'big', 'start');
  b += T(80, 24, '*b* > *b*_{crit}: scattered', 'ta', 'start') + T(80, 118, '*b* ≈ *b*_{crit}: circles', 'tp', 'start') + T(80, 162, '*b* < *b*_{crit}: captured', 'ta2', 'start') + T(cx, cy + 1.5 * s + 18, 'photon sphere', 'tp');
  return svg(540, 380, b, 'Photon paths for three impact parameters');
};

F.conesDH = () => {
  const p = Plot({ x0: 52, y0: 12, w: 420, h: 420, xr: [0, 2], yr: [-1, 1], xticks: [0, 0.5, 1, 1.5, 2], yticks: [-1, -0.5, 0, 0.5, 1], xlabel: '*r* / *r*_{s}', ylabel: '*ct* / *r*_{s}' });
  const g = x => x + Math.log(Math.abs(x - 1));
  const xs = [...range(0, 0.95, 80), ...range(0.951, 0.999999, 60)], xo = [...range(1.000001, 1.05, 60), ...range(1.051, 2, 80)];
  let b = p.frame();
  for (let C0 = -4; C0 <= 4; C0 += 0.5) for (const [sgn, c] of [[1, 'accfaint'], [-1, 'ambfaint']]) b += p.curve(xs.map(x => [x, sgn * g(x) + C0]), 's-' + c) + p.curve(xo.map(x => [x, sgn * g(x) + C0]), 's-' + c);
  b += L(p.X(1), p.y0, p.X(1), p.y0 + p.h, 's-ink thick');
  for (const x of [1.85, 1.15, 0.85, 0.15]) {
    const f = Math.abs(1 - 1 / x), len = 0.17;
    // outside the horizon the future points to +t; inside it points to -r
    const a0 = x > 1 ? Math.atan2(1, f) : Math.atan2(1, -f), a1 = x > 1 ? Math.atan2(1, -f) : Math.atan2(-1, -f) + 2 * PI;
    const o = [p.X(x), p.Y(0)], arc = range(a0, a1, 30).map(t => [p.X(x + len * Math.cos(t)), p.Y(len * Math.sin(t))]);
    b += poly([o, ...arc], 'f-cone', true) + poly([o, ...arc], 's-pen thick', true) + C(o[0], o[1], 3.5) + T(o[0], p.y0 + p.h - 8, String(x), 'tb small');
  }
  b += T(p.X(0.5), p.y0 + 18, 'inside', 'tb') + T(p.X(1.5), p.y0 + 18, 'outside', 'tb') + T(p.X(1) + 5, p.Y(-0.8), '*r*_{s}', '', 'start');
  return svg(490, 476, b, 'Light cones in Schwarzschild coordinates');
};

F.tortoise = () => {
  const p = Plot({ xr: [0, 3], yr: [-4, 4], xticks: [0, 0.5, 1, 1.5, 2, 2.5, 3], yticks: [-4, -2, 0, 2, 4], xlabel: '*r* / *r*_{s}', ylabel: '*r*_{∗} / *r*_{s}', h: 270 });
  const g = x => x + Math.log(Math.abs(x - 1));
  let b = p.frame() + L(p.X(1), p.y0, p.X(1), p.y0 + p.h, 's-ink dash') + p.curve([...range(0, 0.99, 100), ...range(0.991, 0.99999, 60)].map(x => [x, g(x)]), 's-amb thick') + p.curve([...range(1.00001, 1.01, 60), ...range(1.011, 3, 100)].map(x => [x, g(x)]), 's-acc thick');
  b += L(p.x0, p.Y(0), p.x0 + p.w, p.Y(0), 's-axis') + T(p.X(0.45), p.Y(0.8), 'interior', 'ta2 tb') + T(p.X(2.2), p.Y(1.1), 'exterior', 'ta tb');
  return svg(530, 326, b, 'Tortoise coordinate');
};

F.finkelstein = () => {
  const p = Plot({ x0: 52, y0: 12, w: 420, h: 420, xr: [0, 3], yr: [-0.5, 2.5], xticks: [0, 1, 2, 3], yticks: [0, 1, 2], xlabel: '*r* / *r*_{s}', ylabel: '*t*′ / *r*_{s}' });
  let b = p.frame();
  for (let k = 0; k <= 6; k += 0.75) b += p.curve([[0, k], [3, k - 3]], 's-amb');
  const g = x => x + 2 * Math.log(Math.abs(x - 1));
  for (let k = -5; k <= 7; k += 1) b += p.curve([...range(0, 0.99, 100), ...range(0.991, 0.99999, 60)].map(x => [x, g(x) + k]), 's-acc') + p.curve([...range(1.00001, 1.01, 60), ...range(1.011, 3, 100)].map(x => [x, g(x) + k]), 's-acc');
  b += L(p.X(1), p.y0, p.X(1), p.y0 + p.h, 's-ink thick');
  for (const [x, t] of [[2.4, 0.4], [1.5, 0.4], [1, 0.4], [0.5, 0.4], [2.4, 1.6], [1.5, 1.6], [1, 1.6], [0.5, 1.6]]) {
    const len = 0.24, n1 = Math.hypot(x - 1, x + 1);
    const a = [p.X(x - len * 0.707), p.Y(t + len * 0.707)], c = [p.X(x + len * (x - 1) / n1), p.Y(t + len * (x + 1) / n1)], o = [p.X(x), p.Y(t)];
    b += poly([o, a, c], 'f-pensoft', true) + poly([o, a, c], 's-pen thick', true) + E((a[0] + c[0]) / 2, (a[1] + c[1]) / 2, Math.hypot(a[0] - c[0], a[1] - c[1]) / 2, 5, 's-pen', `transform="rotate(${f1(Math.atan2(c[1] - a[1], c[0] - a[0]) * 180 / PI)} ${f1((a[0] + c[0]) / 2)} ${f1((a[1] + c[1]) / 2)})"`) + C(o[0], o[1], 3);
  }
  b += T(p.X(1) + 5, p.y0 + 16, '*r* = *r*_{s}', 'tb', 'start') + T(p.X(2.5), p.y0 + 16, 'outgoing', 'ta tb') + T(p.X(2.7), p.y0 + p.h - 12, 'ingoing', 'ta2 tb');
  return svg(490, 476, b, 'Finkelstein diagram with light cones');
};

const cone45 = (x, y, s = 11) => L(x - s, y - s, x + s, y - s, 's-pen') + L(x - s, y + s, x + s, y + s, 's-pen') + poly([[x, y], [x - s, y - s], [x + s, y - s]], 'f-cone', true) + poly([[x, y], [x - s, y + s], [x + s, y + s]], 'f-mutsoft', true) + L(x - s, y - s, x + s, y + s, 's-pen') + L(x - s, y + s, x + s, y - s, 's-pen');

F.kruskal = () => {
  const s = 100, cx = 310, cy = 235, lim = 1.9;
  const X = (x, t) => [cx + s * x, cy - s * t];
  const clip = pts => { const out = []; let cur = []; for (const [x, t] of pts) { if (Math.abs(x) <= lim && Math.abs(t) <= lim) cur.push(X(x, t)); else if (cur.length) { out.push(cur); cur = []; } } if (cur.length) out.push(cur); return out; };
  const draw = (pts, cls) => clip(pts).map(q => poly(q, cls)).join('');
  const sing = range(-lim, lim, 200).map(x => [x, Math.sqrt(1 + x * x)]).filter(p => p[1] <= lim);
  let b = '';
  for (const sg of [1, -1]) { const q = sing.map(([x, t]) => X(x, sg * t)); b += poly([...q, X(sing[sing.length - 1][0], sg * lim), X(sing[0][0], sg * lim)], 'f-pensoft', true); }
  for (const r of [1.25, 1.6, 2]) { const k = (r - 1) * Math.exp(r); for (const sg of [1, -1]) b += draw(range(-lim, lim, 160).map(t => [sg * Math.sqrt(t * t + k), t]), 's-acc'); }
  for (const r of [0.55, 0.8]) { const k = (1 - r) * Math.exp(r); for (const sg of [1, -1]) b += draw(range(-lim, lim, 160).map(x => [x, sg * Math.sqrt(x * x + k)]), 's-acc'); }
  for (const t of [-1.2, -0.5, 0.5, 1.2]) { const m = Math.tanh(t / 2); b += draw(range(-lim, lim, 60).map(x => [x, m * x]), 's-amb dash'); }
  b += L(...X(-lim, -lim), ...X(lim, lim), 's-ink thick') + L(...X(-lim, lim), ...X(lim, -lim), 's-ink thick');
  for (const sg of [1, -1]) b += poly(sing.map(([x, t], i) => X(x, sg * (t + (i % 4 < 2 ? 0.03 : -0.03)))), 's-pen thick');
  b += A(cx, cy + s * 2.05, cx, cy - s * 2.12, 'mut') + A(cx - s * 2.05, cy, cx + s * 2.12, cy, 'mut') + T(cx + 12, 22, '*T*', 'tb') + T(cx + s * 2.12, cy - 8, '*X*', 'tb');
  b += T(...X(1.98, 1.98), '*V*', 'tb') + T(...X(-1.98, 1.98), '*U*', 'tb');
  const path = [X(1.62, -1.55), X(1.45, -0.55), X(1.16, 0.3), X(0.86, 0.86), X(0.68, 1.22)];
  b += P(`M${path[0]}Q${X(1.55, -0.95)} ${path[1]}T${path[2]}Q${X(0.98, 0.64)} ${path[3]}T${path[4]}`.replace(/,/g, ' '), 's-pen thick');
  for (const q of [path[1], path[2], X(0.74, 1.08)]) b += cone45(q[0], q[1]);
  b += T(...X(1.28, 0.12), 'I', 'big tb') + T(...X(0.2, 0.6), 'II', 'big tb') + T(...X(-1.22, 0.12), 'III', 'big tb') + T(...X(0.2, -0.7), 'IV', 'big tb');
  b += T(...X(0, 1.5), '*r* = 0 (future singularity)', 'tp tb') + T(...X(0, -1.58), '*r* = 0 (past singularity)', 'tp tb');
  b += T(...X(1.99, 1.76), '*r* = *r*_{s}, *t* = +∞', 'small', 'start') + T(...X(1.99, -1.82), '*r* = *r*_{s}, *t* = −∞', 'small', 'start') + T(...X(-1.99, 1.76), '*r* = *r*_{s}, *t* = −∞', 'small', 'end') + T(...X(-1.99, -1.82), '*r* = *r*_{s}, *t* = +∞', 'small', 'end');
  b += L(100, 465, 130, 465, 's-acc') + T(136, 469, '*r* = const', 'ta', 'start') + L(260, 465, 290, 465, 's-amb dash') + T(296, 469, '*t* = const', 'ta2', 'start') + L(420, 465, 450, 465, 's-pen thick') + T(456, 469, 'infalling particle', 'tp', 'start');
  return svg(620, 478, b, 'Kruskal-Szekeres diagram');
};

F.penrose = () => {
  const s = 84, cx = 300, cy = 180, h = PI / 2;
  const M = (U, V) => { const u = Math.atan(U), v = Math.atan(V); return [cx + s * (v - u), cy - s * (v + u)]; };
  const X = (x, t) => [cx + s * x, cy - s * t];
  let b = poly([X(-PI, 0), X(-h, h), X(h, h), X(PI, 0), X(h, -h), X(-h, -h)], 'f-accsoft', true);
  b += poly([X(0, 0), X(h, h), X(-h, h)], 'f-pensoft', true) + poly([X(0, 0), X(h, -h), X(-h, -h)], 'f-pensoft', true);
  const us = [...range(-14, 14, 400)].map(e => Math.exp(e / 1.6));
  for (const r of [0.6, 0.85, 1.15, 1.6, 2.4]) {
    const k = (1 - r) * Math.exp(r);
    for (const sg of [1, -1]) b += poly([...us].map(a => M(sg * a, k / (sg * a))), 's-acc');
  }
  for (const t of [-2.5, -1, 0, 1, 2.5]) for (const sg of [1, -1]) b += poly(us.map(a => M(sg * a, -Math.exp(t) * sg * a)), 's-amb');
  b += L(...X(-h, -h), ...X(h, h), 's-ink thick') + L(...X(-h, h), ...X(h, -h), 's-ink thick');
  for (const [a, c] of [[X(-PI, 0), X(-h, h)], [X(h, h), X(PI, 0)], [X(PI, 0), X(h, -h)], [X(-h, -h), X(-PI, 0)]]) b += L(...a, ...c, 's-ink thick');
  for (const t of [h, -h]) { const zz = range(-h, h, 44).map((x, i) => { const q = X(x, t); return [q[0], q[1] + (i % 2 ? 4 : -4) * (i && i < 44 ? 1 : 0)]; }); b += poly(zz, 's-pen thick'); }
  const path = `M${X(1.35, -1.38)}C${X(0.95, -0.55)} ${X(1.05, 0.2)} ${X(0.78, 0.78)}S${X(0.62, 1.25)} ${X(0.66, h)}`.replace(/,/g, ' ');
  b += P(path, 's-pen thick dash') + cone45(...X(1.03, -0.45), 9) + cone45(...X(0.93, 0.4), 9);
  b += T(...X(1.15, -0.06), 'I', 'big tb') + T(...X(0, 1.0), 'II', 'big tb') + T(...X(-1.15, -0.06), 'III', 'big tb') + T(...X(0, -1.1), 'IV', 'big tb');
  b += T(...X(0, h + 0.14), 'future singularity *r* = 0', 'tp tb') + T(...X(0, -h - 0.24), 'past singularity *r* = 0', 'tp tb');
  for (const sg of [1, -1]) {
    b += T(...X(sg * (h + 0.04), h + 0.1), '*i*^{+}', 'tb') + T(...X(sg * (h + 0.04), -h - 0.2), '*i*^{−}', 'tb') + T(...X(sg * (PI + 0.16), -0.05), '*i*^{0}', 'tb') + T(...X(sg * 2.56, 0.9), 'ℐ^{+}', 'big tb') + T(...X(sg * 2.56, -0.98), 'ℐ^{−}', 'big tb');
  }
  const lab = (x, t, rot, s2) => { const q = X(x, t); return T(q[0], q[1], s2, 'tb small', 'middle', `transform="rotate(${rot} ${q[0]} ${q[1]})"`); };
  b += lab(0.4, 0.54, -45, 'horizon') + lab(0.52, -0.38, 45, 'antihorizon');
  return svg(600, 360, b, 'Penrose diagram of the extended Schwarzschild spacetime');
};

F.collapse = () => {
  const s = 110, X = (x, t) => [150 + s * x, 150 - s * t];
  const tri = [X(0, -2), X(2, 0), X(1, 1), X(0, 1)];
  let b = poly(tri, 'f-accsoft', true) + poly([X(0, 0), X(1, 1), X(0, 1)], 'f-pensoft', true);
  const star = `M${X(0, -2)}C${X(0.5, -1.35)} ${X(0.72, -0.55)} ${X(0.68, 0.1)}S${X(0.55, 0.8)} ${X(0.5, 1)}`.replace(/,/g, ' ');
  b += P(star + `L${X(0, 1)}Z`.replace(/,/g, ' '), 'f-ambsoft') + P(star, 's-amb thick');
  b += L(...X(0, -2), ...X(0, 1), 's-ink thick') + L(...X(0, -2), ...X(2, 0), 's-ink thick') + L(...X(2, 0), ...X(1, 1), 's-ink thick') + L(...X(0, 0), ...X(1, 1), 's-ink thick dash');
  b += poly(range(0, 1, 24).map((x, i) => { const q = X(x, 1); return [q[0], q[1] + (i % 2 ? 4 : -4) * (i && i < 24 ? 1 : 0)]; }), 's-pen thick');
  b += T(...X(0.5, 1.12), 'singularity *r* = 0', 'tp tb') + T(...X(1.06, 1.08), '*i*^{+}', 'tb') + T(...X(2.12, -0.04), '*i*^{0}', 'tb') + T(...X(0, -2.16), '*i*^{−}', 'tb') + T(...X(1.65, 0.55), 'ℐ^{+}', 'big tb') + T(...X(1.18, -1.05), 'ℐ^{−}', 'big tb');
  b += T(...X(0.27, -0.55), 'star', 'ta2 tb') + T(...X(1.25, -0.05), 'I', 'big tb') + T(...X(0.18, 0.74), 'II', 'big tb') + T(...X(1.0, 0.52), 'horizon', 'small', 'start') + T(...X(-0.12, -0.9), 'regular centre *r* = 0', 'tm', 'middle', `transform="rotate(-90 ${X(-0.12, -0.9)})"`);
  return svg(440, 400, b, 'Penrose diagram of gravitational collapse');
};
module.exports = F;
