# Copec Design System

Fonte única de estilo do novo front da Copec (site público e Portal do Candidato). Tudo o que for desenhado ou codado sai daqui: cores, tipografia, espaçamento, bordas, sombras e componentes. Nasceu do protótipo **Copec Nova Home** e segue a linguagem visual do **shadcn/ui**, em HTML + CSS puro.

## Regra de consistência

**Inspiração muda a ideia, não o padrão.** Qualquer referência visual (Pinterest, outros sistemas) é traduzida para estes tokens e componentes antes de entrar no protótipo:

1. **Cor:** só tokens de `tokens.json`. Uma cor que não existe aqui vira proposta de token novo (com nome, uso e contraste conferido), nunca um hexadecimal solto no componente.
2. **Tipografia:** só Geist e só os estilos display, h2, h3, title, lead, body, label, small e caption. Nada abaixo de 13px; input sempre 16px.
3. **Espaçamento:** só a escala `space-*` (4, 8, 12, 16, 20, 24, 32, 48, 72).
4. **Bordas e raios:** borda de 1px em `border` (superfícies) ou `input` (controles). Raios: `radius-sm` controles, `radius-md` cards, `radius-lg` painéis e diálogos, `radius-full` chips e badges.
5. **Sombras:** só `shadow-sm`, `shadow-md`, `shadow-lg`. Superfícies se separam por borda primeiro; sombra é para o que flutua ou está selecionado.
6. **Componentes:** se já existe aqui, usa. Variação nova vira modificador do mesmo bloco (`.btn--x`), não componente paralelo.
7. **Estados:** todo controle tem hover, foco visível (`ring`), desabilitado e, quando couber, erro e carregando.
8. **Cabeçalho:** marca à esquerda, menu centralizado na página, ações à direita (tema só com ícone + atalho "Portal do Candidato"). Itens do menu: Início, Inscrições abertas, Acompanhe, Como se inscrever e Sobre. Abaixo de 1160px o menu vira botão Menu. Logado, o atalho vira o menu do usuário (nome + seta, com Portal do Candidato e Sair).
9. **Uma porta de cada:** criar conta e entrar aparecem juntos só no card do Portal do Candidato. O topo tem um único atalho, "Portal do Candidato", que leva ao card. Não repetir os dois botões em outro lugar da mesma tela.
10. **Status da Copec:** sempre os nomes do site atual: **Aberto**, **Em andamento**, **Fechado** e **Antigo**. Não criar outros (não existe "Em breve" nem "Homologado").

## Páginas

- **Home** (`index.html`): hero com card do Portal, inscrições abertas com painel lateral (foco da página), atalho "Acompanhe os processos" (seção compacta com botão), Como se inscrever.
- **Acompanhe os processos** (`processos.html`, componente TrackList): abas Concursos / Processos seletivos em andamento, fechados e antigos, com busca.
- **Inscrição** (`inscricao.html#<id>`, componente EnrollForm): formulário em 5 blocos (dados pessoais, endereço e contato, dados da inscrição, documentos, requerimento); reaproveita o cadastro.
- **Criar minha conta** (`criar-conta.html`, componente SignupForm): cadastro em 3 passos; os dados são reaproveitados nas inscrições.
- **Portal do Candidato** (`portal.html`, componente Portal): menu lateral com foto; inscrições abertas (mesmo componente da home), minhas inscrições com eventos, arquivos, pagamento e "Alterar inscrição" enquanto aberta e não paga, dados cadastrais com foto e alterar senha.
- **Sobre a Copec** (`sobre.html`, componente AboutPage): quem somos com três compromissos, o que realizamos, as etapas do edital ao resultado em quatro fases, estrutura (tecnologia e equipe), presidente e onde estamos, e chamada para as inscrições.
- **Área administrativa** (`admin.html`, componente AdminLogin): login dos servidores da Copec, no mesmo card do login do candidato. No protótipo o acesso fica no rodapé ("Área administrativa"); sai em produção.
- **Página do processo** (`processo.html#<id>`, componente ProcessPage): substitui o Saiba mais; eventos, cronograma e arquivos de qualquer processo, em qualquer status (Aberto, Em andamento, Fechado, Antigo).

