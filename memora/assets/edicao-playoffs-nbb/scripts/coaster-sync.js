(() => {
  const shopKey = "memora:playoffs-nbb:shop-products";
  const pointsKey = "memora:playoffs-nbb:token-points:1";
  const formatPrice = (value) => Number(value).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const renderShop = () => {
    const target = document.querySelector("[data-playoffs-shop]");
    if (!target) return;
    let products = [];
    try { const saved = JSON.parse(localStorage.getItem(shopKey) || "[]"); if (Array.isArray(saved)) products = saved.filter((p) => p && typeof p.name === "string" && Number.isFinite(p.price) && p.price >= 0 && typeof p.image === "string" && /^(data:image\/|assets\/)/i.test(p.image)); } catch { /* Keep the empty state. */ }
    target.replaceChildren();
    if (!products.length) { const empty = document.createElement("p"); empty.textContent = "Ainda não há nenhum produto cadastrado para este token."; target.append(empty); return; }
    const grid = document.createElement("div"); grid.className = "playoffs-shop-grid";
    products.forEach((product) => {
      const card = document.createElement("article"); card.className = "playoffs-shop-product";
      const image = document.createElement("img"); image.src = product.image; image.alt = product.name;
      const info = document.createElement("div"); const name = document.createElement("strong"); name.textContent = product.name;
      const price = document.createElement("span"); price.textContent = formatPrice(product.price);
      info.append(name, price); card.append(image, info); grid.append(card);
    });
    target.append(grid);
  };
  const renderPoints = () => {
    const target = document.querySelector("[data-playoffs-points]"); if (!target) return;
    let points = 55;
    try {
      const saved = localStorage.getItem(pointsKey);
      if (saved === null) localStorage.setItem(pointsKey, "55");
      else { const parsed = Number(saved); if (Number.isSafeInteger(parsed) && parsed >= 0) points = parsed; }
    } catch { /* Show the initial demonstration balance. */ }
    target.textContent = points.toLocaleString("pt-BR");
  };
  const render = () => { renderShop(); renderPoints(); };
  document.addEventListener("DOMContentLoaded", render);
  window.addEventListener("storage", (event) => { if (!event.key || event.key === shopKey || event.key === pointsKey) render(); });
  window.addEventListener("pageshow", render);
  window.addEventListener("focus", render);
})();
