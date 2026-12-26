(function () {
  var FALLBACK = {
    phone: "558494291732",
    areas: [
      {
        id: "refrigeracoes",
        label: "Refrigerações",
        badge: "Destaque",
        title: "O SUPORTE TÉCNICO CERTO PARA CADA AMBIENTE.",
        description: "Instalação, limpeza, higienização, recarga de gás e manutenção preventiva em Nova Cruz - RN.",
        tag: "Instalação, limpeza e recarga de gás",
        highlightDesc: "Atendimento completo para split e climatização residencial com teste de troca térmica e dreno.",
        rows: [
          ["Instalação de Ar-Condicionado", "Posicionamento técnico, vedação e teste operacional."],
          ["Limpeza e Higienização", "Remoção de poeira, mofo e odores para melhor troca térmica."],
          ["Recarga de Gás", "Conferência de pressão e estanqueidade antes do complemento."],
          ["Manutenção e Reparos", "Dreno, ruído, sensores, ventilação e partida."]
        ],
        chips: [["Split", false], ["Higienização", true], ["Carga de gás", false], ["Preventiva", true]],
        quick: [["Serviço", ["Instalação", "Higienização", "Recarga de gás", "Reparos"]], ["Urgência", ["Urgente", "Na semana", "Orçamento"]]]
      }
    ]
  };

  var phone = FALLBACK.phone;
  var area = FALLBACK.areas[0];
  var root = document.documentElement;
  var prog = document.getElementById("scroll-progress");
  var lBtn = document.getElementById("theme-light");
  var dBtn = document.getElementById("theme-dark");
  var quickGrid = document.getElementById("quick-grid");
  var quickWa = document.getElementById("quick-wa");

  function wa(txt) {
    return "https://wa.me/" + phone + "?text=" + encodeURIComponent(txt);
  }

  function syncQuick() {
    if (!quickGrid || !quickWa) return;
    var lines = ["Olá, Eugênio Cruz! *" + area.label + "* (Nova Cruz)."];
    quickGrid.querySelectorAll(".quick-card").forEach(function (card, i) {
      var checked = card.querySelector("input:checked");
      lines.push((i + 1) + ". " + card.dataset.label + ": " + (checked ? checked.value : ""));
    });
    quickWa.href = wa(lines.join("\n"));
  }

  function renderArea() {
    var byId = function (k) { return document.getElementById(k); };
    if (byId("highlight-text")) byId("highlight-text").textContent = area.tag;
    if (byId("highlight-desc")) byId("highlight-desc").textContent = area.highlightDesc || "";

    var msg = "Olá, Eugênio Cruz! Quero atendimento em *" + area.label + "* em Nova Cruz.";
    if (byId("hero-wa")) byId("hero-wa").href = wa(msg);
    if (byId("float-wa")) byId("float-wa").href = wa(msg);

    if (byId("services-rows")) {
      byId("services-rows").innerHTML = (area.rows || []).map(function (row) {
        return '<div class="service-line"><strong>' + row[0] + "</strong><span>" + row[1] + "</span></div>";
      }).join("");
    }
    if (byId("services-chips")) {
      byId("services-chips").innerHTML = (area.chips || []).map(function (ch) {
        return '<span class="chip-item ' + (ch[1] ? "hot" : "") + '">' + ch[0] + "</span>";
      }).join("");
    }
    if (quickGrid) {
      quickGrid.innerHTML = (area.quick || []).map(function (q, i) {
        var optsHtml = q[1].map(function (o, j) {
          return '<label class="chip"><input type="radio" name="q_' + i + '" value="' + o + '"' + (j === 0 ? " checked" : "") + "><span>" + o + "</span></label>";
        }).join("");
        return '<div class="quick-card" data-label="' + q[0] + '"><strong style="color:var(--warm);font-size:0.9rem;">' + q[0] + '</strong><div class="chips">' + optsHtml + "</div></div>";
      }).join("");
    }
    syncQuick();
  }

  function setTheme(t) {
    var dark = t === "dark";
    root.setAttribute("data-theme", dark ? "dark" : "light");
    if (lBtn) lBtn.setAttribute("aria-pressed", String(!dark));
    if (dBtn) dBtn.setAttribute("aria-pressed", String(dark));
  }

  if (lBtn) lBtn.addEventListener("click", function () { setTheme("light"); });
  if (dBtn) dBtn.addEventListener("click", function () { setTheme("dark"); });

  window.addEventListener("scroll", function () {
    if (!prog) return;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  }, { passive: true });

  if (quickGrid) quickGrid.addEventListener("change", syncQuick);

  var helpForm = document.getElementById("custom-help-form");
  if (helpForm) {
    helpForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = document.getElementById("mensagem-tecnico");
      var txt = (input && input.value.trim()) || ("Olá, Eugênio Cruz! Preciso de ajuda em *" + area.label + "*.");
      window.open(wa(txt), "_blank", "noopener");
    });
  }

  renderArea();

  if (typeof IntersectionObserver !== "undefined") {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(".reveal-item").forEach(function (el) { observer.observe(el); });
  }

  if (typeof fetch === "function") {
    fetch("./data/areas.json", { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (json) {
        if (!json) return;
        phone = json.phone || phone;
        if (Array.isArray(json.areas) && json.areas.length) area = json.areas[0];
        renderArea();
      })
      .catch(function () {});
  }
})();
