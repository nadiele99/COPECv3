Menu do usuário logado no topo (`.user-menu`, montado por `sessao.js`, compartilhado por todas as páginas).

- **Deslogado:** o topo tem o atalho "Portal do Candidato" (`btn--default`), que leva ao card do Portal na home.
- **Logado:** o atalho dá lugar ao menu do usuário: avatar com a foto do candidato, quando ele adicionou uma em Dados cadastrais, ou as iniciais (`primary`) + primeiro nome + seta. No celular fica só o avatar.
- **Ao abrir** (clique, Enter ou Espaço): painel com nome completo e CPF mascarado no topo, depois **Portal do Candidato** (abre `portal.html`), **Dados cadastrais** (atalho para `portal.html#dados`) e **Sair** (em `destructive`). Dados cadastrais e Sair repetem de propósito o que está no menu do Portal. Fecha com Esc ou clicando fora; setas para cima/baixo andam entre as opções.
- **Card do Portal na home, logado:** some criar conta / entrar; fica "Olá, Nome" e o botão Ir para o Portal do Candidato (`body.is-signed-in`).
- **Depois do login:** o padrão é ir direto para dentro do Portal do Candidato. O card "Olá, Nome" da home aparece quando a pessoa logada volta para a página inicial.
- **Protótipo:** o Entrar do card aceita qualquer CPF e senha e já mostra o estado logado. No sistema real, a validação é no servidor.
