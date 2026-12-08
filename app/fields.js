// Sports: field drawings and templates.
// A field is a box whose style is a key of FIELDS. The box keeps its scale k (pixels per metre):
// its size in metres is w/k × h/k and every marking is drawn at its real size, so circles stay
// round and a smaller pitch gets the markings of its own format (11, 7 or 5 a side).
// Uses S(), B(), tr() from app.js / i18n.js at call time only.

// lines are opaque: app.js draws the whole field in one group at 75 % opacity, so crossings don't add up
const LINE = 'fill="none" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"';
const DASH = LINE + ' stroke-dasharray="4 4"';

// m(a, c) maps metres to plan coordinates: a = along the field (from a goal line), c = across it
const f1 = (v) => +v.toFixed(1);
const poly = (pts, st = LINE) => `<polyline points="${pts.map((p) => p.map(f1).join(",")).join(" ")}" ${st}/>`;
const seg = (m, a1, c1, a2, c2, st) => poly([m(a1, c1), m(a2, c2)], st);
const box = (m, a1, c1, a2, c2, st) => poly([m(a1, c1), m(a2, c1), m(a2, c2), m(a1, c2), m(a1, c1)], st);
// a box standing on the goal line or baseline: three sides, the fourth is the outer line
const open3 = (m, a, c1, c2) => poly([m(0, c1), m(a, c1), m(a, c2), m(0, c2)]);
// named curve, not arc: app.js already has a global arc() (classic scripts share one scope)
function curve(m, a, c, r, d0, d1, st) {
  const pts = [];
  for (let i = 0; i <= 32; i++) {
    const t = ((d0 + ((d1 - d0) * i) / 32) * Math.PI) / 180;
    pts.push(m(a + r * Math.cos(t), c + r * Math.sin(t)));
  }
  return poly(pts, st);
}
const spot = (m, a, c) => {
  const [x, y] = m(a, c);
  return `<circle cx="${f1(x)}" cy="${f1(y)}" r="1.6" fill="#fff"/>`;
};

// scale of a field box: stored by templates and "Misure"; older boxes fall back to the regulation length
const kOf = (o) => (o.k > 0 ? o.k : o.w / FIELDS[o.style].size[0][1]);
// lying (a → x, optionally from the right end) or upright (a → y, goal at the top)
const flat = (o, k, L, flip) => (a, c) => [o.x + (flip ? L - a : a) * k, o.y + c * k];
const upright = (o, k) => (a, c) => [o.x + c * k, o.y + a * k];
// outer lines: drawn half a stroke inside the box, so they lie wholly on the field
const edge = (m, A, C, k) => {
  const e = 0.65 / k;
  return box(m, e, e, A - e, C - e);
};

// football: format from the length of one half
const FOOT = {
  11: { area: [16.5, 40.32], small: [5.5, 18.32], spot: 11, circle: 9.15, goal: 7.32 },
  7: { area: [13, 26], small: [4, 12], spot: 9, circle: 6, goal: 6 },
  5: { spot: 6, spot2: 10, circle: 3, goal: 3 }, // futsal: the area is two quarter circles
};
const footFmt = (half) => FOOT[half >= 37.5 ? 11 : half >= 25 ? 7 : 5];
function footHalf(m, W, f) {
  const cc = W / 2,
    r = (a, w) => open3(m, a, cc - Math.min(w, W) / 2, cc + Math.min(w, W) / 2);
  // the goal sticks out of the field: filled with the field colour (currentColor) so it shows on any page
  let s = box(m, 0, cc - f.goal / 2, -2, cc + f.goal / 2, LINE.replace('fill="none"', 'fill="currentColor"')) + spot(m, f.spot, cc);
  if (f.area) {
    s += r(f.area[0], f.area[1]) + r(f.small[0], f.small[1]);
    // the "D": the part of the circle around the spot that lies outside the area
    if (f.area[0] - f.spot < f.circle) {
      const t = (Math.acos((f.area[0] - f.spot) / f.circle) * 180) / Math.PI;
      s += curve(m, f.spot, cc, f.circle, -t, t);
    }
  } else {
    // futsal: quarter circles of 6 m from each post, joined by a 3.16 m line
    s += curve(m, 0, cc - 1.58, 6, -90, 0) + seg(m, 6, cc - 1.58, 6, cc + 1.58) + curve(m, 0, cc + 1.58, 6, 0, 90);
    s += spot(m, f.spot2, cc);
  }
  return s;
}
// show league: 13 × 26 m area whose front line runs on to the touchlines, with its arc, 4 × 12 m goal area, spot at 9 m, 6 m goals; the grey zone is a 6 m band
// across the middle (substitution lanes) plus the 6.5 m centre circle
// drawn opaque inside a translucent group, so band and circle overlap without a lighter patch
const GREY = 'fill="#fff" stroke="none"',
  grey = (s) => `<g opacity="0.17">${s}</g>`; // inside the field's 75 % group
