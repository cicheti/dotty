const DEF_SECS = () => [
  { key: "legni", name: "Legni", desc: "flauti, clarinetti, sax", color: "#639922", legend: true },
  { key: "ottoni", name: "Ottoni", desc: "trombe, corno, euphonium", color: "#E24B4A", legend: true },
  { key: "archi", name: "Archi", desc: "violini, violoncelli", color: "#378ADD", legend: true },
  { key: "ritmica", name: "Ritmica", desc: "chitarre, basso, tastiera", color: "#EF9F27", legend: true },
  { key: "percussioni", name: "Percussioni", desc: "batteria, timpani", color: "#7F77DD", legend: true },
  { key: "neutro", name: "Neutro", desc: "", color: "#888780", legend: false },
];
const PRESET = ["#D4537E", "#1D9E75", "#D85A30", "#5DCAA5", "#C9A227", "#9B6BD6", "#4FA3C7", "#B4B2A9"];
const S = (sec, t, x, y, ch, r) => ({ type: "seat", sec, text: t, x, y, chain: ch || "", r: r || 10.5 });
const L = (sec, t, x, y, a) => ({ type: "label", sec, text: t, x, y, anchor: a || "middle" });
const B = (sec, t, x, y, w, h, style) => ({ type: "box", sec, text: t, x, y, w, h, style: style || "pieno" });
const STYLES = [
  ["pieno", "Pieno"],
  ["diagonali", "Diagonali (palco)"],
  ["puntini", "Puntinato"],
  ["orizzontali", "Linee orizzontali"],
  ["verticali", "Linee verticali"],
  ["quadretti", "Quadrettato"],
];
const fixBox = (o) => {
  if (o.type === "box") {
    if (!o.style) o.style = o.hatch ? "diagonali" : "pieno";
    delete o.hatch;
  }
  return o;
};
function original() {
  const a = [
    B("neutro", "Palco", 55, 76, 412, 68, "diagonali"),
    B("neutro", "Direttore", 240, 390, 96, 51),
    B("ritmica", "", 36, 172, 25, 111),
    S("ottoni", "1", 92.5, 168.2, "trombe"),
    S("ottoni", "2", 135, 163, "trombe"),
    S("ottoni", "1", 192.5, 161.4, "corno"),
    S("legni", "1", 255, 161.4, "clar"),
    S("legni", "2", 285, 157.8, "clar"),
  ];
  [
    [5, 325, 159.4],
    [4, 350, 160.4],
    [3, 377.5, 159.4],
    [2, 402.5, 160.4],
    [1, 427.5, 161.4],
  ].forEach(([n, x, y]) => a.push(S("legni", "" + n, x, y, "sax")));
  [
    [27.5, 433.4],
    [27.5, 384],
    [42.5, 332],
    [77.5, 291.4],
    [115, 269.6],
    [152.5, 254],
    [190, 242.6],
    [232.5, 235.8],
    [272.5, 234.2],
    [315, 234.2],
  ].forEach(([x, y], i) => a.push(S("legni", "" + (i + 1), x, y, "flauti")));
  [
    [1, 202.5, 425.6, "v1"],
    [2, 210, 376.2, "v1"],
    [3, 260, 334.6, "v1"],
    [4, 305, 334.6, "v1"],
    [5, 135, 417.8, "v2"],
    [6, 135, 358, "v2"],
    [7, 220, 287.8, "v2"],
    [8, 295, 280, "v2"],
    [9, 80, 420.4, "v3"],
    [10, 72.5, 358, "v3"],
    [11, 132.5, 308.6, "v3"],
  ].forEach(([n, x, y, c]) => a.push(S("archi", "" + n, x, y, c)));
  [
    [1, 375, 410, "vc1"],
    [2, 375, 360.6, "vc1"],
    [3, 435, 410, "vc2"],
    [4, 435, 360.6, "vc2"],
  ].forEach(([n, x, y, c]) => a.push(S("archi", "" + n, x, y, c)));
  a.push(
    S("legni", "1", 377.5, 285.2, "cb"),
    S("ottoni", "1", 415, 254, "eu"),
    S("ritmica", "1", 457.5, 207.2, "be"),
  );
  [
    [5, 480, 248.8],
    [4, 497.5, 287.8],
    [3, 515, 326.8],
    [2, 525, 368.4],
    [1, 527.5, 410],
  ].forEach(([n, x, y]) => a.push(S("ritmica", "" + n, x, y, "chit")));
  [
    [517.5, 163],
    [542.5, 225.4],
    [575, 254],
    [572.5, 319],
    [565, 368.4],
    [572.5, 410],
  ].forEach(([x, y]) => a.push(S("percussioni", "", x, y, "perc", 9)));
  a.push(
    L("ritmica", "Tastiera", 61, 161.8, "end"),
    L("ottoni", "Trombe", 114, 191),
    L("ottoni", "Corno", 192.5, 191),
    L("legni", "Clarinetti", 270, 191),
    L("legni", "Sax", 377.5, 191),
    L("ritmica", "Basso elettrico", 444, 207.2, "end"),
    L("legni", "Flauti", 331, 234.2, "start"),
    L("ottoni", "Euphonium", 400, 254, "end"),
    L("legni", "Clarinetto basso", 377.5, 308),
    L("archi", "Violini", 135, 449),
    L("archi", "Violoncelli", 405, 437),
    L("ritmica", "Chitarre", 527.5, 437),
    L("percussioni", "Batteria", 531.5, 163, "start"),
    L("percussioni", "Piatto", 556.5, 225.4, "start"),
    L("percussioni", "Rullante", 589, 254, "start"),
    L("percussioni", "Cassa", 586.5, 319, "start"),
    L("percussioni", "Timpani", 586, 389, "start"),
    L("neutro", "Pubblico", 288, 459),
  );
  return a;
}
function arc(out, sec, cx, cy, r, a0, a1, n, chain, start) {
  for (let i = 0; i < n; i++) {
    const a = ((a0 + (n > 1 ? ((a1 - a0) * i) / (n - 1) : 0)) * Math.PI) / 180;
    out.push(
      S(
        sec,
        String(start + i),
        Math.round((cx + r * Math.cos(a)) * 2) / 2,
        Math.round((cy - r * Math.sin(a)) * 2) / 2,
        chain,
      ),
    );
  }
}
function lab(out, sec, t, cx, cy, r, a, auto) {
  const an = auto ? (a > 100 ? "end" : a < 80 ? "start" : "middle") : "middle";
  a *= Math.PI / 180;
  out.push(L(sec, t, Math.round(cx + r * Math.cos(a)), Math.round(cy - r * Math.sin(a)), an));
}
function stage(out, cx, cy, podium = true) {
  if (podium) out.push(B("neutro", "Direttore", cx - 48, cy - 10, 96, 46));
  out.push(L("neutro", "Pubblico", cx, cy + (podium ? 60 : 30)));
}
const TEMPLATES = {
  full: original,
  strings() {
    const a = [],
      cx = 340,
      cy = 400;
    [
      ["Violini primi", 180, 146, "vl1", 163],
      ["Violini secondi", 132, 100, "vl2", 116],
      ["Viole", 86, 56, "vla", 71],
      ["Violoncelli", 42, 8, "vc", 25],
    ].forEach(([n, a0, a1, c, la]) => {
      let k = 1;
      [110, 160, 210].forEach((r, ri) => {
        const m = Math.floor((r * (a0 - a1) * Math.PI) / 180 / 30) + 1;
        arc(a, "archi", cx, cy, r, a0, a1, m, c + (ri + 1), k);
        k += m;
      });
      lab(a, "archi", n, cx, cy, la > 100 || la < 80 ? 230 : 238, la, 1);
    });
    arc(a, "archi", cx, cy, 292, 62, 30, 4, "cb", 1);
    lab(a, "archi", "Contrabbassi", cx, cy, 306, 46, 1);
    stage(a, cx, cy);
    return a;
  },
  winds() {
    const a = [],
      cx = 340,
      cy = 400;
    [
      [
        110,
        [
          ["Flauti", 180, 132, 4, "fl"],
          ["Oboi", 118, 96, 2, "ob"],
          ["Clarinetti", 82, 0, 6, "cl"],
        ],
      ],
      [
        180,
        [
          ["Fagotti", 180, 158, 2, "fg"],
          ["Sax", 144, 110, 4, "sx"],
          ["Clarinetto basso", 96, 96, 1, "clb"],
          ["Corni", 82, 46, 4, "cr"],
          ["Euphonium", 32, 6, 2, "eu"],
        ],
      ],
      [
        250,
        [
          ["Trombe", 172, 128, 4, "tr"],
          ["Tromboni", 114, 80, 3, "tb"],
          ["Tuba", 66, 52, 2, "tu"],
        ],
      ],
    ].forEach(([r, list]) =>
      list.forEach(([n, a0, a1, m, c]) => {
        const sec = /Corni|Trombe|Tromboni|Tuba|Euphonium/.test(n) ? "ottoni" : "legni";
        arc(a, sec, cx, cy, r, a0, a1, m, c, 1);
        lab(a, sec, n, cx, cy, r + 26, (a0 + a1) / 2);
      }),
    );
    stage(a, cx, cy);
    return a;
  },
  // "+ Nuovo" in the orchestra category: only podium and audience
  orchestraBlank() {
    const a = [];
    stage(a, 340, 400);
    return a;
  },
  quartet() {
    const a = [],
      cx = 340,
      cy = 330;
    [
      ["Violino I", 170],
      ["Violino II", 122],
      ["Viola", 58],
      ["Violoncello", 10],
    ].forEach(([n, ang], i) => {
      const t = (ang * Math.PI) / 180,
        x = Math.round(cx + 130 * Math.cos(t)),
        y = Math.round(cy - 130 * Math.sin(t));
      a.push(
        S("archi", String(i + 1), x, y, "riga 1", 14),
        L("archi", n, x, i === 1 || i === 2 ? y - 30 : y + 30),
      );
    });
    stage(a, cx, cy, false);
    return a;
  },
};
/* ---------- events: weddings, dinners, talks ---------- */
// one group per table; a table is a round box, its guests are numbered dots around it
const EV_COL = ["#378ADD", "#E24B4A", "#639922", "#7F77DD", "#D4537E", "#1D9E75", "#D85A30", "#4FA3C7"]; // no orange: gold is the couple
const EV_SECS = () => [
  { key: "sposi", name: "Sposi", desc: "", color: "#C9A227", legend: true },
  ...EV_COL.map((color, i) => ({ key: "t" + (i + 1), name: "Tavolo " + (i + 1), desc: "", color, legend: true })),
  { key: "riservati", name: "Riservati", desc: "prima fila", color: "#C9A227", legend: true },
  { key: "ospiti", name: "Ospiti", desc: "", color: "#378ADD", legend: true },
  { key: "neutro", name: "Neutro", desc: "", color: "#888780", legend: false },
];
function table(out, n, cx, cy, seats, d) {
  out.push({ ...B("neutro", "Tavolo " + n, cx - d / 2, cy - d / 2, d, d), shape: "circle" });
  arc(out, "t" + n, cx, cy, d / 2 + 18, 90, 90 - 360 + 360 / seats, seats, "", 1);
}
// rows × cols round tables, numbered left to right
function tables(seats, d, gap, rows = 2, cols = 3, x0 = 130, y0 = 130) {
  const a = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) table(a, j * cols + i + 1, x0 + i * gap, y0 + j * gap, seats, d);
  return a;
}
Object.assign(TEMPLATES, {
  ev_vuoto: () => [],
  ev_tondi8: () => tables(8, 80, 200),
  ev_tondi10: () => tables(10, 100, 220, 2, 3, 140, 140),
  // one long table: numbers go round it, top left → right end → bottom right → left end
  ev_imperiale() {
    const a = [B("neutro", "Tavolo imperiale", 60, 100, 520, 60)],
      xs = Array.from({ length: 13 }, (_, i) => 80 + i * 40);
    xs.forEach((x, i) => a.push(S("t1", String(i + 1), x, 78)));
    a.push(S("t1", "14", 602, 130));
    [...xs].reverse().forEach((x, i) => a.push(S("t1", String(15 + i), x, 182)));
    a.push(S("t1", "28", 38, 130));
    return a;
  },
  // the couple's table at the top, six round tables of 8 facing it
  ev_sposi() {
    const a = [B("neutro", "Sposi", 270, 40, 140, 40), S("sposi", "1", 320, 24), S("sposi", "2", 360, 24)];
    return [...a, ...tables(8, 80, 200, 2, 3, 140, 200)];
  },
  // stage, then six rows of 12 with a centre aisle; the front row is reserved
  ev_platea() {
    const a = [B("neutro", "Palco", 145, 30, 380, 60, "diagonali")];
    for (let r = 0; r < 6; r++) {
      const y = 140 + r * 38;
      a.push(L("neutro", "ABCDEF"[r], 92, y + 4));
      for (let i = 0; i < 12; i++) a.push(S(r ? "ospiti" : "riservati", String(i + 1), (i < 6 ? 120 : 176) + i * 34, y));
    }
    return a;
  },
});
Object.assign(TEMPLATES, SPORT_TEMPLATES);
// the category of a template brings its sections (orchestra sections, two teams + field…)
function loadTemplate(k) {
  const f = k === "empty" ? () => [] : TEMPLATES[k];
  if (!f) return;
  snap();
  const c = catOf(k);
  st.items = withIds(f());
  if (c) st.sections = c.secs();
  // events: keep only the tables this layout uses
  if (c?.kind === "eventi") st.sections = st.sections.filter((s) => s.key === "neutro" || st.items.some((o) => o.sec === s.key));
  withPref(c, st.items, st.sections, k);
  if (!st.sections.some((s) => s.key === "neutro")) st.sections.push(DEF_SECS().pop());
  if (c) lastSec = c.kind === "sport" ? "a" : c.kind === "eventi" ? st.sections[0].key : "archi";
  sel.clear();
  renderSecs();
  render();
  save();
  fit();
}
const KEY = "dotty-v1";
let uid = 1;
const st = {
  items: [],
  sections: DEF_SECS(),
  opt: { lines: true, snap: false, snapN: 5, legend: true, legPos: "top", legMode: "auto", legN: 2 },
};
let sel = new Set(),
  hist = [],
  fut = [],
  lastSec = "archi",
  drag = null,
  marq = null,
  pan = null,
  rsz = null,
  spaceDown = false;
