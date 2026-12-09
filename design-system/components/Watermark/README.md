Símbolo da Copec (cubo em perspectiva) em SVG, sem o texto, para uso como motivo visual. Mesma geometria de `assets/Logos/copec-simbolo.svg`, encaixada no `viewBox` 0 0 100 100.

- As três faces azuis do símbolo em `brand` (`.watermark__a`), as três cinza em `brand-heading` (`.watermark__b`).
- Como marca d'água: `.watermark` dentro de uma seção com `position:relative; overflow:hidden`, opacidade .07 a .09 no claro e .12 no escuro, girada entre -10° e 12°, sempre atrás do conteúdo (`pointer-events:none`, `aria-hidden`).
- Nunca atrás de texto pequeno em opacidade maior que .1. No máximo duas por seção.
- Para regerar os polígonos, use `cubo()` de `assets/Logos/fonte/gerar_logo.py`.



## Faixa com foto (`.photo-band`)

- Na seção: `<section class="section photo-band">` + `<div class="photo-band__media" aria-hidden="true"><img src="..." alt=""></div>` antes do `.container`. Decorativa, sem alt.
- Véu em `::after`: cor `background` opaca à esquerda (texto), abrindo para 55% à direita, com fade embaixo. Abaixo de 800px o véu fica uniforme em 86%.
- Só em seção do fim da página (hoje, "Como se inscrever"). Nunca no hero.
- Foto atual: Brooke Cagle / Unsplash (licença Unsplash), 1100px, JPEG ~94 KB.

## Foto tingida do hero (`.hero__tint`)

- `<div class="hero__tint" aria-hidden="true"><img src="..." alt=""></div>` dentro do `.hero`, no lugar da marca d'água da direita.
- Duotone por CSS: `grayscale(1)` na imagem + `::after` em `brand-heading` com `mix-blend-mode:color`; opacidade .3 (.22 no escuro), imagem com brilho .85; ocupa de 38% até a borda direita, com `mask-image` sumindo para a esquerda. Some abaixo de 960px.
- Nunca colorida no hero: a versão colorida fica só na `.photo-band`.
- Foto atual do hero: Vitaly Gariev / Unsplash (estudantes conversando em sala de aula), diferente da foto da faixa de baixo.

- **Hero em destaque (home):** faixa azul-marinho (`hero-from` → `hero-to`) com brilho ciano (`brand`) no canto, grade fina de 56px que some nas bordas (referência: fundos com grade dos blocos shadcn) e a foto em duotone à direita. O símbolo da Copec continua de marca d'água no canto inferior esquerdo, a 20% (mais presente no fundo escuro). Título em branco com "do Amazonas" em `brand`; botão `btn--inverse` (branco); o card do Portal fica por cima com sombra forte. O topo das outras páginas (`page-head`) continua claro.
