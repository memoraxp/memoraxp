(() => {
  const editionId = document.body.dataset.editionId;
  const coaster = document.querySelector("[data-edition-coaster]");
  if (!editionId || !coaster || !window.MemoraProductCatalog) return;
  const defaultPointsCost = 200;
  const tokenNumber = coaster.dataset.tokenNumber;
  const pointsKey = tokenNumber ? `memora:${editionId}:token-points:${Number(tokenNumber)}` : `memora:${editionId}:coaster-points-unassigned`;
  const currency = (value) => Number(value).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  let notice = "";
  const balance = () => {
    try {
      const saved = localStorage.getItem(pointsKey);
      if (saved === null) { localStorage.setItem(pointsKey, "55"); return 55; }
      const value = Number(saved);
      return Number.isSafeInteger(value) && value >= 0 ? value : null;
    } catch { return null; }
  };
  const renderPoints = (points) => {
    const target = coaster.querySelector("[data-edition-points]");
    target.textContent = points === null ? "—" : points.toLocaleString("pt-BR");
  };
  const renderShop = (points, target, redemptionsOnly = false) => {
    if (!target) return;
    const products = window.MemoraProductCatalog.products(editionId).filter((product) => !redemptionsOnly || product.id?.startsWith("camiseta-"));
    target.replaceChildren();
    if (!products.length) { const empty = document.createElement("p"); empty.textContent = "Ainda não há nenhum produto cadastrado para este token."; target.append(empty); return; }
    const grid = document.createElement("div"); grid.className = "playoffs-shop-grid";
    products.forEach((product) => {
      const pointsCost = product.points || defaultPointsCost;
      const card = document.createElement("article"); card.className = "playoffs-shop-product";
      const image = document.createElement("img"); image.src = product.image; image.alt = product.name;
      const info = document.createElement("div"); const name = document.createElement("strong"); name.textContent = product.name;
      const prices = document.createElement("div"); prices.className = "coaster-product-prices";
      const price = document.createElement("span"); price.textContent = currency(product.price);
      const pointsPrice = document.createElement("span"); pointsPrice.className = "coaster-points-price"; pointsPrice.textContent = `${pointsCost} pts`;
      if (!redemptionsOnly) prices.append(price);
      prices.append(pointsPrice);
      const button = document.createElement("button"); button.type = "button"; button.className = "coaster-redeem-button"; button.textContent = redemptionsOnly ? "Resgatar" : "Resgatar com pontos"; button.disabled = points === null || points < pointsCost;
      const hint = document.createElement("small"); hint.className = "coaster-redeem-hint";
      hint.textContent = points === null ? "Saldo indisponível neste navegador." : points < pointsCost ? "Pontos insuficientes" : "Resgate demonstrativo";
      button.addEventListener("click", () => {
        const current = balance();
        if (current === null || current < pointsCost) { notice = "Saldo insuficiente ou indisponível para este resgate."; render(); return; }
        try {
          localStorage.setItem(pointsKey, String(current - pointsCost));
          notice = `Resgate demonstrativo de ${product.name} concluído. ${pointsCost} pontos descontados.`;
        } catch { notice = "Não foi possível salvar o resgate neste navegador."; }
        render();
      });
      info.append(name, prices, button, hint); card.append(image, info); grid.append(card);
    });
    target.append(grid);
    if (notice) { const status = document.createElement("p"); status.className = "coaster-redeem-status"; status.textContent = notice; target.append(status); }
  };
  const render = () => {
    const points = balance();
    renderPoints(points);
    renderShop(points, coaster.querySelector("[data-edition-shop]"));
    renderShop(points, document.querySelector("[data-edition-redemptions]"), true);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render); else render();
  window.addEventListener("storage", (event) => { if (!event.key || event.key === pointsKey || event.key.startsWith(`memora:${editionId}:shop-`)) render(); });
  window.addEventListener("pageshow", render);
  window.addEventListener("focus", render);
})();
