/* Sessão do candidato no protótipo (no sistema real vem do login no servidor).
   Logado, o botão "Portal do Candidato" do topo vira o menu do usuário: nome + seta;
   ao abrir, mostra "Portal do Candidato" e "Sair". Compartilhado por todas as páginas. */
(() => {
  const KEY = "copec-user";
  const get = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } };
  const say = msg => {
    const t = document.getElementById("toast"); if (!t) return;
    t.textContent = msg; t.classList.add("is-visible");
    clearTimeout(say.tt); say.tt = setTimeout(() => t.classList.remove("is-visible"), 3200);
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const initials = n => n.trim().split(/\s+/).filter(w => w.length > 2 || /^[A-ZÀ-Ý]/.test(w)).map(w => w[0]).filter((_, i, a) => i === 0 || i === a.length - 1).join("").toUpperCase();

  const render = () => {
    const user = get();
    const actions = document.querySelector(".site-header__actions");
    const portal = actions && actions.querySelector("a.btn--default");
    document.body.classList.toggle("is-signed-in", !!user);
    const old = actions && actions.querySelector(".user-menu"); if (old) old.remove();
    if (!portal) return;
    portal.hidden = !!user;
    document.querySelectorAll("[data-user-first]").forEach(el => el.textContent = user ? user.name.split(" ")[0] : "");
    if (!user) return;

    const first = user.name.split(" ")[0];
    const menu = document.createElement("div");
    menu.className = "user-menu";
    menu.innerHTML = `
      <button class="user-menu__btn" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="user-menu-panel">
        <span class="user-menu__avatar" aria-hidden="true">${esc(initials(user.name))}</span>
        <span class="user-menu__name">${esc(first)}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
      </button>
      <div class="user-menu__panel" id="user-menu-panel" role="menu" hidden>
        <div class="user-menu__head"><strong>${esc(user.name)}</strong><span>CPF ${esc(user.cpf)}</span></div>
        <a class="user-menu__item" role="menuitem" href="#portal" data-portal>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 14h5"/></svg>Portal do Candidato</a>
        <button class="user-menu__item user-menu__item--out" role="menuitem" type="button" data-logout>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 17l-5-5 5-5M5 12h11"/></svg>Sair</button>
      </div>`;
    portal.after(menu);
    const btn = menu.querySelector(".user-menu__btn");
    const panel = menu.querySelector(".user-menu__panel");
    const open = v => { panel.hidden = !v; btn.setAttribute("aria-expanded", v); if (v) panel.querySelector("[role=menuitem]").focus(); };
    btn.addEventListener("click", () => open(panel.hidden));
    document.addEventListener("click", e => { if (!menu.contains(e.target)) open(false); });
    menu.addEventListener("keydown", e => {
      if (e.key === "Escape") { open(false); btn.focus(); }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const items = [...panel.querySelectorAll("[role=menuitem]")];
        const i = items.indexOf(document.activeElement);
        items[(i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length].focus();
      }
    });
    menu.querySelector("[data-portal]").addEventListener("click", e => { e.preventDefault(); open(false); say("Aqui abre o Portal do Candidato: suas inscrições, boletos e local de prova."); });
    menu.querySelector("[data-logout]").addEventListener("click", () => { window.CopecSession.logout(); say("Você saiu da sua conta."); });
  };

  window.CopecSession = {
    get,
    login: (name, cpf) => { localStorage.setItem(KEY, JSON.stringify({name, cpf})); render(); },
    logout: () => { localStorage.removeItem(KEY); render(); }
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render); else render();
})();
