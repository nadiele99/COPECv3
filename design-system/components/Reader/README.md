Leitor de voz: lê em voz alta a página, um trecho selecionado ou o que a pessoa clicar, inclusive as imagens pela descrição (`alt`). Feito para quem tem dificuldade de leitura, baixa visão ou pouca familiaridade com internet.

- **Onde fica:** na aba lateral de acessibilidade (ver A11yDock), no grupo "Ouvir", em todas as páginas. Dois botões com ícone e texto: **Ouvir a página** e **Ouvir ao clicar**.
- **Ouvir a página:** lê o `<main>` de cima para baixo, bloco por bloco (títulos, parágrafos, itens, botões, imagens). O trecho em leitura ganha contorno `brand` e a página rola até ele. Com texto selecionado, lê só a seleção.
- **Ouvir ao clicar:** o clique lê o bloco ou a imagem em vez de seguir o link (contorno tracejado `ring` mostra o que vai ser lido). Campos de formulário continuam funcionando e têm o rótulo lido. Desliga no mesmo botão, em Parar ou com Esc.
- **Ouvir trecho:** ao selecionar um texto aparece um botão `btn--default btn--sm` logo abaixo da seleção.
- **Painel (`.reader`):** flutua no rodapé da tela enquanto lê, no padrão de superfície flutuante (card, `radius-lg`, `shadow-lg`): Voltar, Pausar/Continuar (default), Pular, Velocidade (Devagar, Normal, Rápido; fica salva no navegador) e Parar.
- **Voz:** a do próprio navegador (Web Speech API, `speechSynthesis`), em pt-BR, sem serviço externo nem custo. Escolhe a voz pt-BR mais natural instalada. Sem suporte, os botões nem aparecem.
- **Imagens:** toda imagem com conteúdo precisa de `alt` em linguagem simples, dizendo o que aparece ("Três pessoas sorrindo em volta de uma mesa…"). `alt=""` só para o que é puramente decorativo ou já está dito ao lado (ex.: logo dentro de link com `aria-label`).
- **Tirar algo da leitura:** `data-reader="ignorar"` no elemento. Também ficam de fora `aria-hidden="true"`, `hidden` e o que está escondido por CSS.
- Script em `fonte/leitor.js` (copiado para `prototipo/` pelo `build.py`).
