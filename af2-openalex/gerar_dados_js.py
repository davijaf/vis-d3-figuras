"""Gera dados.js a partir de dados/cruzamento.json e dados/contagens.json (os números da figura vêm só daqui)."""
import json, os
b = os.path.dirname(__file__) or "."
x = json.load(open(os.path.join(b, "dados", "cruzamento.json"), encoding="utf-8"))
c = json.load(open(os.path.join(b, "dados", "contagens.json"), encoding="utf-8"))

CENTRO = "llm_educacao"
ORDEM = ["interacao", "avaliacao", "incerteza", "percecao"]
CURTO = {"llm_educacao": "LLM na educação", "llm_explicavel": "LLM explicáveis ou auditáveis",
         "learning_analytics": "Learning analytics"}
# Segunda amostra, classificação preliminar por rever (a amostra não está neste repositório): (certos, amostra).
PRECISAO = {("llm_educacao", "interacao"): (19, 20), ("llm_explicavel", "interacao"): (18, 20),
            ("learning_analytics", "interacao"): (18, 20), ("llm_educacao", "avaliacao"): (12, 20),
            ("llm_explicavel", "avaliacao"): (13, 20), ("learning_analytics", "avaliacao"): (6, 20)}
# Extrações anteriores a esta versão de obter_dados.py não gravavam os termos; eram estes.
BASE_ANTIGA = ('("large language model" OR "large language models" OR LLM OR LLMs) AND '
               '(education OR educational OR student OR students OR "learning analytics")')
TIPOS = {"journal": "revista", "repository": "repositório", "conference": "conferência",
         "book series": "série de livros", "ebook platform": "livros eletrónicos"}
ANOS = ["2023", "2024", "2025", "2026"]

def mapa(s):
    return {str(g["chave"]): g["n"] for g in s["grupos"]}

def por_tipo(s):
    return {g["nome"]: g["n"] for g in s["grupos"] if g["nome"] in TIPOS}

sb, sq = mapa(c["series"]["base"]), mapa(c["series"]["qualquer"])
tb, tq = c["tipos_fonte"]["base"], c["tipos_fonte"]["qualquer"]
nb, nq = por_tipo(tb), por_tipo(tq)

out = {
    "extraido_em": x["extraido_em"], "extraido_em_contagens": c["extraido_em"], "anos": x["anos"],
    "centro": CENTRO, "visualizacao": x["visualizacao"], "termos_base": c.get("termos_base", BASE_ANTIGA),
    "total_base": c["series"]["base"]["total"], "com_vis_base": c["series"]["qualquer"]["total"],
    "serie": [{"ano": a, "total": sb.get(a, 0), "n": sq.get(a, 0)} for a in ANOS],
    "pedido_serie_base": c["series"]["base"]["pedido"], "pedido_serie_vis": c["series"]["qualquer"]["pedido"],
    "tipos": [{"nome": TIPOS[k], "total": nb[k], "n": nq.get(k, 0)} for k in sorted(nb, key=lambda k: -nb[k])],
    "tipos_sem": {"total": tb["total"] - sum(nb.values()), "n": tq["total"] - sum(nq.values())},
    "pedido_tipos_base": tb["pedido"], "pedido_tipos_vis": tq["pedido"],
    "fontes": [{"nome": g["nome"], "n": g["n"]} for g in c["fontes"]["qualquer"]["grupos"] if g["nome"]][:10],
    "pedido_fontes": c["fontes"]["qualquer"]["pedido"],
    "facetas": [],
}
for k, f in x["facetas"].items():
    celulas = []
    for s in ORDEM:
        cel = {"id": s, "nome": x["subareas"][s]["nome"], "termos": x["subareas"][s]["termos"],
               "n": f["celulas"][s]["n"], "pedido": f["celulas"][s]["pedido"]}
        if (k, s) in PRECISAO:
            cel["precisao"] = PRECISAO[(k, s)]
        celulas.append(cel)
    out["facetas"].append({"id": k, "nome": f["nome"], "curto": CURTO.get(k, f["nome"]), "termos": f["termos"],
                           "total": f["total"]["n"], "pedido_total": f["total"]["pedido"],
                           "com_vis": f["com_visualizacao"]["n"], "pedido_vis": f["com_visualizacao"]["pedido"],
                           "celulas": celulas})
open(os.path.join(b, "dados.js"), "w", encoding="utf-8").write(
    "// Gerado por gerar_dados_js.py. Não editar à mão.\nwindow.DADOS = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n")
print("dados.js escrito")
