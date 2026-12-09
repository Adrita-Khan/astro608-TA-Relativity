const { T, L, C, E, R, P, A, QA, poly, head, svg, Plot, range } = require('./lib.js');
const F = {};

F.frames = () => {
  const axes = (ox, oy, col, name) => A(ox, oy, ox + 130, oy, col) + A(ox, oy, ox, oy - 130, col) + A(ox, oy, ox - 55, oy + 48, col)
    + T(ox + 140, oy + 5, name === 'S' ? '*x*' : '*x*′', (col === 'amb' ? 'ta2' : 'ta')) + T(ox, oy - 138, name === 'S' ? '*y*' : '*y*′', (col === 'amb' ? 'ta2' : 'ta')) + T(ox - 66, oy + 60, name === 'S' ? '*z*' : '*z*′', (col === 'amb' ? 'ta2' : 'ta'))
    + T(ox - 14, oy - 8, name, (col === 'amb' ? 'tb ta2' : 'tb ta'), 'end');
  let b = '';
  for (let i = 1; i < 4; i++) for (let j = 1; j < 4; j++) {
    const x = 80 + i * 32, y = 180 - j * 32;
    b += C(x, y, 7, 's-mut') + L(x, y, x, y - 5, 's-mut') + L(x, y, x + 4, y, 's-mut');
    if (i < 3) b += L(x + 7, y, x + 25, y, 's-grid'); if (j < 3) b += L(x, y - 7, x, y - 25, 's-grid');
  }
  b += axes(80, 180, 'acc', 'S') + axes(340, 160, 'amb', 'S′');
  b += A(350, 55, 440, 55, 'pen') + T(395, 45, '**v** (constant)', 'tp');
  b += T(300, 240, 'rods give positions, synchronised clocks give times', 'tm');
  return svg(500, 252, b, 'Two reference frames in relative motion');
};

F.maxwell = () => {
  const box = (x, y, title, eq) => R(x, y, 240, 190, 's-grid', 8) + T(x + 120, y + 20, title, 'tb') + T(x + 120, y + 178, eq, 'tm');
  let b = box(4, 4, 'Gauss', '∇·**E** = ρ/ε_{0}: charges source E');
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; b += A(124 + 16 * Math.cos(a), 94 + 16 * Math.sin(a), 124 + 62 * Math.cos(a), 94 + 62 * Math.sin(a), 'acc'); }
  b += C(124, 94, 14, 'f-amb') + T(124, 99, '+', 'tinv tb');
  b += box(256, 4, 'No magnetic monopoles', '∇·**B** = 0: B lines never end');
  b += R(356, 82, 22, 24, 'f-amb') + R(378, 82, 22, 24, 'f-mut') + T(367, 99, 'N', 'tinv tb') + T(389, 99, 'S', 'tinv tb');
  for (const k of [28, 56]) for (const s of [-1, 1]) {
    b += P(`M356 ${94 + s * 8}C${326 - k} ${94 + s * k * 1.25},${430 + k} ${94 + s * k * 1.25},400 ${94 + s * 8}`, 's-acc') + head(368, 94 + s * (8 * .25 + k * .94), 386, 94 + s * (8 * .25 + k * .94), 'acc');
  }
  const swirl = (cx, cy, r, col, dir) => C(cx, cy, r, 's-' + col) + head(cx - dir * 6, cy - r, cx + dir * 6, cy - r, col) + head(cx + dir * 6, cy + r, cx - dir * 6, cy + r, col);
  b += box(4, 204, 'Faraday', '∇×**E** = −∂**B**/∂*t*');
  b += swirl(124, 294, 40, 'acc', -1) + swirl(124, 294, 62, 'acc', -1) + C(124, 294, 15, 's-amb') + C(124, 294, 4, 'f-amb') + T(124, 330, '**B** rising', 'ta2') + T(196, 262, '**E**', 'ta');
  b += box(256, 204, 'Ampère–Maxwell', '∇×**B** = μ_{0}**J** + μ_{0}ε_{0} ∂**E**/∂*t*');
  b += swirl(376, 294, 40, 'pen', 1) + swirl(376, 294, 62, 'pen', 1) + C(376, 294, 15, 's-amb') + C(376, 294, 4, 'f-amb') + T(376, 330, '**J** out', 'ta2') + T(448, 262, '**B**', 'tp');
  return svg(500, 398, b.replace(/\*\*([^*<]+)\*\*/g, '<tspan font-weight="700">$1</tspan>'), 'Field line pictures of the four Maxwell equations');
};

