/* Mobile navigation: keep the native details/summary disclosure and
   provide a clickable backdrop and keyboard dismissal. */
(() => {
  const menu = document.querySelector(".mobile-menu");
  if (!menu) return;

  const toggle = menu.querySelector(".nav-toggle");
  const backdrop = menu.querySelector(".mobile-menu-backdrop");
  if (!toggle || !backdrop) return;

  function closeMenu(restoreFocus = false) {
    if (!menu.open) return;
    menu.open = false;
    if (restoreFocus) toggle.focus({ preventScroll: true });
  }

  // Explicit handling also ensures a second tap closes the disclosure.
  toggle.addEventListener("click", (event) => {
    event.preventDefault();
    menu.open = !menu.open;
  });
  backdrop.addEventListener("click", () => closeMenu(true));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.open) {
      event.preventDefault();
      closeMenu(true);
    }
  });

  // Keyboard navigation that leaves the menu also dismisses it.
  document.addEventListener("focusin", (event) => {
    if (menu.open && !menu.contains(event.target)) closeMenu();
  });

  // Reset the mobile disclosure when switching to the desktop layout.
  const mobileViewport = window.matchMedia("(max-width: 720px)");
  const onViewportChange = (event) => {
    if (!event.matches) closeMenu();
  };
  if (typeof mobileViewport.addEventListener === "function") {
    mobileViewport.addEventListener("change", onViewportChange);
  } else if (typeof mobileViewport.addListener === "function") {
    mobileViewport.addListener(onViewportChange);
  }
})();
