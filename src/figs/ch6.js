const { T, L, C, E, R, P, A, QA, poly, head, svg, Plot, range, rng, gauss, f1 } = require('./lib.js');
const F = {};
const PI = Math.PI;
const B = s => s.replace(/\*\*([^*<]+)\*\*/g, '<tspan font-weight="700">$1</tspan>');

F.gauge = () => {
  let b = '';
  for (let i = 0; i <= 6; i++) b += L(30 + i * 30 + 40, 200, 30 + i * 30, 270, 's-grid') ;
  for (let j = 0; j <= 4; j++) { const y = 200 + j * 17.5, dx = 40 - j * 10; b += L(30 + dx, y, 210 + dx, y, 's-grid'); }
  b += T(110, 292, 'background (*M*_{0}, η)', 'tb');
  const surf = 'M270 110C300 30 360 92 400 56S500 40 505 100 470 170 420 150 330 176 300 160 260 140 270 110Z';
  b += P(surf, 'f-ambsoft') + P(surf, 's-amb thick') + T(415, 292, 'physical spacetime (*M*, **g**)', 'tb');
  b += C(130, 235, 5) + C(350, 100, 5, 'f-acc') + C(436, 112, 5, 'f-pen');
  b += QA(130, 228, 200, 60, 343, 98, 'acc') + T(196, 98, 'Φ', 'ta big') + QA(137, 235, 360, 270, 436, 120, 'pen') + T(330, 238, 'Φ′', 'tp big');
  b += T(260, 22, 'two identifications give two perturbations *h* ≠ *h*′ of one geometry', 'tm');
  return svg(530, 302, B(b), 'Gauge freedom as a choice of identification map');
};

F.dof = () => {
  const names = ['00', '01', '02', '03', '11', '12', '13', '22', '23', '33'];
  const row = (y, label, keep) => T(8, y + 22, label, 'tb', 'start') + Array.from({ length: 10 }, (_, i) => {
    const on = i < keep;
    return R(190 + i * 33, y, 28, 32, on ? 'f-accsoft' : 's-grid', 4) + (on ? R(190 + i * 33, y, 28, 32, 's-acc', 4) : L(194 + i * 33, y + 28, 214 + i * 33, y + 4, 's-mut'));
  }).join('');
  let b = row(10, 'symmetric *h*_{μν}', 10) + row(60, '− Lorenz (4)', 6) + row(110, '− residual gauge (4)', 2) + T(204, 131, '+', 'tb') + T(237, 131, '×', 'tb') + T(270, 160, 'two physical polarisations remain', 'tm', 'start');
  return svg(530, 170, b, 'Counting degrees of freedom');
};

const ring = (cx, cy, r, hp, hx, col = 'acc') => {
  const tr = a => { const x = r * Math.cos(a), y = r * Math.sin(a); return [cx + x * (1 + hp / 2) + y * hx / 2, cy - (y * (1 - hp / 2) + x * hx / 2)]; };
  let b = C(cx, cy, r, 's-mut dash') + poly(range(0, 2 * PI, 60).map(tr), 's-' + col + ' thick', true) + C(cx, cy, 2.5);
  for (let k = 0; k < 8; k++) { const p = tr(k * PI / 4); b += C(p[0], p[1], 3.5); }
  return b;
};
F.polar = () => {
  const xs = [90, 190, 290, 390, 490];
  const w = t => [90 + 400 * t, 60 - 38 * Math.sin(2 * PI * t)];
  let b = A(90, 60, 520, 60, 'mut') + A(90, 108, 90, 12, 'mut') + T(76, 20, '*h*(*t*)', '', 'end') + T(530, 64, '*t*') + poly(range(0, 1, 100).map(w), 's-ink thick');
  ['0', '*T*/4', '*T*/2', '3*T*/4', '*T*'].forEach((n, i) => b += L(xs[i], 56, xs[i], 64, 's-ink') + T(xs[i], 122, n, 'tm'));
  [0, 1, 0, -1, 0].forEach((s, i) => b += ring(xs[i], 175, 30, 0.6 * s, 0, 'acc') + ring(xs[i], 270, 30, 0, 0.6 * s, 'pen'));
  b += T(32, 180, '*h*_{+}', 'ta big') + T(32, 275, '*h*_{×}', 'tp big') + A(24, 340, 62, 340, 'ink') + A(24, 340, 24, 304, 'ink') + T(68, 344, '*x*') + T(24, 298, '*y*') + T(280, 344, 'the wave travels along *z*, out of the page', 'tm');
  return svg(550, 354, b, 'Effect of plus and cross polarisations on a ring');
};

