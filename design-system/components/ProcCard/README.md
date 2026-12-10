Card de processo na lista de inscrições abertas: órgão, título, local, vagas, prazo, taxa e situação.

- O card inteiro é um `button`; `aria-current=true` marca o selecionado (borda e anel `primary`).
- Ao clicar, atualiza o ProcPanel (desktop) ou abre o painel em tela cheia (abaixo de `bp-panel`).
- Avatar do órgão com sigla quando não houver logo; logo real entra no mesmo espaço (48px, `radius-md`).
- Ordem padrão: prazo mais curto primeiro.
- Também serve como link (`<a class="proc-card" href="processo.html#id">`) dentro de `<ul class="proc-list">`, como na lista de Acompanhe os processos: lá o lado direito mostra a situação e o ano no lugar da taxa (`.proc-card__fact`).
- Abaixo de 600px o card empilha: órgão, título, dados e, na última linha, situação e taxa/ano.