const T_SL = (Math.acos(4 / 6) * 180) / Math.PI;
function slHalf(m, W) {
  const cc = W / 2;
  return (
    box(m, 0, cc - 3, -2, cc + 3, LINE.replace('fill="none"', 'fill="currentColor"')) +
    // the area (26 m wide) with its front line running on to both touchlines
    seg(m, 13, 0, 13, W) +
    seg(m, 0, cc - Math.min(13, cc), 13, cc - Math.min(13, cc)) +
    seg(m, 0, cc + Math.min(13, cc), 13, cc + Math.min(13, cc)) +
    // goal area: as on 7-a-side pitches
    open3(m, 4, cc - Math.min(6, cc), cc + Math.min(6, cc)) +
    spot(m, 9, cc) +
    // the arc outside the area, 6 m from the spot (as on 7-a-side pitches)
    curve(m, 9, cc, 6, -T_SL, T_SL)
  );
}
// basketball (FIBA): measured from the baseline and the middle of the court
function basketHalf(m, W) {
  const cc = W / 2,
    side = Math.min(6.6, cc - 0.3), // three-point corners: 0.9 m from the sidelines on a 15 m court
    t = (Math.asin(side / 6.75) * 180) / Math.PI,
    straight = 1.575 + 6.75 * Math.cos((t * Math.PI) / 180);
  return (
    open3(m, 5.8, cc - 2.45, cc + 2.45) +
    curve(m, 5.8, cc, 1.8, 0, 360) +
    seg(m, 0, cc - side, straight, cc - side) +
    seg(m, 0, cc + side, straight, cc + side) +
    curve(m, 1.575, cc, 6.75, -t, t) +
    seg(m, 1.2, cc - 0.9, 1.2, cc + 0.9) +
    curve(m, 1.575, cc, 0.23, 0, 360)
  );
}
// ice hockey (IIHF): goal line 4 m from the boards, blue line at 3/8 of the length
function hockeyHalf(m, L, W) {
  const cc = W / 2,
    dx = W / 4;
  return (
    seg(m, 4, 1.3, 4, W - 1.3) +
    seg(m, L * 0.375, 0, L * 0.375, W) +
    curve(m, 4, cc, 1.8, -90, 90) +
    box(m, 4, cc - 0.9, 2.9, cc + 0.9) +
    curve(m, 10, cc - dx, 4.5, 0, 360) +
    curve(m, 10, cc + dx, 4.5, 0, 360)
  );
}
// rink outline: rounded corners of radius 8.5 m
// st: line style, or the fill of the rink; e: inset in metres (half a stroke, see edge())
function rink(m, L, W, st = LINE, e = 0) {
  const r = Math.min(8.5, W / 3, L / 3) - e,
    corner = (a, c, d0) =>
      Array.from({ length: 9 }, (_, i) => {
        const t = ((d0 + i * 11.25) * Math.PI) / 180;
        return m(a + r * Math.cos(t), c + r * Math.sin(t));
      }),
    p = r + e;
  return poly([...corner(p, p, 180), ...corner(L - p, p, 270), ...corner(L - p, W - p, 0), ...corner(p, W - p, 90), m(e, p)], st);
}