F.farzone = () => {
  const blob = 'M60 130C50 80 110 70 140 95S170 170 120 185 68 170 60 130Z';
  let b = P(blob, 'f-ambsoft') + P(blob, 's-amb thick') + C(100, 130, 3) + T(92, 148, 'O') + C(132, 108, 4, 'f-pen');
  b += A(100, 130, 130, 110, 'pen') + T(112, 108, '**x**′', 'tp') + C(470, 60, 7, 'f-acc') + T(470, 44, 'observer', 'ta tb') + A(100, 130, 462, 62, 'acc', 'thick') + T(262, 128, '**x**, length *r*', 'ta') + A(132, 108, 462, 62, 'pen', 'dash') + T(285, 62, '|**x** − **x**′| ≈ *r* − **n**·**x**′', 'tp');
  b += L(52, 202, 164, 202, 's-mut') + L(52, 196, 52, 208, 's-mut') + L(164, 196, 164, 208, 's-mut') + T(108, 220, 'size *d* ≪ *r*', 'tm');
  return svg(520, 228, B(b), 'Far-zone geometry');
};

F.multipoles = () => {
  let b = C(90, 110, 46, 'f-accsoft') + C(90, 110, 46, 's-acc thick') + T(90, 115, '*M*', 'big') + T(90, 195, 'monopole', 'tb') + T(90, 214, 'conserved: silent', 'tm');
  b += C(238, 110, 22, 'f-ambsoft') + C(238, 110, 22, 's-amb thick') + C(290, 110, 14, 'f-ambsoft') + C(290, 110, 14, 's-amb thick') + C(258, 110, 4) + A(258, 110, 312, 70, 'ink') + T(262, 195, 'dipole', 'tb') + T(262, 214, 'momentum fixed: silent', 'tm');
  b += E(440, 110, 58, 30, 'f-pensoft') + E(440, 110, 58, 30, 's-pen thick') + E(440, 110, 30, 58, 's-pen dash') + A(500, 110, 522, 110, 'pen') + A(380, 110, 358, 110, 'pen') + T(440, 195, 'quadrupole', 'tb') + T(440, 214, 'shape changes: radiates', 'tm');
  return svg(540, 222, b, 'Monopole, dipole and quadrupole');
};

F.binary = () => {
  let b = E(220, 160, 140, 52, 's-mut dash') + L(80, 160, 360, 160, 's-grid') + C(110, 190, 22, 'f-ink') + C(330, 130, 15, 'f-ink') + T(110, 232, '*m*_{1}', 'tb') + T(352, 142, '*m*_{2}', 'tb', 'start') + L(110, 190, 330, 130, 's-acc thick') + T(206, 154, '*a*', 'ta big') + C(220, 160, 3);
  b += A(220, 160, 220, 40, 'pen', 'thick') + T(210, 46, '**L**', 'tp big', 'end') + QA(288, 206, 340, 200, 358, 170, 'acc') + T(354, 214, 'Ω', 'ta big');
  b += A(220, 160, 420, 56, 'amb', 'thick') + T(428, 52, 'to the observer', 'ta2', 'start') + P('M220 108Q250 108 266 136', 's-ink') + T(256, 106, 'ι', 'big');
  return svg(550, 245, B(b), 'Compact binary geometry');
};

