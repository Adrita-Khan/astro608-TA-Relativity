const { T, L, C, E, R, P, A, QA, poly, head, svg, Plot, range, f1 } = require('./lib.js');
const F = {};
const B = s => s.replace(/\*\*([^*<]+)\*\*/g, '<tspan font-weight="700">$1</tspan>');

F.ladder = () => {
  const rungs = [['Set', 'points, nothing else'], ['Topological space', 'continuity, neighbourhoods'], ['Manifold', 'local coordinates'], ['Smooth manifold', 'calculus: vectors, covectors, tensors'], ['Connection', 'parallel transport, geodesics'], ['Metric', 'lengths, angles, causality; unique connection'], ['Curvature', 'tidal gravity']];
  let b = '';
  rungs.forEach(([n, d], i) => {
    const y = 262 - i * 40, x = 14 + i * 22;
    b += R(x, y, 150, 30, i === 6 ? 'f-accsoft' : 's-acc', 6) + R(x, y, 150, 30, 's-acc', 6) + T(x + 75, y + 20, n, 'tb') + T(x + 162, y + 20, d, 'tm', 'start');
  });
  return svg(640, 300, b, 'Ladder of mathematical structures');
};

F.opensets = () => {
  let b = C(140, 125, 90, 'f-accsoft') + C(140, 125, 90, 's-acc dash') + C(205, 85, 12, 's-pen') + C(205, 85, 3, 'f-pen') + T(140, 135, 'open disk', 'tb') + T(140, 245, 'every point has a ball inside', 'tm');
  b += C(380, 125, 90, 'f-accsoft') + C(380, 125, 90, 's-acc thick') + C(458, 80, 22, 's-amb') + C(458, 80, 3, 'f-amb') + T(380, 135, 'closed disk', 'tb') + T(380, 245, 'a ball at an edge point pokes out', 'tm');
  return svg(520, 258, b, 'Open and closed sets');
};

F.stereo = () => {
  const cx = 190, cy = 140, r = 90;
  const N = [cx, cy - r];
  const Pt = a => [cx + r * Math.cos(a), cy - r * Math.sin(a)];
  const img = p => { const t = (cy - N[1]) / (p[1] - N[1]); return [N[0] + t * (p[0] - N[0]), cy]; };
  let b = L(20, cy, 500, cy, 's-ink thick') + C(cx, cy, r, 's-acc thick') + E(cx, cy, r, 20, 's-acc dash') + C(N[0], N[1], 5, 'f-pen') + T(N[0], N[1] - 10, 'north pole *N*', 'tp');
  for (const [a, col, lab] of [[0.52, 'amb', '*P*'], [-0.9, 'pen', '*Q*']]) {
    const p = Pt(a), q = img(p), far = q[0] > p[0] && q[1] > p[1] ? q : p;
    b += L(N[0], N[1], far[0], far[1], 's-' + col) + C(p[0], p[1], 5, 'f-' + col) + C(q[0], q[1], 5, 'f-' + col) + T(p[0] + 14, p[1] - 4, lab) + T(q[0] + 13, q[1] - 8, lab + '′');
  }
  b += T(470, cy + 20, 'plane ℝ^{2}', 'tm') + T(260, 265, 'southern points land inside the equator, northern points outside', 'tm');
  return svg(520, 278, b, 'Stereographic projection of the sphere');
};

F.atlas = () => {
  let b = P('M70 80C90 10 220 36 290 24S470 30 460 90 360 160 270 132 50 160 70 80Z', 's-ink thick') + T(444, 40, '*M*', 'tb');
  b += E(210, 84, 85, 46, 'f-accsoft') + E(210, 84, 85, 46, 's-acc') + E(305, 84, 80, 44, 'f-ambsoft') + E(305, 84, 80, 44, 's-amb');
  b += T(160, 70, '*U*_{α}', 'ta tb') + T(360, 70, '*U*_{β}', 'ta2 tb') + C(258, 90, 4) + T(258, 78, '*p*');
  const plane = (x, col, n) => R(x, 220, 170, 100, 's-axis', 4) + E(x + 85, 270, 58, 36, 'f-' + col + 'soft') + E(x + 85, 270, 58, 36, 's-' + col) + T(x + 85, 338, 'ℝ^{*n*}: coordinates ' + n, 'tm');
  b += plane(50, 'acc', '*x*^{μ}') + plane(310, 'amb', '*y*^{μ}') + C(165, 270, 4) + C(365, 270, 4);
  b += QA(190, 135, 130, 160, 130, 216, 'acc') + T(114, 186, 'φ_{α}', 'ta') + QA(330, 132, 396, 160, 396, 216, 'amb') + T(412, 186, 'φ_{β}', 'ta2');
  b += QA(172, 266, 265, 205, 358, 266, 'pen') + T(265, 222, 'φ_{β} ∘ φ_{α}^{−1}', 'tp');
  return svg(520, 348, b, 'Charts and transition map on a manifold');
};