## Princípio de uso

O público inclui pessoas com pouca experiência com internet. Cada tela responde "o que eu faço agora?": **não tenho conta → criar conta; tenho conta → entrar; dentro → fazer nova inscrição**. Linguagem do dia a dia, uma ação principal por tela, passo a passo visível, alvos de 44px, contraste AA nos dois temas.

## Fundamentos

**Cor.** Base neutra (branco e grafite) com a paleta Copec: o ciano `brand` (#09afdf) é a marca, usado em faixas e detalhes; o `primary` dos botões é o azul da logo (#0072b2, 5.2:1 com texto branco), porque branco sobre o ciano tem só 2.56:1; no tema escuro ele clareia para #4aa3e0 com texto escuro; o azul `brand-heading` (#2a6fb3) é a cor dos títulos de seção. `success`, `warning` e `destructive` só para estados. Tema claro é o padrão; o escuro entra com `data-theme="dark"`. O escuro também serve de modo de contraste: textos de apoio (`muted-foreground`) clareiam para #c3cdd8 e o nome do órgão nos cards (`.org__name`) usa o azul `brand-heading` (#8cc4f5), para não se confundir com o título branco do processo.

**Tipografia.** Geist (mesma família do shadcn/ui), pesos 400 a 700. Títulos com tracking negativo e `text-wrap: balance`.

**Forma.** Cantos médios, bordas finas, sombras discretas, muito respiro. Sem gradientes chamativos: a única faixa de cor forte é a linha `brand` de 4px no topo do hero.

**Logo.** Em SVG (`assets/Logos/copec-logo.svg`, componente Logo), cópia fiel da logo antiga com o cubo reconstruído por geometria e o nome no azul `primary`.

**Marca d'água.** O cubo da logo (componente Watermark, mesma geometria de `copec-simbolo.svg`) aparece em baixa opacidade atrás do hero e do rodapé. Fotos reais de pessoas entram só como **faixa de fundo no fim da página** (`.photo-band`, hoje na seção "Como se inscrever"), sempre com véu na cor de fundo. No hero, a foto só entra **tingida no azul da marca** (`.hero__tint`: preto e branco + `brand-heading` em modo color, opacidade .2, metade direita, sumindo em direção ao texto), junto com uma marca d'água à esquerda. Uma foto por página, pessoas em situação de estudo ou atendimento, licença livre e crédito no comentário do código.

**Leitor de voz.** Todas as páginas têm, na barra de acessibilidade, **Ouvir a página** e **Ouvir ao clicar** (componente Reader), com a voz pt-BR do próprio navegador. Por isso toda imagem com conteúdo tem `alt` descritivo em linguagem simples; `alt=""` só no que é decorativo de verdade.

**Ícones.** Traço de 2px, 24×24, estilo Lucide (o mesmo do shadcn/ui), sempre com texto ao lado em ações.

## Como usar no código

- `tokens.css`: variáveis CSS geradas de `tokens.json`. Mesmos nomes do shadcn (`--background`, `--primary`, `--ring`…), então viram tema do Tailwind/shadcn quase direto.
- `components/bundle.css`: estilos de todos os componentes, usando só variáveis.
- Classes no padrão bloco__elemento--modificador; estados em atributos ARIA (`aria-pressed`, `aria-current`, `aria-selected`) ou `.is-*`.
- Comentários de código escritos de desenvolvedor para desenvolvedor.

## Pendências

- Estados de carregamento (skeleton) e toast como componentes formais.
- Telas do Portal do Candidato (menu lateral, minhas inscrições, local de prova) usando estes componentes.
