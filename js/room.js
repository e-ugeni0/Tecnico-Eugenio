(function () {
  let winOpen = true, bedMade = true, acOn = true;
  const btnWin = document.getElementById("toggle-window");
  const btnBed = document.getElementById("toggle-bed");
  const btnAc = document.getElementById("toggle-ac");
  const leaf = document.getElementById("window-leaf");
  const sunBeam = document.getElementById("sun-beam");
  const duvet = document.getElementById("bed-duvet");
  const fold = document.getElementById("bed-fold");
  const streams = document.getElementById("ac-streams");
  const cone = document.getElementById("cool-cone-poly");
  const tempTxt = document.getElementById("ac-temp");
  const led = document.getElementById("ac-led");
  const louver = document.getElementById("ac-louver");
  const readout = document.getElementById("room-readout");

  function renderRoom() {
    if (btnWin) { btnWin.textContent = `Janela: ${winOpen ? "Aberta" : "Fechada"}`; btnWin.classList.toggle("active-state", winOpen); }
    leaf?.setAttribute("transform", winOpen ? "translate(0,0)" : "translate(128,0)");
    sunBeam?.setAttribute("opacity", winOpen ? "0.16" : "0.02");

    if (btnBed) { btnBed.textContent = `Cama: ${bedMade ? "Forrada" : "Desforrada"}`; btnBed.classList.toggle("active-state", bedMade); }
    duvet?.setAttribute("d", bedMade
      ? "M26 112 Q320 98 614 112 L620 182 Q320 190 20 182 Z"
      : "M24 110 Q150 165 290 120 T535 162 L618 148 L612 184 Q320 192 20 184 Z");
    duvet?.setAttribute("fill", bedMade ? "url(#duvetMade)" : "url(#duvetMessy)");
    fold?.setAttribute("opacity", bedMade ? "0.45" : "0.1");

    if (btnAc) { btnAc.textContent = `Ar-condicionado: ${acOn ? "Ligado" : "Desligado"}`; btnAc.classList.toggle("active-state", acOn); }
    streams?.setAttribute("opacity", acOn ? "1" : "0");
    cone?.setAttribute("opacity", acOn ? "1" : "0");
    if (tempTxt) tempTxt.textContent = acOn ? "18°C ON" : "OFF";
    led?.setAttribute("fill", acOn ? "#b89572" : "#554c6b");
    louver?.setAttribute("stroke", acOn ? "#8b6cd4" : "#4b445c");

    if (readout) {
      readout.innerHTML = `<span>${winOpen ? "Janela aberta" : "Janela fechada"}</span> • <span>${bedMade ? "Cama forrada" : "Cama desforrada"}</span> • <span>${acOn ? "Ar ligado (18°C)" : "Ar desligado"}</span>`;
    }
  }

  function bindZone(id, toggleFn) {
    const el = document.getElementById(id);
    if (!el) return;
    let startX = null, moved = false;
    el.addEventListener("pointerdown", (e) => { startX = e.clientX; moved = false; });
    el.addEventListener("pointermove", (e) => {
      if (startX === null || moved) return;
      if (Math.abs(e.clientX - startX) > 26) { moved = true; toggleFn(); }
    });
    el.addEventListener("pointerup", () => { if (!moved && startX !== null) toggleFn(); startX = null; });
    el.addEventListener("pointercancel", () => { startX = null; });
  }

  bindZone("zone-window", () => { winOpen = !winOpen; renderRoom(); });
  bindZone("zone-bed", () => { bedMade = !bedMade; renderRoom(); });
  bindZone("zone-ac", () => { acOn = !acOn; renderRoom(); });

  btnWin?.addEventListener("click", () => { winOpen = !winOpen; renderRoom(); });
  btnBed?.addEventListener("click", () => { bedMade = !bedMade; renderRoom(); });
  btnAc?.addEventListener("click", () => { acOn = !acOn; renderRoom(); });

  renderRoom();
})();