F.circle = () => {
  const cx = 260, cy = 165, r = 80;
  const arc = (a0, a1, rr, col) => poly(range(a0, a1, 50).map(a => [cx + rr * Math.cos(a), cy - rr * Math.sin(a)]), 's-' + col + ' thick');
  const d = Math.PI / 180;
  let b = C(cx, cy, r, 's-ink') + arc(3 * d, 177 * d, r + 10, 'acc') + arc(183 * d, 357 * d, r + 10, 'amb') + arc(-87 * d, 87 * d, r + 20, 'pen') + arc(93 * d, 267 * d, r + 20, 'mut');
  b += L(cx - r, 30, cx + r, 30, 's-acc thick') + T(cx, 20, 'top chart: keep *x*', 'ta') + L(cx - r, 300, cx + r, 300, 's-amb thick') + T(cx, 322, 'bottom chart: keep *x*', 'ta2');
  b += L(420, cy - r, 420, cy + r, 's-pen thick') + T(430, cy + 4, 'right: keep *y*', 'tp', 'start') + L(100, cy - r, 100, cy + r, 's-mut thick') + T(90, cy + 4, 'left: keep *y*', 'tm', 'end');
  const p = [cx + r * Math.cos(0.75), cy - r * Math.sin(0.75)];
  b += C(p[0], p[1], 5) + L(p[0], p[1], p[0], 30, 's-acc dash') + L(p[0], p[1], 420, p[1], 's-pen dash');
  return svg(520, 332, b, 'Four charts covering the circle');
};

F.tangentmap = () => {
  const node = (x, y, s) => R(x - 34, y - 19, 68, 38, 's-acc', 8) + T(x, y + 6, s, 'tb big');
  let b = node(60, 60, '*I* ⊂ ℝ') + node(260, 60, '*M*') + node(460, 60, 'ℝ') + node(260, 200, 'ℝ^{*n*}');
  b += A(98, 60, 222, 60) + T(160, 48, 'γ (path)') + A(298, 60, 422, 60) + T(360, 48, '*f* (function)');
  b += A(260, 83, 260, 177) + T(272, 136, 'φ (chart)', '', 'start') + A(88, 82, 224, 190, 'pen') + T(112, 156, 'φ∘γ = *x*^{μ}(λ)', 'tp') + A(296, 190, 434, 82, 'amb') + T(420, 156, '*f*∘φ^{−1}', 'ta2');
  b += T(260, 245, 'd(*f*∘γ)/dλ = (d*x*^{μ}/dλ) ∂*f*/∂*x*^{μ}', 'big');
  return svg(520, 258, b, 'Commutative diagram for tangent vectors');
};

F.tensorbox = () => {
  let b = R(190, 50, 140, 130, 'f-accsoft', 12) + R(190, 50, 140, 130, 's-acc thick', 12) + T(260, 122, '**T**', 'huge');
  [['ω_{1}', 76], ['ω_{*m*}', 104]].forEach(([s, y]) => { b += A(80, y, 186, y, 'pen') + T(70, y + 4, s, 'tp', 'end'); });
  [['*v*_{1}', 134], ['*v*_{*n*}', 162]].forEach(([s, y]) => { b += A(80, y, 186, y, 'amb') + T(70, y + 4, s, 'ta2', 'end'); });
  b += T(130, 94, '⋮') + T(130, 152, '⋮') + T(70, 40, '*m* covectors', 'tp') + T(70, 192, '*n* vectors', 'ta2') + A(334, 115, 440, 115) + T(470, 120, '∈ ℝ', 'big') + T(260, 215, 'linear in every slot', 'tm');
  return svg(520, 226, B(b), 'A tensor as a multilinear machine');
};

