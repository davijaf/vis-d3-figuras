// Figura da AF1 de VIS: onde a área de visualização põe a avaliação.
// Barras horizontais num eixo comum. O comprimento codifica o número de classificações
// (artigos por etiqueta) somadas por cenário (Lam et al., 2012, Tabela 3). A cor e a posição separam
// os dois grupos de cenários dos autores. O anel e a frase em itálico não vêm do
// artigo: marcam a leitura de quem fez a figura.
(function () {
  const D = window.DADOS;
  const raiz = d3.select("#figura");
  const dica = d3.select("#dica");

  const L = 760, mEsq = 262, mDir = 44, alturaLinha = 34, espBarra = 18;
  const altTitulo = 30, intervalo = 26, altEixo = 46;

  // Posições verticais: título do grupo, depois uma linha por cenário.
  let y = 0;
  const linhas = [], titulos = [];
  D.grupos.forEach((g, i) => {
    if (i > 0) y += intervalo;
    const soma = d3.sum(g.cenarios, (c) => c.total);
    titulos.push({ g, y, soma });
    y += altTitulo;
    g.cenarios.forEach((c) => { linhas.push({ c, g, y }); y += alturaLinha; });
  });
  const altPlot = y, A = altPlot + altEixo;

  const x = d3.scaleLinear().domain([0, 160]).range([mEsq, L - mDir]);

  const svg = raiz.append("svg")
    .attr("viewBox", `0 0 ${L} ${A}`)
    .attr("role", "img")
    .attr("aria-label", "Barras horizontais com o número de classificações (artigos por etiqueta) por cenário. " +
      "Processo: UWP 7, VDAR 26, CTV 9, CDA 9. Visualização: UP 75, UP e UE em conjunto 158, UE 27, VA 97.");

  // Trama para a barra da etiqueta conjunta (não divisível entre UP e UE).
  const trama = svg.append("defs").append("pattern")
    .attr("id", "trama").attr("class", "trama").attr("patternUnits", "userSpaceOnUse")
    .attr("width", 9).attr("height", 9).attr("patternTransform", "rotate(45)");
  trama.append("line").attr("x1", 0).attr("y1", 0).attr("x2", 0).attr("y2", 9);

  // Grade e eixo: recuados, sem linha de eixo.
  const marcas = [0, 40, 80, 120, 160];
  svg.append("g").attr("class", "grade").selectAll("line").data(marcas).join("line")
    .attr("x1", (d) => x(d)).attr("x2", (d) => x(d)).attr("y1", 0).attr("y2", altPlot);
  svg.append("g").attr("class", "eixo").attr("transform", `translate(0,${altPlot})`)
    .call(d3.axisBottom(x).tickValues(marcas).tickSize(0).tickPadding(8));
  svg.append("text").attr("class", "sec").attr("x", L - mDir).attr("y", A - 4)
    .attr("text-anchor", "end").attr("font-size", 12)
    .text("número de classificações: artigos por etiqueta (Tabela 3)");

  // Títulos dos grupos, com a soma do grupo.
  const gt = svg.append("g").selectAll("g").data(titulos).join("g")
    .attr("transform", (d) => `translate(0,${d.y + 18})`);
  gt.append("text").attr("class", "grupo").attr("x", 0)
    .text((d) => `${d.g.nome}: ${d.g.cenarios.filter((c) => !c.conjunta).length} cenários, ${d.soma} classificações`);

  // Caminho de barra com a ponta de dados arredondada e a base reta.
  function barra(x0, x1, yy, h, r) {
    r = Math.min(r, (x1 - x0) / 2, h / 2);
    return `M${x0},${yy}H${x1 - r}Q${x1},${yy} ${x1},${yy + r}V${yy + h - r}Q${x1},${yy + h} ${x1 - r},${yy + h}H${x0}Z`;
  }

  const gl = svg.append("g").selectAll("g").data(linhas).join("g")
    .attr("class", "linha").attr("transform", (d) => `translate(0,${d.y})`);

  gl.append("rect").attr("class", "fundo").attr("x", 0).attr("width", L).attr("height", alturaLinha);

  gl.append("text").attr("x", 0).attr("y", alturaLinha / 2).attr("dy", "0.35em")
    .each(function (d) {
      const t = d3.select(this);
      t.append("tspan").attr("font-weight", 650).text(d.c.sigla + "  ");
      t.append("tspan").attr("class", "sec").text(d.c.conjunta ? "usabilidade e eficácia (comum)" : d.c.nome);
    });

  const yb = (alturaLinha - espBarra) / 2;
  gl.append("path").attr("class", (d) => `barra ${d.g.id}`)
    .attr("d", (d) => barra(x(0), x(d.c.total), yb, espBarra, 4));
  gl.filter((d) => d.c.conjunta).append("path")
    .attr("d", (d) => barra(x(0), x(d.c.total), yb, espBarra, 4)).attr("fill", "url(#trama)");

  gl.append("text").attr("class", "valor sec")
    .attr("x", (d) => x(d.c.total) + (d.c.destaque ? 10 : 7))
    .attr("y", alturaLinha / 2).attr("dy", "0.35em").text((d) => d.c.total);

  // Destaque: anel à volta da barra e anotação, num canal diferente do dos dados.
  const dq = gl.filter((d) => d.c.destaque);
  dq.append("rect").attr("class", "anel")
    .attr("x", x(0) - 3).attr("y", yb - 3).attr("rx", 5)
    .attr("width", (d) => x(d.c.total) - x(0) + 6).attr("height", espBarra + 6);
  dq.each(function (d) {
    const g = d3.select(this), xi = x(d.c.total) + 36;
    const t = g.append("text").attr("class", "leitura").attr("x", xi).attr("y", alturaLinha / 2 - 9);
    quebra(D.leitura, 52).forEach((linha, i) => t.append("tspan").attr("x", xi).attr("dy", i ? "1.2em" : "0.35em").text(linha));
  });

  function quebra(texto, n) {
    const out = []; let atual = "";
    texto.split(" ").forEach((p) => {
      if ((atual + " " + p).trim().length > n) { out.push(atual); atual = p; } else atual = (atual + " " + p).trim();
    });
    if (atual) out.push(atual);
    return out;
  }

  // Camada de interação: alvo do tamanho da linha inteira, rato e teclado.
  function conteudo(d) {
    const c = d.c;
    const et = c.etiquetas.map((e) => `${e[0]}: ${e[1]}`).join("<br>");
    return `<b>${c.sigla}: ${c.nome}</b>${c.total} classificações, secção ${c.seccao}` +
      `<dl><dt>${c.conjunta ? "O que é" : "Pergunta do artigo (tradução livre)"}</dt><dd>${c.pergunta}</dd>` +
      `<dt>Métodos que o artigo dá como exemplo</dt><dd>${c.metodos}</dd>` +
      `<dt>Etiquetas da Tabela 3 (artigos)</dt><dd>${et}</dd>` +
      (c.nota ? `<dt>Nota</dt><dd>${c.nota}</dd>` : "") + `</dl>`;
  }
  function mostra(ev, d, el) {
    d3.select(el.parentNode).classed("ativa", true);
    dica.html(conteudo(d)).style("opacity", 1);
    const r = dica.node().getBoundingClientRect();
    let px, py;
    if (ev && ev.clientX !== undefined && ev.type !== "focus") { px = ev.clientX + 14; py = ev.clientY + 14; }
    else { const b = el.getBoundingClientRect(); px = b.left + b.width * 0.4; py = b.bottom + 4; }
    px = Math.min(px, window.innerWidth - r.width - 8);
    if (py + r.height > window.innerHeight - 8) py = Math.max(8, py - r.height - 28);
    dica.style("left", px + "px").style("top", py + "px");
  }
  function esconde(el) { d3.select(el.parentNode).classed("ativa", false); dica.style("opacity", 0); }

  gl.append("rect").attr("class", "alvo").attr("x", 0).attr("width", L).attr("height", alturaLinha)
    .attr("tabindex", 0)
    .attr("aria-label", (d) => `${d.c.sigla}, ${d.c.nome}: ${d.c.total} classificações`)
    .on("mousemove", function (ev, d) { mostra(ev, d, this); })
    .on("mouseleave", function () { esconde(this); })
    .on("focus", function (ev, d) { mostra(ev, d, this); })
    .on("blur", function () { esconde(this); });

  // Vista em tabela, com os mesmos números.
  const corpo = d3.select("#tabela tbody");
  D.grupos.forEach((g) => g.cenarios.forEach((c) => {
    const tr = corpo.append("tr");
    tr.append("td").text(g.id === "processo" ? "Processo" : "Visualização");
    tr.append("td").text(`${c.sigla}: ${c.nome}`);
    tr.append("td").text(c.etiquetas.map((e) => `${e[0]} (${e[1]})`).join("; "));
    tr.append("td").attr("class", "n").text(c.total);
  }));
})();