F.lightclock = () => {
  const mirror = (x, y) => R(x - 28, y - 3, 56, 6, 'f-ink');
  let b = T(80, 20, 'at rest', 'tb') + mirror(80, 50) + mirror(80, 210) + A(74, 205, 74, 57, 'amb') + A(86, 55, 86, 203, 'amb') + T(46, 135, '*L*') + L(56, 53, 56, 207, 's-mut dash') + T(80, 240, 'tick: Δ*τ* = 2*L*/*c*', 'tm');
  b += T(350, 20, 'moving with speed *v*', 'tb') + mirror(220, 210) + mirror(340, 50) + mirror(460, 210);
  b += A(220, 207, 338, 55, 'amb') + A(342, 55, 458, 205, 'amb') + L(340, 53, 340, 207, 's-mut dash') + T(354, 135, '*L*') + T(255, 120, '*c*Δ*t*/2', 'ta2') + A(228, 224, 338, 224, 'acc') + T(285, 218, '*v*Δ*t*/2', 'ta');
  b += T(350, 252, 'longer path, same *c*: Δ*t* = γΔ*τ*', 'tm');
  return svg(500, 262, b, 'Light clock at rest and moving');
};

F.lightcone = () => {
  let b = E(130, 60, 90, 20, 's-amb') + E(130, 260, 90, 20, 's-acc') + poly([[40, 60], [130, 160], [220, 60]], 'f-ambsoft', true) + poly([[40, 260], [130, 160], [220, 260]], 'f-accsoft', true)
    + L(40, 60, 220, 260, 's-ink') + L(220, 60, 40, 260, 's-ink') + C(130, 160, 5) + T(145, 164, 'event *O*', '', 'start')
    + T(130, 64, 'future', 'tb') + T(130, 268, 'past', 'tb') + T(130, 300, '2 space + 1 time dimensions', 'tm');
  const ox = 390, oy = 160, s = 100;
  b += poly([[ox - s, oy - s], [ox, oy], [ox + s, oy - s]], 'f-ambsoft', true) + poly([[ox - s, oy + s], [ox, oy], [ox + s, oy + s]], 'f-accsoft', true);
  b += A(ox - 120, oy, ox + 125, oy, 'mut') + A(ox, oy + 120, ox, oy - 125, 'mut') + T(ox + 126, oy + 18, '*x*') + T(ox + 12, oy - 118, '*ct*');
  b += L(ox - s, oy + s, ox + s, oy - s, 's-amb thick') + L(ox - s, oy - s, ox + s, oy + s, 's-amb thick');
  b += P(`M${ox - 22} ${oy + 108}C${ox - 18} ${oy + 50},${ox} ${oy + 20},${ox} ${oy}C${ox} ${oy - 30},${ox + 36} ${oy - 60},${ox + 40} ${oy - 108}`, 's-pen thick');
  b += T(ox + 50, oy - 108, 'worldline', 'tp', 'start') + T(ox - 14, oy - 112, 'timelike future') + T(ox + 40, oy + 94, 'timelike past') + T(ox + 76, oy + 34, 'spacelike', 'tm') + T(ox - 78, oy - 12, 'spacelike', 'tm') + T(ox + 100, oy - 82, 'null', 'ta2', 'start');
  return svg(560, 310, b, 'Light cone of an event and causal regions');
};

F.uffbounds = () => {
  const p = Plot({ x0: 66, w: 440, h: 250, xr: [0, 4], yr: [1e-16, 1e-8], ylog: true, ylabel: 'bound on fractional difference', yticks: [-16, -14, -12, -10, -8].map(e => [10 ** e, '10^{' + String(e).replace('-', '−') + '}']) });
  const pts = [['Eötvös', '1909', 1e-9], ['Braginsky–Panov', '1972', 1e-12], ['Lunar laser ranging', '', 1e-13], ['MICROSCOPE', '2017–22', 1e-15]];
  let b = p.frame();
  pts.forEach(([n, y, v], i) => {
    const x = p.X(i + 0.5);
    b += L(x, p.Y(v), x, p.y0 + p.h, 's-acc dash') + C(x, p.Y(v), 6, 'f-acc') + T(x, p.Y(v) - 12, '10^{−' + -Math.log10(v) + '}', 'tb')
      + T(x, p.y0 + p.h + 18, n, 'small') + T(x, p.y0 + p.h + 34, y, 'tm small');
  });
  b += T(p.x0 + p.w - 8, p.y0 + 18, 'lower = stronger test', 'tm', 'end');
  return svg(520, 310, b, 'Bounds on violations of the universality of free fall');
};

