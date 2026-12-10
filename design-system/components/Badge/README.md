Selo de situação com ponto + texto. Nunca usar só a cor para dizer o estado.

| Classe | Quando |
|---|---|
| `badge--open` | Inscrições abertas, isenção, confirmada |
| `badge--closing` | Prazo de até 7 dias ('Termina em N dias', 'Último dia') |
| `badge--progress` | Em andamento, recurso aberto |
| `badge--closed` | Processo fechado (vermelho, `destructive`) |
| `badge--archived` | Processo antigo, arquivado (cinza) |
| `badge--done` | Período encerrado, homologado |
| `badge--soon` | Em breve |


**Compacto** (`.badge--sm`): 12px, peso 500, ponto de 5px. É o padrão dentro do Portal do Candidato, onde aparecem vários status juntos.

**Pagamento não é badge:** use `.pay-status` (texto com ícone, sem fundo) para Aguardando pagamento, Pagamento confirmado e Sem taxa. Badge fica só para o status do processo (Aberto, Em andamento, Fechado, Antigo).
