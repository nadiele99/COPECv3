/* Sessão do candidato no protótipo (no sistema real vem do login no servidor).
   Logado, o botão "Portal do Candidato" do topo vira o menu do usuário: nome + seta;
   ao abrir, mostra "Portal do Candidato" e "Sair". Compartilhado por todas as páginas.
   Também guarda, no protótipo, a foto do candidato, os dados cadastrais e as inscrições feitas. */
(() => {
  const KEY = "copec-user", PHOTO = "copec-photo", PROFILE = "copec-profile", ENROLL = "copec-inscricoes";
  const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const get = () => read(KEY);
  const photo = () => { try { return localStorage.getItem(PHOTO); } catch (e) { return null; } };

  // Cadastro de exemplo (no sistema real vem da conta); o que a pessoa edita no portal fica por cima
  const BASE_PROFILE = {
    nasc: "05/03/1990", sexo: "Feminino", genero: "Mulher cisgênero", civil: "Solteira", pais: "Brasil", escola: "Ensino superior completo",
    cep: "69040-000", rua: "Av. Pedro Teixeira", num: "100", comp: "", bairro: "Dom Pedro I", cidade: "Manaus", uf: "AM",
    tel: "(92) 99123-4567", email: "maria.souza@email.com"
  };
  const profile = () => ({...BASE_PROFILE, ...(read(PROFILE) || {}), nome: (get() || {}).name || "", cpf: (get() || {}).cpf || ""});

  // Inscrições: começa com seis de exemplo, em todas as situações, para o portal ter o que mostrar
  const SAMPLE = [
    {num: "PMM-2026-48213", proc: "pss-manaquiri", cargo: "Professor de Ensino Fundamental I e II", date: "2026-11-26", pay: "pendente",
      answers: {cargo: "Professor de Ensino Fundamental I e II", nivel: "Superior", raca: "Parda", pcd: "nao"},
      docs: {escolaridade: [{name: "Diploma_Pedagogia.pdf", size: 812000}], cursos: [{name: "Certificado_Alfabetizacao.pdf", size: 264000}]}},
    {num: "CETAM-2026-70388", proc: "cetam-cursos", cargo: "Técnico em Enfermagem", date: "2026-12-02", pay: "isento",
      answers: {cargo: "Técnico em Enfermagem", nivel: "Médio", raca: "Parda", pcd: "nao"},
      docs: {escolaridade: [{name: "Certificado_Ensino_Medio.pdf", size: 530000}]}},
    {num: "SEMSA-2026-30917", proc: "pss-itacoatiara", cargo: "Técnico em Enfermagem", date: "2026-10-14", pay: "pago"},
    {num: "CETAM-2026-11542", proc: "cetam-2026-1", cargo: "Técnico em Informática", date: "2026-02-03", pay: "isento"},
    {num: "SEDUC-2025-18830", proc: "seduc-diretores-2025", cargo: "Diretor Escolar", date: "2025-03-18", pay: "pago"},
    {num: "SEDUC-2014-02211", proc: "seduc-pss-2014", cargo: "Professor", date: "2014-03-10", pay: "pago"}
  ];
  const enrollments = () => read(ENROLL) || SAMPLE;
  const say = msg => {
    const t = document.getElementById("toast"); if (!t) return;
    t.textContent = msg; t.classList.add("is-visible");
    clearTimeout(say.tt); say.tt = setTimeout(() => t.classList.remove("is-visible"), 3200);
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const initials = n => n.trim().split(/\s+/).filter(w => w.length > 2 || /^[A-ZÀ-Ý]/.test(w)).map(w => w[0]).filter((_, i, a) => i === 0 || i === a.length - 1).join("").toUpperCase();

  // Avatar: a foto do candidato, quando tiver; senão as iniciais. Usado no topo e no menu do portal
  const avatar = (user, cls = "user-menu__avatar") => {
    const ph = photo();
    return ph ? `<img class="${cls} ${cls}--photo" src="${ph}" alt="Sua foto">` : `<span class="${cls}" aria-hidden="true">${esc(initials(user.name))}</span>`;
  };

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
    // Fora do Portal, o menu ganha o atalho "Portal do Candidato"; dentro dele o atalho seria redundante
    const inPortal = /(^|\/)portal(\.html)?$/.test(location.pathname);
    const menu = document.createElement("div");
    menu.className = "user-menu";
    menu.innerHTML = `
      <button class="user-menu__btn" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="user-menu-panel">
        ${avatar(user)}
        <span class="user-menu__name">${esc(first)}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
      </button>
      <div class="user-menu__panel" id="user-menu-panel" role="menu" hidden>
        <div class="user-menu__head"><strong>${esc(user.name)}</strong><span>CPF ${esc(user.cpf)}</span></div>${inPortal ? "" : `
        <a class="user-menu__item" role="menuitem" href="portal.html">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>Portal do Candidato</a>`}
        <a class="user-menu__item" role="menuitem" href="portal.html#dados">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>Dados cadastrais</a>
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
    // Link da mesma página (Dados cadastrais dentro do Portal) só troca a tela: fecha o menu
    panel.addEventListener("click", e => { if (e.target.closest("a")) open(false); });
    menu.querySelector("[data-logout]").addEventListener("click", () => { window.CopecSession.logout(); say("Você saiu da sua conta."); });
  };

  window.CopecSession = {
    get, photo, profile, enrollments, avatar, initials, render,
    login: (name, cpf) => { localStorage.setItem(KEY, JSON.stringify({name, cpf})); render(); },
    logout: () => { localStorage.removeItem(KEY); render(); },
    setPhoto: dataUrl => { if (dataUrl) localStorage.setItem(PHOTO, dataUrl); else localStorage.removeItem(PHOTO); render(); },
    saveProfile: data => { const {nome, cpf, ...rest} = data; localStorage.setItem(PROFILE, JSON.stringify({...(read(PROFILE) || {}), ...rest}));
      const u = get(); if (u && nome) localStorage.setItem(KEY, JSON.stringify({...u, name: nome})); render(); },
    addEnrollment: e => localStorage.setItem(ENROLL, JSON.stringify([e, ...enrollments().filter(x => x.proc !== e.proc)])),
    updateEnrollment: (num, patch) => localStorage.setItem(ENROLL, JSON.stringify(enrollments().map(x => x.num === num ? {...x, ...patch} : x)))
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render); else render();
})();
