(async function () {
  const FALLBACK_TERMS = [
    "Este site pertence a Eugênio Cruz e destina-se à divulgação de serviços técnicos em Nova Cruz - RN.",
    "É expressamente proibida a cópia integral ou parcial do código HTML, CSS e JavaScript sem autorização prévia.",
    "É vedada a clonagem, espelhamento ou republicação deste layout em domínios ou repositórios terceiros.",
    "A marca Eugênio Cruz, identidade visual, combinações cromáticas e composições são de uso exclusivo.",
    "Os desenhos vetoriais (SVG), animações e cenas interativas não podem ser extraídos para fins comerciais.",
    "É proibido o uso de robôs, scrapers, crawlers automatizados ou scripts de coleta massiva sobre estas páginas.",
    "A reprodução de textos descritivos, slogans ou estruturas de perguntas sem crédito explícito viola estes termos.",
    "A modificação não autorizada de scripts para redirecionar contatos ou números de WhatsApp é ilícita.",
    "A remoção de avisos de autoria, rodapé ou referências de titularidade é estritamente proibida.",
    "Imagens locais como limpeza.jpg, s1.jpg, s2.jpg e s3.jpg permanecem vinculadas ao acervo do titular.",
    "O conteúdo informativo não substitui vistoria técnica presencial nem laudo de engenharia.",
    "Orçamentos exibidos ou simulados têm caráter estimativo até conferência no local.",
    "Condições de rede elétrica, acesso a telhados e pressão de fluidos influenciam prazos e custos.",
    "O simulador de quarto interativo tem finalidade demonstrativa e não representa medição térmica oficial.",
    "O comparador antes e depois ilustra cenários típicos de manutenção e conservação.",
    "A disponibilidade de agendas em Nova Cruz e adjacências depende de roteiro operacional.",
    "Peças de reposição estão sujeitas a estoque, compatibilidade de fabricante e garantia específica.",
    "O usuário concorda em não utilizar os canais de contato para spam, fraude ou assédio.",
    "Mensagens enviadas via WhatsApp devem conter informações verídicas sobre o atendimento desejado.",
    "Tentativas de injeção de código, sobrecarga de requisições ou exploração de falhas serão bloqueadas.",
    "A reutilização de componentes de interface em projetos concorrentes sem licença é proibida.",
    "O licenciamento implícito de visualização no navegador não concede direitos de redistribuição.",
    "Compilação, ofuscação reversa ou reembalagem deste front-end para revenda é expressamente vedada.",
    "Referências geográficas a Nova Cruz - RN integram o escopo de apresentação local do serviço.",
    "Alterações de preços, pacotes ou horários podem ocorrer sem aviso prévio para novos contratos.",
    "Garantias de serviço aplicam-se exclusivamente ao escopo executado e conforme condições acordadas.",
    "Intervenções de terceiros após o atendimento podem anular garantias técnicas anteriores.",
    "Dados enviados voluntariamente em conversas servem apenas para triagem e agendamento.",
    "Não solicitamos senhas bancárias, códigos de verificação ou credenciais pessoais por mensagem.",
    "Links externos ou integrações de terceiros seguem suas próprias políticas de operação.",
    "A exibição em navegadores antigos pode apresentar variações visuais sem invalidar estes termos.",
    "A adaptação responsiva em dispositivos móveis mantém a mesma titularidade intelectual.",
    "É proibido registrar marcas, perfis ou páginas falsas simulando representação oficial.",
    "Capturas de tela para recomendação pessoal são permitidas desde que sem adulteração.",
    "A citação jornalística ou acadêmica exige menção clara à fonte e proibição de uso promocional indevido.",
    "Conflitos de cópia ou plágio digital poderão ensejar notificações extrajudiciais e medidas cabíveis.",
    "A tolerância eventual a um descumprimento não implica renúncia aos direitos aqui resguardados.",
    "Atualizações incrementais desta interface passam a vigorar imediatamente após publicação.",
    "O uso de atalhos de ajuda rápida gera apenas pré-formatação de mensagem para o atendimento.",
    "A responsabilidade por infraestrutura pré-existente defeituosa permanece com o proprietário do imóvel.",
    "Normas de segurança no trabalho orientam a recusa de execuções em condições de risco iminente.",
    "A tradução ou adaptação deste site para outros idiomas não afasta a proteção original.",
    "Cópias em cache de mecanismos de busca não autorizam manutenção de espelhos ativos.",
    "Ao navegar ou contatar por este portal, o visitante declara ciência integral destas 45 cláusulas.",
    "Foro e diretrizes aplicáveis seguem a legislação vigente na República Federativa do Brasil."
  ];

  const FALLBACK_AREAS = [
    {
      id: "refrigeracoes", label: "Refrigerações", badge: "Climatização",
      title: "O SUPORTE TÉCNICO CERTO PARA CADA AMBIENTE.",
      description: "Da instalação ao diagnóstico em Nova Cruz - RN: refrigeração, câmeras, elétrica residencial e placas solares.",
      tag: "Instalação, limpeza e recarga de gás",
      rows: [
        ["Instalação de Ar-Condicionado", "Posicionamento técnico, vedação e teste operacional."],
        ["Limpeza e Higienização", "Remoção de poeira, mofo e odores para melhor troca térmica."],
        ["Recarga de Gás", "Conferência de pressão e estanqueidade antes do complemento."],
        ["Manutenção e Reparos", "Dreno, ruído, sensores, ventilação e partida."]
      ],
      chips: [["Split", false], ["Higienização", true], ["Carga de gás", false], ["Preventiva", true]],
      quick: [["Serviço", ["Instalação", "Higienização", "Recarga de gás", "Reparos"]], ["Urgência", ["Urgente", "Na semana", "Orçamento"]]]
    },
    { id: "cameras", label: "Câmeras", badge: "Segurança", title: "MONITORAMENTO CLARO NO SEU CELULAR.", description: "CFTV (DVR/NVR), câmeras IP e Wi-fi e acesso remoto.", tag: "DVR/NVR, IP/Wi-fi e acesso remoto", rows: [["CFTV (DVR/NVR)", "Gravação centralizada."], ["Câmeras IP e Wi-fi", "Pontos calibrados."]], chips: [["DVR/NVR", false], ["Acesso remoto", true]], quick: [["Sistema", ["CFTV", "IP/Wi-fi"]], ["Quantidade", ["1–2", "3–4", "5+"]]] },
    { id: "eletrica", label: "Elétrica", badge: "Rede segura", title: "REDE FIRME SEM DESARMES NO PICO.", description: "Instalação, manutenção, reparos, quadros de distribuição e aumento de carga.", tag: "Quadros, disjuntores e aumento de carga", rows: [["Quadros de distribuição", "Organização e proteção."], ["Aumento de carga", "Dimensionamento de rede."]], chips: [["Quadros", false], ["Aumento de carga", true]], quick: [["Serviço", ["Instalação", "Manutenção", "Reparos", "Quadros", "Aumento de carga"]], ["Urgência", ["Urgente", "Na semana"]]] },
    { id: "placas-solares", label: "Placas Solares", badge: "Eficiência", title: "MÓDULOS LIMPOS E MAIS GERAÇÃO.", description: "Remove poeira, aumenta a geração de energia e mais economia.", tag: "Remove poeira, aumenta geração e economia", rows: [["Remove poeira", "Lavagem sem abrasão."], ["Mais economia", "Compensação mensal."]], chips: [["Remove poeira", true], ["Mais economia", true]], quick: [["Módulos", ["Até 12", "13–24", "25+"]], ["Foco", ["Remove poeira", "Mais geração"]]] }
  ];

  let phone = "558494291732";
  let areas = FALLBACK_AREAS;
  let terms = FALLBACK_TERMS;
  let current = "refrigeracoes";

  try {
    const [areasRes, termsRes] = await Promise.all([
      fetch("./data/areas.json", { cache: "no-store" }),
      fetch("./data/termos.json", { cache: "no-store" })
    ]);
    if (areasRes.ok) {
      const json = await areasRes.json();
      phone = json.phone || phone;
      if (Array.isArray(json.areas) && json.areas.length) areas = json.areas;
    }
    if (termsRes.ok) {
      const tJson = await termsRes.json();
      if (Array.isArray(tJson) && tJson.length) terms = tJson;
    }
  } catch (_) {}

  const listEl = document.getElementById("terms-list");
  if (listEl) listEl.innerHTML = terms.map((t) => `<li>${t}</li>`).join("");

  const wa = (txt) => `https://wa.me/${phone}?text=${encodeURIComponent(txt)}`;
  const root = document.documentElement;

  const prog = document.getElementById("scroll-progress");
  window.addEventListener("scroll", () => {
    if (!prog) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  }, { passive: true });

  const lBtn = document.getElementById("theme-light"), dBtn = document.getElementById("theme-dark");
  const setTheme = (t) => {
    const dark = t === "dark";
    root.setAttribute("data-theme", dark ? "dark" : "light");
    lBtn?.setAttribute("aria-pressed", String(!dark));
    dBtn?.setAttribute("aria-pressed", String(dark));
  };
  lBtn?.addEventListener("click", () => setTheme("light"));
  dBtn?.addEventListener("click", () => setTheme("dark"));

  const tabsHost = document.getElementById("area-tabs");
  const quickGrid = document.getElementById("quick-grid");
  const quickWa = document.getElementById("quick-wa");

  function syncQuick() {
    const area = areas.find((a) => a.id === current) || areas[0];
    if (!area || !quickGrid || !quickWa) return;
    const lines = [`Olá, Eugênio Cruz! *${area.label}* (Nova Cruz).`];
    quickGrid.querySelectorAll(".quick-card").forEach((card, i) => {
      const v = card.querySelector("input:checked")?.value || "";
      lines.push(`${i + 1}. ${card.dataset.label}: ${v}`);
    });
    quickWa.href = wa(lines.join("\n"));
  }

  function applyArea(id) {
    const area = areas.find((a) => a.id === id) || areas[0];
    if (!area) return;
    current = area.id;
    root.setAttribute("data-area", area.id);

    document.getElementById("brand-sub").textContent = `${area.label} • Nova Cruz`;
    document.getElementById("hero-title").textContent = area.title;
    document.getElementById("hero-desc").textContent = area.description;
    document.getElementById("highlight-text").textContent = area.tag;
    document.getElementById("arm-title").textContent = area.label.toUpperCase();
    document.getElementById("arm-badge").textContent = area.badge;
    document.getElementById("help-badge").textContent = area.label;

    const msg = `Olá, Eugênio Cruz! Quero atendimento em *${area.label}* em Nova Cruz.`;
    document.getElementById("hero-wa").href = wa(msg);
    document.getElementById("float-wa").href = wa(msg);

    document.getElementById("services-rows").innerHTML = (area.rows || []).map(([t, d]) => `<div class="service-line"><strong>${t}</strong><span>${d}</span></div>`).join("");
    document.getElementById("services-chips").innerHTML = (area.chips || []).map(([t, hot]) => `<span class="chip-item ${hot ? "hot" : ""}">${t}</span>`).join("");

    quickGrid.innerHTML = (area.quick || []).map(([label, opts], i) => `
      <div class="quick-card" data-label="${label}">
        <strong style="color:var(--warm);font-size:0.9rem;">${label}</strong>
        <div class="chips">${opts.map((o, j) => `<label class="chip"><input type="radio" name="q_${i}" value="${o}" ${j === 0 ? "checked" : ""}><span>${o}</span></label>`).join("")}</div>
      </div>
    `).join("");
    syncQuick();

    tabsHost?.querySelectorAll(".area-tab").forEach((b) => {
      const active = b.dataset.area === area.id;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".asym-index-item").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.area === area.id);
    });
  }

  if (tabsHost) {
    tabsHost.innerHTML = areas.map((a) => `<button type="button" role="tab" class="area-tab" data-area="${a.id}">${a.label}</button>`).join("");
    tabsHost.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-area]");
      if (btn) applyArea(btn.dataset.area);
    });
  }

  document.querySelector(".asym-index")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-area]");
    if (btn) applyArea(btn.dataset.area);
  });

  quickGrid?.addEventListener("change", syncQuick);
  document.getElementById("custom-help-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const area = areas.find((a) => a.id === current) || areas[0];
    const txt = document.getElementById("mensagem-tecnico")?.value.trim() || `Olá, Eugênio Cruz! Preciso de ajuda em *${area.label}*.`;
    window.open(wa(txt), "_blank", "noopener");
  });

  applyArea(current);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll(".reveal-item").forEach((el) => observer.observe(el));
})();
