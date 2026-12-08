Botão de ação nas variantes do shadcn/ui: `btn--default`, `btn--secondary`, `btn--outline`, `btn--ghost`, `btn--link`.

- Altura mínima `control-height` (44px); `btn--lg` usa `control-height-lg` (52px) e é só para a ação principal da tela.
- **Uma ação default por bloco.** As outras são outline, ghost ou link.
- Texto é sempre um verbo claro: Inscreva-se, Criar minha conta, Entrar, Ver edital.
- Estados: hover escurece 12% (`color-mix` com preto), foco usa anel `ring` de 2px, desabilitado com opacidade .5 e `cursor:not-allowed`.
- `btn--block` ocupa a largura do container (cards e painel).
- `alt`: verde (`--alt`, #0f7d5c, texto branco 5,1:1; no escuro #4cc38a com texto escuro). Só para o Entrar do card do Portal, para separar visualmente de Criar minha conta (`default`). Não usar como cor de estado.

- `btn--inverse`: branco com texto azul-marinho, só sobre o fundo escuro do hero.
