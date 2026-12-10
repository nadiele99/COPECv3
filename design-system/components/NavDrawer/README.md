Menu lateral do celular: abaixo de 1160px o `.main-nav` some e o botão de três tracinhos (`.menu-toggle`) abre um painel que entra pela direita com os mesmos links.

- **Botão**: `btn btn--outline menu-toggle`, quadrado na altura de controle (44px), só o ícone; nome acessível "Abrir menu" (`aria-label`), `aria-haspopup="dialog"`, `aria-controls` e `aria-expanded` (postos pelo script).
- **Painel** (`.nav-drawer`): `<dialog>` nativo aberto com `showModal()`, então o foco fica preso dentro, Esc fecha e o resto da página fica inerte. Superfície card, `radius-lg` só do lado esquerdo, `shadow-lg`, largura `min(340px, 86vw)`, fundo escurecido no `::backdrop`. Entra deslizando (sem animação com `prefers-reduced-motion`).
- **Conteúdo**: título "Menu", botão Fechar (X, 44px) e os links copiados do `.main-nav` (uma lista só para manter), em `control-height-lg` (52px) e 17px. A página atual fica em `primary-soft` / `primary`.
- **Fecha**: no X, com Esc, tocando no fundo escuro ou escolhendo um link; o foco volta ao botão. Se a tela crescer acima de 1160px, fecha sozinho.
- Script em `fonte/menu.js` (copiado para `prototipo/` pelo `build.py`).
