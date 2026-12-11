(() => {
  const themeStorageKey = "memora-manager-theme";
  const lightThemeValue = "light";

  const readSavedTheme = () => {
    try {
      return window.localStorage.getItem(themeStorageKey);
    } catch (error) {
      return "";
    }
  };

  const persistTheme = (theme) => {
    try {
      window.localStorage.setItem(themeStorageKey, theme === lightThemeValue ? lightThemeValue : "dark");
    } catch (error) {
      // Theme preference is progressive enhancement; the UI still works without storage.
    }
  };

  const applyManagerTheme = (theme) => {
    const isLight = theme === lightThemeValue;
    document.documentElement.dataset.managerTheme = isLight ? lightThemeValue : "dark";
    if (document.body) document.body.dataset.theme = isLight ? lightThemeValue : "dark";
    document.querySelectorAll("[data-manager-theme-toggle]").forEach((toggle) => {
      toggle.checked = isLight;
      toggle.setAttribute("aria-checked", String(isLight));
    });
  };

  applyManagerTheme(readSavedTheme());
  const profile = {
    name: "Guilherme",
    type: "Manager da banda Aura",
    contact: ["Instagram @aura.banda", "WhatsApp: (83) 98888-1200", "guilherme@memora.app"],
    avatar: "assets/home/avatar.png",
    stats: {
      Edições: 1,
      "Vendas totais": 42,
      "Tokens ativos": 31,
      Comunidade: 537,
    },
  };

  const editions = [
    {
      id: "aura",
      name: "Edição Aura",
      module: "Artist",
      status: "ativa",
      image: "assets/edicao-distance-and-belief/imagens/Capa.jpg",
      digitalCard: {
        front: "assets/edicao-aura/wallpapers/WP04.png",
        back: "assets/edicao-aura/wallpapers/WP03.png",
      },
      wallpapers: [
        { name: "WP03.png", src: "assets/edicao-aura/wallpapers/WP03.png" },
        { name: "WP04.png", src: "assets/edicao-aura/wallpapers/WP04.png" },
      ],
      tile: "assets/edicao-aura/tokens/MC1.png",
      managerPage: "manager-aura.html",
      publicPage: "edicao-aura.html",
      titleLogo: "assets/edicao-aura/logo/Aura logo.png",
      manager: {
        name: "Guilherme",
        type: "Manager da banda Aura",
        contact: ["Instagram @aura.banda", "WhatsApp: (83) 98888-1200", "guilherme@memora.app"],
        avatar: "assets/home/avatar.png",
        stats: { Edições: 1, "Vendas totais": 42,
      "Tokens ativos": 31, Comunidade: 537 },
      },
      sold: 42,
      activeTokens: 31,
      unitPrice: 50,
      tokenCode: "AURA",
      tokenTotal: 100,
      qrReads: 621,
      checkins: 0,
      revenue: "R$ 1.470,00",
      emergency: 84,
      stock: 27,
      campaign: "R$ 6.800,00 de R$ 10.000,00",
      collectors: [
        { name: "Lia Ramos", instagram: "@liaramos", phone: "(83) 99911-2300", status: "ativo", consent: true, health: "Alergia a dipirona", emergency: "Caio Ramos - (83) 98800-1200" },
        { name: "Bruno Lins", instagram: "@brunolins", phone: "(83) 98777-4500", status: "ativo", consent: false },
        { name: "Taina Alves", instagram: "@taina.alves", phone: "(83) 98123-0002", status: "pausado", consent: true, health: "Uso continuo de bombinha", emergency: "Marcia Alves - (83) 98110-4000" },
      ],
      links: ["Instagram", "Site oficial", "Realidade aumentada", "Loja", "Conteúdo exclusivo"],
      logs: ["João Pessoa - hoje, 14:18", "Campina Grande - ontem, 21:04", "Recife - 23 jun, 19:52"],
      points: [{ name: "Galeria Estação Cabo Branco", allocated: 35, sold: 18 }, { name: "Loja Memora Online", allocated: 40, sold: 17 }, { name: "Ateliê Aura", allocated: 25, sold: 7 }],
      memories: ["Foto da montagem da exposicao", "Relato da artista sobre a primeira tiragem", "Prints dos primeiros colecionadores"],
    },
    {
      id: "distance",
      name: "Edição Distance And Belief",
      module: "Music",
      status: "ativa",
      image: "assets/edicao-distance-and-belief/imagens/Capa.jpg",
      wallpapers: [
        { name: "WP01.png", src: "assets/edicao-toninho-borbo-biplano/wallpapers/WP01.png" },
        { name: "WP02.png", src: "assets/edicao-toninho-borbo-biplano/wallpapers/WP02.png" },
      ],
      tile: "assets/edicao-distance-and-belief/tokens/MC2.png",
      managerPage: "manager-distance-and-belief.html",
      publicPage: "edicao-distance-and-belief.html",
      titleLogo: "assets/edicao-distance-and-belief/logo/distance.png",
      manager: {
        name: "Arthur Miná",
        type: "Manager da edição Distance And Belief",
        contact: ["Instagram @arthurmina", "arthur@memora.app"],
        avatar: "assets/home/avatar.png",
        stats: { Edições: 1, "Vendas totais": 57,
      "Tokens ativos": 36, Comunidade: 3 },
      },
      sold: 57,
      activeTokens: 36,
      unitPrice: 50,
      tokenCode: "ADAB",
      tokenTotal: 100,
      qrReads: 304,
      checkins: 0,
      revenue: "R$ 1.995,00",
      emergency: 31,
      stock: 7,
      campaign: "Campanha nao ativa neste modulo",
      collectors: [
        { name: "Nina Torres", instagram: "@ninatorres", phone: "(83) 98812-6688", status: "ativo", consent: false },
        { name: "Pedro Maia", instagram: "@pedromaia", phone: "(83) 99904-1122", status: "ativo", consent: true, health: "Restricao alimentar registrada", emergency: "Luiza Maia - (83) 99904-7788" },
        { name: "Rafa Nunes", instagram: "@rafanunes", phone: "(83) 98722-5001", status: "ativo", consent: false },
      ],
      links: ["Instagram", "Playlist", "Site oficial", "Conteúdo exclusivo", "Loja"],
      logs: ["São Paulo - hoje, 10:09", "João Pessoa - ontem, 18:33", "Curitiba - 22 jun, 23:12"],
      points: [{ name: "Bandcamp", allocated: 35, sold: 21 }, { name: "Loja do artista", allocated: 35, sold: 19 }, { name: "Evento de lançamento", allocated: 30, sold: 17 }],
      memories: ["Video de ensaio", "Making of da capa", "Playlist comentada faixa a faixa"],
    },
    {
      id: "fourkaos",
      name: "Edição Fourkaos",
      module: "Stage",
      status: "ativa",
      image: "assets/edicao-fourkaos/imagens/fourkaos-background.jpg",
      digitalCard: { front: "assets/edicao-fourkaos/wallpapers/WP07.png", back: "assets/edicao-fourkaos/wallpapers/WP08.png" },
      wallpapers: [
        { name: "WP07.png", src: "assets/edicao-fourkaos/wallpapers/WP07.png" },
        { name: "WP08.png", src: "assets/edicao-fourkaos/wallpapers/WP08.png" },
      ],
      tile: "assets/edicao-fourkaos/tokens/MC3.png",
      managerPage: "manager-fourkaos.html",
      publicPage: "edicao-fourkaos.html",
      titleLogo: "assets/edicao-fourkaos/logo/LOGO FOURKAOS.png",
      manager: {
        name: "Johnny",
        type: "Manager da banda Fourkaos",
        contact: ["Instagram @fourkaos", "WhatsApp: (83) 98844-9000", "johnny@memora.app"],
        avatar: "assets/home/avatar.png",
        stats: { Edições: 1, "Vendas totais": 68,
      "Tokens ativos": 24, Comunidade: 3 },
      },
      sold: 68,
      activeTokens: 24,
      unitPrice: 50,
      tokenCode: "FKOS",
      tokenTotal: 100,
      qrReads: 774,
      checkins: 241,
      revenue: "R$ 2.380,00",
      emergency: 187,
      stock: 8,
      campaign: "R$ 11.420,00 de R$ 16.000,00",
      collectors: [
        { name: "Iago Ferraz", instagram: "@iagoferraz", phone: "(83) 98844-9000", status: "check-in realizado", consent: true, health: "Diabético", emergency: "Renata Ferraz - (83) 98844-9010" },
        { name: "Mel Duarte", instagram: "@melduarte", phone: "(83) 99915-4421", status: "check-in realizado", consent: true, health: "Ansiedade em multidões", emergency: "Bia Duarte - (83) 99915-1111" },
        { name: "Cesar Brito", instagram: "@cesarbrito", phone: "(83) 98770-8181", status: "comprador", consent: false },
      ],
      links: ["Instagram", "Site oficial", "Playlist", "Loja", "Conteúdo exclusivo"],
      logs: ["Casa de Show Aurora - hoje, 22:11", "Casa de Show Aurora - hoje, 21:48", "Portaria lateral - hoje, 21:07"],
      points: [{ name: "Bilheteria Aurora", allocated: 40, sold: 31 }, { name: "Sympla", allocated: 35, sold: 24 }, { name: "Loja da banda", allocated: 25, sold: 13 }],
      memories: ["Check-ins da noite", "Setlist fotografado", "Relatos da comunidade no pós-show"],
    },
    {
      id: "toninho-borbo-biplano",
      name: "Edição Toninho Borbo | Biplano",
      module: "Music",
      status: "ativa",
      image: "assets/edicao-toninho-borbo-biplano/imagens/Capatoninho.jpg",
      wallpapers: [
        { name: "WP01.png", src: "assets/edicao-toninho-borbo-biplano/wallpapers/WP01.png" },
        { name: "WP02.png", src: "assets/edicao-toninho-borbo-biplano/wallpapers/WP02.png" },
      ],
      tile: "assets/edicao-toninho-borbo-biplano/tokens/MC4.png",
      managerPage: "manager-toninho-borbo-biplano.html",
      publicPage: "edicao-toninho-borbo-biplano.html",
      titleLogo: "assets/edicao-toninho-borbo-biplano/logo/toninho-biplano-logo.png",
      manager: {
        name: "Toninho Borbo",
        type: "Manager da edição Biplano",
        contact: ["Instagram @toninhoborbo", "WhatsApp: (83) 98800-1978", "toninho@memora.app"],
        avatar: "assets/home/avatar.png",
        stats: { Edições: 1, "Vendas totais": 67,
      "Tokens ativos": 0, Comunidade: 3 },
      },
      sold: 67,
      activeTokens: 0,
      unitPrice: 50,
      tokenCode: "TBRB",
      tokenTotal: 100,
      qrReads: 412,
      checkins: 0,
      revenue: "R$ 2.345,00",
      emergency: 37,
      stock: 33,
      campaign: "R$ 7.200,00 de R$ 12.000,00",
      collectors: [
        { name: "Helena Brito", instagram: "@helenabrito", phone: "(83) 98820-1978", status: "ativo", consent: true, health: "Contato de emergencia registrado", emergency: "Rui Brito - (83) 98820-1979" },
        { name: "Marcos Lima", instagram: "@marcoslima", phone: "(83) 98710-2018", status: "ativo", consent: false },
        { name: "Clara Vasconcelos", instagram: "@clara.v", phone: "(83) 99980-2016", status: "ativo", consent: true, health: "Restricao alimentar", emergency: "Ana Vasconcelos - (83) 99980-2017" },
      ],
      links: ["Instagram", "Álbum", "Rádio Biplano", "Loja", "Conteúdo exclusivo"],
      logs: ["Campina Grande - hoje, 12:04", "João Pessoa - ontem, 20:11", "Recife - 24 jun, 18:06"],
      points: [
        { name: "Venda direta - Toninho Borbo", allocated: 25, sold: 19 },
        { name: "Cine S\u00e3o Jos\u00e9", allocated: 25, sold: 15 },
        { name: "Livraria Nobel", allocated: 25, sold: 11 },
        { name: "Banca do Orlando", allocated: 25, sold: 22 },
      ],
      memories: ["Entrevista de 2016 sobre Biplano", "Faixas favoritas do Toninho", "Registros da criação do album"],
    },
    {
      id: "black-phoenix", name: "Edição Black Phoenix", module: "Music", status: "ativa",
      image: "assets/edicao-black-phoenix/imagens/Black Phoenix.jpg", tile: "assets/edicao-black-phoenix/tokens/MC6.png",
      wallpapers: [{ name: "Black Phoenix", src: "assets/edicao-black-phoenix/imagens/Black Phoenix.jpg" }],
      digitalCard: { front: "assets/edicao-black-phoenix/tokens/MC6.png" },
      managerPage: "manager-black-phoenix.html", publicPage: "edicao-black-phoenix.html",
      titleLogo: "assets/edicao-black-phoenix/logo/Logotipo Black Phoenix Angular.png",
      manager: { name: "Black Phoenix", type: "Manager da banda", contact: [], avatar: "assets/edicao-black-phoenix/tokens/MC6.png", stats: { Edições: 1, "Vendas totais": 0, "Tokens ativos": 0, Comunidade: 0 } },
      sold: 0, activeTokens: 0, unitPrice: 50, tokenCode: "BLPH", tokenTotal: 100, qrReads: 0, checkins: 0, revenue: "R$ 0,00", emergency: 0, stock: 100, campaign: "A definir",
      collectors: [], links: ["Página da edição"], logs: [], points: [], memories: []
    },
    {
      id: "alberto-mina", name: "Edição Alberto Miná", module: "Artist", status: "em preparação",
      image: "assets/edicao-alberto-mina/treino.jpg", tile: "assets/edicao-alberto-mina/tokens/MC7.png",
      wallpapers: [], digitalCard: { front: "assets/edicao-alberto-mina/tokens/MC7.png" },
      managerPage: "manager-alberto-mina.html", publicPage: "edicao-alberto-mina.html",
      manager: { name: "Alberto Miná", type: "Realizador da edição Alberto Miná", contact: [], avatar: "assets/edicao-alberto-mina/tokens/MC7.png", stats: { Edições: 1, "Vendas totais": 18, "Tokens ativos": 14, Comunidade: 0 } },
      sold: 18, activeTokens: window.albertoComunidade?.activeTokens ?? 14, unitPrice: 50, tokenCode: "", tokenTotal: 50, qrReads: 0, checkins: 0, revenue: "R$ 900,00", emergency: 0, stock: 32, campaign: "A definir",
      collectors: [], links: ["Página da edição"], logs: [], points: [{ name: "Alberto Miná", allocated: 10, sold: 6 }, { name: "Blackbelt", allocated: 20, sold: 6 }, { name: "Academia Fialho", allocated: 20, sold: 6 }], memories: []
    },
    {
      id: "vito-quintans", name: "Edição Vito Quintans", module: "Artist", status: "em preparação",
      image: "assets/edicao-vito-quintans/imagens/obra.jpg", tile: "assets/edicao-vito-quintans/tokens/MC8.png",
      wallpapers: [], digitalCard: { front: "assets/edicao-vito-quintans/tokens/MC8.png" },
      managerPage: "manager-vito-quintans.html", publicPage: "edicao-vito-quintans.html",
      manager: { name: "Vito Quintans", type: "Artista e realizador", contact: [], avatar: "assets/edicao-vito-quintans/imagens/retrato.jpg", stats: { Edições: 1, "Vendas totais": 0, "Tokens ativos": 0, Comunidade: 0 } },
      sold: 0, activeTokens: 0, unitPrice: 50, tokenCode: "", tokenTotal: 0, qrReads: 0, checkins: 0, revenue: "R$ 0,00", emergency: 0, stock: 0, campaign: "A definir",
      collectors: [], links: ["Página da edição"], logs: [], points: [], memories: []
    },
    {
      id: "playoffs-nbb",
      name: "Playoffs NBB ? Unifacisa x Corinthians",
      module: "Stage",
      status: "ativa",
      image: "assets/edicao-playoffs-nbb/imagens/CF.jpg",
      digitalCard: { front: "assets/edicao-playoffs-nbb/wallpapers/WPF1.png", back: "assets/edicao-playoffs-nbb/wallpapers/MF2.png" },
      wallpapers: [{ name: "WPF1", src: "assets/edicao-playoffs-nbb/wallpapers/WPF1.png" }, { name: "MF2", src: "assets/edicao-playoffs-nbb/wallpapers/MF2.png" }],
      tile: "assets/edicao-playoffs-nbb/tokens/MC5.png",
      managerPage: "manager-playoffs-nbb.html",
      publicPage: "edicao-playoffs-nbb.html",
      titleLogo: "assets/edicao-playoffs-nbb/logo/logounifacisa.png",
      titleLogoAlt: "Unifacisa",
      manager: { name: "Unifacisa", type: "Realizador da edi??o Playoffs NBB", contact: ["Memora Stage", "Opera??o do evento", "facisa@memora.app"], avatar: "assets/edicao-playoffs-nbb/tokens/m5.png", stats: { "Edi??es": 1, "Tokens totais": 300, "Tokens ativados": 225, Comunidade: 225 } },
      sold: 225, activeTokens: 225, unitPrice: 50, tokenCode: "NBB", tokenTotal: 300,
      qrReads: 744, checkins: 318, revenue: "R$ 18.600,00", emergency: 19, stock: 75,
      campaign: "Cr?ditos do evento em modo de prot?tipo",
      collectors: [
        { name: "Marina Alves", instagram: "@marina.nbb", phone: "(83) 99911-2026", status: "check-in realizado", consent: true, health: "Alergia informada com consentimento", emergency: "Contato autorizado - (83) 98800-2026" },
        { name: "Carlos Ribeiro", instagram: "@carlos.facisa", phone: "oculto", status: "token ativo", consent: false },
        { name: "Joana Lima", instagram: "@joana.torcida", phone: "(83) 98777-5511", status: "check-in realizado", consent: true, health: "Sem observa??es", emergency: "Contato autorizado - (83) 98877-5511" },
      ],
      links: ["P?gina p?blica", "Mapa de acesso", "Regulamento", "Difusora", "Suporte"],
      logs: ["Port?o principal - hoje, 19:24", "Arquibancada - hoje, 19:11", "Loja oficial - hoje, 18:52"],
      points: [{ name: "Facisa", allocated: 100, sold: 75 }, { name: "Banca do Orlando", allocated: 50, sold: 25 }, { name: "Partage Shopping", allocated: 100, sold: 75 }, { name: "Shopping Luiza Motta", allocated: 50, sold: 50 }],
      memories: ["Abertura dos port?es", "Aquecimento das equipes", "In?cio da partida", "Intervalo", "Lance decisivo", "Resultado final"],
    },
  ];


  const state = { activeIndex: 0, pushIndex: 0, whatsappIndex: 0 };
  let hiveScrollFrame = 0;

  const escapeHtml = (value) =>
    String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const difusoraStorageKey = "memora:difusora:feed";

  const readDifusoraRecords = () => {
    try {
      const parsed = JSON.parse(window.localStorage.getItem(difusoraStorageKey) || "[]");
      return Array.isArray(parsed) ? parsed.filter((item) => item && item.text) : [];
    } catch (error) {
      return [];
    }
  };

  const writeDifusoraRecord = (record) => {
    const records = [record, ...readDifusoraRecords().filter((item) => item.id !== record.id)].slice(0, 50);
    window.localStorage.setItem(difusoraStorageKey, JSON.stringify(records));
  };

  const clearDifusoraHistory = () => {
    try {
      const editionId = activeEdition().id;
      window.localStorage.setItem(difusoraStorageKey, JSON.stringify(readDifusoraRecords().filter((item) => item.editionId !== editionId)));
      const messageField = document.querySelector("[data-push-message]");
      if (messageField) messageField.value = "";
      updatePushPreview();
      openModal("Histórico limpo", "Os comunicados desta edição foram apagados neste navegador.");
    } catch (error) {
      openModal("Falha ao limpar", "Não foi possível limpar o histórico local da Difusora.");
    }
  };
  const publishDifusoraPost = () => {
    const messageField = document.querySelector("[data-push-message]");
    const message = messageField?.value.trim() || "";
    const edition = editions[state.pushIndex];

    if (!message) {
      openModal("Mensagem vazia", "Escreva um comunicado antes de publicar na Difusora.");
      messageField?.focus();
      return;
    }

    const record = {
      id: `manager-${edition.id}-${Date.now()}`,
      author: profile.name,
      createdAt: new Date().toISOString(),
      editionId: edition.id,
      editionName: edition.name,
      tag: `comunicado - ${edition.name}`,
      text: message,
      metrics: `${edition.activeTokens} destinatarios - 0 respostas`,
      source: "memora-manager",
    };

    try {
      writeDifusoraRecord(record);
      messageField.value = "";
      updatePushPreview();
      openModal("Push publicado", `Comunicado publicado na página de ${edition.name} neste navegador.`);
    } catch (error) {
      openModal("Falha ao publicar", "Não foi possível registrar esta mensagem no feed local do Memora ID.");
    }
  };

  const formatCurrency = (value) => Number(value || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  const salePoints = (edition) => Array.isArray(edition.points) && edition.points.every((point) => point && typeof point === "object" && "sold" in point)
    ? edition.points
    : [];
  const editionSold = (edition) => salePoints(edition).reduce((total, point) => total + Number(point.sold || 0), 0) || Number(edition.sold || 0);
  const editionAvailable = (edition) => {
    const points = salePoints(edition);
    if (edition.id === "alberto-mina") return Math.max(0, tokenTotalForEdition(edition) - editionSold(edition));
    return points.length
      ? points.reduce((total, point) => total + Math.max(0, Number(point.allocated || 0) - Number(point.sold || 0)), 0)
      : Math.max(0, tokenTotalForEdition(edition) - Number(edition.activeTokens || 0) - editionSold(edition));
  };
  const editionRevenue = (edition) => formatCurrency(editionSold(edition) * Number(edition.unitPrice || 0));
  const editionUnitPrice = (edition) => edition.unitPrice ? formatCurrency(edition.unitPrice) : "Nao definido";

  const moneyMetric = (edition) => [
    ["Vendas", editionSold(edition)],
    ["Tokens ativos", edition.activeTokens],
    ["Leituras QR", edition.qrReads],
    ["Check-ins", edition.checkins],
    ["Valor unitario da peca", editionUnitPrice(edition)],
    ["Receita", edition.unitPrice ? editionRevenue(edition) : edition.revenue],
  ];

  const getCells = () => Array.from(document.querySelectorAll("[data-edition-index]"));
  const activeEdition = () => editions[state.activeIndex];
  const scopedEditionId = () => document.body?.dataset.managerEdition || "";
  const isScopedManagerPage = () => Boolean(scopedEditionId());
  const editionIndexById = (id) => editions.findIndex((edition) => edition.id === id);
  const hasTokenInventory = (edition) => Boolean(edition.tokenCode && edition.tokenTotal);
  const tokenTotalForEdition = (edition) => Number(edition.tokenTotal ?? (edition.sold + edition.stock || 100));
  const digitalCardStorageKey = (side, edition = activeEdition()) => `memora:${edition.id}:card${side === "front" ? "Front" : "Back"}`;
  const editionCoverStorageKey = (edition = activeEdition()) => `memora:${edition.id}:editionCover`;
  const editionCoverConfiguredStorageKey = (edition = activeEdition()) => `memora:${edition.id}:editionCoverConfigured`;
  const fallbackWallpapers = [
    { name: "WP01.png", src: "assets/edicao-toninho-borbo-biplano/wallpapers/WP01.png" },
    { name: "WP02.png", src: "assets/edicao-toninho-borbo-biplano/wallpapers/WP02.png" },
  ];
  const wallpaperStorageKey = (edition = activeEdition()) => `memora:${edition.id}:wallpapers`;
  const wallpaperConfiguredStorageKey = (edition = activeEdition()) => `memora:${edition.id}:wallpapersConfigured`;
  const defaultWallpapers = (edition = activeEdition()) => edition.wallpapers || fallbackWallpapers;
  let pendingWallpapers = null;

  const renderTokenIcons = (edition) => {
    const total = tokenTotalForEdition(edition);
    return Array.from({ length: total }, (_, index) => {
      const tokenNumber = index + 1;
      const tokenLabel = `${edition.tokenCode || "MEMO"}-${String(tokenNumber).padStart(3, "0")}`;
      const isActive = tokenNumber <= edition.activeTokens;
      const isSold = tokenNumber > edition.activeTokens && tokenNumber <= editionSold(edition);
      const tokenStatus = isActive ? "ativado" : isSold ? "vendido" : "disponivel para venda";
      const statusClass = isActive ? "is-active" : isSold ? "is-sold" : "is-available";
      return `
        <span
          class="manager-token-hex ${statusClass}"
          title="Token ${escapeHtml(tokenLabel)}: ${tokenStatus}"
          aria-label="Token ${escapeHtml(tokenLabel)}: ${tokenStatus}"
          role="img"
        ></span>
      `;
    }).join("");
  };

  const syncProfileToEdition = (edition) => {
    if (!edition?.manager) return;
    profile.name = edition.manager.name;
    profile.type = edition.manager.type;
    profile.contact = edition.manager.contact;
    profile.avatar = edition.manager.avatar;
    profile.stats = edition.manager.stats;
  };

  const updateManagerChrome = (edition) => {
    const managerName = edition.manager?.name || profile.name;
    document.title = `${managerName} | Memora Manager`;

    const managerTitle = document.querySelector("#manager-title");
    if (managerTitle) {
      if (edition.id === "playoffs-nbb") {
        managerTitle.innerHTML = 'Playoffs NBB <span class="manager-title-subtitle">Unifacisa x Corinthians</span>';
      } else if (edition.titleLogo) {
        managerTitle.innerHTML = `<img class="manager-title-logo" src="${escapeHtml(edition.titleLogo)}" alt="${escapeHtml(edition.name)}">`;
      } else {
        managerTitle.textContent = edition.name.replace(/^Edição\s+/i, "");
      }
    }

    const heroEyebrow = document.querySelector(".manager-hero-copy .eyebrow");
    if (heroEyebrow) heroEyebrow.textContent = "manager da edição";

    const heroCopy = document.querySelector(".manager-hero-copy > p:last-child");
    if (heroCopy) heroCopy.textContent = `Painel de ${managerName} para operar ${edition.name}, acompanhar a comunidade e publicar comunicados na Difusora.`;

    const heroStatus = document.querySelector(".manager-hero-status span");
    if (heroStatus) heroStatus.textContent = `edição ${edition.status}`;

    const heroHint = document.querySelector(".manager-hero-status small");
    if (heroHint) heroHint.textContent = isScopedManagerPage() ? "Edição selecionada" : "Selecione um favo para abrir o painel da edição.";

    const accountLink = document.querySelector(".login-cta");
    if (accountLink) accountLink.textContent = managerName;

    const publicLink = document.querySelector("[data-panel-public-link]");
    if (publicLink) {
      publicLink.href = edition.publicPage;
      publicLink.textContent = "Ver página da edição";
      publicLink.setAttribute("aria-label", `Abrir página pública de ${edition.name}`);
    }
  };

  const renderEditionHive = () => {
    const track = document.querySelector("[data-edition-grid]");
    if (!track) return;

    const visibleEditions = isScopedManagerPage()
      ? editions.filter((edition) => edition.id === scopedEditionId())
      : editions;

    track.innerHTML = visibleEditions
      .map((edition) => {
        const index = editionIndexById(edition.id);
        return `
          <button class="memora-id-honeycomb-cell" type="button" data-edition-index="${index}" aria-label="Favo ${index + 1} - Manager de ${escapeHtml(edition.name)}" aria-pressed="false">
            <img src="${escapeHtml(edition.tile)}" alt="Favo ${index + 1} de ${escapeHtml(edition.name)}">
          </button>
        `;
      })
      .join("");
  };

  const syncHiveEdgePadding = () => {
    const viewport = document.querySelector("[data-hive-viewport]");
    const track = document.querySelector("[data-edition-grid]");
    const firstCell = getCells()[0];
    if (!viewport || !track || !firstCell) return;
    const edgePadding = Math.max(0, (viewport.clientWidth - firstCell.offsetWidth) / 2);
    track.style.paddingInline = `${edgePadding}px`;
  };

  const animateHiveScroll = (viewport, left, behavior) => {
    window.cancelAnimationFrame(hiveScrollFrame);
    if (behavior === "auto" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      viewport.scrollTo({ left, behavior: "auto" });
      return;
    }
    const start = viewport.scrollLeft;
    const distance = left - start;
    const startedAt = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - startedAt) / 260);
      viewport.scrollLeft = start + distance * (1 - Math.pow(1 - progress, 3));
      if (progress < 1) hiveScrollFrame = window.requestAnimationFrame(tick);
    };
    hiveScrollFrame = window.requestAnimationFrame(tick);
  };

  const centerActiveCell = (behavior = "smooth") => {
    const viewport = document.querySelector("[data-hive-viewport]");
    const activeCell = document.querySelector("[data-edition-index].is-active");
    if (!viewport || !activeCell) return;
    syncHiveEdgePadding();
    const left = activeCell.offsetLeft - (viewport.clientWidth - activeCell.offsetWidth) / 2;
    animateHiveScroll(viewport, left, behavior);
  };

  const renderProfile = () => {
    document.querySelector("[data-profile-name]").textContent = profile.name;
    document.querySelector("[data-profile-type]").textContent = profile.type;
    document.querySelector("[data-profile-contact]").innerHTML = profile.contact.map((item) => `<span>${escapeHtml(item)}</span>`).join("");
    const avatar = document.querySelector("[data-profile-avatar]");
    avatar.src = profile.avatar;
    avatar.alt = `Avatar do realizador ${profile.name}`;
    document.querySelector("[data-profile-stats]").innerHTML = Object.entries(profile.stats)
      .map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`)
      .join("");
  };

  const renderPanel = () => {
    const edition = activeEdition();
    syncProfileToEdition(edition);
    renderProfile();
    updateManagerChrome(edition);
    document.querySelector("[data-panel-title]").textContent = edition.name;
    document.querySelector("[data-panel-module]").textContent = `Modulo comercial ${edition.module}`;
    document.querySelector("[data-panel-status]").textContent = `Status ${edition.status}`;
    document.querySelector("[data-active-edition-label]").textContent = edition.name;
    document.querySelector("[data-panel-metrics]").innerHTML = moneyMetric(edition)
      .map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`)
      .join("");

    renderTokenConfig(edition);
    renderArte(edition);
    renderCoaster(edition);
    renderCommunity(edition);
    renderToken(edition);
    renderPayments(edition);
    renderCapsule(edition);
    syncDifusoraToActive();
  };

  const renderTokenConfig = (edition) => {
    const config = document.querySelector("[data-token-config]");
    if (!config) return;
    const codeField = config.querySelector("[data-token-edition-code]");
    const totalField = config.querySelector("[data-token-total]");
    const hasInventory = hasTokenInventory(edition);
    config.hidden = !hasInventory;
    if (codeField) codeField.value = hasInventory ? edition.tokenCode : "";
    if (totalField) totalField.value = hasInventory ? tokenTotalForEdition(edition) : "";
  };

  const readStoredCardImage = (storageKey) => {
    try {
      return window.localStorage.getItem(storageKey) || "";
    } catch (error) {
      return "";
    }
  };
  const readImageFileAsDataUrl = (file, options = {}) => new Promise((resolve) => {
    const maxWidth = options.maxWidth || 1400;
    const maxHeight = options.maxHeight || 2200;
    const quality = options.quality || 0.84;
    const fallbackReader = () => {
      const reader = new FileReader();
      reader.addEventListener("load", () => resolve(String(reader.result || "")));
      reader.addEventListener("error", () => resolve(""));
      reader.readAsDataURL(file);
    };

    if (!file?.type?.startsWith("image/") || typeof Image === "undefined") {
      fallbackReader();
      return;
    }

    const reader = new FileReader();
    reader.addEventListener("load", () => {
      const originalSrc = String(reader.result || "");
      const image = new Image();
      image.addEventListener("load", () => {
        const scale = Math.min(1, maxWidth / image.naturalWidth, maxHeight / image.naturalHeight);
        const width = Math.max(1, Math.round(image.naturalWidth * scale));
        const height = Math.max(1, Math.round(image.naturalHeight * scale));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext("2d");
        if (!context) {
          resolve(originalSrc);
          return;
        }

        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, width, height);
        context.drawImage(image, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      });
      image.addEventListener("error", () => resolve(originalSrc));
      image.src = originalSrc;
    });
    reader.addEventListener("error", () => resolve(""));
    reader.readAsDataURL(file);
  });

  const writeStoredEditionCover = (src, edition = activeEdition()) => {
    window.localStorage.setItem(editionCoverStorageKey(edition), src || "");
    window.localStorage.setItem(editionCoverConfiguredStorageKey(edition), "true");
  };

  const isEditionCoverConfigured = (edition = activeEdition()) => {
    try {
      return window.localStorage.getItem(editionCoverConfiguredStorageKey(edition)) === "true";
    } catch (error) {
      return false;
    }
  };

  const currentEditionCover = (edition = activeEdition()) => {
    const storedCover = readStoredCardImage(editionCoverStorageKey(edition));
    if (storedCover || isEditionCoverConfigured(edition)) return storedCover;
    return edition.image || "";
  };

  const renderEditionCoverCard = (edition) => {
    const coverSrc = currentEditionCover(edition);
    const isEditableCover = true;
    if (!isEditableCover) {
      return `
        <article class="manager-section-card manager-edition-cover-card">
          <strong>Capa da edição</strong>
          <a class="manager-edition-cover-link" href="${escapeHtml(edition.publicPage)}#arte-capa" aria-label="Abrir capa de ${escapeHtml(edition.name)} na página da edição">
            <img src="${escapeHtml(coverSrc || edition.image)}" alt="Capa de ${escapeHtml(edition.name)}">
          </a>
          <p>Arquivo principal exibido nos tokens, comunicações e na página pública da edição.</p>
        </article>
      `;
    }

    return `
      <article class="manager-section-card manager-edition-cover-card manager-edition-cover-config">
        <strong>Capa da edição</strong>
        <label class="manager-card-upload-target manager-edition-cover-upload">
          <span>Anexar capa</span>
          <input type="file" accept=".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp" data-edition-cover-upload>
          <span class="manager-card-preview manager-edition-cover-preview ${coverSrc ? "has-image" : ""}" data-edition-cover-preview-wrap>
            <img src="${escapeHtml(coverSrc)}" alt="Preview da capa de ${escapeHtml(edition.name)}" data-edition-cover-preview ${coverSrc ? "" : "hidden"}>
            <small data-edition-cover-placeholder>${coverSrc ? "Trocar capa" : "Anexar capa"}</small>
          </span>
        </label>
        <p>Arquivo principal exibido nos tokens, comunicações e na página pública da edição.</p>
        <div class="manager-card-save-row manager-edition-cover-actions">
          <button class="memora-id-action-button manager-card-save" type="button" data-edition-cover-save>Salvar</button>
          <button class="memora-id-action-button manager-card-remove" type="button" data-edition-cover-remove>Remover</button>
          <span class="manager-card-save-status" data-edition-cover-status>${coverSrc ? "Capa carregada para esta edição." : "Envie uma imagem para publicar a capa da edição."}</span>
        </div>
      </article>
    `;
  };

  const setEditionCoverStatus = (message, tone = "") => {
    const status = document.querySelector("[data-edition-cover-status]");
    if (!status) return;
    status.textContent = message;
    status.dataset.tone = tone;
  };

  const setEditionCoverPreview = (src = "") => {
    const preview = document.querySelector("[data-edition-cover-preview]");
    const placeholder = document.querySelector("[data-edition-cover-placeholder]");
    const wrap = document.querySelector("[data-edition-cover-preview-wrap]");
    if (!preview || !placeholder || !wrap) return;
    wrap.classList.toggle("has-image", Boolean(src));
    preview.hidden = !src;
    if (src) preview.src = src;
    else preview.removeAttribute("src");
    placeholder.textContent = src ? "Trocar capa" : "Anexar capa";
  };

  const initEditionCoverUploads = () => {
    const edition = activeEdition();
    const upload = document.querySelector("[data-edition-cover-upload]");
    const preview = document.querySelector("[data-edition-cover-preview]");
    upload?.addEventListener("change", (event) => {
      const file = event.target.files?.[0];
      if (!file || !file.type.startsWith("image/")) return;
      readImageFileAsDataUrl(file, { maxWidth: 1600, maxHeight: 1600, quality: 0.88 }).then((src) => {
        if (!src) return;
        preview.dataset.pendingEditionCover = src;
        setEditionCoverPreview(src);
        setEditionCoverStatus("Capa carregada. Clique em Salvar para publicar na pagina da edicao.", "pending");
        event.target.value = "";
      });
    });

    document.querySelector("[data-edition-cover-save]")?.addEventListener("click", () => {
      try {
        const src = preview?.dataset.pendingEditionCover || currentEditionCover(edition);
        writeStoredEditionCover(src, edition);
        if (preview) delete preview.dataset.pendingEditionCover;
        setEditionCoverPreview(src);
        setEditionCoverStatus("Capa salva. A pagina da edicao exibira a imagem atualizada.", "saved");
      } catch (error) {
        openModal("Capa nao salva", "Nao foi possivel salvar a capa neste navegador. Tente uma imagem menor.");
        setEditionCoverStatus("Nao foi possivel salvar. Tente uma imagem menor.", "error");
      }
    });

    document.querySelector("[data-edition-cover-remove]")?.addEventListener("click", () => {
      try {
        writeStoredEditionCover("", edition);
        if (preview) delete preview.dataset.pendingEditionCover;
        setEditionCoverPreview("");
        setEditionCoverStatus("Capa removida. A pagina da edicao foi atualizada.", "saved");
      } catch (error) {
        openModal("Capa nao removida", "Nao foi possivel remover a capa neste navegador.");
        setEditionCoverStatus("Nao foi possivel remover a capa.", "error");
      }
    });
  };
  const renderDigitalCardUploads = (edition) => {
    return `
      <article class="manager-section-card manager-digital-card-config">
        <div class="manager-card-config-copy">
          <strong>Card Digital</strong>
          <p>Configure frente e verso do card fisico em um unico quadro funcional.</p>
        </div>
        <div class="manager-card-composer" aria-label="Uploads do Card Digital">
          <div class="manager-card-side">
            <label class="manager-card-upload-target">
              <span>Frente</span>
              <input type="file" accept=".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp" data-card-upload="front">
              <span class="manager-card-preview" data-card-preview-wrap="front">
                <img data-card-preview="front" alt="Preview da frente do Card Digital" hidden>
                <small data-card-placeholder="front">${edition.digitalCard?.front ? "Trocar frente" : "Anexar frente"}</small>
              </span>
            </label>
            <button class="manager-card-remove" type="button" data-card-remove="front">Remover</button>
          </div>

          <div class="manager-card-side">
            <label class="manager-card-upload-target">
              <span>Verso</span>
              <input type="file" accept=".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp" data-card-upload="back">
              <span class="manager-card-preview" data-card-preview-wrap="back">
                <img data-card-preview="back" alt="Preview do verso do Card Digital" hidden>
                <small data-card-placeholder="back">${edition.digitalCard?.back ? "Trocar verso" : "Anexar verso"}</small>
              </span>
            </label>
            <button class="manager-card-remove" type="button" data-card-remove="back">Remover</button>
          </div>
        </div>
        <div class="manager-card-save-row">
          <button class="memora-id-action-button manager-card-save" type="button" data-card-save>Salvar card</button>
          <span class="manager-card-save-status" data-card-save-status>Envie frente e verso para atualizar a pagina da edicao.</span>
        </div>
      </article>
    `;
  };

  const readStoredWallpapers = () => {
    try {
      const parsed = JSON.parse(window.localStorage.getItem(wallpaperStorageKey()) || "[]");
      return Array.isArray(parsed) ? parsed.filter((item) => item?.src) : [];
    } catch (error) {
      return [];
    }
  };

  const writeStoredWallpapers = (wallpapers) => {
    window.localStorage.setItem(wallpaperStorageKey(), JSON.stringify(wallpapers));
    window.localStorage.setItem(wallpaperConfiguredStorageKey(), "true");
  };

  const isWallpaperConfigured = () => {
    try {
      return window.localStorage.getItem(wallpaperConfiguredStorageKey()) === "true";
    } catch (error) {
      return false;
    }
  };

  const currentWallpapers = () => {
    const stored = Array.isArray(pendingWallpapers) ? pendingWallpapers : readStoredWallpapers();
    if (stored.length || isWallpaperConfigured()) {
      return stored.map((item, index) => ({ ...item, storedIndex: index, isDefault: false }));
    }
    return defaultWallpapers().map((item) => ({ ...item, isDefault: true }));
  };

  const renderWallpaperUploader = (edition) => {
    return `
      <article class="manager-section-card manager-wallpaper-config">
        <strong>Wallpaper para download</strong>
        <p>Anexe imagens para aparecerem como miniaturas na pagina publica da edicao.</p>
        <label class="manager-wallpaper-upload">
          <span>Anexar arquivos</span>
          <input type="file" accept=".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp" multiple data-wallpaper-upload>
        </label>
        <div class="manager-wallpaper-grid" data-wallpaper-preview-list></div>
        <button class="memora-id-action-button manager-wallpaper-clear" type="button" data-wallpaper-clear>Remover arquivos anexados</button>
        <div class="manager-card-save-row">
          <button class="memora-id-action-button manager-card-save" type="button" data-wallpaper-save>Salvar</button>
          <span class="manager-card-save-status" data-wallpaper-save-status>${defaultWallpapers(edition).length ? `${escapeHtml(defaultWallpapers(edition).map((wallpaper) => wallpaper.name).join(" e "))} estão carregados como exemplo.` : "Nenhum wallpaper adicionado."}</span>
        </div>
      </article>
    `;
  };

  const setWallpaperStatus = (message, tone = "") => {
    const status = document.querySelector("[data-wallpaper-save-status]");
    if (!status) return;
    status.textContent = message;
    status.dataset.tone = tone;
  };

  const renderWallpaperPreviewList = () => {
    const list = document.querySelector("[data-wallpaper-preview-list]");
    if (!list) return;
    list.innerHTML = currentWallpapers()
      .map((wallpaper) => `
        <figure class="manager-wallpaper-thumb">
          ${wallpaper.isDefault ? "" : `<button class="manager-wallpaper-remove" type="button" data-wallpaper-remove="${wallpaper.storedIndex}" aria-label="Remover ${escapeHtml(wallpaper.name || "wallpaper anexado")}" title="Remover arquivo anexado">x</button>`}
          <img src="${escapeHtml(wallpaper.src)}" alt="${escapeHtml(wallpaper.name || "Wallpaper da edicao")}">
          <figcaption>${escapeHtml(wallpaper.name || "Wallpaper")}</figcaption>
        </figure>
      `)
      .join("");
  };

  const initWallpaperUploads = () => {
    pendingWallpapers = readStoredWallpapers();
    renderWallpaperPreviewList();

    document.querySelector("[data-wallpaper-preview-list]")?.addEventListener("click", (event) => {
      const removeButton = event.target.closest("[data-wallpaper-remove]");
      if (!removeButton) return;
      const removeIndex = Number(removeButton.dataset.wallpaperRemove);
      pendingWallpapers = (pendingWallpapers || []).filter((_, index) => index !== removeIndex);
      renderWallpaperPreviewList();
      setWallpaperStatus("Arquivo removido da selecao. Clique em Salvar para atualizar a pagina da edicao.", "pending");
    });
    document.querySelector("[data-wallpaper-clear]")?.addEventListener("click", () => {
      try {
        pendingWallpapers = [];
        writeStoredWallpapers([]);
        renderWallpaperPreviewList();
        setWallpaperStatus("Arquivos anexados removidos. A pagina da edicao foi atualizada.", "saved");
      } catch (error) {
        openModal("Arquivos nao removidos", "Nao foi possivel remover os wallpapers neste navegador.");
        setWallpaperStatus("Nao foi possivel remover os arquivos anexados.", "error");
      }
    });

    document.querySelector("[data-wallpaper-upload]")?.addEventListener("change", (event) => {
      const files = Array.from(event.target.files || []).filter((file) => file.type.startsWith("image/"));
      if (!files.length) return;

      Promise.all(files.map((file) => readImageFileAsDataUrl(file, { maxWidth: 1200, maxHeight: 2134, quality: 0.82 })
        .then((src) => (src ? { name: file.name, src } : null)))).then((loadedFiles) => {
        const validFiles = loadedFiles.filter(Boolean);
        if (!validFiles.length) return;

        pendingWallpapers = [...(pendingWallpapers || []), ...validFiles];
        renderWallpaperPreviewList();
        setWallpaperStatus(`${validFiles.length} arquivo(s) anexado(s). Clique em Salvar para atualizar a pagina da edicao.`, "pending");
        event.target.value = "";
      });
    });

    document.querySelector("[data-wallpaper-save]")?.addEventListener("click", () => {
      try {
        writeStoredWallpapers(pendingWallpapers || []);
        renderWallpaperPreviewList();
        setWallpaperStatus("Wallpapers salvos. A pagina da edicao exibira os arquivos atualizados.", "saved");
      } catch (error) {
        openModal("Arquivos nao salvos", "Nao foi possivel salvar os wallpapers neste navegador. Tente arquivos menores.");
        setWallpaperStatus("Nao foi possivel salvar. Tente arquivos menores.", "error");
      }
    });
  };
  const setCardPreview = (preview, placeholder, dataUrl) => {
    if (!preview || !placeholder) return;
    preview.hidden = !dataUrl;
    preview.parentElement?.classList.toggle("has-image", Boolean(dataUrl));
    if (dataUrl) preview.src = dataUrl;
    else preview.removeAttribute("src");
    placeholder.hidden = Boolean(dataUrl);
  };

  const setSaveStatus = (message, tone = "") => {
    const status = document.querySelector("[data-card-save-status]");
    if (!status) return;
    status.textContent = message;
    status.dataset.tone = tone;
  };

  const setupCardUpload = (input, preview, storageKey, removeButton, fallbackSrc = "") => {
    if (!input || !preview || !storageKey) return;
    const side = input.dataset.cardUpload;
    const placeholder = document.querySelector(`[data-card-placeholder="${side}"]`);
    setCardPreview(preview, placeholder, readStoredCardImage(storageKey) || fallbackSrc);

    input.addEventListener("change", () => {
      const file = input.files?.[0];
      if (!file || !file.type.startsWith("image/")) return;

      readImageFileAsDataUrl(file, { maxWidth: 1400, maxHeight: 2200, quality: 0.86 }).then((dataUrl) => {
        if (!dataUrl) return;
        preview.dataset.pendingCardImage = dataUrl;
        setCardPreview(preview, placeholder, dataUrl);
        setSaveStatus("Imagem carregada. Clique em Salvar card para publicar no Card Digital.", "pending");
      });
    });

    removeButton?.addEventListener("click", (event) => {
      event.preventDefault();
      input.value = "";
      delete preview.dataset.pendingCardImage;
      setCardPreview(preview, placeholder, "");
      setSaveStatus("Imagem removida do preview. Clique em Salvar card para atualizar a pagina da edicao.", "pending");
    });
  };

  const saveDigitalCardImages = () => {
    const edition = activeEdition();
    const sides = [
      { side: "front", storageKey: digitalCardStorageKey("front", edition) },
      { side: "back", storageKey: digitalCardStorageKey("back", edition) },
    ];

    try {
      sides.forEach(({ side, storageKey }) => {
        const preview = document.querySelector(`[data-card-preview="${side}"]`);
        const hasImage = preview && !preview.hidden && preview.getAttribute("src");
        if (hasImage) window.localStorage.setItem(storageKey, preview.getAttribute("src"));
        else window.localStorage.removeItem(storageKey);
        if (preview) delete preview.dataset.pendingCardImage;
      });
      setSaveStatus("Imagens salvas. A pagina da edicao exibira este Card Digital ao abrir.", "saved");
    } catch (error) {
      openModal("Imagem nao salva", "Nao foi possivel salvar as imagens neste navegador. Tente arquivos menores.");
      setSaveStatus("Nao foi possivel salvar. Tente arquivos menores.", "error");
    }
  };
  const initDigitalCardUploads = () => {
    const edition = activeEdition();
    setupCardUpload(
      document.querySelector('[data-card-upload="front"]'),
      document.querySelector('[data-card-preview="front"]'),
      digitalCardStorageKey("front", edition),
      document.querySelector('[data-card-remove="front"]'),
      edition.digitalCard?.front || ""
    );
    setupCardUpload(
      document.querySelector('[data-card-upload="back"]'),
      document.querySelector('[data-card-preview="back"]'),
      digitalCardStorageKey("back", edition),
      document.querySelector('[data-card-remove="back"]'),
      edition.digitalCard?.back || ""
    );
    document.querySelector("[data-card-save]")?.addEventListener("click", saveDigitalCardImages);
  };

  const renderArte = (edition) => {
    document.querySelector('[data-section="arte"]').innerHTML = `
      <div class="manager-section-grid">
        ${renderEditionCoverCard(edition)}
        ${renderWallpaperUploader(edition)}
        ${renderDigitalCardUploads(edition)}
      </div>
        ${isScopedManagerPage() ? "" : `<details class="manager-illustrator-extra"><summary>Créditos do ilustrador</summary><article class="manager-section-card manager-illustrator-card">
          <strong class="manager-illustrator-title">Ilustrador</strong>
          <div class="manager-illustrator-avatar">
            <img src="assets/home/avatareldon.png" alt="Retrato do ilustrador Eldon Oliveira">
          </div>
          <div class="manager-illustrator-info">
            <div class="manager-illustrator-heading">
              <strong>eldon.art</strong>
              <span aria-hidden="true">...</span>
            </div>
            <p class="manager-illustrator-name">Eldon Oliveira</p>
            <dl class="manager-illustrator-stats" aria-label="Metricas do perfil do ilustrador">
              <div><dt>posts</dt><dd>12</dd></div>
              <div><dt>seguidores</dt><dd>1.675</dd></div>
              <div><dt>seguindo</dt><dd>3.016</dd></div>
            </dl>
            <p class="manager-illustrator-bio">Desenho com a pena da galhofa e a tinta da melancolia.</p>
            <a class="manager-illustrator-instagram" href="https://www.instagram.com/eldon.art/" target="_blank" rel="noopener">Acessar perfil do Instagram</a>
          </div>
        </article></details>
        `}
      <div class="manager-section-actions">
        <button class="memora-id-action-button" type="button" data-modal-open="Upload de arquivos">Upload mockado de arquivos</button>
      </div>
    `;
    bindModalButtons(document.querySelector('[data-section="arte"]'));
    initWallpaperUploads();
    initEditionCoverUploads();
    initDigitalCardUploads();
  };
  const renderCoaster = (edition) => {
    const total = tokenTotalForEdition(edition);
    const availableTokens = Math.max(0, total - edition.activeTokens - edition.sold);
    const tokenPanel = hasTokenInventory(edition) ? `
      <details class="manager-token-panel" open>
        <summary>
          <span>Tokens</span>
          <small>${edition.activeTokens} ativados - ${edition.sold} vendidos - ${availableTokens} disponiveis</small>
        </summary>
        <div class="manager-token-legend" aria-label="Legenda dos tokens">
          <span><i class="manager-token-swatch is-active"></i>Ativado</span>
          <span><i class="manager-token-swatch is-sold"></i>Vendido</span>
          <span><i class="manager-token-swatch is-available"></i>Disponivel</span>
        </div>
        <div class="manager-token-grid" aria-label="Mapa de 100 tokens da edicao">
          ${renderTokenIcons(edition)}
        </div>
      </details>
    ` : "";
    document.querySelector('[data-section="coaster"]').innerHTML = `
      <div class="manager-section-grid">
        ${edition.id === "vito-quintans" ? `<div class="manager-activity-log" aria-label="Exemplos de atividades da comunidade"><p class="manager-activity-note">Atividades demonstrativas</p><details><summary>Um colecionador ativou o token.</summary><p>Exemplo de ativação do token.</p></details><details><summary>Um colecionador cadastrou contatos de emergência.</summary><p>Exemplo de atualização de contatos.</p></details><details><summary>Um colecionador visitou a lojinha.</summary><p>Exemplo de atividade na lojinha.</p></details></div>` : edition.id === "alberto-mina" ? `<div class="manager-activity-log" aria-label="Exemplos de atividades do colecionador">
          <p class="manager-activity-note">Atividades demonstrativas</p>
          <details><summary>Colecionador <strong>@arthurmina</strong> ativou o token.</summary><p>O token foi ativado pelo colecionador.</p></details>
          <details><summary>Colecionador <strong>@arthurmina</strong> cadastrou contatos de emergência.</summary><p>Contatos de emergência cadastrados pelo colecionador.</p></details>
          <details><summary>Colecionador <strong>@arthurmina</strong> comprou um item da lojinha.</summary><p>Comprou uma caneca Alberto Miná por R$ 35,00.</p></details>
        </div>` : `<div class="manager-activity-log" aria-label="Atividades demonstrativas"><p class="manager-activity-note">Atividades demonstrativas</p>${edition.logs.map((log) => `<details><summary>Leitura QR registrada</summary><p>${escapeHtml(log)} · Registro demonstrativo de local, data e hora.</p></details>`).join("") || "<p>Nenhuma atividade cadastrada.</p>"}</div>`}
        ${isScopedManagerPage() ? "" : `<details class="manager-activity-extra"><summary>Informações adicionais</summary><article class="manager-log-card"><strong>Check-in / check-out</strong><span>${edition.module === "Stage" ? `${edition.checkins} entradas confirmadas` : "Sem check-in neste modulo"}</span><p>Histórico de presenca acompanha a jornada fisica do token.</p></article>
        <article class="manager-log-card"><strong>Alerta de uso suspeito</strong><span>Nenhum alerta critico</span><p>Padroes fora do comum apareceriam aqui antes de qualquer bloqueio.</p></article></details>`}
      </div>
      ${edition.id !== "alberto-mina" ? `<section class="manager-shop" aria-labelledby="manager-shop-title"><h4 id="manager-shop-title">Lojinha</h4><div class="manager-shop-grid"></div></section>` : edition.id === "alberto-mina" ? `<section class="manager-shop" aria-labelledby="manager-shop-title">
        <h4 id="manager-shop-title">Lojinha</h4>
        <div class="manager-shop-grid"><article class="manager-shop-product" data-shop-id="1">
          <img src="assets/edicao-alberto-mina/produtos/Caneca%2001.png" alt="Caneca Memora Alberto Miná 01">
          <div class="manager-shop-product-info"><strong data-shop-product-name>Caneca Memora Alberto Miná 01</strong><div class="manager-product-prices"><span data-shop-product-price>R$ 30,00</span><span class="manager-points-price">200 pts</span></div>
            <details class="manager-shop-edit"><summary>Editar produto</summary>
              <form data-shop-edit-form>
                <label>Nome do produto<input name="productName" type="text" maxlength="120" required value="Caneca Memora Alberto Miná 01"></label>
                <label>Preço (R$)<input name="price" type="number" min="0" step="0.01" required value="30"></label>
                <button class="memora-id-action-button" type="submit">Salvar</button>
                <p data-shop-edit-status aria-live="polite"></p>
              </form>
            </details>
          </div>
        </article>
        <article class="manager-shop-product" data-shop-id="2">
          <img src="assets/edicao-alberto-mina/produtos/Caneca%2002.png" alt="Caneca Memora Alberto Miná 02">
          <div class="manager-shop-product-info"><strong data-shop-product-name>Caneca Memora Alberto Miná 02</strong><div class="manager-product-prices"><span data-shop-product-price>R$ 30,00</span><span class="manager-points-price">200 pts</span></div>
            <details class="manager-shop-edit"><summary>Editar produto</summary>
              <form data-shop-edit-form>
                <label>Nome do produto<input name="productName" type="text" maxlength="120" required value="Caneca Memora Alberto Miná 02"></label>
                <label>Preço (R$)<input name="price" type="number" min="0" step="0.01" required value="30"></label>
                <button class="memora-id-action-button" type="submit">Salvar</button>
                <p data-shop-edit-status aria-live="polite"></p>
              </form>
            </details>
          </div>
        </article></div>
      </section>` : ""}
      <button class="memora-id-action-button" type="button" data-modal-open="Logs completos">Ver logs completos</button>
    `;
    document.querySelectorAll(".manager-shop-product").forEach((card) => {
      const shopForm = card.querySelector("[data-shop-edit-form]");
      const key = `memora:${edition.id}:shop-product${card.dataset.shopId === "1" ? "" : `:${card.dataset.shopId}`}`;
      const nameNode = card.querySelector("[data-shop-product-name]");
      const priceNode = card.querySelector("[data-shop-product-price]");
      const status = card.querySelector("[data-shop-edit-status]");
      const showProduct = (product) => {
        nameNode.textContent = product.name;
        priceNode.textContent = formatCurrency(product.price);
        shopForm.elements.productName.value = product.name;
        shopForm.elements.price.value = product.price;
      };
      try {
        const saved = JSON.parse(window.localStorage.getItem(key) || "null");
        if (saved && typeof saved.name === "string" && Number.isFinite(saved.price) && saved.price >= 0) showProduct(saved);
      } catch (error) { /* Keep the default product. */ }
      shopForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = shopForm.elements.productName.value.trim();
        const price = Number(shopForm.elements.price.value);
        if (!name || !Number.isFinite(price) || price < 0) {
          status.textContent = "Informe um nome e um preço válido.";
          return;
        }
        try {
          window.localStorage.setItem(key, JSON.stringify({ name, price }));
          showProduct({ name, price });
          status.textContent = "Produto salvo neste navegador.";
        } catch (error) {
          status.textContent = "Não foi possível salvar o produto neste navegador.";
        }
      });
    });
    bindModalButtons(document.querySelector('[data-section="coaster"]'));
  };
  const renderCommunity = (edition) => {
    document.querySelector('[data-section="comunidade"]').innerHTML = window.MemoraCollectors.renderGrid(edition.id);
  };
  const renderToken = (edition) => {
    document.querySelector('[data-section="token"]').innerHTML = `
      ${true ? `<details class="manager-token-panel" open>
        <summary><span>Mapa de tokens</span><small>${Number(edition.tokenTotal) > 0 ? `${edition.activeTokens} ativados · ${edition.sold} vendidos · ${Math.max(0, edition.tokenTotal - edition.sold)} disponíveis` : "Quantidade ainda não cadastrada"}</small></summary>
        <div class="manager-token-legend" aria-label="Legenda dos tokens">
          <span><i class="manager-token-swatch is-active"></i>Ativado</span>
          <span><i class="manager-token-swatch is-sold"></i>Vendido</span>
          <span><i class="manager-token-swatch is-available"></i>Disponível</span>
        </div>
        ${Number(edition.tokenTotal) > 0 ? `<p class="manager-token-map-empty">Visualização ilustrativa dos totais; a situação individual de cada token ainda não foi informada.</p><div class="manager-token-grid" aria-label="Visualização ilustrativa de ${Number(edition.tokenTotal)} tokens da edição">${renderTokenIcons(edition)}</div>` : `<p class="manager-token-map-empty">O mapa aparecerá quando a quantidade de tokens da edição for cadastrada.</p>`}
      </details>` : ""}
      <div class="manager-section-grid">
        ${true ? `<article class="manager-section-card manager-token-search-card">
          <strong>Pesquisar Token</strong>
          <div class="manager-token-search-hex" aria-hidden="true">#</div>
          <form data-token-lookup-form>
            <label for="manager-token-number">Número do token</label>
            <div class="manager-token-search-row"><input id="manager-token-number" data-token-lookup-input type="number" min="1" step="1" inputmode="numeric" placeholder="Ex.: 19" required><button class="memora-id-action-button" type="submit">Pesquisar</button></div>
          </form>
          <div class="manager-token-search-result" data-token-lookup-result aria-live="polite"></div>
        </article>` : `<article class="manager-section-card"><strong>Status geral</strong><span class="manager-status-pill">${escapeHtml(edition.status)}</span><p>${edition.activeTokens} tokens ativos nesta edição.</p></article>`}
        ${true ? `<article class="manager-section-card manager-token-points-card">
          <strong>Adicionar pontos</strong>
          <form data-token-points-form>
            <fieldset class="manager-points-scope"><legend>Aplicar pontos</legend><label><input type="radio" name="scope" value="one" checked> Por token</label><label><input type="radio" name="scope" value="all"> Para todos</label></fieldset><label data-points-token-field>Número do token<input name="token" type="number" min="1" step="1" inputmode="numeric" placeholder="Ex.: 19" required></label>
            <label>Quantidade de pontos<input name="points" type="number" min="1" step="1" inputmode="numeric" placeholder="Ex.: 100" required></label>
            <button class="memora-id-action-button" type="submit">Adicionar</button>
          </form>
          <p data-token-points-result aria-live="polite"></p>
        </article>` : `<article class="manager-section-card"><strong>Ativar/desativar token</strong><p>Ações criticas pedem confirmação antes de alterar o estado mockado.</p><button class="memora-id-action-button" type="button" data-critical-token>Desativar token</button></article>`}
        <article class="manager-section-card"><strong>Historico de alteracoes</strong><p>Ultima configuracao salva hoje as 14:28 por ${escapeHtml(profile.name)}.</p></article>
      </div>
      <div class="manager-panel-meta">${edition.links.map((link) => `<span>${escapeHtml(link)}</span>`).join("")}</div>
      <button class="memora-id-action-button" type="button" data-modal-open="Salvar configuração">Salvar configuração</button>
    `;
    document.querySelector("[data-token-lookup-form]")?.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = document.querySelector("[data-token-lookup-input]");
      const result = document.querySelector("[data-token-lookup-result]");
      const number = Number(input.value);
      const total = Number(edition.tokenTotal || 0);
      if (!Number.isSafeInteger(number) || number < 1) {
        result.textContent = "Informe um número de token válido.";
        return;
      }
      const demoCount = window.MemoraCollectors.count(edition.id);
      const limit = total || demoCount;
      if (!limit) {
        result.textContent = "Esta edição ainda não possui tokens cadastrados.";
        return;
      }
      if (number > limit) {
        result.textContent = `Informe um número entre 1 e ${limit}.`;
        return;
      }
      const buyer = window.MemoraCollectors.getProfile(edition.id, number);
      if (!buyer) {
        result.textContent = `O token ${number} não possui um perfil ativo nesta demonstração.`;
        return;
      }
      result.innerHTML = `<div class="manager-token-buyer">
        ${window.MemoraCollectors.portrait(buyer, "collector-demo-portrait collector-demo-portrait--small")}
        <div><strong>${escapeHtml(buyer.username)}</strong><span>Token #${String(number).padStart(3, "0")} · perfil fictício</span></div>
        <dl><div><dt>Telefone fictício</dt><dd>${escapeHtml(buyer.phone)}</dd></div><div><dt>Contato de emergência fictício</dt><dd>${escapeHtml(buyer.emergency)}</dd></div></dl>
        <button class="memora-id-action-button" type="button" data-collector-token="${number}">Ver perfil</button>
      </div>`;
    });
    const pointsForm = document.querySelector("[data-token-points-form]");
    pointsForm?.addEventListener("change", () => {
      const all = pointsForm.elements.scope.value === "all";
      const tokenField = pointsForm.querySelector("[data-points-token-field]");
      tokenField.hidden = all;
      pointsForm.elements.token.required = !all;
      document.querySelector("[data-token-points-result]").textContent = "";
    });
    pointsForm?.addEventListener("submit", (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const result = document.querySelector("[data-token-points-result]");
      const all = form.elements.scope.value === "all";
      const number = Number(form.elements.token.value);
      const amount = Number(form.elements.points.value);
      const total = Number(edition.tokenTotal || 0);
      if (!Number.isSafeInteger(amount) || amount < 1 || (!all && (!Number.isSafeInteger(number) || number < 1))) {
        result.textContent = "Informe números inteiros positivos para os pontos e o token selecionado.";
        return;
      }
      if (!Number.isSafeInteger(total) || total < 1) {
        result.textContent = "A quantidade de tokens da edição ainda não foi cadastrada.";
        return;
      }
      if (!all && number > total) {
        result.textContent = `Informe um token entre 1 e ${total}.`;
        return;
      }
      const changes = [];
      try {
        const first = all ? 1 : number;
        const last = all ? total : number;
        for (let token = first; token <= last; token += 1) {
          const key = `memora:${edition.id}:token-points:${token}`;
          const oldValue = window.localStorage.getItem(key);
          const updated = Number(oldValue || 0) + amount;
          if (!Number.isSafeInteger(updated)) throw new Error("Invalid total");
          changes.push({ key, oldValue, updated });
        }
        changes.forEach(({ key, updated }) => window.localStorage.setItem(key, String(updated)));
        result.textContent = all
          ? `${amount} pontos adicionados a cada um dos ${total} tokens (neste navegador).`
          : `${amount} pontos adicionados ao token ${number}. Total: ${changes[0].updated} pontos (neste navegador).`;
        form.elements.points.value = "";
      } catch (error) {
        try {
          changes.forEach(({ key, oldValue }) => oldValue === null ? window.localStorage.removeItem(key) : window.localStorage.setItem(key, oldValue));
        } catch (rollbackError) {
          result.textContent = "Não foi possível concluir ou reverter totalmente a atualização neste navegador.";
          return;
        }
        result.textContent = "Não foi possível salvar os pontos neste navegador.";
      }
    });
    bindModalButtons(document.querySelector('[data-section="token"]'));
    document.querySelector("[data-critical-token]")?.addEventListener("click", () => openModal("Confirmar desativacao", "Desativar tokens e uma acao critica. Neste protótipo, a confirmação aparece em modal e nada e salvo ou enviado a um backend."));
  };

  const renderPayments = (edition) => {
    const points = salePoints(edition);
    document.querySelector('[data-section="pagamentos"]').innerHTML = `
      <div class="manager-payment-grid">
        <article class="manager-payment-card"><strong>Unidades vendidas</strong><span>${editionSold(edition)}</span><p>Consolidado da edicao selecionada.</p></article>
        <article class="manager-payment-card"><strong>Receita total</strong><span>${escapeHtml(edition.unitPrice ? editionRevenue(edition) : edition.revenue)}</span><p>Calculada pelas unidades vendidas.</p></article>
        <article class="manager-payment-card"><strong>Estoque disponivel</strong><span>${editionAvailable(edition)} unidades</span><p>Entrada e baixa por ponto de distribuicao.</p></article>
        ${true ? `<section class="manager-sales-by-point" aria-labelledby="sales-by-point-title">
          <div class="manager-sales-by-point-heading"><div><p class="eyebrow">distribuicao da edicao</p><h4 id="sales-by-point-title">Pontos de venda</h4></div><span>${edition.id === "alberto-mina" ? points.reduce((total, point) => total + Number(point.allocated || 0), 0) : tokenTotalForEdition(edition)} tokens distribuídos</span></div>
          <div class="manager-sales-by-point-list">${points.length ? points.map((point) => {
            const available = point.sold == null ? null : Math.max(0, Number(point.allocated || 0) - Number(point.sold || 0));
            const pointRevenue = point.sold == null ? "Não informado" : formatCurrency(Number(point.sold || 0) * Number(edition.unitPrice || 0));
            return `<article class="manager-sales-point-card"><strong>${escapeHtml(point.name)}</strong><dl><div><dt>Disponibilizados</dt><dd>${point.allocated} tokens</dd></div><div><dt>Vendidos</dt><dd>${point.sold == null ? "Não informado" : `${point.sold} tokens`}</dd></div><div><dt>Disponiveis</dt><dd>${available == null ? "Não informado" : `${available} tokens`}</dd></div><div><dt>Receita gerada</dt><dd>${pointRevenue}</dd></div></dl></article>`;
          }).join("") : `<p class="manager-sales-empty">Nenhum ponto de venda cadastrado para esta edição.</p>`}</div>
        </section>` : edition.points.map((point) => `<article class="manager-payment-card"><strong>${escapeHtml(point)}</strong><span>Ponto de venda</span><p>Contato e endereco mockados para controle logistico.</p></article>`).join("")}
        <article class="manager-payment-card manager-campaign-card"><div class="manager-campaign-details"><strong>Vaquinha beneficente</strong><p>Vaquinha em prol da comunidade do Tambor em Campina Grande para aquisição de kimonos para projeto social em parceria com a Academia Fialho.</p><div class="alberto-campaign-values"><span>Arrecadado até aqui <strong>R$ 4.450</strong></span><span>Meta <strong>R$ 10.000</strong></span></div><div class="alberto-campaign-progress" role="progressbar" aria-label="Progresso da vaquinha" aria-valuemin="0" aria-valuemax="10000" aria-valuenow="4450" aria-valuetext="R$ 4.450 de R$ 10.000"><span></span></div><p class="alberto-campaign-percentage">44,5% da meta</p><button class="memora-id-action-button" type="button" data-campaign-info-open>Seja um colaborador</button><p class="alberto-campaign-message" data-campaign-info hidden>As informações para colaborar serão disponibilizadas em breve.</p></div></article>
      </div>
    `;
    document.querySelector('[data-section="pagamentos"] [data-campaign-info-open]')?.addEventListener("click", (event) => {
      event.currentTarget.parentElement.querySelector("[data-campaign-info]").hidden = false;
    });
  };

  const renderCapsule = (edition) => {
    const capsuleSection = document.querySelector('[data-section="capsula"]');
    if (!capsuleSection) return;
    const entries = [];
    const formatDate = (value) => {
      const [year, month, day] = value.split("-").map(Number);
      return new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric" }).format(new Date(year, month - 1, day));
    };
    capsuleSection.innerHTML = `
      <div class="toninho-timeline-mock" data-timeline-scroll aria-label="Linha do tempo de acontecimentos">
        ${entries.map((entry) => `<article class="toninho-timeline-mock-item"><span class="toninho-timeline-mock-marker" aria-hidden="true"></span><div class="toninho-timeline-mock-content">${entry.image ? `<img src="${escapeHtml(entry.image)}" alt="${escapeHtml(entry.alt || "Imagem da edição")}">` : ""}<p>${escapeHtml(entry.text)}</p><time datetime="${entry.date}">${formatDate(entry.date)}</time></div></article>`).join("")}
      </div>
    `;
    requestAnimationFrame(() => {
      const timeline = capsuleSection.querySelector("[data-timeline-scroll]");
      if (timeline) timeline.scrollTop = timeline.scrollHeight;
    });
  };

  const setActiveEdition = (index, options = {}) => {
    state.activeIndex = (index + editions.length) % editions.length;
    getCells().forEach((cell) => {
      const isActive = Number(cell.dataset.editionIndex) === state.activeIndex;
      cell.classList.toggle("is-active", isActive);
      cell.setAttribute("aria-pressed", String(isActive));
      if (isActive) cell.setAttribute("aria-current", "true");
      else cell.removeAttribute("aria-current");
    });
    document.querySelector("[data-edition-counter]").textContent = isScopedManagerPage() ? "1 / 1" : `${state.activeIndex + 1} / ${editions.length}`;
    document.querySelector("[data-edition-prev]").hidden = false;
    document.querySelector("[data-edition-next]").hidden = false;
    if (isScopedManagerPage()) {
      document.querySelector("[data-edition-prev]").disabled = true;
      document.querySelector("[data-edition-next]").disabled = true;
    }
    renderPanel();
    if (options.scroll !== false) centerActiveCell();
  };

  const openEditionManager = (index, options = {}) => {
    const normalizedIndex = (index + editions.length) % editions.length;
    const edition = editions[normalizedIndex];

    if (isScopedManagerPage() && edition.id !== scopedEditionId()) {
      window.location.href = edition.managerPage;
      return;
    }

    setActiveEdition(normalizedIndex, options);
  };

  const renderSelects = () => {
    const options = editions.map((edition, index) => `<option value="${index}">${escapeHtml(edition.name)}</option>`).join("");
    document.querySelector("[data-push-edition]").innerHTML = options;
    document.querySelector("[data-whatsapp-edition]").innerHTML = options;
  };

  const syncDifusoraToActive = () => {
    state.pushIndex = state.activeIndex;
    state.whatsappIndex = state.activeIndex;
    document.querySelector("[data-push-edition]").value = String(state.pushIndex);
    document.querySelector("[data-whatsapp-edition]").value = String(state.whatsappIndex);
    updatePushPreview();
    renderWhatsappContacts();
  };

  const updatePushPreview = () => {
    const message = document.querySelector("[data-push-message]").value;
    const edition = editions[state.pushIndex];
    document.querySelector("[data-push-counter]").textContent = `${message.length} / 180`;
    document.querySelector("[data-push-preview-title]").textContent = edition.name;
    document.querySelector("[data-push-preview-text]").textContent = message;
  };

  const renderWhatsappContacts = () => {
    const edition = editions[state.whatsappIndex];
    document.querySelector("[data-whatsapp-contacts]").innerHTML = edition.collectors
      .map((person, index) => `
        <label>
          <input type="checkbox" value="${index}">
          <span>${escapeHtml(person.name)} - ${escapeHtml(person.phone)}</span>
        </label>
      `)
      .join("");
  };


  const getProfileMenuElements = () => ({
    button: document.querySelector("[data-profile-toggle]"),
    menu: document.querySelector("[data-profile-menu]"),
  });

  const setProfileMenuOpen = (isOpen) => {
    const { button, menu } = getProfileMenuElements();
    if (!button || !menu) return;
    button.setAttribute("aria-expanded", String(isOpen));
    menu.hidden = !isOpen;
    menu.classList.toggle("is-open", isOpen);
    menu.style.height = isOpen ? "auto" : "";
    menu.style.overflow = isOpen ? "auto" : "";
  };

  const openAccordionPanel = (id) => {
    const panel = document.getElementById(id);
    if (!panel) return;
    const button = document.querySelector(`[aria-controls="${id}"]`);
    button?.setAttribute("aria-expanded", "true");
    panel.hidden = false;
    panel.classList.add("is-open");
  };
  const openManagerPanelLink = (hash, options = {}) => {
    const id = String(hash || "").replace(/^#/, "");
    if (!id.startsWith("panel-")) return false;

    openAccordionPanel(id);
    const target = document.querySelector("[data-edition-panel]") || document.getElementById(id);
    target?.scrollIntoView({
      behavior: options.instant ? "auto" : "smooth",
      block: "start",
    });
    return true;
  };

  const bindAccordions = () => {
    document.querySelectorAll("[data-accordion-toggle]").forEach((button) => {
      button.addEventListener("click", () => {
        const panel = document.getElementById(button.getAttribute("aria-controls"));
        if (!panel) return;
        const isOpen = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", String(!isOpen));
        panel.hidden = isOpen;
        panel.classList.toggle("is-open", !isOpen);
      });
    });
  };

  const openModal = (title, customBody) => {
    const modal = document.querySelector("[data-mock-modal]");
    modal.hidden = false;
    modal.querySelector("[data-modal-title]").textContent = title;
    modal.querySelector("[data-modal-body]").textContent = customBody || `${title} esta representado com dados mockados. Nenhuma acao externa, envio real, pagamento ou armazenamento sensivel e executado nesta versao.`;
    modal.querySelector("[data-modal-close]")?.focus();
  };

  const closeModal = () => {
    document.querySelector("[data-mock-modal]").hidden = true;
  };

  function bindModalButtons(scope = document) {
    scope.querySelectorAll("[data-modal-open]").forEach((button) => {
      if (button.dataset.boundModal) return;
      button.dataset.boundModal = "true";
      button.addEventListener("click", () => openModal(button.dataset.modalOpen));
    });
  }

  const bindControls = () => {
    document.querySelectorAll("[data-manager-theme-toggle]").forEach((toggle) => {
      toggle.addEventListener("change", () => {
        const theme = toggle.checked ? lightThemeValue : "dark";
        applyManagerTheme(theme);
        persistTheme(theme);
      });
    });
    getCells().forEach((cell) => cell.addEventListener("click", () => openEditionManager(Number(cell.dataset.editionIndex))));
    document.querySelector("[data-edition-prev]")?.addEventListener("click", () => openEditionManager(state.activeIndex - 1));
    document.querySelector("[data-edition-next]")?.addEventListener("click", () => openEditionManager(state.activeIndex + 1));
    document.querySelector("[data-profile-toggle]")?.addEventListener("click", () => {
      const { button } = getProfileMenuElements();
      setProfileMenuOpen(button.getAttribute("aria-expanded") !== "true");
    });
    document.querySelector("[data-open-difusora]")?.addEventListener("click", () => document.getElementById("difusora")?.scrollIntoView({ behavior: "smooth" }));
    document.querySelector("[data-open-community]")?.addEventListener("click", () => {
      openAccordionPanel("panel-comunidade");
      document.querySelector("[data-edition-panel]")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    document.querySelectorAll("[data-manager-panel-link]").forEach((link) => {
      link.addEventListener("click", (event) => {
        if (!openManagerPanelLink(link.hash)) return;
        event.preventDefault();
        history.pushState(null, "", link.hash);
      });
    });
    document.querySelector("[data-push-message]")?.addEventListener("input", updatePushPreview);
    document.querySelector("[data-push-send]")?.addEventListener("click", publishDifusoraPost);
    document.querySelector("[data-difusora-clear]")?.addEventListener("click", clearDifusoraHistory);
    document.querySelector("[data-push-edition]")?.addEventListener("change", (event) => {
      openEditionManager(Number(event.target.value));
    });
    document.querySelector("[data-whatsapp-edition]")?.addEventListener("change", (event) => {
      openEditionManager(Number(event.target.value));
    });
    document.querySelector("[data-whatsapp-open]")?.addEventListener("click", () => openModal("WhatsApp protótipo", "A conversa usaria um link wa.me mockado para os contatos selecionados. Nenhuma mensagem real sera enviada sem backend e consentimento operacional."));
    document.querySelectorAll("[data-modal-close]").forEach((item) => item.addEventListener("click", closeModal));
    window.addEventListener("resize", () => centerActiveCell("auto"));
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      closeModal();
      setProfileMenuOpen(false);
    });
    bindModalButtons();
  };

  document.addEventListener("DOMContentLoaded", () => {
    applyManagerTheme(readSavedTheme());
    const initialEditionIndex = Math.max(0, editionIndexById(scopedEditionId()));
    renderEditionHive();
    renderSelects();
    bindAccordions();
    bindControls();
    setActiveEdition(initialEditionIndex, { scroll: false });
    const coasterPanel = document.querySelector('[data-section="coaster"]');
    if (coasterPanel) {
      const addDemoRemoveButtons = () => {
        coasterPanel.querySelectorAll('.manager-shop-product').forEach((card) => {
          if (card.querySelector('[data-demo-remove-product]')) return;
          const button = document.createElement('button');
          const name = card.querySelector('strong')?.textContent.trim() || 'produto';
          button.type = 'button';
          button.className = 'manager-shop-remove';
          button.dataset.demoRemoveProduct = '';
          button.setAttribute('aria-label', `Retirar ${name} (demonstração)`);
          button.title = 'Retirar produto (demonstração)';
          button.textContent = '×';
          card.append(button);
        });
      };
      coasterPanel.addEventListener('click', (event) => {
        const button = event.target.closest('[data-demo-remove-product]');
        if (button) button.closest('.manager-shop-product')?.remove();
      });
      new MutationObserver(addDemoRemoveButtons).observe(coasterPanel, { childList: true, subtree: true });
      addDemoRemoveButtons();
    }
    requestAnimationFrame(() => {
      centerActiveCell("auto");
      openManagerPanelLink(window.location.hash, { instant: true });
    });
  });
})();
