(() => {
  const render = () => {
    const container = document.querySelector("[data-vito-colecionadores]");
    if (!container) return;
    const avatars = Array.from({ length: 14 }, (_, index) => `<span class="vito-collector-avatar" aria-hidden="true" style="--avatar-x:${(index % 4) * 100 / 3}%;--avatar-y:${Math.floor(index / 4) * 100 / 3}%"></span>`).join("");
    container.innerHTML = `<p>14 avatares fictícios · Comunidade demonstrativa</p><div class="vito-collector-avatars" role="img" aria-label="14 avatares ilustrativos da comunidade">${avatars}</div>`;
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render); else render();
})();
