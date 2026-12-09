# Gera os SVGs da logo COPEC. Cópia fiel do PNG antigo (rodapé, 143x40): nada foi redesenhado.
# Símbolo: 6 faces (3 azuis, 3 cinza) reconstruídas por geometria a partir das medidas do original.
# Textos: contornos de fonte posicionados pelo mesmo ajuste, convertidos em curvas (o SVG não depende de fonte).
#   CONCURSOS -> Liberation Sans Bold (desenho do Arial Bold, o que mais bate com o original)
#   COPEC     -> Public Sans ExtraBold (a mais próxima do original entre as testadas)
# Coordenadas no sistema do PNG antigo (px), por isso os números quebrados.
# Uso: python3 gerar_logo.py LiberationSans-Bold.ttf public-sans-latin-800-normal.woff2 pasta_saida
import sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

AZUL_SIMBOLO = "#0072b2"  # --primary do protótipo
AZUL_NOME = AZUL_SIMBOLO   # nome no mesmo azul do site (--primary); o PNG antigo usava #2273b6
CINZA = "#aaacb0"         # cinza do símbolo e do "CONCURSOS"

# Símbolo reconstruído por geometria, não por traçado do bitmap. Só três famílias de retas:
#   verticais (bordas das hastes), "horizontais" todas com a mesma inclinação K e diagonais todas
#   com a mesma inclinação M. Folga G constante em todas as junções, medida na perpendicular.
# A peça cinza é a azul girada 180° em torno do centro; a diagonal interna passa pelo centro.
# Medidas tiradas do PNG antigo e arredondadas.
CUBO = dict(
    cx=22.35, cy=19.9,  # centro do cubo
    A=17.9,             # meia largura externa
    w=9.05,             # largura das hastes
    H=18.15,            # meia altura externa (no eixo central)
    t=4.1,              # espessura de cada braço (são dois por lado: externo e interno)
    g=0.7,              # folga das junções
    K=0.125,            # inclinação das "horizontais" (perspectiva)
    M=-0.855,           # inclinação das diagonais (chanfro e meia-esquadria)
)

def recorta(poli, a, b, c):
    """Sutherland-Hodgman: mantém a parte do polígono com a*x + b*y <= c."""
    out = []
    for i, P in enumerate(poli):
        Q = poli[(i + 1) % len(poli)]
        fp = a * P[0] + b * P[1] - c; fq = a * Q[0] + b * Q[1] - c
        if fp <= 0: out.append(P)
        if fp * fq < 0:
            t = fp / (fp - fq); out.append((P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])))
    return out

def cubo(p=CUBO):
    A, w, H, t, g, K, M = (p[k] for k in "A w H t g K M".split())
    gk = g * (1 + K * K) ** 0.5; gm = g * (1 + M * M) ** 0.5
    # coordenadas centradas, y para baixo. reta K: y = K*x + h ; reta M: y = M*x + e
    abaixo = lambda P, h: recorta(P, K, -1, -h)
    acima = lambda P, h: recorta(P, -K, 1, h)
    d_abaixo = lambda P, e: recorta(P, M, -1, -e)
    d_acima = lambda P, e: recorta(P, -M, 1, e)
    faixa_x = lambda P: recorta(recorta(P, 1, 0, A), -1, 0, A)
    h0 = -H; h1 = h0 + t; h2 = h1 + gk + t
    e_chanfro = h2 - K * A + M * A   # chanfro externo cai exatamente no canto da haste
    e_meio = 0.0                      # meia-esquadria interna passa pelo centro
    tela = [(-99, -99), (99, -99), (99, 99), (-99, 99)]
    aba = faixa_x(d_acima(d_abaixo(acima(abaixo(tela, h0), h1), e_chanfro), e_meio - gm))
    braco = faixa_x(d_acima(d_abaixo(acima(abaixo(tela, h1 + gk), h2), e_chanfro), e_meio - gm))
    haste = recorta(recorta(tela, -1, 0, A), 1, 0, -A + w)
    haste = d_abaixo(d_acima(abaixo(haste, h2 + gk), -e_meio), e_chanfro)
    gira = lambda P: [(-x, -y) for x, y in P]
    move = lambda P: [(x + p["cx"], y + p["cy"]) for x, y in P]
    azul = [move(braco), move(haste), move(gira(braco))]
    cinza = [move(aba), move(gira(haste)), move(gira(aba))]
    return azul, cinza

# [escala x, escala y (px por altura de maiúscula), x inicial, linha de base, espaço extra entre letras]
COPEC = [19.68, 20.56, 42.79, 36.25, -0.054]
CONCURSOS = [5.2, 5.85, 47.02, 13.0, 0.046]

def fmt(v):
    s = f"{v:.2f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s

def palavra(fonte, texto, p):
    sx, sy, x0, base, track = p
    f = TTFont(fonte); gs = f.getGlyphSet(); cmap = f.getBestCmap(); cap = f["OS/2"].sCapHeight
    pen = SVGPathPen(gs, fmt); bp = BoundsPen(gs); xx = 0
    for ch in texto:
        n = cmap[ord(ch)]; t = (sx / cap, 0, 0, -sy / cap, x0 + xx * sx, base)
        gs[n].draw(TransformPen(pen, t)); gs[n].draw(TransformPen(bp, t))
        xx += gs[n].width / cap + track
    return pen.getCommands(), bp.bounds

def fmt3(v):
    s = f"{v:.3f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s

def poligonos(lista):
    # 3 casas para não entortar os paralelos no arredondamento
    return "".join("M" + "L".join(f"{fmt3(x)} {fmt3(y)}" for x, y in pts) + "Z" for pts in lista)

def svg(viewbox, corpo, titulo):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{viewbox}" role="img" aria-label="{titulo}">'
            f'<title>{titulo}</title>{corpo}</svg>\n')

if __name__ == "__main__":
    lib, pub, saida = sys.argv[1:4]
    conc, bc = palavra(lib, "CONCURSOS", CONCURSOS)
    nome, bn = palavra(pub, "COPEC", COPEC)
    azul, cinza = cubo()
    simb = f'<path fill="{AZUL_SIMBOLO}" d="{poligonos(azul)}"/><path fill="{CINZA}" d="{poligonos(cinza)}"/>'
    pts = [q for P in azul + cinza for q in P]
    m = 0.5
    x0 = min(x for x, _ in pts) - m; y0 = min(y for _, y in pts) - m
    x1 = max(bn[2], bc[2]) + m; y1 = max(y for _, y in pts) + m
    vb = f"{fmt(x0)} {fmt(y0)} {fmt(x1 - x0)} {fmt(y1 - y0)}"
    corpo = simb + f'<path fill="{CINZA}" d="{conc}"/><path fill="{AZUL_NOME}" d="{nome}"/>'
    open(f"{saida}/copec-logo.svg", "w").write(svg(vb, corpo, "Concursos COPEC"))
    sx0, sx1 = x0, max(x for x, _ in pts) + m
    open(f"{saida}/copec-simbolo.svg", "w").write(svg(f"{fmt(sx0)} {fmt(y0)} {fmt(sx1 - sx0)} {fmt(y1 - y0)}", simb, "COPEC"))
    print("viewBox logo:", vb)
