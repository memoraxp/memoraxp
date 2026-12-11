(() => {
  const mockUser = {
    name: "Arthur",
    memoraId: "@arthur.memora",
    contact: ["Instagram @arthurmina"],
    role: "Colecionador de experiências",
    avatar: "assets/home/avatar.png",
    stats: { Tokens: 6, XP: 1280, Memórias: 12, Eventos: 3 },
  };

  const mockDifusora = [
    {
      author: "Equipe Memora",
      time: "ha 2h",
      tag: "lançamento",
      text: "A proxima edição Memora Music ganhou previa visual para colecionadores ativos.",
      metrics: "12 salvos - 4 respostas",
    },
    {
      author: "Memora XP",
      time: "hoje",
      tag: "evento",
      text: "Colecionadores Genesis receberao uma janela antecipada para novas experiências presenciais.",
      metrics: "28 salvos - 9 ecos",
    },
    {
      author: "Realizadores",
      time: "ontem",
      tag: "update",
      text: "Novos materiais de making of estao sendo preparados para tokens musicais selecionados.",
      metrics: "18 salvos - 6 respostas",
    },
  ];

  const mockUpdates = [
    { title: "Conteúdo desbloqueado", text: "Você desbloqueou um novo conteúdo em Biplano Sessions.", date: "Hoje" },
    { title: "Memória recebida", text: "Seu token Festival Aurora recebeu uma nova memória.", date: "Ontem" },
    { title: "Acesso antecipado", text: "Acesso antecipado liberado para colecionadores Genesis.", date: "21 jun" },
    { title: "Cápsula do Tempo", text: "Nova Cápsula do Tempo disponivel em breve.", date: "18 jun" },
  ];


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

  const formatDateTime = (createdAt) => {
    const date = new Date(createdAt);
    if (Number.isNaN(date.getTime())) return "Agora";

    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };
  const getDifusoraPosts = () => {
    const managerPosts = readDifusoraRecords()
      .sort((left, right) => new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime())
      .map((post) => ({
        author: post.author || "Realizadores",
        time: formatDateTime(post.createdAt),
        tag: post.tag || "comunicado",
        text: post.text,
        metrics: post.metrics || "0 salvos - 0 respostas",
      }));

    return [...managerPosts, ...mockDifusora];
  };

  const renderProfile = () => {
    const name = document.querySelector("[data-profile-name]");
    const handle = document.querySelector("[data-profile-handle]");
    const contact = document.querySelector("[data-profile-contact]");
    const role = document.querySelector("[data-profile-role]");
    const avatar = document.querySelector("[data-profile-avatar]");
    const stats = document.querySelector("[data-profile-stats]");

    if (name) name.textContent = mockUser.name;
    if (handle) handle.textContent = mockUser.memoraId;
    if (contact) contact.innerHTML = mockUser.contact.map((item) => `<span>${escapeHtml(item)}</span>`).join("");
    if (role) role.textContent = mockUser.role;

    if (avatar) {
      avatar.src = mockUser.avatar;
      avatar.alt = `Avatar do colecionador ${mockUser.name}`;
    }

    if (stats) {
      stats.innerHTML = Object.entries(mockUser.stats)
        .map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`)
        .join("");
    }
  };

  const getProfileMenuElements = () => ({
    button: document.querySelector("[data-profile-toggle]"),
    menu: document.querySelector("[data-profile-menu]"),
  });

  const profileMenuTransitionFallback = 2100;

  const setProfileMenuOpen = (isOpen, options = {}) => {
    const { button, menu } = getProfileMenuElements();
    if (!button || !menu) return;

    window.clearTimeout(menu.profileCloseTimer);
    if (menu.profileTransitionEnd) {
      menu.removeEventListener("transitionend", menu.profileTransitionEnd);
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    button.setAttribute("aria-expanded", String(isOpen));

    const finishOpen = () => {
      if (button.getAttribute("aria-expanded") !== "true") return;
      menu.style.height = "auto";
      menu.style.overflow = "auto";
    };

    const finishClose = () => {
      if (button.getAttribute("aria-expanded") === "true") return;
      menu.hidden = true;
      menu.style.height = "";
      menu.style.overflow = "";

      if (options.focusTrigger) {
        button.focus();
      }
    };

    if (isOpen) {
      menu.hidden = false;
      menu.classList.remove("is-open");
      menu.style.overflow = "hidden";
      menu.style.height = "0px";
      void menu.offsetHeight;
      menu.classList.add("is-open");

      if (reduceMotion) {
        finishOpen();
        return;
      }

      const targetHeight = menu.scrollHeight;
      menu.style.height = `${targetHeight}px`;

      menu.profileTransitionEnd = (event) => {
        if (event.propertyName !== "height") return;
        menu.removeEventListener("transitionend", menu.profileTransitionEnd);
        finishOpen();
      };
      menu.addEventListener("transitionend", menu.profileTransitionEnd);
      menu.profileCloseTimer = window.setTimeout(finishOpen, profileMenuTransitionFallback);
      return;
    }

    menu.style.overflow = "hidden";
    menu.style.height = `${menu.scrollHeight}px`;
    void menu.offsetHeight;
    menu.classList.remove("is-open");

    if (reduceMotion) {
      finishClose();
      return;
    }

    menu.style.height = "0px";
    menu.profileTransitionEnd = (event) => {
      if (event.propertyName !== "height") return;
      menu.removeEventListener("transitionend", menu.profileTransitionEnd);
      finishClose();
    };
    menu.addEventListener("transitionend", menu.profileTransitionEnd);
    menu.profileCloseTimer = window.setTimeout(finishClose, profileMenuTransitionFallback);
  };

  const toggleProfileMenu = () => {
    const { menu } = getProfileMenuElements();
    if (!menu) return;
    setProfileMenuOpen(menu.hidden);
  };

  const closeProfileMenu = (options = {}) => {
    const { menu } = getProfileMenuElements();
    if (!menu || menu.hidden) return;
    setProfileMenuOpen(false, options);
  };

  const renderDifusora = () => {
    const feed = document.querySelector("[data-difusora-feed]");
    if (!feed) return;

    feed.innerHTML = getDifusoraPosts()
      .map(
        (post) => `
          <article>
            <header><strong>${escapeHtml(post.author)}</strong><small>${escapeHtml(post.time)}</small></header>
            <p>${escapeHtml(post.text)}</p>
            <footer><span>${escapeHtml(post.tag)}</span><span>${escapeHtml(post.metrics)}</span></footer>
          </article>
        `
      )
      .join("");
  };

  const clearDifusoraHistory = () => {
    try {
      window.localStorage.removeItem(difusoraStorageKey);
    } catch (error) {
      return;
    }

    renderDifusora();
  };
  const renderUpdates = () => {
    const list = document.querySelector("[data-updates-list]");
    if (!list) return;

    list.innerHTML = mockUpdates
      .map((item) => `<li><time>${escapeHtml(item.date)}</time><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.text)}</p></li>`)
      .join("");
  };

  const openModal = (title) => {
    const modal = document.querySelector("[data-mock-modal]");
    if (!modal) return;

    modal.hidden = false;
    modal.querySelector("[data-modal-title]").textContent = title;
    modal.querySelector("[data-modal-body]").textContent = `${title} esta representado com dados mockados e sem integracao externa nesta versao.`;
    modal.querySelector("[data-modal-close]")?.focus();
  };

  const closeModal = () => {
    const modal = document.querySelector("[data-mock-modal]");
    if (modal) modal.hidden = true;
  };

  function bindLocalActions(scope = document) {
    scope.querySelectorAll("[data-scroll-target]").forEach((button) => {
      button.addEventListener("click", () => {
        document.getElementById(button.dataset.scrollTarget)?.scrollIntoView({ behavior: "smooth" });
      });
    });

    scope.querySelectorAll("[data-modal-open]").forEach((button) => {
      button.addEventListener("click", () => openModal(button.dataset.modalOpen));
    });
  }

  const backgroundStorageKey = "memora:id:background";
  const applyBackground = (image) => {
    document.body.style.setProperty("--memora-id-custom-background", image ? `url("${image}")` : "none");
    document.body.classList.toggle("has-custom-background", Boolean(image));
  };

  const bindBackgroundSettings = () => {
    const input = document.querySelector("[data-background-input]");
    const reset = document.querySelector("[data-background-reset]");
    const status = document.querySelector("[data-background-status]");
    if (!input || !reset || !status) return;
    try {
      applyBackground(window.localStorage.getItem(backgroundStorageKey));
    } catch (error) {
      status.textContent = "Não foi possível acessar as preferências deste navegador.";
    }
    let selection = 0;
    input.addEventListener("change", () => {
      const file = input.files?.[0];
      const currentSelection = ++selection;
      input.value = "";
      if (!file) return;
      if (!file.type.startsWith("image/") || file.size > 2 * 1024 * 1024) {
        status.textContent = "Escolha uma imagem de até 2 MB.";
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => { if (currentSelection === selection) status.textContent = "Não foi possível ler a imagem."; };
      reader.onload = () => {
        if (currentSelection !== selection) return;
        const image = new Image();
        image.onerror = () => { if (currentSelection === selection) status.textContent = "Não foi possível abrir esta imagem."; };
        image.onload = () => {
          if (currentSelection !== selection) return;
          try {
            window.localStorage.setItem(backgroundStorageKey, reader.result);
            applyBackground(reader.result);
            status.textContent = "Plano de fundo atualizado e salvo neste navegador.";
          } catch (error) {
            status.textContent = "Não foi possível salvar a imagem. Tente uma imagem menor.";
          }
        };
        image.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
    reset.addEventListener("click", () => {
      ++selection;
      try {
        window.localStorage.removeItem(backgroundStorageKey);
        applyBackground(null);
        status.textContent = "Plano de fundo padrão restaurado.";
      } catch (error) {
        status.textContent = "Não foi possível restaurar o fundo neste navegador.";
      }
    });
    window.addEventListener("storage", (event) => {
      if (event.key === backgroundStorageKey || event.key === null) applyBackground(event.key === null ? null : event.newValue);
    });
  };

  const bindControls = () => {
    document.querySelector("[data-profile-toggle]")?.addEventListener("click", toggleProfileMenu);
    if (document.querySelector("[data-difusora-feed]")) {
      document.querySelector("[data-difusora-clear]")?.addEventListener("click", clearDifusoraHistory);
    }
    window.addEventListener("focus", renderDifusora);
    window.addEventListener("storage", (event) => {
      if (event.key === difusoraStorageKey) renderDifusora();
    });

    document.querySelectorAll("[data-modal-close]").forEach((item) => {
      item.addEventListener("click", closeModal);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      closeModal();
      closeProfileMenu({ focusTrigger: true });
    });
  };

  document.addEventListener("DOMContentLoaded", () => {
    renderProfile();
    renderDifusora();
    renderUpdates();
    bindLocalActions();
    bindControls();
    bindBackgroundSettings();
  });
})();
