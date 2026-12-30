// Gerado por gerar_dados_js.py. Não editar à mão.
window.DADOS = {
 "extraido_em": "2026-12-17",
 "extraido_em_contagens": "2026-12-17",
 "anos": "2023 a 2026",
 "centro": "llm_educacao",
 "visualizacao": "(visualization OR visualisation OR visualizations OR visualisations OR dashboard OR dashboards OR \"visual analytics\")",
 "termos_base": "(\"large language model\" OR \"large language models\" OR LLM OR LLMs) AND (education OR educational OR student OR students)",
 "total_base": 32997,
 "com_vis_base": 822,
 "serie": [
  {
   "ano": "2023",
   "total": 1249,
   "n": 19
  },
  {
   "ano": "2024",
   "total": 4202,
   "n": 70
  },
  {
   "ano": "2025",
   "total": 9199,
   "n": 243
  },
  {
   "ano": "2026",
   "total": 18347,
   "n": 490
  }
 ],
 "pedido_serie_base": "https://api.openalex.org/works?filter=title_and_abstract.search.exact%3A%28%22large+language+model%22+OR+%22large+language+models%22+OR+LLM+OR+LLMs%29+AND+%28education+OR+educational+OR+student+OR+students%29%2Cpublication_year%3A2023-2026&group_by=publication_year",
 "pedido_serie_vis": "https://api.openalex.org/works?filter=title_and_abstract.search.exact%3A%28%22large+language+model%22+OR+%22large+language+models%22+OR+LLM+OR+LLMs%29+AND+%28education+OR+educational+OR+student+OR+students%29+AND+%28visualization+OR+visualisation+OR+visualizations+OR+visualisations+OR+dashboard+OR+dashboards+OR+%22visual+analytics%22%29%2Cpublication_year%3A2023-2026&group_by=publication_year",
 "tipos": [
  {
   "nome": "revista",
   "total": 13423,
   "n": 308
  },
  {
   "nome": "repositório",
   "total": 8315,
   "n": 238
  },
  {
   "nome": "conferência",
   "total": 7356,
   "n": 189
  },
  {
   "nome": "série de livros",
   "total": 1978,
   "n": 37
  },
  {
   "nome": "livros eletrónicos",
   "total": 762,
   "n": 9
  }
 ],
 "tipos_sem": {
  "total": 1163,
  "n": 41
 },
 "pedido_tipos_base": "https://api.openalex.org/works?filter=title_and_abstract.search.exact%3A%28%22large+language+model%22+OR+%22large+language+models%22+OR+LLM+OR+LLMs%29+AND+%28education+OR+educational+OR+student+OR+students%29%2Cpublication_year%3A2023-2026&group_by=primary_location.source.type",
 "pedido_tipos_vis": "https://api.openalex.org/works?filter=title_and_abstract.search.exact%3A%28%22large+language+model%22+OR+%22large+language+models%22+OR+LLM+OR+LLMs%29+AND+%28education+OR+educational+OR+student+OR+students%29+AND+%28visualization+OR+visualisation+OR+visualizations+OR+visualisations+OR+dashboard+OR+dashboards+OR+%22visual+analytics%22%29%2Cpublication_year%3A2023-2026&group_by=primary_location.source.type",
 "fontes": [
  {
   "nome": "Zenodo (CERN European Organization for Nuclear Research)",
   "n": 81
  },
  {
   "nome": "arXiv",
   "n": 41
  },
  {
   "nome": "SSRN Electronic Journal",
   "n": 15
  },
  {
   "nome": "Lecture notes in computer science",
   "n": 12
  },
  {
   "nome": "INTERANTIONAL JOURNAL OF SCIENTIFIC RESEARCH IN ENGINEERING AND MANAGEMENT",
   "n": 10
  },
  {
   "nome": "International Journal for Research in Applied Science and Engineering Technology",
   "n": 8
  },
  {
   "nome": "Communications in computer and information science",
   "n": 7
  },
  {
   "nome": "EDULEARN proceedings",
   "n": 7
  },
  {
   "nome": "DR-NTU (Nanyang Technological University)",
   "n": 6
  },
  {
   "nome": "Research Square",
   "n": 6
  }
 ],
 "pedido_fontes": "https://api.openalex.org/works?filter=title_and_abstract.search.exact%3A%28%22large+language+model%22+OR+%22large+language+models%22+OR+LLM+OR+LLMs%29+AND+%28education+OR+educational+OR+student+OR+students%29+AND+%28visualization+OR+visualisation+OR+visualizations+OR+visualisations+OR+dashboard+OR+dashboards+OR+%22visual+analytics%22%29%2Cpublication_year%3A2023-2026&group_by=primary_location.source.id",
 "facetas": [
  {
   "id": "llm_educacao",
   "nome": "Modelos de linguagem na educação",
   "curto": "LLM na educação",
   "termos": "(\"large language model\" OR \"large language models\" OR LLM OR LLMs) AND (education OR educational OR student OR students)",
   "total": 32997,
   "pedido_total": "https://api.openalex.org/works?filter=title_and_abstract.search.exact%3A%28%22large+language+model%22+OR+%22large+language+models%22+OR+LLM+OR+LLMs%29+AND+%28education+OR+educational+OR+student+OR+students%29%2Cpublication_year%3A2023-2026",
   "com_vis": 822,
   "pedido_vis": "https://api.openalex.org/works?filter=title_and_abstract.search.exact%3A%28%22large+language+model%22+OR+%22large+language+models%22+OR+LLM+OR+LLMs%29+AND+%28education+OR+educational+OR+student+OR+students%29+AND+%28visualization+OR+visualisation+OR+visualizations+OR+visualisations+OR+dashboard+OR+dashboards+OR+%22visual+analytics%22%29%2Cpublication_year%3A2023-2026",
   "celulas": [
    {
     "id": "interacao",
     "nome": "Visualização interativa",
     "termos": "(\"interactive visualization\" OR \"interactive visualizations\" OR \"interactive visualisation\" OR \"interactive visualisations\" OR \"interactive dashboard\" OR \"interactive dashboards\" OR \"interactive visual\" OR \"interactive chart\" OR \"interactive charts\" OR \"interactive data visualization\")",
     "n": 56,
     "pedido": "https://api.openalex.org/works?filter=title_and_abstract.search.exact%3A%28%22large+language+model%22+OR+%22large+language+models%22+OR+LLM+OR+LLMs%29+AND+%28education+OR+educational+OR+student+OR+students%29+AND+%28visualization+OR+visualisation+OR+visualizations+OR+visualisations+OR+dashboard+OR+dashboards+OR+%22visual+analytics%22%29+AND+%28%22interactive+visualization%22+OR+%22interactive+visualizations%22+OR+%22interactive+visualisation%22+OR+%22interactive+visualisations%22+OR+%22interactive+dashboard%22+OR+%22interactive+dashboards%22+OR+%22interactive+visual%22+OR+%22interactive+chart%22+OR+%22interactive+charts%22+OR+%22interactive+data+visualization%22%29%2Cpublication_year%3A2023-2026",
     "precisao": [
      19,
      20
     ]
    },
    {
     "id": "avaliacao",
     "nome": "Avaliação com utilizadores",
     "termos": "(\"user study\" OR \"user studies\" OR \"user evaluation\" OR \"user testing\" OR \"usability study\" OR \"usability test\" OR \"usability testing\" OR \"usability evaluation\" OR \"system usability scale\" OR participants)",
     "n": 97,
     "pedido": "https://api.openalex.org/works?filter=title_and_abstract.search.exact%3A%28%22large+language+model%22+OR+%22large+language+models%22+OR+LLM+OR+LLMs%29+AND+%28education+OR+educational+OR+student+OR+students%29+AND+%28visualization+OR+visualisation+OR+visualizations+OR+visualisations+OR+dashboard+OR+dashboards+OR+%22visual+analytics%22%29+AND+%28%22user+study%22+OR+%22user+studies%22+OR+%22user+evaluation%22+OR+%22user+testing%22+OR+%22usability+study%22+OR+%22usability+test%22+OR+%22usability+testing%22+OR+%22usability+evaluation%22+OR+%22system+usability+scale%22+OR+participants%29%2Cpublication_year%3A2023-2026",
     "precisao": [
      12,
      20
     ]
    },
    {
     "id": "incerteza",
     "nome": "Incerteza",
     "termos": "(uncertainty OR uncertainties)",
     "n": 19,
     "pedido": "https://api.openalex.org/works?filter=title_and_abstract.search.exact%3A%28%22large+language+model%22+OR+%22large+language+models%22+OR+LLM+OR+LLMs%29+AND+%28education+OR+educational+OR+student+OR+students%29+AND+%28visualization+OR+visualisation+OR+visualizations+OR+visualisations+OR+dashboard+OR+dashboards+OR+%22visual+analytics%22%29+AND+%28uncertainty+OR+uncertainties%29%2Cpublication_year%3A2023-2026"
    },
    {
     "id": "percecao",
     "nome": "Perceção",
     "termos": "(perception OR perceptual)",
     "n": 18,
     "pedido": "https://api.openalex.org/works?filter=title_and_abstract.search.exact%3A%28%22large+language+model%22+OR+%22large+language+models%22+OR+LLM+OR+LLMs%29+AND+%28education+OR+educational+OR+student+OR+students%29+AND+%28visualization+OR+visualisation+OR+visualizations+OR+visualisations+OR+dashboard+OR+dashboards+OR+%22visual+analytics%22%29+AND+%28perception+OR+perceptual%29%2Cpublication_year%3A2023-2026"
    }
   ]
  },
  {
   "id": "llm_explicavel",
   "nome": "Modelos de linguagem explicáveis ou auditáveis",
   "curto": "LLM explicáveis ou auditáveis",
   "termos": "(\"large language model\" OR \"large language models\" OR LLM OR LLMs) AND (explainability OR explainable OR interpretability OR interpretable OR audit OR auditing OR auditable)",
   "total": 36474,
   "pedido_total": "https://api.openalex.org/works?filter=title_and_abstract.search.exact%3A%28%22large+language+model%22+OR+%22large+language+models%22+OR+LLM+OR+LLMs%29+AND+%28explainability+OR+explainable+OR+interpretability+OR+interpretable+OR+audit+OR+auditing+OR+auditable%29%2Cpublication_year%3A2023-2026",
   "com_vis": 1157,
   "pedido_vis": "https://api.openalex.org/works?filter=title_and_abstract.search.exact%3A%28%22large+language+model%22+OR+%22large+language+models%22+OR+LLM+OR+LLMs%29+AND+%28explainability+OR+explainable+OR+interpretability+OR+interpretable+OR+audit+OR+auditing+OR+auditable%29+AND+%28visualization+OR+visualisation+OR+visualizations+OR+visualisations+OR+dashboard+OR+dashboards+OR+%22visual+analytics%22%29%2Cpublication_year%3A2023-2026",
   "celulas": [
    {
     "id": "interacao",
     "nome": "Visualização interativa",
     "termos": "(\"interactive visualization\" OR \"interactive visualizations\" OR \"interactive visualisation\" OR \"interactive visualisations\" OR \"interactive dashboard\" OR \"interactive dashboards\" OR \"interactive visual\" OR \"interactive chart\" OR \"interactive charts\" OR \"interactive data visualization\")",
     "n": 126,
     "pedido": "https://api.openalex.org/works?filter=title_and_abstract.search.exact%3A%28%22large+language+model%22+OR+%22large+language+models%22+OR+LLM+OR+LLMs%29+AND+%28explainability+OR+explainable+OR+interpretability+OR+interpretable+OR+audit+OR+auditing+OR+auditable%29+AND+%28visualization+OR+visualisation+OR+visualizations+OR+visualisations+OR+dashboard+OR+dashboards+OR+%22visual+analytics%22%29+AND+%28%22interactive+visualization%22+OR+%22interactive+visualizations%22+OR+%22interactive+visualisation%22+OR+%22interactive+visualisations%22+OR+%22interactive+dashboard%22+OR+%22interactive+dashboards%22+OR+%22interactive+visual%22+OR+%22interactive+chart%22+OR+%22interactive+charts%22+OR+%22interactive+data+visualization%22%29%2Cpublication_year%3A2023-2026",
     "precisao": [
      18,
      20
     ]
    },
    {
     "id": "avaliacao",
     "nome": "Avaliação com utilizadores",
     "termos": "(\"user study\" OR \"user studies\" OR \"user evaluation\" OR \"user testing\" OR \"usability study\" OR \"usability test\" OR \"usability testing\" OR \"usability evaluation\" OR \"system usability scale\" OR participants)",
     "n": 86,
     "pedido": "https://api.openalex.org/works?filter=title_and_abstract.search.exact%3A%28%22large+language+model%22+OR+%22large+language+models%22+OR+LLM+OR+LLMs%29+AND+%28explainability+OR+explainable+OR+interpretability+OR+interpretable+OR+audit+OR+auditing+OR+auditable%29+AND+%28visualization+OR+visualisation+OR+visualizations+OR+visualisations+OR+dashboard+OR+dashboards+OR+%22visual+analytics%22%29+AND+%28%22user+study%22+OR+%22user+studies%22+OR+%22user+evaluation%22+OR+%22user+testing%22+OR+%22usability+study%22+OR+%22usability+test%22+OR+%22usability+testing%22+OR+%22usability+evaluation%22+OR+%22system+usability+scale%22+OR+participants%29%2Cpublication_year%3A2023-2026",
     "precisao": [
      13,
      20
     ]
    },
    {
     "id": "incerteza",
     "nome": "Incerteza",
     "termos": "(uncertainty OR uncertainties)",
     "n": 64,
     "pedido": "https://api.openalex.org/works?filter=title_and_abstract.search.exact%3A%28%22large+language+model%22+OR+%22large+language+models%22+OR+LLM+OR+LLMs%29+AND+%28explainability+OR+explainable+OR+interpretability+OR+interpretable+OR+audit+OR+auditing+OR+auditable%29+AND+%28visualization+OR+visualisation+OR+visualizations+OR+visualisations+OR+dashboard+OR+dashboards+OR+%22visual+analytics%22%29+AND+%28uncertainty+OR+uncertainties%29%2Cpublication_year%3A2023-2026"
    },
    {
     "id": "percecao",
     "nome": "Perceção",
     "termos": "(perception OR perceptual)",
     "n": 31,
     "pedido": "https://api.openalex.org/works?filter=title_and_abstract.search.exact%3A%28%22large+language+model%22+OR+%22large+language+models%22+OR+LLM+OR+LLMs%29+AND+%28explainability+OR+explainable+OR+interpretability+OR+interpretable+OR+audit+OR+auditing+OR+auditable%29+AND+%28visualization+OR+visualisation+OR+visualizations+OR+visualisations+OR+dashboard+OR+dashboards+OR+%22visual+analytics%22%29+AND+%28perception+OR+perceptual%29%2Cpublication_year%3A2023-2026"
    }
   ]
  },
  {
   "id": "learning_analytics",
   "nome": "Learning analytics",
   "curto": "Learning analytics",
   "termos": "\"learning analytics\"",
   "total": 10943,
   "pedido_total": "https://api.openalex.org/works?filter=title_and_abstract.search.exact%3A%22learning+analytics%22%2Cpublication_year%3A2023-2026",
   "com_vis": 1336,
   "pedido_vis": "https://api.openalex.org/works?filter=title_and_abstract.search.exact%3A%22learning+analytics%22+AND+%28visualization+OR+visualisation+OR+visualizations+OR+visualisations+OR+dashboard+OR+dashboards+OR+%22visual+analytics%22%29%2Cpublication_year%3A2023-2026",
   "celulas": [
    {
     "id": "interacao",
     "nome": "Visualização interativa",
     "termos": "(\"interactive visualization\" OR \"interactive visualizations\" OR \"interactive visualisation\" OR \"interactive visualisations\" OR \"interactive dashboard\" OR \"interactive dashboards\" OR \"interactive visual\" OR \"interactive chart\" OR \"interactive charts\" OR \"interactive data visualization\")",
     "n": 45,
     "pedido": "https://api.openalex.org/works?filter=title_and_abstract.search.exact%3A%22learning+analytics%22+AND+%28visualization+OR+visualisation+OR+visualizations+OR+visualisations+OR+dashboard+OR+dashboards+OR+%22visual+analytics%22%29+AND+%28%22interactive+visualization%22+OR+%22interactive+visualizations%22+OR+%22interactive+visualisation%22+OR+%22interactive+visualisations%22+OR+%22interactive+dashboard%22+OR+%22interactive+dashboards%22+OR+%22interactive+visual%22+OR+%22interactive+chart%22+OR+%22interactive+charts%22+OR+%22interactive+data+visualization%22%29%2Cpublication_year%3A2023-2026",
     "precisao": [
      18,
      20
     ]
    },
    {
     "id": "avaliacao",
     "nome": "Avaliação com utilizadores",
     "termos": "(\"user study\" OR \"user studies\" OR \"user evaluation\" OR \"user testing\" OR \"usability study\" OR \"usability test\" OR \"usability testing\" OR \"usability evaluation\" OR \"system usability scale\" OR participants)",
     "n": 121,
     "pedido": "https://api.openalex.org/works?filter=title_and_abstract.search.exact%3A%22learning+analytics%22+AND+%28visualization+OR+visualisation+OR+visualizations+OR+visualisations+OR+dashboard+OR+dashboards+OR+%22visual+analytics%22%29+AND+%28%22user+study%22+OR+%22user+studies%22+OR+%22user+evaluation%22+OR+%22user+testing%22+OR+%22usability+study%22+OR+%22usability+test%22+OR+%22usability+testing%22+OR+%22usability+evaluation%22+OR+%22system+usability+scale%22+OR+participants%29%2Cpublication_year%3A2023-2026",
     "precisao": [
      6,
      20
     ]
    },
    {
     "id": "incerteza",
     "nome": "Incerteza",
     "termos": "(uncertainty OR uncertainties)",
     "n": 14,
     "pedido": "https://api.openalex.org/works?filter=title_and_abstract.search.exact%3A%22learning+analytics%22+AND+%28visualization+OR+visualisation+OR+visualizations+OR+visualisations+OR+dashboard+OR+dashboards+OR+%22visual+analytics%22%29+AND+%28uncertainty+OR+uncertainties%29%2Cpublication_year%3A2023-2026"
    },
    {
     "id": "percecao",
     "nome": "Perceção",
     "termos": "(perception OR perceptual)",
     "n": 25,
     "pedido": "https://api.openalex.org/works?filter=title_and_abstract.search.exact%3A%22learning+analytics%22+AND+%28visualization+OR+visualisation+OR+visualizations+OR+visualisations+OR+dashboard+OR+dashboards+OR+%22visual+analytics%22%29+AND+%28perception+OR+perceptual%29%2Cpublication_year%3A2023-2026"
    }
   ]
  }
 ]
};
