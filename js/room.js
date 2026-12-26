(function () {
  var winOpen = true;
  var bedMade = true;
  var acOn = true;

  var leaf = document.getElementById("window-leaf");
  var sunBeam = document.getElementById("sun-beam");
  var duvet = document.getElementById("bed-duvet");
  var fold = document.getElementById("bed-fold");
  var streams = document.getElementById("ac-streams");
  var cone = document.getElementById("cool-cone-poly");
  var tempTxt = document.getElementById("ac-temp");
  var led = document.getElementById("ac-led");
  var louver = document.getElementById("ac-louver");

  function renderRoom() {
    if (leaf) leaf.setAttribute("transform", winOpen ? "translate(0,0)" : "translate(150,0)");
    if (sunBeam) sunBeam.setAttribute("opacity", winOpen ? "0.18" : "0.02");

    if (duvet) {
      duvet.setAttribute(
        "d",
        bedMade
          ? "M28 134 Q380 116 732 134 L738 216 Q380 226 22 216 Z"
          : "M24 132 Q180 198 340 142 T632 194 L736 176 L728 220 Q380 230 20 220 Z"
      );
      duvet.setAttribute("fill", bedMade ? "url(#duvetMade)" : "url(#duvetMessy)");
    }
    if (fold) fold.setAttribute("opacity", bedMade ? "0.5" : "0.12");

    if (streams) streams.setAttribute("opacity", acOn ? "1" : "0");
    if (cone) cone.setAttribute("opacity", acOn ? "1" : "0");
    if (tempTxt) tempTxt.textContent = acOn ? "18°C ON" : "OFF";
    if (led) led.setAttribute("fill", acOn ? "#c89d66" : "#5a6573");
    if (louver) louver.setAttribute("stroke", acOn ? "#62b2c7" : "#4b5563");
  }

  function bindZone(id, toggleFn) {
    var el = document.getElementById(id);
    if (!el) return;
    var startX = null;
    var moved = false;

    el.addEventListener("pointerdown", function (e) { startX = e.clientX; moved = false; });
    el.addEventListener("pointermove", function (e) {
      if (startX === null || moved) return;
      if (Math.abs(e.clientX - startX) > 26) { moved = true; toggleFn(); }
    });
    el.addEventListener("pointerup", function () {
      if (!moved && startX !== null) toggleFn();
      startX = null;
    });
    el.addEventListener("pointercancel", function () { startX = null; });
  }

  bindZone("zone-window", function () { winOpen = !winOpen; renderRoom(); });
  bindZone("zone-bed", function () { bedMade = !bedMade; renderRoom(); });
  bindZone("zone-ac", function () { acOn = !acOn; renderRoom(); });

  renderRoom();
})();