F.spiral = () => {
  const cx = 250, cy = 150, k = 21;
  const pts = range(0, 2 * Math.PI, 200).map(t => [cx + k * t * Math.cos(t), cy - k * t * Math.sin(t)]);
  let b = A(60, cy, 450, cy, 'mut') + A(cx, 290, cx, 20, 'mut') + T(460, cy + 4, '*x*') + T(cx + 12, 22, '*y*') + poly(pts, 's-acc thick') + C(cx, cy, 4);
  const e = pts[pts.length - 1]; b += C(e[0], e[1], 5, 'f-pen') + T(e[0] + 8, e[1] + 18, 'θ = 2π', 'tp', 'start');
  b += T(60, 40, '*L* = ∫√(1+θ^{2}) dθ ≈ 21.26', 'big', 'start');
  return svg(520, 300, b, 'Archimedean spiral');
};

F.affine = () => {
  let b = '';
  for (const [x, y, c] of [[70, 150, 'acc'], [210, 90, 'acc'], [300, 180, 'acc']]) b += C(x, y, 4) + A(x, y, x + 90, y - 50, c, 'thick');
  b += T(70, 170, '*P*') + T(168, 100, '*Q*') + T(260, 230, 'one displacement vector, attached at different points: no origin is special', 'tm');
  return svg(520, 242, b, 'Translating a vector in affine space');
};

F.tangentspaces = () => {
  let b = poly([[20, 200], [70, 80], [240, 80], [190, 200]], 's-ink', true) + C(80, 170, 4) + C(150, 110, 4) + A(80, 170, 130, 150, 'acc') + A(150, 110, 200, 90, 'acc') + T(74, 186, '*P*') + T(144, 100, '*Q*') + T(130, 235, 'plane: same ℝ^{2} everywhere', 'tm');
  b += C(390, 145, 78, 'f-accsoft') + C(390, 145, 78, 's-ink') + E(390, 145, 78, 24, 's-grid');
  const patch = (x, y, rot, col, name) => `<g transform="translate(${x} ${y}) rotate(${rot})">${poly([[-40, 12], [-18, -14], [40, -14], [18, 12]], 'f-' + col + 'soft', true)}${poly([[-40, 12], [-18, -14], [40, -14], [18, 12]], 's-' + col, true)}${A(0, 0, 26, -4, col)}${C(0, 0, 3)}</g>` + T(x, y - 31, name, col === 'amb' ? 'ta2' : col === 'pen' ? 'tp' : 'ta');
  b += patch(352, 78, -28, 'pen', '*T*_{P}*M*') + patch(456, 96, 38, 'amb', '*T*_{Q}*M*') + T(390, 245, 'sphere: two different planes', 'tm');
  return svg(520, 256, b, 'Tangent spaces on a plane and on a sphere');
};

F.polarflow = () => {
  const cx = 230, cy = 170;
  let b = '';
  for (const r of [45, 90, 135]) b += C(cx, cy, r, 's-amb');
  for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; b += L(cx, cy, cx + 155 * Math.cos(a), cy - 155 * Math.sin(a), 's-acc'); }
  for (const [r, a] of [[45, Math.PI / 6], [135, Math.PI / 6]]) {
    const x = cx + r * Math.cos(a), y = cy - r * Math.sin(a), s = r * 0.4;
    b += A(x, y, x + 34 * Math.cos(a), y - 34 * Math.sin(a), 'ink', 'thick') + A(x, y, x - s * Math.sin(a), y - s * Math.cos(a), 'pen', 'thick');
  }
  b += T(400, 70, 'rays: flows of *e*_{r}', 'ta', 'start') + T(400, 92, 'circles: flows of *e*_{θ}', 'ta2', 'start') + T(400, 124, '|*e*_{r}| = 1', '', 'start') + T(400, 146, '|*e*_{θ}| = *r*', 'tp', 'start');
  return svg(540, 335, b, 'Polar coordinate flows and basis vectors');
};