// name: shown in the box "Sfondo" menu; up: true if the box is drawn upright (a half field)
// size: presets [label, box width m, box height m] for "Misure", the first is the default
const FIELDS = {
  calcio: {
    name: "Campo da calcio",
    ball: "calcio",
    size: [["Calcio a 11 (105 × 68 m)", 105, 68], ["Calcio a 7 (60 × 40 m)", 60, 40], ["Calcio a 5 (40 × 20 m)", 40, 20]],
    draw(o) {
      const k = kOf(o),
        L = o.w / k,
        W = o.h / k,
        m = flat(o, k, L),
        f = footFmt(L / 2);
      return (
        edge(m, L, W, k) +
        seg(m, L / 2, 0, L / 2, W) +
        curve(m, L / 2, W / 2, f.circle, 0, 360) +
        spot(m, L / 2, W / 2) +
        footHalf(m, W, f) +
        footHalf(flat(o, k, L, true), W, f)
      );
    },
  },
  calcioMeta: {
    name: "Metà campo da calcio",
    ball: "calcio",
    up: true,
    size: [["Calcio a 11 (68 × 52,5 m)", 68, 52.5], ["Calcio a 7 (40 × 30 m)", 40, 30], ["Calcio a 5 (20 × 20 m)", 20, 20]],
    draw(o) {
      const k = kOf(o),
        W = o.w / k,
        D = o.h / k,
        m = upright(o, k),
        f = footFmt(D);
      return edge(m, D, W, k) + curve(m, D, W / 2, f.circle, 90, 270) + footHalf(m, W, f);
    },
  },
  showleague: {
    name: "Campo show league",
    ball: "calcio",
    size: [["Show league (55 × 35 m)", 55, 35], ["Grande (60 × 40 m)", 60, 40]],
    draw(o) {
      const k = kOf(o),
        L = o.w / k,
        W = o.h / k,
        m = flat(o, k, L);
      return (
        grey(box(m, L / 2 - 3, 0, L / 2 + 3, W, GREY) + curve(m, L / 2, W / 2, 6.5, 0, 360, GREY)) +
        edge(m, L, W, k) +
        seg(m, L / 2, 0, L / 2, W) +
        seg(m, L / 2 - 3, 0, L / 2 - 3, W) +
        seg(m, L / 2 + 3, 0, L / 2 + 3, W) +
        curve(m, L / 2, W / 2, 6.5, 0, 360) +
        spot(m, L / 2, W / 2) +
        slHalf(m, W) +
        slHalf(flat(o, k, L, true), W)
      );
    },
  },
  showleagueMeta: {
    name: "Metà campo show league",
    ball: "calcio",
    up: true,
    size: [["Show league (35 × 27,5 m)", 35, 27.5], ["Grande (40 × 30 m)", 40, 30]],
    draw(o) {
      const k = kOf(o),
        W = o.w / k,
        D = o.h / k,
        m = upright(o, k);
      return (
        grey(box(m, D - 3, 0, D, W, GREY) + curve(m, D, W / 2, 6.5, 90, 270, GREY)) +
        edge(m, D, W, k) +
        seg(m, D - 3, 0, D - 3, W) +
        curve(m, D, W / 2, 6.5, 90, 270) +
        slHalf(m, W)
      );
    },
  },
  basket: {
    name: "Campo da basket",
    ball: "basket",
    size: [["Regolamentare (28 × 15 m)", 28, 15]],
    draw(o) {
      const k = kOf(o),
        L = o.w / k,
        W = o.h / k,
        m = flat(o, k, L);
      return edge(m, L, W, k) + seg(m, L / 2, 0, L / 2, W) + curve(m, L / 2, W / 2, 1.8, 0, 360) + basketHalf(m, W) + basketHalf(flat(o, k, L, true), W);
    },
  },
  basketMeta: {
    name: "Metà campo da basket",
    ball: "basket",
    up: true,
    size: [["Regolamentare (15 × 14 m)", 15, 14], ["3x3 (15 × 11 m)", 15, 11]],
    draw(o) {
      const k = kOf(o),
        W = o.w / k,
        D = o.h / k,
        m = upright(o, k);
      // the 3x3 court (11 m deep) ends before the centre circle
      return edge(m, D, W, k) + (D >= 13 ? curve(m, D, W / 2, 1.8, 90, 270) : "") + basketHalf(m, W);
    },
  },
  rugby: {
    name: "Campo da rugby",
    ball: "rugby",
    size: [["Con aree di meta (120 × 70 m)", 120, 70]],
    draw(o) {
      const k = kOf(o),
        L = o.w / k,
        W = o.h / k,
        m = flat(o, k, L),
        g = Math.min(10, L / 12), // in-goal depth
        P = L - 2 * g, // field of play
        t22 = Math.min(22, P * 0.22),
        t10 = Math.min(10, P * 0.1),
        side = (c) => [c, W - c].filter((v) => v > 0 && v < W),
        posts = (a) => seg(m, a, W / 2 - 2.8, a, W / 2 + 2.8) + spot(m, a, W / 2 - 2.8) + spot(m, a, W / 2 + 2.8);
      return (
        edge(m, L, W, k) +
        [g, g + t22, L / 2, L - g - t22, L - g].map((a) => seg(m, a, 0, a, W)).join("") +
        [L / 2 - t10, L / 2 + t10].map((a) => seg(m, a, 0, a, W, DASH)).join("") +
        [...side(5), ...side(15)].map((c) => seg(m, g, c, L - g, c, DASH)).join("") +
        posts(g) +
        posts(L - g)
      );
    },
  },
  rugby13: {
    name: "Campo da rugby a 13",
    ball: "rugby",
    size: [["Rugby a 13 (112 × 68 m)", 112, 68]],
    draw(o) {
      const k = kOf(o),
        L = o.w / k,
        W = o.h / k,
        m = flat(o, k, L),
        g = Math.min(6, L / 18), // in-goal depth
        step = (L - 2 * g) / 10, // a line every 10 m from the try lines, 20 and 40 m marked solid
        posts = (a) => seg(m, a, W / 2 - 2.75, a, W / 2 + 2.75) + spot(m, a, W / 2 - 2.75) + spot(m, a, W / 2 + 2.75);
      return (
        edge(m, L, W, k) +
        Array.from({ length: 11 }, (_, i) => seg(m, g + i * step, 0, g + i * step, W, i % 2 && i !== 5 ? DASH : LINE)).join("") +
        posts(g) +
        posts(L - g)
      );
    },
  },
  touch: {
    name: "Campo da touch rugby",
    ball: "rugby",
    size: [["Touch (84 × 50 m)", 84, 50]],
    draw(o) {
      const k = kOf(o),
        L = o.w / k,
        W = o.h / k,
        m = flat(o, k, L),
        g = Math.min(7, L / 12); // in-goal depth
      return (
        edge(m, L, W, k) +
        [g, L / 2, L - g].map((a) => seg(m, a, 0, a, W)).join("") +
        [g + 10, g + 20, L - g - 20, L - g - 10].map((a) => seg(m, a, 0, a, W, DASH)).join("")
      );
    },
  },
  hockey: {
    name: "Pista da hockey su ghiaccio",
    ball: "hockey",
    size: [["Internazionale (60 × 30 m)", 60, 30], ["NHL (61 × 26 m)", 61, 26]],
    // the coloured ice follows the rounded corners instead of filling the whole box
    fill(o, a) {
      const k = kOf(o);
      return rink(flat(o, k, o.w / k), o.w / k, o.h / k, a);
    },
    draw(o) {
      const k = kOf(o),
        L = o.w / k,
        W = o.h / k,
        m = flat(o, k, L);
      return (
        rink(m, L, W, LINE, 0.65 / k) +
        seg(m, L / 2, 0, L / 2, W) +
        curve(m, L / 2, W / 2, 4.5, 0, 360) +
        hockeyHalf(m, L, W) +
        hockeyHalf(flat(o, k, L, true), L, W)
      );
    },
  },
};

