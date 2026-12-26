(async function () {
  const FALLBACK_DATA = {
    phone: "558494291732",
    areas: [
      {
        id: "refrigeracoes",
        label: "Refrigerações",
        kicker: "Climatização & refrigeração • Nova Cruz, RN",
        titlePrefix: "Clima estável em",
        titleHighlight: "cada ambiente.",
        description: "Instalação de ar-condicionado, limpeza e higienização, recarga de gás, manutenção preventiva e reparos.",
        specs: [["Praça", "Nova Cruz, RN"], ["Equipamentos", "Split e refrigeração"], ["Foco", "Fluxo e limpeza"], ["Atendimento", "Agendamento direto"]],
        widget: { kind: "tabs", heading: "Frentes de refrigeração", tags: ["Split", "Higienização"], items: [["Instalação", "Montagem com nivelamento e teste."], ["Higienização", "Serpentinas e filtros limpos."]] },
        services: [["Instalação de Ar-Condicionado", "Posicionamento técnico e vedação."], ["Limpeza e Higienização", "Remoção de poeira e mofo."]],
        steps: [["01", "Avaliação", "Checagem inicial."], ["02", "Intervenção", "Execução técnica."], ["03", "Medição", "Teste de operação."], ["04", "Entrega", "Orientação local."]],
        gallery: [["img/split-instalacao.jpg", "Instalação Split", "Alinhamento e passagem"]],
        faq: [["De quanto em quanto tempo higienizar?", "Em uso frequente, a revisão semestral ajuda a manter o rendimento."]],
        quickSteps: [["Serviço", ["Instalação", "Higienização", "Recarga de gás", "Reparos"]], ["Ambiente", ["Quarto / Sala", "Comércio"]]],
        compare: { beforeTag: "Antes • Obstrução", afterTag: "Depois • Fluxo limpo" }
      }
    ]
  };

  let data = FALLBACK_DATA;
  try {
    const res = await fetch("./data/areas.json?v=2.0", { cache: "no-store" });
    if (res.ok) {
      const json = await res.json();
      if (Array.isArray(json.areas) && json.areas.length) data = json;
    }
  } catch (_) {}

  const PHONE = data.phone || "558494291732";
  const areas = data.areas;
  let currentId = (location.hash || "").replace("#", "");
  if (!areas.some((a) => a.id === currentId)) currentId = areas[0].id;

  const root = document.documentElement;
  const bar = document.getElementById("scroll-progress");
  window.addEventListener("scroll", () => {
    if (!bar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  }, { passive: true });

  const lBtn = document.getElementById("theme-light"), dBtn = document.getElementById("theme-dark");
  function setTheme(t) {
    const dark = t === "dark";
    root.setAttribute("data-theme", dark ? "dark" : "light");
    if (lBtn) lBtn.setAttribute("aria-pressed", String(!dark));
    if (dBtn) dBtn.setAttribute("aria-pressed", String(dark));
    try { localStorage.setItem("eugenio_cruz_theme", t); } catch (_) {}
  }
  setTheme((() => { try { return localStorage.getItem("eugenio_cruz_theme") || "dark"; } catch (_) { return "dark"; } })());
  lBtn?.addEventListener("click", () => setTheme("light"));
  dBtn?.addEventListener("click", () => setTheme("dark"));

  const navList = document.getElementById("area-nav");
  const switcher = document.getElementById("hero-switcher");
  const modeBar = document.getElementById("compare-modes");
  const waUrl = (msg) => `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;

  function renderWidget(area) {
    const host = document.getElementById("hero-widget");
    if (!host) return;
    const tagsHtml = (area.widget?.tags || []).length
      ? `<div class="tag-cloud">${area.widget.tags.map((t) => `<span>${t}</span>`).join("")}</div>`
      : "";

    if (area.widget?.kind === "solar") {
      host.innerHTML = `
        <div><small style="color:var(--accent-2);font-weight:800;letter-spacing:0.12em;text-transform:uppercase;">${area.widget.heading}</small></div>
        <div class="solar-meters">
          <div class="solar-meter warn"><span>Perda estimada</span><strong id="solar-loss">-22%</strong></div>
          <div class="solar-meter"><span>Recuperação</span><strong id="solar-gain">+28%</strong></div>
        </div>
        <label style="font-size:0.85rem;font-weight:700;">Nível de poeira: <span id="solar-label">Médio</span><input id="solar-range" type="range" min="1" max="3" value="2" style="width:100%;margin-top:0.4rem;"></label>
        <div class="bar-track"><div class="bar-fill" id="solar-bar"></div></div>
        ${tagsHtml}
      `;
      const range = document.getElementById("solar-range");
      const presets = {
        1: ["Médio", "-10%", "+12%", "88%"],
        2: ["Médio", "-22%", "+28%", "78%"],
        3: ["Pesado", "-35%", "+54%", "65%"]
      };
      presets[1][0] = "Leve";
      const sync = () => {
        const p = presets[range.value] || presets[2];
        document.getElementById("solar-label").textContent = p[0];
        document.getElementById("solar-loss").textContent = p[1];
        document.getElementById("solar-gain").textContent = p[2];
        document.getElementById("solar-bar").style.width = p[3];
      };
      range.addEventListener("input", sync); sync();
      return;
    }

    const items = area.widget?.items || [];
    host.innerHTML = `
      <div><small style="color:var(--accent-2);font-weight:800;letter-spacing:0.12em;text-transform:uppercase;">${area.widget?.heading || "Detalhes"}</small></div>
      <div class="chip-row">${items.map((it, i) => `<button type="button" class="mini-tab ${i === 0 ? "active" : ""}" data-idx="${i}">${it[0]}</button>`).join("")}</div>
      <div class="widget-box"><strong id="w-title">${items[0]?.[0] || ""}</strong><p id="w-desc">${items[0]?.[1] || ""}</p></div>
      ${tagsHtml}
    `;
    host.querySelectorAll(".mini-tab").forEach((btn) => btn.addEventListener("click", () => {
      host.querySelectorAll(".mini-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const item = items[Number(btn.dataset.idx)] || items[0];
      document.getElementById("w-title").textContent = item[0];
      document.getElementById("w-desc").textContent = item[1];
    }));
  }

  function renderQuick(area) {
    const host = document.getElementById("quick-steps");
    const qLink = document.getElementById("quick-help-whatsapp");
    const preview = document.getElementById("quick-preview");
    if (!host || !qLink) return;
    host.innerHTML = (area.quickSteps || []).map(([label, opts], i) => `
      <div class="quick-step">
        <strong>${label}</strong>
        <div class="chips">
          ${opts.map((opt, j) => `<label class="chip"><input type="radio" name="q_${i}" value="${opt}" ${j === 0 ? "checked" : ""}><span>${opt}</span></label>`).join("")}
        </div>
      </div>
    `).join("");

    const sync = () => {
      const lines = [`Olá, Eugênio Cruz! Ajuda rápida de *${area.label}* (Nova Cruz).`];
      host.querySelectorAll(".quick-step").forEach((step, idx) => {
        const q = step.querySelector("strong").textContent;
        const val = step.querySelector("input:checked")?.value || "";
        lines.push(`${idx + 1}. ${q}: ${val}`);
      });
      qLink.href = waUrl(lines.join("\n"));
      if (preview) preview.textContent = lines.slice(1).join(" • ");
    };
    host.addEventListener("change", sync); sync();
  }

  function setCompareScene(id) {
    const area = areas.find((a) => a.id === id) || areas[0];
    const scenes = window.AREA_SCENES?.[area.id] || window.AREA_SCENES?.refrigeracoes;
    document.getElementById("tag-before").textContent = area.compare?.beforeTag || "Antes";
    document.getElementById("tag-after").textContent = area.compare?.afterTag || "Depois";
    document.getElementById("scene-before").innerHTML = scenes?.before || "";
    document.getElementById("scene-after").innerHTML = scenes?.after || "";
    modeBar?.querySelectorAll(".mode-btn").forEach((b) => b.classList.toggle("active", b.dataset.id === area.id));
  }

  function selectArea(id, updateHash = true) {
    const area = areas.find((a) => a.id === id) || areas[0];
    currentId = area.id;
    root.setAttribute("data-area", area.id);
    if (updateHash) history.replaceState(null, "", "#" + area.id);

    document.getElementById("brand-area").textContent = `${area.label} 2.0 • Nova Cruz`;
    document.getElementById("hero-kicker").textContent = area.kicker;
    document.getElementById("hero-title").innerHTML = `${area.titlePrefix} <span>${area.titleHighlight}</span>`;
    document.getElementById("hero-desc").textContent = area.description;
    document.getElementById("services-title").textContent = `Serviços • ${area.label}`;
    document.getElementById("help-area-label").textContent = area.label;

    const defaultMsg = `Olá, Eugênio Cruz! Gostaria de falar sobre *${area.label}* em Nova Cruz.`;
    document.getElementById("hero-wa-link").href = waUrl(defaultMsg);
    document.getElementById("float-wa").href = waUrl(defaultMsg);

    document.getElementById("specs-grid").innerHTML = (area.specs || []).map(([k, v]) => `<div class="spec-card"><small>${k}</small><strong>${v}</strong></div>`).join("");
    document.getElementById("services-grid").innerHTML = (area.services || []).map(([t, d]) => `<article class="service-card"><h3>${t}</h3><p>${d}</p></article>`).join("");
    document.getElementById("steps-grid").innerHTML = (area.steps || []).map(([n, t, d]) => `<article class="step-card"><span>Etapa ${n}</span><h3>${t}</h3><p>${d}</p></article>`).join("");
    document.getElementById("faq-grid").innerHTML = (area.faq || []).map(([q, a]) => `<article class="faq-card"><h3>${q}</h3><p>${a}</p></article>`).join("");

    document.getElementById("gallery-grid").innerHTML = (area.gallery || []).map(([src, title, sub]) => `
      <figure class="gallery-card">
        <div class="gallery-frame">
          <img src="${src}" alt="${title}" data-empty="true" onload="this.dataset.empty='false'" onerror="this.dataset.empty='true'">
          <div class="gallery-fallback"><strong>${title}</strong><span>${sub}</span></div>
        </div>
        <div class="gallery-meta"><figcaption>${title}</figcaption><p>${sub}</p></div>
      </figure>
    `).join("");

    renderWidget(area);
    renderQuick(area);
    setCompareScene(area.id);

    navList?.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b.dataset.id === area.id));
    switcher?.querySelectorAll(".area-pill").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.id === area.id)));
  }

  navList.innerHTML = areas.map((a) => `<li><button type="button" data-id="${a.id}">${a.label}</button></li>`).join("");
  switcher.innerHTML = areas.map((a) => `<button type="button" role="tab" class="area-pill" data-id="${a.id}">${a.label}</button>`).join("");
  modeBar.innerHTML = areas.map((a) => `<button type="button" class="mode-btn" data-id="${a.id}">${a.label}</button>`).join("");

  [navList, switcher].forEach((el) => el.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-id]");
    if (btn) selectArea(btn.dataset.id);
  }));
  modeBar.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-id]");
    if (btn) setCompareScene(btn.dataset.id);
  });

  window.addEventListener("hashchange", () => {
    const id = (location.hash || "").replace("#", "");
    if (areas.some((a) => a.id === id) && id !== currentId) selectArea(id, false);
  });

  document.getElementById("custom-help-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const area = areas.find((a) => a.id === currentId) || areas[0];
    const txt = document.getElementById("mensagem-tecnico").value.trim() || `Olá, Eugênio Cruz! Preciso de atendimento em *${area.label}* em Nova Cruz.`;
    window.open(waUrl(txt), "_blank", "noopener");
  });

  const stage = document.getElementById("compare-stage");
  let drag = false, split = 50;
  function setSplit(p) {
    split = Math.max(0, Math.min(100, p));
    stage.style.setProperty("--split", split.toFixed(2) + "%");
    stage.classList.toggle("hide-after", split >= 98.5);
    stage.classList.toggle("hide-before", split <= 1.5);
    stage.setAttribute("aria-valuenow", String(Math.round(split)));
  }
  const stopDrag = () => { drag = false; };
  stage?.addEventListener("pointerdown", (e) => { drag = true; stage.setPointerCapture(e.pointerId); const r = stage.getBoundingClientRect(); setSplit(((e.clientX - r.left) / r.width) * 100); });
  stage?.addEventListener("pointermove", (e) => { if (!drag) return; const r = stage.getBoundingClientRect(); setSplit(((e.clientX - r.left) / r.width) * 100); });
  stage?.addEventListener("pointerup", stopDrag);
  stage?.addEventListener("pointercancel", stopDrag);
  window.addEventListener("blur", stopDrag);
  stage?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); setSplit(split - 5); }
    if (e.key === "ArrowRight") { e.preventDefault(); setSplit(split + 5); }
  });

  selectArea(currentId, false);
})();
