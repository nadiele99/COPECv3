Lista de acompanhamento com data à frente, título, detalhe e situação.

- Usada na tela **Acompanhe os processos** (`processos.html`), em 3 abas (`.tabs--fit`): **Concursos / Processos seletivos em andamento**, **fechados** e **antigos**. Cada aba lista os processos daquele status: ano das inscrições, título, órgão e período das inscrições, e o badge do status. A aba fica no endereço (`#andamento`, `#fechados`, `#antigos`).
- Acima da lista: busca por órgão, nome ou ano (sem diferenciar acento) e o contador `.list-count`.
- Cada item abre a página do processo. Lista vazia mostra `.empty-note`.
- A home **não** lista esses processos. No lugar onde ficava a lista, fica só o atalho: seção compacta "Acompanhe os processos" (`.section--compact`, fundo `muted`) com uma linha de texto e o botão "Ver os processos" (`btn--default btn--lg` com seta), que leva a esta tela.
- Datas em números tabulares, sem quebra de linha. No celular a linha empilha.