F.torsion = () => {
  let b = C(90, 200, 5) + T(78, 216, '*P*') + A(90, 200, 300, 200, 'acc', 'thick') + T(196, 220, '**u**', 'ta') + A(90, 200, 150, 70, 'amb', 'thick') + T(104, 130, '**v**', 'ta2');
  b += C(300, 200, 4) + T(312, 214, '*Q*') + C(150, 70, 4) + T(138, 60, '*R*');
  b += A(300, 200, 372, 76, 'amb', 'dash') + T(366, 140, '**v** transported', 'ta2', 'start') + A(150, 70, 350, 52, 'acc', 'dash') + T(240, 46, '**u** transported', 'ta');
  b += A(350, 52, 372, 76, 'pen', 'thick') + T(386, 56, '**T**(**u**,**v**): gap', 'tp', 'start') + T(260, 252, 'with zero torsion the parallelogram closes (to second order)', 'tm');
  return svg(520, 262, B(b), 'Torsion as the failure of a parallelogram to close');
};

F.triangles = () => {
  const label = (x, a, k, c) => T(x, 190, a, 'tb') + T(x, 210, k, c);
  let b = C(90, 90, 75, 's-grid') + P('M90 28Q148 70 140 130Q90 152 40 130Q32 70 90 28Z', 'f-accsoft') + P('M90 28Q148 70 140 130Q90 152 40 130Q32 70 90 28Z', 's-acc thick') + label(90, 'spherical', 'angle sum > 180°', 'ta');
  b += poly([[270, 34], [335, 138], [205, 138]], 'f-mutsoft', true) + poly([[270, 34], [335, 138], [205, 138]], 's-ink thick', true) + label(270, 'Euclidean', 'sum = 180°', '');
  const h = 'M450 28Q456 106 515 138Q450 112 385 138Q444 106 450 28Z';
  b += P(h, 'f-ambsoft') + P(h, 's-amb thick') + label(450, 'hyperbolic', 'sum < 180°', 'ta2');
  return svg(540, 220, b, 'Triangles in spherical, flat and hyperbolic geometry');
};

F.sphere = () => {
  const ball = cx => C(cx, 140, 100, 's-ink') + E(cx, 140, 100, 28, 's-grid');
  let b = ball(130) + P('M130 40Q60 80 70 160', 's-acc thick') + P('M130 40Q200 80 190 160', 's-acc thick') + A(70, 162, 72, 128, 'pen', 'thick') + A(190, 162, 188, 128, 'pen', 'thick') + C(130, 40, 5) + T(130, 28, 'N') + T(130, 262, 'parallel at the equator, meet at N', 'tm');
  b += ball(390) + P('M390 40Q322 80 330 162Q390 178 450 162Q458 80 390 40Z', 's-acc thick');
  b += A(330, 162, 358, 168, 'amb', 'thick') + A(390, 170, 420, 169, 'amb', 'thick') + A(450, 162, 478, 156, 'amb', 'thick') + A(444, 105, 472, 92, 'amb', 'thick') + A(390, 40, 416, 52, 'amb', 'thick');
  b += A(390, 40, 362, 54, 'pen', 'thick') + A(334, 105, 334, 135, 'pen', 'thick') + T(346, 40, 'back', 'tp') + T(318, 184, 'start', 'ta2') + T(390, 262, 'round an octant: rotated by 90°', 'tm');
  return svg(520, 272, b, 'Geodesic convergence and holonomy on a sphere');
};

F.deviation = () => {
  let b = '';
  const x = (s, t) => 70 + s * 92 + t * t * (s - 1.5) * 38 * 1, y = t => 230 - t * 190;
  for (let s = 0; s < 4; s++) b += poly(range(0, 1, 30).map(t => [x(s + 0.6, t), y(t)]), 's-acc') + head(x(s + 0.6, 0.94), y(0.94), x(s + 0.6, 1), y(1), 'acc');
  const t = 0.45, a = [x(1.6, t), y(t)], c = [x(2.6, t), y(t)];
  b += A(a[0], a[1], c[0], c[1], 'pen', 'thick') + T((a[0] + c[0]) / 2, a[1] - 8, '**w** (separation)', 'tp') + A(a[0], a[1], x(1.6, t + 0.2), y(t + 0.2), 'amb', 'thick') + T(a[0] - 14, y(t + 0.17), '**v**', 'ta2', 'end') + C(a[0], a[1], 4);
  b += T(260, 255, 'neighbouring geodesics, labelled by parameter λ along each', 'tm');
  return svg(520, 264, B(b), 'Geodesic deviation');
};

