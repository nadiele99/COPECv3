# Monta as páginas de prototipo/ com o CSS do Design System colado.
# Fonte única de estilo: design-system/tokens.css + design-system/components.css.
# Uso: python3 build.py
from pathlib import Path
import shutil

raiz = Path(__file__).resolve().parent
ds_dir, fonte, saida = raiz / "design-system", raiz / "fonte", raiz / "prototipo"
ds = (ds_dir / "tokens.css").read_text().rstrip("\n") + "\n\n" + (ds_dir / "components.css").read_text().rstrip("\n")

# A home é editada direto em prototipo/index.html: só troca o bloco do Design System
home = saida / "index.html"
x = home.read_text()
a, e = x.index("/* Copec — tokens."), x.index("\n/* Botão de tema: claro é o padrão */")
home.write_text(x[:a] + ds + "\n" + x[e:])

# As outras páginas vêm dos modelos em fonte/, com o marcador /*@@DS@@*/ no <style>
for modelo, pagina in [("processo", "processo"), ("conta", "criar-conta"), ("processos", "processos"), ("inscricao", "inscricao"), ("portal", "portal"), ("admin", "admin"), ("sobre", "sobre"), ("acessibilidade", "acessibilidade")]:
    t = (fonte / f"{modelo}.tpl.html").read_text().replace("/*@@DS@@*/", ds)
    (saida / f"{pagina}.html").write_text(t)

# Resultado: uma página por fase (cada fase é um evento do processo), todas do mesmo modelo
resultado = (fonte / "resultado.tpl.html").read_text().replace("/*@@DS@@*/", ds)
for fase, pagina in [("pre", "resultado-pre-avaliacao"), ("preliminar", "resultado-preliminar"), ("final", "resultado-final")]:
    (saida / f"{pagina}.html").write_text(resultado.replace("/*@@FASE@@*/", fase))

for js in ["processos.js", "sessao.js", "abertos.js", "paginacao.js", "leitor.js", "acessibilidade.js", "menu.js", "resultados.js"]:
    shutil.copy(fonte / js, saida / js)

# Logo: o SVG mora no Design System; as páginas apontam para prototipo/assets/
(saida / "assets").mkdir(exist_ok=True)
for svg in ["copec-logo.svg", "copec-simbolo.svg"]:
    shutil.copy(ds_dir / "assets" / "Logos" / svg, saida / "assets" / svg)
print("ok")
