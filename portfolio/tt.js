// Menü am Handy
const menuKnopf = document.querySelector(".menu-knopf");
function menu(auf) {
  document.documentElement.classList.toggle("menu-offen", auf);
  menuKnopf.setAttribute("aria-expanded", auf);
  menuKnopf.textContent = auf ? "close" : "menu";
}
menuKnopf.addEventListener("click", () => menu(menuKnopf.getAttribute("aria-expanded") !== "true"));
document.querySelector(".side").addEventListener("click", e => { if (e.target.closest("a")) menu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") menu(false); });

// Sprache: gespeicherte Wahl, sonst Browsersprache, sonst Englisch.
// Startseite (data-wechsel): wechselt alle 10 Sekunden, bis jemand eine Sprache wählt.
const texte = [...document.querySelectorAll(".lang")];
if (texte.length) {
  const knoepfe = [...document.querySelectorAll(".sprachwahl button")];
  const codes = knoepfe.map(k => k.dataset.lang);
  let jetzt, gewaehlt = null;
  try { gewaehlt = localStorage.getItem("sprache"); } catch (e) {}
  const zeige = code => {
    jetzt = codes.includes(code) ? code : "en";
    texte.forEach(t => t.classList.toggle("aktiv", t.lang === jetzt));
    knoepfe.forEach(k => k.setAttribute("aria-pressed", k.dataset.lang === jetzt));
    document.documentElement.lang = jetzt;
  };
  zeige(gewaehlt || (navigator.language || "en").slice(0, 2));
  knoepfe.forEach(k => k.addEventListener("click", () => {
    gewaehlt = k.dataset.lang; zeige(gewaehlt);
    try { localStorage.setItem("sprache", gewaehlt); } catch (e) {}
  }));
  if ("wechsel" in document.body.dataset) setInterval(() => {
    if (!gewaehlt) zeige(codes[(codes.indexOf(jetzt) + 1) % codes.length]);
  }, 10000);
}
