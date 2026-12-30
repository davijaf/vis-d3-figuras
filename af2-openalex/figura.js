// Figura da AF2 de VIS, percurso A: quanto, onde e como entra a visualização na literatura sobre
// modelos de linguagem na educação (OpenAlex, 2023 a 2026). Três painéis, cada um com o seu eixo.
// As outras duas literaturas aparecem só como comparação.
(function () {
  const D = window.DADOS, dica = d3.select("#dica");
  const pt = (v, c) => v.toLocaleString("pt-PT", { minimumFractionDigits: c, maximumFractionDigits: c });
  const mil = (v) => v.toLocaleString("pt-PT").replace(/\./g, " ");
  const pc = (n, t) => (t ? 100 * n / t : 0);
  const fmt = (n, t) => `${pt(pc(n, t), 1)}% (${mil(n)} de ${mil(t)})`;
  const curta = (n, t) => `${pt(pc(n, t), 1)}% (${mil(n)})`;
  const centro = D.facetas.find((f) => f.id === D.centro);
  const outras = D.facetas.filter((f) => f.id !== D.centro);
  const termosVis = `<dt>Termos de visualização</dt><dd>${D.visualizacao}</dd>`;

  function barra(x0, x1, y, h) {
    const r = Math.min(4, (x1 - x0) / 2, h / 2);
    return `M${x0},${y}H${x1 - r}Q${x1},${y} ${x1},${y + r}V${y + h - r}Q${x1},${y + h} ${x1 - r},${y + h}H${x0}Z`;
  }
  function marca(g, i, cx, cy) {
    if (i === 0) g.append("circle").attr("class", "marca").attr("cx", cx).attr("cy", cy).attr("r", 5);
    else g.append("rect").attr("class", "marca").attr("x", cx - 4.5).attr("y", cy - 4.5).attr("width", 9).attr("height", 9);
  }
  function mostra(ev, html, el) {
    d3.select(el.parentNode).classed("ativa", true);
    dica.html(html).style("opacity", 1);
    const r = dica.node().getBoundingClientRect(), b = el.getBoundingClientRect();
    const rato = ev.type !== "focus";
    let px = rato ? ev.clientX + 14 : b.left + b.width * 0.4, py = rato ? ev.clientY + 14 : b.bottom + 4;
    px = Math.max(8, Math.min(px, window.innerWidth - r.width - 8));
    if (py + r.height > window.innerHeight - 8) py = Math.max(8, py - r.height - 28);
    dica.style("left", px + "px").style("top", py + "px");
  }
  function esconde(el) { d3.select(el.parentNode).classed("ativa", false); dica.style("opacity", 0); }

  const quanto = {
    titulo: "Quanto: parte dos trabalhos que refere visualização", marcas: [0, 5, 10, 15],
    eixo: "percentagem dos trabalhos de cada ano ou literatura",
    legenda: [["centro", "LLM na educação"], ["comparacao", "outras literaturas, para comparação"]],
    linhas: D.serie.map((s) => ({
      rotulo: s.ano + (s.ano === "2026" ? " (incompleto)" : ""), barras: [["centro", pc(s.n, s.total)]], valor: curta(s.n, s.total),
      dica: `<b>${s.ano}</b>${fmt(s.n, s.total)} trabalhos referem visualização, dashboards ou análise visual<dl><dt>Termos da literatura</dt><dd>${D.termos_base}</dd>${termosVis}</dl>`,
      tab: [[`ano ${s.ano}`, s.n, s.total, D.pedido_serie_vis]],
    })).concat([{ separador: "2023 a 2026, por literatura" }], D.facetas.map((f) => ({
      rotulo: f.curto, barras: [[f.id === D.centro ? "centro" : "comparacao", pc(f.com_vis, f.total)]], valor: curta(f.com_vis, f.total),
      dica: `<b>${f.nome}</b>${fmt(f.com_vis, f.total)} trabalhos referem visualização<dl><dt>Termos da literatura</dt><dd>${f.termos}</dd>${termosVis}</dl>`,
      tab: [[f.nome, f.com_vis, f.total, f.pedido_vis]],
    }))),
  };

  const tipos = D.tipos.concat(D.tipos_sem.total > 0 ? [{ nome: "outro ou sem tipo", ...D.tipos_sem }] : []);
  const onde = {
    titulo: "Onde: tipo da fonte principal, LLM na educação", marcas: [0, 10, 20, 30, 40, 50],
    eixo: "percentagem dos trabalhos de cada conjunto",
    legenda: [["centro", `com visualização (${mil(D.com_vis_base)})`], ["comparacao", `todos (${mil(D.total_base)})`]],
    linhas: tipos.map((t) => ({
      rotulo: t.nome, barras: [["centro", pc(t.n, D.com_vis_base)], ["comparacao", pc(t.total, D.total_base)]],
      valor: `${pt(pc(t.n, D.com_vis_base), 1)}% e ${pt(pc(t.total, D.total_base), 1)}%`,
      dica: `<b>${t.nome}</b>Com visualização: ${fmt(t.n, D.com_vis_base)}<br>Todos: ${fmt(t.total, D.total_base)}<dl><dt>Termos da literatura</dt><dd>${D.termos_base}</dd>${termosVis}</dl>`,
      tab: [[`${t.nome}, com visualização`, t.n, D.com_vis_base, D.pedido_tipos_vis], [`${t.nome}, todos`, t.total, D.total_base, D.pedido_tipos_base]],
    })),
  };

  const como = {
    titulo: "Como: subáreas referidas junto com a visualização", marcas: [0, 5, 10, 15],
    eixo: "percentagem dos trabalhos com visualização de cada literatura",
    legenda: [["centro", centro.curto]].concat(outras.map((f, i) => [i === 0 ? "circulo" : "quadrado", f.curto])),
    linhas: centro.celulas.map((c, j) => {
      const todas = [centro, ...outras].map((f) => [f, f.celulas[j]]);
      return {
        rotulo: c.nome, barras: [["centro", pc(c.n, centro.com_vis)]], valor: curta(c.n, centro.com_vis),
        marcas: outras.map((f) => pc(f.celulas[j].n, f.com_vis)),
        dica: `<b>${c.nome}</b>` + todas.map(([f, x]) => `${f.curto}: ${fmt(x.n, f.com_vis)}` +
          (x.precisao ? `; certos na amostra: ${x.precisao[0]} de ${x.precisao[1]}` : "; precisão não medida")).join("<br>") +
          `<dl><dt>Termos da subárea</dt><dd>${c.termos}</dd></dl>`,
        tab: todas.map(([f, x]) => [`${c.nome}, ${f.curto}`, x.n, f.com_vis, x.pedido]),
      };
    }),
  };

  const estreito = document.getElementById("figura").clientWidth < 600;
  const L = estreito ? 480 : 760, mEsq = estreito ? 190 : 214, mDir = 108;
  const corpo = d3.select("#tabela tbody");
  [quanto, onde, como].forEach((P) => {
    const sec = d3.select("#figura").append("section");
    sec.append("h2").text(P.titulo);
    const leg = sec.append("ul").attr("class", "legenda");
    P.legenda.forEach(([tipo, texto]) => {
      const li = leg.append("li"), s = li.append("svg").attr("viewBox", "0 0 26 12");
      if (tipo === "circulo") marca(s, 0, 13, 6);
      else if (tipo === "quadrado") marca(s, 1, 13, 6);
      else s.append("rect").attr("class", "barra " + tipo).attr("width", 24).attr("height", 12).attr("rx", 3);
      li.append("span").text(texto);
    });

    let y = 0;
    const pos = P.linhas.map((l) => { const h = l.separador ? 34 : l.barras.length > 1 ? 38 : 30, p = { ...l, y, h }; y += h; return p; });
    const alt = y, max = P.marcas[P.marcas.length - 1];
    const x = d3.scaleLinear().domain([0, max]).range([mEsq, L - mDir]);
    const svg = sec.append("svg").attr("viewBox", `0 0 ${L} ${alt + 46}`).attr("role", "group").attr("aria-label", P.titulo);
    svg.append("g").attr("class", "grade").selectAll("line").data(P.marcas).join("line")
      .attr("x1", x).attr("x2", x).attr("y1", 0).attr("y2", alt);
    svg.append("g").attr("class", "eixo").attr("transform", `translate(0,${alt})`)
      .call(d3.axisBottom(x).tickValues(P.marcas).tickSize(0).tickPadding(8).tickFormat((d) => d + "%"));
    svg.append("text").attr("class", "sec").attr("x", L - mDir).attr("y", alt + 42).attr("text-anchor", "end").attr("font-size", 12).text(P.eixo);

    pos.forEach((l) => {
      const g = svg.append("g").attr("class", "linha").attr("transform", `translate(0,${l.y})`);
      if (l.separador) { g.append("text").attr("class", "grupo").attr("x", 0).attr("y", 23).text(l.separador); return; }
      g.append("rect").attr("class", "fundo").attr("width", L).attr("height", l.h);
      g.append("text").attr("x", 0).attr("y", l.h / 2).attr("dy", "0.35em").text(l.rotulo);
      const hb = l.barras.length > 1 ? 13 : 16, topo = (l.h - hb * l.barras.length - 2 * (l.barras.length - 1)) / 2;
      l.barras.forEach(([classe, v], i) => {
        if (v > 0) g.append("path").attr("class", "barra " + classe).attr("d", barra(x(0), Math.max(x(v), x(0) + 2), topo + i * (hb + 2), hb));
      });
      (l.marcas || []).forEach((v, i) => marca(g, i, x(v), l.h / 2));
      const fim = Math.max(...l.barras.map((b) => b[1]), ...(l.marcas || []));
      g.append("text").attr("class", "valor sec").attr("x", (l.marcas ? L - mDir : x(fim)) + 9).attr("y", l.h / 2).attr("dy", "0.35em").text(l.valor);
      g.append("rect").attr("class", "alvo").attr("width", L).attr("height", l.h).attr("tabindex", 0).attr("role", "img")
        .attr("aria-label", `${l.rotulo}: ${l.tab.map(([nome, n, t]) => `${nome}, ${fmt(n, t)}`).join("; ")}`)
        .on("mousemove focus", function (ev) { mostra(ev, l.dica, this); })
        .on("mouseleave blur", function () { esconde(this); });
      l.tab.forEach(([nome, n, t, pedido]) => {
        const tr = corpo.append("tr");
        tr.append("td").text(P.titulo.split(":")[0]); tr.append("td").text(nome);
        tr.append("td").attr("class", "n").text(mil(n)); tr.append("td").attr("class", "n").text(mil(t));
        tr.append("td").attr("class", "n").text(pt(pc(n, t), 1) + "%");
        tr.append("td").append("a").attr("href", pedido).text("pedido");
      });
    });
  });

  d3.select("#h-parte").text(pt(pc(centro.com_vis, centro.total), 1) + "%");
  d3.select("#fontes").text(D.fontes.map((f) => `${f.nome} (${mil(f.n)})`).join("; "));
  d3.select("#data").text(D.extraido_em);
})();
