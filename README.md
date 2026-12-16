# Copec v3 — protótipo do novo site

Protótipo navegável do novo front-end da Copec (Comissão Permanente de Concursos · CETAM), feito em HTML e CSS puros com tokens, seguindo o Copec Design System.

## Branch oficial

**`final` é o único branch oficial e sempre tem a versão mais atualizada.** É o branch padrão do repositório e é o que a Vercel publica em produção.

- Para começar: `git clone` já traz esse branch. Se já tem o repositório, rode `git fetch origin && git checkout final && git pull`.
- Toda mudança nova sai de `final` num branch temporário e volta por pull request para ele. Depois da mesclagem, o branch temporário é apagado.
- Não existe outro branch de referência: o antigo `main`, o antigo `portal-do-candidato` e os branches temporários já foram incorporados aqui. Quem tinha o `portal-do-candidato` local pode rodar `git branch -m portal-do-candidato final && git branch -u origin/final`.

## Como ver

Online: https://copecv3prototype.vercel.app (a Vercel publica em produção cada envio ao branch `final`; a raiz leva a `prototipo/index.html`).

Local: abra `prototipo/index.html` no navegador. Não precisa de servidor nem de instalação.

Páginas:

| Página | Arquivo |
| --- | --- |
| Início (inscrições abertas, login, acompanhe) | `prototipo/index.html` |
| Página do processo (fases, cronograma, inscrição) | `prototipo/processo.html#<id>` |
| Acompanhe os processos (em andamento, fechados, antigos) | `prototipo/processos.html` |
| Criar minha conta | `prototipo/criar-conta.html` |
| Formulário de inscrição (com anexos) | `prototipo/inscricao.html#<id>` |
| Portal do Candidato (menu lateral, minhas inscrições, dados cadastrais com foto) | `prototipo/portal.html` |
| Sobre a Copec | `prototipo/sobre.html` |
| Acessibilidade (recursos do site, atalhos, Libras, como pedir ajuda) | `prototipo/acessibilidade.html` |
| Resultado do processo, uma página por publicação (filtros, PcD, impressão). Abre pelos eventos da página do processo | `prototipo/resultado-pre-avaliacao.html`, `resultado-preliminar.html`, `resultado-final.html` + `?pub=<publicação>#<id>` (exemplo: `#cetam-2026-1`) |
| Área administrativa (login; atalho no rodapé só no protótipo) | `prototipo/admin.html` |

No protótipo, qualquer CPF e senha entram na conta de exemplo. A pessoa continua na home e o card passa a mostrar "Ir para o Portal do Candidato" (a sessão, a foto, o cadastro e as inscrições ficam no `localStorage`).

## Estrutura

```
prototipo/       páginas prontas (CSS do Design System já colado em cada uma)
design-system/   tokens.css e components.css (fonte única de estilo) + documentação dos componentes
fonte/           modelos das páginas internas (*.tpl.html) e os scripts compartilhados
                 (processos.js: dados; resultados.js: notas de exemplo do resultado; sessao.js: login, foto e inscrições; abertos.js: lista de inscrições abertas; paginacao.js: paginação; acessibilidade.js: atalhos e aba lateral de acessibilidade; menu.js: menu lateral do celular)
build.py         monta prototipo/ a partir de design-system/ e fonte/
```

## Como alterar

1. Estilo: edite `design-system/tokens.css` ou `design-system/components.css`.
2. Páginas internas: edite o modelo em `fonte/`. A home é editada direto em `prototipo/index.html`.
3. Rode `python3 build.py` para atualizar todas as páginas.

## Regras de negócio

- Os status de um concurso ou processo seletivo são quatro: **Aberto**, **Em andamento**, **Fechado** e **Antigo**.
- A home tem como foco as inscrições abertas. "Acompanhe os processos" é um atalho para `processos.html`.
- A inscrição só aparece quando o processo está aberto.
