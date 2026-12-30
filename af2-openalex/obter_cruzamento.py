"""AF2 de VIS: cruza o percurso A (área da tese) com o B (subáreas da visualização).
Para cada faceta da área da tese e cada subárea, conta os trabalhos de 2023 a 2026
cujo título ou resumo contém os termos da faceta, um termo de visualização e um termo da subárea.
Uso: python3 obter_cruzamento.py   (OPENALEX_KEY opcional). Escreve dados/cruzamento.json."""
import json, os, time, urllib.parse, urllib.request, datetime

API = "https://api.openalex.org/works"
ANOS = "publication_year:2023-2026"
VIS = '(visualization OR visualisation OR visualizations OR visualisations OR dashboard OR dashboards OR "visual analytics")'
LLM = '("large language model" OR "large language models" OR LLM OR LLMs)'
FACETAS = {
    "llm_educacao": ("Modelos de linguagem na educação", LLM + ' AND (education OR educational OR student OR students)'),
    "llm_explicavel": ("Modelos de linguagem explicáveis ou auditáveis", LLM + ' AND (explainability OR explainable OR interpretability OR interpretable OR audit OR auditing OR auditable)'),
    "learning_analytics": ("Learning analytics", '"learning analytics"'),
}
SUBAREAS = {
    "percecao": ("Perceção", '(perception OR perceptual)'),
    "avaliacao": ("Avaliação com utilizadores", '("user study" OR "user studies" OR "user evaluation" OR "user testing" OR "usability study" OR "usability test" OR "usability testing" OR "usability evaluation" OR "system usability scale" OR participants)'),
    "incerteza": ("Incerteza", '(uncertainty OR uncertainties)'),
    "interacao": ("Visualização interativa", '("interactive visualization" OR "interactive visualizations" OR "interactive visualisation" OR "interactive visualisations" OR "interactive dashboard" OR "interactive dashboards" OR "interactive visual" OR "interactive chart" OR "interactive charts" OR "interactive data visualization")'),
}

def contar(expr):
    filtro = "title_and_abstract.search.exact:" + expr + "," + ANOS
    q = {"filter": filtro, "per-page": "1", "select": "id"}
    if os.environ.get("OPENALEX_KEY"):
        q["api_key"] = os.environ["OPENALEX_KEY"]
    url = API + "?" + urllib.parse.urlencode(q)
    for t in range(8):
        try:
            with urllib.request.urlopen(url, timeout=60) as r:
                n = json.load(r)["meta"]["count"]
            break
        except Exception:
            time.sleep(15 * (t + 1))
    else:
        raise SystemExit("falhou: " + expr)
    time.sleep(4)
    return {"n": n, "pedido": API + "?" + urllib.parse.urlencode({"filter": filtro})}

out = {"extraido_em": datetime.date.today().isoformat(), "fonte": "OpenAlex", "campo": "título ou resumo, pesquisa exata",
       "anos": "2023 a 2026", "visualizacao": VIS, "facetas": {}, "subareas": {k: {"nome": v[0], "termos": v[1]} for k, v in SUBAREAS.items()}}
for fk, (fn, fe) in FACETAS.items():
    linha = {"nome": fn, "termos": fe, "total": contar(fe), "com_visualizacao": contar(fe + " AND " + VIS), "celulas": {}}
    for sk, (sn, se) in SUBAREAS.items():
        linha["celulas"][sk] = contar(fe + " AND " + VIS + " AND " + se)
    out["facetas"][fk] = linha
json.dump(out, open(os.path.join(os.path.dirname(__file__) or ".", "dados", "cruzamento.json"), "w"), ensure_ascii=False, indent=1)
print("ok")
