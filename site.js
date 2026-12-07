// Landing page and manual: language (IT/EN) and theme, shared with the app through localStorage.
// Italian text is in the page, English in data-en (data-en-label for aria-label);
// whole blocks can be per language with data-lang="it" / "en".
const root = document.documentElement;

// ---- language
let lang = (() => {
  try {
    const l = localStorage.getItem("dotty-lang");
    if (l === "it" || l === "en") return l;
  } catch (e) {}
  return /^it\b/i.test(navigator.language) ? "it" : "en";
})();
function applyLang() {
  root.lang = lang;
  document.querySelectorAll("[data-en]").forEach((el) => {
    el.dataset.it ??= el.innerHTML;
    el.innerHTML = lang === "en" ? el.dataset.en : el.dataset.it;
  });
  document.querySelectorAll("[data-en-label]").forEach((el) => {
    el.dataset.itLabel ??= el.getAttribute("aria-label");
    el.setAttribute("aria-label", lang === "en" ? el.dataset.enLabel : el.dataset.itLabel);
  });
  document.querySelectorAll("#lang [data-l]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.l === lang));
  const t = document.querySelector("[data-title-en]");
  if (t) document.title = lang === "en" ? t.dataset.titleEn : t.dataset.titleIt;
  if (window.fitLogos) fitLogos();
  document.querySelectorAll("[data-lang]").forEach((el) => (el.hidden = el.dataset.lang !== lang));
  window.onLang?.();
}
document.getElementById("lang").onclick = (e) => {
  const b = e.target.closest("[data-l]");
  if (!b) return;
  lang = b.dataset.l;
  try {
    localStorage.setItem("dotty-lang", lang);
  } catch (err) {}
  applyLang();
};

// ---- theme: saved choice, else the system's
document.getElementById("theme").onclick = () => {
  const dark = root.dataset.theme ? root.dataset.theme === "dark" : !matchMedia("(prefers-color-scheme: light)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  try {
    localStorage.setItem("dotty-theme", root.dataset.theme);
  } catch (e) {}
};

applyLang();
