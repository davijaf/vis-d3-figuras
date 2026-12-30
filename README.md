# vis-d3-figuras

Figuras em D3.js sobre artigos e literatura de visualização de informação.

## af1-lam2012

Classificações por cenário de avaliação em Lam, Bertini, Isenberg, Plaisant e Carpendale (2012), Tabela 3.

- Figura interativa: https://davijaf.github.io/vis-d3-figuras/af1-lam2012/
- Dados: `af1-lam2012/dados.js` (valores da Tabela 3 e somas por cenário)
- Código: `af1-lam2012/figura.js`, com a cópia local do D3 7.9.2 em `lib/`

Lam, H., Bertini, E., Isenberg, P., Plaisant, C., & Carpendale, S. (2012). Empirical studies in information visualization: Seven scenarios. *IEEE Transactions on Visualization and Computer Graphics, 18*(9), 1520–1536. https://doi.org/10.1109/TVCG.2011.279

## af2-openalex

Quanto, onde e como entra a visualização nos trabalhos que referem modelos de linguagem e educação, segundo o OpenAlex (2023 a 2026, extração de 17 de dezembro de 2026).

- Figura interativa: https://davijaf.github.io/vis-d3-figuras/af2-openalex/
- Dados: `af2-openalex/dados/` (contagens e cruzamento com o pedido de cada número; `esperado.json` tem as contagens de 24 de dezembro usadas no valor esperado)
- Código: `af2-openalex/figura.js`; os dados obtêm-se com `obter_dados.py` e `obter_cruzamento.py`, e `gerar_dados_js.py` escreve `dados.js`

As contagens medem a presença de palavras no título ou no resumo, e não o conteúdo dos trabalhos.

Priem, J., Piwowar, H., & Orr, R. (2022). OpenAlex: A fully-open index of scholarly works, authors, venues, institutions, and concepts. arXiv. https://doi.org/10.48550/arXiv.2205.01833
