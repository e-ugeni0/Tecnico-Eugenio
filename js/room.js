(function () {
  var winOpen = true;
  var bedMade = true;
  var acOn = true;

  var leaf = document.getElementById("window-leaf");
  var duvet = document.getElementById("bed-duvet");
  var fold = document.getElementById("bed-fold");
  var streams = document.getElementById("ac-streams");
  var cone = document.getElementById("cool-cone-poly");
  var tempTxt = document.getElementById("ac-temp");
  var led = document.getElementById("ac-led");
  var louver = document.getElementById("ac-louver");

  function renderRoom() {
    if (leaf) leaf.setAttribute("transform", winOpen ? "translate(0,0)" : "translate(154,0)");

    if (duvet) {
      duvet.setAttribute(
        "d",
        bedMade
          ? "M28 132 Q370 114 712 132 L718 214 Q370 224 22 214 Z"
          : "M24 130 Q180 196 340 140 T626 192 L716 174 L708 218 Q370 228 20 218 Z"
      );
      duvet.setAttribute("fill", bedMade ? "url(#duvetMade)" : "url(#duvetMessy)");
    }
    if (fold) fold.setAttribute("opacity", bedMade ? "0.45" : "0.1");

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