const person = (x, y, col = 'ink') => C(x, y - 42, 8, 's-' + col) + L(x, y - 34, x, y - 14, 's-' + col) + L(x, y - 14, x - 8, y, 's-' + col) + L(x, y - 14, x + 8, y, 's-' + col) + L(x - 11, y - 28, x + 11, y - 28, 's-' + col);

F.elevator = () => {
  let b = T(125, 18, 'inside the falling cabin', 'tb') + R(60, 36, 130, 170, 's-ink thick', 3) + person(125, 160);
  b += A(106, 128, 106, 192, 'acc') + T(90, 196, '*m***g**', 'ta') + A(106, 128, 106, 64, 'pen') + T(80, 70, '−*m***a**', 'tp') + T(125, 228, '*a* = *g*: forces cancel: floating', 'tm');
  b += T(390, 18, 'seen from the ground', 'tb') + R(325, 36, 130, 170, 's-ink thick', 3) + person(390, 160) + L(390, 36, 390, 28, 's-mut');
  b += A(470, 90, 470, 160, 'acc') + T(484, 130, '**g**', 'ta') + A(310, 90, 310, 160, 'acc') + T(296, 130, '**g**', 'ta') + L(290, 240, 490, 240, 's-ink thick');
  for (let x = 292; x < 490; x += 14) b += L(x, 250, x + 10, 240, 's-mut');
  b += T(390, 228, 'cabin and person fall together', 'tm');
  return svg(520, 255, b.replace(/\*\*([^*<]+)\*\*/g, '<tspan font-weight="700">$1</tspan>'), 'Falling elevator thought experiment');
};

F.rockets = () => {
  const rocket = x => P(`M${x - 50} 190V80Q${x - 50} 50 ${x} 24Q${x + 50} 50 ${x + 50} 80V190Z`, 's-ink thick') + L(x - 50, 190, x - 66, 212, 's-ink') + L(x + 50, 190, x + 66, 212, 's-ink');
  const flame = x => poly([[x - 22, 192], [x, 232], [x + 22, 192]], 'f-amb', true);
  let b = rocket(90) + flame(90) + person(76, 188) + C(112, 110, 7, 'f-pen') + A(112, 122, 112, 160, 'pen') + A(160, 160, 160, 80, 'acc') + T(162, 70, '*a* = *g*', 'ta') + T(90, 258, '(a) accelerating in space', 'tb');
  b += rocket(270) + person(256, 188) + C(292, 110, 7, 'f-pen') + A(292, 122, 292, 160, 'pen') + P('M180 250Q270 222 360 250', 's-acc thick') + T(344, 70, '**g** ↓', 'ta') + T(270, 258, '(b) standing on Earth', 'tb');
  b += rocket(450) + person(444, 140) + C(474, 108, 7, 'f-pen') + A(510, 80, 510, 160, 'acc') + P('M380 250Q450 226 520 250', 's-acc thick') + T(450, 258, '(c) free fall', 'tb');
  return svg(540, 270, b.replace(/\*\*([^*<]+)\*\*/g, '<tspan font-weight="700">$1</tspan>'), 'Rocket thought experiments');
};

F.tides = () => {
  const cx = 260, cy = 430;
  let b = C(cx, cy, 120, 'f-accsoft') + C(cx, cy, 120, 's-acc') + T(cx, 345, 'Earth', 'ta tb') + C(cx, cy - 4, 3);
  for (const dx of [-120, -62]) {
    const x = cx + dx - 10, y = 90, d = Math.hypot(cx - x, cy - y);
    b += L(x, y, cx, cy, 's-grid dash') + C(x, y, 7, 'f-pen') + A(x, y, x + 74 * (cx - x) / d, y + 74 * (cy - y) / d, 'pen');
  }
  b += T(150, 40, 'side by side: converge', 'tb tp') + A(100, 66, 130, 66, 'ink') + A(220, 66, 190, 66, 'ink');
  b += C(390, 70, 7, 'f-amb') + A(390, 70, 390, 112, 'amb') + C(390, 170, 7, 'f-amb') + A(390, 170, 390, 244, 'amb');
  b += T(400, 40, 'stacked: separate', 'tb ta2') + T(404, 100, 'weaker pull', 'tm', 'start') + T(404, 220, 'stronger pull', 'tm', 'start');
  return svg(520, 360, b, 'Tidal forces converge and separate test particles');
};

