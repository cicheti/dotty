// Manual: one chapter at a time (#id in the address), sidebar by group, previous/next, on-page index,
// search over titles and text. Language and theme come from site.js; contents from contenuti.js.
const L = () => (lang === "en" ? 1 : 0);
const byId = (id) => CHAPTERS.find((c) => c.id === id);
const plain = (html) => html.replace(/<[^>]+>|\{\{\w+\}\}/g, " ").replace(/\s+/g, " ");
const UI = {
  manual: ["Manuale", "Manual"],
  prev: ["← Precedente", "← Previous"],
  next: ["Successivo →", "Next →"],
  onPage: ["In questa pagina", "On this page"],
  search: ["Cerca nel manuale…", "Search the manual…"],
  none: ["Nessun risultato", "No results"],
};

function sidebar(filter = "") {
  const q = filter.trim().toLowerCase(),
    hit = (c) => !q || (c.t[L()] + " " + plain(c.b[L()])).toLowerCase().includes(q),
    cur = current().id;
  const html = GROUPS.map(([g, it, en]) => {
    const list = CHAPTERS.filter((c) => c.g === g && hit(c));
    let last = null;
    const link = (c) => `<a href="#${c.id}"${c.sub ? ' class="in"' : ""}${c.id === cur ? ' aria-current="page"' : ""}>${c.t[L()]}</a>`;
    // chapters with the same sub-heading sit together under it, indented
    return list.length
      ? `<h4>${[it, en][L()]}</h4>` +
          list
            .map((c) => {
              const head = c.sub && c.sub[0] !== last ? `<h5>${c.sub[L()]}</h5>` : "";
              last = c.sub?.[0] ?? null;
              return head + link(c);
            })
            .join("")
      : "";
  }).join("");
  document.getElementById("side").innerHTML = html || `<p class="none">${UI.none[L()]}</p>`;
}

function current() {
  return byId(location.hash.slice(1)) || CHAPTERS[0];
}

function show() {
  const c = current(),
    i = CHAPTERS.indexOf(c),
    g = GROUPS.find((x) => x[0] === c.g),
    art = document.getElementById("art");
  let body = c.b[L()].replace(/\{\{(\w+)\}\}/g, (_, k) => `<span class="ic" aria-hidden="true">${ICONS[k] || ""}</span>`);
  const pv = CHAPTERS[i - 1],
    nx = CHAPTERS[i + 1];
  art.innerHTML =
    `<div class="crumb">${UI.manual[L()]} › ${g[1 + L()]}${c.sub ? " › " + c.sub[L()] : ""}</div><h1>${c.t[L()]}</h1>` +
    body +
    `<div class="pn">${pv ? `<a href="#${pv.id}"><small>${UI.prev[L()]}</small>${pv.t[L()]}</a>` : "<span></span>"}${nx ? `<a href="#${nx.id}"><small>${UI.next[L()]}</small>${nx.t[L()]}</a>` : ""}</div>`;
  // links to other chapters written as <a data-title="id"> take that chapter's title
  art.querySelectorAll("a[data-title]").forEach((a) => (a.textContent = byId(a.dataset.title)?.t[L()] || a.dataset.title));
  // example cards: picture + title + group
  art.querySelectorAll("[data-cards]").forEach((box) => {
    box.innerHTML = box.dataset.cards
      .split(" ")
      .map((id) => byId(id))
      .map((x) => `<a href="#${x.id}"><svg data-ex="${x.ex || x.b[0].match(/data-ex="(\w+)"/)?.[1] || ""}"></svg><b>${x.t[L()]}</b><small>${x.sub ? x.sub[L()] : GROUPS.find((g) => g[0] === x.g)[1 + L()]}</small></a>`)
      .join("");
  });
  art.querySelectorAll("svg[data-ex]").forEach(EX.draw);
  // headings of this chapter, for the index on the right
  const hs = [...art.querySelectorAll("h2")];
  hs.forEach((h, k) => (h.id = c.id + "-" + k));
  document.getElementById("toc").innerHTML = hs.length > 1 ? `<b>${UI.onPage[L()]}</b>` + hs.map((h) => `<a href="#${h.id}" data-h>${h.textContent}</a>`).join("") : "";
  document.title = `${c.sub ? c.sub[L()] + ": " : ""}${c.t[L()]} — dotty`;
  sidebar(document.getElementById("q").value);
  document.getElementById("q").placeholder = UI.search[L()];
}

// in-page index links scroll without changing the chapter
document.getElementById("toc").addEventListener("click", (e) => {
  const a = e.target.closest("[data-h]");
  if (!a) return;
  e.preventDefault();
  document.getElementById(a.getAttribute("href").slice(1))?.scrollIntoView({ behavior: "smooth" });
});
addEventListener("hashchange", () => {
  if (!byId(location.hash.slice(1))) return; // an in-page anchor
  show();
  scrollTo(0, 0);
});
document.getElementById("q").addEventListener("input", (e) => sidebar(e.target.value));
addEventListener("keydown", (e) => {
  if (e.key === "/" && document.activeElement.tagName !== "INPUT") {
    e.preventDefault();
    document.getElementById("q").focus();
  }
});
window.onLang = show;
show();
