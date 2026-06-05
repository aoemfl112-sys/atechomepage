const toggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const header = document.querySelector(".header");
const btnTop = document.querySelector(".btn-top");

if (toggle && navLinks) {
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    navLinks.classList.toggle("is-open", !open);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("is-open");
    });
  });
}

window.addEventListener("scroll", () => {
  const y = window.scrollY;

  if (header) {
    header.classList.toggle("is-scrolled", y > 10);
  }

  if (btnTop) {
    btnTop.classList.toggle("is-visible", y > 400);
  }
});

if (btnTop) {
  btnTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