F.epnest = () => R(10, 10, 500, 240, 's-pen thick', 18, '') + T(28, 36, 'Strong EP', 'tb tp', 'start') + T(28, 54, 'all laws, including self-gravitating bodies and gravity experiments', 'tm', 'start')
  + R(40, 70, 440, 164, 's-amb thick', 14) + T(58, 96, 'Einstein EP', 'tb ta2', 'start') + T(58, 114, 'all non-gravitational physics is locally special relativity', 'tm', 'start')
  + R(70, 130, 380, 88, 's-acc thick', 12) + T(88, 158, 'Weak EP', 'tb ta', 'start') + T(88, 178, 'test bodies fall the same way whatever', 'tm', 'start') + T(88, 196, 'their mass or composition', 'tm', 'start');
const _ep = F.epnest; F.epnest = () => svg(520, 260, _ep(), 'Nested equivalence principles');

F.redshift = () => {
  let b = R(150, 30, 246, 210, 's-ink thick', 4) + R(236, 30, 48, 10, 'f-amb') + T(260, 22, 'emitter (ceiling)', 'tm') + R(236, 228, 48, 12, 'f-acc') + T(260, 258, 'receiver (floor)', 'tm');
  let d = 'M260 44'; for (let i = 1; i <= 120; i++) { const y = 44 + i * 1.4; d += `L${(260 + 10 * Math.sin(i * (0.25 + i * 0.0022))).toFixed(1)} ${y.toFixed(1)}`; }
  b += P(d, 's-pen') + head(260, 205, 260, 224, 'pen');
  b += A(110, 200, 110, 90, 'acc') + T(96, 150, '*g*', 'ta tb', 'end') + L(418, 40, 418, 228, 's-mut') + L(412, 40, 424, 40, 's-mut') + L(412, 228, 424, 228, 's-mut') + T(430, 140, '*h*', '', 'start');
  b += T(300, 70, 'sent at *f*', '', 'start') + T(284, 190, 'received bluer', '', 'start') + T(260, 282, 'flight time ≈ *h*/*c*, floor has gained *v* ≈ *gh*/*c*:  Δ*f*/*f* ≈ *gh*/*c*^{2}');
  return svg(520, 292, b, 'Gravitational frequency shift in an accelerating cabin');
};

F.bending = () => {
  let b = T(130, 18, 'outside (inertial) view', 'tb');
  [[190, .35], [150, .6], [96, 1]].forEach(([y, o], i) => { b += R(70, y - 60, 120, 130, 's-mut' + (i < 2 ? ' dash' : ''), 3); });
  b += A(30, 130, 232, 130, 'amb', 'thick') + T(30, 120, 'light', 'ta2', 'start') + A(212, 220, 212, 160, 'acc') + T(222, 196, '*a*', 'ta', 'start');
  b += T(390, 18, 'inside the cabin', 'tb') + R(310, 70, 160, 130, 's-ink thick', 3);
  b += P('M310 100Q390 100 470 160', 's-amb thick') + head(430, 126, 470, 160, 'amb') + L(310, 100, 470, 100, 's-mut dash') + A(488, 100, 488, 158, 'mut') + T(390, 225, 'the ray follows a parabola', 'tm') + T(130, 278, 'the ray is straight; the walls move', 'tm');
  return svg(510, 290, b, 'Light bending in an accelerating cabin');
};

