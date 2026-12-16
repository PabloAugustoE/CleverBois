/* ==========================================================================
   Showcase JS — Pestañas interactivas de metodología Clever Bois
   ========================================================================== */

(function () {
  const STAGES = {
    diagnostico: {
      title: "Auditoría de embudo, oferta y rentabilidad unitaria — Clever Bois",
      description:
        "En Clever Bois analizamos tus canales actuales, mensajes comerciales y puntos de fuga para construir un plan de acción con prioridades claras desde la primera semana.",
      image:
        "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1000&q=80",
      alt: "Diagnóstico estratégico y auditoría de embudo en Clever Bois",
      bullets: [
        "Revisión técnica de medición, eventos y atribución por canal",
        "Análisis de oferta, competencia y ángulos creativos",
        "Proyección de presupuesto y metas por etapa"
      ]
    },
    lanzamiento: {
      title: "Ejecución coordinada de campañas, piezas y páginas de conversión",
      description:
        "Activamos tus anuncios, piezas creativas, embudos y flujos de seguimiento con una estructura limpia lista para recibir y calificar prospectos.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
      alt: "Lanzamiento de campañas y embudos en Clever Bois",
      bullets: [
        "Configuración de campañas en Meta, Google o TikTok según objetivo",
        "Publicación de landing pages, guiones y piezas adaptadas al formato",
        "Conexión con CRM, WhatsApp y seguimiento automatizado"
      ]
    },
    escalamiento: {
      title: "Optimización continua por datos, margen y retorno sostenido",
      description:
        "Iteramos sobre lo que mejor convierte, pausamos lo que no rinde y escalamos presupuesto con tableros claros para proteger el retorno.",
      image:
        "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1000&q=80",
      alt: "Escalamiento y lectura de métricas en Clever Bois",
      bullets: [
        "Rotación periódica de creatividades y segmentos de mayor rendimiento",
        "Ajuste de embudos y tiempos de respuesta comercial",
        "Lectura ejecutiva de CAC, conversión y retorno por canal"
      ]
    }
  };

  const tabButtons = Array.from(document.querySelectorAll(".tab-btn[data-stage]"));
  const titleEl = document.getElementById("showcaseTitle");
  const descEl = document.getElementById("showcaseDescription");
  const bulletsEl = document.getElementById("showcaseBullets");
  const imageEl = document.getElementById("showcaseImage");

  if (!tabButtons.length || !titleEl || !descEl || !bulletsEl || !imageEl) return;

  function renderStage(stageKey) {
    const data = STAGES[stageKey];
    if (!data) return;

    tabButtons.forEach((btn) => {
      const isSelected = btn.dataset.stage === stageKey;
      btn.setAttribute("aria-selected", String(isSelected));
    });

    titleEl.textContent = data.title;
    descEl.textContent = data.description;
    imageEl.src = data.image;
    imageEl.alt = data.alt;

    bulletsEl.innerHTML = "";
    data.bullets.forEach((point) => {
      const li = document.createElement("li");
      li.textContent = point;
      bulletsEl.appendChild(li);
    });
  }

  tabButtons.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      renderStage(btn.dataset.stage);
    });

    btn.addEventListener("keydown", (event) => {
      let nextIdx = null;
      if (event.key === "ArrowRight") {
        nextIdx = (idx + 1) % tabButtons.length;
      } else if (event.key === "ArrowLeft") {
        nextIdx = (idx - 1 + tabButtons.length) % tabButtons.length;
      }

      if (nextIdx !== null) {
        event.preventDefault();
        const nextBtn = tabButtons[nextIdx];
        nextBtn.focus();
        renderStage(nextBtn.dataset.stage);
      }
    });
  });

  const initialTab = tabButtons.find((btn) => btn.getAttribute("aria-selected") === "true") || tabButtons[0];
  if (initialTab) {
    renderStage(initialTab.dataset.stage);
  }
})();