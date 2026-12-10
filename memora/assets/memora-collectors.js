(() => {
  const counts = { "alberto-mina": 14, "vito-quintans": 14, aura: 31, distance: 36, fourkaos: 24, "toninho-borbo-biplano": 0, "black-phoenix": 0, "playoffs-nbb": 225 };
  const names = ["alex.lima", "bia.santos", "daniel.silva", "julia.costa", "vera.melo", "rafa.oliveira", "luana.alves", "paulo.nunes", "caio.moraes", "marina.rocha", "andre.martins", "ana.souza", "bruno.leite", "clara.mendes", "leo.dias", "luiza.ramos"];
  const preferenceKey = "memora:demo:share-my-contact";
  const id = document.body.dataset.managerEdition || document.body.dataset.editionId || "";
  const e = (value) => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const getProfile = (editionId, number) => {
    const n = Number(number); const count = counts[editionId] || 0;
    if (!Number.isSafeInteger(n) || n < 1 || n > count) return null;
    const index = (n - 1) % names.length;
    return { token: n, username: `@${names[index]}${n > 16 ? Math.ceil(n / 16) : ""}`, age: 22 + ((n * 7) % 37), registeredAt: `${String((n - 1) % 28 + 1).padStart(2, "0")}/11/2026`, instagram: `@perfil.ficticio${n}`, whatsapp: "(00) 00000-0000", emergency: "Contato fictício · (00) 00000-0000", phone: "(00) 00000-0000", x: (index % 4) * 100 / 3, y: Math.floor(index / 4) * 100 / 3 };
  };
  const portrait = (profile, className = "collector-demo-portrait") => `<span class="${className}" aria-hidden="true" style="--avatar-x:${profile.x}%;--avatar-y:${profile.y}%"></span>`;
  const renderGrid = (editionId) => {
    const count = counts[editionId] || 0;
    const caption = editionId === "vito-quintans" ? "14 avatares fictícios · Comunidade demonstrativa" : `${count} tokens ativos · Avatares e numeração ilustrativos`;
    return `<section class="manager-active-collectors collector-demo-community" aria-label="Comunidade demonstrativa"><p class="manager-active-collectors-caption">${e(caption)}</p>${count ? `<div class="manager-collector-avatars collector-demo-grid">${Array.from({ length: count }, (_, i) => { const person = getProfile(editionId, i + 1); return `<button class="manager-collector-avatar collector-demo-button" type="button" data-collector-token="${person.token}" aria-label="Abrir perfil fictício ${e(person.username)}, token ${person.token}" style="--avatar-x:${person.x}%;--avatar-y:${person.y}%"></button>`; }).join("")}</div>` : `<p class="collector-demo-empty">Nenhum token ativo nesta edição.</p>`}</section>`;
  };
  const isShared = () => { try { return localStorage.getItem(preferenceKey) === "true"; } catch { return false; } };
  const updateProfileSwitches = (checked) => { document.querySelectorAll('[name="share-contact-info"], [data-demo-share]').forEach((control) => { control.checked = checked; }); };
  const ensureDialog = () => {
    let dialog = document.querySelector("[data-collector-dialog]");
    if (dialog) return dialog;
    dialog = document.createElement("dialog");
    dialog.className = "collector-demo-dialog"; dialog.setAttribute("data-collector-dialog", ""); dialog.setAttribute("aria-labelledby", "collector-demo-title");
    dialog.innerHTML = `<button class="collector-demo-close" type="button" data-collector-close aria-label="Fechar perfil">×</button><div data-collector-dialog-content></div>`;
    document.body.append(dialog);
    dialog.querySelector("[data-collector-close]").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
    return dialog;
  };
  const openProfile = (number) => {
    const profile = getProfile(id, number); if (!profile) return;
    const dialog = ensureDialog();
    dialog.querySelector("[data-collector-dialog-content]").innerHTML = `<p class="collector-demo-kicker">Perfil fictício · demonstração</p><div class="collector-demo-profile">${portrait(profile)}<div><h2 id="collector-demo-title">${e(profile.username)}</h2><p>${profile.age} anos · Token #${String(profile.token).padStart(3, "0")}</p></div></div><dl class="collector-demo-details"><div><dt>Registrou o token em</dt><dd>${e(profile.registeredAt)}</dd></div><div><dt><svg class="collector-contact-icon collector-instagram-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle class="collector-icon-dot" cx="17.5" cy="6.5" r="1"/></svg> Instagram fictício</dt><dd>${e(profile.instagram)}</dd></div><div><dt><svg class="collector-contact-icon collector-whatsapp-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.5a8.5 8.5 0 0 1-12.7 7.4L3.5 20l1.2-4.1A8.5 8.5 0 1 1 20.5 11.5Z"/><path d="M8.3 7.5c.4-.4.8-.3 1.1.2l.8 1.4c.2.3.1.6-.2.9l-.4.5c.7 1.4 1.7 2.4 3.1 3.1l.5-.4c.3-.3.6-.4.9-.2l1.4.8c.5.3.6.7.2 1.1-.5.6-1.2.9-2 .7-2.6-.6-5.6-3.6-6.2-6.2-.2-.8.1-1.5.8-1.9Z"/></svg> WhatsApp fictício</dt><dd>${e(profile.whatsapp)}</dd></div><div><dt>Contato de emergência fictício</dt><dd>${e(profile.emergency)}</dd></div></dl><label class="collector-demo-sharing"><input type="checkbox" role="switch" data-demo-share ${isShared() ? "checked" : ""}><span>Permitir que outros usuários vejam minhas informações de contato e redes sociais</span></label><p class="collector-demo-hint">Preferência demonstrativa salva somente neste navegador.</p>`;
    if (!dialog.open) dialog.showModal();
    dialog.querySelector("[data-collector-close]").focus();
  };
  window.MemoraCollectors = { getProfile, renderGrid, portrait, count: (editionId) => counts[editionId] || 0 };
  document.addEventListener("click", (event) => { const button = event.target.closest("[data-collector-token]"); if (button) openProfile(Number(button.dataset.collectorToken)); });
  document.addEventListener("change", (event) => {
    if (!event.target.matches('[name="share-contact-info"], [data-demo-share]')) return;
    try { localStorage.setItem(preferenceKey, String(event.target.checked)); updateProfileSwitches(event.target.checked); }
    catch { event.target.checked = !event.target.checked; }
  });
  window.addEventListener("storage", (event) => { if (!event.key || event.key === preferenceKey) updateProfileSwitches(isShared()); });
  document.addEventListener("DOMContentLoaded", () => {
    updateProfileSwitches(isShared());
    if (!document.body.dataset.editionId || !counts.hasOwnProperty(id)) return;
    const panel = document.getElementById("comunidade-colecionadores-panel") || document.getElementById("supporters-panel");
    if (!panel) return;
    let target = panel.querySelector("[data-alberto-colecionadores], [data-vito-colecionadores], [data-collector-public]");
    if (!target) { target = document.createElement("div"); target.setAttribute("data-collector-public", ""); (panel.querySelector(".biplano-menu-content") || panel).append(target); }
    target.innerHTML = renderGrid(id) + `<form class="collector-demo-search" data-collector-search><label>Pesquisar token<input name="token" type="number" min="1" step="1" inputmode="numeric" placeholder="Número do token" required></label><button type="submit">Pesquisar</button><p data-collector-search-result aria-live="polite"></p></form>`;
    target.querySelector("[data-collector-search]").addEventListener("submit", (event) => {
      event.preventDefault();
      const number = Number(event.currentTarget.elements.token.value);
      const profile = getProfile(id, number);
      const result = target.querySelector("[data-collector-search-result]");
      result.innerHTML = profile ? `<button type="button" data-collector-token="${profile.token}" class="collector-demo-search-result">${portrait(profile, "collector-demo-portrait collector-demo-portrait--small")}<span>${e(profile.username)} · Token #${String(profile.token).padStart(3, "0")}</span></button>` : "Nenhum perfil ativo nesta demonstração para este número.";
    });
  });
})();
