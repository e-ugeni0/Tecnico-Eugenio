(function () {
  const stage = document.getElementById("compare-stage");
  if (!stage) return;
  let drag = false, split = 50;

  function setSplit(p) {
    split = Math.max(0, Math.min(100, p));
    stage.style.setProperty("--split", split.toFixed(2) + "%");
    stage.classList.toggle("hide-after", split >= 98.5);
    stage.classList.toggle("hide-before", split <= 1.5);
    stage.setAttribute("aria-valuenow", String(Math.round(split)));
  }

  const stop = () => { drag = false; };
  stage.addEventListener("pointerdown", (e) => {
    drag = true;
    stage.setPointerCapture(e.pointerId);
    const r = stage.getBoundingClientRect();
    setSplit(((e.clientX - r.left) / r.width) * 100);
  });
  stage.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const r = stage.getBoundingClientRect();
    setSplit(((e.clientX - r.left) / r.width) * 100);
  });
  stage.addEventListener("pointerup", stop);
  stage.addEventListener("pointercancel", stop);
  window.addEventListener("blur", stop);
  stage.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); setSplit(split - 5); }
    if (e.key === "ArrowRight") { e.preventDefault(); setSplit(split + 5); }
  });
})();