/* ---------- templates ---------- */
// players from [a, c] metre positions; s = pixels per metre; map turns field metres into plan metres
const team = (sec, pts, s, map = (a, c) => [a, c], r = 11) =>
  pts.map(([a, c], i) => {
    const [x, y] = map(a, c);
    return S(sec, String(i + 1), Math.round(x * s * 2) / 2, Math.round(y * s * 2) / 2, "", r);
  });
// the ball: next to a player or free at [x, y] px; never hooked by default (the user hooks it in Focus)
const ballAt = (kind, x, y) => ({ type: "ball", sec: "neutro", text: "", kind, rot: 0, x, y });
const withBall = (items, kind, i, dx = items[i].r + 4, dy = Math.round(items[i].r * 0.4)) => {
  const s = items[i];
  return [...items, ballAt(kind, s.x + dx, s.y + dy)];
};
const field = (style, L, W, s) => ({ ...B("campo", "", 0, 0, L * s, W * s, style), k: s });

// football: team A attacks to the right; [a along 0-105, c across 0-68] scaled per pitch
const F11 = {
  "4-4-2": [[5, 34], [25, 10], [22, 26], [22, 42], [25, 58], [45, 10], [42, 26], [42, 42], [45, 58], [62, 26], [62, 42]],
  "4-3-3": [[5, 34], [25, 10], [22, 26], [22, 42], [25, 58], [40, 18], [38, 34], [40, 50], [62, 12], [65, 34], [62, 56]],
  "3-5-2": [[5, 34], [22, 18], [20, 34], [22, 50], [42, 6], [38, 22], [36, 34], [38, 46], [42, 62], [62, 26], [62, 42]],
};
const F7 = {
  "2-3-1": [[3, 20], [15, 12], [15, 28], [28, 7], [27, 20], [28, 33], [42, 20]],
  "3-2-1": [[3, 20], [14, 8], [13, 20], [14, 32], [28, 13], [28, 27], [42, 20]],
};
// show league (7 a side on 55 × 35 m, 6 m goals): defending in a 4-2 is the usual shape
const FSL = {
  "4-2": [[3, 17.5], [13, 5], [11, 13], [11, 22], [13, 30], [27, 11], [27, 24]],
  "3-2-1": [[3, 17.5], [12, 7], [11, 17.5], [12, 28], [22, 11], [22, 24], [33, 17.5]],
  "2-3-1": [[3, 17.5], [12, 11], [12, 24], [22, 5], [21, 17.5], [22, 30], [33, 17.5]],
};
const F5 = {
  "1-2-1": [[2, 10], [10, 10], [19, 4], [19, 16], [29, 10]],
  "2-2": [[2, 10], [11, 5], [11, 15], [25, 5], [25, 15]],
};
// basket half court seen from the baseline: [a from baseline 0-14, c across 0-15]
const BK_ATT = [[8.2, 7.5], [5.8, 2.2], [5.8, 12.8], [2, 4.2], [2, 10.8]];
const BK_MAN = BK_ATT.map(([a, c]) => [a + (1.575 - a) * 0.3, c + (7.5 - c) * 0.3]);
const BK_ZONE = [[5.5, 5], [5.5, 10], [2.2, 2.8], [1.6, 7.5], [2.2, 12.2]];
const BK3_ATT = [[8.5, 7.5], [4.5, 2.5], [4.5, 12.5]];
const BK3_DEF = BK3_ATT.map(([a, c]) => [a + (1.575 - a) * 0.3, c + (7.5 - c) * 0.3]);
// half court seen from the baseline: [a, c] → plan [c, a]
const bkHalf = (D, a, b) => [field("basketMeta", 15, D, 30), ...team("a", a, 30, (x, y) => [y, x]), ...(b ? team("b", b, 30, (x, y) => [y, x]) : [])];
const bkFull = (b) => [field("basket", 28, 15, 20), ...team("a", BK_ATT, 20, (a, c) => [28 - a, c]), ...(b ? team("b", BK_ATT.map(([a, c]) => [a + (1.575 - a) * 0.45, c + (7.5 - c) * 0.45]), 20, (a, c) => [28 - a, c]) : [])];