const withIds = (a) => {
  const ids = a.map(() => uid++);
  return a.map(({ id, ...o }, i) => fixBox(Object.assign({ id: ids[i] }, o, o.att != null ? { att: ids[o.att] } : {})));
};
function loadData(d) {
  if (Array.isArray(d)) {
    st.items = withIds(d);
    return;
  }
  st.items = withIds(d.items || []);
  if (Array.isArray(d.sections) && d.sections.length)
    st.sections = d.sections.map((s) => ({
      key: String(s.key),
      name: String(s.name ?? ""),
      desc: String(s.desc ?? ""),
      color: /^#[0-9a-f]{6}$/i.test(s.color) ? s.color : "#888780",
      legend: s.legend !== false,
    }));
  if (!st.sections.some((s) => s.key === "neutro")) st.sections.push(DEF_SECS().pop());
}
try {
  // fall back to the prototype's key so a plan made there is not lost
  const s = JSON.parse(localStorage.getItem(KEY) ?? localStorage.getItem("orchestra-editor-v1"));
  if (s && Array.isArray(s.items)) {
    loadData(s);
    Object.assign(st.opt, s.opt || {});
  } else st.items = withIds(original());
} catch (e) {
  st.items = withIds(original());
}

const $ = (id) => document.getElementById(id),
  svg = $("plan"),
  board = $("board");
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
const data = () => ({
  version: 2,
  sections: st.sections,
  items: st.items.map(({ id, ...o }) => {
    if (o.att == null) return o;
    const i = st.items.findIndex((s) => s.id === o.att);
    return i < 0 ? (({ att, ...r }) => r)(o) : { ...o, att: i };
  }),
});
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...data(), opt: st.opt }));
  } catch (e) {
    status(tr("Spazio del browser pieno: usa Salva per non perdere le modifiche."));
  }
}
function snap() {
  hist.push(JSON.stringify(data()));
  if (hist.length > 200) hist.shift();
  fut = [];
  btns();
}
function restore(j) {
  loadData(JSON.parse(j));
  sel.clear();
  render();
  renderSecs();
  save();
}
function btns() {
  $("undo").disabled = !hist.length;
  $("redo").disabled = !fut.length;
}
const byId = (id) => st.items.find((o) => o.id === id);
const selItems = () => st.items.filter((o) => sel.has(o.id));

const hx = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => {
  const A = hx(a),
    Bc = hx(b);
  return (
    "#" +
    A.map((v, i) =>
      Math.round(v + (Bc[i] - v) * t)
        .toString(16)
        .padStart(2, "0"),
    ).join("")
  );
};
function pal(key) {
  const s = st.sections.find((x) => x.key === key) || st.sections.find((x) => x.key === "neutro");
  const c = s ? s.color : "#888780";
  return {
    f: mix(c, "#141414", 0.5),
    s: mix(c, "#ffffff", 0.35),
    t: key === "neutro" ? "#cfcfcf" : mix(c, "#ffffff", 0.15),
    c,
  };
}
const secName = (k) => (st.sections.find((s) => s.key === k) || {}).name || k;

const lw = (o) => Math.max(20, trText(o.text || "").length * 6.6);
const lx0 = (o) => (o.anchor === "start" ? o.x : o.anchor === "end" ? o.x - lw(o) : o.x - lw(o) / 2);
function bb(o) {
  if (o.type === "ink") {
    const xs = o.pts.map((p) => o.x + p[0]),
      ys = o.pts.map((p) => o.y + p[1]),
      m = o.head ? headLen(o) : o.w / 2;
    return [Math.min(...xs) - m, Math.min(...ys) - m, Math.max(...xs) + m, Math.max(...ys) + m];
  }
  if (o.type === "ball") return [o.x - 9, o.y - 9, o.x + 9, o.y + 9];
  if (o.type === "seat") return [o.x - o.r, o.y - o.r, o.x + o.r, o.y + o.r];
  if (o.type === "box" || o.type === "image") return [o.x, o.y, o.x + o.w, o.y + o.h];
  if (o.type === "arrow") {
    const { mx, my } = arrowGeo(o);
    return [Math.min(o.x, o.x2, mx), Math.min(o.y, o.y2, my), Math.max(o.x, o.x2, mx), Math.max(o.y, o.y2, my)];
  }
  const x = lx0(o);
  return [x, o.y - 8, x + lw(o), o.y + 8];
}
function paper() {
  let x1 = 1e9,
    y1 = 1e9,
    x2 = -1e9,
    y2 = -1e9;
  st.items.forEach((o) => {
    const b = bb(o);
    x1 = Math.min(x1, b[0]);
    y1 = Math.min(y1, b[1]);
    x2 = Math.max(x2, b[2]);
    y2 = Math.max(y2, b[3]);
  });
  if (!st.items.length) {
    x1 = 0;
    y1 = 0;
    x2 = 680;
    y2 = 480;
  }
  const pad = 24,
    gap = 28,
    leg = [],
    O = st.opt;
  const used = new Set(st.items.map((o) => o.sec)),
    ls = O.legend ? st.sections.filter((s) => s.legend && used.has(s.key)) : [];
  let X1 = x1,
    Y1 = y1,
    X2 = x2,
    Y2 = y2;
  if (ls.length) {
    const n = ls.length,
      ts = ls.map((s) => (s.desc ? `${trText(s.name)}: ${trText(s.desc)}` : trText(s.name)));
    const colW = 18 + Math.max(...ts.map((t) => t.length * 6.4)) + 28,
      rowH = 24,
      pos = O.legPos || "top",
      N = Math.max(1, Math.min(n, Math.round(+O.legN) || 1));
    let cols;
    switch (O.legMode) {
      case "oriz":
        cols = n;
        break;
      case "vert":
        cols = 1;
        break;
      case "cols":
        cols = N;
        break;
      case "rows":
        cols = Math.ceil(n / N);
        break;
      default:
        cols =
          pos === "left" || pos === "right" ? 1 : Math.max(1, Math.min(n, Math.floor((x2 - x1 + 28) / colW)));
    }
    const rows = Math.ceil(n / cols),
      LW = cols * colW - 28,
      LH = rows * rowH - 8;
    let lx, ly;
    if (pos === "bottom") {
      lx = x1;
      ly = y2 + gap;
    } else if (pos === "left") {
      lx = x1 - gap - LW;
      ly = y1;
    } else if (pos === "right") {
      lx = x2 + gap;
      ly = y1;
    } else {
      lx = x1;
      ly = y1 - gap - LH;
    }
    ts.forEach((t, i) => {
      const c = O.legMode === "rows" ? Math.floor(i / rows) : i % cols,
        r = O.legMode === "rows" ? i % rows : Math.floor(i / cols);
      leg.push({ s: ls[i], t, cx: lx + 6 + c * colW, cy: ly + 8 + r * rowH });
    });
    X1 = Math.min(x1, lx);
    Y1 = Math.min(y1, ly);
    X2 = Math.max(x2, lx + LW);
    Y2 = Math.max(y2, ly + LH);
  }
  const P = { x: X1 - pad, y: Y1 - pad, w: X2 - X1 + 2 * pad, h: Y2 - Y1 + 2 * pad };
  P.leg = leg;
  return P;
}
const root = document.documentElement;
const isLight = () =>
  root.dataset.theme ? root.dataset.theme === "light" : matchMedia("(prefers-color-scheme: light)").matches;