F.loop = () => {
  const Ap = [130, 200], Bp = [350, 200], Cp = [400, 70], Dp = [180, 70];
  let b = '';
  [[Ap, Bp], [Bp, Cp], [Cp, Dp], [Dp, Ap]].forEach(([p, q]) => b += L(p[0], p[1], q[0], q[1], 's-acc thick') + head(p[0], p[1], (p[0] + q[0]) / 2 + (q[0] - p[0]) * .05, (p[1] + q[1]) / 2 + (q[1] - p[1]) * .05, 'acc', 11));
  [[Ap, '*A*', -14, 16], [Bp, '*B*', 14, 16], [Cp, '*C*', 14, -6], [Dp, '*D*', -14, -6]].forEach(([p, s, dx, dy]) => b += C(p[0], p[1], 4) + T(p[0] + dx, p[1] + dy, s, 'tb'));
  b += A(Ap[0], Ap[1], Ap[0] + 40, Ap[1] - 52, 'amb', 'thick') + A(Ap[0], Ap[1], Ap[0] + 62, Ap[1] - 24, 'pen', 'thick') + T(176, 144, 'start', 'ta2') + T(200, 180, 'after the loop', 'tp', 'start');
  b += T(240, 218, 'Δλ') + T(398, 140, 'Δη') + T(260, 245, 'the mismatch δ**v** is proportional to the enclosed area times Riemann', 'tm');
  return svg(520, 256, B(b), 'Parallel transport around a small loop');
};

F.riccisplit = () => {
  let b = R(170, 14, 180, 46, 's-ink thick', 8) + T(260, 43, 'Riemann: 20', 'tb big') + A(220, 62, 130, 108) + A(300, 62, 390, 108);
  b += R(30, 112, 200, 100, 'f-accsoft', 10) + R(30, 112, 200, 100, 's-acc thick', 10) + T(130, 138, 'Ricci: 10', 'tb big ta') + T(130, 162, 'fixed point by point by *T*_{μν}') + T(130, 182, 'changes volume') + T(130, 202, '(focusing)', 'tm');
  b += R(290, 112, 200, 100, 'f-ambsoft', 10) + R(290, 112, 200, 100, 's-amb thick', 10) + T(390, 138, 'Weyl: 10', 'tb big ta2') + T(390, 162, 'present even in vacuum') + T(390, 182, 'changes shape') + T(390, 202, '(tides, gravitational waves)', 'tm');
  return svg(520, 222, b, 'Decomposition of the Riemann tensor');
};

F.mobius = () => {
  const pr = (u, v) => { const x = (1 + v * Math.cos(u / 2)) * Math.cos(u), y = (1 + v * Math.cos(u / 2)) * Math.sin(u), z = v * Math.sin(u / 2); return [260 + 150 * x, 130 + 62 * y - 90 * z]; };
  const N = 90, quads = [];
  for (let i = 0; i < N; i++) { const u = i / N * 2 * Math.PI, w = (i + 1) / N * 2 * Math.PI; quads.push([Math.sin(u), [pr(u, -.38), pr(w, -.38), pr(w, .38), pr(u, .38)]]); }
  quads.sort((a, c) => a[0] - c[0]);
  let b = quads.map(q => poly(q[1], 'f-ribbon', true)).join('');
  b += poly(range(0, 4 * Math.PI, 240).map(u => pr(u, .38)), 's-ink') + poly(range(0, 2 * Math.PI, 120).map(u => pr(u, 0)), 's-mut dash');
  const frame = (u, flip, col) => { const p = pr(u, 0), t = pr(u + .22, 0), n = pr(u, .37 * flip); return A(p[0], p[1], t[0], t[1], col, 'thick') + A(p[0], p[1], n[0], n[1], col, 'thick') + C(p[0], p[1], 3); };
  b += frame(1.85, 1, 'pen') + frame(2.35, -1, 'amb');
  b += T(150, 252, 'purple: start', 'tp') + T(370, 252, 'amber: same frame after one lap, mirrored', 'ta2');
  return svg(520, 262, b, 'Möbius strip with a frame reversing handedness');
};

