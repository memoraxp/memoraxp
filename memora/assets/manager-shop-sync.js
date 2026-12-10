(() => {
  const editionId = document.body.dataset.managerEdition;
  if (!editionId || editionId === "alberto-mina") return;
  const customKey = `memora:${editionId}:shop-products`;
  const escape = (value) => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const currency = (value) => Number(value).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const readCustom = () => { try { const data = JSON.parse(localStorage.getItem(customKey) || "[]"); return Array.isArray(data) ? data : []; } catch { return []; } };
  const renderProducts = () => {
    const list = document.querySelector("[data-custom-shop-list]"); if (!list) return;
    const products = window.MemoraProductCatalog.products(editionId);
    list.innerHTML = products.map((p) => `<article class="manager-shop-product"><img src="${escape(p.image)}" alt="${escape(p.name)}"><div class="manager-shop-product-info"><strong>${escape(p.name)}</strong><div class="manager-product-prices"><span>${escape(currency(p.price))}</span><span class="manager-points-price">200 pts</span></div><details class="manager-shop-edit"><summary>Editar produto</summary><form data-shop-edit-item="${escape(p.id)}" data-shop-default="${p.isDefault}"><label>Nome do produto<input name="productName" maxlength="120" value="${escape(p.name)}" required></label><label>Preço (R$)<input name="price" type="number" min="0" step="0.01" value="${p.price}" required></label><button class="memora-id-action-button" type="submit">Salvar</button><p data-shop-item-status aria-live="polite"></p></form></details>${p.isDefault ? "" : `<button type="button" class="memora-id-action-button" data-remove-shop-product="${escape(p.id)}">Remover produto</button>`}</div></article>`).join("") || "<p>Ainda não há nenhum produto cadastrado para esta edição.</p>";
  };
  const mount = () => {
    const shop = document.querySelector('[data-section="coaster"] .manager-shop');
    if (!shop || shop.querySelector("[data-add-shop-form]")) return;
    const grid = shop.querySelector(".manager-shop-grid"); if (!grid) return;
    grid.insertAdjacentHTML("afterend", `<div class="manager-shop-grid" data-custom-shop-list></div><details class="manager-add-shop"><summary>Adicionar produto</summary><form data-add-shop-form><label>Nome do produto<input name="productName" maxlength="120" required></label><label>Preço (R$)<input name="price" type="number" min="0" step="0.01" required></label><label>Imagem<input name="image" type="file" accept="image/*" required></label><button class="memora-id-action-button" type="submit">Salvar produto</button><p data-add-shop-status aria-live="polite"></p></form></details>`);
    renderProducts();
    const list = shop.querySelector("[data-custom-shop-list]");
    list.addEventListener("click", (event) => {
      const button = event.target.closest("[data-remove-shop-product]"); if (!button) return;
      try { localStorage.setItem(customKey, JSON.stringify(readCustom().filter((item) => item.id !== button.dataset.removeShopProduct))); renderProducts(); } catch { shop.querySelector("[data-add-shop-status]").textContent = "Não foi possível remover o produto neste navegador."; }
    });
    list.addEventListener("submit", (event) => {
      const form = event.target.closest("[data-shop-edit-item]"); if (!form) return;
      event.preventDefault(); const name = form.elements.productName.value.trim(); const price = Number(form.elements.price.value); const status = form.querySelector("[data-shop-item-status]");
      if (!name || !Number.isFinite(price) || price < 0) { status.textContent = "Informe um nome e preço válidos."; return; }
      try {
        if (form.dataset.shopDefault === "true") localStorage.setItem(window.MemoraProductCatalog.editKey(editionId, form.dataset.shopEditItem), JSON.stringify({ name, price }));
        else { const items = readCustom(); const item = items.find((product) => product.id === form.dataset.shopEditItem); if (!item) throw new Error("Produto não encontrado"); item.name = name; item.price = price; localStorage.setItem(customKey, JSON.stringify(items)); }
        renderProducts();
      } catch { status.textContent = "Não foi possível salvar neste navegador."; }
    });
    const form = shop.querySelector("[data-add-shop-form]");
    form.addEventListener("submit", (event) => {
      event.preventDefault(); const name = form.elements.productName.value.trim(); const price = Number(form.elements.price.value); const file = form.elements.image.files[0]; const status = form.querySelector("[data-add-shop-status]");
      if (!name || !Number.isFinite(price) || price < 0 || !file) { status.textContent = "Informe nome, preço e imagem."; return; }
      const reader = new FileReader(); reader.onload = () => { try { const list = readCustom(); list.push({ id: `product-${Date.now()}-${Math.random().toString(36).slice(2)}`, name, price, image: String(reader.result) }); localStorage.setItem(customKey, JSON.stringify(list)); renderProducts(); form.reset(); status.textContent = "Produto salvo neste navegador."; } catch { status.textContent = "Não foi possível salvar. Tente uma imagem menor."; } }; reader.onerror = () => { status.textContent = "Não foi possível ler a imagem."; }; reader.readAsDataURL(file);
    });
  };
  document.addEventListener("DOMContentLoaded", () => { new MutationObserver(mount).observe(document.body, { childList: true, subtree: true }); mount(); });
  window.addEventListener("storage", (event) => { if (!event.key || event.key.startsWith(`memora:${editionId}:shop-`)) renderProducts(); });
  window.addEventListener("focus", renderProducts);
})();