// leading-order inspiral, tau = time before coalescence
const Msun_s = 4.9255e-6, Mc = 28 * Msun_s;
const fOf = tau => (1 / PI) * Math.pow(5 / (256 * tau), 3 / 8) * Math.pow(Mc, -5 / 8);
const phase = tau => -2 * Math.pow(tau / (5 * Mc), 5 / 8);
const amp = f => 4 * Math.pow(Mc * 2.998e8, 5 / 3) * Math.pow(PI * f / 2.998e8, 2 / 3) / (410 * 3.0857e22);
F.chirp = () => {
  const ts = range(-0.2, -0.004, 1500);
  const p = Plot({ x0: 60, y0: 12, w: 450, h: 160, xr: [-0.2, 0], yr: [-3, 3], xticks: [-0.2, -0.15, -0.1, -0.05, 0], yticks: [-2, 0, 2], ylabel: '*h* (10^{−21})' });
  const q = Plot({ x0: 60, y0: 210, w: 450, h: 120, xr: [-0.2, 0], yr: [0, 200], xticks: [-0.2, -0.15, -0.1, -0.05, 0], yticks: [0, 50, 100, 150, 200], ylabel: '*f*_{GW} (Hz)', xlabel: 'time before coalescence (s)' });
  return svg(530, 372, p.frame() + p.curve(ts.map(t => [t, amp(fOf(-t)) * 1e21 * Math.cos(phase(-t))]), 's-acc') + q.frame() + q.curve(ts.map(t => [t, fOf(-t)]), 's-pen thick'), 'Computed inspiral strain and frequency');
};

F.interferometer = () => {
  let b = R(20, 200, 66, 40, 's-ink thick', 6) + T(53, 225, 'laser', 'tb') + L(86, 220, 190, 220, 's-pen thick') + head(100, 220, 140, 220, 'pen', 10);
  b += L(178, 238, 214, 202, 's-acc thick') + T(170, 254, 'beam splitter', 'ta', 'end') + L(196, 220, 196, 40, 's-pen thick') + L(196, 220, 440, 220, 's-pen thick');
  const mh = y => R(176, y, 40, 8, 'f-ink', 2), mv = x => R(x, 200, 8, 40, 'f-ink', 2);
  b += mh(32) + mh(150) + mv(436) + mv(268);
  b += T(228, 40, 'end mirror', 'tm', 'start') + T(228, 157, 'input mirror', 'tm', 'start') + T(184, 100, 'Fabry–Pérot cavity', 'tm', 'end') + T(184, 118, '*y* arm, *L* ≈ 4 km', 'tb', 'end') + T(356, 196, '*x* arm, *L* ≈ 4 km', 'tb') + T(356, 252, 'cavity', 'tm');
  b += L(196, 220, 196, 290, 's-pen dash') + P('M172 292H220Q220 322 196 322T172 292Z', 'f-amb') + T(236, 312, 'photodetector (dark without a wave)', '', 'start');
  return svg(520, 332, b, 'Laser interferometer layout');
};

F.noise = () => {
  const p = Plot({ xr: [5, 5000], yr: [0.5, 300], xlog: true, ylog: true, xticks: [10, 30, 100, 300, 1000, 3000], xlabel: 'frequency (Hz)', ylabel: 'noise level (arbitrary)', h: 240 });
  const f = range(Math.log10(5), Math.log10(5000), 200).map(e => 10 ** e);
  const seis = x => 1.2 * Math.pow(40 / x, 4), shot = x => 1.1 * Math.sqrt(1 + (x / 450) ** 2), mid = x => 1.0 * Math.pow(100 / x, 0.5);
  let b = p.frame() + p.curve(f.map(x => [x, seis(x)]), 's-amb dash') + p.curve(f.map(x => [x, shot(x)]), 's-acc dash') + p.curve(f.map(x => [x, mid(x)]), 's-mut dash') + p.curve(f.map(x => [x, Math.hypot(seis(x), shot(x), mid(x))]), 's-ink thick');
  b += T(p.X(24), p.Y(60), 'seismic and suspension', 'ta2', 'start') + T(p.X(1500), p.Y(9), 'shot noise', 'ta') + T(p.X(160), p.Y(3), 'sweet spot', 'tb') + T(p.X(12), p.Y(1.3), 'thermal', 'tm') + T(p.x0 + p.w - 8, p.y0 + 18, 'SCHEMATIC', 'tm tb', 'end');
  return svg(530, 296, b, 'Schematic detector noise budget');
};

