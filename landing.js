// Landing page: the animated board, 22 dots that rearrange into three layouts (box 600x400).
// Needs site.js (lang).
const C = { blu: "#378ADD", rosso: "#E24B4A", verde: "#639922", arancio: "#EF9F27", viola: "#7F77DD" };

// ---- the three layouts
function arcRow(cx, cy, r, a0, a1, n) {
  return Array.from({ length: n }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / (n - 1)) * Math.PI) / 180;
    return [cx + r * Math.cos(a), cy - r * Math.sin(a)];
  });
}
const LINE = 'fill="none" stroke="currentColor" stroke-width="1.5"';
const FORMATIONS = [
  {
    name: { it: "Orchestra", en: "Orchestra" },
    dots: [
      ...arcRow(300, 330, 95, 165, 15, 6).map((p) => [...p, C.blu]),
      ...arcRow(300, 330, 160, 168, 12, 8).map((p, i) => [...p, i < 2 || i > 5 ? C.blu : C.verde]),
      ...arcRow(300, 330, 225, 165, 15, 8).map((p, i) => [...p, i < 2 ? C.arancio : i > 5 ? C.viola : C.rosso]),
    ],
    bg: (l) => `<rect x="252" y="342" width="96" height="40" rx="6" ${LINE}/><text x="300" y="366" text-anchor="middle" font-size="13" fill="currentColor">${l === "en" ? "Conductor" : "Direttore"}</text>`,
  },
  {
    name: { it: "Calcio", en: "Football" },
    dots: [[50, 200], [125, 80], [125, 160], [125, 240], [125, 320], [205, 80], [205, 160], [205, 240], [205, 320], [270, 160], [270, 240]]
      .map((p) => [...p, C.blu])
      .concat([[550, 200], [475, 80], [475, 160], [475, 240], [475, 320], [400, 110], [400, 200], [400, 290], [330, 100], [330, 200], [330, 300]].map((p) => [...p, C.rosso])),
    bg: () => `<rect x="20" y="20" width="560" height="360" rx="4" ${LINE}/><line x1="300" y1="20" x2="300" y2="380" ${LINE}/>
      <circle cx="300" cy="200" r="48" ${LINE}/><rect x="20" y="120" width="70" height="160" ${LINE}/><rect x="510" y="120" width="70" height="160" ${LINE}/>`,
  },
  {
    name: { it: "Basket", en: "Basketball" },
    dots: [[95, 200], [150, 105], [150, 295], [215, 160], [250, 250]]
      .map((p) => [...p, C.blu])
      .concat(
        [[125, 200], [175, 125], [175, 275], [235, 185], [210, 290]].map((p) => [...p, C.rosso]),
        Array.from({ length: 12 }, (_, i) => [90 + i * 38, 382, i < 6 ? C.blu : C.rosso]),
      ),
    bg: () => `<rect x="20" y="20" width="560" height="340" rx="4" ${LINE}/><line x1="300" y1="20" x2="300" y2="360" ${LINE}/>
      <circle cx="300" cy="190" r="40" ${LINE}/><rect x="20" y="130" width="120" height="120" ${LINE}/><rect x="460" y="130" width="120" height="120" ${LINE}/>
      <path d="M20 50 H60 A150 150 0 0 1 60 330 H20" ${LINE}/><path d="M580 50 H540 A150 150 0 0 0 540 330 H580" ${LINE}/>`,
  },
  {
    // scrum: two packs of 8 binding, blue backs staggered in depth (no flat line)
    name: { it: "Rugby", en: "Rugby" },
    dots: [[340, 176], [340, 200], [340, 224], [316, 188], [316, 212], [316, 164], [316, 236], [292, 200], [345, 250], [272, 272], [244, 302], [216, 332], [190, 364], [226, 62], [140, 232]]
      .map((p) => [...p, C.blu])
      .concat([[364, 176], [364, 200], [364, 224], [388, 188], [388, 212], [388, 164], [388, 236], [412, 200], [366, 140]].map((p) => [...p, C.rosso])),
    bg: () => `<rect x="20" y="20" width="560" height="360" rx="4" ${LINE}/><line x1="50" y1="20" x2="50" y2="380" ${LINE}/><line x1="550" y1="20" x2="550" y2="380" ${LINE}/>
      <line x1="160" y1="20" x2="160" y2="380" ${LINE}/><line x1="440" y1="20" x2="440" y2="380" ${LINE}/><line x1="300" y1="20" x2="300" y2="380" ${LINE}/>
      <line x1="250" y1="20" x2="250" y2="380" ${LINE} stroke-dasharray="8 8"/><line x1="350" y1="20" x2="350" y2="380" ${LINE} stroke-dasharray="8 8"/>
      <path d="M50 186 V214 M50 200 H40 M40 186 V214 M550 186 V214 M550 200 H560 M560 186 V214" ${LINE}/>`,
  },
  {
    // ice hockey face-off at centre ice, 6 a side with the goalies
    name: { it: "Hockey", en: "Hockey" },
    dots: [[285, 200], [285, 130], [285, 270], [210, 160], [210, 240], [82, 200]]
      .map((p) => [...p, C.blu])
      .concat([[315, 200], [315, 130], [315, 270], [390, 160], [390, 240], [518, 200]].map((p) => [...p, C.rosso])),
    bg: () => `<rect x="20" y="40" width="560" height="320" rx="80" ${LINE}/><line x1="300" y1="40" x2="300" y2="360" ${LINE}/>
      <line x1="225" y1="40" x2="225" y2="360" ${LINE}/><line x1="375" y1="40" x2="375" y2="360" ${LINE}/>
      <line x1="62" y1="52" x2="62" y2="348" ${LINE}/><line x1="538" y1="52" x2="538" y2="348" ${LINE}/>
      <circle cx="300" cy="200" r="40" ${LINE}/><circle cx="130" cy="125" r="34" ${LINE}/><circle cx="130" cy="275" r="34" ${LINE}/><circle cx="470" cy="125" r="34" ${LINE}/><circle cx="470" cy="275" r="34" ${LINE}/>
      <path d="M62 182 A18 18 0 0 1 62 218 M538 182 A18 18 0 0 0 538 218" ${LINE}/>`,
  },
];

