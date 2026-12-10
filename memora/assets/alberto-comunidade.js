(() => {
  const activeTokens = 14;
  window.albertoComunidade = { activeTokens };
  const render = () => {
    const container = document.querySelector("[data-alberto-colecionadores]");
    if (!container) return;
    const avatars = Array.from({ length: activeTokens }, (_, index) => `<span class="alberto-collector-avatar" aria-hidden="true" style="--avatar-x:${(index % 4) * 100 / 3}%;--avatar-y:${Math.floor(index / 4) * 100 / 3}%"></span>`).join("");
    container.innerHTML = `<p>${activeTokens} tokens ativos · Avatares ilustrativos</p><div class="alberto-collector-avatars" role="img" aria-label="${activeTokens} avatares ilustrativos representando tokens ativos">${avatars}</div>`;
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();