F.normalcoords = () => {
  let b = '';
  const O = [110, 135];
  for (const k of [-90, -45, 0, 45, 90]) b += P(`M${O[0]} ${O[1]}Q260 ${135 + k * 1.7} 410 135`, 's-acc');
  b += C(O[0], O[1], 6, 'f-pen') + T(96, 140, '*P*', 'tb', 'end') + C(410, 135, 5, 'f-amb') + T(424, 140, 'they cross again', 'ta2', 'start');
  b += C(O[0], O[1], 62, 's-pen dash') + T(110, 220, 'good coordinates here', 'tp') + T(290, 245, 'geodesics from *P* act as coordinate lines', 'tm');
  return svg(540, 256, b, 'Riemann normal coordinates');
};

F.fermi = () => {
  const wx = t => 240 + 70 * Math.sin(t * 2.6) * 0.6, wy = t => 260 - t * 235;
  let b = '';
  for (const s of [-52, 52]) b += poly(range(0, 1, 40).map(t => [wx(t) + s, wy(t)]), 's-pen dash');
  b += poly(range(0, 1, 60).map(t => [wx(t), wy(t)]), 's-ink thick') + head(wx(.97), wy(.97), wx(1), wy(1), 'ink', 11);
  for (const t of [0.15, 0.48, 0.8]) {
    const x = wx(t), y = wy(t), dx = wx(t + .02) - wx(t - .02), dy = wy(t + .02) - wy(t - .02), l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l;
    b += A(x, y, x + 36 * ux, y + 36 * uy, 'amb', 'thick') + A(x, y, x - 36 * uy, y + 36 * ux, 'acc', 'thick') + A(x, y, x - 22 * uy - 14, y + 22 * ux + 14, 'acc') + C(x, y, 4);
  }
  b += T(350, 90, 'time leg = four-velocity', 'ta2', 'start') + T(350, 112, 'space legs: carried along', 'ta', 'start') + T(350, 150, 'validity tube', 'tp', 'start') + T(350, 190, 'observer’s worldline', '', 'start');
  return svg(530, 270, b, 'Fermi normal coordinates along a worldline');
};

F.tmunu = () => {
  const x0 = 110, y0 = 40, s = 52, names = ['0', '1', '2', '3'];
  let b = '';
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const k = i === 0 && j === 0 ? 'amb' : i === 0 ? 'pen' : j === 0 ? 'acc' : 'mut';
    b += R(x0 + j * s, y0 + i * s, s - 3, s - 3, 'f-' + k + 'soft', 4) + R(x0 + j * s, y0 + i * s, s - 3, s - 3, 's-' + k, 4) + T(x0 + j * s + 24, y0 + i * s + 30, '*T*^{' + i + j + '}');
  }
  names.forEach((n, i) => b += T(x0 + i * s + 24, y0 - 10, 'ν = ' + n, 'tm') + T(x0 - 12, y0 + i * s + 29, 'μ = ' + n, 'tm', 'end'));
  b += T(340, 60, '*T*^{00}  energy density', 'ta2', 'start') + T(340, 92, '*T*^{0i}  energy flux / *c*', 'tp', 'start') + T(340, 124, '*T*^{i0}  momentum density × *c*', 'ta', 'start') + T(340, 156, '*T*^{ij}  stress tensor', 'tm', 'start') + T(340, 188, 'diagonal *T*^{ii}: pressure', 'tm', 'start') + T(340, 208, 'off-diagonal: shear', 'tm', 'start') + T(340, 240, 'symmetric: *T*^{μν} = *T*^{νμ}', '', 'start');
  return svg(560, 260, b, 'Components of the stress-energy tensor');
};

