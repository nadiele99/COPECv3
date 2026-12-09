# Logos

- `copec-logo.svg`: logo completa (cubo + CONCURSOS COPEC). É a que vai no header e no rodapé, com 36px de altura (`.brand__logo`). O `build.py` copia para `prototipo/assets/`.
- `copec-simbolo.svg`: só o cubo, para favicon, avatar ou espaços quadrados.
- `fonte/gerar_logo.py`: gera os dois arquivos. Mexer na logo é mexer aqui e rodar o script, nunca editar o SVG à mão.

## Desenho

Cópia fiel da logo antiga (PNG de 143×40 do rodapé do site), reconstruída por geometria:

- Seis faces: três azuis (braço de cima, haste esquerda, braço de baixo) e três cinza (aba de cima, haste direita, aba de baixo). A peça cinza é a azul girada 180°.
- Só três famílias de retas: verticais, "horizontais" com a mesma inclinação (perspectiva) e diagonais paralelas entre si. A diagonal interna passa pelo centro do cubo.
- Folga igual em todas as junções. As faces não se tocam nem se sobrepõem.
- Medidas num bloco só (`CUBO` no script): largura das hastes, espessura dos braços, folga e inclinações.

## Cores

| Parte | Cor | Token |
|---|---|---|
| Faces azuis e "COPEC" | `#0072b2` | `--primary` (tema claro) |
| Faces cinza e "CONCURSOS" | `#aaacb0` | cinza da marca, só na logo |

As cores ficam fixas no arquivo. No tema escuro a logo continua sobre o fundo branco de `.brand__logo` (`radius-sm`), então não troca de cor.

## Tipografia

Recomposta com fontes livres (OFL) e convertida em curvas, então o SVG não depende de fonte instalada:

- CONCURSOS: Liberation Sans Bold (desenho do Arial Bold, o mesmo do original).
- COPEC: Public Sans ExtraBold, a mais próxima do original entre as testadas.

## Não fazer

- Não esticar, girar nem trocar as cores das faces.
- Não aplicar sombra nem contorno.
- Não usar abaixo de 24px de altura com o texto; abaixo disso, só o símbolo.
- As marcas do Governo do Amazonas não entram aqui: vêm do manual de marca oficial do Estado.
