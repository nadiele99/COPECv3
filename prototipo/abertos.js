/* Inscrições abertas: busca, filtros, lista de cards (.proc-card) e painel de detalhes (.proc-panel).
   O mesmo componente serve a home e a tela inicial do Portal do Candidato; cada página monta com
   CopecAbertos.mount(raiz, opções) e decide o que o botão do painel faz.
   Opções: enrollButton(p) → HTML do rodapé do painel; onEnroll(p, botão) → clique em [data-enroll];
   pageSize: N → pagina a lista de N em N (precisa de paginacao.js e de um #open-pager na raiz);
   sheet: true → o painel abre sempre como gaveta lateral (o Portal usa assim, porque a coluna de conteúdo é mais estreita).
   A marcação esperada (ids dentro da raiz): search-form, search-input, chips, sort, result-count, open-list, proc-panel. */
window.CopecAbertos = {
  mount(root, opts = {}) {
  const enrollButton = opts.enrollButton || (p => `<button class="btn btn--default btn--lg btn--block" type="button" data-enroll="${esc(p.id)}">Inscreva-se</button>`);
  const today = window.COPEC.today;
  const procs = window.COPEC.procs.filter(p => p.phase === "aberto");

  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const parse = iso => { const [y,m,d] = iso.split("-").map(Number); return new Date(y, m-1, d); };
  const fmt = dt => dt.toLocaleDateString("pt-BR", {day:"2-digit", month:"2-digit"});
  const DAY = 864e5;
  const num = s => Number(String(s).replace(/\D/g, "")) || 0;

  // O prazo decide o badge: até 7 dias vira "Termina em N dias"
  const status = p => {
    const left = Math.round((parse(p.end) - today) / DAY);
    if (left <= 0) return {cls:"closing", label:"Último dia", left:0};
    if (left <= 7) return {cls:"closing", label:`Termina em ${left} ${left === 1 ? "dia" : "dias"}`, left};
    if (p.exemption) return {cls:"open", label:"Inscrição isenta", left};
    return {cls:"open", label:"Inscrições abertas", left};
  };

  const $ = id => root.querySelector("#" + id);
  const listEl = $("open-list");
  const panel = $("proc-panel");
  const countEl = $("result-count");
  const mqSheet = window.matchMedia("(max-width:1000px)");
  const state = {q:"", type:"", sort:"deadline", sel:null};

  const visible = () => {
    const q = state.q.trim().toLowerCase();
    let r = procs.filter(p => (!state.type || p.type === state.type) &&
      (!q || [p.title, p.orgName, p.city, p.roles.join(" ")].join(" ").toLowerCase().includes(q)));
    const by = {deadline:(a,b) => parse(a.end) - parse(b.end), recent:(a,b) => parse(b.published) - parse(a.published), spots:(a,b) => num(b.spots) - num(a.spots)};
    return r.sort(by[state.sort]);
  };

  const renderList = () => {
    const r = visible();
    countEl.textContent = r.length === 1 ? "1 processo encontrado" : `${r.length} processos encontrados`;
    if (!r.length) {
      listEl.innerHTML = `<div class="empty">Nenhum processo com inscrição aberta para essa busca.<br><button class="btn btn--link" type="button" data-clear>Limpar busca e filtros</button></div>`;
      if (opts.pageSize) window.CopecPager.render($("open-pager"), {page: 1, total: 0, size: opts.pageSize});
      return;
    }
    // nada vem selecionado: o painel só abre quando a pessoa escolhe um processo
    if (!r.some(p => p.id === state.sel)) state.sel = null;
    // Paginação opcional: só a página atual vai para a lista
    let shown = r;
    if (opts.pageSize) {
      const pages = Math.ceil(r.length / opts.pageSize);
      state.page = Math.min(Math.max(1, state.page || 1), pages);
      shown = r.slice((state.page - 1) * opts.pageSize, state.page * opts.pageSize);
      window.CopecPager.render($("open-pager"), {page: state.page, total: r.length, size: opts.pageSize,
        onChange: n => { state.page = n; renderList(); listEl.scrollIntoView({behavior: "smooth", block: "start"}); }});
    }
    listEl.innerHTML = shown.map(p => {
      const st = status(p);
      return `<button class="proc-card" type="button" data-id="${esc(p.id)}" aria-current="${p.id === state.sel}" aria-controls="proc-panel">
        <span class="org__logo" aria-hidden="true">${esc(p.org)}</span>
        <span class="org__name">${esc(p.orgName)}</span>
        <span class="proc-card__side"><span class="badge badge--${st.cls}">${esc(st.label)}</span><span class="proc-card__fee">Taxa<strong>${esc(p.fee)}</strong></span></span>
        <span class="proc-card__title">${esc(p.title)}</span>
        <span class="proc-card__meta"><span>${esc(p.city)}</span><span>${esc(p.spots)} vagas</span><span>Inscrições até ${esc(fmt(parse(p.end)))}</span></span>
      </button>`;
    }).join("");
  };

  const renderPanel = () => {
    const p = procs.find(x => x.id === state.sel);
    if (!p) {
      panel.classList.add("is-empty");
      panel.removeAttribute("aria-labelledby");
      panel.innerHTML = `
        <div class="proc-panel__empty">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
          <p class="proc-panel__empty-title">Escolha um processo na lista</p>
          <p>Os detalhes, o cronograma e o botão de inscrição aparecem aqui.</p>
        </div>`;
      return;
    }
    panel.classList.remove("is-empty");
    panel.setAttribute("aria-labelledby", "panel-title");
    const todayKey = `${String(today.getDate()).padStart(2,"0")}/${String(today.getMonth()+1).padStart(2,"0")}`;
    // marca no cronograma o que já passou e a próxima etapa
    const toDate = dm => { const [d,m] = dm.split("/").map(Number); return new Date(m < today.getMonth()+1 - 6 ? today.getFullYear()+1 : today.getFullYear(), m-1, d); };
    let nowSet = false;
    const steps = p.steps.map(([d,t]) => {
      const past = toDate(d) < today && d !== todayKey;
      let cls = past ? "is-past" : "";
      if (!past && !nowSet) { cls = "is-now"; nowSet = true; }
      return `<li class="${cls}"><time>${esc(d)}</time><span>${esc(t)}</span></li>`;
    }).join("");
    panel.innerHTML = `
      <button class="btn btn--outline proc-panel__close" type="button" data-close-panel>Voltar à lista</button>
      <div class="proc-panel__head">
        <span class="org__logo" aria-hidden="true">${esc(p.org)}</span>
        <h3 class="proc-panel__title" id="panel-title">${esc(p.title)}</h3>
        <p class="org__name" style="margin-top:6px">${esc(p.orgName)}</p>
      </div>
      <div class="proc-panel__body">
        <dl class="facts">
          <div><dt>Inscrições</dt><dd>${esc(fmt(parse(p.start)))} a ${esc(fmt(parse(p.end)))}</dd></div>
          <div><dt>Taxa</dt><dd>${esc(p.fee)}</dd></div>
          <div><dt>Vagas</dt><dd>${esc(p.spots)}</dd></div>
          <div><dt>Escolaridade</dt><dd>${esc(p.level)}</dd></div>
        </dl>
        <h4>Sobre o processo</h4>
        <p>${esc(p.about)}</p>
        <h4>Cargos e cursos</h4>
        <ul>${p.roles.map(r => `<li>${esc(r)}</li>`).join("")}</ul>
        <h4>Requisitos</h4>
        <ul>${p.reqs.map(r => `<li>${esc(r)}</li>`).join("")}</ul>
        <h4>Cronograma</h4>
        <ul class="timeline">${steps}</ul>
        <!-- Hiperlink para a página do processo, onde ficam todos os eventos e arquivos -->
        <a class="proc-link" href="processo.html#${esc(p.id)}">
          <span class="proc-link__text"><strong>Ver andamento e todos os arquivos</strong>
          <span>${p.events.length} ${p.events.length === 1 ? "evento" : "eventos"} · ${p.files.length} ${p.files.length === 1 ? "arquivo" : "arquivos"}</span></span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
        </a>
        <h4>Dúvidas sobre este processo</h4>
        <p>${esc(p.contact)}</p>
      </div>
      <div class="proc-panel__foot">
        ${enrollButton(p)}
      </div>`;
  };

  const openSheet = () => { if (opts.sheet || mqSheet.matches) { panel.classList.add("is-open"); document.body.classList.add("has-sheet"); panel.focus(); } };
  const closeSheet = () => { panel.classList.remove("is-open"); document.body.classList.remove("has-sheet"); };

  listEl.addEventListener("click", e => {
    if (e.target.closest("[data-clear]")) { clearAll(); return; }
    const c = e.target.closest(".proc-card");
    if (!c) return;
    state.sel = c.dataset.id;
    listEl.querySelectorAll(".proc-card").forEach(x => x.setAttribute("aria-current", x === c));
    renderPanel();
    panel.querySelector(".proc-panel__body").scrollTop = 0;
    // reinicia a entrada a cada escolha, para a troca de processo ficar visível
    panel.classList.remove("is-revealed"); void panel.offsetWidth; panel.classList.add("is-revealed");
    openSheet();
  });
  panel.addEventListener("click", e => { if (e.target.closest("[data-close-panel]")) closeSheet(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && panel.classList.contains("is-open")) closeSheet(); });

  // Busca, filtros e ordenação
  const chips = $("chips");
  const searchInput = $("search-input");
  const sortSel = $("sort");
  const refresh = () => { state.page = 1; renderList(); renderPanel(); };
  const clearAll = () => {
    state.q = ""; state.type = ""; searchInput.value = "";
    chips.querySelectorAll(".chip").forEach(x => x.setAttribute("aria-pressed", x.dataset.type === ""));
    refresh();
  };
  chips.addEventListener("click", e => {
    const b = e.target.closest(".chip");
    if (!b) return;
    state.type = b.dataset.type;
    chips.querySelectorAll(".chip").forEach(x => x.setAttribute("aria-pressed", x === b));
    refresh();
  });
  searchInput.addEventListener("input", () => { state.q = searchInput.value; refresh(); });
  $("search-form").addEventListener("submit", e => e.preventDefault());
  sortSel.addEventListener("change", () => { state.sort = sortSel.value; refresh(); });

  refresh();

  panel.addEventListener("click", e => {
    const b = e.target.closest("[data-enroll]");
    if (b && opts.onEnroll) opts.onEnroll(procs.find(x => x.id === b.dataset.enroll), b);
  });
  refresh();
  return {procs, closeSheet, refresh};
  }
};