const FS = 2048;
const simChirp = (i, i0, i1, t0) => { if (i < i0 || i >= i1) return 0; const tau = (i1 - i) / FS + t0; const edge = Math.min(1, (i - i0) / 60, (i1 - i) / 12); return edge * Math.pow(fOf(tau) / fOf(t0), 2 / 3) * Math.cos(phase(tau)); };
function bandpass(x, lo, hi) {
  const N = x.length, re = [], im = [], out = new Array(N).fill(0), dur = N / FS;
  for (let k = Math.ceil(lo * dur); k <= Math.floor(hi * dur); k++) {
    let a = 0, c = 0; for (let n = 0; n < N; n++) { const w = 2 * PI * k * n / N; a += x[n] * Math.cos(w); c += x[n] * Math.sin(w); }
    for (let n = 0; n < N; n++) { const w = 2 * PI * k * n / N; out[n] += 2 / N * (a * Math.cos(w) + c * Math.sin(w)); }
  }
  return out;
}
const trace = (p, ys, cls) => p.curve(ys.map((v, i) => [i / FS, v]), cls);
F.noisy = () => {
  const N = 2048, r = rng(11);
  const slow = [3, 5, 8, 11, 13, 17].map(f => [f, 6 + 6 * r(), 2 * PI * r()]);
  const sig = Array.from({ length: N }, (_, i) => 1.6 * simChirp(i, 900, 1300, 0.01));
  const raw = sig.map((s, i) => s + 0.45 * gauss(r) + slow.reduce((a, [f, A0, ph]) => a + A0 * Math.sin(2 * PI * f * i / FS + ph), 0));
  const filt = bandpass(raw, 35, 350);
  const p = Plot({ x0: 40, y0: 24, w: 470, h: 120, xr: [0, 1], yr: [-45, 45], xticks: [0, 0.25, 0.5, 0.75, 1] });
  const q = Plot({ x0: 40, y0: 200, w: 470, h: 120, xr: [0, 1], yr: [-4, 4], xticks: [0, 0.25, 0.5, 0.75, 1], xlabel: 'time (s)' });
  return svg(530, 362, p.frame() + trace(p, raw, 's-amb') + T(40, 17, 'raw (simulated)', 'ta2 tb', 'start') + q.frame() + trace(q, filt, 's-acc') + T(40, 193, 'after 35–350 Hz band-pass (note the 11× finer vertical scale)', 'ta tb', 'start') + E(q.X(1150 / FS), q.Y(0), 62, 56, 's-pen dash'), 'Simulated raw and band-passed data');
};

F.matched = () => {
  const N = 2048, r = rng(29), i0 = 1000, len = 400;
  const tmpl = Array.from({ length: len }, (_, i) => simChirp(i, 0, len, 0.01));
  const norm = Math.sqrt(tmpl.reduce((a, v) => a + v * v, 0));
  const data = Array.from({ length: N }, (_, i) => gauss(r) + 0.85 * (i >= i0 && i < i0 + len ? tmpl[i - i0] : 0));
  const snr = Array.from({ length: N - len }, (_, s) => { let a = 0; for (let i = 0; i < len; i++) a += data[s + i] * tmpl[i]; return a / norm; });
  const p = Plot({ x0: 40, y0: 24, w: 470, h: 110, xr: [0, 1], yr: [-4, 4], xticks: [0, 0.25, 0.5, 0.75, 1] });
  const top = Math.ceil(Math.max(...snr) / 2) * 2 + 2;
  const q = Plot({ x0: 40, y0: 190, w: 470, h: 130, xr: [0, 1], yr: [-6, top], xticks: [0, 0.25, 0.5, 0.75, 1], yticks: [0, 5, 10].filter(v => v < top), xlabel: 'template start time (s)' });
  return svg(530, 362, p.frame() + trace(p, data, 's-mut') + T(40, 17, 'data = noise + hidden chirp starting at 0.49 s', 'tb', 'start') + q.frame() + trace(q, snr, 's-pen') + T(40, 183, 'matched-filter output (signal-to-noise ratio)', 'tp tb', 'start') + L(q.X(i0 / FS), q.y0, q.X(i0 / FS), q.y0 + q.h, 's-acc dash'), 'Simulated matched filtering');
};