F.perpetual = () => {
  let b = L(60, 50, 460, 50, 's-ink thick') + L(60, 220, 460, 220, 's-ink thick') + T(40, 55, '*A*', 'tb') + T(40, 225, '*B*', 'tb');
  b += C(140, 66, 13, 'f-acc') + T(140, 71, '*m*', 'tinv') + A(140, 86, 140, 196, 'acc') + C(140, 206, 12, 's-acc') + T(100, 130, 'lower:', '', 'end') + T(100, 148, 'gain *mgh*', 'ta', 'end');
  b += QA(160, 214, 260, 250, 330, 214, 'ink') + T(246, 252, 'convert to light, *E* = *mc*^{2}', 'tm');
  let d = 'M350 208'; for (let i = 1; i <= 60; i++) d += `L${(350 + 8 * Math.sin(i * 0.8)).toFixed(1)} ${208 - i * 2.2}`;
  b += P(d, 's-amb') + head(350, 90, 350, 66, 'amb') + T(372, 142, 'send light up', 'ta2', 'start') + QA(330, 40, 240, 8, 160, 44, 'ink') + T(248, 16, 'convert back to mass *m*′', 'tm');
  b += T(260, 285, 'No redshift would mean *m*′ = *m* and a free *mgh* every cycle. Energy conservation forbids it.', 'small');
  return svg(520, 296, b, 'Energy conservation argument for gravitational redshift');
};

F.disk = () => {
  let b = C(260, 160, 130, 'f-accsoft') + C(260, 160, 130, 's-ink thick') + C(260, 160, 4);
  for (let k = 0; k < 28; k++) { const a = k / 28 * 2 * Math.PI; b += `<g transform="translate(${260 + 130 * Math.cos(a)} ${160 + 130 * Math.sin(a)}) rotate(${a * 180 / Math.PI + 90})">${R(-9, -4, 18, 8, 'f-pen', 2)}</g>`; }
  for (let k = 0; k < 4; k++) R; for (let i = 0; i < 4; i++) b += R(268 + i * 29, 156, 26, 8, 'f-amb', 2);
  b += QA(150, 40, 200, 0, 258, 12, 'acc') + T(138, 30, 'ω', 'ta tb') + T(304, 188, 'radial rods: unchanged', 'ta2') + T(404, 30, 'rim rods: contracted,', 'tp', 'start') + T(404, 48, 'so more are needed', 'tp', 'start') + T(260, 320, 'measured circumference / radius > 2π: the rotating observer’s geometry is not Euclidean', 'small');
  return svg(560, 330, b, 'Rotating disk with measuring rods');
};

F.tangent = () => {
  let b = P('M20 210Q130 60 250 170', 's-ink thick') + L(40, 112, 220, 132, 's-pen thick') + C(128, 122, 5, 'f-pen') + T(128, 142, '*P*') + T(212, 116, 'tangent space', 'tp') + T(60, 228, 'curved spacetime', 'tm', 'start') + T(135, 250, 'flat to first order at *P*: SR holds locally', 'small');
  b += C(400, 130, 95, 'f-accsoft') + C(400, 130, 95, 's-acc') + E(400, 130, 95, 30, 's-acc dash') + E(400, 130, 36, 95, 's-acc dash');
  for (const [x, y, r] of [[372, 86, -14], [446, 120, 18], [392, 178, 4]]) b += `<g transform="translate(${x} ${y}) rotate(${r})">${R(-22, -15, 44, 30, 's-pen thick', 2)}${L(-22, 0, 22, 0, 's-grid')}${L(0, -15, 0, 15, 's-grid')}</g>`;
  b += T(400, 250, 'flat maps, each good only nearby', 'small');
  return svg(520, 262, b, 'Tangent space and local flat maps');
};

F.eclipse = () => {
  let b = C(250, 150, 36, 'f-amb') + T(250, 205, 'Sun', 'ta2 tb') + C(480, 150, 15, 'f-acc') + T(480, 188, 'Earth', 'ta tb');
  b += P('M30 112Q250 66 466 146', 's-pen thick') + head(380, 112, 466, 146, 'pen') + L(466, 148, 40, 40, 's-mut dash');
  b += C(30, 112, 7, 'f-ink') + T(10, 136, 'true position', '', 'start') + C(40, 40, 7, 's-ink') + T(40, 24, 'apparent position', '', 'start') + T(150, 126, 'actual light path', 'tp') + T(300, 28, 'where Earth’s observer “sees” it', 'tm') + T(260, 240, 'GR: deflection 1.75″ at the solar limb (angle hugely exaggerated here)', 'small');
  return svg(520, 252, b, 'Light deflection by the Sun');
};
module.exports = F;
