(function () {
  const slides = [
    {
      kicker: "SITIOS WEB & EDICIÓN DE VIDEO",
      title: "UNA WEB CLARA, UN VIDEO QUE ATRAE",
      desc: "Creamos sitios web rápidos que guían sin dudas y editamos videos con ritmo visual que retienen la atención y generan confianza.",
      img: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1100&q=80",
      alt: "Diseño y creación de sitios web en creative0",
      badge: "@creative0 · Web y Video"
    },
    {
      kicker: "CREACIÓN DE SITIOS WEB · REMAX PRIME",
      title: "NAVEGACIÓN SIMPLE QUE CONVIERTE",
      desc: "Sitios web estructurados con claridad, carga ágil y contacto directo para que tus visitantes encuentren lo que buscan sin fricción.",
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1100&q=80",
      alt: "Estructura y diseño de sitios web para marcas y negocios",
      badge: "Sitios Web · Diseño y Desarrollo"
    },
    {
      kicker: "EDICIÓN DE VIDEO · CASA HERMANOS",
      title: "RITMO, CORTES Y COLOR QUE RETIENEN",
      desc: "Montaje de video con intención narrativa, transiciones limpias y ajuste visual para destacar en redes, web y presentaciones.",
      img: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1100&q=80",
      alt: "Edición de video, montaje y dirección visual en creative0",
      badge: "Edición de Video · Montaje"
    }
  ];

  const kickerEl = document.getElementById("galleryHeaderKicker");
  const titleEl = document.getElementById("galleryHeaderTitle");
  const descEl = document.getElementById("galleryHeaderDesc");
  const imgEl = document.getElementById("galleryHeaderImg");
  const badgeEl = document.getElementById("galleryHeaderBadge");
  const dots = Array.from(document.querySelectorAll(".gallery-dot"));

  if (kickerEl && titleEl && descEl && imgEl && dots.length) {
    let current = 0;

    function syncDots(activeIndex) {
      dots.forEach((dot, idx) => {
        const fill = dot.querySelector(".gallery-dot__fill");
        dot.classList.remove("is-active", "is-done");
        dot.setAttribute("aria-selected", idx === activeIndex ? "true" : "false");

        if (fill) {
          fill.style.animation = "none";
          void fill.offsetWidth;
          fill.style.animation = "";
        }

        if (idx < activeIndex) {
          dot.classList.add("is-done");
        } else if (idx === activeIndex) {
          dot.classList.add("is-active");
        }
      });
    }

    function applySlide(index) {
      current = ((index % slides.length) + slides.length) % slides.length;
      const item = slides[current];
      kickerEl.textContent = item.kicker;
      titleEl.textContent = item.title;
      descEl.textContent = item.desc;
      imgEl.style.opacity = "0.35";
      imgEl.src = item.img;
      imgEl.alt = item.alt;
      imgEl.onload = () => {
        imgEl.style.opacity = "1";
      };
      if (badgeEl) badgeEl.textContent = item.badge;
      syncDots(current);
    }

    syncDots(0);

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = Number(dot.dataset.slide || 0);
        applySlide(idx);
      });
    });

    setInterval(() => {
      applySlide(current + 1);
    }, 6000);
  }

  const previewMarquee = document.getElementById("portfolioPreviewMarquee");
  if (previewMarquee) {
    const previewCards = previewMarquee.querySelectorAll(".preview-card");
    previewCards.forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        const willPause = !card.classList.contains("is-selected");
        previewCards.forEach((c) => c.classList.remove("is-selected"));
        if (willPause) {
          card.classList.add("is-selected");
          previewMarquee.classList.add("is-paused");
        } else {
          previewMarquee.classList.remove("is-paused");
        }
      });
    });
  }

  const interactiveGlowItems = document.querySelectorAll(".client-logo-tile, .trust-logo-item");
  interactiveGlowItems.forEach((el) => {
    el.addEventListener("click", () => {
      const alreadyLit = el.classList.contains("is-lit");
      interactiveGlowItems.forEach((item) => item.classList.remove("is-lit"));
      if (!alreadyLit) {
        el.classList.add("is-lit");
      }
    });
  });
})();