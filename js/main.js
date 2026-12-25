(function () {
  const WA_PHONE = "558494291732";
  const areaName = document.body.dataset.area || "Eugênio Cruz";

  // 1. Barra de progresso de leitura
  const bar = document.getElementById("scroll-progress");
  function syncProgress() {
    if (!bar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", syncProgress, { passive: true });
  window.addEventListener("resize", syncProgress, { passive: true });
  syncProgress();

  // 2. Alternância de tema claro / escuro
  const root = document.documentElement;
  const lightBtn = document.getElementById("theme-light");
  const darkBtn = document.getElementById("theme-dark");

  function setTheme(theme) {
    const isDark = theme === "dark";
    root.setAttribute("data-theme", isDark ? "dark" : "light");
    if (lightBtn) lightBtn.setAttribute("aria-pressed", String(!isDark));
    if (darkBtn) darkBtn.setAttribute("aria-pressed", String(isDark));
    try {
      localStorage.setItem("eugenio_cruz_theme", theme);
    } catch (e) {}
  }

  let savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem("eugenio_cruz_theme") || "dark";
  } catch (e) {}
  setTheme(savedTheme);

  if (lightBtn) lightBtn.addEventListener("click", () => setTheme("light"));
  if (darkBtn) darkBtn.addEventListener("click", () => setTheme("dark"));

  // 3. Efeito tilt 3D na capa
  const tiltCard = document.getElementById("hero-tilt");
  if (tiltCard) {
    tiltCard.addEventListener("mousemove", (e) => {
      const r = tiltCard.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      tiltCard.style.transform = `rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg)`;
    });
    tiltCard.addEventListener("mouseleave", () => {
      tiltCard.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
  }

  // 4. Formulário de mensagem personalizada -> WhatsApp
  const customForm = document.getElementById("custom-help-form");
  const customTextarea = document.getElementById("mensagem-tecnico");
  if (customForm && customTextarea) {
    customForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text =
        customTextarea.value.trim() ||
        `Olá, Eugênio Cruz! Preciso de atendimento em ${areaName} (Nova Cruz).`;
      window.open(`https://wa.me/${WA_PHONE}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    });
  }

  // 5. Ajuda rápida -> resumo automático no WhatsApp
  const quickHelp = document.getElementById("ajuda-rapida");
  const quickHelpLink = document.getElementById("quick-help-whatsapp");

  function syncQuickHelp() {
    if (!quickHelp || !quickHelpLink) return;
    const lines = [`Olá, Eugênio Cruz! Vim pela Ajuda rápida de *${areaName}* (Nova Cruz).`];
    quickHelp.querySelectorAll(".quick-step").forEach((step, idx) => {
      const labelEl = step.querySelector(".step-question, .step-q");
      const checked = step.querySelector("input:checked");
      if (!checked) return;
      lines.push(`${idx + 1}. ${labelEl ? labelEl.textContent.trim() : "Item"}: ${checked.value}`);
    });
    quickHelpLink.href = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  if (quickHelp) {
    quickHelp.addEventListener("change", syncQuickHelp);
    syncQuickHelp();
  }

  // 6. Comparador interativo ↔ (ponteiro + teclado)
  const stage = document.getElementById("compare-stage");
  if (stage) {
    let dragging = false;
    let currentSplit = 50;

    function setSplit(pct) {
      currentSplit = Math.max(0, Math.min(100, pct));
      stage.style.setProperty("--split", currentSplit.toFixed(2) + "%");
      stage.classList.toggle("hide-after", currentSplit >= 98.5);
      stage.classList.toggle("hide-before", currentSplit <= 1.5);
      stage.setAttribute("aria-valuenow", String(Math.round(currentSplit)));
    }

    function updateFromPointer(clientX) {
      const r = stage.getBoundingClientRect();
      if (r.width <= 0) return;
      setSplit(((clientX - r.left) / r.width) * 100);
    }

    stage.setAttribute("tabindex", stage.getAttribute("tabindex") || "0");
    stage.setAttribute("role", stage.getAttribute("role") || "slider");
    stage.setAttribute("aria-valuemin", "0");
    stage.setAttribute("aria-valuemax", "100");
    setSplit(50);

    stage.addEventListener("pointerdown", (e) => {
      dragging = true;
      stage.setPointerCapture(e.pointerId);
      updateFromPointer(e.clientX);
    });
    stage.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      updateFromPointer(e.clientX);
    });
    stage.addEventListener("pointerup", () => {
      dragging = false;
    });
    stage.addEventListener("pointercancel", () => {
      dragging = false;
    });

    stage.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setSplit(currentSplit - 5);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setSplit(currentSplit + 5);
      }
    });
  }
})();