// football with opponents: both teams in their own half, as at kick-off
const footVs = (p, L, W) => {
  const k = (L / 2 - 4.5) / Math.max(...p.map((q) => q[0])),
    own = p.map(([a, c]) => [a * k, c]);
  return [own, own.map(([a, c]) => [L - a, W - c])];
};
const FOOT_FMT = [
  // [prefix, group title, formations, length, width, px/m, half pitch px/m, field styles]
  ["c11", "Calcio a 11", F11, 105, 68, 5, 6],
  ["c7", "Calcio a 7", F7, 60, 40, 8, 10],
  ["c5", "Calcio a 5", F5, 40, 20, 12, 15],
  ["sl", "Show league", FSL, 55, 35, 8, 10, ["showleague", "showleagueMeta"]],
];
// show league situations: [a, c] on 55 × 35 m, team A attacks to the right, both goalkeepers first;
// ball: index of the carrier among the items (0 = field, then team A, then team B) or [a, c] lying free
const SL = { L: 55, W: 35, s: 8 };
const SL_SITS = {
  // kick-off, symmetric about the centre spot (from the top: 1-2 for A, 2-1 for B): the goalkeeper wholly behind
  // the goal line, the player centred on it (half a dot in), both between the posts; the other five wait outside the
  // top touchline by the halfway line (substitution lanes) and come on one per side every minute
  start: [[[-1.5, 16.3], [0, 18.7], ...[25, 21.5, 18, 14.5, 11].map((a) => [a, -3])],
    [[56.5, 18.7], [55, 16.3], ...[30, 33.5, 37, 40.5, 44].map((a) => [a, -3])], [27.5, 17.5]],
  d3: [[[3, 17.5], [28, 9], [32, 25], [38, 15]], [[52.5, 17.5], [44, 13], [43, 23], [35, 19]], 3],
  d2: [[[3, 17.5], [30, 11], [36, 24]], [[52.5, 17.5], [43, 15], [40, 24]], 2],
  // 1 v 1: the goalkeepers may not leave their area
  d1: [[[3, 17.5], [36, 17.5]], [[52.5, 17.5], [41, 19]], 2],
  // everyone else off the pitch: the shooter has 5 seconds from the centre spot
  shoot: [[[27.5, 17.5]], [[52.5, 17.5]], 1],
  // spot at 9 m, all the others outside the area and the arc
  pen: [[[3, 17.5], [43.5, 17.5], [39, 8], [39, 27], [37, 14], [37, 21], [30, 17.5]],
    [[54.5, 17.5], [40, 4], [40, 12], [40, 23], [40, 31], [34, 10], [34, 25]], [46, 17.5]],
  // an opponent is out for 4 minutes (suspension card): 7 v 6
  pp: [[[5, 17.5], [22, 6], [20, 17.5], [22, 29], [33, 10], [35, 24], [42, 16]],
    [[52.5, 17.5], [44, 9], [46, 17], [44, 25], [38, 13], [38, 22]], 6],
};