// ---- animated board
const svg = document.getElementById("b"),
  tabs = document.getElementById("tabs"),
  NS = "http://www.w3.org/2000/svg",
  bg = document.createElementNS(NS, "g");
bg.setAttribute("class", "bg");
svg.append(bg);
// as many dots as the largest layout; layouts with fewer fade the rest out
const dots = Array.from({ length: Math.max(...FORMATIONS.map((f) => f.dots.length)) }, () => {
  const c = document.createElementNS(NS, "circle");
  c.setAttribute("r", 11);
  c.setAttribute("class", "dot");
  c.style.transition = "none"; // first layout appears in place, later ones glide
  svg.append(c);
  return c;
});
let cur = 0,
  timer;
function show(i) {
  const f = FORMATIONS[i];
  cur = i;
  bg.style.opacity = 0;
  setTimeout(() => {
    bg.innerHTML = f.bg(lang);
    bg.style.opacity = 1;
  }, 250);
  dots.forEach((c, k) => {
    const [x, y, col] = f.dots[k] || [];
    c.style.opacity = f.dots[k] ? 1 : 0;
    if (!f.dots[k]) return; // hidden dots stay where they were
    c.style.transform = `translate(${x}px, ${y}px)`;
    c.style.fill = col;
    c.style.transitionDelay = `${k * 18}ms`;
  });
  [...tabs.children].forEach((b, k) => b.setAttribute("aria-pressed", k === i));
}
FORMATIONS.forEach((f, i) => {
  const b = document.createElement("button");
  b.onclick = () => {
    clearInterval(timer);
    show(i);
  };
  tabs.append(b);
});
function names() {
  FORMATIONS.forEach((f, i) => (tabs.children[i].textContent = f.name[lang]));
}
window.onLang = () => {
  names();
  show(cur);
};
onLang();
requestAnimationFrame(() => requestAnimationFrame(() => dots.forEach((c) => (c.style.transition = ""))));
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) timer = setInterval(() => show((cur + 1) % FORMATIONS.length), 3200);
