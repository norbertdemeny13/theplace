const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");

if (toggle && nav) {
  const closeMenu = (focusToggle) => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "Meniu";
    if (focusToggle) toggle.focus();
  };

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Închide" : "Meniu";
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => closeMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !nav.classList.contains("is-open")) return;
    closeMenu(true);
  });
}

const page = document.body.dataset.page;
document.querySelectorAll(".site-nav a").forEach((link) => {
  if (link.dataset.page === page) link.setAttribute("aria-current", "page");
});

if (page === "home") {
  document.querySelector(".brand")?.setAttribute("aria-current", "page");
}

const config = window.THE_PLACE || {};

if (config.registrationUrl) {
  document.querySelectorAll("[data-register]").forEach((link) => {
    link.href = config.registrationUrl;
    if (/^https?:/i.test(config.registrationUrl)) {
      link.target = "_blank";
      link.rel = "noopener";
    }
  });
  document.querySelectorAll("[data-register-form]").forEach((link) => {
    link.hidden = false;
    link.href = config.registrationUrl;
    if (/^https?:/i.test(config.registrationUrl)) {
      link.target = "_blank";
      link.rel = "noopener";
    }
  });
}

document.querySelectorAll("[data-weekly-note]").forEach((el) => {
  if (config.weeklyNote) el.textContent = config.weeklyNote;
});

document.querySelectorAll(".faq details").forEach((item) => {
  const summary = item.querySelector("summary");
  if (!summary) return;
  const sync = () => summary.setAttribute("aria-expanded", String(item.open));
  sync();
  item.addEventListener("toggle", sync);
});

document.querySelectorAll("[data-themes]").forEach((list) => {
  if (!Array.isArray(config.themes) || !config.themes.length) return;
  list.replaceChildren(
    ...config.themes.map((theme) => {
      const item = document.createElement("li");
      item.textContent = theme;
      return item;
    })
  );
});
