// Pictures for the manual, drawn in SVG: <svg data-ex="corner"></svg>.
// Football pitches are in real metres (105 × 68): "full" lies with the blue team attacking right,
// "half" stands upright with the attacked goal at the top. Blue = our team, red = opponents.
const EX = (() => {
  const B = "#378ADD",
    R = "#E24B4A",
    O = "#EF9F27",
    V = "#639922",
    P = "#7F77DD",
    Y = "#fff",
    GRASS = "#2c5a2e",
    LN = 'fill="none" stroke="rgba(255,255,255,.8)" stroke-width="1.2"';
  const f1 = (v) => Math.round(v * 10) / 10;
  let uid = 0;

  // ---- pitch views: m(a, c) maps metres (a along the pitch from the left/attacked goal line, c across) to px
  const VIEWS = {
    full: { k: 3.1, ox: 10, oy: 10, w: 105, vb: [345, 231], m: (k, ox, oy) => (a, c) => [ox + a * k, oy + c * k] },
    half: { k: 4.7, ox: 10, oy: 10, w: 52.5, vb: [340, 268], m: (k, ox, oy) => (a, c) => [ox + c * k, oy + a * k] },
    third: { k: 4.7, ox: 10, oy: 10, w: 52.5, vb: [340, 180], m: (k, ox, oy) => (a, c) => [ox + c * k, oy + a * k] },
  };
  function pitch(v) {
    const m = v.mm,
      pl = (pts, st = LN) => `<polyline points="${pts.map((p) => m(...p).map(f1).join(",")).join(" ")}" ${st}/>`,
      box = (a1, c1, a2, c2, st) => pl([[a1, c1], [a2, c1], [a2, c2], [a1, c2], [a1, c1]], st),
      arc = (a, c, r, d0, d1) => pl(Array.from({ length: 25 }, (_, i) => { const t = ((d0 + ((d1 - d0) * i) / 24) * Math.PI) / 180; return [a + r * Math.cos(t), c + r * Math.sin(t)]; })),
      spot = (a, c) => { const [x, y] = m(a, c); return `<circle cx="${f1(x)}" cy="${f1(y)}" r="1.3" fill="rgba(255,255,255,.8)"/>`; };
    // one end, a measured from its goal line; s = +1 left/top end, -1 the other end (a' = 105 - a)
    const end = (s) => {
      const A = (a) => (s > 0 ? a : 105 - a);
      return (
        box(A(0), 13.84, A(16.5), 54.16) + box(A(0), 24.84, A(5.5), 43.16) + spot(A(11), 34) +
        arc(A(11), 34, 9.15, s > 0 ? -53 : 127, s > 0 ? 53 : 233) +
        box(A(0), 30.34, A(-2), 37.66, `fill="${GRASS}" stroke="rgba(255,255,255,.8)" stroke-width="1.2"`) +
        arc(A(0), 0, 1, s > 0 ? 0 : 90, s > 0 ? 90 : 180) + arc(A(0), 68, 1, s > 0 ? -90 : 180, s > 0 ? 0 : 270)
      );
    };
    const L = v.w;
    return (
      `<rect x="0" y="0" width="${v.vb[0]}" height="${v.vb[1]}" rx="10" fill="${GRASS}"/>` +
      box(0, 0, L, 68) + end(1) +
      (L === 105 ? end(-1) + pl([[52.5, 0], [52.5, 68]]) + arc(52.5, 34, 9.15, 0, 360) + spot(52.5, 34) : arc(52.5, 34, 9.15, 90, 270) + spot(52.5, 34))
    );
  }
  const dot = (v, a, c, col, t = "", r = 7.5) => {
    const [x, y] = v.mm(a, c);
    return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${col}" stroke="rgba(0,0,0,.3)"/>` + (t ? `<text x="${f1(x)}" y="${f1(y + 3.3)}" font-size="${r > 6 ? 9 : 7}" text-anchor="middle" fill="#fff" font-family="system-ui" font-weight="700">${t}</text>` : "");
  };
  const ball = (v, a, c) => { const [x, y] = v.mm(a, c); return `<circle cx="${f1(x)}" cy="${f1(y)}" r="3.6" fill="#fff" stroke="#111" stroke-width="1"/>`; };
  // arrow from (a1,c1) to (a2,c2): bend in metres sideways, dashed or solid, optional label
  function arrow(v, a1, c1, a2, c2, { bend = 0, dash = false, col = Y, head = true, label = "" } = {}) {
    let [x1, y1] = v.mm(a1, c1);
    const [x2, y2] = v.mm(a2, c2),
      len = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / len, ny = (x2 - x1) / len,
      cx = (x1 + x2) / 2 + nx * bend * v.k, cy = (y1 + y2) / 2 + ny * bend * v.k,
      tl = Math.hypot(x2 - cx, y2 - cy) || 1, ux = (x2 - cx) / tl, uy = (y2 - cy) / tl,
      bx = head ? x2 - ux * 7 : x2, by = head ? y2 - uy * 7 : y2,
      sl = Math.hypot(cx - x1, cy - y1) || 1;
    x1 += ((cx - x1) / sl) * 9;
    y1 += ((cy - y1) / sl) * 9;
    let s = `<path d="M${f1(x1)} ${f1(y1)}Q${f1(cx)} ${f1(cy)} ${f1(bx)} ${f1(by)}" fill="none" stroke="${col}" stroke-width="1.8" stroke-linecap="round"${dash ? ' stroke-dasharray="5 4"' : ""}/>`;
    if (head) s += `<polygon points="${f1(x2)},${f1(y2)} ${f1(bx - uy * 3.6)},${f1(by + ux * 3.6)} ${f1(bx + uy * 3.6)},${f1(by - ux * 3.6)}" fill="${col}"/>`;
    if (label) {
      const mx = (x1 + 2 * cx + x2) / 4, my = (y1 + 2 * cy + y2) / 4, sd = bend ? Math.sign(bend) : ny > 0 ? -1 : 1;
      s += `<text x="${f1(mx + nx * sd * 9)}" y="${f1(my + ny * sd * 9 + 3)}" font-size="9" font-weight="600" text-anchor="middle" fill="#fff" stroke="${GRASS}" stroke-width="3" paint-order="stroke" font-family="system-ui">${label}</text>`;
    }
    return s;
  }
  const team = (v, list, col, r) => list.map(([a, c, t]) => dot(v, a, c, col, t, r)).join("");

  // ---- football examples
  const F = {
    // corner from the right: near-post, middle and far-post runs; zonal defenders on the six-yard line
    corner: (v) =>
      team(v, [[1, 34], [5.5, 29], [5.5, 33.5], [5.5, 38], [10.5, 45], [10.5, 37], [11, 29.5]], R) +
      team(v, [[0.8, 67.3, ""], [15.5, 46.5, "9"], [15, 38, "5"], [15.5, 30, "4"], [22, 35, "8"], [25, 52, "7"]], B) +
      ball(v, 1.6, 65.8) +
      arrow(v, 15.5, 46.5, 3.5, 42, { dash: true, col: O, bend: 1 }) + arrow(v, 15, 38, 8.5, 35.7, { dash: true, col: O }) + arrow(v, 15.5, 30, 5, 24.5, { dash: true, col: O, bend: -1 }) +
      arrow(v, 0.8, 67.3, 7.5, 35.5, { bend: -5 }),
    // direct free kick: four-man wall 9.15 m from the ball, keeper on the open side, curled shot
    punizione: (v) => {
      const bA = 22, bC = 41, dA = -bA, dC = 34 - bC, n = Math.hypot(dA, dC), ua = dA / n, uc = dC / n, wa = bA + ua * 9.15, wc = bC + uc * 9.15;
      const wall = [-1.5, -0.5, 0.5, 1.5].map((i) => [wa - uc * i * 2.3, wc + ua * i * 2.3]);
      return (
        team(v, wall, R, 5.6) + team(v, [[1.2, 32.4], [10, 27], [8, 22]], R) +
        team(v, [[24.5, 43, "10"], [23.5, 36.5, "7"], [13, 24, "9"], [11.5, 18.5, "11"]], B) +
        ball(v, bA, bC) +
        arrow(v, bA, bC, 0.4, 37, { bend: 4, col: O }) + arrow(v, 23.5, 36.5, 20, 30, { dash: true }) + arrow(v, 13, 24, 5, 26, { dash: true })
      );
    },
    // throw-in: thrower on the touchline, a short option checking back and a run in behind
    rimessa: (v) =>
      team(v, [[30, 68.6, "2"], [27, 62, "7"], [34, 60, "8"], [21, 57, "11"]], B) + team(v, [[26, 58.5], [31, 56], [19, 60], [38, 63]], R) +
      ball(v, 30, 67.4) + arrow(v, 27, 62, 31, 64.5, { dash: true, bend: -1 }) + arrow(v, 21, 57, 10, 60, { dash: true, col: O, bend: -2 }) + arrow(v, 30, 68.6, 13, 61, { bend: 2 }),
    // 3 v 2 counter-attack: the carrier drives at the centre, wide runners stretch the two defenders
    contropiede: (v) =>
      team(v, [[1, 34], [24, 29], [25, 41]], R) + team(v, [[40, 34, "10"], [37, 13, "7"], [37, 55, "11"]], B) + ball(v, 38.3, 35) +
      arrow(v, 40, 34, 27, 34, { col: O }) + arrow(v, 37, 13, 16, 22, { dash: true, bend: -2 }) + arrow(v, 37, 55, 16, 46, { dash: true, bend: 2 }),
    // build-up from the back: keeper, split centre-backs, pivot dropping, full-backs high
    uscita: (v) =>
      team(v, [[2, 34, "1"], [8, 18, "4"], [8, 50, "5"], [24, 6, "3"], [24, 62, "2"], [16, 34, "6"], [33, 23, "8"], [33, 45, "10"], [48, 8, "11"], [48, 60, "7"], [52, 34, "9"]], B) +
      team(v, [[22, 27], [22, 41], [34, 34], [33, 12], [33, 56]], R) +
      ball(v, 3.6, 35.5) + arrow(v, 2, 34, 8, 47, { bend: -1 }) + arrow(v, 8, 50, 22, 61, { bend: -1.5 }) + arrow(v, 16, 34, 13, 40, { dash: true, col: O }),
    // high press: blue defends the right goal and attacks left (so its left side is at the bottom);
    // the front two jump the centre-backs, the block steps up behind them
    pressing: (v) =>
      team(v, [[2, 34], [8, 20], [8, 48], [16, 6], [16, 62], [17, 34]], R) +
      team(v, [[16, 26, "9"], [16, 42, "10"], [27, 10, "7"], [26, 27, "8"], [26, 41, "6"], [27, 58, "11"], [41, 13, "2"], [40, 28, "4"], [40, 40, "5"], [41, 55, "3"], [101, 34, "1"]], B) +
      ball(v, 9.5, 21) + arrow(v, 16, 26, 10, 22, { dash: true, col: O, bend: 1 }) + arrow(v, 16, 42, 10, 45, { dash: true, col: O, bend: -1 }) + arrow(v, 27, 10, 19, 8, { dash: true }) + arrow(v, 27, 58, 19, 60, { dash: true }),
    // a plain 4-4-2 on the full pitch, the starting point of most examples
    formazione: (v) =>
      team(v, [[3, 34, "1"], [17, 8, "3"], [16, 26, "4"], [16, 42, "5"], [17, 60, "2"], [32, 10, "11"], [31, 27, "8"], [31, 41, "6"], [32, 58, "7"], [46, 28, "9"], [46, 40, "10"]], B) + ball(v, 50.5, 36),
  };
  const footballHalf = { corner: "third", punizione: "third", rimessa: "half", contropiede: "half" };

  // ---- other examples (box 300 × 200)
  const dotS = (x, y, c, t = "", r = 8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="rgba(0,0,0,.25)"/>` + (t ? `<text x="${x}" y="${y + 3.3}" font-size="9" text-anchor="middle" fill="#fff" font-family="system-ui" font-weight="700">${t}</text>` : "");
  const ring = (cx, cy, r, a0, a1, n, f) => Array.from({ length: n }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / Math.max(1, n - 1)) * Math.PI) / 180; return f(cx + r * Math.cos(a), cy - r * Math.sin(a), i); }).join("");
  const txt = (x, y, t, s = 10) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" fill="currentColor" font-family="system-ui">${t}</text>`;
  const O2 = {
    orch: () => `<rect x="128" y="172" width="44" height="18" rx="4" fill="none" stroke="currentColor" opacity=".5"/>` + ring(150, 172, 50, 160, 20, 6, (x, y) => dotS(x, y, B)) + ring(150, 172, 86, 165, 15, 8, (x, y, i) => dotS(x, y, i < 2 || i > 5 ? B : V)) + ring(150, 172, 122, 166, 14, 9, (x, y, i) => dotS(x, y, i < 2 ? O : i > 6 ? P : R)),
    // round tables (circle boxes) with guests around, one colour per family; a polygon for the cake
    tavoli: () =>
      [[62, 62, B, "1"], [150, 62, R, "2"], [238, 62, V, "3"], [106, 148, O, "4"], [194, 148, P, "Sposi"]]
        .map(([x, y, c, t]) => `<circle cx="${x}" cy="${y}" r="21" fill="none" stroke="currentColor" opacity=".55"/>` + txt(x, y + 3.5, t, t.length > 2 ? 8 : 10) + ring(x, y, 32, 90, 450, 9, (a, b, i) => (i < 8 ? dotS(a, b, c, "", 5.5) : "")))
        .join(""),
    // classroom: rectangular desks in rows, the teacher's desk, a labelled arrow to the door
    aula: () =>
      `<rect x="115" y="12" width="70" height="22" rx="4" fill="none" stroke="currentColor" opacity=".6"/>` + txt(150, 27, "Cattedra", 9) +
      [0, 1, 2].map((r) => [0, 1, 2].map((c) => { const x = 45 + c * 85, y = 62 + r * 46; return `<rect x="${x}" y="${y}" width="50" height="16" rx="3" fill="none" stroke="currentColor" opacity=".45"/>` + dotS(x + 13, y + 28, [B, V, O][r], "", 6) + dotS(x + 37, y + 28, [B, V, O][r], "", 6); }).join("")).join("") +
      `<path d="M270 190 Q285 160 288 120" fill="none" stroke="${O}" stroke-width="2" stroke-dasharray="5 4"/><polygon points="288,112 284,122 292,122" fill="${O}"/>` + txt(262, 150, "Uscita", 9),
    gruppi: () => [[B, "Archi"], [V, "Legni"], [R, "Ottoni"], [O, "Percussioni"]].map(([c, n], i) => dotS(36, 40 + i * 36, c) + `<text x="52" y="${44 + i * 36}" font-size="12" fill="currentColor" font-family="system-ui">${n}</text>`).join("") + ring(205, 172, 70, 160, 20, 7, (x, y, i) => dotS(x, y, [B, B, V, V, R, R, O][i])),
    // box shapes side by side
    forme: () => {
      const st = `fill="rgba(127,127,127,.25)" stroke="currentColor" stroke-opacity=".6"`;
      const poly = (cx, cy, r, n) => Array.from({ length: n }, (_, i) => { const t = -Math.PI / 2 + (i * 2 * Math.PI) / n; return f1(cx + r * Math.cos(t)) + "," + f1(cy + r * Math.sin(t)); }).join(" ");
      return `<rect x="15" y="40" width="80" height="50" rx="4" ${st}/><rect x="110" y="35" width="60" height="60" rx="4" ${st}/><circle cx="215" cy="65" r="30" ${st}/><polygon points="${poly(55, 150, 34, 3)}" ${st}/><polygon points="${poly(140, 145, 32, 6)}" ${st}/><polygon points="${poly(225, 145, 32, 8)}" ${st}/>` +
        txt(55, 110, "Rettangolo", 9) + txt(140, 110, "Quadrato", 9) + txt(215, 110, "Cerchio", 9) + txt(55, 195, "Triangolo", 9) + txt(140, 195, "Poligono · 6", 9) + txt(225, 195, "Poligono · 8", 9);
    },
    // arrows: straight, bent with a label, a plain line
    frecce: () =>
      dotS(40, 50, B, "1") + dotS(250, 50, B, "2") + `<path d="M50 50 H232" stroke="currentColor" stroke-width="2"/><polygon points="240,50 230,45 230,55" fill="currentColor"/>` + txt(145, 42, "Etichetta", 9) +
      `<path d="M45 120 Q145 70 238 120" fill="none" stroke="${O}" stroke-width="2" stroke-dasharray="6 4"/><polygon points="245,124 234,123 239,114" fill="${O}"/>` + txt(145, 88, "Curva", 9) +
      `<path d="M45 175 Q145 150 250 180" fill="none" stroke="currentColor" stroke-width="2"/>` + txt(145, 152, "Solo linea", 9),
    // hooked ball
    palla: () => {
      const v = view("full");
      // before (faded) and after: the hooked ball keeps its place next to the dot
      return pitch(v) + `<g opacity=".35">${dot(v, 40, 34, B, "9") + ball(v, 42.6, 34.6)}</g>` + dot(v, 62, 20, B, "9") + ball(v, 64.6, 20.6) + arrow(v, 42, 32, 59.5, 21.5, { dash: true, bend: 2 });
    },
    // freehand drawing on the pitch with the pen
    penna: () => {
      const v = view("full");
      return pitch(v) + team(v, [[20, 12], [20, 56], [30, 34], [42, 18], [42, 50]], R) +
        `<path d="M150 170 C190 180 220 150 228 120 S250 70 280 80" fill="none" stroke="${O}" stroke-width="4" stroke-linecap="round"/><path d="M272 70 L288 82 L270 88z" fill="${O}"/>` +
        `<path d="M110 70 C150 50 170 80 200 60" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
    },
  };
  function view(name) {
    const v = { ...VIEWS[name] };
    v.mm = v.m(v.k, v.ox, v.oy);
    return v;
  }
  function draw(svg) {
    const k = svg.dataset.ex;
    if (F[k]) {
      const v = view(footballHalf[k] || "full");
      svg.setAttribute("viewBox", `0 0 ${v.vb[0]} ${v.vb[1]}`);
      svg.innerHTML = pitch(v) + F[k](v);
    } else if (O2[k]) {
      svg.setAttribute("viewBox", k === "palla" || k === "penna" ? `0 0 ${VIEWS.full.vb[0]} ${VIEWS.full.vb[1]}` : "0 0 300 200");
      svg.innerHTML = O2[k]();
    }
    svg.setAttribute("role", "img");
  }
  return { draw, all: () => document.querySelectorAll("svg[data-ex]").forEach(draw), kinds: [...Object.keys(F), ...Object.keys(O2)] };
})();