// rugby: [a along the pitch incl. in-goal, c across]; team A attacks to the right.
// Dots are drawn smaller (r 8 px = 1.6 m) and kept at least 3.5 m apart, so set pieces stay readable.
const mir = (p, s) => p.map(([a, c]) => [s - a, c]);
const SCRUM15 = [[58, 31.5], [58, 35], [58, 38.5], [54.5, 33.25], [54.5, 36.75], [54.5, 29.5], [54.5, 40.5], [51, 35], [58, 27], [49, 25], [37, 5], [45, 18], [41, 11], [45, 62], [35, 40]];
const SCRUM7 = [[58, 31.5], [58, 35], [58, 38.5], [58, 27], [50, 25], [45, 18], [40, 10]];
const SCRUM13 = [[30, 34], [38, 56], [43, 46], [42, 14], [38, 8], [47, 22], [54.5, 26], [54.5, 30.5], [54.5, 34], [54.5, 37.5], [51, 32.25], [51, 35.75], [47.5, 34]];
const RUGBY = {
  15: {
    L: 120, W: 70, style: "rugby",
    sits: {
      kick: ["Calcio d'inizio",
        [[52, 44], [52, 50], [52, 56], [58, 41], [58, 47], [58, 53], [58, 59], [52, 38], [50, 30], [58, 35], [55, 6], [55, 24], [55, 15], [58, 65], [35, 35]],
        [[84, 44], [84, 52], [84, 60], [74, 44], [74, 52], [74, 60], [79, 40], [79, 48], [88, 35], [92, 28], [95, 8], [88, 20], [90, 13], [96, 64], [102, 35]], 10],
      scrum: ["Mischia", SCRUM15, mir(SCRUM15, 119.5), { p: 9, dx: 0, dy: -12 }],
      lineout: ["Rimessa laterale",
        [[58, 6], [60, 1.5], [58, 13], [58, 9.5], [58, 16.5], [58, 20], [58, 27], [58, 23.5], [55, 31], [50, 38], [30, 20], [46, 45], [42, 52], [38, 62], [30, 42]],
        [[62, 6], [64, 2], [62, 13], [62, 9.5], [62, 16.5], [62, 20], [62, 27], [62, 23.5], [65, 31], [72, 38], [88, 20], [76, 45], [80, 52], [84, 62], [92, 42]], { p: 2, dx: 0, dy: -12 }],
      ruck: ["Ruck",
        [[52, 26], [52, 21], [49, 23.5], [54.5, 37.5], [52, 46], [54.5, 32.5], [57.5, 35], [52, 51], [57, 40.5], [47, 40], [40, 12], [44, 46], [40, 53], [36, 61], [32, 35]],
        [[65.5, 30.5], [66, 25], [65.5, 39.5], [66, 45], [66, 50], [66, 20], [61.5, 35], [67, 55], [70, 35], [67, 14], [75, 4], [67, 61], [69, 8], [75, 66], [90, 35]], 9],
      // kick at goal: ball on the mark, team mates spread behind the kicker, opponents back around their posts
      pen: ["Calcio piazzato ai pali",
        [[66, 20], [70, 26], [64, 30], [60, 24], [58, 36], [68, 40], [72, 46], [62, 44], [76, 36], [82, 32], [55, 8], [70, 14], [64, 52], [60, 62], [52, 30]],
        [[112, 26], [114, 31], [112, 40], [116, 36], [115, 44], [111, 20], [113, 48], [117, 24], [106, 30], [105, 40], [114, 12], [108, 50], [109, 15], [110, 58], [118, 30]],
        [85, 30]],
    },
  },
  13: {
    L: 112, W: 68, style: "rugby13",
    sits: {
      kick: ["Calcio d'inizio",
        [[35, 34], [54, 64], [54, 58], [54, 26], [54, 18], [55, 34], [45, 34], [49, 38], [49, 30], [49, 46], [54, 40], [54, 46], [54, 52]],
        [[100, 34], [96, 60], [90, 52], [90, 16], [96, 8], [88, 40], [88, 28], [70, 40], [84, 34], [70, 48], [75, 36], [75, 52], [80, 44]], 6],
      ptb: ["Play-the-ball",
        [[30, 34], [37, 56], [41, 48], [42, 22], [38, 14], [45, 40], [46, 30], [50, 28], [52.5, 34], [50, 40], [56, 34], [49, 46], [46, 35]],
        [[90, 34], [67, 60], [66, 52], [66, 16], [67, 8], [70, 34], [75, 25], [66, 30], [75, 43], [66, 38], [66, 23], [66, 45], [59.5, 34]], { p: 11, dx: -5, dy: 12 }],
      scrum: ["Mischia", SCRUM13, mir(SCRUM13, 112.5), { p: 7, dx: 0, dy: -12 }],
      pen: ["Calcio piazzato ai pali",
        [[50, 34], [56, 60], [60, 48], [60, 20], [56, 8], [66, 40], [77.5, 32], [66, 26], [70, 34], [64, 32], [68, 18], [70, 46], [62, 40]],
        [[110, 30], [108, 58], [104, 46], [104, 20], [108, 10], [102, 38], [101, 28], [108, 25], [110, 36], [107, 41], [109, 48], [106, 15], [98, 34]],
        [80, 30]],
    },
  },
  // touch: 6 a side, no contact; 70 × 50 m plus 7 m in-goal at each end
  touch: {
    L: 84, W: 50, style: "touch", title: "Touch rugby",
    sits: {
      tap: ["Tap a centrocampo",
        [[38, 10], [38, 18], [42, 25], [38, 32], [38, 40], [32, 25]],
        [[52, 7], [52, 16], [52, 25], [52, 34], [52, 43], [60, 25]], 3],
      roll: ["Rollball",
        [[40, 4], [44, 12], [50, 25], [46.5, 25], [44, 38], [40, 46]],
        [[55.5, 7], [55.5, 16], [55.5, 25], [55.5, 34], [55.5, 43], [62, 25]], { p: 3, dx: -5, dy: 12 }],
    },
  },
  7: {
    L: 120, W: 70, style: "rugby",
    sits: {
      kick: ["Calcio d'inizio",
        [[58, 44], [58, 52], [58, 60], [52, 35], [58, 35], [58, 26], [58, 15]],
        [[74, 44], [74, 52], [79, 48], [84, 40], [88, 30], [88, 20], [100, 35]], 5],
      scrum: ["Mischia", SCRUM7, mir(SCRUM7, 119.5), { p: 4, dx: 0, dy: -12 }],
      lineout: ["Rimessa laterale",
        [[58, 6], [60, 1.5], [58, 9.5], [56, 16], [50, 24], [45, 32], [40, 42]],
        [[62, 6], [64, 2], [62, 9.5], [65, 16], [72, 24], [77, 32], [82, 42]], { p: 2, dx: 0, dy: -12 }],
      ruck: ["Ruck",
        [[57.5, 35], [54.5, 32.5], [52, 44], [57, 40.5], [48, 40], [44, 48], [40, 58]],
        [[61.5, 35], [65.5, 30.5], [65.5, 39.5], [66, 25], [66, 47], [66, 56], [75, 35]], 4],
      // sevens: the penalty is nearly always tapped and run; defenders still getting back
      pen: ["Punizione: tocco veloce",
        [[70, 28], [68, 40], [65, 33], [75, 35], [70, 46], [63, 52], [60, 20]],
        [[86, 30], [88, 37], [84, 42], [90, 24], [87, 50], [93, 58], [100, 35]],
        4],
    },
  },
};

