// Leitor de voz (componente Reader): lê em voz alta o conteúdo da página, um trecho
// selecionado ou o que a pessoa clicar, inclusive imagens pela descrição (alt).
// Usa só a Web Speech API do navegador (speechSynthesis), em pt-BR: sem serviço externo,
// sem conta e sem custo. Navegador sem suporte: os botões continuam escondidos.
//
// Marcação esperada na aba lateral de acessibilidade (igual em todas as páginas):
//   <div class="a11y-dock__group" data-reader-tools hidden>
//     <button data-reader="page">Ouvir a página</button>
//     <button data-reader="pick">Ouvir ao clicar</button>
//   </div>
// O painel de controle (.reader) e o botão "Ouvir trecho" (.reader-chip) são criados aqui.
// Para tirar um bloco da leitura: data-reader="ignorar".
(() => {
  const synth = window.speechSynthesis;
  if (!synth || typeof SpeechSynthesisUtterance === "undefined") return;

  const tools = document.querySelector("[data-reader-tools]");
  const btnPage = document.querySelector('[data-reader="page"]');
  const btnPick = document.querySelector('[data-reader="pick"]');
  if (tools) tools.hidden = false;

  // ---------- Voz ----------
  // Prefere vozes pt-BR mais naturais (Google, Microsoft "Online/Natural", Luciana da Apple);
  // sem nenhuma pt-BR instalada, o navegador escolhe pela língua da fala.
  let voice = null;
  const pickVoice = () => {
    const all = synth.getVoices();
    const score = v => {
      const lang = (v.lang || "").replace("_", "-").toLowerCase();
      if (!lang.startsWith("pt")) return -1;
      let s = lang === "pt-br" ? 10 : 2;
      if (/natural|online|google|luciana|francisca|thalita/i.test(v.name)) s += 5;
      if (v.localService === false) s += 1;
      return s;
    };
    voice = all.map(v => [score(v), v]).filter(([s]) => s >= 0).sort((a, b) => b[0] - a[0]).map(([, v]) => v)[0] || null;
  };
  pickVoice();
  if ("onvoiceschanged" in synth) synth.addEventListener("voiceschanged", pickVoice);

  // Velocidade: guardada no navegador para valer em todas as páginas
  const RATE_KEY = "copec-leitor-velocidade";
  const RATES = [["0.75", "Devagar"], ["0.95", "Normal"], ["1.2", "Rápido"]];
  let rate = localStorage.getItem(RATE_KEY) || "0.95";
  if (!RATES.some(([v]) => v === rate)) rate = "0.95";

  // ---------- Extração do texto ----------
  const SKIP = 'script,style,noscript,template,svg,iframe,input,select,textarea,option,[hidden],[aria-hidden="true"],[data-reader="ignorar"],.reader,.reader-chip';
  // Cada trecho falado é um destes blocos (o mais próximo do texto); fora deles, o ancestral não inline
  const TEXT_BLOCK = "h1,h2,h3,h4,h5,h6,p,li,dt,dd,th,td,caption,figcaption,legend,blockquote";
  const UNIT = TEXT_BLOCK + ",label,summary,button,a";

  const clean = s => s.replace(/[›»·•|]/g, ", ").replace(/\s+/g, " ").replace(/\s+([,.;:!?])/g, "$1").replace(/^[,\s]+|[,\s]+$/g, "").trim();
  const imageText = img => {
    const alt = (img.getAttribute("alt") || img.getAttribute("aria-label") || "").trim();
    return alt ? `Imagem: ${alt}` : "";
  };
  const hiddenByStyle = el => {
    const cs = getComputedStyle(el);
    return cs.display === "none" || cs.visibility === "hidden";
  };
  const unitOf = (node, root) => {
    let el = node.nodeType === 1 ? node : node.parentElement;
    let unit = el.closest(UNIT);
    // Link comum no meio de um parágrafo faz parte da frase; botões (.btn, inline-flex) ficam separados
    if (unit && unit.matches("a,button,label") && getComputedStyle(unit).display === "inline") {
      const outer = unit.parentElement && unit.parentElement.closest(TEXT_BLOCK);
      if (outer && root.contains(outer)) unit = outer;
    }
    if (unit && root.contains(unit)) return unit;
    while (el && el !== root && getComputedStyle(el).display.startsWith("inline")) el = el.parentElement;
    return el || root;
  };

  // Lista de { el, text } na ordem da página
  const collect = root => {
    const out = [];
    const push = (el, text) => {
      text = clean(text);
      if (!text) return;
      const last = out[out.length - 1];
      if (last && last.el === el && !last.closed) last.text = clean(last.text + " " + text);
      else out.push({ el, text });
    };
    const visit = n => {
      if (n.nodeType === 3) { if (n.nodeValue.trim()) push(unitOf(n, root), n.nodeValue); return; }
      if (n.nodeType !== 1 || n.matches(SKIP) || hiddenByStyle(n)) return;
      // Imagem: lê a descrição; alt="" é decorativa e fica de fora
      if (n.tagName === "IMG" || n.getAttribute("role") === "img") {
        const t = imageText(n);
        if (t) out.push({ el: n, text: t, closed: true });
        return;
      }
      // Link ou botão com aria-label: o rótulo substitui o conteúdo (mesma regra dos leitores de tela)
      if (n.matches("a[aria-label],button[aria-label]")) {
        const t = clean(n.getAttribute("aria-label"));
        if (t) out.push({ el: n, text: t, closed: true });
        return;
      }
      n.childNodes.forEach(visit);
    };
    root.childNodes.forEach(visit);
    // Chrome corta falas longas (~15 s): quebra em frases de até ~220 caracteres
    return out.flatMap(({ el, text }) => splitLong(text).map(t => ({ el, text: t })));
  };
  const splitLong = text => {
    if (text.length <= 220) return [text];
    const parts = text.match(/[^.!?;:]+[.!?;:]*\s*/g) || [text];
    const out = [];
    let cur = "";
    for (const p of parts) {
      if ((cur + p).length > 220 && cur) { out.push(cur.trim()); cur = ""; }
      cur += p;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  };

  // ---------- Painel de controle ----------
  const icon = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICONS = {
    prev: icon('<polygon points="19 20 9 12 19 4 19 20"/><line x1="5" x2="5" y1="19" y2="5"/>'),
    next: icon('<polygon points="5 4 15 12 5 20 5 4"/><line x1="19" x2="19" y1="5" y2="19"/>'),
    pause: icon('<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>'),
    play: icon('<polygon points="6 3 20 12 6 21 6 3"/>'),
    stop: icon('<rect x="5" y="5" width="14" height="14" rx="2"/>'),
    sound: icon('<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>')
  };

  const panel = document.createElement("div");
  panel.className = "reader";
  panel.setAttribute("role", "region");
  panel.setAttribute("aria-label", "Leitor de voz");
  panel.hidden = true;
  panel.innerHTML = `
    <p class="reader__status"><span class="reader__wave" aria-hidden="true"><i></i><i></i><i></i></span><span data-reader-status>Lendo a página</span></p>
    <div class="reader__controls">
      <button type="button" class="btn btn--outline btn--sm" data-reader-act="prev" title="Voltar um trecho">${ICONS.prev}<span>Voltar</span></button>
      <button type="button" class="btn btn--default btn--sm" data-reader-act="toggle">${ICONS.pause}<span>Pausar</span></button>
      <button type="button" class="btn btn--outline btn--sm" data-reader-act="next" title="Pular para o próximo trecho">${ICONS.next}<span>Pular</span></button>
      <label class="reader__speed"><span>Velocidade</span>
        <select data-reader-rate>${RATES.map(([v, t]) => `<option value="${v}"${v === rate ? " selected" : ""}>${t}</option>`).join("")}</select>
      </label>
      <button type="button" class="btn btn--ghost btn--sm" data-reader-act="stop">${ICONS.stop}<span>Parar</span></button>
    </div>`;
  document.body.appendChild(panel);
  const statusEl = panel.querySelector("[data-reader-status]");
  const toggleBtn = panel.querySelector('[data-reader-act="toggle"]');
  const stepBtns = panel.querySelectorAll('[data-reader-act="prev"],[data-reader-act="next"]');

  const chip = document.createElement("button");
  chip.type = "button";
  chip.className = "btn btn--default btn--sm reader-chip";
  chip.innerHTML = `${ICONS.sound}<span>Ouvir trecho</span>`;
  chip.hidden = true;
  document.body.appendChild(chip);

  // ---------- Estado e fala ----------
  // Pausar = cancelar e lembrar o trecho: speechSynthesis.pause() falha no Android e em alguns Chromes
  const st = { items: [], i: 0, playing: false, paused: false, kind: "page", token: 0, pick: false };
  let lit = null;

  const highlight = el => {
    if (lit) lit.classList.remove("is-reading");
    lit = el || null;
    if (!lit) return;
    lit.classList.add("is-reading");
    const r = lit.getBoundingClientRect();
    const below = panel.hidden ? 24 : panel.offsetHeight + 32; // não deixa o trecho atrás do painel
    if (r.top < 90 || r.bottom > innerHeight - below) {
      lit.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
  };

  const speakCurrent = () => {
    const token = ++st.token;
    synth.cancel();
    const item = st.items[st.i];
    if (!item) return finish();
    highlight(item.el);
    // pequeno atraso depois do cancel: Safari e alguns Chromes descartam a fala imediata
    setTimeout(() => {
      if (token !== st.token) return;
      const u = new SpeechSynthesisUtterance(item.text);
      u.lang = "pt-BR";
      if (voice) u.voice = voice;
      u.rate = Number(rate);
      u.onend = () => { if (token === st.token) { st.i++; st.i < st.items.length ? speakCurrent() : finish(); } };
      u.onerror = e => { if (token === st.token && e.error !== "interrupted" && e.error !== "canceled") { st.i++; speakCurrent(); } };
      synth.resume();
      synth.speak(u);
    }, 80);
  };

  const render = () => {
    const showPanel = st.playing || st.pick;
    panel.hidden = !showPanel;
    panel.classList.toggle("is-paused", st.paused || !st.playing);
    if (st.playing) statusEl.textContent = st.paused ? "Leitura pausada" : (st.kind === "page" ? "Lendo a página" : "Lendo");
    else statusEl.textContent = "Clique em um texto ou imagem para ouvir";
    toggleBtn.hidden = !st.playing;
    toggleBtn.innerHTML = st.paused ? `${ICONS.play}<span>Continuar</span>` : `${ICONS.pause}<span>Pausar</span>`;
    stepBtns.forEach(b => { b.hidden = !st.playing || st.items.length < 2; });
    if (btnPage) {
      const on = st.playing && st.kind === "page";
      btnPage.setAttribute("aria-pressed", String(on));
      btnPage.querySelector("span").textContent = on ? "Parar de ouvir" : "Ouvir a página";
    }
    if (btnPick) btnPick.setAttribute("aria-pressed", String(st.pick));
    document.body.classList.toggle("is-reader-pick", st.pick);
  };

  const start = (items, kind) => {
    if (!items.length) return;
    st.items = items; st.i = 0; st.kind = kind; st.playing = true; st.paused = false;
    render();
    speakCurrent();
  };
  const finish = () => {
    st.token++;
    synth.cancel();
    st.playing = false; st.paused = false; st.items = [];
    highlight(null);
    render();
  };
  const stopAll = () => { st.pick = false; finish(); };

  const readPage = () => {
    const sel = selectedText();
    if (sel) return start(splitLong(sel).map(text => ({ el: null, text })), "selection");
    const root = document.querySelector("main") || document.body;
    start(collect(root), "page");
  };

  // ---------- Botões ----------
  btnPage && btnPage.addEventListener("click", () => (st.playing && st.kind === "page" ? finish() : readPage()));
  btnPick && btnPick.addEventListener("click", () => {
    st.pick = !st.pick;
    if (!st.pick) finish(); else render();
  });

  panel.addEventListener("click", e => {
    const act = e.target.closest("[data-reader-act]")?.dataset.readerAct;
    if (!act) return;
    if (act === "stop") stopAll();
    else if (act === "toggle") {
      if (st.paused) { st.paused = false; render(); speakCurrent(); }
      else { st.paused = true; st.token++; synth.cancel(); render(); }
    } else if (act === "prev" || act === "next") {
      // Volta para o começo do bloco anterior (um bloco pode ter várias frases)
      const cur = st.items[st.i]?.el;
      let j = st.i;
      if (act === "next") { while (j < st.items.length && st.items[j].el === cur) j++; }
      else {
        while (j > 0 && st.items[j - 1].el === cur) j--;
        if (j > 0) { j--; const prevEl = st.items[j].el; while (j > 0 && st.items[j - 1].el === prevEl) j--; }
      }
      if (j >= st.items.length) return finish();
      st.i = j; st.paused = false; render(); speakCurrent();
    }
  });
  panel.querySelector("[data-reader-rate]").addEventListener("change", e => {
    rate = e.target.value;
    localStorage.setItem(RATE_KEY, rate);
    if (st.playing && !st.paused) speakCurrent();
  });

  // ---------- Ouvir ao clicar ----------
  // Com o modo ligado, o clique lê o bloco em vez de seguir o link. Campos de formulário
  // continuam funcionando: lê o rótulo e deixa o foco seguir.
  const inUi = el => el.closest(".reader,.reader-chip,.a11y-dock,.skip-links");
  const targetOf = el => {
    const img = el.closest('img,[role="img"]');
    if (img) return img;
    return unitOf(el, document.body);
  };
  const textOfTarget = el => {
    if (el.matches('img,[role="img"]')) return imageText(el) || "Imagem sem descrição";
    return collect(el).map(x => x.text).join(" ");
  };
  let hoverEl = null;
  document.addEventListener("mouseover", e => {
    if (!st.pick || inUi(e.target)) return;
    const t = targetOf(e.target);
    if (hoverEl === t) return;
    hoverEl && hoverEl.classList.remove("is-reader-target");
    hoverEl = t; hoverEl.classList.add("is-reader-target");
  });
  document.addEventListener("click", e => {
    if (!st.pick || inUi(e.target)) return;
    const field = e.target.closest("input,select,textarea");
    if (field) {
      const label = field.labels?.[0]?.textContent || field.getAttribute("aria-label") || field.placeholder || "";
      if (label.trim()) start([{ el: field.closest(".field") || field, text: clean(label) }], "single");
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    const t = targetOf(e.target);
    const text = textOfTarget(t);
    if (text) start(splitLong(text).map(x => ({ el: t, text: x })), "single");
  }, true);

  // ---------- Ouvir trecho selecionado ----------
  const selectedText = () => {
    const s = getSelection();
    if (!s || s.isCollapsed) return "";
    const node = s.anchorNode && (s.anchorNode.nodeType === 1 ? s.anchorNode : s.anchorNode.parentElement);
    if (node && node.closest("input,textarea,.reader")) return "";
    return clean(s.toString());
  };
  // Posição fixa: divide pelo zoom do <html> (botões A−/A+ usam zoom)
  const zoom = () => parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
  let selTimer;
  document.addEventListener("selectionchange", () => {
    clearTimeout(selTimer);
    selTimer = setTimeout(() => {
      const text = selectedText();
      if (text.length < 2) { chip.hidden = true; return; }
      const rect = getSelection().getRangeAt(0).getBoundingClientRect();
      if (!rect.width && !rect.height) { chip.hidden = true; return; }
      const z = zoom();
      chip.hidden = false;
      const w = chip.offsetWidth * z, h = chip.offsetHeight * z;
      let top = rect.bottom + 8;
      if (top + h > innerHeight - 8) top = rect.top - h - 8;
      const left = Math.min(Math.max(8, rect.left + rect.width / 2 - w / 2), innerWidth - w - 8);
      chip.style.top = `${top / z}px`;
      chip.style.left = `${left / z}px`;
    }, 250);
  });
  // mousedown sem padrão: o clique no botão não desfaz a seleção
  chip.addEventListener("mousedown", e => e.preventDefault());
  chip.addEventListener("click", () => {
    const text = selectedText();
    chip.hidden = true;
    if (text) start(splitLong(text).map(t => ({ el: null, text: t })), "selection");
  });
  addEventListener("scroll", () => { chip.hidden = true; }, { passive: true });

  // ---------- Saída ----------
  document.addEventListener("keydown", e => { if (e.key === "Escape" && (st.playing || st.pick)) stopAll(); });
  // Chrome continua falando depois de trocar de página se não cancelar
  addEventListener("pagehide", () => synth.cancel());
  synth.cancel();
  render();
})();
