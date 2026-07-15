/* Parameterised SVG diagram components for 9708 A2.
   Every component returns an <svg> string. Data space is 0..100 x 0..100,
   mapped into a fixed viewport. Usage: EconDiagrams.render(key, opts). */
(function () {
  const W = 460, H = 340, ML = 58, MR = 96, MT = 22, MB = 48;
  const PW = W - ML - MR, PH = H - MT - MB;
  const X = v => ML + (v / 100) * PW;
  const Y = v => MT + PH - (v / 100) * PH;

  const C = {
    d: '#1e5fa8', s: '#b03a2e', k: '#1a2330', g: '#8a8f98',
    alt: '#2a7d5f', alt2: '#8a6d1a', shade: 'rgba(176,58,46,0.16)', shade2: 'rgba(30,95,168,0.15)'
  };

  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  function line(x1, y1, x2, y2, col, opts = {}) {
    return `<line x1="${X(x1)}" y1="${Y(y1)}" x2="${X(x2)}" y2="${Y(y2)}" stroke="${col}" stroke-width="${opts.w || 1.8}"${opts.dash ? ` stroke-dasharray="${opts.dash}"` : ''}/>`;
  }
  function guide(x, y) { // dashed guides from axes to point (x,y)
    return `<line x1="${X(0)}" y1="${Y(y)}" x2="${X(x)}" y2="${Y(y)}" stroke="${C.g}" stroke-width="1" stroke-dasharray="4 3"/>` +
           `<line x1="${X(x)}" y1="${Y(0)}" x2="${X(x)}" y2="${Y(y)}" stroke="${C.g}" stroke-width="1" stroke-dasharray="4 3"/>`;
  }
  function dot(x, y) { return `<circle cx="${X(x)}" cy="${Y(y)}" r="3.2" fill="${C.k}"/>`; }
  function txt(x, y, s, opts = {}) {
    const anchor = opts.a || 'start';
    return `<text x="${X(x) + (opts.dx || 0)}" y="${Y(y) + (opts.dy || 0)}" font-size="${opts.fs || 12.5}" fill="${opts.col || C.k}" text-anchor="${anchor}" font-style="${opts.it ? 'italic' : 'normal'}" font-weight="${opts.b ? '600' : '400'}">${esc(s)}</text>`;
  }
  function axLabelY(x, y, s, col) { return txt(x, y, s, { a: 'start', dx: -X(0) + 4, col, fs: 12 }); } // y-axis tick label
  function tickY(y, s, col) {
    return `<line x1="${X(0) - 4}" y1="${Y(y)}" x2="${X(0)}" y2="${Y(y)}" stroke="${C.k}"/>` + txt(0, y, s, { a: 'end', dx: -7, dy: 4, col: col || C.k, fs: 12 });
  }
  function tickX(x, s, col) {
    return `<line x1="${X(x)}" y1="${Y(0)}" x2="${X(x)}" y2="${Y(0) + 4}" stroke="${C.k}"/>` + txt(x, 0, s, { a: 'middle', dy: 17, col: col || C.k, fs: 12 });
  }
  // smooth path through data points (catmull-rom -> cubic bezier)
  function curve(pts, col, opts = {}) {
    const p = pts.map(([x, y]) => [X(x), Y(y)]);
    let d = `M ${p[0][0]} ${p[0][1]}`;
    for (let i = 0; i < p.length - 1; i++) {
      const p0 = p[Math.max(0, i - 1)], p1 = p[i], p2 = p[i + 1], p3 = p[Math.min(p.length - 1, i + 2)];
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C ${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${p2[0]} ${p2[1]}`;
    }
    return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${opts.w || 2}"${opts.dash ? ` stroke-dasharray="${opts.dash}"` : ''}/>`;
  }
  function poly(pts, fill) {
    return `<polygon points="${pts.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" fill="${fill}" stroke="none"/>`;
  }
  function lbl(x, y, s, col, opts = {}) { return txt(x, y, s, Object.assign({ col, b: true, fs: 12.5 }, opts)); }

  function frame(xlab, ylab, inner, w, h) {
    w = w || W; h = h || H;
    const ax =
      `<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="${C.k}"/></marker></defs>` +
      `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(103)}" y2="${Y(0)}" stroke="${C.k}" stroke-width="1.5" marker-end="url(#ah)"/>` +
      `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(0)}" y2="${Y(104)}" stroke="${C.k}" stroke-width="1.5" marker-end="url(#ah)"/>` +
      `<text x="${X(103)}" y="${Y(0) + 30}" font-size="13" text-anchor="end" fill="${C.k}">${esc(xlab)}</text>` +
      `<text x="${X(0) - 44}" y="${Y(104) + 2}" font-size="13" fill="${C.k}">${esc(ylab)}</text>`;
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img">${ax}${inner}</svg>`;
  }

  const D = {};

  /* ---------- generic supply & demand (also tax/subsidy/price controls/exchange rate) ---------- */
  D.sd = function (o = {}) {
    o = Object.assign({ xlab: 'Quantity', ylab: 'Price', dLabel: 'D', sLabel: 'S' }, o);
    let g = '';
    g += line(5, 90, 95, 10, C.d) + lbl(96, 10, o.dLabel, C.d, { dy: 4 });
    g += line(5, 10, 95, 90, C.s) + lbl(96, 90, o.sLabel, C.s, { dy: 4 });
    if (o.dShift) {
      const off = o.dShift === 'right' ? 18 : -18;
      g += line(5 + off, 90, 95 + off, 10, C.d, { dash: '6 4' }) + lbl(95 + off + 1, 10, o.dLabel + '₁', C.d, { dy: 4 });
      const q2 = 50 + off / 2, p2 = 50 + off / 2;
      g += guide(q2, p2) + dot(q2, p2) + tickX(q2, 'Q₁') + tickY(p2, 'P₁');
    }
    if (o.sShift) {
      const off = o.sShift === 'right' ? 18 : -18;
      g += line(5 + off, 10, 95 + off, 90, C.s, { dash: '6 4' }) + lbl(Math.min(96 + off, 99), 90, o.sLabel + '₁', C.s, { dy: 4 });
      const q2 = 50 + off / 2, p2 = 50 - off / 2;
      g += guide(q2, p2) + dot(q2, p2) + tickX(q2, 'Q₁') + tickY(p2, 'P₁');
    }
    if (o.pCeiling) {
      g += line(0, 32, 100, 32, C.alt2, { w: 2.2 }) + lbl(101, 32, 'Pmax', C.alt2, { dy: 4 });
      g += guide(32, 32) + guide(68, 32) + tickX(32, 'Qs') + tickX(68, 'Qd');
      g += txt(50, 24, 'shortage', { a: 'middle', col: C.alt2, it: true });
    }
    if (o.pFloor) {
      g += line(0, 68, 100, 68, C.alt2, { w: 2.2 }) + lbl(101, 68, 'Pmin', C.alt2, { dy: 4 });
      g += guide(32, 68) + guide(68, 68) + tickX(32, 'Qd') + tickX(68, 'Qs');
      g += txt(50, 76, 'surplus', { a: 'middle', col: C.alt2, it: true });
    }
    if (!o.dShift && !o.sShift) { g += guide(50, 50) + dot(50, 50) + tickX(50, 'Qe') + tickY(50, 'Pe'); }
    return frame(o.xlab, o.ylab, g);
  };

  D.tax = function (o = {}) { // specific indirect tax: parallel upward shift of S, incidence areas
    let g = '';
    g += line(5, 90, 95, 10, C.d) + lbl(96, 10, 'D', C.d, { dy: 4 });
    g += line(5, 10, 95, 90, C.s) + lbl(96, 90, 'S', C.s, { dy: 4 });
    g += line(5, 34, 95, 114 > 100 ? 100 : 100, C.s, { dash: '0' });
    g = ''; // rebuild cleanly
    g += line(5, 90, 95, 10, C.d) + lbl(96, 10, 'D', C.d, { dy: 4 });
    g += line(5, 10, 95, 90, C.s) + lbl(96, 90, 'S', C.s, { dy: 4 });
    g += line(5, 34, 71, 100, C.s, { w: 2 }) + lbl(64, 96, 'S + tax', C.s, { dx: 8 });
    // S+tax: y = x + 29  ; D: y = 100-x-? D through (5,90),(95,10): y=95-x... use y=95-x. S: y=x+5. eq x=45,y=50.
    // S+tax y=x+29 -> eq with D: x=33,y=62.
    g = '';
    g += line(5, 90, 90, 5, C.d) + lbl(91, 5, 'D', C.d, { dy: 4 });   // D: y=95-x
    g += line(5, 10, 90, 95, C.s) + lbl(91, 95, 'S', C.s, { dy: 4 }); // S: y=x+5
    g += line(5, 34, 71, 100, C.s) + lbl(72, 100, 'S+tax', C.s, { dy: 2 }); // y=x+29
    g += guide(45, 50) + dot(45, 50) + tickX(45, 'Q') + tickY(50, 'P');
    g += guide(33, 62) + dot(33, 62) + tickX(33, 'Q₁') + tickY(62, 'P₁');
    g += `<line x1="${X(0)}" y1="${Y(38)}" x2="${X(33)}" y2="${Y(38)}" stroke="${C.g}" stroke-width="1" stroke-dasharray="4 3"/>` + tickY(38, 'P₁−tax');
    g += poly([[0, 50], [33, 50], [33, 62], [0, 62]], C.shade2) + txt(15, 55, 'consumer burden', { fs: 10.5, col: C.d });
    g += poly([[0, 38], [33, 38], [33, 50], [0, 50]], C.shade) + txt(15, 43, 'producer burden', { fs: 10.5, col: C.s });
    return frame('Quantity', 'Price', g);
  };

  D.subsidy = function () {
    let g = '';
    g += line(5, 90, 90, 5, C.d) + lbl(91, 5, 'D', C.d, { dy: 4 });
    g += line(5, 22, 90, 100 + 7 > 100 ? 100 : 100, C.s); // placeholder
    g = '';
    g += line(5, 90, 90, 5, C.d) + lbl(91, 5, 'D', C.d, { dy: 4 });      // y=95-x
    g += line(5, 22, 88, 100, C.s) + lbl(89, 100, 'S', C.s, { dy: 0 });  // y=x+17 (approx, slope ~0.94→use y=x+17)
    g += line(5, 0, 95, 84, C.s, { dash: '0' }); // y = x - 7 ... adjust: subsidised S below S
    g = '';
    g += line(5, 90, 90, 5, C.d) + lbl(91, 5, 'D', C.d, { dy: 4 });       // D: y=95-x
    g += line(5, 29, 76, 100, C.s) + lbl(77, 100, 'S', C.s, { dy: 0 });   // S: y=x+24 ; eq (35.5, 59.5)
    g += line(5, 5, 95, 95, C.s) + lbl(96, 95, 'S+subsidy', C.s, { dy: 4 }); // y=x ; eq (47.5,47.5)
    g += guide(35.5, 59.5) + dot(35.5, 59.5) + tickX(35.5, 'Q') + tickY(59.5, 'P');
    g += guide(47.5, 47.5) + dot(47.5, 47.5) + tickX(47.5, 'Q₁') + tickY(47.5, 'P₁');
    g += `<line x1="${X(0)}" y1="${Y(71.5)}" x2="${X(47.5)}" y2="${Y(71.5)}" stroke="${C.g}" stroke-width="1" stroke-dasharray="4 3"/>` + tickY(71.5, 'P₁+sub');
    g += txt(50, 84, 'vertical gap = subsidy per unit', { fs: 10.5, col: C.g, a: 'middle' });
    return frame('Quantity', 'Price', g);
  };

  /* ---------- externalities ---------- */
  D.externality = function (o = {}) {
    const type = o.type || 'negProd';
    let g = '';
    if (type === 'negProd') {
      g += line(5, 85, 85, 5, C.d) + lbl(86, 5, 'MSB = D', C.d, { dy: 4 });        // y=90-x
      g += line(5, 15, 85, 95, C.s) + lbl(86, 95, 'MPC = S', C.s, { dy: 4 });       // y=x+10
      g += line(5, 33, 72, 100, C.alt) + lbl(60, 92, 'MSC', C.alt, { dx: 10 });     // y=x+28
      g += guide(40, 50) + dot(40, 50) + tickX(40, 'Qm') + tickY(50, 'Pm');
      g += guide(31, 59) + dot(31, 59) + tickX(31, 'Q*') + tickY(59, 'P*');
      g += poly([[31, 59], [40, 50], [40, 68]], C.shade) + txt(43, 66, 'DWL', { col: C.s, fs: 11, b: true });
      g += txt(20, 12, 'MEC = vertical gap MSC−MPC', { fs: 10.5, col: C.alt });
    } else if (type === 'posCons') {
      g += line(5, 78, 78, 5, C.d) + lbl(79, 5, 'MPB = D', C.d, { dy: 4 });         // y=83-x
      g += line(20, 95, 95, 20, C.alt) + lbl(96, 20, 'MSB', C.alt, { dy: 4 });      // y=115-x
      g += line(5, 15, 85, 95, C.s) + lbl(86, 95, 'MSC = S', C.s, { dy: 4 });       // y=x+10
      g += guide(36.5, 46.5) + dot(36.5, 46.5) + tickX(36.5, 'Qm');
      g += guide(52.5, 62.5) + dot(52.5, 62.5) + tickX(52.5, 'Q*');
      g += poly([[36.5, 46.5], [52.5, 62.5], [36.5, 78.5]], C.shade2) + txt(34, 70, 'welfare gain forgone', { fs: 10.5, col: C.d, a: 'end' });
    } else if (type === 'negCons') {
      g += line(5, 95, 95, 5, C.d) + lbl(96, 5, 'MPB = D', C.d, { dy: 4 });          // y=100-x
      g += line(5, 73, 73, 5, C.alt) + lbl(74, 5, 'MSB', C.alt, { dy: 4 });          // y=78-x
      g += line(5, 15, 85, 95, C.s) + lbl(86, 95, 'MSC = S', C.s, { dy: 4 });        // y=x+10
      g += guide(45, 55) + dot(45, 55) + tickX(45, 'Qm');
      g += guide(34, 44) + dot(34, 44) + tickX(34, 'Q*');
      g += poly([[34, 44], [45, 55], [45, 33]], C.shade) + txt(48, 38, 'DWL', { col: C.s, fs: 11, b: true });
    } else { // posProd
      g += line(5, 85, 85, 5, C.d) + lbl(86, 5, 'MSB = D', C.d, { dy: 4 });          // y=90-x
      g += line(5, 27, 78, 100, C.s) + lbl(79, 100, 'MPC = S', C.s, { dy: 0 });      // y=x+22
      g += line(5, 9, 96, 100, C.alt) + lbl(88, 88, 'MSC', C.alt, { dx: 12 });       // y=x+4
      g += guide(34, 56) + dot(34, 56) + tickX(34, 'Qm');
      g += guide(43, 47) + dot(43, 47) + tickX(43, 'Q*');
      g += poly([[34, 56], [43, 47], [34, 38]], C.shade2) + txt(28, 44, 'welfare gain forgone', { fs: 10.5, col: C.d, a: 'end' });
    }
    return frame('Quantity', 'Costs / benefits', g);
  };

  /* ---------- utility & indifference ---------- */
  D.mu = function () {
    let g = curve([[8, 78], [30, 52], [55, 33], [80, 20], [95, 13]], C.d) + lbl(96, 13, 'MU', C.d, { dy: 4 });
    g += guide(30, 52) + guide(65, 26.5) + tickX(30, 'Q₁') + tickX(65, 'Q₂') + tickY(52, 'P₁') + tickY(26.5, 'P₂');
    g += txt(30, 92, 'MU falls as consumption rises;', { fs: 11, col: C.g });
    g += txt(30, 86, 'consumer buys until P = MU', { fs: 11, col: C.g });
    return frame('Quantity consumed', 'Marginal utility / price', g);
  };

  D.indifference = function (o = {}) {
    const kind = o.kind || 'normal';
    let g = '';
    // budget lines: B1 from (0,80) to (80,0); price fall of X pivots to (0,80)-(115..)
    g += line(0, 80, 80, 0, C.k, { w: 1.8 }) + txt(72, 4, 'B₁', { fs: 12, b: true });
    g += line(0, 80, 100, 0, C.k, { w: 1.8 }) + txt(94, 3.5, 'B₂', { fs: 12, b: true });
    // compensated budget line (parallel to B2 through original IC) for income/substitution split
    g += line(0, 62, 78, 0, C.g, { dash: '5 4' }) + txt(58, 12, 'B(comp)', { fs: 10.5, col: C.g });
    // IC1 tangent to B1 around (30,50); IC2 tangent to B2
    g += curve([[10, 78], [22, 58], [38, 44], [62, 36], [82, 33]], C.d) + lbl(84, 33, 'IC₁', C.d, { dy: 4 });
    if (kind === 'normal') {
      g += curve([[22, 90], [34, 70], [52, 56], [76, 48], [94, 45]], C.d) + lbl(95, 45, 'IC₂', C.d, { dy: 4 });
      g += dot(28, 52) + txt(28, 52, 'a', { dx: -12, dy: -4, b: true });
      g += dot(44, 43) + txt(44, 43, 'b', { dx: 2, dy: -8, b: true });
      g += dot(56, 53) + txt(56, 53, 'c', { dx: 4, dy: -6, b: true });
      g += tickX(28, 'X₁') + tickX(44, 'X₂') + tickX(56, 'X₃');
      g += txt(4, 96, 'a→b substitution effect, b→c income effect (both raise demand: normal good)', { fs: 10, col: C.g });
    } else if (kind === 'inferior') {
      g += curve([[16, 92], [26, 72], [40, 60], [62, 52], [86, 48]], C.d) + lbl(88, 48, 'IC₂', C.d, { dy: 4 });
      g += dot(28, 52) + txt(28, 52, 'a', { dx: -12, dy: -4, b: true });
      g += dot(44, 43) + txt(44, 43, 'b', { dx: 2, dy: -8, b: true });
      g += dot(38, 61) + txt(38, 61, 'c', { dx: 2, dy: -8, b: true });
      g += tickX(28, 'X₁') + tickX(38, 'X₃') + tickX(44, 'X₂');
      g += txt(4, 96, 'a→b substitution (+), b→c income (−) but smaller: demand still rises', { fs: 10, col: C.g });
    } else { // giffen
      g += curve([[10, 96], [18, 76], [30, 64], [52, 56], [80, 52]], C.d) + lbl(82, 52, 'IC₂', C.d, { dy: 4 });
      g += dot(28, 52) + txt(28, 52, 'a', { dx: -12, dy: -4, b: true });
      g += dot(44, 43) + txt(44, 43, 'b', { dx: 2, dy: -8, b: true });
      g += dot(22, 66) + txt(22, 66, 'c', { dx: -2, dy: -8, b: true });
      g += tickX(22, 'X₃') + tickX(28, 'X₁') + tickX(44, 'X₂');
      g += txt(4, 96, 'income effect (−) outweighs substitution (+): price fall cuts demand', { fs: 10, col: C.g });
    }
    return frame('Good X', 'Good Y', g);
  };

  /* ---------- production & costs ---------- */
  D.productCurves = function () {
    let g = curve([[6, 30], [22, 62], [38, 74], [55, 68], [72, 52], [88, 34]], C.d) + lbl(89, 34, 'AP', C.d, { dy: 4 });
    g += curve([[6, 45], [18, 80], [30, 84], [42, 66], [58, 38], [72, 12]], C.s) + lbl(73, 12, 'MP', C.s, { dy: 4 });
    g += guide(38, 74) + tickX(38, 'L₁');
    g += txt(30, 96, 'MP cuts AP at AP’s maximum; diminishing returns set in where MP peaks', { fs: 10.5, col: C.g });
    return frame('Units of labour (variable factor)', 'Output per unit', g);
  };

  D.src = function (o = {}) { // short-run cost curves
    let g = curve([[14, 78], [26, 52], [40, 40], [55, 38], [70, 46], [84, 62]], C.d) + lbl(85.5, 62, 'AC', C.d, { dy: 4 });
    g += curve([[16, 52], [26, 34], [38, 28], [52, 36], [64, 58], [74, 86]], C.s) + lbl(70, 92, 'MC', C.s, { dx: 14 });
    if (o.avc) {
      g += curve([[14, 58], [26, 36], [38, 27], [50, 28], [64, 40], [78, 58]], C.alt) + lbl(79.5, 58, 'AVC', C.alt, { dy: 4 });
      g += curve([[12, 70], [30, 34], [50, 22], [70, 15], [90, 11]], C.alt2) + lbl(91, 11, 'AFC', C.alt2, { dy: 4 });
    }
    g += txt(22, 96, 'MC cuts AC (and AVC) at their minimum points', { fs: 10.5, col: C.g });
    return frame('Output', 'Costs', g);
  };

  D.lrac = function (o = {}) {
    let g = '';
    if (o.envelope) {
      g += curve([[8, 66], [16, 50], [26, 46], [36, 56], [44, 74]], C.g, { w: 1.5 }) + txt(10, 70, 'SRAC₁', { fs: 10, col: C.g });
      g += curve([[28, 56], [38, 40], [50, 36], [62, 46], [70, 62]], C.g, { w: 1.5 }) + txt(30, 60, 'SRAC₂', { fs: 10, col: C.g });
      g += curve([[52, 56], [64, 44], [76, 42], [88, 52], [94, 64]], C.g, { w: 1.5 }) + txt(88, 62, 'SRAC₃', { fs: 10, col: C.g });
    }
    g += curve([[6, 74], [20, 48], [38, 34], [52, 30], [66, 30], [82, 38], [94, 52]], C.d, { w: 2.4 }) + lbl(95, 52, 'LRAC', C.d, { dy: 4 });
    g += guide(52, 30) + tickX(52, 'MES');
    g += txt(18, 88, 'economies of scale', { fs: 10.5, col: C.alt });
    g += txt(64, 88, 'constant', { fs: 10.5, col: C.g });
    g += txt(84, 88, 'diseconomies', { fs: 10.5, col: C.s });
    return frame('Output (scale)', 'Average cost', g);
  };

  /* ---------- market structures ---------- */
  D.pc = function (o = {}) { // perfect competition firm; profit: 'super' | 'normal' | 'loss' | 'shutdown' | 'long'
    const profit = o.profit || 'super';
    let g = curve([[16, 52], [26, 34], [38, 28], [52, 36], [64, 58], [74, 86]], C.s) + lbl(70, 92, 'MC', C.s, { dx: 14 });
    g += curve([[14, 78], [26, 52], [40, 40], [55, 38], [70, 46], [84, 62]], C.d) + lbl(85.5, 62, 'AC', C.d, { dy: 4 });
    if (profit === 'super') {
      g += line(0, 62, 100, 62, C.k, { w: 2 }) + lbl(101, 62, 'AR=MR=P', C.k, { dy: 4 });
      g += dot(65.5, 62) + guide(65.5, 62) + tickX(65.5, 'q') + tickY(62, 'P');
      g += poly([[0, 43], [65.5, 43], [65.5, 62], [0, 62]], C.shade2) + txt(28, 52, 'supernormal profit', { fs: 11, col: C.d });
      g += `<line x1="${X(0)}" y1="${Y(43)}" x2="${X(65.5)}" y2="${Y(43)}" stroke="${C.g}" stroke-width="1" stroke-dasharray="4 3"/>` + tickY(43, 'AC');
    } else if (profit === 'loss') {
      g += line(0, 33, 100, 33, C.k, { w: 2 }) + lbl(101, 33, 'AR=MR=P', C.k, { dy: 4 });
      g += dot(36.6, 33) + guide(36.6, 33) + tickX(36.6, 'q') + tickY(33, 'P');
      g += poly([[0, 33], [36.6, 33], [36.6, 42], [0, 42]], C.shade) + txt(15, 38, 'loss', { fs: 11, col: C.s });
      g += `<line x1="${X(0)}" y1="${Y(42)}" x2="${X(36.6)}" y2="${Y(42)}" stroke="${C.g}" stroke-width="1" stroke-dasharray="4 3"/>` + tickY(42, 'AC');
    } else { // normal / long-run
      g += line(0, 38, 100, 38, C.k, { w: 2 }) + lbl(101, 38, 'AR=MR=P', C.k, { dy: 4 });
      g += dot(54, 38) + guide(54, 38) + tickX(54, 'q') + tickY(38, 'P');
      g += txt(30, 90, 'P = AR = MR = MC = min AC: normal profit only', { fs: 10.5, col: C.g });
    }
    return frame('Output of firm', 'Costs / revenue', g);
  };

  D.monopoly = function (o = {}) {
    let g = '';
    g += line(5, 90, 90, 5, C.d) + lbl(91, 5, 'AR = D', C.d, { dy: 4 });   // AR: y=95-x
    g += line(5, 85, 52.5, 0, C.d, { dash: '6 4' }) + txt(48, 4, 'MR', { col: C.d, fs: 12, b: true }); // MR: y=95-2x... through (5,85)&(47.5,0): y=95-2x? at x=5 →85 ok, zero at 47.5.
    g += curve([[12, 24], [30, 30], [48, 44], [62, 62], [72, 80]], C.s) + lbl(70, 86, 'MC', C.s, { dx: 12 });
    if (o.ac !== false) g += curve([[12, 56], [26, 40], [42, 34], [58, 38], [74, 50]], C.alt2) + lbl(75.5, 50, 'AC', C.alt2, { dy: 4 });
    // MC=MR near x=31: MR(31)=95-62=33; MC around (31,31)≈33 ok
    g += dot(31, 64) + guide(31, 64) + tickX(31, 'Qm') + tickY(64, 'Pm'); // price read off AR: 95-31=64
    g += `<line x1="${X(31)}" y1="${Y(0)}" x2="${X(31)}" y2="${Y(64)}" stroke="${C.g}" stroke-width="1" stroke-dasharray="4 3"/>`;
    if (o.profit) {
      g += poly([[0, 35], [31, 35], [31, 64], [0, 64]], C.shade2) + txt(13, 50, 'profit', { fs: 11, col: C.d });
      g += `<line x1="${X(0)}" y1="${Y(35)}" x2="${X(31)}" y2="${Y(35)}" stroke="${C.g}" stroke-width="1" stroke-dasharray="4 3"/>` + tickY(35, 'AC');
    }
    if (o.dwl) {
      // allocative optimum where MC=AR: x≈46 (AR=49, MC≈45→ take (46,49))
      g += dot(46, 49) + tickX(46, 'Q*');
      g += poly([[31, 64], [46, 49], [31, 33]], C.shade) + txt(49, 56, 'DWL', { col: C.s, fs: 11, b: true });
    }
    return frame('Quantity', 'Price / cost', g);
  };

  D.monopComp = function (o = {}) {
    const run = o.run || 'long';
    let g = '';
    if (run === 'short') {
      g += line(10, 84, 88, 22, C.d) + lbl(89, 22, 'AR', C.d, { dy: 4 });            // flatter AR
      g += line(10, 80, 62, 6, C.d, { dash: '6 4' }) + txt(58, 10, 'MR', { col: C.d, fs: 12, b: true });
      g += curve([[14, 26], [30, 32], [46, 44], [60, 62], [70, 78]], C.s) + lbl(68, 84, 'MC', C.s, { dx: 12 });
      g += curve([[14, 54], [28, 42], [44, 38], [60, 44], [74, 56]], C.alt2) + lbl(75.5, 56, 'AC', C.alt2, { dy: 4 });
      g += dot(38, 61.7) + guide(38, 61.7) + tickX(38, 'Q') + tickY(61.7, 'P');
      g += poly([[0, 40], [38, 40], [38, 61.7], [0, 61.7]], C.shade2) + txt(16, 51, 'profit', { fs: 11, col: C.d });
    } else {
      g += line(6, 78, 84, 26, C.d) + lbl(85, 26, 'AR', C.d, { dy: 4 });
      g += line(6, 74, 56, 8, C.d, { dash: '6 4' }) + txt(52, 12, 'MR', { col: C.d, fs: 12, b: true });
      g += curve([[12, 22], [28, 28], [44, 40], [58, 58], [68, 74]], C.s) + lbl(66, 80, 'MC', C.s, { dx: 12 });
      g += curve([[10, 78], [24, 56], [40, 46], [56, 48], [70, 60]], C.alt2) + lbl(71.5, 60, 'AC', C.alt2, { dy: 4 });
      g += dot(33, 60) + guide(33, 60) + tickX(33, 'Q') + tickY(60, 'P');
      g += txt(20, 94, 'AR tangent to AC: normal profit; not at min AC (excess capacity)', { fs: 10.5, col: C.g });
    }
    return frame('Quantity', 'Price / cost', g);
  };

  D.kinked = function () {
    let g = '';
    g += line(10, 88, 45, 60, C.d) + line(45, 60, 88, 8, C.d) + lbl(89, 8, 'D (kinked)', C.d, { dy: 4 });
    g += line(10, 84, 45, 42, C.d, { dash: '6 4' }); // MR upper (steeper)
    g += line(45, 24, 78, -100 < 0 ? 0 : 0, C.d, { dash: '6 4' });
    g = '';
    g += line(10, 88, 45, 60, C.d) + line(45, 60, 88, 8, C.d) + lbl(89, 8, 'D=AR', C.d, { dy: 4 });
    g += line(10, 80, 45, 39, C.d, { dash: '6 4' });                      // MR for elastic segment
    g += line(45, 22, 62, 0, C.d, { dash: '6 4' }) + txt(56, 14, 'MR', { col: C.d, fs: 12, b: true });
    g += `<line x1="${X(45)}" y1="${Y(39)}" x2="${X(45)}" y2="${Y(22)}" stroke="${C.d}" stroke-width="2"/>`;
    g += curve([[20, 18], [34, 24], [45, 30], [58, 46], [68, 64]], C.s) + lbl(66, 70, 'MC₁', C.s, { dx: 12 });
    g += curve([[20, 10], [34, 16], [45, 23], [58, 39], [68, 57]], C.alt, { w: 1.6 }) + lbl(70, 52, 'MC₂', C.alt, { dx: 12 });
    g += dot(45, 60) + guide(45, 60) + tickX(45, 'Q') + tickY(60, 'P');
    g += txt(14, 96, 'MC can shift within the vertical MR gap with no change in P or Q', { fs: 10.5, col: C.g });
    return frame('Quantity', 'Price / cost', g);
  };

  D.naturalMonopoly = function () {
    let g = '';
    g += line(5, 90, 90, 5, C.d) + lbl(91, 5, 'AR = D', C.d, { dy: 4 });   // y=95-x
    g += line(5, 85, 52.5, 0, C.d, { dash: '6 4' }) + txt(49, 5, 'MR', { col: C.d, fs: 12, b: true });
    g += curve([[8, 80], [24, 52], [44, 36], [66, 26], [90, 20]], C.alt2) + lbl(91, 20, 'AC', C.alt2, { dy: 4 });
    g += curve([[8, 46], [26, 26], [48, 16], [70, 11], [90, 8]], C.s) + lbl(91, 8, 'MC', C.s, { dy: 4 });
    g += dot(30, 65) + guide(30, 65) + tickX(30, 'Qm') + tickY(65, 'Pm');
    g += dot(62, 33) + guide(62, 33) + tickX(62, 'Qac') + tickY(33, 'Pac');
    g += dot(76, 19) + guide(76, 19) + tickX(76, 'Qmc') + tickY(19, 'Pmc');
    g += txt(8, 96, 'AC falls throughout: MC-pricing (allocative efficiency) means P<AC → loss', { fs: 10, col: C.g });
    return frame('Quantity', 'Price / cost', g);
  };

  D.priceDisc = function () { // third-degree: two sub-markets, one firm MC
    const w = 640, h = 330;
    // custom two-panel svg
    function panel(x0, title, arPts, mrPts, q, p, sub) {
      let s = `<g transform="translate(${x0},0)">`;
      s += `<line x1="50" y1="270" x2="290" y2="270" stroke="#1a2330" stroke-width="1.5"/>`;
      s += `<line x1="50" y1="270" x2="50" y2="30" stroke="#1a2330" stroke-width="1.5"/>`;
      s += `<text x="160" y="296" font-size="12" text-anchor="middle">Quantity</text>`;
      s += `<text x="160" y="24" font-size="12.5" text-anchor="middle" font-weight="600">${title}</text>`;
      s += `<line x1="${arPts[0]}" y1="${arPts[1]}" x2="${arPts[2]}" y2="${arPts[3]}" stroke="${C.d}" stroke-width="2"/>`;
      s += `<text x="${arPts[2] + 3}" y="${arPts[3] + 4}" font-size="11.5" fill="${C.d}" font-weight="600">AR</text>`;
      s += `<line x1="${mrPts[0]}" y1="${mrPts[1]}" x2="${mrPts[2]}" y2="${mrPts[3]}" stroke="${C.d}" stroke-width="1.6" stroke-dasharray="6 4"/>`;
      s += `<text x="${mrPts[2] + 3}" y="${mrPts[3] + 4}" font-size="11.5" fill="${C.d}" font-weight="600">MR</text>`;
      s += `<line x1="50" y1="200" x2="290" y2="200" stroke="${C.s}" stroke-width="2"/>`;
      s += `<text x="255" y="195" font-size="11.5" fill="${C.s}" font-weight="600">MC</text>`;
      s += `<line x1="${q}" y1="270" x2="${q}" y2="${p}" stroke="#8a8f98" stroke-width="1" stroke-dasharray="4 3"/>`;
      s += `<line x1="50" y1="${p}" x2="${q}" y2="${p}" stroke="#8a8f98" stroke-width="1" stroke-dasharray="4 3"/>`;
      s += `<circle cx="${q}" cy="${p}" r="3" fill="#1a2330"/>`;
      s += `<text x="${q}" y="284" font-size="11.5" text-anchor="middle">Q${sub}</text>`;
      s += `<text x="44" y="${p + 4}" font-size="11.5" text-anchor="end">P${sub}</text>`;
      s += `</g>`;
      return s;
    }
    // market A inelastic: steep AR from (60,50)->(220,250); MR steeper: (60,60)->(150,250). MC=200. MR=MC at x≈128; price on AR at that q: AR at 128 ≈ 135
    const pa = panel(0, 'Market A (inelastic demand)', [60, 50, 230, 255], [60, 55, 152, 250], 128, 133, '₁');
    const pb = panel(320, 'Market B (elastic demand)', [55, 110, 280, 215], [55, 115, 205, 250], 140, 150, '₂');
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${pa}${pb}<text x="320" y="320" font-size="11" text-anchor="middle" fill="#5b6779">Same MC; MR₁=MR₂=MC → higher price in the inelastic sub-market</text></svg>`;
  };

  D.revenue = function () {
    let g = '';
    g += line(5, 90, 90, 5, C.d) + lbl(91, 5, 'AR = D', C.d, { dy: 4 });
    g += line(5, 85, 52.5, 0, C.d, { dash: '6 4' }) + txt(50, 6, 'MR', { col: C.d, fs: 12, b: true });
    g += curve([[5, 12], [25, 46], [47.5, 60], [70, 46], [92, 10]], C.alt) + lbl(80, 34, 'TR', C.alt, { dx: 14 });
    g += guide(47.5, 60) + tickX(47.5, 'Q (PED = −1)');
    g += txt(20, 96, 'elastic: TR rises as P falls', { fs: 10.5, col: C.g });
    g += txt(62, 96, 'inelastic: TR falls as P falls', { fs: 10.5, col: C.g });
    return frame('Quantity', 'Revenue', g);
  };

  /* ---------- labour markets ---------- */
  D.labour = function (o = {}) {
    const type = o.type || 'competitive';
    let g = '';
    if (type === 'competitive') {
      g += line(10, 85, 88, 12, C.d) + lbl(89, 12, 'D = MRP', C.d, { dy: 4 });
      g += line(10, 12, 88, 85, C.s) + lbl(89, 85, 'S of labour', C.s, { dy: 4 });
      g += guide(49, 48.5) + dot(49, 48.5) + tickX(49, 'L*') + tickY(48.5, 'W*');
    } else if (type === 'union' || type === 'minwage') {
      g += line(10, 85, 88, 12, C.d) + lbl(89, 12, 'D = MRP', C.d, { dy: 4 });   // y = 94.4-0.94x ~ use y=95-0.94x. Approx y=94-0.93x
      g += line(10, 12, 88, 85, C.s) + lbl(89, 85, 'S', C.s, { dy: 4 });
      g += guide(49, 48.5) + dot(49, 48.5) + tickX(49, 'L*') + tickY(48.5, 'W*');
      const wl = type === 'union' ? 'W(u)' : 'Wmin';
      g += line(0, 63, 100, 63, C.alt2, { w: 2.2 }) + lbl(101, 63, wl, C.alt2, { dy: 4 });
      g += guide(33.5, 63) + guide(64.5, 63) + tickX(33.5, 'Ld') + tickX(64.5, 'Ls');
      g += txt(49, 70, 'excess supply of labour', { a: 'middle', col: C.alt2, fs: 10.5, it: true });
    } else if (type === 'monopsony' || type === 'monopsonyMin') {
      g += line(10, 85, 88, 12, C.d) + lbl(89, 12, 'D = MRP', C.d, { dy: 4 });      // MRP: y≈94-0.936x
      g += line(10, 12, 88, 78, C.s) + lbl(89, 78, 'S = ACL', C.s, { dy: 4 });      // ACL: y≈0.846x+3.5
      g += line(10, 12, 62, 100, C.s, { dash: '6 4' }) + txt(56, 96, 'MCL', { col: C.s, fs: 12, b: true, dx: 10 });  // MCL steeper: y≈1.69x-4.9
      // MCL = MRP: 1.69x-4.9 = 94-0.936x → x≈37.7, y≈58.8
      g += dot(37.7, 58.8);
      // wage from S at L=37.7: 0.846*37.7+3.5 ≈ 35.4
      g += `<line x1="${X(37.7)}" y1="${Y(0)}" x2="${X(37.7)}" y2="${Y(58.8)}" stroke="${C.g}" stroke-width="1" stroke-dasharray="4 3"/>`;
      g += `<line x1="${X(0)}" y1="${Y(35.4)}" x2="${X(37.7)}" y2="${Y(35.4)}" stroke="${C.g}" stroke-width="1" stroke-dasharray="4 3"/>`;
      g += tickX(37.7, 'Lm') + tickY(35.4, 'Wm') + dot(37.7, 35.4);
      // competitive comparison: MRP=S → 0.846x+3.5=94-0.936x → x≈50.8, y≈46.5
      g += guide(50.8, 46.5) + dot(50.8, 46.5) + tickX(50.8, 'Lc') + tickY(46.5, 'Wc');
      if (type === 'monopsonyMin') {
        g += line(0, 46.5, 100, 46.5, C.alt2, { w: 2 }) + lbl(101, 46.5, 'Wmin', C.alt2, { dy: -4 });
        g += txt(6, 96, 'Wage floor set at Wc: employment rises Lm→Lc', { fs: 10.5, col: C.alt2 });
      } else {
        g += txt(6, 96, 'Monopsony hires where MCL=MRP, pays wage off S: lower W and L than competitive', { fs: 10, col: C.g });
      }
    }
    return frame('Employment (labour)', 'Wage rate', g);
  };

  D.rent = function (o = {}) {
    let g = '';
    g += line(10, 85, 88, 12, C.d) + lbl(89, 12, 'D', C.d, { dy: 4 });
    g += line(10, 12, 88, 85, C.s) + lbl(89, 85, 'S', C.s, { dy: 4 });
    g += guide(49, 48.5) + dot(49, 48.5) + tickX(49, 'L*') + tickY(48.5, 'W*');
    g += poly([[10, 12], [49, 48.5], [49, 12]], C.shade2);
    g += poly([[10, 12], [49, 48.5], [10, 48.5]], C.shade);
    g += txt(38, 26, 'transfer earnings', { fs: 10.5, col: C.d, a: 'middle' });
    g += txt(24, 42, 'economic rent', { fs: 10.5, col: C.s, a: 'middle' });
    return frame('Employment', 'Wage rate', g);
  };

  D.lorenz = function () {
    let g = line(0, 0, 90, 90, C.k, { w: 1.6 }) + txt(66, 74, 'line of equality (45°)', { fs: 10.5, col: C.g });
    g += curve([[0, 0], [30, 10], [55, 24], [75, 44], [90, 90]], C.d, { w: 2.2 }) + lbl(80, 44, 'Lorenz curve', C.d, { dx: 12 });
    g += curve([[0, 0], [35, 6], [62, 16], [82, 36], [90, 90]], C.s, { w: 1.8, dash: '6 4' }) + lbl(84, 24, 'more unequal', C.s, { dx: 8 });
    g += txt(28, 30, 'A', { b: true, fs: 14 }) + txt(60, 14, 'B', { b: true, fs: 14 });
    g += txt(2, 96, 'Gini = A / (A + B); 0 = perfect equality, 1 = perfect inequality', { fs: 10.5, col: C.g });
    return frame('Cumulative % of population', 'Cumulative % of income', g);
  };

  /* ---------- macro ---------- */
  D.keynesianCross = function (o = {}) {
    const kind = o.kind || 'deflationary';
    let g = line(0, 0, 92, 92, C.k, { w: 1.4 }) + txt(80, 90, 'Y = E (45°)', { fs: 10.5, col: C.g });
    if (kind === 'multiplier') {
      g += line(0, 30, 95, 68, C.d) + lbl(96, 68, 'AE₁', C.d, { dy: 4 });         // y=0.4x+30 → eq x=50
      g += line(0, 42, 95, 80, C.d) + lbl(96, 80, 'AE₂', C.d, { dy: 4 });         // y=0.4x+42 → eq x=70
      g += guide(50, 50) + dot(50, 50) + tickX(50, 'Y₁');
      g += guide(70, 70) + dot(70, 70) + tickX(70, 'Y₂');
      g += txt(6, 96, 'ΔY = k × Δ injections: rise in AE raises Y by a multiple', { fs: 10.5, col: C.g });
    } else {
      g += line(0, kind === 'deflationary' ? 26 : 44, 95, kind === 'deflationary' ? 64 : 82, C.d) + lbl(96, kind === 'deflationary' ? 64 : 82, 'AE', C.d, { dy: 4 });
      const ye = kind === 'deflationary' ? 43.3 : 73.3;
      g += guide(ye, ye) + dot(ye, ye) + tickX(ye, 'Ye');
      g += line(60, 0, 60, 92, C.alt2, { w: 1.6, dash: '5 4' }) + txt(60, 94, 'Yf', { a: 'middle', col: C.alt2, b: true, dy: -2 });
      g += txt(6, 96, kind === 'deflationary' ? 'Ye < Yf: deflationary gap — AE too low for full employment' : 'Ye > Yf: inflationary gap — excess AE cannot be met by output', { fs: 10.5, col: C.g });
    }
    return frame('National income (Y)', 'Aggregate expenditure', g);
  };

  D.injWith = function (o = {}) {
    let g = line(5, 15, 92, 62, C.alt) + lbl(93, 62, 'W = S+T+M', C.alt, { dy: 4 });  // y≈0.54x+12
    g += line(0, 42, 95, 42, C.d) + lbl(96, 42, 'J₁ = I+G+X', C.d, { dy: 4 });
    g += guide(55.5, 42) + dot(55.5, 42) + tickX(55.5, 'Y₁');
    if (o.shift !== 'none') {
      const down = o.shift === 'down';
      const jy = down ? 28 : 56;
      g += line(0, jy, 95, jy, C.d, { dash: '6 4' }) + lbl(96, jy, 'J₂', C.d, { dy: 4 });
      const y2 = (jy - 12) / 0.54;
      g += guide(y2, jy) + dot(y2, jy) + tickX(y2, 'Y₂');
    }
    g += txt(6, 96, 'Equilibrium where planned injections = planned withdrawals', { fs: 10.5, col: C.g });
    return frame('National income (Y)', 'Injections / withdrawals', g);
  };

  D.adas = function (o = {}) {
    const model = o.model || 'keynesian';
    let g = '';
    if (model === 'classical') {
      g += line(60, 0, 60, 95, C.alt) + txt(60, 97, 'LRAS', { a: 'middle', col: C.alt, b: true, dy: -2, fs: 12.5 });
      g += line(10, 85, 85, 10, C.d) + lbl(86, 10, 'AD', C.d, { dy: 4 });
      if (o.shift === 'ad') {
        g += line(24, 92, 96, 20, C.d, { dash: '6 4' }) + lbl(97, 20, 'AD₁', C.d, { dy: 4 });
        g += guide(60, 35) + guide(60, 49) + tickY(35, 'P') + tickY(49, 'P₁') + tickX(60, 'Yf');
        g += txt(8, 96, 'With output at Yf, higher AD only raises the price level', { fs: 10.5, col: C.g });
      } else {
        g += guide(60, 35) + dot(60, 35) + tickX(60, 'Yf') + tickY(35, 'P');
      }
    } else {
      // Keynesian AS: flat then rising then vertical at Yf=78
      g += curve([[6, 22], [30, 22.5], [52, 26], [66, 36], [74, 54], [78, 80], [78.5, 95]], C.alt) + lbl(80, 92, 'AS', C.alt, { dx: 6 });
      if (o.shift === 'as-left') { // cost-push
        g += curve([[14, 34], [36, 35], [56, 40], [68, 52], [75, 68], [79, 88]], C.alt, { dash: '6 4' }) + lbl(81, 80, 'AS₁', C.alt, { dx: 8 });
        g += line(14, 80, 80, 14, C.d) + lbl(81, 14, 'AD', C.d, { dy: 4 });
        g += guide(62, 32) + dot(62, 32) + tickX(62, 'Y₁') + tickY(32, 'P₁');
        g += guide(55, 40.5) + dot(55, 40.5) + tickX(55, 'Y₂') + tickY(40.5, 'P₂');
        g += txt(8, 96, 'Cost-push: AS shifts left → price level up, real output down', { fs: 10.5, col: C.g });
      } else if (o.shift === 'ad') {
        g += line(6, 60, 60, 6, C.d) + lbl(56, 4, 'AD₁', C.d, { dx: 8 });
        g += line(22, 76, 76, 22, C.d) + lbl(72, 20, 'AD₂', C.d, { dx: 8 });
        g += line(40, 94, 94, 40, C.d) + lbl(90, 38, 'AD₃', C.d, { dx: 8 });
        g += txt(8, 96, 'AD rises: mostly output at spare capacity; mostly prices near Yf', { fs: 10.5, col: C.g });
      } else {
        g += line(14, 80, 80, 14, C.d) + lbl(81, 14, 'AD', C.d, { dy: 4 });
        g += guide(62, 32) + dot(62, 32) + tickX(62, 'Ye') + tickY(32, 'P');
        g += line(78, 0, 78, 20, C.g, { dash: '4 3' }) + tickX(78, 'Yf');
      }
    }
    return frame('Real output (GDP)', 'Price level', g);
  };

  D.businessCycle = function () {
    let g = line(5, 20, 95, 62, C.g, { w: 1.6, dash: '6 4' }) + txt(80, 68, 'trend growth', { fs: 10.5, col: C.g });
    g += curve([[5, 20], [17, 40], [28, 52], [38, 40], [48, 26], [58, 40], [70, 62], [82, 74], [95, 62]], C.d, { w: 2.3 });
    g += txt(28, 58, 'peak/boom', { a: 'middle', fs: 10.5, col: C.s });
    g += txt(48, 18, 'trough/slump', { a: 'middle', fs: 10.5, col: C.s });
    g += txt(38, 46, 'recession', { a: 'middle', fs: 10.5, col: C.k, dx: 18 });
    g += txt(66, 46, 'recovery', { a: 'middle', fs: 10.5, col: C.k });
    g += txt(16, 30, 'positive output gap above trend, negative below', { fs: 10, col: C.g });
    return frame('Time', 'Real GDP', g);
  };

  D.phillips = function (o = {}) {
    let g = curve([[8, 76], [20, 46], [34, 28], [54, 16], [80, 10]], C.d, { w: 2.2 }) + lbl(81, 10, 'SRPC₁', C.d, { dy: 4 });
    if (o.expectations) {
      g += curve([[16, 90], [30, 60], [44, 42], [64, 30], [88, 24]], C.d, { w: 1.8, dash: '6 4' }) + lbl(89, 24, 'SRPC₂', C.d, { dy: 4 });
      g += line(46, 0, 46, 95, C.alt, { w: 2 }) + txt(46, 97, 'LRPC (natural rate)', { a: 'middle', col: C.alt, b: true, dy: -2, fs: 11.5 });
      g += dot(46, 22) + txt(46, 22, 'A', { dx: 6, dy: -4, b: true });
      g += dot(32, 31) + txt(32, 31, 'B', { dx: -14, dy: 0, b: true });
      g += dot(46, 40) + txt(46, 40, 'C', { dx: 6, dy: -4, b: true });
      g += txt(4, 96, 'A→B: inflation surprise cuts U below natural rate; expectations adjust → C', { fs: 10, col: C.g });
    } else {
      g += txt(20, 92, 'trade-off: lower unemployment ↔ higher inflation', { fs: 10.5, col: C.g });
    }
    return frame('Unemployment rate', 'Inflation rate', g);
  };

  D.laffer = function () {
    let g = curve([[2, 2], [22, 46], [50, 66], [78, 46], [98, 2]], C.d, { w: 2.3 });
    g += guide(50, 66) + tickX(50, 't*');
    g += txt(24, 80, 'revenue rises with tax rate', { fs: 10.5, col: C.g });
    g += txt(76, 80, 'disincentives shrink the base', { fs: 10.5, col: C.g, a: 'middle' });
    return frame('Tax rate (%)', 'Tax revenue', g);
  };

  D.moneyMarket = function (o = {}) { // liquidity preference
    let g = curve([[16, 88], [26, 56], [42, 34], [64, 22], [88, 16]], C.d, { w: 2.2 }) + lbl(89, 16, 'L (liquidity preference)', C.d, { dy: 4, fs: 11 });
    g += line(44, 0, 44, 92, C.s, { w: 2.2 }) + txt(44, 96, 'MS₁', { a: 'middle', col: C.s, b: true, dy: -2 });
    g += dot(44, 32) + guide(44, 32) + tickY(32, 'r₁');
    if (o.shift) {
      g += line(64, 0, 64, 92, C.s, { w: 2, dash: '6 4' }) + txt(64, 96, 'MS₂', { a: 'middle', col: C.s, b: true, dy: -2 });
      g += dot(64, 22) + guide(64, 22) + tickY(22, 'r₂');
    }
    g += txt(6, 96, 'Money supply fixed by central bank; r set where MS = L', { fs: 10.5, col: C.g });
    return frame('Quantity of money', 'Rate of interest', g);
  };

  D.loanableFunds = function () {
    let g = line(10, 85, 88, 12, C.d) + lbl(89, 12, 'D (investment)', C.d, { dy: 4, fs: 11.5 });
    g += line(10, 12, 88, 85, C.s) + lbl(89, 85, 'S (saving)', C.s, { dy: 4, fs: 11.5 });
    g += guide(49, 48.5) + dot(49, 48.5) + tickX(49, 'F*') + tickY(48.5, 'r*');
    g += txt(6, 96, 'Real interest rate equates planned saving with planned investment', { fs: 10.5, col: C.g });
    return frame('Loanable funds', 'Rate of interest', g);
  };

  D.ppc = function (o = {}) {
    let g = curve([[2, 72], [22, 68], [42, 58], [58, 42], [68, 22], [72, 2]], C.d, { w: 2.2 }) + lbl(60, 50, 'PPC₁', C.d, { dx: -46, dy: -20 });
    if (o.shift === 'out') {
      g += curve([[2, 90], [28, 85], [52, 72], [72, 52], [86, 28], [90, 2]], C.d, { w: 2, dash: '6 4' }) + lbl(80, 44, 'PPC₂', C.d, { dx: 6 });
      g += txt(8, 96, 'Outward shift = potential growth (more/better resources, technology)', { fs: 10.5, col: C.g });
    }
    if (o.inside) {
      g += dot(30, 34) + txt(30, 34, 'A (unemployed resources)', { dx: 8, dy: 4, fs: 10.5 });
      g += dot(48, 50) + txt(48, 50, 'B', { dx: 6, dy: -4, b: true });
    }
    return frame('Consumer goods', 'Capital goods', g);
  };

  D.jcurve = function () {
    let g = line(0, 55, 100, 55, C.g, { w: 1.4 }) + txt(96, 58.5, '0', { fs: 12, a: 'end' });
    g += curve([[4, 50], [16, 32], [30, 22], [46, 30], [62, 52], [78, 72], [94, 84]], C.d, { w: 2.3 });
    g += txt(18, 12, 'short run: PED(X)+PED(M) < 1 → deficit worsens', { fs: 10.5, col: C.s });
    g += txt(46, 90, 'long run: elasticities rise, Marshall–Lerner holds → improves', { fs: 10.5, col: C.alt });
    g += txt(4, 60, 'depreciation at t₀', { fs: 10, col: C.g });
    return frame('Time', 'Current account balance', g);
  };

  D.tariff = function () {
    let g = '';
    g += line(8, 88, 80, 6, C.d) + lbl(81, 6, 'D(dom)', C.d, { dy: 4 });   // y≈98-1.14x → use pts
    g += line(8, 6, 80, 88, C.s) + lbl(81, 88, 'S(dom)', C.s, { dy: 4 });
    g += line(0, 30, 100, 30, C.alt, { w: 2 }) + lbl(101, 30, 'Pw', C.alt, { dy: 4 });
    g += line(0, 44, 100, 44, C.alt2, { w: 2 }) + lbl(101, 44, 'Pw+t', C.alt2, { dy: 4 });
    // S(dom): y = 6 + (82/72)(x-8) → x at y=30: x≈29; at 44: x≈41.4. D: y=88-(82/72)(x-8) → at 30: x≈59; at 44: x≈46.6
    g += guide(29, 30) + guide(59, 30) + guide(41.4, 44) + guide(46.6, 44);
    g += tickX(29, 'Q₁') + tickX(41.4, 'Q₂') + tickX(46.6, 'Q₃') + tickX(59, 'Q₄');
    g += poly([[29, 30], [41.4, 44], [41.4, 30]], C.shade) + poly([[46.6, 44], [59, 30], [46.6, 30]], C.shade);
    g += poly([[41.4, 30], [41.4, 44], [46.6, 44], [46.6, 30]], 'rgba(138,109,26,0.2)');
    g += txt(4, 96, 'Shaded triangles = DWL (production + consumption); rectangle = tariff revenue', { fs: 10, col: C.g });
    return frame('Quantity', 'Price', g);
  };

  D.exchangeRate = function (o = {}) {
    const opts = { xlab: 'Quantity of currency', ylab: 'Exchange rate', dLabel: 'D(currency)', sLabel: 'S(currency)' };
    return D.sd(Object.assign(opts, o));
  };

  D.kuznets = function () {
    let g = curve([[4, 20], [24, 52], [48, 66], [72, 50], [94, 24]], C.d, { w: 2.3 });
    g += txt(18, 78, 'inequality rises in early industrialisation', { fs: 10.5, col: C.g });
    g += txt(60, 78, 'then falls as development matures', { fs: 10.5, col: C.g });
    return frame('Income per capita (development)', 'Inequality', g);
  };

  D.adasGrowth = function () { // LRAS shift right (potential growth)
    let g = line(52, 0, 52, 95, C.alt) + txt(52, 97, 'LRAS₁', { a: 'middle', col: C.alt, b: true, dy: -2, fs: 12 });
    g += line(74, 0, 74, 95, C.alt, { dash: '6 4' }) + txt(74, 97, 'LRAS₂', { a: 'middle', col: C.alt, b: true, dy: -2, fs: 12 });
    g += line(10, 85, 85, 10, C.d) + lbl(86, 10, 'AD', C.d, { dy: 4 });
    g += guide(52, 43) + guide(74, 21) + tickX(52, 'Yf₁') + tickX(74, 'Yf₂');
    g += txt(8, 96, 'Potential growth: productive capacity rises; price level can fall', { fs: 10.5, col: C.g });
    return frame('Real output (GDP)', 'Price level', g);
  };

  const registry = {
    sd: D.sd, tax: D.tax, subsidy: D.subsidy, externality: D.externality, mu: D.mu,
    indifference: D.indifference, productCurves: D.productCurves, src: D.src, lrac: D.lrac,
    pc: D.pc, monopoly: D.monopoly, monopComp: D.monopComp, kinked: D.kinked,
    naturalMonopoly: D.naturalMonopoly, priceDisc: D.priceDisc, revenue: D.revenue,
    labour: D.labour, rent: D.rent, lorenz: D.lorenz, keynesianCross: D.keynesianCross,
    injWith: D.injWith, adas: D.adas, adasGrowth: D.adasGrowth, businessCycle: D.businessCycle,
    phillips: D.phillips, laffer: D.laffer, moneyMarket: D.moneyMarket, loanableFunds: D.loanableFunds,
    ppc: D.ppc, jcurve: D.jcurve, tariff: D.tariff, exchangeRate: D.exchangeRate, kuznets: D.kuznets
  };

  window.EconDiagrams = {
    keys: Object.keys(registry),
    render(key, opts) {
      const fn = registry[key];
      if (!fn) return `<div style="color:#b03a2e">[missing diagram: ${esc(key)}]</div>`;
      return fn(opts || {});
    }
  };
})();
