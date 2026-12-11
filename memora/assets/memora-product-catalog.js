(() => {
  const defaults = {
    "alberto-mina": [
      { id: "base-1", name: "Caneca Memora Alberto Miná 01", price: 30, image: "assets/edicao-alberto-mina/produtos/Caneca%2001.png" },
      { id: "base-2", name: "Caneca Memora Alberto Miná 02", price: 30, image: "assets/edicao-alberto-mina/produtos/Caneca%2002.png" },
      { id: "camiseta-1", name: "Camiseta Memora UFC", price: 50, points: 700, image: "assets/edicao-alberto-mina/produtos/Camiseta Memora UFC em Preto e Vermelho.png" },
      { id: "camiseta-2", name: "Camiseta UFC Biografia", price: 50, points: 700, image: "assets/edicao-alberto-mina/produtos/Camiseta UFC Biografia em Preto e Vermelho.png" },
      { id: "camiseta-3", name: "Camiseta MMA Alberto Miná", price: 50, points: 700, image: "assets/edicao-alberto-mina/produtos/Camiseta Vermelha MMA Alberto Mina.png" },
    ],
    "vito-quintans": [
      { id: "base-1", name: "Caneca Memora Vito Quintans 01", price: 30, image: "assets/edicao-vito-quintans/produtos/Caneca%2001.png" },
    ],
    aura: [
      { id: "base-1", name: "Caneca Memora Aura #1 - Branca", price: 30, image: "assets/edicao-aura/produtos/Caneca%2003.png" },
      { id: "base-2", name: "Caneca Memora Aura #1 - Branca", price: 30, image: "assets/edicao-aura/produtos/Caneca%2004.png" },
    ],
    distance: [
      { id: "base-1", name: "Caneca Memora DAB #1 - Branca", price: 30, image: "assets/edicao-distance-and-belief/produtos/Caneca%2007.png" },
      { id: "base-2", name: "Caneca Memora DAB #2 - Branca", price: 30, image: "assets/edicao-distance-and-belief/produtos/Caneca%2008.png" },
    ],
    fourkaos: [
      { id: "base-1", name: "Caneca Memora Fourkaos #1 - Preta", price: 30, image: "assets/edicao-fourkaos/produtos/Caneca%2001.png" },
      { id: "base-2", name: "Caneca Memora Fourkaos #1 - Preta", price: 30, image: "assets/edicao-fourkaos/produtos/Caneca%2002.png" },
    ],
    "toninho-borbo-biplano": [
      { id: "base-1", name: "Caneca Memora Toninho Borbo #1 - Branca", price: 30, image: "assets/edicao-toninho-borbo-biplano/produtos/Caneca%2005.png" },
      { id: "base-2", name: "Caneca Memora Toninho Borbo #1 - Branca", price: 30, image: "assets/edicao-toninho-borbo-biplano/produtos/Caneca%2006.png" },
    ],
  };
  const read = (key, fallback) => { try { const value = localStorage.getItem(key); return value === null ? fallback : JSON.parse(value); } catch { return fallback; } };
  const editKey = (edition, productId) => edition === "alberto-mina" && (productId === "base-1" || productId === "base-2") ? `memora:${edition}:shop-product${productId === "base-1" ? "" : ":2"}` : `memora:${edition}:shop-default:${productId}`;
  const products = (edition) => {
    const fixed = (defaults[edition] || []).map((product) => {
      const saved = read(editKey(edition, product.id), {}) || {};
      return { ...product, name: typeof saved.name === "string" && saved.name.trim() ? saved.name : product.name, price: Number.isFinite(saved.price) && saved.price >= 0 ? saved.price : product.price, isDefault: true };
    });
    const custom = read(`memora:${edition}:shop-products`, []);
    return [...fixed, ...(Array.isArray(custom) ? custom.filter((item) => item && typeof item.name === "string" && Number.isFinite(item.price) && item.price >= 0 && typeof item.image === "string" && /^(data:image\/|assets\/)/i.test(item.image)).map((item) => ({ ...item, isDefault: false })) : [])];
  };
  window.MemoraProductCatalog = { products, editKey };
})();
