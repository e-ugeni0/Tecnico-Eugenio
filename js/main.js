(function () {
  const WA_PHONE = "558494291732";
  const areaName = document.body.dataset.area || "Hub Principal";

  /* Tema claro / escuro */
  const root = document.documentElement;
  const lightBtn = document.getElementById("theme-light");
  const darkBtn = document.getElementById("theme-dark");

  function setTheme(theme) {
    const isDark = theme === "dark";
    root.setAttribute("data-theme", isDark ? "dark" : "light");
    if (lightBtn) lightBtn.setAttribute("aria-pressed", String(!isDark));
    if (darkBtn) darkBtn.setAttribute("aria-pressed", String(isDark));
    try { localStorage.setItem("eugenio_theme", theme); } catch (e) {}
  }

  let saved = "dark";
  try { saved = localStorage.getItem("eugenio_theme") || "dark"; } catch (e) {}
  setTheme(saved);
  if (lightBtn) lightBtn.addEventListener("click", () => setTheme("light"));
  if (darkBtn) darkBtn.addEventListener("click", () => setTheme("dark"));

  /* Efeito 3D na foto principal */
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

  /* Mensagem personalizada */
  const customForm = document.getElementById("custom-help-form");
  const customTextarea = document.getElementById("mensagem-tecnico");
  if (customForm && customTextarea) {
    customForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const raw = customTextarea.value.trim();
      const text = raw || `Olá, Eugênio! Preciso de atendimento em ${areaName} (Nova Cruz).`;
      const url = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener");
    });
  }

  /* Ajuda rápida dinâmica para qualquer subsite */
  const quickHelp = document.getElementById("ajuda-rapida");
  const quickHelpLink = document.getElementById("quick-help-whatsapp");

  function syncQuickHelp() {
    if (!quickHelp || !quickHelpLink) return;
    const steps = quickHelp.querySelectorAll(".quick-step");
    const lines = [`Olá, Eugênio! Vim pela Ajuda rápida de *${areaName}* (Nova Cruz).`];

    steps.forEach((step, idx) => {
      const labelEl = step.querySelector(".step-question") || step.querySelector(".quick-step-head span:last-child");
      const checked = step.querySelector("input:checked");
      if (!checked) return;

      let questionText = labelEl ? labelEl.textContent.trim() : `Item ${idx + 1}`;
      if (step.dataset.installLabel) {
        const isInstall = quickHelp.querySelector('input[name="servico"][value="Instalação"]:checked');
        if (isInstall) questionText = step.dataset.installLabel;
      }

      lines.push(`${idx + 1}. ${questionText} ${checked.value}`);
    });

    quickHelpLink.href = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  if (quickHelp) {
    quickHelp.addEventListener("change", syncQuickHelp);
    syncQuickHelp();
  }

  /* Comparador RT OFF / RT ON (usado em /refrigeracoes/) */
  const stage = document.getElementById("compare-stage");
  if (stage) {
    let dragging = false;

    function setSplit(pct) {
      const clamped = Math.max(0, Math.min(100, pct));
      stage.style.setProperty("--split", clamped.toFixed(2) + "%");
      stage.classList.toggle("hide-after", clamped >= 98.5);
      stage.classList.toggle("hide-before", clamped <= 1.5);
    }

    function updateFromPointer(clientX) {
      const rect = stage.getBoundingClientRect();
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setSplit(pct);
    }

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
  }
})();
