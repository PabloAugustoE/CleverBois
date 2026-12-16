/* ==========================================================================
   Hero Slider — Rotación cada 7s con cambio de diseño, color y mensaje
   ========================================================================== */

(function () {
  const DURATION_MS = 7000;

  const SLIDES = [
    {
      label: "01 · Historia y mente",
      theme: "slate",
      layout: "editorial-slate",
      eyebrow: "creative0 · Neuromarketing & Emoción",
      titleHTML:
        '¿TU MARCA ESTÁ CONTANDO <span class="hero__accent-word">LA HISTORIA</span> QUE ELIGE LA MENTE?',
      description:
        "Las personas deciden primero por emoción y justifican después con lógica. Ordenamos tu mensaje, diseño y pauta para reducir fricción y generar confianza real.",
      ctaLabel: "Hablar por WhatsApp",
      ctaHref:
        "https://wa.me/593960626748?text=Hola%20creative0%2C%20quiero%20revisar%20la%20historia%20y%20conversi%C3%B3n%20de%20mi%20marca.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
      imageAlt: "Claridad de mensaje y conexión emocional en creative0",
      metrics: [
        { value: "< 3 seg", label: "Para que entiendan qué haces" },
        { value: "100%", label: "Enfoque en claridad y confianza" },
        { value: "7 seg", label: "Ciclo visual de cada propuesta" },
      ],
    },
    {
      label: "02 · Menos fricción",
      theme: "white",
      layout: "clean-white-focus",
      eyebrow: "creative0 · Diseño que tranquiliza",
      titleHTML:
        'CUANDO EL CAMINO ES <span class="hero__accent-word">SIMPLE</span>, DECIDIR CUESTA MENOS',
      description:
        "Demasiadas opciones cansan al cerebro. Diseñamos recorridos claros, piezas visuales honestas y llamados directos para que el cliente sepa qué hacer sin dudar.",
      ctaLabel: "Pedir diagnóstico",
      ctaHref: "#contacto",
      image:
        "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1000&q=80",
      imageAlt: "Recorridos simples y sin fricción en diseño blanco minimalista",
      metrics: [
        { value: "0 dudar", label: "Mensajes directos sin tecnicismos" },
        { value: "Emoción + Dato", label: "Sensación cercana y criterio real" },
        { value: "Mobile First", label: "Listo en celular y escritorio" },
      ],
    },
    {
      label: "03 · Vínculo y acción",
      theme: "slate",
      layout: "minimal-lime-frame",
      eyebrow: "creative0 · Vínculo que convierte",
      titleHTML:
        'NO VENDAS SOLO UN PRODUCTO: <span class="hero__accent-word">RESUELVE UN DESEO</span>',
      description:
        "Conectamos el propósito de tu marca con lo que tu cliente necesita sentir para avanzar. Unimos contenido, embudos y automatización sin perder el trato humano.",
      ctaLabel: "Cotizar ahora",
      ctaHref:
        "https://wa.me/593960626748?text=Hola%20creative0%2C%20quiero%20cotizar%20una%20estrategia%20para%20mi%20marca.",
      image:
        "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1000&q=80",
      imageAlt: "Dirección creativa y conexión emocional con la marca",
      metrics: [
        { value: "6 áreas", label: "Soluciones integradas de marca" },
        { value: "5 seg", label: "Avance por etapa en método" },
        { value: "Directo", label: "Atención ágil por WhatsApp" },
      ],
    },
  ];

  const heroSection = document.getElementById("heroSection");
  const eyebrowEl = document.getElementById("heroEyebrow");
  const titleEl = document.getElementById("heroTitle");
  const descEl = document.getElementById("heroDescription");
  const ctaEl = document.getElementById("heroPrimaryCta");
  const metricsEl = document.getElementById("heroMetrics");
  const imageEl = document.getElementById("heroImage");
  const progressEl = document.getElementById("heroProgress");

  if (!heroSection || !titleEl || !progressEl) return;

  let currentIndex = 0;
  let timerId = null;

  function renderProgressItems() {
    progressEl.innerHTML = "";
    SLIDES.forEach((slide, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hero-progress__item";
      btn.setAttribute("aria-label", `Ir a slide ${idx + 1}: ${slide.label}`);

      const labelSpan = document.createElement("span");
      labelSpan.className = "hero-progress__label";
      labelSpan.textContent = slide.label;

      const trackSpan = document.createElement("span");
      trackSpan.className = "hero-progress__track";

      const fillSpan = document.createElement("span");
      fillSpan.className = "hero-progress__fill";

      trackSpan.appendChild(fillSpan);
      btn.appendChild(labelSpan);
      btn.appendChild(trackSpan);

      btn.addEventListener("click", () => {
        goToSlide(idx, true);
      });

      progressEl.appendChild(btn);
    });
  }

  function syncProgressStates(activeIdx) {
    const items = progressEl.querySelectorAll(".hero-progress__item");
    items.forEach((item, idx) => {
      item.classList.remove("is-active", "is-done");
      const fill = item.querySelector(".hero-progress__fill");
      if (fill) {
        fill.style.animation = "none";
        void fill.offsetWidth;
        fill.style.animation = "";
      }

      if (idx < activeIdx) {
        item.classList.add("is-done");
      } else if (idx === activeIdx) {
        item.classList.add("is-active");
      }
    });
  }

  function renderMetrics(metrics) {
    if (!metricsEl) return;
    metricsEl.innerHTML = metrics
      .map(
        (m) => `
        <div class="metric-item">
          <span class="metric-item__value">${m.value}</span>
          <span class="metric-item__label">${m.label}</span>
        </div>
      `
      )
      .join("");
  }

  function applySlide(index) {
    const slide = SLIDES[index];
    if (!slide) return;

    heroSection.classList.toggle("hero--white", slide.theme === "white");
    heroSection.setAttribute("data-layout", slide.layout);

    if (eyebrowEl) eyebrowEl.textContent = slide.eyebrow;
    titleEl.innerHTML = slide.titleHTML;
    if (descEl) descEl.textContent = slide.description;

    if (ctaEl) {
      ctaEl.textContent = slide.ctaLabel;
      ctaEl.setAttribute("href", slide.ctaHref);
      if (slide.ctaHref.startsWith("http")) {
        ctaEl.setAttribute("target", "_blank");
        ctaEl.setAttribute("rel", "noopener noreferrer");
      } else {
        ctaEl.removeAttribute("target");
        ctaEl.removeAttribute("rel");
      }
    }

    renderMetrics(slide.metrics);

    if (imageEl) {
      imageEl.style.opacity = "0.25";
      window.setTimeout(() => {
        imageEl.src = slide.image;
        imageEl.alt = slide.imageAlt;
        imageEl.style.opacity = "1";
      }, 130);
    }

    syncProgressStates(index);
  }

  function scheduleNext() {
    if (timerId) window.clearTimeout(timerId);
    timerId = window.setTimeout(() => {
      currentIndex = (currentIndex + 1) % SLIDES.length;
      applySlide(currentIndex);
      scheduleNext();
    }, DURATION_MS);
  }

  function goToSlide(index, resetTimer) {
    currentIndex = ((index % SLIDES.length) + SLIDES.length) % SLIDES.length;
    applySlide(currentIndex);
    if (resetTimer) {
      scheduleNext();
    }
  }

  renderProgressItems();
  applySlide(0);
  scheduleNext();
})();