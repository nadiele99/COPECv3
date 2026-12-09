# AdminLogin

Tela de entrada da área administrativa (`admin.html`), por onde os servidores da Copec cadastram e mantêm os concursos.

- **Layout** (`.auth`): fundo `muted` com a marca d'água (`.watermark--auth`) e o card centralizado. O card é o mesmo `.portal-card` do login do candidato na home, com largura máxima de 440px (`.auth__card`).
- **Cabeçalho do card:** selo `.auth__tag` "Acesso restrito" (cadeado, `primary-soft`), título "Área administrativa" (`.auth__title`, `brand-heading`) e uma linha de descrição.
- **Formulário** (`.auth__form`): Usuário, Senha com botão Mostrar (`.input-group`), "Lembrar de mim neste computador" (`.check--inline`), Entrar (`btn--default btn--lg`) e o link "Esqueci minha senha". Campo vazio mostra o erro do `.field`.
- **Esqueci minha senha** (`.auth__forgot`): troca o formulário por um `.alert` que orienta a pedir nova senha à coordenação da Copec, com o botão "Voltar para entrar". Não há envio automático.
- **Rodapé do card** (`.auth__help`): "É candidato? Entre pelo Portal do Candidato".
- **Topo e rodapé:** cabeçalho só com logo e botão de tema; rodapé compacto com "Voltar ao site".
- **Atalho temporário:** no protótipo, o rodapé tem o botão "Área administrativa" com cadeado (`.site-footer__admin`), na coluna Atendimento (no portal, que usa o rodapé compacto, fica na linha de baixo). Ele deve sair quando o sistema for para produção.
