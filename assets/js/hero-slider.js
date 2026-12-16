/* ==========================================================================
   Hero Slider JS — Cambio automático cada 3 segundos con barra de llenado
   ========================================================================== */

(function () {
  const SLIDE_DURATION_MS = 3000;

  const HERO_SLIDES = [
    {
      tabLabel: "01 · Performance",
      theme: "light",
      eyebrow: "Clever Bois · Adquisición Digital",
      titleBefore: "ESCALA VENTAS CON ",
      titleAccent: "PERFORMANCE",
      titleAfter: " PRECISO",
      description:
        "Campañas en Meta, Google y TikTok enfocadas en retorno real, pruebas creativas constantes y prospectos listos para comprar.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
      alt: "Panel de rendimiento y campañas de Clever Bois",
      primaryCta: {
        label: "Cotizar por WhatsApp",
        href: "https://wa.me/593960626748?text=Hola%20Clever%20Bois%2C%20quiero%20cotizar%20Performance%20%26%20Ads."
      },
      metrics: [
        { value: "360°", label: "Pauta, contenido y conversión" },
        { value: "3.0s", label: "Velocidad y claridad en mensaje" },
        { value: "24/7", label: "Seguimiento conectado a ventas" }
      ]
    },
    {
      tabLabel: "02 · Contenido & Video",
      theme: "dark",
      eyebrow: "Clever Bois · Creatividad que Retiene",
      titleBefore: "PIEZAS DE ALTO ",
      titleAccent: "IMPACTO",
      titleAfter: " EN CADA FEED",
      description:
        "Videos verticales, guiones directos y estética limpia pensados para detener el scroll y convertir atención en confianza.",
      image:
        "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1000&q=80",
      alt: "Producción audiovisual y contenido creativo de Clever Bois",
      primaryCta: {
        label: "Ver Contenido & Video",
        href: "pages/contenido-video.html"
      },
      metrics: [
        { value: "9:16", label: "Formatos nativos listos para pauta" },
        { value: "Hooks", label: "Aperturas diseñadas para retener" },
        { value: "Mensual", label: "Flujo constante de piezas" }
      ]
    },
    {
      tabLabel: "03 · Embudos & CRM",
      theme: "light",
      eyebrow: "Clever Bois · Conversión y Cierre",
      titleBefore: "DE CADA CLIC A ",
      titleAccent: "CLIENTES",
      titleAfter: " REALES",
      description:
        "Landing pages ágiles y automatización por WhatsApp y CRM para responder en segundos y ordenar cada oportunidad.",
      image:
        "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1000&q=80",
      alt: "Embudos de conversión y automatización de Clever Bois",
      primaryCta: {
        label: "Explorar Embudos & CRO",
        href: "pages/embudos-cro.html"
      },
      metrics: [
        { value: "< 10s", label: "Respuesta inicial automatizada" },
        { value: "CRO", label: "Páginas enfocadas en acción" },
        { value: "CRM", label: "Pipeline claro hasta el cierre" }
      ]
    }
  ];

  const heroSection = document.getElementById("heroSection");
  const eyebrowEl = document.getElementById("heroEyebrow");
  const titleEl = document.getElementById("heroTitle");
  const descEl = document.getElementById("heroDescription");
  const imgEl = document.getElementById("heroImage");
  const primaryCtaEl = document.getElementById("heroPrimaryCta");
  const metricsEl = document.getElementById("heroMetrics");
  const progressBarEl = document.getElementById("heroProgress");

  if (!heroSection || !titleEl || !descEl || !imgEl || !progressBarEl) return;

  let currentIndex = 0;
  let timerId = null;

  const progressButtons = HERO_SLIDES.map((slide, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "hero-progress__item";
    btn.setAttribute("aria-label", `Ir a diapositiva ${idx + 1}: ${slide.tabLabel}`);

    const label = document.createElement("span");
    label.className = "hero-progress__label";
    label.textContent = slide.tabLabel;

    const track = document.createElement("span");
    track.className = "hero-progress__track";

    const fill = document.createElement("span");
    fill.className = "hero-progress__fill";

    track.appendChild(fill);
    btn.appendChild(label);
    btn.appendChild(track);

    btn.addEventListener("click", () => {
      goToSlide(idx);
    });

    progressBarEl.appendChild(btn);
    return btn;
  });

  function restartFillAnimation(activeBtn) {
    // Fuerza el reinicio limpio de la animación CSS de 3000ms
    activeBtn.classList.remove("is-active");
    void activeBtn.offsetWidth;
    activeBtn.classList.add("is-active");
  }

  function renderSlide(index) {
    const slide = HERO_SLIDES[index];
    if (!slide) return;

    heroSection.classList.toggle("hero--dark", slide.theme === "dark");

    if (eyebrowEl) {
      eyebrowEl.textContent = slide.eyebrow;
    }

    titleEl.innerHTML = `${slide.titleBefore}<span class="hero__accent-word">${slide.titleAccent}</span>${slide.titleAfter}`;
    descEl.textContent = slide.description;

    imgEl.style.opacity = "0.25";
    imgEl.src = slide.image;
    imgEl.alt = slide.alt;
    imgEl.onload = () => {
      imgEl.style.opacity = "1";
    };

    if (primaryCtaEl && slide.primaryCta) {
      primaryCtaEl.textContent = slide.primaryCta.label;
      primaryCtaEl.href = slide.primaryCta.href;
    }

    if (metricsEl && Array.isArray(slide.metrics)) {
      metricsEl.innerHTML = "";
      slide.metrics.forEach((m) => {
        const box = document.createElement("div");
        const val = document.createElement("span");
        val.className = "metric-item__value";
        val.textContent = m.value;

        const lbl = document.createElement("span");
        lbl.className = "metric-item__label";
        lbl.textContent = m.label;

        box.appendChild(val);
        box.appendChild(lbl);
        metricsEl.appendChild(box);
      });
    }

    progressButtons.forEach((btn, idx) => {
      btn.classList.remove("is-active", "is-done");
      if (idx < index) {
        btn.classList.add("is-done");
      } else if (idx === index) {
        restartFillAnimation(btn);
      }
    });
  }

  function scheduleNext() {
    if (timerId) {
      window.clearTimeout(timerId);
    }
    timerId = window.setTimeout(() => {
      const nextIndex = (currentIndex + 1) % HERO_SLIDES.length;
      currentIndex = nextIndex;
      renderSlide(currentIndex);
      scheduleNext();
    }, SLIDE_DURATION_MS);
  }

  function goToSlide(index) {
    currentIndex = index % HERO_SLIDES.length;
    renderSlide(currentIndex);
    scheduleNext();
  }

  renderSlide(currentIndex);
  scheduleNext();
})();