/* ==========================================================================
   Lead Form JS — Validación y envío por WhatsApp de Clever Bois
   ========================================================================== */

(function () {
  const WHATSAPP_NUMBER = "593960626748";
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const leadForm = document.getElementById("leadForm");
  if (!leadForm) return;

  const nameInput = document.getElementById("leadName");
  const emailInput = document.getElementById("leadEmail");
  const goalInput = document.getElementById("leadGoal");
  const consentInput = document.getElementById("leadConsent");
  const feedbackEl = document.getElementById("leadFeedback");

  function showFeedback(type, message, waUrl) {
    if (!feedbackEl) return;
    feedbackEl.className = `form-feedback form-feedback--${type}`;

    if (waUrl) {
      feedbackEl.innerHTML = `${message} <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">Abrir WhatsApp →</a>`;
    } else {
      feedbackEl.textContent = message;
    }
  }

  function detectServiceContext() {
    const heading = document.querySelector("h1.hero__title");
    const pageTitle = heading ? heading.textContent.trim() : "Diagnóstico General";
    return pageTitle;
  }

  leadForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameVal = nameInput ? nameInput.value.trim() : "";
    const emailVal = emailInput ? emailInput.value.trim() : "";
    const goalVal = goalInput ? goalInput.value.trim() : "";
    const consentOk = consentInput ? consentInput.checked : true;

    if (nameVal.length < 2) {
      showFeedback("error", "Por favor, ingresa tu nombre o el nombre de tu empresa.");
      if (nameInput) nameInput.focus();
      return;
    }

    if (!EMAIL_REGEX.test(emailVal)) {
      showFeedback("error", "Ingresa un correo electrónico válido para que podamos contactarte.");
      if (emailInput) emailInput.focus();
      return;
    }

    if (!consentOk) {
      showFeedback("error", "Debes aceptar la política de privacidad para continuar.");
      if (consentInput) consentInput.focus();
      return;
    }

    const serviceContext = detectServiceContext();
    const messageLines = [
      `Hola Clever Bois, solicito información desde: ${serviceContext}`,
      `• Nombre / Empresa: ${nameVal}`,
      `• Correo: ${emailVal}`
    ];

    if (goalVal) {
      messageLines.push(`• Objetivo: ${goalVal}`);
    }

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      messageLines.join("\n")
    )}`;

    showFeedback(
      "success",
      `Solicitud lista para ${nameVal}.`,
      waUrl
    );

    leadForm.reset();
  });
})();