/* Recursos de acessibilidade, iguais em todas as páginas (eMAG 3.1):
   - atalhos de salto (accesskey 1 a 4): leva o foco ao destino, não só rola a tela;
   - aba lateral (.a11y-dock): abre ao passar o mouse, ao clicar/tocar e pelo teclado;
   - tamanho do texto (A− A A+): zoom na raiz, guardado entre páginas;
   - alto contraste: data-contrast="high" no <html>, guardado entre páginas
     (os tokens do modo ficam em tokens.css);
   O VLibras (tradutor de Libras do governo federal) fica no fim de cada página, com o
   trecho oficial do vlibras.gov.br, porque o widget precisa iniciar antes do evento load.
   As escolhas guardadas são aplicadas já no <head> por um trecho curto em cada página
   para a página não piscar; este arquivo cuida dos botões. */
(function () {
  const root = document.documentElement;
  const KEY_FONT = "copec-a11y-fonte", KEY_CONTRAST = "copec-a11y-contraste";
  const read = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const save = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} };

  /* Tamanho do texto: -1 a +3 passos de 8%. O leitor de voz usa o mesmo zoom para posicionar o botão flutuante. */
  let scale = Number(read(KEY_FONT)) || 0;
  const applyScale = () => { root.style.zoom = scale ? 1 + scale * 0.08 : ""; };
  applyScale();
  document.querySelectorAll("[data-font]").forEach(b => b.addEventListener("click", () => {
    const v = Number(b.dataset.font);
    scale = v === 0 ? 0 : Math.max(-1, Math.min(3, scale + v));
    applyScale();
    save(KEY_FONT, scale ? String(scale) : null);
  }));

  /* Alto contraste */
  const contrastBtns = document.querySelectorAll("[data-contrast-toggle]");
  const applyContrast = on => {
    if (on) root.dataset.contrast = "high"; else delete root.dataset.contrast;
    contrastBtns.forEach(b => b.setAttribute("aria-pressed", on));
  };
  applyContrast(read(KEY_CONTRAST) === "1");
  contrastBtns.forEach(b => b.addEventListener("click", () => {
    const on = root.dataset.contrast !== "high";
    applyContrast(on);
    save(KEY_CONTRAST, on ? "1" : null);
  }));

  /* Atalhos de salto: o destino recebe o foco (tabindex -1 se não for focável),
     para quem usa teclado ou leitor de tela continuar dali. */
  const focusTarget = id => {
    const el = document.getElementById(id);
    if (!el) return false;
    if (!el.matches("a[href], button, input, select, textarea, [tabindex]")) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: "start" });
    return true;
  };
  const go = a => {
    if (!focusTarget(a.getAttribute("href").slice(1))) return false;
    history.replaceState(null, "", a.getAttribute("href"));
    return true;
  };
  document.querySelectorAll(".skip-links a[href^='#']").forEach(a => a.addEventListener("click", e => { if (go(a)) e.preventDefault(); }));

  /* Teclas dos atalhos. O accesskey sozinho muda de navegador para navegador (Alt no Chrome e Edge do
     Windows, Alt+Shift no Firefox, Control+Option no Mac) e, no Mac, Option+número digita um
     símbolo em vez de ativar o link. Aqui qualquer combinação com Alt/Option (com ou sem Shift ou
     Control) mais o número da fileira de cima ou do teclado numérico leva ao destino.
     e.code ("Digit1", "Numpad1") ignora o símbolo que o Mac geraria. */
  document.addEventListener("keydown", e => {
    if (!e.altKey || e.metaKey) return;
    // Ctrl+Alt é o AltGr do teclado ABNT (¹ ² ³ £): dentro de campo de texto, deixa digitar
    if (e.ctrlKey && e.target.closest && e.target.closest("input, textarea, select, [contenteditable]")) return;
    const m = /^(?:Digit|Numpad)([1-4])$/.exec(e.code || "");
    if (!m) return;
    const a = document.querySelector(`.skip-links a[accesskey="${m[1]}"]`);
    if (a && go(a)) e.preventDefault();
  });
  /* Aba lateral. Passar o mouse abre (só onde há mouse); clicar ou tocar abre e fixa;
     Esc, o X ou clicar fora fecham. Enquanto o foco está dentro do painel, ele não fecha sozinho. */
  const dock = document.querySelector("[data-a11y-dock]");
  if (dock) {
    const toggle = dock.querySelector(".a11y-dock__toggle"), panel = dock.querySelector(".a11y-dock__panel");
    let pinned = false, timer;
    const setOpen = (open, pin = pinned) => {
      clearTimeout(timer);
      pinned = open && pin;
      panel.hidden = !open;
      dock.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open);
    };
    const isOpen = () => !panel.hidden;
    toggle.addEventListener("click", () => {
      if (isOpen() && pinned) setOpen(false);
      else { setOpen(true, true); panel.querySelector(".a11y-dock__group button:not([hidden])").focus({ preventScroll: true }); }
    });
    dock.querySelector("[data-dock-close]").addEventListener("click", () => { setOpen(false); toggle.focus(); });
    const hover = matchMedia("(hover: hover) and (pointer: fine)");
    dock.addEventListener("mouseenter", () => { if (!hover.matches || isOpen()) return clearTimeout(timer); timer = setTimeout(() => setOpen(true, false), 120); });
    dock.addEventListener("mouseleave", () => {
      if (!hover.matches || pinned) return;
      clearTimeout(timer);
      timer = setTimeout(() => { if (!dock.contains(document.activeElement)) setOpen(false); }, 350);
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && isOpen()) { setOpen(false); toggle.focus(); } });
    document.addEventListener("pointerdown", e => { if (isOpen() && !dock.contains(e.target)) setOpen(false); });
    dock.addEventListener("focusout", e => { if (isOpen() && !pinned && !dock.contains(e.relatedTarget)) setOpen(false); });

  }

  /* Erros de formulário: cada página só marca .is-invalid no campo (.field, .choice, .check).
     Aqui a mensagem de erro entra no aria-describedby do campo enquanto ele está inválido,
     para o leitor de tela ler o erro junto com o rótulo (a dica, quando há, já vem no HTML). */
  const syncError = box => {
    const err = box.querySelector(":scope > .field__error[id], :scope > .check__error[id]");
    if (!err) return;
    const ctrl = box.matches("fieldset") ? box : box.querySelector("input:not([type=hidden]), select, textarea");
    if (!ctrl) return;
    const bad = box.classList.contains("is-invalid");
    const ids = (ctrl.getAttribute("aria-describedby") || "").split(/\s+/).filter(id => id && id !== err.id);
    if (bad) ids.push(err.id);
    ids.length ? ctrl.setAttribute("aria-describedby", ids.join(" ")) : ctrl.removeAttribute("aria-describedby");
    if (!box.matches("fieldset")) ctrl.setAttribute("aria-invalid", bad);
  };
  new MutationObserver(list => list.forEach(m => {
    if (m.target.matches && m.target.matches(".field, .choice, .check")) syncError(m.target);
  })).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["class"] });
})();
