Paginação (`.pagination`, montada por `paginacao.js`: `CopecPager.render(container, {page, total, size, onChange})`).

- **Quando:** listas do Portal do Candidato (Minhas inscrições e Fazer nova inscrição), de 5 em 5. Com 5 itens ou menos, não aparece.
- **Partes:** à esquerda "Mostrando 1–5 de 12" (`.pagination__info`); à direita Anterior, números e Próxima (`.pagination__btn`, alvos de 40px). A página atual tem borda, fundo `card` e texto `primary` (`aria-current="page"`). Anterior e Próxima ficam desabilitados nas pontas.
- **Muitas páginas:** acima de 7, mostra a primeira, a última e as vizinhas da atual, com reticências.
- **Celular:** tudo centralizado; Anterior e Próxima viram só as setas.
- Trocar de página rola até o topo da lista. Buscar, filtrar ou ordenar volta para a página 1.
