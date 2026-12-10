/* Menu lateral do celular (componente NavDrawer). Abaixo de 1160px o menu do topo some e o
   botão de três tracinhos (.menu-toggle) abre um <dialog> que entra pela direita com os mesmos
   links do .main-nav. Os links são copiados do menu do topo, para existir uma lista só.
   O <dialog> nativo prende o foco dentro do painel, fecha com Esc e devolve o foco ao botão. */
(function () {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (!toggle || !nav) return;

  const drawer = document.createElement("dialog");
  drawer.className = "nav-drawer";
  drawer.id = "nav-drawer";
  drawer.setAttribute("aria-labelledby", "nav-drawer-title");
  drawer.innerHTML = `
    <div class="nav-drawer__head">
      <h2 class="nav-drawer__title" id="nav-drawer-title">Menu</h2>
      <button type="button" class="nav-drawer__close" aria-label="Fechar menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
    </div>
    <nav class="nav-drawer__list" aria-label="Principal"></nav>`;
  const list = drawer.querySelector(".nav-drawer__list");
  nav.querySelectorAll("a").forEach(a => list.appendChild(a.cloneNode(true)));
  document.body.appendChild(drawer);

  toggle.setAttribute("aria-controls", "nav-drawer");
  toggle.setAttribute("aria-expanded", "false");
  const open = () => { drawer.showModal(); toggle.setAttribute("aria-expanded", "true"); };
  const close = () => drawer.close();
  drawer.addEventListener("close", () => { toggle.setAttribute("aria-expanded", "false"); toggle.focus(); });
  toggle.addEventListener("click", open);
  drawer.querySelector(".nav-drawer__close").addEventListener("click", close);
  // Clique no fundo escuro (fora do painel) fecha
  drawer.addEventListener("click", e => { if (e.target === drawer) close(); });
  // Link escolhido: fecha antes de navegar (links da mesma página, como #inscricoes, só rolam)
  list.addEventListener("click", e => { if (e.target.closest("a")) drawer.close(); });
  // Se a tela crescer com o menu aberto, ele fecha (o menu do topo volta a aparecer)
  matchMedia("(min-width: 1161px)").addEventListener("change", e => { if (e.matches && drawer.open) close(); });
})();
