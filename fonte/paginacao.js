/* Paginação compartilhada (.pagination): "Mostrando 1–5 de 12", Anterior, números e Próxima.
   CopecPager.render(container, {page, total, size, onChange(page)}). Com uma página só, não mostra nada. */
window.CopecPager = {
  render(el, {page, total, size, onChange}) {
    const pages = Math.ceil(total / size);
    if (pages <= 1) { el.innerHTML = ""; el.hidden = true; return; }
    el.hidden = false;
    const from = (page - 1) * size + 1, to = Math.min(total, page * size);
    // Números: todos até 7 páginas; acima disso, primeira, vizinhas da atual e última, com reticências
    const nums = [];
    for (let i = 1; i <= pages; i++) if (pages <= 7 || i === 1 || i === pages || Math.abs(i - page) <= 1) nums.push(i); else if (nums[nums.length - 1] !== "…") nums.push("…");
    const chev = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="${d}"/></svg>`;
    el.innerHTML = `
      <p class="pagination__info">Mostrando ${from === to ? from : `${from}–${to}`} de ${total}</p>
      <div class="pagination__pages">
        <button type="button" class="pagination__btn" data-page="${page - 1}" ${page === 1 ? "disabled" : ""} aria-label="Página anterior">${chev("m15 6-6 6 6 6")}<span>Anterior</span></button>
        ${nums.map(n => n === "…" ? `<span class="pagination__gap" aria-hidden="true">…</span>`
          : `<button type="button" class="pagination__btn pagination__num" data-page="${n}" ${n === page ? 'aria-current="page"' : ""} aria-label="Página ${n}">${n}</button>`).join("")}
        <button type="button" class="pagination__btn" data-page="${page + 1}" ${page === pages ? "disabled" : ""} aria-label="Próxima página"><span>Próxima</span>${chev("m9 6 6 6-6 6")}</button>
      </div>`;
    el.onclick = e => { const b = e.target.closest("[data-page]"); if (b && !b.disabled) onChange(+b.dataset.page); };
  }
};
