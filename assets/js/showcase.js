/* ==========================================================================
   Showcase — Pestañas de metodología con avance automático cada 5 segundos
   ========================================================================== */

(function () {
  const AUTO_INTERVAL_MS = 5000;

  const STAGES = {
    diagnostico: {
      title: "¿Qué siente y qué duda tiene tu cliente antes de decir sí?",
      description:
        "Revisamos cómo hablas hoy de tu marca, qué promesas se entienden a la primera y dónde se pierde el interés antes de contactar o comprar.",
      bullets: [
        "Lectura de fricción emocional y claridad de propuesta",
        "Revisión de canales, mensajes y puntos de contacto",
        "Prioridades simples para actuar desde la primera semana",
      ],
      image:
        "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1000&q=80",
      imageAlt: "Etapa 01 de conexión y diagnóstico en creative0",
    },
    lanzamiento: {
      title: "Mensajes claros, piezas visuales y recorridos sin tropiezos",
      description:
        "Traducimos la estrategia en anuncios, páginas y contenidos directos que hablan el idioma de quien te lee y le facilitan dar el siguiente paso.",
      bullets: [
        "Titulares y ganchos centrados en deseos y alivio de dudas",
        "Diseño limpio en pizarra, blanco o acento eléctrico según el bloque",
        "Conexión directa a WhatsApp, formularios o seguimiento ordenado",
      ],
      image:
        "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1000&q=80",
      imageAlt: "Etapa 02 de mensaje y puesta en marcha en creative0",
    },
    escalamiento: {
      title: "Ajustamos con señales reales sin perder el trato humano",
      description:
        "Observamos qué conecta más, qué preguntas se repiten y dónde conviene invertir más o frenar para crecer con calma y control.",
      bullets: [
        "Lectura sencilla de respuestas, clics y oportunidades reales",
        "Refinamiento continuo de mensajes y piezas creativas",
        "Acompañamiento cercano para sostener el ritmo de crecimiento",
      ],
      image:
        "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1000&q=80",
      imageAlt: "Etapa 03 de escala con sentido en creative0",
    },
  };

  const tabList = document.querySelectorAll('[role="tab"][data-stage]');
  const titleEl = document.getElementById("showcaseTitle");
  const descEl = document.getElementById("showcaseDescription");
  const bulletsEl = document.getElementById("showcaseBullets");
  const imageEl = document.getElementById("showcaseImage");
  const timerFillEl = document.getElementById("stageTimerFill");
  const showcaseSection = document.getElementById("destacado");

  if (!tabList.length || !titleEl) return;

  const keys = Array.from(tabList).map((tab) => tab.dataset.stage);
  let activeIndex = 0;
  let intervalId = null;
  let isPaused = false;

  function restartTimerBar() {
    if (!timerFillEl) return;
    timerFillEl.classList.remove("is-running");
    timerFillEl.style.animation = "none";
    void timerFillEl.offsetWidth;
    timerFillEl.style.animation = "";
    if (!isPaused) {
      timerFillEl.classList.add("is-running");
    }
  }

  function renderStage(stageKey) {
    const data = STAGES[stageKey];
    if (!data) return;

    titleEl.textContent = data.title;
    if (descEl) descEl.textContent = data.description;

    if (bulletsEl) {
      bulletsEl.innerHTML = data.bullets.map((item) => `<li>${item}</li>`).join("");
    }

    if (imageEl) {
      imageEl.style.opacity = "0.35";
      window.setTimeout(() => {
        imageEl.src = data.image;
        imageEl.alt = data.imageAlt;
        imageEl.style.opacity = "1";
      }, 120);
    }
  }

  function selectStage(index, resetCycle) {
    activeIndex = ((index % keys.length) + keys.length) % keys.length;
    const targetKey = keys[activeIndex];

    tabList.forEach((tab, idx) => {
      tab.setAttribute("aria-selected", idx === activeIndex ? "true" : "false");
    });

    renderStage(targetKey);
    restartTimerBar();

    if (resetCycle) {
      startAutoCycle();
    }
  }

  function startAutoCycle() {
    if (intervalId) window.clearInterval(intervalId);
    if (isPaused) return;

    intervalId = window.setInterval(() => {
      selectStage(activeIndex + 1, false);
    }, AUTO_INTERVAL_MS);
  }

  tabList.forEach((tab, idx) => {
    tab.addEventListener("click", () => {
      selectStage(idx, true);
    });
  });

  if (showcaseSection) {
    showcaseSection.addEventListener("mouseenter", () => {
      isPaused = true;
      if (intervalId) window.clearInterval(intervalId);
      if (timerFillEl) {
        timerFillEl.style.animationPlayState = "paused";
      }
    });

    showcaseSection.addEventListener("mouseleave", () => {
      isPaused = false;
      if (timerFillEl) {
        timerFillEl.style.animationPlayState = "running";
      }
      startAutoCycle();
    });
  }

  selectStage(0, false);
  startAutoCycle();
})();