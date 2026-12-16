/* ==========================================================================
   Main JS — Menú móvil y navegación general Clever Bois
   ========================================================================== */

(function () {
  const menuToggle = document.getElementById("menuToggle");
  const menuClose = document.getElementById("menuClose");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (!menuToggle || !mobileDrawer) return;

  function setDrawerState(isOpen) {
    mobileDrawer.classList.toggle("is-open", isOpen);
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";

    if (isOpen && menuClose) {
      menuClose.focus();
    } else if (!isOpen) {
      menuToggle.focus();
    }
  }

  menuToggle.addEventListener("click", () => {
    setDrawerState(true);
  });

  if (menuClose) {
    menuClose.addEventListener("click", () => {
      setDrawerState(false);
    });
  }

  mobileDrawer.addEventListener("click", (event) => {
    if (event.target === mobileDrawer) {
      setDrawerState(false);
    }
  });

  mobileDrawer.querySelectorAll("a.drawer-link").forEach((link) => {
    link.addEventListener("click", () => {
      setDrawerState(false);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileDrawer.classList.contains("is-open")) {
      setDrawerState(false);
    }
  });
})();