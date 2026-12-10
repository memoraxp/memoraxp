(() => {
  if ((document.body.dataset.managerEdition || document.body.dataset.editionId) !== "alberto-mina") return;
  const customKey = "memora:alberto-mina:shop-products";
  const defaults = [
    { id: "1", name: "Caneca Memora Alberto Miná 01", price: 30, image: "assets/edicao-alberto-mina/produtos/Caneca%2001.png" },
    { id: "2", name: "Caneca Memora Alberto Miná 02", price: 30, image: "assets/edicao-alberto-mina/produtos/Caneca%2002.png" },
  ];
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
  const escape = (value) => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const currency = (value) => Number(value).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const products = () => {
    const fixed = defaults.map((product) => {
      const stored = read(`memora:alberto-mina:shop-product${product.id === "1" ? "" : ":2"}`, {});
      return { ...product, ...(typeof stored.name === "string" && stored.name.trim() ? { name: stored.name } : {}), ...(Number.isFinite(stored.price) && stored.price >= 0 ? { price: stored.price } : {}) };
    });
    const custom = read(customKey, []);
    return [...fixed, ...(Array.isArray(custom) ? custom.filter((item) => item && typeof item.name === "string" && Number.isFinite(item.price) && typeof item.image === "string") : [])];
  };
  const renderPublic = () => {
    const shop = document.querySelector("[data-alberto-public-shop]");
    if (!shop) return;
    shop.innerHTML = products().map((product) => `<article class="toninho-shop-item"><img src="${escape(product.image)}" alt="${escape(product.name)}"><div><h4>${escape(product.name)}</h4><p>${escape(currency(product.price))}</p></div></article>`).join("");
  };
  const renderCustom = () => {
    const list = document.querySelector("[data-custom-shop-list]");
    if (!list) return;
    list.innerHTML = products().filter((product) => !["1", "2"].includes(product.id)).map((product) => `<article class="manager-shop-product"><img src="${escape(product.image)}" alt="${escape(product.name)}"><div class="manager-shop-product-info"><strong>${escape(product.name)}</strong><div class="manager-product-prices"><span>${escape(currency(product.price))}</span><span class="manager-points-price">200 pts</span></div><button type="button" class="memora-id-action-button" data-remove-shop-product="${escape(product.id)}">Remover produto</button></div></article>`).join("");
  };
  const mountManager = () => {
    const shop = document.querySelector('[data-section="coaster"] .manager-shop');
    if (!shop || shop.querySelector("[data-add-shop-form]")) return;
    const grid = shop.querySelector(".manager-shop-grid");
    grid.insertAdjacentHTML("afterend", `<div class="manager-shop-grid" data-custom-shop-list></div><details class="manager-add-shop"><summary>Adicionar produto</summary><form data-add-shop-form><label>Nome do produto<input name="name" maxlength="120" required></label><label>Preço (R$)<input name="price" type="number" min="0" step="0.01" required></label><label>Imagem<input name="image" type="file" accept="image/*" required></label><button class="memora-id-action-button" type="submit">Salvar produto</button><p data-add-shop-status aria-live="polite"></p></form></details>`);
    renderCustom();
    shop.querySelector("[data-custom-shop-list]").addEventListener("click", (event) => {
      const button = event.target.closest("[data-remove-shop-product]");
      if (!button) return;
      try { const existing = read(customKey, []); localStorage.setItem(customKey, JSON.stringify((Array.isArray(existing) ? existing : []).filter((item) => item.id !== button.dataset.removeShopProduct))); renderCustom(); }
      catch { shop.querySelector("[data-add-shop-status]").textContent = "Não foi possível remover o produto neste navegador."; }
    });
    const form = shop.querySelector("[data-add-shop-form]");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = form.elements.name.value.trim(); const price = Number(form.elements.price.value); const file = form.elements.image.files[0];
      const status = form.querySelector("[data-add-shop-status]");
      if (!name || !Number.isFinite(price) || price < 0 || !file) { status.textContent = "Informe nome, preço e imagem."; return; }
      const reader = new FileReader();
      reader.onload = () => { try { const existing = read(customKey, []); const list = Array.isArray(existing) ? existing : []; list.push({ id: `product-${Date.now()}-${Math.random().toString(36).slice(2)}`, name, price, image: String(reader.result) }); localStorage.setItem(customKey, JSON.stringify(list)); renderCustom(); form.reset(); status.textContent = "Produto salvo neste navegador."; } catch { status.textContent = "Não foi possível salvar. Tente uma imagem menor."; } };
      reader.onerror = () => { status.textContent = "Não foi possível ler a imagem."; };
      reader.readAsDataURL(file);
    });
  };
  const refresh = () => { renderPublic(); renderCustom(); };
  document.addEventListener("DOMContentLoaded", () => { renderPublic(); if (document.body.dataset.managerEdition) { new MutationObserver(mountManager).observe(document.body, { childList: true, subtree: true }); mountManager(); } });
  window.addEventListener("storage", (event) => { if (!event.key || event.key.startsWith("memora:alberto-mina:shop-product")) refresh(); });
  window.addEventListener("focus", refresh);
  window.addEventListener("pageshow", refresh);
})();
