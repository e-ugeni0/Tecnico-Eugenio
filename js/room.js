(function () {
  let winOpen = true, bedMade = true, acOn = true;
  const leaf = document.getElementById("window-leaf");
  const sunBeam = document.getElementById("sun-beam");
  const duvet = document.getElementById("bed-duvet");
  const fold = document.getElementById("bed-fold");
  const streams = document.getElementById("ac-streams");
  const cone = document.getElementById("cool-cone-poly");
  const tempTxt = document.getElementById("ac-temp");
  const led = document.getElementById("ac-led");
  const louver = document.getElementById("ac-louver");

  function renderRoom() {
    leaf?.setAttribute("transform", winOpen ? "translate(0,0)" : "translate(128,0)");
    sunBeam?.setAttribute("opacity", winOpen ? "0.16" : "0.02");

    duvet?.setAttribute("d", bedMade
      ? "M26 112 Q320 98 614 112 L620 182 Q320 190 20 182 Z"
      : "M24 110 Q150 165 290 120 T535 162 L618 148 L612 184 Q320 192 20 184 Z");
    duvet?.setAttribute("fill", bedMade ? "url(#duvetMade)" : "url(#duvetMessy)");
    fold?.setAttribute("opacity", bedMade ? "0.45" : "0.1");

    streams?.setAttribute("opacity", acOn ? "1" : "0");
    cone?.setAttribute("opacity", acOn ? "1" : "0");
    if (tempTxt) tempTxt.textContent = acOn ? "18°C ON" : "OFF";
    led?.setAttribute("fill", acOn ? "#c89d66" : "#5a6573");
    louver?.setAttribute("stroke", acOn ? "#5ca4b8" : "#4b5563");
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

  renderRoom();
})();