// numeric keys would come out as 7, 13, 15
const RUGBY_ORDER = ["15", "13", "7", "touch"].map((n) => [n, RUGBY[n]]);

const SPORT_TEMPLATES = {
  ...Object.fromEntries(
    FOOT_FMT.flatMap(([p, , F, L, W, s, sh, [full, half] = ["calcio", "calcioMeta"]]) => [
      [p + "_vuoto", () => [field(full, L, W, s), ballAt("calcio", (L / 2) * s, (W / 2) * s)]],
      [p + "_meta", () => [field(half, W, L / 2, sh), ballAt("calcio", (W / 2) * sh, L * 0.3 * sh)]],
      ...Object.entries(F).flatMap(([k, pts]) => [
        [`${p}_${k}`, () => [field(full, L, W, s), ...team("a", pts, s), ballAt("calcio", (L / 2) * s, (W / 2) * s)]],
        [`${p}_${k}_vs`, () => [field(full, L, W, s), ...footVs(pts, L, W).flatMap((t, i) => team(i ? "b" : "a", t, s)), ballAt("calcio", (L / 2) * s, (W / 2) * s)]],
      ]),
    ]),
  ),
  ...Object.fromEntries(
    Object.entries(SL_SITS).map(([k, [a, b, c]]) => [`sl_${k}`, () => {
      const { L, W, s } = SL,
        items = [field("showleague", L, W, s), ...team("a", a, s), ...team("b", b, s)];
      // shootout: the run towards the goal
      if (k === "shoot") items.push({ type: "arrow", sec: "a", text: "", x: 30 * s, y: 17.5 * s, x2: 44 * s, y2: 17.5 * s, style: "tratteggio" });
      return Array.isArray(c) ? [...items, ballAt("calcio", c[0] * s, c[1] * s)] : withBall(items, "calcio", c);
    }]),
  ),
  bk5_full: () => [field("basket", 28, 15, 20), ballAt("basket", 14 * 20, 7.5 * 20)],
  bk5_half: () => [field("basketMeta", 15, 14, 30), ballAt("basket", 7.5 * 30, 8.2 * 30)],
  // the point guard (1) has the ball
  bk5_att: () => withBall(bkHalf(14, BK_ATT), "basket", 1),
  bk5_man: () => withBall(bkHalf(14, BK_ATT, BK_MAN), "basket", 1),
  bk5_zone: () => withBall(bkHalf(14, BK_ATT, BK_ZONE), "basket", 1),
  bk5_fullA: () => withBall(bkFull(false), "basket", 1),
  bk5_fullB: () => withBall(bkFull(true), "basket", 1),
  bk3_vuoto: () => [field("basketMeta", 15, 11, 30), ballAt("basket", 7.5 * 30, 8.5 * 30)],
  bk3_att: () => withBall(bkHalf(11, BK3_ATT), "basket", 1),
  bk3_vs: () => withBall(bkHalf(11, BK3_ATT, BK3_DEF), "basket", 1),
  ...Object.fromEntries(
    RUGBY_ORDER.flatMap(([n, R]) => [
      [`r${n}_vuoto`, () => [field(R.style, R.L, R.W, 5), ballAt("rugby", (R.L / 2) * 5, (R.W / 2) * 5)]],
      // ball: next to player number c or lying on the mark [a, c] for a kick at goal
      ...Object.entries(R.sits).flatMap(([k, [, a, b, c]]) => {
        const ball = (items) => Array.isArray(c)
            ? [...items, ballAt("rugby", c[0] * 5, c[1] * 5)]
            : c.p // placed by hand: over the head at a lineout, at the feet in a play-the-ball…
              ? withBall(items, "rugby", c.p, c.dx, c.dy)
              : withBall(items, "rugby", c, -12, 3); // behind the carrier, on their own side;
        return [
          [`r${n}_${k}`, () => ball([field(R.style, R.L, R.W, 5), ...team("a", a, 5, undefined, 8)])],
          [`r${n}_${k}_vs`, () => ball([field(R.style, R.L, R.W, 5), ...team("a", a, 5, undefined, 8), ...team("b", b, 5, undefined, 8)])],
        ];
      }),
    ]),
  ),
  hk_vuoto: () => [field("hockey", 60, 30, 9), ballAt("hockey", 30 * 9, 15 * 9)],
  ...(() => {
    const A = [[5, 15], [22, 9], [22, 21], [27, 7], [27.5, 15], [27, 23]],
      f = () => field("hockey", 60, 30, 9);
    const puck = ballAt("hockey", 30 * 9, 15 * 9);
    return { hk6_solo: () => [f(), ...team("a", A, 9), puck], hk6: () => [f(), ...team("a", A, 9), ...team("b", A, 9, (a, c) => [60 - a, c]), { ...puck }] };
  })(),
};

