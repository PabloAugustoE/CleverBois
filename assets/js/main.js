/* ==========================================================================
   Main — Menú móvil, navegación suave y control de galería en creative0
   ========================================================================== */

(function () {
  const menuToggle = document.getElementById("menuToggle");
  const menuClose = document.getElementById("menuClose");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const autoGallery = document.getElementById("autoGallery");

  function openDrawer() {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.add("is-open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    if (menuClose) {
      menuClose.focus();
    }
  }

  function closeDrawer() {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    menuToggle.focus();
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", openDrawer);
  }

  if (menuClose) {
    menuClose.addEventListener("click", closeDrawer);
  }

  if (mobileDrawer) {
    mobileDrawer.addEventListener("click", (event) => {
      if (event.target === mobileDrawer) {
        closeDrawer();
      }
    });

    const drawerLinks = mobileDrawer.querySelectorAll("a.drawer-link");
    drawerLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("is-open");
        mobileDrawer.setAttribute("aria-hidden", "true");
        if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileDrawer && mobileDrawer.classList.contains("is-open")) {
      closeDrawer();
    }
  });

  if (autoGallery) {
    const track = autoGallery.querySelector(".auto-gallery__track");
    if (track) {
      autoGallery.addEventListener(
        "touchstart",
        () => {
          track.style.animationPlayState = "paused";
        },
        { passive: true }
      );

      autoGallery.addEventListener(
        "touchend",
        () => {
          window.setTimeout(() => {
            track.style.animationPlayState = "running";
          }, 1800);
        },
        { passive: true }
      );
    }
  }
})();