// exp: markup for export (light = white paper). On screen the light theme reuses the same print colours.
function svgMarkup(exp, light = false) {
  follow();
  const P = paper(),
    LT = exp ? light : isLight(),
    selC = LT ? "#2f6fd6" : "#fff";
  const need = new Map();
  st.items.forEach((o) => {
    if (o.type === "box" && o.style && o.style !== "pieno" && !FIELDS[o.style]) need.set(o.style + "|" + o.sec, [o.style, o.sec]);
  });
  let h = "<defs>";
  need.forEach(([sty, sec], k) => {
    const c = LT ? pal(sec).c : pal(sec).s,
      id = "pt-" + sty + "-" + st.sections.findIndex((x) => x.key === sec),
      L = (x1, y1, x2, y2) =>
        `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="1" opacity="0.45"/>`;
    const body = {
      diagonali: ["8", ' patternTransform="rotate(45)"', L(0, 0, 0, 8)],
      orizzontali: ["8", "", L(0, 4, 8, 4)],
      verticali: ["8", "", L(4, 0, 4, 8)],
      quadretti: ["10", "", L(0, 0, 10, 0) + L(0, 0, 0, 10)],
      puntini: ["8", "", `<circle cx="4" cy="4" r="1.2" fill="${c}" opacity="0.6"/>`],
    }[sty];
    if (body)
      h += `<pattern id="${id}" width="${body[0]}" height="${body[0]}" patternUnits="userSpaceOnUse"${body[1]}>${body[2]}</pattern>`;
  });
  h += "</defs>";
  const patId = (o) => "pt-" + o.style + "-" + st.sections.findIndex((x) => x.key === o.sec);
  h += exp
    ? `<rect x="${P.x}" y="${P.y}" width="${P.w}" height="${P.h}" fill="${LT ? "#ffffff" : "#1b1b1b"}"/>`
    : `<rect x="${P.x}" y="${P.y}" width="${P.w}" height="${P.h}" rx="10" fill="${LT ? "#fffdf8" : "#1c1c1c"}" stroke="${LT ? "#ddd7ca" : "#2e2e2e"}" stroke-width="1" pointer-events="none"/>`;
  if (!exp && st.opt.snap) {
    h += '<g pointer-events="none">';
    // visible grid: a multiple of the snap step, never denser than ~20 px
    const gs = grid() * Math.max(1, Math.round(20 / grid())),
      g0x = Math.floor(P.x / gs) * gs,
      g0y = Math.floor(P.y / gs) * gs;
    for (let x = g0x; x < P.x + P.w; x += gs)
      if (x > P.x)
        h += `<line x1="${x}" y1="${P.y}" x2="${x}" y2="${P.y + P.h}" stroke="${LT ? "#ece6d9" : "#272727"}" stroke-width="0.5"/>`;
    for (let y = g0y; y < P.y + P.h; y += gs)
      if (y > P.y)
        h += `<line x1="${P.x}" y1="${y}" x2="${P.x + P.w}" y2="${y}" stroke="${LT ? "#ece6d9" : "#272727"}" stroke-width="0.5"/>`;
    h += "</g>";
  }
  P.leg.forEach((l) => {
    const p = pal(l.s.key);
    h += `<circle cx="${l.cx}" cy="${l.cy}" r="6" fill="${p.f}" stroke="${p.s}" stroke-width="0.5" pointer-events="none"/><text x="${l.cx + 12}" y="${l.cy}" dominant-baseline="central" font-size="12" fill="${LT ? "#333" : "#bdbdbd"}" pointer-events="none">${esc(l.t)}</text>`;
  });
  const it = (o, inner) => (exp ? `<g>${inner}</g>` : `<g class="it" data-id="${o.id}">${inner}</g>`);
  const on = (o) => !exp && sel.has(o.id);
  // background images first; a locked one is not clickable
  st.items.forEach((o) => {
    if (o.type !== "image") return;
    const inner =
      `<image href="${esc(o.src)}" x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" preserveAspectRatio="none" opacity="${o.op ?? 1}"/>` +
      (on(o) ? `<rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" fill="none" stroke="${selC}" stroke-width="${2 / V.k}" stroke-dasharray="${6 / V.k} ${4 / V.k}"/>` : "");
    h += exp ? `<g>${inner}</g>` : o.lock ? `<g pointer-events="none">${inner}</g>` : it(o, inner);
  });
  st.items.forEach((o) => {
    if (o.type !== "box") return;
    const p = pal(o.sec);
    const fld = FIELDS[o.style],
      pat = !fld && o.style && o.style !== "pieno",
      bare = fld && o.bare,
      ink = LT ? "#666" : "#aaa";
    h += it(
      o,
      // a field is its own outline: square corners, no border in the group colour (only the selection)
      (fld
        ? fld.fill
          ? fld.fill(o, `fill="${p.f}" fill-opacity="${bare ? 0 : 1}" stroke="none"`) + `<rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" fill="transparent"/>`
          : `<rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" fill="${p.f}" fill-opacity="${bare ? 0 : 1}"/>`
        : boxShape(o, `fill="${p.f}" fill-opacity="${pat ? 0.35 : 1}"`)) +
        (fld ? `<g pointer-events="none" color="${bare ? "transparent" : p.f}" opacity="0.75">${bare ? fld.draw(o).replace(/(stroke|fill)="#fff"/g, `$1="${ink}"`) : fld.draw(o)}</g>` : "") +
        (pat
          ? boxShape(o, `fill="url(#${patId(o)})"`)
          : "") +
        (fld && !on(o) ? "" : boxShape(o, `fill="none" stroke="${on(o) ? selC : LT ? p.c : p.s}" stroke-opacity="${on(o) ? 1 : pat ? 0.6 : 1}" stroke-width="${on(o) ? 2 : LT ? 0.8 : 0.5}"`)) +
        (o.text
          ? `<text x="${o.x + o.w / 2}" y="${o.y + o.h * (o.shape === "triangle" ? 0.64 : 0.5)}" text-anchor="middle" dominant-baseline="central" font-size="14" font-weight="500" fill="${LT && pat ? "#222" : "#eee"}" pointer-events="none">${esc(trText(o.text))}</text>`
          : ""),
    );
  });
  if (st.opt.lines) {
    const ch = {};
    st.items.forEach((o) => {
      if (o.type === "seat" && o.chain) (ch[o.chain] = ch[o.chain] || []).push(o);
    });
    Object.values(ch).forEach((p) => {
      if (p.length > 1)
        h += `<polyline points="${p.map((o) => o.x + "," + o.y).join(" ")}" fill="none" stroke="${pal(p[0].sec).c}" stroke-width="1.5" opacity="0.7" pointer-events="none"/>`;
    });
  }
  st.items.forEach((o) => {
    if (o.type !== "arrow") return;
    const c = on(o) ? selC : pal(o.sec).c,
      g = arrowGeo(o),
      head = o.head !== false,
      // thickness (2.2 by default): head and dashes grow with it, never shrink below the default
      w = arrowW(o),
      k = Math.max(1, w / 2.2),
      // the head points along the curve's last stretch (from the control point to the tip)
      tl = Math.hypot(o.x2 - g.cx, o.y2 - g.cy) || 1,
      ux = (o.x2 - g.cx) / tl,
      uy = (o.y2 - g.cy) / tl,
      bx = head ? o.x2 - ux * 10 * k : o.x2,
      by = head ? o.y2 - uy * 10 * k : o.y2,
      d = (ex, ey) => `M${o.x} ${o.y}Q${r1(g.cx)} ${r1(g.cy)} ${r1(ex)} ${r1(ey)}`,
      // the label sits beside the middle, on the outside of the bend (above when straight)
      side = o.bend ? Math.sign(o.bend) : g.ny > 0 ? -1 : 1,
      lx = g.mx + g.nx * side * (10 + w),
      ly = g.my + g.ny * side * (10 + w);
    h += it(
      o,
      `<path d="${d(o.x2, o.y2)}" fill="none" stroke="transparent" stroke-width="${Math.max(12, w + 8)}"/>` +
        `<path d="${d(bx, by)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${o.style === "tratteggio" ? ` stroke-dasharray="${r1(7 * k)} ${r1(5 * k)}"` : ""}/>` +
        (head ? `<polygon points="${o.x2},${o.y2} ${r1(bx - uy * 5 * k)},${r1(by + ux * 5 * k)} ${r1(bx + uy * 5 * k)},${r1(by - ux * 5 * k)}" fill="${c}"/>` : "") +
        (o.text
          ? `<text x="${r1(lx)}" y="${r1(ly)}" text-anchor="middle" dominant-baseline="central" font-size="12" font-weight="600" fill="${LT ? "#222" : "#eee"}" stroke="${LT ? "#fff" : "#1b1b1b"}" stroke-width="3" stroke-linejoin="round" paint-order="stroke" pointer-events="none">${esc(trText(o.text))}</text>`
          : ""),
    );
  });
  st.items.forEach((o) => {
    if (o.type !== "seat") return;
    const p = pal(o.sec);
    h += it(
      o,
      `<circle cx="${o.x}" cy="${o.y}" r="${o.r}" fill="${p.f}" stroke="${on(o) ? selC : p.s}" stroke-width="${on(o) ? 2 : 0.5}"/>` +
        (o.text
          ? `<text x="${o.x}" y="${o.y}" text-anchor="middle" dominant-baseline="central" font-size="12" fill="#e8e8e8" pointer-events="none">${esc(trText(o.text))}</text>`
          : "") +
        (o.name
          ? `<text x="${o.x}" y="${o.y + o.r + 11}" text-anchor="middle" font-size="11" fill="${LT ? "#333" : "#d6d6d6"}" pointer-events="none">${esc(o.name)}</text>`
          : ""),
    );
  });
  st.items.forEach((o) => {
    if (o.type !== "ball") return;
    h += it(o, `<circle cx="${o.x}" cy="${o.y}" r="10" fill="transparent"/>` + ballSvg(o, LT) + (on(o) ? `<circle cx="${o.x}" cy="${o.y}" r="${o.kind === "rugby" ? 11 : 9.5}" fill="none" stroke="${selC}" stroke-width="1.5" stroke-dasharray="3 2"/>` : ""));
  });
  st.items.forEach((o) => {
    if (o.type !== "label") return;
    const p = pal(o.sec),
      x0 = lx0(o),
      w = lw(o);
    const hl = on(o)
      ? `<rect x="${x0 - 4}" y="${o.y - 10}" width="${w + 8}" height="20" rx="4" fill="none" stroke="${selC}" stroke-width="1" stroke-dasharray="3 2"/>`
      : "";
    const hit = exp
      ? ""
      : `<rect x="${x0 - 4}" y="${o.y - 10}" width="${w + 8}" height="20" fill="transparent"/>`;
    h += it(
      o,
      hit +
        hl +
        `<text x="${o.x}" y="${o.y}" text-anchor="${o.anchor}" dominant-baseline="central" font-size="12" fill="${LT ? (o.sec === "neutro" ? "#333" : mix(p.c, "#000000", 0.2)) : p.t}" pointer-events="none">${esc(trText(o.text))}</text>`,
    );
  });
  st.items.forEach((o) => {
    if (o.type !== "ink") return;
    const d = inkPath(o),
      a = o.head && inkHead(o),
      [x0, y0, x1, y1] = bb(o);
    h += it(
      o,
      `<path d="${d}" fill="none" stroke="transparent" stroke-width="${o.w + 10}" stroke-linecap="round"/>` +
        `<path d="${a ? inkPath({ ...o, pts: a.pts }) : d}" fill="none" stroke="${o.color}" stroke-width="${o.w}" stroke-linecap="round" stroke-linejoin="round"/>` +
        (a ? `<path d="${a.d}" fill="${o.color}"/>` : "") +
        (on(o) ? `<rect x="${x0 - 3}" y="${y0 - 3}" width="${x1 - x0 + 6}" height="${y1 - y0 + 6}" fill="none" stroke="${selC}" stroke-width="1" stroke-dasharray="3 2"/>` : ""),
    );
  });
  if (!exp && sel.size === 1) {
    const o = selItems()[0];
    if (o && (o.type === "box" || o.type === "image")) {
      const z = 9 / V.k,
        xs = [o.x, o.x + o.w / 2, o.x + o.w],
        ys = [o.y, o.y + o.h / 2, o.y + o.h];
      const H = {
          nw: [0, 0],
          n: [1, 0],
          ne: [2, 0],
          e: [2, 1],
          se: [2, 2],
          s: [1, 2],
          sw: [0, 2],
          w: [0, 1],
        },
        cur = { nw: "nwse", se: "nwse", ne: "nesw", sw: "nesw", n: "ns", s: "ns", e: "ew", w: "ew" };
      Object.entries(H).forEach(([k, [i, j]]) => {
        h += `<rect class="hd" data-h="${k}" x="${xs[i] - z / 2}" y="${ys[j] - z / 2}" width="${z}" height="${z}" rx="${z / 5}" fill="#fff" stroke="#6ea8ff" stroke-width="${1.5 / V.k}" style="cursor:${cur[k]}-resize"/>`;
      });
    }
  }
  if (!exp && sel.size === 1) {
    const o = selItems()[0];
    if (o && o.type === "arrow")
      [["a1", o.x, o.y], ["a2", o.x2, o.y2], ["a3", arrowGeo(o).mx, arrowGeo(o).my]].forEach(([k, x, y]) => {
        h += `<circle class="hd" data-h="${k}" cx="${x}" cy="${y}" r="${5 / V.k}" fill="#fff" stroke="#6ea8ff" stroke-width="${1.5 / V.k}" style="cursor:move"/>`;
      });
  }
  if (marq && !exp) {
    const x = Math.min(marq.x0, marq.x1),
      y = Math.min(marq.y0, marq.y1);
    h += `<rect x="${x}" y="${y}" width="${Math.abs(marq.x1 - marq.x0)}" height="${Math.abs(marq.y1 - marq.y0)}" fill="#6ea8ff22" stroke="#6ea8ff" stroke-width="${1 / V.k}" stroke-dasharray="${4 / V.k} ${3 / V.k}" pointer-events="none"/>`;
  }
  return h;
}
let lastUsed = "";
// a box's outline: rectangle (default), square, circle, triangle or regular polygon, inside its w × h
const r1 = (v) => Math.round(v * 10) / 10;
function boxShape(o, a) {
  const { x, y, w, h } = o,
    s = o.shape;
  if (s === "circle") return `<ellipse cx="${x + w / 2}" cy="${y + h / 2}" rx="${w / 2}" ry="${h / 2}" ${a}/>`;
  if (s === "triangle" || s === "poly") {
    const n = o.sides || 6,
      p =
        s === "triangle"
          ? [[x + w / 2, y], [x + w, y + h], [x, y + h]]
          : Array.from({ length: n }, (_, i) => {
              const t = -Math.PI / 2 + (i * 2 * Math.PI) / n;
              return [x + w / 2 + (w / 2) * Math.cos(t), y + h / 2 + (h / 2) * Math.sin(t)];
            });
    return `<polygon points="${p.map((q) => q.map(r1).join(",")).join(" ")}" stroke-linejoin="round" ${a}/>`;
  }
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" ${a}/>`;
}
const evenBox = (o) => o.type === "box" && (o.shape === "square" || o.shape === "circle");
// an arrow: straight, or bent by o.bend (px, sideways from the middle); head unless o.head === false
// arrow thickness: 1–12 px, 2.2 by default (older files may carry the generic w = 100: ignored)
const arrowW = (o) => (o.w >= 1 && o.w <= 12 ? o.w : 2.2);
function arrowGeo(o) {
  const len = Math.hypot(o.x2 - o.x, o.y2 - o.y) || 1,
    nx = -(o.y2 - o.y) / len,
    ny = (o.x2 - o.x) / len,
    b = o.bend || 0,
    cx = (o.x + o.x2) / 2 + nx * b,
    cy = (o.y + o.y2) / 2 + ny * b;
  return { nx, ny, cx, cy, mx: (o.x + 2 * cx + o.x2) / 4, my: (o.y + 2 * cy + o.y2) / 4 };
}
// smooth path through the points of a stroke (relative to o.x, o.y): quadratic curves between midpoints
function inkPath(o) {
  const q = o.pts.map(([a, b]) => [o.x + a, o.y + b]);
  let d = `M${q[0][0]} ${q[0][1]}`;
  for (let i = 1; i < q.length - 1; i++) d += `Q${q[i][0]} ${q[i][1]} ${(q[i][0] + q[i + 1][0]) / 2} ${(q[i][1] + q[i + 1][1]) / 2}`;
  return d + `L${q.at(-1)[0]} ${q.at(-1)[1]}`;
}
// arrowhead at the end of a stroke, pointing along its last stretch (far enough back to ignore the
// wobble when the finger lifts); the line stops inside the head's base so it never covers the head
const headLen = (o) => Math.max(14, o.w * 3.5);
function inkHead(o) {
  const L = headLen(o),
    [ex, ey] = o.pts.at(-1),
    i = o.pts.findLastIndex(([a, c]) => Math.hypot(ex - a, ey - c) >= L),
    b = o.pts[Math.max(0, i)],
    n = Math.hypot(ex - b[0], ey - b[1]) || 1,
    ux = (ex - b[0]) / n,
    uy = (ey - b[1]) / n,
    k = Math.min(L * 0.7, n), // where the line ends, back from the tip
    tx = o.x + ex,
    ty = o.y + ey,
    r = (v) => Math.round(v * 10) / 10;
  return {
    d: `M${r(tx)} ${r(ty)}L${r(tx - ux * L - uy * L * 0.55)} ${r(ty - uy * L + ux * L * 0.55)}L${r(tx - ux * L + uy * L * 0.55)} ${r(ty - uy * L - ux * L * 0.55)}Z`,
    pts: [...o.pts.slice(0, Math.max(1, i + 1)), [ex - ux * k, ey - uy * k]],
  };
}
// a ball hooked to a dot keeps its offset when the dot moves, whatever moved it (drag, keys, align…);
// moving only the ball changes the offset
function follow() {
  for (const b of st.items) {
    if (b.type !== "ball" || b.att == null) continue;
    const s = st.items.find((o) => o.id === b.att && o.type === "seat");
    if (!s) {
      delete b.att; // its dot was deleted
      continue;
    }
    if (s.x !== b.sx || s.y !== b.sy) {
      b.x = s.x + (b.dx ?? s.r + 4);
      b.y = s.y + (b.dy ?? 0);
    } else {
      b.dx = b.x - s.x;
      b.dy = b.y - s.y;
    }
    b.sx = s.x;
    b.sy = s.y;
  }
}
// fixed size: a real ball (22 cm) would be a pixel on the pitch
function ballSvg(o, LT) {
  const { x, y } = o,
    r = 6.5,
    line = (d, c, w = 0.9) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  if (o.kind === "calcio") {
    const p = (k, i) => [x + k * Math.cos(((-90 + 72 * i) * Math.PI) / 180), y + k * Math.sin(((-90 + 72 * i) * Math.PI) / 180)];
    return (
      `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#222" stroke-width="1"/>` +
      `<polygon points="${[0, 1, 2, 3, 4].map((i) => p(r * 0.42, i).join(",")).join(" ")}" fill="#222"/>` +
      [0, 1, 2, 3, 4].map((i) => line(`M${p(r * 0.42, i)}L${p(r, i)}`, "#222", 0.8)).join("")
    );
  }
  if (o.kind === "basket")
    return (
      `<circle cx="${x}" cy="${y}" r="${r}" fill="#e07a2c" stroke="#4a2408" stroke-width="1"/>` +
      line(`M${x - r} ${y}H${x + r}M${x} ${y - r}V${y + r}`, "#4a2408") +
      line(`M${x - r * 0.75} ${y - r * 0.65}Q${x - r * 0.15} ${y} ${x - r * 0.75} ${y + r * 0.65}M${x + r * 0.75} ${y - r * 0.65}Q${x + r * 0.15} ${y} ${x + r * 0.75} ${y + r * 0.65}`, "#4a2408")
    );
  if (o.kind === "rugby")
    return (
      `<g transform="rotate(${+o.rot || 0} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="${r * 1.4}" ry="${r * 0.85}" fill="#f3efe4" stroke="#5a3a1a" stroke-width="1"/>` +
      line(`M${x - r * 0.55} ${y}H${x + r * 0.55}`, "#5a3a1a") +
      line([-0.3, 0, 0.3].map((k) => `M${x + k * r} ${y - r * 0.22}V${y + r * 0.22}`).join(""), "#5a3a1a", 0.7) +
      "</g>"
    );
  if (o.kind === "hockey")
    return `<circle cx="${x}" cy="${y}" r="${r * 0.85}" fill="#111" stroke="${LT ? "#111" : "#9a9a9a"}" stroke-width="1"/><circle cx="${x}" cy="${y}" r="${r * 0.5}" fill="none" stroke="#444" stroke-width="0.8"/>`;
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="#f4f4f4" stroke="#333" stroke-width="1"/>`;
}
const draw = () => {
  svg.innerHTML = svgMarkup(false);
  const u = [...new Set(st.items.map((o) => o.sec))].sort().join("|");
  if (u !== lastUsed) {
    lastUsed = u;
    renderSecs();
  }
};
function render() {
  draw();
  hookUI();
  lockUI();
  $("lockRow").hidden = !st.items.some((o) => o.lock);
  inspector();
  btns();
}

/* ---------- inspector ---------- */
function secOptions(cur) {
  return (
    (cur == null ? `<option value="" selected>${tr("(diverse)")}</option>` : "") +
    st.sections
      .map((s) => `<option value="${esc(s.key)}"${s.key === cur ? " selected" : ""}>${esc(trText(s.name))}</option>`)
      .join("")
  );
}
function chainList() {
  return [...new Set(st.items.filter((x) => x.type === "seat" && x.chain).map((x) => x.chain))]
    .map((c) => `<option value="${esc(c)}">`)
    .join("");
}
function inspector() {
  const its = selItems(),
    ins = $("ins");
  // something newly selected: bring its tab forward (not on every redraw, the user may be in another tab)
  if (its.length && !inspector.had) showTab("pnSel");
  inspector.had = its.length > 0;
  if (!its.length) {
    $("insTitle").textContent = tr("Nessuna selezione");
    ins.innerHTML =
      `<p class="empty">${tr("Fai doppio clic su un punto vuoto per creare un dot, oppure usa <b>Selezione multipla</b> in basso (o tieni premuto Ctrl/⌘ e trascina) per selezionare più elementi.")}</p>`;
    return;
  }
  if (its.length > 1) {
    $("insTitle").textContent = tr("{0} elementi selezionati", its.length);
    const secs = new Set(its.map((o) => o.sec)),
      cur = secs.size === 1 ? [...secs][0] : null;
    const seats = its.filter((o) => o.type === "seat"),
      chs = new Set(seats.map((o) => o.chain));
    ins.innerHTML = `<div class="f"><label for="mSec">${tr("Gruppo (colore)")}</label><select id="mSec">${secOptions(cur)}</select></div>
    ${seats.length ? `<div class="f"><label for="mChain">${tr("Fila dei {0} dot", seats.length)}</label><input id="mChain" list="chains" value="${chs.size === 1 ? esc([...chs][0]) : ""}" placeholder="${tr("diverse")}"><datalist id="chains">${chainList()}</datalist></div>` : ""}
    <div class="f"><label>${tr("Allinea")}</label><div class="grp"><button class="btn sm" id="alH">${tr("In riga")}</button><button class="btn sm" id="alV">${tr("In colonna")}</button><button class="btn sm" id="dist">${tr("Distribuisci")}</button></div></div>
    <div class="grp"><button class="btn" id="dup">${tr("Duplica")}</button><button class="btn del" id="del">${tr("Elimina")}</button></div>`;
    $("mSec").onchange = (e) => {
      if (!e.target.value) return;
      snap();
      its.forEach((o) => (o.sec = e.target.value));
      lastSec = e.target.value;
      render();
      save();
    };
    if ($("mChain"))
      $("mChain").onchange = (e) => {
        snap();
        seats.forEach((o) => (o.chain = e.target.value.trim()));
        render();
        save();
      };
    const avg = (k) => its.reduce((a, o) => a + o[k], 0) / its.length;
    $("alH").onclick = () => {
      snap();
      const y = Math.round(avg("y") * 2) / 2;
      its.forEach((o) => (o.y = o.type === "box" ? y - o.h / 2 : y));
      render();
      save();
    };
    $("alV").onclick = () => {
      snap();
      const x = Math.round(avg("x") * 2) / 2;
      its.forEach((o) => (o.x = o.type === "box" ? x - o.w / 2 : x));
      render();
      save();
    };
    $("dist").onclick = distribute;
    $("dup").onclick = duplicate;
    $("del").onclick = delSel;
    return;
  }
  const o = its[0];
  $("insTitle").textContent = tr({ seat: "Dot", label: "Testo", box: "Box", arrow: "Freccia", image: "Immagine", ball: "Palla", ink: "Disegno" }[o.type]);
  let h = (["image", "ball", "ink"].includes(o.type) ? "" : `<div class="f"><label for="pText">${tr(o.type === "seat" ? "Numero" : o.type === "arrow" ? "Etichetta" : "Testo")}</label><input id="pText" value="${esc(trText(o.text))}"></div>`) +
    (["ball", "ink"].includes(o.type) ? "" : `<div class="f"><label for="pSec">${tr("Gruppo (colore)")}</label><select id="pSec">${secOptions(o.sec)}</select></div>`) + `
  <div class="row2"><div class="f"><label for="pX">X</label><input id="pX" type="number" step="0.5" value="${o.x}"></div><div class="f"><label for="pY">Y</label><input id="pY" type="number" step="0.5" value="${o.y}"></div></div>`;
  if (o.type === "seat")
    h += `<div class="f"><label for="pNm">${tr("Nome (sotto il dot)")}</label><input id="pNm" value="${esc(o.name || "")}"></div>
  <div class="f"><label for="pChain">${tr("Fila (i dot della stessa fila sono collegati)")}</label><input id="pChain" list="chains" value="${esc(o.chain)}"><datalist id="chains">${chainList()}</datalist></div>
  <div class="row2"><div class="f"><label for="pR">${tr("Dimensione")}</label><input id="pR" type="number" min="5" max="30" step="0.5" value="${o.r}"></div>
  <div class="f"><label>${tr("Ordine nella fila")}</label><div class="grp"><button class="btn" id="mvUp" title="${tr("Prima")}">↑</button><button class="btn" id="mvDn" title="${tr("Dopo")}">↓</button></div></div></div>`;
  if (o.type === "label")
    h += `<div class="f"><label for="pA">${tr("Allineamento")}</label><select id="pA">${[
      ["start", "Testo a destra del punto"],
      ["middle", "Centrato"],
      ["end", "Testo a sinistra del punto"],
    ]
      .map(([v, t]) => `<option value="${v}"${o.anchor === v ? " selected" : ""}>${tr(t)}</option>`)
      .join("")}</select></div>`;
  const F = o.type === "box" && FIELDS[o.style],
    fk = F && kOf(o),
    mv = (v) => +(v / fk).toFixed(1);
  if (F)
    h += `<div class="row2"><label class="chk"><input type="checkbox" id="pFill"${o.bare ? "" : " checked"}> ${tr("Campo colorato")}</label><input type="color" id="pFillC" value="${st.sections.find((s) => s.key === o.sec)?.color || "#3f8a3a"}" aria-label="${tr("Colore del campo")}"${o.bare ? " disabled" : ""}></div>
<div class="row2"><div class="f"><label for="mW">${tr(F.up ? "Larghezza (m)" : "Lunghezza (m)")}</label><input id="mW" type="number" min="1" step="0.5" value="${mv(o.w)}"></div><div class="f"><label for="mH">${tr(F.up ? "Profondità (m)" : "Larghezza (m)")}</label><input id="mH" type="number" min="1" step="0.5" value="${mv(o.h)}"></div></div>`;
  else if (o.type === "box")
    h +=
      `<div class="row2"><div class="f"><label for="pShape">${tr("Forma")}</label><select id="pShape">${SHAPES.map(([v, t]) => `<option value="${v}"${(o.shape || "rect") === v ? " selected" : ""}>${tr(t)}</option>`).join("")}</select></div>` +
      (o.shape === "poly" ? `<div class="f"><label for="pSides">${tr("Lati")}</label><input id="pSides" type="number" min="5" max="12" step="1" value="${o.sides || 6}"></div>` : "") +
      `</div>` +
      (evenBox(o)
        ? `<div class="f"><label for="pSide">${tr(o.shape === "circle" ? "Diametro" : "Lato")}</label><input id="pSide" type="number" min="10" value="${o.w}"></div>`
        : `<div class="row2"><div class="f"><label for="pW">${tr("Larghezza")}</label><input id="pW" type="number" min="10" value="${o.w}"></div><div class="f"><label for="pH">${tr("Altezza")}</label><input id="pH" type="number" min="10" value="${o.h}"></div></div>`);
  if (o.type === "box")
    h += `
  <div class="f"><label for="pStyle">${tr("Sfondo")}</label><select id="pStyle"><optgroup label="${tr("Motivi")}">${STYLES.map(([v, t]) => `<option value="${v}"${o.style === v ? " selected" : ""}>${tr(t)}</option>`).join("")}</optgroup><optgroup label="${tr("Campi")}">${Object.entries(FIELDS).map(([v, F]) => `<option value="${v}"${o.style === v ? " selected" : ""}>${tr(F.name)}</option>`).join("")}</optgroup></select></div>${FIELDS[o.style] ? `<div class="f"><label for="pSize">${tr("Misure")}</label><select id="pSize"><option value="">${tr("Scegli…")}</option>${FIELDS[o.style].size.map(([n], i) => `<option value="${i}">${tr(n)}</option>`).join("")}</select></div>` : ""}
  <p class="empty" style="font-size:13px">${tr("Trascina i quadratini bianchi sui bordi per ridimensionare.")}</p>`;
  if (o.type === "ink")
    h += `<div class="row2"><div class="f"><label for="pInkC">${tr("Colore")}</label><input id="pInkC" type="color" value="${o.color}"></div><div class="f"><label for="pInkW">${tr("Spessore")}</label><input id="pInkW" type="number" min="1" max="30" step="1" value="${o.w}"></div></div><label class="chk"><input type="checkbox" id="pHead"${o.head ? " checked" : ""}> ${tr("Punta di freccia")}</label>`;
  if (o.type === "ball") {
    const s = o.att != null && st.items.find((x) => x.id === o.att);
    h += `<div class="f"><label for="pBall">${tr("Tipo di palla")}</label><select id="pBall">${BALLS.map(([v, t]) => `<option value="${v}"${o.kind === v ? " selected" : ""}>${tr(t)}</option>`).join("")}</select></div>` +
      (o.kind === "rugby" ? `<div class="f"><label for="pRot">${tr("Rotazione (°)")}</label><input id="pRot" type="number" step="15" value="${o.rot || 0}"></div>` : "") +
      `<div class="f"><label>${tr("Aggancio")}</label>${
        s
          ? `<p class="empty">${tr("Agganciata al dot {0}: lo segue quando lo sposti.", esc(trText(s.text)) || "")}</p><button class="btn sm" id="pDetach">${tr("Sgancia")}</button>`
          : `<button class="btn sm" id="pAttach"${st.items.some((x) => x.type === "seat") ? "" : " disabled"}>${tr("Aggancia al dot più vicino")}</button>`
      }</div>`;
  }
  if (o.type === "image")
    h += `<div class="row2"><div class="f"><label for="pW">${tr("Larghezza")}</label><input id="pW" type="number" min="10" value="${o.w}"></div><div class="f"><label for="pH">${tr("Altezza")}</label><input id="pH" type="number" min="10" value="${o.h}"></div></div>
  <div class="f"><label for="pOp">${tr("Opacità")}</label><input id="pOp" type="range" min="0.1" max="1" step="0.05" value="${o.op ?? 1}"></div>
  <label class="chk"><input type="checkbox" id="pLock"${o.lock ? " checked" : ""}> ${tr("Bloccata (non si sposta né si seleziona)")}</label>
  <button class="btn sm" id="pAr">${tr("Ripristina proporzioni")}</button>`;
  if (o.type === "arrow")
    h += `<div class="row2"><div class="f"><label for="pAst">${tr("Tratto")}</label><select id="pAst">${[
      ["pieno", "Piena"],
      ["tratteggio", "Tratteggiata"],
    ]
      .map(([v, t]) => `<option value="${v}"${o.style === v ? " selected" : ""}>${tr(t)}</option>`)
      .join("")}</select></div><div class="f"><label for="pAw">${tr("Spessore")}</label><input id="pAw" type="number" min="1" max="12" step="0.5" value="${arrowW(o)}"></div></div>
  <div class="row2"><div class="f"><label for="pBend">${tr("Curvatura")}</label><input id="pBend" type="number" step="5" value="${o.bend || 0}"></div><label class="chk"><input type="checkbox" id="pHead"${o.head !== false ? " checked" : ""}> ${tr("Punta di freccia")}</label></div>
  <p class="empty">${tr("Trascina i cerchietti bianchi alle estremità per cambiarla, quello al centro per curvarla.")}</p>`;
  h += `<div class="grp"><button class="btn" id="dup">${tr("Duplica")}</button><button class="btn del" id="del">${tr("Elimina")}</button></div>`;
  ins.innerHTML = h;
  const bind = (id, k, num) => {
    const e = $(id);
    if (!e) return;
    e.addEventListener("focus", () => {
      e._s = 0;
    });
    e.addEventListener("input", () => {
      if (!e._s) {
        snap();
        e._s = 1;
      }
      let v = e.type === "checkbox" ? e.checked : e.value;
      if (num) {
        v = parseFloat(v);
        if (isNaN(v)) return;
      }
      o[k] = v;
      if (k === "sec") lastSec = v;
      draw();
      save();
    });
  };
  bind("pText", "text");
  bind("pSec", "sec");
  bind("pX", "x", 1);
  bind("pY", "y", 1);
  bind("pChain", "chain");
  bind("pR", "r", 1);
  bind("pA", "anchor");
  bind("pW", "w", 1);
  bind("pH", "h", 1);
  bind("pStyle", "style");
  bind("pNm", "name");
  bind("pOp", "op", 1);
  bind("pAst", "style");
  bind("pLock", "lock");
  bind("pBall", "kind");
  bind("pInkC", "color");
  bind("pInkW", "w", 1);
  bind("pHead", "head");
  bind("pRot", "rot", 1);
  bind("pBend", "bend", 1);
  bind("pAw", "w", 1);
  bind("pSides", "sides", 1);
  $("pShape")?.addEventListener("change", (e) => {
    snap();
    const v = e.target.value;
    if (v === "rect") delete o.shape;
    else o.shape = v;
    if (v !== "poly") delete o.sides;
    if (evenBox(o)) o.h = o.w;
    draw();
    save();
    inspector();
  });
  $("pSide")?.addEventListener("input", (e) => {
    const v = parseFloat(e.target.value);
    if (!(v >= 10)) return;
    if (!e.target._s) {
      snap();
      e.target._s = 1;
    }
    o.w = o.h = v;
    draw();
    save();
  });
  $("pBall")?.addEventListener("change", inspector); // rotation only for the rugby ball
  for (const id of ["pAttach", "pDetach"]) if ($(id)) $(id).onclick = toggleHook;
  // a box that becomes a field starts at the regulation size, as wide as it was
  $("pStyle")?.addEventListener("change", () => {
    const z = FIELDS[o.style]?.size[0];
    if (z) {
      delete o.shape; // fields are rectangles
      delete o.sides;
      o.k = o.w / z[1];
      o.h = Math.round(z[2] * o.k);
      draw();
      save();
    }
    inspector();
  });
  $("pFill")?.addEventListener("change", (e) => {
    snap();
    o.bare = !e.target.checked || undefined;
    $("pFillC").disabled = !e.target.checked;
    draw();
    save();
  });
  $("pFillC")?.addEventListener("change", (e) => {
    const s = st.sections.find((x) => x.key === o.sec);
    if (!s) return;
    snap();
    s.color = e.target.value;
    renderSecs();
    draw();
    save();
  });
  // field size in metres: the scale stays, the box grows or shrinks
  for (const [id, key] of [["mW", "w"], ["mH", "h"]])
    $(id)?.addEventListener("change", (e) => {
      const v = parseFloat(e.target.value);
      if (!(v >= 1)) return;
      snap();
      o.k = kOf(o);
      o[key] = Math.round(v * o.k);
      draw();
      save();
    });
  if ($("pSize"))
    $("pSize").onchange = (e) => {
      const z = FIELDS[o.style].size[+e.target.value];
      if (!z) return;
      snap();
      o.k = o.w / z[1]; // keep the width on screen, the metres change
      o.h = Math.round(z[2] * o.k);
      render();
      save();
    };
  if ($("pLock")) $("pLock").addEventListener("change", () => (sel.clear(), render()));
  if ($("pAr"))
    $("pAr").onclick = () => {
      snap();
      o.h = Math.round(o.w * o.ar);
      render();
      save();
    };
  $("dup").onclick = duplicate;
  $("del").onclick = delSel;
  if ($("mvUp")) {
    $("mvUp").onclick = () => moveInChain(o, -1);
    $("mvDn").onclick = () => moveInChain(o, 1);
  }
}
function distribute() {
  const its = selItems();
  if (its.length < 3) return;
  snap();
  const xs = its.map((o) => o.x),
    ys = its.map((o) => o.y),
    horiz = Math.max(...xs) - Math.min(...xs) >= Math.max(...ys) - Math.min(...ys),
    k = horiz ? "x" : "y";
  its.sort((a, b) => a[k] - b[k]);
  const a = its[0][k],
    b = its[its.length - 1][k];
  its.forEach((o, i) => (o[k] = Math.round((a + ((b - a) * i) / (its.length - 1)) * 2) / 2));
  render();
  save();
}
function duplicate() {
  const its = selItems();
  if (!its.length) return;
  snap();
  sel = new Set();
  const map = {};
  its.forEach((o) => {
    const c = Object.assign({}, o, { id: uid++, x: o.x + 18, y: o.y + 18 });
    if (c.type === "arrow") Object.assign(c, { x2: o.x2 + 18, y2: o.y2 + 18 });
    st.items.push(c);
    sel.add(c.id);
    map[o.id] = c.id;
  });
  st.items.forEach((c) => {
    if (sel.has(c.id) && c.att != null) {
      if (map[c.att]) Object.assign(c, { att: map[c.att], sx: undefined });
      else delete c.att;
    }
  });
  render();
  save();
}
function moveInChain(o, d) {
  if (!o.chain) return;
  const idx = st.items
    .map((x, i) => i)
    .filter((i) => st.items[i].type === "seat" && st.items[i].chain === o.chain);
  const i = st.items.indexOf(o),
    p = idx.indexOf(i),
    q = p + d;
  if (q < 0 || q >= idx.length) return;
  snap();
  const j = idx[q];
  [st.items[i], st.items[j]] = [st.items[j], st.items[i]];
  render();
  save();
}
function delSel() {
  if (!sel.size) return;
  snap();
  st.items = st.items.filter((o) => !sel.has(o.id));
  sel.clear();
  render();
  save();
}

/* ---------- sections ---------- */
function renderSecs() {
  const used = new Set(st.items.map((o) => o.sec));
  $("secs").innerHTML = st.sections
    .map(
      (
        s,
        i,
      ) => `<div class="si${used.has(s.key) ? "" : " unused"}"><div class="sec"><input type="color" value="${s.color}" data-i="${i}" data-k="color" aria-label="${tr("Colore {0}", esc(s.name))}"><input type="text" value="${esc(trText(s.name))}" data-i="${i}" data-k="name" aria-label="${tr("Nome gruppo")}">${s.key === "neutro" ? "<span></span>" : `<button class="x" data-del="${i}" aria-label="${tr("Elimina {0}", esc(s.name))}" title="${tr("Elimina gruppo")}">×</button>`}</div>
  <div class="sec2" data-unused="${tr("non usato nel layout")}"><input type="text" value="${esc(trText(s.desc))}" data-i="${i}" data-k="desc" placeholder="${tr("Descrizione in legenda")}" aria-label="${tr("Descrizione")}"><label class="chk" title="${used.has(s.key) ? "" : tr("Nessun elemento usa questo gruppo: non compare in legenda")}"><input type="checkbox" data-i="${i}" data-k="legend"${s.legend ? " checked" : ""}> ${tr("legenda")}</label></div></div>`,
    )
    .join("");
}
$("secs").addEventListener("focusin", (e) => {
  e.target._s = 0;
});
$("secs").addEventListener("input", (e) => {
  const t = e.target,
    i = t.dataset.i;
  if (i == null) return;
  if (!t._s) {
    snap();
    t._s = 1;
  }
  const s = st.sections[+i];
  s[t.dataset.k] = t.type === "checkbox" ? t.checked : t.value;
  draw();
  save();
  if (t.dataset.k === "name") {
    const o = selItems();
    if (o.length)
      document.querySelectorAll("#pSec option,#mSec option").forEach((op) => {
        if (op.value === s.key) op.textContent = s.name;
      });
  }
});
$("secs").addEventListener("click", (e) => {
  const b = e.target.closest("[data-del]");
  if (!b) return;
  const s = st.sections[+b.dataset.del];
  snap();
  st.items.forEach((o) => {
    if (o.sec === s.key) o.sec = "neutro";
  });
  st.sections.splice(+b.dataset.del, 1);
  if (lastSec === s.key) lastSec = "neutro";
  renderSecs();
  render();
  save();
});
$("addSec").onclick = () => {
  snap();
  const used = new Set(st.sections.map((s) => s.color.toLowerCase()));
  const c = PRESET.find((p) => !used.has(p.toLowerCase())) || PRESET[st.sections.length % PRESET.length];
  const ni = st.sections.findIndex((s) => s.key === "neutro");
  const s = { key: "s" + Date.now().toString(36), name: "Nuovo gruppo", desc: "", color: c, legend: true };
  st.sections.splice(ni < 0 ? st.sections.length : ni, 0, s);
  renderSecs();
  render();
  save();
  const inp = $("secs").querySelector(`[data-k=name][data-i="${st.sections.indexOf(s)}"]`);
  inp.focus();
  inp.select();
};

/* ---------- view ---------- */
let V = { k: 1, cx: 340, cy: 240 },
  fitted = false;
function applyView() {
  const cw = board.clientWidth,
    ch = board.clientHeight;
  if (!cw || !ch) return;
  const w = cw / V.k,
    h = ch / V.k;
  svg.setAttribute("viewBox", `${V.cx - w / 2} ${V.cy - h / 2} ${w} ${h}`);
  $("zv").textContent = Math.round(V.k * 100) + "%";
  if (sel.size === 1 && !drag && !pan && !marq) draw();
}
function fit() {
  const cw = board.clientWidth,
    ch = board.clientHeight,
    P = paper();
  V.k = Math.max(0.3, Math.min(2, Math.min((cw - 32) / P.w, (ch - 80) / P.h)));
  V.cx = P.x + P.w / 2;
  V.cy = P.y + P.h / 2 + 24 / V.k;
  applyView();
  if (marq) draw();
}
function zoomAt(f, mx, my) {
  const cw = board.clientWidth,
    ch = board.clientHeight;
  if (mx == null) {
    mx = cw / 2;
    my = ch / 2;
  }
  const px = V.cx + (mx - cw / 2) / V.k,
    py = V.cy + (my - ch / 2) / V.k,
    k = Math.max(0.3, Math.min(8, V.k * f));
  V.cx = px - (mx - cw / 2) / k;
  V.cy = py - (my - ch / 2) / k;
  V.k = k;
  applyView();
}
board.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    const r = board.getBoundingClientRect(),
      mx = e.clientX - r.left,
      my = e.clientY - r.top;
    const mouse =
      e.deltaMode === 1 || (e.deltaX === 0 && Math.abs(e.deltaY) >= 50 && Number.isInteger(e.deltaY));
    if (e.ctrlKey || e.metaKey) zoomAt(Math.exp(-e.deltaY * 0.01), mx, my);
    else if (mouse && !e.shiftKey) zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, mx, my);
    else {
      const m = e.deltaMode === 1 ? 16 : 1,
        dx = e.shiftKey ? e.deltaY : e.deltaX,
        dy = e.shiftKey ? 0 : e.deltaY;
      V.cx += (dx * m) / V.k;
      V.cy += (dy * m) / V.k;
      applyView();
    }
  },
  { passive: false },
);
const ro = new ResizeObserver(() => {
  fitted ? applyView() : (fit(), (fitted = true));
});
ro.observe(board);
$("zIn").onclick = () => zoomAt(1.25);
$("zOut").onclick = () => zoomAt(0.8);
$("zFit").onclick = fit;
$("zv").onclick = () => zoomAt(1 / V.k);
board.addEventListener("contextmenu", (e) => e.preventDefault());

/* ---------- pointer ---------- */
function pt(e) {
  const p = svg.createSVGPoint();
  p.x = e.clientX;
  p.y = e.clientY;
  return p.matrixTransform(svg.getScreenCTM().inverse());
}
const grid = () => (+st.opt.snapN > 0 ? +st.opt.snapN : 5);
const sn = (v) => (st.opt.snap ? Math.round(v / grid()) * grid() : Math.round(v * 2) / 2);

// "Seleziona" toggle: multi-select without a keyboard (touch screens)
let multi = false;
$("multi").onclick = () => {
  multi = !multi;
  $("multi").setAttribute("aria-pressed", multi);
  svg.classList.toggle("selmode", multi);
};

// two-finger pinch: zoom around the midpoint and pan with it
const touches = new Map();
let pinch = null;
function touchMid() {
  const [a, b] = [...touches.values()],
    r = board.getBoundingClientRect();
  return { x: (a.x + b.x) / 2 - r.left, y: (a.y + b.y) / 2 - r.top, d: Math.hypot(a.x - b.x, a.y - b.y) || 1 };
}
function startPinch() {
  ink = null; // two fingers: zoom, not a stroke
  svg.querySelector("#liveInk")?.remove();
  if (pan) pan.moved = true; // a pan that turns into a pinch must not clear the selection
  endPtr(); // commit whatever the first finger was doing
  const m = touchMid();
  pinch = { m, k: V.k, wx: V.cx + (m.x - board.clientWidth / 2) / V.k, wy: V.cy + (m.y - board.clientHeight / 2) / V.k };
}
function movePinch() {
  const m = touchMid(),
    k = Math.max(0.3, Math.min(8, (pinch.k * m.d) / pinch.m.d));
  V.k = k;
  V.cx = pinch.wx - (m.x - board.clientWidth / 2) / k;
  V.cy = pinch.wy - (m.y - board.clientHeight / 2) / k;
  applyView();
}

svg.addEventListener("pointerdown", (e) => {
  if (e.pointerType === "touch") {
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (touches.size === 2) {
      startPinch();
      e.preventDefault();
      return;
    }
    if (pinch) return;
  }
  if (e.button === 1 || e.button === 2 || spaceDown) {
    pan = { x: e.clientX, y: e.clientY, cx: V.cx, cy: V.cy, moved: true };
    svg.setPointerCapture(e.pointerId);
    svg.classList.add("pan");
    e.preventDefault();
    return;
  }
  if (e.button !== 0) return;
  if (locked()) {
    if (pen && eraser) {
      erasing = { snapped: false };
      eraseAt(e);
    } else if (pen) {
      const p = pt(e);
      ink = { x0: p.x, y0: p.y, pts: [[0, 0]] };
    } else {
      pan = { x: e.clientX, y: e.clientY, cx: V.cx, cy: V.cy, moved: false };
      svg.classList.add("pan");
    }
    try {
      svg.setPointerCapture(e.pointerId);
    } catch (err) {}
    e.preventDefault();
    return;
  }
  const hd = e.target.closest(".hd");
  if (hd) {
    const o = selItems()[0];
    rsz = {
      o,
      h: hd.dataset.h,
      p0: pt(e),
      b: [o.x, o.y, o.w, o.h],
      moved: false,
      before: JSON.stringify(data()),
    };
    svg.setPointerCapture(e.pointerId);
    e.preventDefault();
    return;
  }
  const g = e.target.closest(".it"),
    p = pt(e);
  if (g) {
    const id = +g.dataset.id;
    if (e.shiftKey || e.ctrlKey || e.metaKey || multi) {
      sel.has(id) ? sel.delete(id) : sel.add(id);
      render();
      if (!sel.has(id)) return;
    } else if (!sel.has(id)) {
      sel = new Set([id]);
    }
    const o = byId(id);
    if (o) lastSec = o.sec;
    drag = {
      p0: p,
      orig: new Map(selItems().map((o) => [o.id, [o.x, o.y, o.x2, o.y2]])),
      moved: false,
      before: JSON.stringify(data()),
    };
    svg.setPointerCapture(e.pointerId);
    render();
    e.preventDefault();
    return;
  }
  if (!(e.ctrlKey || e.metaKey || multi)) {
    pan = { x: e.clientX, y: e.clientY, cx: V.cx, cy: V.cy, moved: false };
    svg.setPointerCapture(e.pointerId);
    svg.classList.add("pan");
    e.preventDefault();
    return;
  }
  const keep = e.shiftKey || multi; // in "Seleziona" mode a new box adds to the selection
  marq = { x0: p.x, y0: p.y, x1: p.x, y1: p.y, base: keep ? new Set(sel) : new Set(), moved: false };
  if (!keep) sel.clear();
  svg.setPointerCapture(e.pointerId);
  render();
  e.preventDefault();
});
svg.addEventListener("pointermove", (e) => {
  if (touches.has(e.pointerId)) touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pinch) {
    if (touches.size === 2) movePinch();
    return;
  }
  if (ink) {
    const p = pt(e),
      l = ink.pts.at(-1),
      q = [Math.round((p.x - ink.x0) * 2) / 2, Math.round((p.y - ink.y0) * 2) / 2];
    if (Math.hypot(q[0] - l[0], q[1] - l[1]) >= 2 / V.k) {
      ink.pts.push(q);
      liveInk();
    }
    return;
  }
  if (erasing) eraseAt(e);
  if (pen && eraser) eraseRing(e);
  if (erasing) return;
  if (!pan && !drag && !marq && !rsz) svg.classList.toggle("selmode", e.ctrlKey || e.metaKey || multi);
  if (pan) {
    if (Math.abs(e.clientX - pan.x) + Math.abs(e.clientY - pan.y) > 3) pan.moved = true;
    V.cx = pan.cx - (e.clientX - pan.x) / V.k;
    V.cy = pan.cy - (e.clientY - pan.y) / V.k;
    applyView();
    return;
  }
  if (rsz && rsz.o.type === "arrow") {
    const p = pt(e);
    if (rsz.h === "a1") [rsz.o.x, rsz.o.y] = [sn(p.x), sn(p.y)];
    else if (rsz.h === "a2") [rsz.o.x2, rsz.o.y2] = [sn(p.x), sn(p.y)];
    else {
      // middle handle: the curve's middle follows the pointer sideways (near the line it snaps straight)
      const g = arrowGeo({ ...rsz.o, bend: 0 }),
        b = 2 * ((p.x - g.mx) * g.nx + (p.y - g.my) * g.ny);
      rsz.o.bend = Math.abs(b) < 6 ? 0 : Math.round(b);
    }
    rsz.moved = true;
    draw();
    return;
  }
  if (rsz) {
    const p = pt(e),
      dx = p.x - rsz.p0.x,
      dy = p.y - rsz.p0.y,
      [x, y, w, h] = rsz.b,
      k = rsz.h,
      o = rsz.o;
    let L = x,
      T = y,
      Rr = x + w,
      Bt = y + h;
    if (k.includes("w")) L = Math.min(sn(x + dx), Rr - 10);
    if (k.includes("e")) Rr = Math.max(sn(x + w + dx), L + 10);
    if (k.includes("n")) T = Math.min(sn(y + dy), Bt - 10);
    if (k.includes("s")) Bt = Math.max(sn(y + h + dy), T + 10);
    o.x = L;
    o.y = T;
    o.w = Math.round((Rr - L) * 2) / 2;
    o.h = Math.round((Bt - T) * 2) / 2;
    if (evenBox(o)) {
      const s = k.length === 2 ? Math.max(o.w, o.h) : /[ew]/.test(k) ? o.w : o.h;
      if (k.includes("w")) o.x = Rr - s;
      if (k.includes("n")) o.y = Bt - s;
      o.w = o.h = s;
    }
    rsz.moved = true;
    draw();
    return;
  }
  if (drag) {
    const p = pt(e),
      dx = p.x - drag.p0.x,
      dy = p.y - drag.p0.y;
    if (!drag.moved && Math.hypot(dx, dy) * V.k < 3) return;
    drag.moved = true;
    drag.orig.forEach(([x, y, x2, y2], id) => {
      const o = byId(id);
      if (o) {
        o.x = sn(x + dx);
        o.y = sn(y + dy);
        if (o.type === "arrow") {
          o.x2 = sn(x2 + dx);
          o.y2 = sn(y2 + dy);
        }
      }
    });
    draw();
    return;
  }
  if (marq) {
    const p = pt(e);
    marq.x1 = p.x;
    marq.y1 = p.y;
    marq.moved = true;
    const x1 = Math.min(marq.x0, marq.x1),
      x2 = Math.max(marq.x0, marq.x1),
      y1 = Math.min(marq.y0, marq.y1),
      y2 = Math.max(marq.y0, marq.y1);
    sel = new Set(marq.base);
    st.items.forEach((o) => {
      const b = bb(o);
      if (!o.lock && b[0] < x2 && b[2] > x1 && b[1] < y2 && b[3] > y1) sel.add(o.id);
    });
    draw();
  }
});
function endPtr() {
  if (ink) {
    const s = ink;
    ink = null;
    svg.querySelector("#liveInk")?.remove();
    if (s.pts.length > 1) {
      snap();
      st.items.push({ id: uid++, type: "ink", sec: "neutro", text: "", x: s.x0, y: s.y0, pts: s.pts, color: penPref.c, w: penPref.w, ...(penPref.a && { head: true }) });
      save();
    }
    render();
    return;
  }
  if (erasing) {
    erasing = null;
    return;
  }
  if (pan) {
    svg.classList.remove("pan");
    const clear = !pan.moved && sel.size;
    pan = null;
    if (clear) {
      sel.clear();
      render();
    }
    return;
  }
  if (rsz) {
    if (rsz.moved) {
      hist.push(rsz.before);
      fut = [];
      save();
      inspector();
      btns();
    }
    rsz = null;
    return;
  }
  if (drag) {
    if (drag.moved) {
      hist.push(drag.before);
      fut = [];
      save();
      inspector();
      btns();
    }
    drag = null;
    return;
  }
  if (marq) {
    marq = null;
    render();
  }
}
function upPtr(e) {
  touches.delete(e.pointerId);
  if (pinch) {
    if (!touches.size) pinch = null; // wait until every finger is lifted
    return;
  }
  endPtr();
}
svg.addEventListener("pointerup", upPtr);
svg.addEventListener("pointercancel", upPtr);
svg.addEventListener("dblclick", (e) => {
  if (locked()) return;
  const g = e.target.closest(".it");
  if (g) {
    sel = new Set([+g.dataset.id]);
    render();
    const t = $("pText");
    if (t) {
      t.focus();
      t.select();
    }
    return;
  }
  const p = pt(e);
  addItem(S(st.sections.some((s) => s.key === lastSec) ? lastSec : "neutro", "", sn(p.x), sn(p.y), ""));
});

/* ---------- add / keys ---------- */
function addItem(o, focus = true) {
  snap();
  o.id = uid++;
  st.items.push(o);
  sel = new Set([o.id]);
  render();
  save();
  if (focus) {
    const t = $("pText");
    if (t) {
      t.focus();
      t.select();
    }
  }
}
const one = () => (sel.size === 1 ? selItems()[0] : null);
$("addSeat").onclick = () => {
  const c = one();
  addItem(
    S(
      c ? c.sec : lastSec,
      "1",
      c ? c.x + 24 : Math.round(V.cx),
      c ? c.y : Math.round(V.cy),
      c && c.type === "seat" ? c.chain : "",
    ),
  );
};
$("addLabel").onclick = () =>
  addItem(L(one()?.sec || lastSec, "Nuovo testo", Math.round(V.cx), Math.round(V.cy)));
$("addBox").onclick = () =>
  addItem(B("neutro", "Box", Math.round(V.cx - 60), Math.round(V.cy - 30), 120, 60));
$("addArrow").onclick = () => {
  const x = Math.round(V.cx),
    y = Math.round(V.cy);
  addItem({ type: "arrow", sec: one()?.sec || lastSec, text: "", x: x - 50, y, x2: x + 50, y2: y, style: "tratteggio" }, false);
};
const SHAPES = [
  ["rect", "Rettangolo"],
  ["square", "Quadrato"],
  ["circle", "Cerchio"],
  ["triangle", "Triangolo"],
  ["poly", "Poligono"],
];
const BALLS = [
  ["calcio", "Calcio"],
  ["basket", "Basket"],
  ["rugby", "Rugby"],
  ["hockey", "Disco (hockey)"],
  ["tondo", "Semplice"],
];
// the ball suggested by the field in the plan; with one dot selected it goes next to it (not hooked)
$("addBall").onclick = () => {
  const f = st.items.find((x) => x.type === "box" && FIELDS[x.style]),
    s = one(),
    o = { type: "ball", sec: "neutro", text: "", kind: f ? FIELDS[f.style].ball : "tondo", rot: 0, x: Math.round(V.cx), y: Math.round(V.cy) };
  if (s?.type === "seat") Object.assign(o, { x: s.x + s.r + 4, y: s.y + Math.round(s.r * 0.4) });
  addItem(o, false);
};
// hook / unhook the selected balls: to the selected dot if there is one, else to the nearest dot;
// the ball stays where it is and from then on moves with the dot
function toggleHook() {
  const its = selItems(),
    balls = its.filter((o) => o.type === "ball"),
    seats = st.items.filter((o) => o.type === "seat"),
    pick = its.find((o) => o.type === "seat");
  if (!balls.length || !seats.length) return;
  const off = balls.every((b) => b.att != null);
  snap();
  balls.forEach((b) => {
    if (off) return delete b.att;
    const d = (s) => Math.hypot(s.x - b.x, s.y - b.y),
      s = pick || [...seats].sort((p, q) => d(p) - d(q))[0];
    Object.assign(b, { att: s.id, dx: b.x - s.x, dy: b.y - s.y, sx: s.x, sy: s.y });
  });
  render();
  save();
}
function hookUI() {
  const balls = selItems().filter((o) => o.type === "ball"),
    on = balls.length > 0 && balls.every((b) => b.att != null),
    t = tr(on ? "Sgancia la palla (H)" : "Aggancia la palla (H)");
  $("hookBtn").disabled = !balls.length || !st.items.some((o) => o.type === "seat");
  $("hookBtn").setAttribute("aria-pressed", on);
  $("hookBtn").setAttribute("aria-label", t);
}
$("hookBtn").onclick = toggleHook;
$("unlockImg").onclick = () => {
  snap();
  sel = new Set(st.items.filter((o) => o.lock).map((o) => o.id));
  st.items.forEach((o) => (o.lock = false));
  render();
  save();
};
// background image: scaled down in the browser (max 1600 px) so it fits in local storage
$("addImg").onclick = () => $("imgFile").click();
$("imgFile").onchange = async (e) => {
  const f = e.target.files[0];
  e.target.value = "";
  if (!f) return;
  try {
    const { src, w, h } = await shrinkImage(f, 1600),
      P = paper(),
      k = Math.min(P.w / w, P.h / h),
      iw = Math.round(w * k),
      ih = Math.round(h * k);
    snap();
    const o = { id: uid++, type: "image", sec: "neutro", text: "", src, op: 0.6, lock: false, ar: h / w, w: iw, h: ih };
    o.x = Math.round(P.x + (P.w - iw) / 2);
    o.y = Math.round(P.y + (P.h - ih) / 2);
    st.items.unshift(o);
    sel = new Set([o.id]);
    render();
    save();
  } catch (err) {
    status(tr("Immagine non leggibile."));
  }
};
function shrinkImage(file, max) {
  return new Promise((res, rej) => {
    const u = URL.createObjectURL(file),
      img = new Image();
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight)),
        c = document.createElement("canvas");
      c.width = Math.round(img.naturalWidth * k);
      c.height = Math.round(img.naturalHeight * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(u);
      // PNG keeps transparency (plans, drawings); photos become JPEG, much smaller
      res({ src: c.toDataURL(file.type === "image/png" ? "image/png" : "image/jpeg", 0.85), w: c.width, h: c.height });
    };
    img.onerror = () => {
      URL.revokeObjectURL(u);
      rej();
    };
    img.src = u;
  });
}
$("undo").onclick = () => {
  if (!hist.length) return;
  fut.push(JSON.stringify(data()));
  restore(hist.pop());
};
$("redo").onclick = () => {
  if (!fut.length) return;
  hist.push(JSON.stringify(data()));
  restore(fut.pop());
};
/* ---------- new plan dialog ---------- */
// step 1 picks a category, step 2 lists its templates (sports come from fields.js)
const CATS = {
  orchestra: {
    name: "Orchestra",
    kind: "orchestra",
    secs: DEF_SECS,
    blank: ["orchestraBlank", "Solo direttore e pubblico"],
    tpls: [
      ["full", "Orchestra completa", "Fiati, archi, ritmica"],
      ["strings", "Solo archi", "A semicerchio"],
      ["winds", "Solo fiati", "Su tre file"],
      ["quartet", "Quartetto d'archi", "4 posti"],
    ],
  },
  eventi: {
    name: "Eventi",
    kind: "eventi",
    secs: EV_SECS,
    blank: ["ev_vuoto", "Solo i gruppi dei tavoli"],
    tpls: [
      ["ev_tondi8", "Tavoli rotondi da 8", "6 tavoli, 48 posti"],
      ["ev_tondi10", "Tavoli rotondi da 10", "6 tavoli, 60 posti"],
      ["ev_sposi", "Tavolo degli sposi", "E 6 tavoli da 8"],
      ["ev_imperiale", "Tavolo imperiale", "28 posti"],
      ["ev_platea", "Sala a platea", "Palco e 6 file da 12"],
    ],
  },
  ...SPORT_CATS,
};
const catOf = (k) => Object.values(CATS).find((c) => c.blank?.[0] === k || c.tpls.some((t) => t[0] === k));
const newDlg = $("newDlg");
// thumbnail of a template, drawn by the same code as the plan (legend off, own pattern ids)
function preview(k) {
  const keep = [st.items, st.opt.legend, st.sections];
  const c = catOf(k);
  st.sections = c?.secs() || st.sections;
  st.items = withIds(TEMPLATES[k]());
  withPref(c, st.items, st.sections, k);
  st.opt.legend = false;
  const P = paper(),
    h = svgMarkup(true, isLight()).replace(/pt-/g, `pv-${k}-`);
  [st.items, st.opt.legend, st.sections] = keep;
  return `<svg viewBox="${P.x} ${P.y} ${P.w} ${P.h}" aria-hidden="true" font-family="${FONT}">${h}</svg>`;
}
// New dialog: categories → variants (calcio a 11 / 7 / 5…) → templates; favourites on the first page
const store = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? d;
  } catch (e) {
    return d;
  }
};
const keep = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch (e) {}
};
// field colour chosen in the dialog, per sport: { on, color }
// a variant with its own colour (groups[i][2]) keeps its own preference
const grpOf = (C, k) => C.groups?.find((g) => g[1].some((t) => t[0] === k));
const fldKey = (C, G) => "dotty-fld-" + C.name + (G?.[2] ? "/" + G[0] : "");
const fldPref = (C, G) => store(fldKey(C, G), {});
const fldDef = (C, G) => G?.[2] || C.secs().find((s) => s.key === "campo").color;
function withPref(C, items, secs, k) {
  if (!C?.groups) return;
  const G = grpOf(C, k),
    p = fldPref(C, G),
    f = secs.find((s) => s.key === "campo");
  if (f) f.color = p.color || fldDef(C, G);
  if (p.on === false) items.forEach((o) => FIELDS[o.style] && (o.bare = true));
}
// where a template lives: [category key, group title or null, name, description]
function tplInfo(k) {
  for (const [c, C] of Object.entries(CATS))
    for (const [t, list] of C.groups || [[null, C.tpls]]) {
      const x = list.find((l) => l[0] === k);
      if (x) return [c, t, x[1], x[2]];
    }
}
const nModels = (n) => tr(n === 1 ? "{0} modello" : "{0} modelli", n);
function card(k, sub) {
  const [, t, n, d] = tplInfo(k),
    on = store("dotty-fav", []).includes(k);
  return `<div class="tplw"><button class="tpl" data-tpl="${k}"><span class="pv">${preview(k)}</span><b>${tr(n)}</b><small>${sub && t ? tr(t) + " · " : ""}${tr(d)}</small></button><button class="fav" data-fav="${k}" aria-pressed="${on}" title="${tr("Preferito")}" aria-label="${tr("Preferito")}">${on ? "★" : "☆"}</button></div>`;
}
let nav = {};
function showNew(c, g) {
  const C = CATS[c],
    G = C?.groups;
  if (G && G.length === 1) g = 0; // one variant only (hockey): straight to the templates
  nav = { c, g };
  $("newHome").hidden = !!C;
  $("newCat").hidden = !C;
  if (!C) {
    const f = store("dotty-fav", []).filter(tplInfo);
    $("favs").hidden = !f.length;
    $("favList").innerHTML = f.map((k) => card(k, true)).join("");
    return $("newHome").querySelector("[data-tpl], [data-cat]").focus();
  }
  $("catT").textContent = tr(C.name) + (G && G.length > 1 && g != null ? " · " + tr(G[g][0]) : "");
  $("fldPref").hidden = !G;
  if (G) {
    const V = g != null ? G[g] : null,
      p = fldPref(C, V);
    $("fldOn").checked = p.on !== false;
    $("fldCol").value = p.color || fldDef(C, V);
    $("fldCol").disabled = p.on === false;
  }
  $("catList").innerHTML =
    G && g == null
      ? `<div class="tpls">${G.map(([t, list], i) => `<button class="tpl" data-grp="${i}"><span class="pv">${preview(list[0][0])}</span><b>${tr(t)}</b><small>${nModels(list.length)}</small></button>`).join("")}</div>`
      : G
        ? `<div class="tpls">${G[g][1].map(([k]) => card(k)).join("")}</div>`
        : `<div class="tpls"><button class="tpl" data-tpl="${C.blank[0]}"><span class="pv new">+</span><b>${tr("+ Nuovo")}</b><small>${tr(C.blank[1])}</small></button>${C.tpls.map(([k]) => card(k)).join("")}</div>`;
  $("catList").querySelector("button").focus();
}
$("newBtn").onclick = () => {
  document.querySelectorAll("[data-n]").forEach((e) => {
    const G = CATS[e.dataset.n].groups;
    e.textContent = G && G.length > 1 ? G.map((g) => tr(g[0])).join(" · ") : nModels(CATS[e.dataset.n].tpls.length);
  });
  showNew(null);
  newDlg.showModal();
};
$("newBack").onclick = () => showNew(nav.g != null && CATS[nav.c].groups?.length > 1 ? nav.c : null);
$("newClose").onclick = () => newDlg.close();
for (const id of ["fldOn", "fldCol"])
  $(id).onchange = () => {
    const C = CATS[nav.c];
    keep(fldKey(C, nav.g != null ? C.groups?.[nav.g] : null), { on: $("fldOn").checked, color: $("fldCol").value });
    showNew(nav.c, nav.g);
  };
newDlg.addEventListener("click", (e) => {
  const fav = e.target.closest("[data-fav]"),
    grp = e.target.closest("[data-grp]"),
    cat = e.target.closest("[data-cat]"),
    b = e.target.closest("[data-tpl]");
  if (fav) {
    const k = fav.dataset.fav,
      f = store("dotty-fav", []),
      on = !f.includes(k);
    keep("dotty-fav", on ? [...f, k] : f.filter((x) => x !== k));
    fav.setAttribute("aria-pressed", on);
    fav.textContent = on ? "★" : "☆";
    if (!$("newHome").hidden) showNew(null);
  } else if (grp) showNew(nav.c, +grp.dataset.grp);
  else if (cat) showNew(cat.dataset.cat);
  else if (b) {
    loadTemplate(b.dataset.tpl);
    newDlg.close();
  } else if (e.target === newDlg) newDlg.close(); // click on the backdrop
});

document.addEventListener("keydown", (e) => {
  const mod = e.ctrlKey || e.metaKey,
    k = e.key.toLowerCase();
  if (newDlg.open) return; // <dialog> handles Escape itself
  if ($("pdlg").classList.contains("on")) {
    if (e.key === "Escape") $("pClose").click();
    return;
  }
  // save/open work everywhere, also while typing in a field
  if (mod && k === "s") {
    e.preventDefault();
    $("saveBtn").click();
    return;
  }
  if (mod && k === "o") {
    e.preventDefault();
    $("openBtn").click();
    return;
  }
  if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
  if (mod && k === "z") {
    e.preventDefault();
    e.shiftKey ? $("redo").click() : $("undo").click();
    return;
  }
  if (mod && k === "y") {
    e.preventDefault();
    $("redo").click();
    return;
  }
  if (e.key === "Escape" && pen) return stopPen();
  if (locked() && !(e.key === " " || "+=-0".includes(e.key) || e.key === "Escape")) return;
  if (mod && k === "a") {
    e.preventDefault();
    sel = new Set(st.items.filter((o) => !o.lock).map((o) => o.id));
    render();
    return;
  }
  if (mod && k === "d") {
    e.preventDefault();
    duplicate();
    return;
  }
  if (e.key === " ") {
    e.preventDefault();
    spaceDown = true;
    return;
  }
  if (e.key === "+" || e.key === "=") {
    zoomAt(1.25);
    return;
  }
  if (e.key === "-") {
    zoomAt(0.8);
    return;
  }
  if (e.key === "0") {
    fit();
    return;
  }
  if (e.key === "Escape") {
    sel.clear();
    render();
    return;
  }
  if (!sel.size) return;
  if (k === "h" && !mod) {
    toggleHook();
    return;
  }
  if (e.key === "Delete" || e.key === "Backspace") {
    e.preventDefault();
    delSel();
    return;
  }
  const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
  if (m) {
    e.preventDefault();
    const s = e.shiftKey ? 10 : 1;
    if (!e.repeat) snap();
    selItems().forEach((o) => {
      o.x += m[0] * s;
      o.y += m[1] * s;
      if (o.type === "arrow") {
        o.x2 += m[0] * s;
        o.y2 += m[1] * s;
      }
    });
    render();
    save();
  }
});
document.addEventListener(
  "keydown",
  (e) => {
    if (e.key === "Control" || e.key === "Meta") svg.classList.add("selmode");
  },
  true,
);
document.addEventListener("keyup", (e) => {
  if (e.key === " ") spaceDown = false;
  if (e.key === "Control" || e.key === "Meta") svg.classList.toggle("selmode", multi);
});
window.addEventListener("blur", () => {
  spaceDown = false;
  svg.classList.toggle("selmode", multi);
});

[
  ["optLines", "lines"],
  ["optSnap", "snap"],
  ["optLegend", "legend"],
].forEach(([id, k]) => {
  const e = $(id);
  e.checked = st.opt[k];
  e.onchange = () => {
    st.opt[k] = e.checked;
    legUI();
    draw();
    save();
  };
});
function legUI() {
  const m = st.opt.legMode;
  $("legOpts").classList.toggle("off", !st.opt.legend);
  $("legN").disabled = !(m === "cols" || m === "rows");
  $("legNl").textContent = tr(m === "rows" ? "Righe" : m === "cols" ? "Colonne" : "Quante");
}
$("snapN").value = grid();
$("snapN").oninput = (e) => {
  const v = parseFloat(e.target.value);
  if (v >= 1) {
    st.opt.snapN = v;
    draw();
    save();
  }
};
$("legPos").value = st.opt.legPos || "top";
$("legMode").value = st.opt.legMode || "auto";
$("legN").value = st.opt.legN || 2;
$("legPos").onchange = (e) => {
  st.opt.legPos = e.target.value;
  draw();
  save();
};
$("legMode").onchange = (e) => {
  st.opt.legMode = e.target.value;
  legUI();
  draw();
  save();
};
$("legN").oninput = (e) => {
  const v = parseInt(e.target.value);
  if (v >= 1) {
    st.opt.legN = v;
    draw();
    save();
  }
};
legUI();

/* ---------- export / import ---------- */
const FONT = "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const svgOut = (light = false, scale = 1) => {
  const P = paper();
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${P.x} ${P.y} ${P.w} ${P.h}" width="${Math.round(P.w * scale)}" height="${Math.round(P.h * scale)}" font-family="${FONT}">${svgMarkup(true, light)}</svg>`;
};
let statusTimer;
function status(t) {
  $("status").textContent = t;
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => ($("status").textContent = ""), 4000);
}
// say: where to report the result (status bar or dialog message)
function saveFile(name, blob, say) {
  const u = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = u;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 2000);
  say(tr("File scaricato: {0}", name));
}
function toPng(light, scale) {
  return new Promise((res, rej) => {
    const P = paper(),
      svgs = svgOut(light, scale),
      img = new Image(),
      u = URL.createObjectURL(new Blob([svgs], { type: "image/svg+xml" }));
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = Math.round(P.w * scale);
      c.height = Math.round(P.h * scale);
      const g = c.getContext("2d");
      g.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(u);
      c.toBlob((b) => (b ? res({ blob: b, canvas: c, P }) : rej()), "image/png");
    };
    img.onerror = () => {
      URL.revokeObjectURL(u);
      rej();
    };
    img.src = u;
  });
}
function makePdf(canvas, Wmm, Hmm, dark) {
  const pt = (v) => (v * 72) / 25.4,
    W = pt(Wmm),
    H = pt(Hmm),
    m = pt(10),
    k = Math.min((W - 2 * m) / canvas.width, (H - 2 * m) / canvas.height),
    iw = canvas.width * k,
    ih = canvas.height * k,
    x = (W - iw) / 2,
    y = (H - ih) / 2;
  const b64 = canvas.toDataURL("image/jpeg", 0.95).split(",")[1],
    bin = atob(b64),
    img = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) img[i] = bin.charCodeAt(i);
  const f = (n) => n.toFixed(2),
    enc = new TextEncoder(),
    parts = [],
    offs = [];
  let len = 0;
  const push = (p) => {
    const u = typeof p === "string" ? enc.encode(p) : p;
    parts.push(u);
    len += u.length;
  };
  const cs =
    (dark ? `0.106 0.106 0.106 rg 0 0 ${f(W)} ${f(H)} re f\n` : "") +
    `q ${f(iw)} 0 0 ${f(ih)} ${f(x)} ${f(y)} cm /Im0 Do Q\n`;
  push("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
  const obj = (n, body, stream) => {
    offs[n] = len;
    push(`${n} 0 obj\n${body}\n`);
    if (stream) {
      push("stream\n");
      push(stream);
      push("\nendstream\n");
    }
    push("endobj\n");
  };
  obj(1, "<< /Type /Catalog /Pages 2 0 R >>");
  obj(2, "<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
  obj(
    3,
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${f(W)} ${f(H)}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`,
  );
  obj(
    4,
    `<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.length} >>`,
    img,
  );
  const cb = enc.encode(cs);
  obj(5, `<< /Length ${cb.length} >>`, cb);
  const xref = len;
  let xr = "xref\n0 6\n0000000000 65535 f \n";
  for (let i = 1; i <= 5; i++) xr += String(offs[i]).padStart(10, "0") + " 00000 n \n";
  push(xr + `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return new Blob(parts, { type: "application/pdf" });
}
/* ---------- save / open a .json file ---------- */
$("saveBtn").onclick = () =>
  saveFile("dotty.json", new Blob([JSON.stringify(data(), null, 1)], { type: "application/json" }), status);
$("openBtn").onclick = () => $("file").click();
$("file").onchange = async (e) => {
  const f = e.target.files[0];
  e.target.value = ""; // so the same file can be opened again
  if (!f) return;
  status(importData(await f.text()) ? tr("Aperto: {0}", f.name) : tr("Questo file non è un layout di dotty."));
};
// only embedded raster images: no links to other sites, no SVG
const IMG_RE = /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/;
// validates untrusted file content before it replaces the plan; returns false if invalid
function importData(text) {
  try {
    const d = JSON.parse(text),
      a = Array.isArray(d) ? d : d.items;
    if (
      !Array.isArray(a) ||
      !a.every(
        (o) =>
          o &&
          ["seat", "label", "box", "arrow", "image", "ball", "ink"].includes(o.type) &&
          (o.type !== "ink" || (Array.isArray(o.pts) && o.pts.length > 1 && o.pts.length < 20000 && o.pts.every((p) => Array.isArray(p) && isFinite(p[0]) && isFinite(p[1])))) &&
          isFinite(o.x) &&
          isFinite(o.y) &&
          (o.type !== "image" || IMG_RE.test(o.src)),
      )
    )
      throw 0;
    const items = a.map((o) =>
      fixBox({
        ...o,
        text: String(o.text ?? ""),
        sec: String(o.sec || "neutro"),
        chain: String(o.chain ?? ""),
        x: +o.x,
        y: +o.y,
        r: +o.r || 10.5,
        w: +o.w || 100,
        h: +o.h || 50,
        anchor: ["start", "middle", "end"].includes(o.anchor) ? o.anchor : "middle",
        name: String(o.name ?? ""),
        x2: +o.x2 || 0,
        y2: +o.y2 || 0,
        op: Math.min(1, Math.max(0.05, +o.op || 1)),
        lock: !!o.lock,
        ar: +o.ar || 1,
        ...(+o.k > 0 && { k: +o.k }),
        ...(o.bare && { bare: true }),
        ...(o.type === "ink" && {
          pts: o.pts.map((p) => [+p[0], +p[1]]),
          color: /^#[0-9a-f]{6}$/i.test(o.color) ? o.color : "#EF9F27",
          w: Math.min(30, Math.max(1, +o.w || 4)),
          ...(o.head && { head: true }),
        }),
        ...(o.type === "box" && { shape: SHAPES.some(([v]) => v === o.shape && v !== "rect") ? o.shape : undefined, sides: o.shape === "poly" ? Math.min(12, Math.max(5, Math.round(+o.sides) || 6)) : undefined }),
        ...(o.type === "arrow" && { bend: Math.max(-5000, Math.min(5000, Math.round(+o.bend) || 0)), head: o.head !== false, w: arrowW({ w: +o.w }) }),
        ...(o.type === "ball" && {
          kind: ["calcio", "basket", "rugby", "hockey", "tondo"].includes(o.kind) ? o.kind : "tondo",
          rot: +o.rot || 0,
          // the dot it is hooked to, by position in the file
          att: Number.isInteger(o.att) && a[o.att]?.type === "seat" ? o.att : undefined,
          dx: +o.dx || 0,
          dy: +o.dy || 0,
          sx: undefined,
        }),
      }),
    );
    snap();
    loadData(Array.isArray(d) ? { items, sections: st.sections } : { items, sections: d.sections });
    sel.clear();
    renderSecs();
    render();
    save();
    fit();
    return true;
  } catch (e) {
    return false;
  }
}

const pdlg = $("pdlg"),
  pmsg = $("pmsg");
function pUI() {
  const f = $("pFmt").value;
  $("pResF").hidden = f !== "png";
  $("pPageF").hidden = f !== "pdf";
  const P = paper(),
    light = $("pBg").value === "light";
  $("pprev").innerHTML =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${P.x} ${P.y} ${P.w} ${P.h}" font-family="Inter, sans-serif">${svgMarkup(
      true,
      light,
    )
      .replace(/id="pt-/g, 'id="pv-')
      .replace(/url\(#pt-/g, "url(#pv-")}</svg>`;
}
["pFmt", "pBg"].forEach((id) => ($(id).onchange = pUI));
$("printBtn").onclick = () => {
  pmsg.textContent = "";
  $("pBg").value = isLight() ? "light" : "dark";
  pUI();
  pdlg.classList.add("on");
  $("pGo").focus();
};
$("pClose").onclick = () => {
  pdlg.classList.remove("on");
  $("printBtn").focus();
};
pdlg.addEventListener("click", (e) => {
  if (e.target === pdlg) $("pClose").click();
});
$("pGo").onclick = async () => {
  const f = $("pFmt").value,
    light = $("pBg").value === "light",
    say = (t) => (pmsg.textContent = t),
    base = ($("pName").value.trim() || "dotty").replace(/[^\p{L}\p{N} ._-]/gu, "");
  pmsg.textContent = tr("Preparazione…");
  try {
    if (f === "svg")
      return saveFile(base + ".svg", new Blob([svgOut(light)], { type: "image/svg+xml" }), say);
    if (f === "png") {
      const r = await toPng(light, +$("pRes").value);
      return saveFile(base + ".png", r.blob, say);
    }
    const r = await toPng(light, 3),
      P = r.P,
      pg = $("pPage").value,
      mm = 0.264583;
    let W, H;
    if (pg === "fit") {
      W = P.w * mm + 20;
      H = P.h * mm + 20;
    } else {
      const sz = { a4l: [297, 210], a4p: [210, 297], a3l: [420, 297] }[pg];
      W = sz[0];
      H = sz[1];
    }
    if (light) {
      const c2 = document.createElement("canvas");
      c2.width = r.canvas.width;
      c2.height = r.canvas.height;
      const g = c2.getContext("2d");
      g.fillStyle = "#fff";
      g.fillRect(0, 0, c2.width, c2.height);
      g.drawImage(r.canvas, 0, 0);
      r.canvas = c2;
    }
    return saveFile(base + ".pdf", makePdf(r.canvas, W, H, !light), say);
  } catch (e) {
    pmsg.textContent = tr("Esportazione non riuscita. Riprova o scegli un altro formato.");
  }
};
/* ---------- side panel tabs (last one remembered) ---------- */
function showTab(id) {
  document.querySelectorAll("[data-tab]").forEach((t) => {
    const on = t.dataset.tab === id;
    t.setAttribute("aria-selected", on);
    t.tabIndex = on ? 0 : -1;
    $(t.dataset.tab).hidden = !on;
  });
  try {
    localStorage.setItem("dotty-tab", id);
  } catch (e) {}
}
document.querySelectorAll("[data-tab]").forEach(
  (t) =>
    (t.onclick = () => {
      if (wide()) setWide(false);
      showTab(t.dataset.tab);
    }),
);
try {
  showTab($(localStorage.getItem("dotty-tab"))?.matches(".pn") ? localStorage.getItem("dotty-tab") : "pnSel");
} catch (e) {
  showTab("pnSel");
}
$("keysBtn").onclick = () => $("keysDlg").showModal();
$("keysClose").onclick = () => $("keysDlg").close();
/* ---------- language (key shared with the landing page) ---------- */
function langUI() {
  $("langBtn").innerHTML = LANGS.map((l) => (l === lang ? `<b>${l.toUpperCase()}</b>` : l.toUpperCase())).join(" · ");
}
$("langBtn").onclick = () => {
  setLang(LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length]);
  langUI();
  legUI();
  renderSecs();
  render();
};
applyI18n();
langUI();

/* ---------- theme (key shared with the landing page) ---------- */
$("theme").onclick = () => {
  root.dataset.theme = isLight() ? "dark" : "light";
  try {
    localStorage.setItem("dotty-theme", root.dataset.theme);
  } catch (e) {}
  draw();
};
matchMedia("(prefers-color-scheme: light)").addEventListener("change", draw);

renderSecs();
render();

/* ---------- lock, expanded plan, freehand drawing ---------- */
// locked: nothing can be selected, moved, added or deleted; the view still pans and zooms
function locked() {
  return !!st.opt.locked;
}
function lockUI() {
  const on = locked();
  $("lockBtn").setAttribute("aria-pressed", on);
  $("lockBtn").setAttribute("aria-label", tr(on ? "Sblocca il layout" : "Blocca il layout"));
  ["addSeat", "addLabel", "addBox", "addArrow", "addImg", "addBall"].forEach((id) => ($(id).disabled = on));
  svg.classList.toggle("locked", on);
}
function setLock(on) {
  st.opt.locked = on;
  if (on) sel.clear();
  render();
  save();
}
$("lockBtn").onclick = () => {
  if (pen) stopPen(); // unlocking ends the drawing
  setLock(!locked());
};
// expanded plan: the side panel shrinks to a rail with the tab icons
const wide = () => document.body.classList.contains("wide");
function setWide(on) {
  document.body.classList.toggle("wide", on);
  keep("dotty-wide", on);
  wideUI();
}
function wideUI() {
  $("wideBtn").setAttribute("aria-pressed", wide());
  $("wideBtn").setAttribute("aria-label", tr(wide() ? "Mostra il pannello" : "Espandi il layout"));
}
$("wideBtn").onclick = () => setWide(!wide());
setWide(store("dotty-wide", false));
// the pen locks and expands the plan; "Fine" (or Esc) puts both back as they were
const penPref = { w: 4, e: 10, ...store("dotty-pen", { c: "#EF9F27" }) };
let pen = null,
  ink = null,
  eraser = false,
  erasing = null;
function startPen() {
  pen = { locked: locked(), wide: wide() };
  st.opt.locked = true;
  sel.clear();
  setWide(true);
  $("drawBar").hidden = false;
  penUI();
  render();
}
function stopPen() {
  if (!pen) return;
  st.opt.locked = pen.locked;
  setWide(pen.wide);
  pen = null;
  eraser = false;
  $("drawBar").hidden = true;
  penUI();
  render();
  save();
}
function penUI() {
  $("penBtn").setAttribute("aria-pressed", !!pen);
  const sw = [...document.querySelectorAll("[data-c]")];
  sw.forEach((b) => b.setAttribute("aria-pressed", b.dataset.c === penPref.c));
  // "+": the last colour picked (penPref.x), selected while the pen uses it
  const pk = $("inkPickL");
  pk.classList.toggle("on", !sw.some((b) => b.dataset.c === penPref.c));
  pk.classList.toggle("set", !!penPref.x);
  if (penPref.x) pk.style.setProperty("--c", penPref.x), ($("inkPick").value = penPref.x);
  $("inkW").value = eraser ? penPref.e : penPref.w;
  $("inkW").setAttribute("aria-label", tr(eraser ? "Dimensione della gomma" : "Spessore"));
  $("inkErase").setAttribute("aria-pressed", eraser);
  $("inkArrow").setAttribute("aria-pressed", !!penPref.a);
  svg.classList.toggle("pen", !!pen);
  svg.classList.toggle("erase", eraser);
}
$("penBtn").onclick = () => (pen ? stopPen() : startPen());
$("inkDone").onclick = stopPen;
$("drawBar").addEventListener("click", (e) => {
  const c = e.target.closest("[data-c]");
  if (!c) return;
  penPref.c = c.dataset.c;
  eraser = false;
  keep("dotty-pen", penPref);
  penUI();
});
$("inkPick").oninput = (e) => {
  penPref.c = penPref.x = e.target.value;
  eraser = false;
  keep("dotty-pen", penPref);
  penUI();
};
// one slider: pen thickness, or eraser size while the eraser is on
$("inkW").oninput = (e) => {
  penPref[eraser ? "e" : "w"] = +e.target.value;
  keep("dotty-pen", penPref);
};
$("inkArrow").onclick = () => {
  penPref.a = !penPref.a;
  eraser = false;
  keep("dotty-pen", penPref);
  penUI();
};
$("inkErase").onclick = () => {
  eraser = !eraser;
  penUI();
};
$("inkClear").onclick = () => {
  if (!st.items.some((o) => o.type === "ink")) return;
  snap();
  st.items = st.items.filter((o) => o.type !== "ink");
  render();
  save();
};
// the stroke being drawn, shown without redrawing the whole plan
function liveInk() {
  let el = svg.querySelector("#liveInk");
  if (!el) {
    el = document.createElementNS("http://www.w3.org/2000/svg", "path");
    el.id = "liveInk";
    el.setAttribute("fill", "none");
    el.setAttribute("stroke-linecap", "round");
    el.setAttribute("stroke-linejoin", "round");
    svg.appendChild(el);
  }
  el.setAttribute("stroke", penPref.c);
  el.setAttribute("stroke-width", penPref.w);
  el.setAttribute("d", inkPath({ x: ink.x0, y: ink.y0, pts: ink.pts }));
}
// distance from point p to segment a-b
function segDist(p, a, b) {
  const dx = b[0] - a[0],
    dy = b[1] - a[1],
    t = Math.max(0, Math.min(1, ((p.x - a[0]) * dx + (p.y - a[1]) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(p.x - a[0] - t * dx, p.y - a[1] - t * dy);
}
// eraser: rubs out only the part of a stroke under its circle; what is left splits into separate
// strokes (the arrowhead stays with the piece that keeps the end). One undo step per gesture.
function eraseAt(e) {
  const p = pt(e),
    out = [];
  let hit = false;
  for (const o of st.items) {
    const q = o.type === "ink" && o.pts.map(([a, b]) => [o.x + a, o.y + b]),
      r = q && penPref.e + o.w / 2;
    if (!q || !q.some((a, i) => i && segDist(p, q[i - 1], a) <= r)) {
      out.push(o);
      continue;
    }
    hit = true;
    // fill long segments with points so the cut follows the circle, then keep the runs outside it
    const dense = [q[0]],
      step = Math.max(1, r / 3);
    for (let i = 1; i < q.length; i++) {
      const [a, b] = q[i - 1],
        [c, d] = q[i],
        n = Math.ceil(Math.hypot(c - a, d - b) / step);
      for (let j = 1; j <= n; j++) dense.push(j === n ? q[i] : [a + ((c - a) * j) / n, b + ((d - b) * j) / n]);
    }
    const runs = [[]],
      orig = new Set(q);
    dense.forEach((a) => (Math.hypot(a[0] - p.x, a[1] - p.y) <= r ? runs.at(-1).length && runs.push([]) : runs.at(-1).push(a)));
    let first = true;
    for (const run of runs) {
      if (run.length < 2) continue;
      const keepPts = run.filter((a, i) => orig.has(a) || i === 0 || i === run.length - 1), // only the cut ends are new: the curve keeps its shape
        piece = { ...o, id: first ? o.id : uid++, pts: keepPts.map(([a, b]) => [Math.round((a - o.x) * 2) / 2, Math.round((b - o.y) * 2) / 2]) };
      if (run.at(-1) !== dense.at(-1)) delete piece.head;
      out.push(piece);
      first = false;
    }
  }
  if (!hit) return;
  if (!erasing.snapped) {
    snap();
    erasing.snapped = true;
  }
  st.items = out;
  render();
  save();
}
// circle showing the eraser's size under the pointer
function eraseRing(e) {
  let c = svg.querySelector("#eraseRing");
  if (!c) {
    c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    c.id = "eraseRing";
    c.setAttribute("fill", "none");
    c.setAttribute("stroke", "#6ea8ff");
    c.setAttribute("pointer-events", "none");
    svg.appendChild(c);
  }
  const p = pt(e);
  c.setAttribute("cx", p.x);
  c.setAttribute("cy", p.y);
  c.setAttribute("r", penPref.e);
  c.setAttribute("stroke-width", 1.5 / V.k);
}
svg.addEventListener("pointerleave", () => svg.querySelector("#eraseRing")?.remove());
penUI();
lockUI();
// "Apri dotty" on the landing page (app/?new): an empty, unlocked layout with the New dialog open.
// The previous layout is one Undo away.
if (new URLSearchParams(location.search).has("new")) {
  history.replaceState(null, "", location.pathname);
  st.opt.locked = false;
  loadTemplate("empty");
  $("newBtn").click();
}
