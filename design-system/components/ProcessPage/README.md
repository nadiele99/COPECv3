Página do processo: substitui o "Saiba mais" atual e serve para **qualquer status** da Copec.

- Endereço: `processo.html#<id>`. Abre pelo hiperlink do painel da home, pelos itens de "Acompanhe os processos" e por link direto (Portal, e-mail, redes).
- Topo (`.page-head`): breadcrumb, logo do órgão, tipo, título, órgão e cidade, e a linha de status `.phases`.
- **Status (`phase` nos dados), mesmos nomes do site atual da Copec:** **Aberto** (inscrições abertas) → **Em andamento** (resultados e recursos) → **Fechado** (resultado final homologado) → **Antigo** (arquivado, só consulta). Não existe "Em breve". O status atual fica em `primary` com uma linha de contexto; os anteriores em azul claro.
- Coluna principal: **Eventos** (`.events`, filtro Todos / Disponíveis / Encerrados) e **Arquivos para download** (`.files`, mostra 6 e botão "Ver todos").
- Coluna lateral (sticky no desktop, vai para cima no celular), de cima para baixo: busca na página; card **Inscrição** (`.facts` com período, taxa, vagas e escolaridade, mais Inscreva-se), **só quando o status é Aberto**: nas outras fases não há mais inscrição, então o card some; **Cronograma** (`.timeline`) e o contato do processo.
- Estados vazios (`.empty-note`) para processos ainda sem eventos ou arquivos.
- Eventos: botão "Acessar" quando disponível; badge "Período encerrado" e fundo `muted` quando fechado. Tudo do mais recente para o mais antigo, no formato de data `dd/mm/aaaa`.
- Dados: `processos.js` (fonte única para home e página do processo; no projeto vem da API).
- **Edital em destaque:** todo evento ou arquivo com "edital" no nome (abertura e retificações) ganha `.is-edital`: borda esquerda de 4px em `primary`, fundo `primary-soft`, título em semibold e a etiqueta `.tag-edital` ao lado da data. Vale em qualquer lista de eventos/arquivos do sistema.
- **Busca na página** (`.find`): campo compacto no topo da coluna lateral, que é fixa (sticky) ao rolar no desktop; no celular a coluna vai para o topo e deixa de ser fixa. Procura em toda a página (eventos, arquivos, cronograma e informações), sem diferenciar acento nem maiúscula, a partir de 2 letras. Destaque suave: `mark.hl` em âmbar a 16%; a ocorrência atual só ganha contorno fino. Contador "N de M" e setas discretas (aparecem só com 2+ resultados; Enter vai para a próxima, Shift+Enter volta). Ao buscar, mostra todos os eventos e arquivos.