F.posterior = () => {
  let b = '';
  const bar = (y, name, lo, mid, hi, X, col, unit) => T(16, y + 5, name, 'tb', 'start') + L(X(lo), y, X(hi), y, 's-' + col + ' xthick') + (mid ? C(X(mid), y, 7, 'f-ink') : '') + T(X(hi) + 12, y + 5, `${lo}–${hi} ${unit}`, '', 'start');
  const Xm = v => 90 + (v - 20) / 25 * 320, Xd = v => 90 + v / 800 * 320;
  b += bar(30, '*m*_{1}', 32, 36, 41, Xm, 'acc', 'M_{⊙}') + bar(70, '*m*_{2}', 25, 29, 33, Xm, 'amb', 'M_{⊙}');
  for (const v of [20, 25, 30, 35, 40, 45]) b += L(Xm(v), 92, Xm(v), 98, 's-mut') + T(Xm(v), 114, String(v), 'tm');
  b += L(90, 92, 410, 92, 's-mut') + bar(150, '*D*_{L}', 230, null, 570, Xd, 'pen', 'Mpc') + L(90, 174, 410, 174, 's-mut');
  for (const v of [0, 200, 400, 600, 800]) b += L(Xd(v), 174, Xd(v), 180, 's-mut') + T(Xd(v), 196, String(v), 'tm');
  return svg(530, 204, b, 'GW150914 parameter ranges');
};

F.anatomy = () => {
  const p = Plot({ x0: 20, y0: 40, w: 500, h: 150, xr: [-0.18, 0.04], yr: [-1.35, 1.35] });
  const ts = range(-0.18, 0.04, 1800), tm = -0.008, am = amp(fOf(0.008)), fm = fOf(0.008), ph0 = phase(0.008);
  const h = t => t <= tm ? amp(fOf(-t)) / am * Math.cos(phase(-t)) : Math.exp(-(t - tm) / 0.008) * Math.cos(ph0 + 2 * PI * fm * 1.35 * (t - tm));
  let b = R(p.X(-0.18), 40, p.X(-0.025) - p.X(-0.18), 150, 'f-accsoft') + R(p.X(-0.025), 40, p.X(0) - p.X(-0.025), 150, 'f-pensoft') + R(p.X(0), 40, p.X(0.04) - p.X(0), 150, 'f-ambsoft');
  b += p.curve(ts.map(t => [t, h(t)]), 's-ink');
  b += T(p.X(-0.1), 18, 'inspiral', 'tb ta') + T(p.X(-0.1), 34, 'post-Newtonian theory', 'tm') + T(p.X(-0.0125), 18, 'merger', 'tb tp') + T(p.X(-0.016), 208, 'numerical relativity', 'tm') + T(p.X(0.02), 18, 'ringdown', 'tb ta2') + T(p.X(0.017), 226, 'perturbation theory', 'tm') + T(p.X(-0.12), 226, 'time →  (schematic)', 'tm');
  return svg(540, 234, b, 'Inspiral, merger and ringdown');
};

F.spectrum = () => {
  const X = e => 30 + (e + 10) / 14 * 480;
  let b = L(X(-10), 170, X(4), 170, 's-ink thick');
  for (let e = -10; e <= 4; e += 2) b += L(X(e), 170, X(e), 177, 's-ink') + T(X(e), 194, '10^{' + String(e).replace('-', '−') + '}', 'tm');
  b += T(270, 218, 'frequency (Hz, log scale)');
  const band = (a, c, y, col, n, src) => R(X(a), y, X(c) - X(a), 30, 'f-' + col + 'soft', 6) + R(X(a), y, X(c) - X(a), 30, 's-' + col + ' thick', 6) + T((X(a) + X(c)) / 2, y + 20, n, 'tb') + T((X(a) + X(c)) / 2, y - 8, src, 'tm small');
  b += band(-9, -7, 110, 'pen', 'PTA', 'supermassive binaries') + band(-4, -1, 60, 'amb', 'LISA', 'massive black holes') + band(1, 3.5, 110, 'acc', 'LIGO etc.', 'stellar mergers');
  b += L(X(0), 152, X(4), 152, 's-acc dash') + T(X(2), 165, 'Einstein Telescope, Cosmic Explorer', 'ta small');
  return svg(540, 226, b, 'Gravitational wave frequency bands');
};
module.exports = F;
