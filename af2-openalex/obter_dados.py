"""AF2 de VIS: obtém do OpenAlex as contagens usadas na figura (quanto e onde).
Uso: python3 obter_dados.py            (sem chave, mais lento)
     OPENALEX_KEY=... python3 obter_dados.py
Escreve dados/contagens.json com a data da extração, os termos e cada pedido feito.
BASE igual à faceta llm_educacao de obter_cruzamento.py."""
import json, os, time, urllib.parse, urllib.request, datetime

API = "https://api.openalex.org/works"
LLM = '("large language model" OR "large language models" OR LLM OR LLMs)'
BASE = LLM + ' AND (education OR educational OR student OR students)'
TERMOS = {
    "visualizacao": '(visualization OR visualisation OR visualizations OR visualisations)',
    "dashboard": '(dashboard OR dashboards)',
    "analise_visual": '"visual analytics"',
    "qualquer": '(visualization OR visualisation OR visualizations OR visualisations OR dashboard OR dashboards OR "visual analytics")',
}
ANOS = "publication_year:2023-2026"

def pedir(filtro, group_by):
    q = {"filter": filtro, "group_by": group_by, "per-page": "200"}
    if os.environ.get("OPENALEX_KEY"):
        q["api_key"] = os.environ["OPENALEX_KEY"]
    url = API + "?" + urllib.parse.urlencode(q)
    for tentativa in range(8):
        try:
            with urllib.request.urlopen(url, timeout=60) as r:
                d = json.load(r)
            break
        except Exception:
            time.sleep(15 * (tentativa + 1))
    else:
        raise SystemExit("falhou: " + filtro)
    time.sleep(4)
    publico = API + "?" + urllib.parse.urlencode({"filter": filtro, "group_by": group_by})
    return {"pedido": publico, "total": d["meta"]["count"],
            "grupos": [{"chave": g["key"], "nome": g["key_display_name"], "n": g["count"]} for g in d["group_by"]]}

def tas(expr):
    return "title_and_abstract.search.exact:" + expr + "," + ANOS

saida = {"extraido_em": datetime.date.today().isoformat(), "fonte": "OpenAlex (https://openalex.org)",
         "campo": "título ou resumo, pesquisa exata (sem redução das palavras ao radical)", "anos": "2023 a 2026",
         "termos_base": BASE, "series": {}, "fontes": {}, "tipos_fonte": {}, "controlo_educacao": {}}
saida["series"]["base"] = pedir(tas(BASE), "publication_year")
for k, t in TERMOS.items():
    saida["series"][k] = pedir(tas(BASE + " AND " + t), "publication_year")
saida["tipos_fonte"]["base"] = pedir(tas(BASE), "primary_location.source.type")
saida["tipos_fonte"]["qualquer"] = pedir(tas(BASE + " AND " + TERMOS["qualquer"]), "primary_location.source.type")
saida["fontes"]["qualquer"] = pedir(tas(BASE + " AND " + TERMOS["qualquer"]), "primary_location.source.id")
# controlo: só trabalhos cujo tópico principal é do subcampo Education (3304)
EDU = ",primary_topic.subfield.id:3304"
saida["controlo_educacao"]["base"] = pedir(tas(LLM) + EDU, "publication_year")
saida["controlo_educacao"]["qualquer"] = pedir(tas(LLM + ' AND ' + TERMOS["qualquer"]) + EDU, "publication_year")
json.dump(saida, open(os.path.join(os.path.dirname(__file__) or ".", "dados", "contagens.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("ok", saida["extraido_em"])
