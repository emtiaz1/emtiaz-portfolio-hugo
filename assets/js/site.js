// Theme switch, mobile menu and current-section highlight.
const root = document.documentElement;
document.querySelector(".theme-toggle").addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
});

const menuButton = document.querySelector(".menu-toggle");
const menu = document.getElementById("menu");
function setMenu(open) {
  menuButton.setAttribute("aria-expanded", open);
  menu.classList.toggle("open", open);
}
menuButton.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); menuButton.focus(); }
});

const links = new Map([...menu.querySelectorAll('a[href^="#"]')].map((a) => [a.hash.slice(1), a]));
const seen = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    links.forEach((a) => a.removeAttribute("aria-current"));
    links.get(entry.target.id)?.setAttribute("aria-current", "true");
  }
}, { rootMargin: "-35% 0px -60% 0px" });
document.querySelectorAll("section[id]").forEach((s) => seen.observe(s));
