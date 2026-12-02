// Phone navigation: opens and closes the full-screen menu.
(() => {
  const nav = document.getElementById("site-nav");
  const openBtn = document.querySelector("[data-nav-open]");
  const closeBtn = document.querySelector("[data-nav-close]");
  if (!nav || !openBtn || !closeBtn) return;

  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
    openBtn.setAttribute("aria-expanded", String(open));
    (open ? closeBtn : openBtn).focus();
  };

  openBtn.addEventListener("click", () => setOpen(true));
  closeBtn.addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) setOpen(false);
  });
  window.matchMedia("(min-width: 600px)").addEventListener("change", (e) => {
    if (e.matches && nav.classList.contains("is-open")) setOpen(false);
  });
})();