F.fluids = () => {
  let b = T(130, 20, 'dust', 'tb');
  for (const [x, y] of [[50, 60], [120, 90], [70, 140], [160, 60], [150, 150], [100, 200], [190, 115], [45, 195]]) b += C(x, y, 6, 'f-acc') + A(x, y, x + 34, y - 12, 'acc');
  b += T(130, 235, 'all move together: no pressure', 'tm') + T(390, 262, 'no shear', 'tm') + T(390, 20, 'perfect fluid element', 'tb') + R(340, 80, 100, 100, 'f-ambsoft', 6) + R(340, 80, 100, 100, 's-amb thick', 6) + T(390, 136, 'ρ, *p*', 'big');
  b += A(390, 36, 390, 76, 'pen', 'thick') + A(390, 224, 390, 184, 'pen', 'thick') + A(296, 130, 336, 130, 'pen', 'thick') + A(484, 130, 444, 130, 'pen', 'thick') + T(390, 245, 'same normal pressure on every face,', 'tm');
  return svg(540, 272, b, 'Dust compared with a perfect fluid');
};

F.projection = () => {
  let b = A(150, 220, 150, 30, 'amb', 'thick') + T(138, 40, '**u**/*c* (observer’s time)', 'ta2', 'end') + poly([[60, 252], [150, 190], [470, 190], [380, 252]], 'f-accsoft', true) + T(390, 245, 'rest space (⊥ **u**)', 'ta');
  b += A(150, 220, 340, 60, 'ink', 'thick') + T(350, 56, '**V**', 'big', 'start') + A(150, 220, 340, 220, 'acc', 'thick') + T(262, 213, '*h* **V**', 'ta') + A(150, 220, 150, 60, 'pen', 'thick') + T(138, 130, 'time part', 'tp', 'end');
  b += L(340, 60, 340, 220, 's-mut dash') + L(340, 60, 150, 60, 's-mut dash');
  return svg(520, 262, B(b), 'Splitting a vector relative to an observer');
};

F.efe = () => {
  let b = R(20, 90, 170, 70, 'f-ambsoft', 10) + R(20, 90, 170, 70, 's-amb thick', 10) + T(105, 121, 'matter and energy', 'tb') + T(105, 142, '*T*_{μν}', 'big');
  b += R(330, 90, 170, 70, 'f-accsoft', 10) + R(330, 90, 170, 70, 's-acc thick', 10) + T(415, 121, 'spacetime geometry', 'tb') + T(415, 142, '*g*_{μν}, curvature', 'big');
  b += QA(110, 84, 260, 6, 406, 84, 'amb') + T(260, 28, 'field equations: *G*_{μν} = 8π*G* *T*_{μν}/*c*^{4}') + QA(410, 166, 260, 244, 114, 166, 'acc') + T(260, 232, 'geodesic equation: how free matter moves');
  return svg(520, 252, b, 'The feedback loop between matter and geometry');
};

F.foliation = () => {
  let b = '';
  [[200, 'Σ_{t}', 'acc'], [130, 'Σ_{t+dt}', 'amb'], [60, 'Σ_{t+2dt}', 'pen']].forEach(([y, n, c]) => {
    const d = `M50 ${y + 25}Q170 ${y - 12} 270 ${y + 12}T440 ${y - 6}L480 ${y - 30}Q330 ${y - 4} 260 ${y - 20}T110 ${y - 14}Z`;
    b += P(d, 'f-' + c + 'soft') + P(d, 's-' + c) + T(496, y - 24, n, 'tb', 'start');
  });
  b += C(210, 201, 4) + A(210, 201, 210, 136, 'ink', 'thick') + T(200, 170, '*N* d*t* **n**', '', 'end') + A(210, 201, 270, 134, 'mut', 'dash') + A(210, 136, 268, 134, 'ink') + T(246, 124, 'shift') + T(280, 170, 'next point with same *x*^{i}', 'tm', 'start') + T(260, 255, 'data (*h*_{ij}, *K*_{ij}) on one slice are evolved to the next', 'tm');
  return svg(570, 266, B(b), 'Foliation of spacetime into spatial slices');
};
module.exports = F;
