const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Închide" : "Meniu";
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "Meniu";
    });
  });
}

const page = document.body.dataset.page;
document.querySelectorAll(".site-nav a").forEach((link) => {
  if (link.dataset.page === page) link.setAttribute("aria-current", "page");
});
