/* ==========================================================================
   Lead Form — Validación y envío de diagnóstico/cotización en creative0
   ========================================================================== */

(function () {
  const WHATSAPP_NUMBER = "593960626748";
  const form = document.getElementById("leadForm");
  const feedbackEl = document.getElementById("leadFeedback");

  if (!form || !feedbackEl) return;

  function setFeedback(message, type) {
    feedbackEl.textContent = message;
    feedbackEl.className = "form-feedback";
    if (type === "success") {
      feedbackEl.classList.add("form-feedback--success");
    } else if (type === "error") {
      feedbackEl.classList.add("form-feedback--error");
    }
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameInput = document.getElementById("leadName");
    const emailInput = document.getElementById("leadEmail");
    const goalInput = document.getElementById("leadGoal");
    const consentInput = document.getElementById("leadConsent");

    const name = nameInput ? nameInput.value.trim() : "";
    const email = emailInput ? emailInput.value.trim() : "";
    const goal = goalInput ? goalInput.value.trim() : "";
    const hasConsent = consentInput ? consentInput.checked : false;

    if (!name) {
      setFeedback("Por favor, escribe tu nombre y marca para saber con quién hablamos.", "error");
      if (nameInput) nameInput.focus();
      return;
    }

    if (!email || !isValidEmail(email)) {
      setFeedback("Ingresa un correo electrónico válido para poder enviarte respuesta.", "error");
      if (emailInput) emailInput.focus();
      return;
    }

    if (!hasConsent) {
      setFeedback("Marca la casilla de aceptación para continuar con tu solicitud.", "error");
      if (consentInput) consentInput.focus();
      return;
    }

    const summaryText = encodeURIComponent(
      `Hola creative0, soy ${name} (${email}). Quiero mejorar primero: ${goal || "la claridad y conexión de mi marca"}.`
    );
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${summaryText}`;

    setFeedback(
      `Listo, ${name}. Registramos tu solicitud para ${email}. Si quieres avanzar de inmediato, puedes abrir WhatsApp al +${WHATSAPP_NUMBER}.`,
      "success"
    );

    let waLink = document.getElementById("leadWhatsappDirect");
    if (!waLink) {
      waLink = document.createElement("a");
      waLink.id = "leadWhatsappDirect";
      waLink.className = "btn btn--secondary btn--sm mt-4";
      waLink.target = "_blank";
      waLink.rel = "noopener noreferrer";
      feedbackEl.insertAdjacentElement("afterend", waLink);
    }
    waLink.href = waUrl;
    waLink.textContent = "Enviar este resumen por WhatsApp →";

    form.reset();
  });
})();