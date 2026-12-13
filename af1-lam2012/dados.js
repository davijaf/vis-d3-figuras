// Dados da figura. Fonte única: Lam, Bertini, Isenberg, Plaisant e Carpendale (2012),
// Tabela 3 (apêndice A): etiquetas de codificação, número de artigos classificados
// e cenário final. As somas por cenário foram calculadas a partir da coluna "Total";
// o artigo não as apresenta. A tabela conta artigos por etiqueta e um artigo pode ter
// mais de uma, por isso as somas contam classificações, e não artigos distintos.
// As etiquetas 16 e 17 não entram: os autores não as incluem nos cenários.
// "pergunta" é uma tradução livre de uma das perguntas de exemplo da secção indicada;
// "metodos" traduz os títulos dos métodos dados como exemplo nessa secção.
window.DADOS = {
  fonte: "Lam et al. (2012), Tabela 3",
  grupos: [
    {
      id: "processo",
      nome: "Avaliar o processo que a visualização apoia",
      cenarios: [
        { sigla: "UWP", nome: "Ambientes e práticas de trabalho", total: 7, seccao: "6.1",
          etiquetas: [["1. Fluxo e práticas de trabalho", 7]],
          pergunta: "Em que contexto e em que tarefas do dia a dia vai a visualização ser usada?",
          metodos: "observação de campo; entrevistas; observação em laboratório" },
        { sigla: "VDAR", nome: "Análise visual de dados e raciocínio", total: 26, seccao: "6.2",
          etiquetas: [["2. Análise de dados", 13], ["3. Tomada de decisão", 7], ["4. Gestão do conhecimento", 3], ["5. Descoberta de conhecimento", 3]],
          pergunta: "Como apoia a ferramenta a exploração dos dados, a geração de hipóteses e a tomada de decisão?",
          metodos: "estudos de caso; observação em laboratório e entrevistas; experiência controlada",
          destaque: true },
        { sigla: "CTV", nome: "Comunicação através da visualização", total: 9, seccao: "6.3",
          etiquetas: [["6. Comunicação, aprendizagem, ensino, publicação", 5], ["7. Aquisição casual de informação", 4]],
          pergunta: "As pessoas aprendem melhor ou mais depressa com a visualização?",
          metodos: "experiências controladas; observação de campo e entrevistas" },
        { sigla: "CDA", nome: "Análise colaborativa de dados", total: 9, seccao: "6.4",
          etiquetas: [["8. Colaboração", 9]],
          pergunta: "A ferramenta apoia de forma eficaz a análise de dados em grupo?",
          metodos: "avaliação heurística; análise de registos; observação de campo ou em laboratório" }
      ]
    },
    {
      id: "visualizacao",
      nome: "Avaliar a visualização em si",
      cenarios: [
        { sigla: "UP", nome: "Desempenho do utilizador", total: 75, seccao: "6.5",
          etiquetas: [["9. Operação analítica de visualização", 13], ["10. Perceção e cognição", 62]],
          pergunta: "Como se compara uma técnica com outra, medida pelo desempenho humano (tempo e erro)?",
          metodos: "experiências controladas; registos de utilização no terreno",
          nota: "Na etiqueta 10, as quatro fontes somam 59 e o total impresso é 62. Uso o total impresso." },
        { sigla: "UP e UE", nome: "Usabilidade e eficácia (etiqueta comum aos dois)", total: 158, seccao: "6.5 e 6.6",
          etiquetas: [["11. Usabilidade e eficácia", 158]],
          pergunta: "Etiqueta que os autores atribuem a UP e UE em conjunto. A tabela não a divide, e a figura também não.",
          metodos: "os dos cenários UP e UE",
          conjunta: true },
        { sigla: "UE", nome: "Experiência do utilizador", total: 27, seccao: "6.6",
          etiquetas: [["12. Uso potencial", 22], ["13. Adoção", 5]],
          pergunta: "O que pensam os utilizadores a quem se destina a visualização?",
          metodos: "avaliação informal; teste de usabilidade; observação de campo; questionário em laboratório" },
        { sigla: "VA", nome: "Algoritmos de visualização", total: 97, seccao: "6.7",
          etiquetas: [["14. Desempenho do algoritmo", 69], ["15. Qualidade do algoritmo", 28]],
          pergunta: "Que algoritmo mostra melhor os padrões de interesse?",
          metodos: "avaliação da qualidade da visualização; desempenho algorítmico" }
      ]
    }
  ],
  // Anotação que não vem do artigo: é a leitura do Davi, autor da figura.
  leitura: "Leitura minha: é aqui que cai a pergunta da minha tese, se uma interface de auditoria ajuda quem revê as decisões de um agente LLM."
};