const sportSecs = (fieldName, color) => () => [
  { key: "a", name: "Squadra A", desc: "", color: "#378ADD", legend: true },
  { key: "b", name: "Squadra B", desc: "", color: "#E24B4A", legend: true },
  { key: "campo", name: fieldName, desc: "", color, legend: false },
  { key: "neutro", name: "Neutro", desc: "", color: "#888780", legend: false },
];
// categories of the "Nuovo" dialog: groups = [title, [[key, name, description], …]]; tpls = all of them
const SOLO = "Solo la squadra",
  VS = "Con avversari";
const pair = (k, name) => [[k, name, SOLO], [k + "_vs", name, VS]];
const sportCat = (name, field, color, groups) => ({ name, kind: "sport", secs: sportSecs(field, color), groups, tpls: groups.flatMap((g) => g[1]) });
const SPORT_CATS = {
  calcio: sportCat(
    "Calcio", "Campo", "#3f8a3a",
    // a third item is the variant's own field colour (show league: black, like the real pitch)
    FOOT_FMT.map(([p, t, F, L, W]) => [t, [
      [p + "_vuoto", "Campo vuoto", `${L} × ${W} m`],
      [p + "_meta", "Mezzo campo", "Per esercizi"],
      ...Object.keys(F).flatMap((k) => pair(`${p}_${k}`, k)),
      ...(p === "sl"
        ? [
            ["sl_start", "Inizio partita", "1 contro 1 con i portieri"],
            ["sl_d3", "Dado", "3 contro 3"],
            ["sl_d2", "Dado", "2 contro 2"],
            ["sl_d1", "Dado", "1 contro 1 con i portieri"],
            ["sl_shoot", "Shootout", "Dal centro, 5 secondi"],
            ["sl_pen", "Rigore", "Tutti fuori dall'area"],
            ["sl_pp", "Superiorità numerica", "7 contro 6"],
          ]
        : []),
    ], ...(p === "sl" ? ["#111111"] : [])]),
  ),
  basket: sportCat("Basket", "Parquet", "#c98a4b", [
    ["5 contro 5", [
      ["bk5_full", "Tutto campo", "Vuoto"],
      ["bk5_half", "Metà campo", "Vuota"],
      ["bk5_att", "Attacco a metà campo", SOLO],
      ["bk5_man", "Attacco a metà campo", "Contro difesa a uomo"],
      ["bk5_zone", "Attacco a metà campo", "Contro zona 2-3"],
      ["bk5_fullA", "Tutto campo", SOLO],
      ["bk5_fullB", "Tutto campo", VS],
    ]],
    ["3 contro 3", [["bk3_vuoto", "Campo 3x3", "15 × 11 m"], ["bk3_att", "Attacco", SOLO], ["bk3_vs", "Attacco", VS]]],
  ]),
  rugby: sportCat(
    "Rugby", "Campo", "#3f8a3a",
    RUGBY_ORDER.map(([n, R]) => [R.title || "Rugby a " + n, [
      [`r${n}_vuoto`, "Campo vuoto", `${R.L} × ${R.W} m`],
      ...Object.entries(R.sits).flatMap(([k, [name]]) => pair(`r${n}_${k}`, name)),
    ]]),
  ),
  hockey: sportCat("Hockey", "Ghiaccio", "#9cc6e4", [
    ["6 contro 6", [["hk_vuoto", "Pista vuota", "60 × 30 m"], ["hk6_solo", "Ingaggio a centro pista", SOLO], ["hk6", "Ingaggio a centro pista", VS]]],
  ]),
};
