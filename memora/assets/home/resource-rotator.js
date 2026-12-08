(() => {
  const rotator = document.querySelector(".resource-rotator");
  const toggle = rotator?.querySelector(".resource-rotator__toggle");
  if (!toggle) return;

  toggle.hidden = false;
  toggle.addEventListener("click", () => {
    const paused = rotator.classList.toggle("is-paused");
    toggle.setAttribute("aria-pressed", String(paused));
    toggle.textContent = paused ? "Retomar animação" : "Pausar animação";
  });
})();
