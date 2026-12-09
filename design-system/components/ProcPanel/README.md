Painel de detalhes do processo, com rolagem própria e o botão **Inscreva-se** fixo no rodapé.

- Blocos fixos, nesta ordem: fatos (inscrições, taxa, vagas, escolaridade), Sobre, Cargos, Requisitos, Cronograma, Documentos, Contato.
- Cronograma marca etapas passadas (`is-past`) e a atual (`is-now`).
- Desktop: `position:sticky` ao lado da lista. Abaixo de 1000px: tela cheia com 'Voltar à lista' e fecha com Esc.
- Inscreva-se sem login abre o Dialog de acesso.
- Começa vazio (`.is-empty`): borda tracejada, sem sombra, com "Escolha um processo na lista". Nenhum processo vem pré-selecionado.
- Ao escolher um card, o conteúdo entra com `.is-revealed` (fade + 12px da direita, 280ms; desligado com `prefers-reduced-motion`). No celular o painel vazio some e o detalhe abre como folha de baixo para cima.


## O que fica no painel e o que vai para a página do processo

- O painel serve para **decidir**: período, taxa, vagas, escolaridade, sobre, cargos, requisitos, cronograma resumido e o contato. Sem abas e sem lista de documentos.
- Depois do cronograma vem o hiperlink `.proc-link` "Ver andamento e todos os arquivos", que abre `processo.html#<id>` (componente ProcessPage). Eventos e a lista completa de arquivos **não** ficam no painel.
- Perguntas frequentes não entram no painel.

- O prazo ("Termina em N dias") aparece **só no card da lista**. Painel e rodapé não repetem o badge nem o "Faltam N dias".


A lista, os filtros e o painel ficam em `abertos.js` (`CopecAbertos.mount(raiz, opções)`), usado pela home e pelo Portal do Candidato. No Portal o painel abre sempre como gaveta lateral (`sheet: true`, classe `.browse--sheet`).
