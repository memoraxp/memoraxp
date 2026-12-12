(function () {
  "use strict";

  const data = window.MEMORA_TICKET_DATA;
  const categoryRow = document.querySelector("#category-row");
  const eventGrid = document.querySelector("#event-grid");
  const testimonialGrid = document.querySelector("#testimonial-grid");
  const emptyState = document.querySelector("#empty-state");
  const searchInput = document.querySelector("#event-search");
  const searchForm = document.querySelector("#search-form");
  const toast = document.querySelector("#toast");
  let activeCategory = "Todos";
  const favorites = new Set();

  const locationIcon = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>';

  function normalize(value) {
    return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  const categoryName = document.querySelector("#category-name");

  function renderCategories() {
    if (!categoryRow) return;
    if (categoryRow.children.length) {
      categoryRow.querySelectorAll("[data-category]").forEach((button) => {
        const selected = button.dataset.category === activeCategory;
        button.classList.toggle("active", selected);
        button.setAttribute("aria-pressed", String(selected));
      });
      if (categoryName) categoryName.textContent = activeCategory;
      return;
    }
    categoryRow.innerHTML = data.categories.map((category) => `
      <button class="category-card${activeCategory === category.name ? " active" : ""}" type="button" data-category="${category.name}" aria-pressed="${activeCategory === category.name}">
        <span class="category-icon" aria-hidden="true">${category.icon}</span>
        <strong>${category.name}</strong>
      </button>
    `).join("");
  }

  function eventMarkup(event) {
    return `
      <article class="event-card">
        <div class="event-hex-frame hex-frame">
          <div class="event-image hex-primary">
            <img src="${event.image}" alt="${event.title}" loading="lazy" style="object-position: ${event.objectPosition || "center"}">
            <span class="event-tag hex-icon">Exemplo</span>
            <button class="event-favorite${favorites.has(event.title) ? " active" : ""}" type="button" aria-label="${favorites.has(event.title) ? "Remover dos favoritos" : "Favoritar"} ${event.title}" aria-pressed="${favorites.has(event.title)}" data-favorite="${event.title}">${favorites.has(event.title) ? "♥" : "♡"}</button>
          </div>
        </div>
        <div class="event-body">
          <span class="event-date">${event.fictional ? `${event.date} · FICTÍCIO` : "Evento demonstrativo"}</span>
          <h3>${event.title}</h3>
          ${event.description ? `<p class="event-description">${event.description}</p>` : ""}
          <p class="event-location">${locationIcon}${event.location}</p>
          <div class="event-bottom">
            <div class="event-price"><small>Disponibilidade</small><strong>Em breve</strong></div>
            <a class="event-arrow" href="em-breve.html" aria-label="Ver ${event.title}">→</a>
          </div>
        </div>
      </article>
    `;
  }

  function renderEvents() {
    if (!eventGrid) return;
    const term = normalize(searchInput ? searchInput.value.trim() : "");
    const filtered = data.events.filter((event) => {
      const matchesCategory = activeCategory === "Todos" || event.category === activeCategory;
      const haystack = normalize(`${event.title} ${event.category} ${event.location} ${event.description || ""}`);
      return matchesCategory && (!term || haystack.includes(term));
    });
    eventGrid.innerHTML = filtered.map(eventMarkup).join("");
    emptyState.hidden = filtered.length !== 0;
  }

  function renderTestimonials() {
    if (!testimonialGrid) return;
    testimonialGrid.innerHTML = data.testimonials.map((person) => `
      <article class="testimonial-card">
        <div class="quote-mark" aria-hidden="true">“</div>
        <blockquote>${person.quote}</blockquote>
        <div class="testimonial-person">
          <span class="testimonial-avatar">${person.initials}</span>
          <div><strong>${person.name}</strong><small>${person.role}</small></div>
        </div>
      </article>
    `).join("");
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("visible");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove("visible"), 2600);
  }

  const hero = document.querySelector(".hero-visual");
  const heroPause = hero?.querySelector("[data-hero-pause]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let heroIndex = 0;
  let heroPaused = reducedMotion.matches;
  let heroTimer;

  function renderHero() {
    if (!hero || !data.events.length) return;
    const item = data.events[heroIndex];
    const image = hero.querySelector(".featured-card > img");
    const favorite = hero.querySelector(".heart-button");
    const parts = item.date.split(" • ");
    image.src = item.image;
    image.alt = item.title;
    image.style.objectPosition = item.objectPosition || "center";
    hero.querySelector(".event-kicker").textContent = `${item.category} • ${item.location.split(" • ").pop()}`;
    hero.querySelector(".featured-content h2").textContent = item.title;
    hero.querySelector(".featured-content p").textContent = item.description || item.location;
    const meta = hero.querySelectorAll(".featured-meta span");
    meta[0].textContent = item.fictional ? parts[0] : "EXEMPLO";
    meta[1].textContent = item.fictional ? "FICTÍCIO" : "EM BREVE";
    hero.querySelector(".floating-ticket strong").textContent = "Em breve";
    hero.querySelector("[data-hero-counter]").textContent = `${String(heroIndex + 1).padStart(2, "0")} / ${String(data.events.length).padStart(2, "0")}`;
    favorite.dataset.favorite = item.title;
    const saved = favorites.has(item.title);
    favorite.classList.toggle("active", saved);
    favorite.setAttribute("aria-pressed", String(saved));
    favorite.setAttribute("aria-label", `${saved ? "Remover dos favoritos" : "Favoritar"} ${item.title}`);
    favorite.textContent = saved ? "♥" : "♡";
    hero.classList.remove("hero-slide-change");
    void hero.offsetWidth;
    hero.classList.add("hero-slide-change");
  }

  function updateHeroTimer() {
    window.clearInterval(heroTimer);
    if (heroPause) {
      heroPause.textContent = heroPaused ? "▶" : "Ⅱ";
      heroPause.setAttribute("aria-label", heroPaused ? "Reproduzir apresentação" : "Pausar apresentação");
      heroPause.setAttribute("aria-pressed", String(heroPaused));
    }
    if (!heroPaused && data.events.length > 1) {
      heroTimer = window.setInterval(() => {
        if (!document.hidden && !hero.matches(":hover") && !hero.contains(document.activeElement)) { heroIndex = (heroIndex + 1) % data.events.length; renderHero(); }
      }, 5500);
    }
  }

  hero?.querySelectorAll("[data-hero-previous], [data-hero-next]").forEach((button) => {
    button.addEventListener("click", () => {
      const direction = button.hasAttribute("data-hero-next") ? 1 : -1;
      heroIndex = (heroIndex + direction + data.events.length) % data.events.length;
      renderHero();
      updateHeroTimer();
    });
  });
  heroPause?.addEventListener("click", () => { heroPaused = !heroPaused; updateHeroTimer(); });
  renderHero();
  updateHeroTimer();
  categoryRow?.addEventListener("pointerover", (event) => {
    const button = event.target.closest("[data-category]");
    if (button && categoryName) categoryName.textContent = button.dataset.category;
  });
  categoryRow?.addEventListener("pointerleave", () => { if (categoryName) categoryName.textContent = activeCategory; });
  categoryRow?.addEventListener("focusin", (event) => {
    const button = event.target.closest("[data-category]");
    if (button && categoryName) categoryName.textContent = button.dataset.category;
  });
  categoryRow?.addEventListener("focusout", () => { if (categoryName) categoryName.textContent = activeCategory; });

  document.addEventListener("click", (event) => {
    const categoryButton = event.target.closest("[data-category]");
    if (categoryButton) {
      const chosen = categoryButton.dataset.category;
      activeCategory = chosen;
      renderCategories();
      renderEvents();
      document.querySelector("#eventos")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const favoriteButton = event.target.closest("[data-favorite], .heart-button");
    if (favoriteButton) {
      const title = favoriteButton.dataset.favorite;
      const isFavorite = !favorites.has(title);
      if (isFavorite) favorites.add(title); else favorites.delete(title);
      favoriteButton.classList.toggle("active", isFavorite);
      favoriteButton.setAttribute("aria-pressed", String(isFavorite));
      favoriteButton.setAttribute("aria-label", `${isFavorite ? "Remover dos favoritos" : "Favoritar"} ${title}`);
      favoriteButton.textContent = isFavorite ? "♥" : "♡";
      showToast(isFavorite ? "Adicionado aos favoritos nesta visita." : "Evento removido dos favoritos.");
      if (favoriteButton.classList.contains("heart-button")) renderEvents();
      else if (data.events[heroIndex]?.title === title) renderHero();
    }
  });

  searchForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    activeCategory = "Todos";
    renderCategories();
    renderEvents();
    document.querySelector("#eventos")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  searchInput?.addEventListener("input", () => {
    if (!searchInput.value) renderEvents();
  });

  document.querySelectorAll("[data-category-scroll]").forEach((button) => {
    button.addEventListener("click", () => {
      const direction = button.dataset.categoryScroll === "previous" ? -1 : 1;
      const viewport = document.querySelector("#category-viewport");
      viewport?.scrollBy({ left: direction * Math.max(200, viewport.clientWidth * .72), behavior: "smooth" });
    });
  });

  const newsletterForm = document.querySelector("#newsletter-form");
  newsletterForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = document.querySelector("#newsletter-message");
    message.textContent = "O cadastro de novidades estará disponível em breve.";

  });

  renderCategories();
  renderEvents();
  renderTestimonials();
}());
