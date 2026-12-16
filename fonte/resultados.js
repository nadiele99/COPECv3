/* Dados de exemplo dos resultados, usados pelas páginas resultado-<fase>.html. No projeto real isso vem da API.
   Nomes, números e notas são fictícios, gerados aqui com sorteio fixo (sempre os mesmos a cada abertura).

   Como funciona o resultado por notas (mesmo fluxo do sistema atual):
   - Na inscrição, o candidato informa a média de cada disciplina pedida no edital.
   - Pré-avaliação: lista com as notas como foram informadas, ainda sem conferência.
   - Resultado preliminar: notas conferidas com o histórico escolar enviado; algumas mudam e
     quem não comprovou sai da classificação (com o motivo). Abre prazo de recurso.
   - Resultado final: depois dos recursos. É a classificação que vale.
   Nota final = soma das médias. Empate: fica à frente quem tem mais idade.

   Cada publicação é um evento do processo e tem a própria página. Pode haver mais de uma do mesmo tipo
   (ex.: um resultado preliminar retificado para corrigir erros); cada uma tem id próprio.
   Formato entregue em window.COPEC_RESULTADOS[<id do processo>]:
   { phases:[{key (id da publicação), type ("pre"|"preliminar"|"final"), label, date, text}], groups:[{city, place, courses:[{id, name, vagas, vagasPcd, disc:[nomes curtos],
     rows:{<id da publicação>:[{num, name, birth:"dd/mm/aaaa", pcd, notes:[...]}]}, out:{<id da publicação>:[{num, name, reason}]}}]}] }
   A página só ordena e numera: a classificação não vem pronta. */
(() => {
  // Sorteio fixo (mulberry32): mesma semente, mesmos candidatos
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const rand = rng(2026);
  const pick = a => a[Math.floor(rand() * a.length)];
  const pad = (n, s = 2) => String(n).padStart(s, "0");
  const round2 = n => Math.round(n * 100) / 100;

  const FIRST = ["Ana Clara","Gabriela","Maria José","Ariana","Andréa","Francilene","Enivaldo","Munik","Gisele","Janete","Raíssa","Rebeca","Lorena","Ivonilde","Kamila","Elinara","Jéssica","Lucas","Dina","Dandara","Jozenilda","Carlos","Pedro Henrique","João Victor","Marcos","Thiago","Rafael","Sabrina","Luana","Tainá","Iara","Railson","Wanderson","Kleber","Edilene","Rosilene","Francisco","Antônio","Raimunda","Benedita","Josué","Moisés","Larissa","Bruna","Vitória","Kauã","Davi","Samara","Nayara","Cleiton"];
  const LAST = ["Pinheiro","da Silva","Miranda","Barbosa","Andrade","Moreira","Freitas","Lima","Dantas","Bandeira","Araújo","Macedo","Almeida","Lucas","Neves","Castro","Lisboa","Souza","Ferreira","Batista","Cardoso","Gomes","Ribeiro","Monteiro","Tavares","Brito","Sarom","Garcia","Nogueira","Cavalcante","Mendonça","Pereira","Bentes","Tupinambá","Maciel","Picanço"];
  const name = () => { const a = pick(LAST); let b = pick(LAST); while (b === a) b = pick(LAST); return `${pick(FIRST)} ${a} ${b}`; };
  const birth = () => `${pad(1 + Math.floor(rand() * 28))}/${pad(1 + Math.floor(rand() * 12))}/${1966 + Math.floor(rand() * 42)}`;
  // Nota informada: maioria entre 7 e 10, às vezes redonda, às vezes com centésimos (como no histórico)
  const note = () => rand() < .45 ? Math.min(10, 6 + Math.round(rand() * 8) / 2) : round2(6.5 + rand() * 3.5);

  const REASONS = ["Histórico escolar não enviado","Documento ilegível","Notas do histórico diferentes das informadas, sem comprovação"];
  let seq = 10200;

  // Monta um curso: candidatos inscritos (pré), conferência (preliminar) e recursos (final)
  const course = (id, nm, vagas, disc, total, extra = []) => {
    const people = [];
    for (let i = 0; i < total; i++) people.push({num: `CETAM-2026-${pad(seq += 3 + Math.floor(rand() * 40), 5)}`, name: name(), birth: birth(), pcd: rand() < .08, notes: disc.map(note)});
    extra.forEach(p => people.splice(Math.floor(rand() * people.length), 0, p));

    const pre = people.map(p => ({...p, notes: [...(p.declared || p.notes)]}));
    const preliminar = [], outPre = [], final = [], outFinal = [];
    people.forEach(p => {
      const r = rand();
      if (p.fixed) { preliminar.push({...p, notes: p.fixed.preliminar}); final.push({...p, notes: p.fixed.final}); return; }
      if (r < .07) {
        // Não comprovou: sai no preliminar; metade volta depois do recurso (documento reenviado legível)
        const reason = pick(REASONS);
        outPre.push({num: p.num, name: p.name, reason});
        if (reason === "Documento ilegível" || rand() < .4) final.push({...p}); else outFinal.push({num: p.num, name: p.name, reason});
      } else if (r < .27) {
        // Conferência baixou alguma nota; às vezes o recurso devolve a nota informada
        const fixed = p.notes.map(n => rand() < .6 ? round2(Math.max(5, n - (.25 + Math.floor(rand() * 6) * .25))) : n);
        preliminar.push({...p, notes: fixed});
        final.push({...p, notes: rand() < .35 ? p.notes : fixed});
      } else { preliminar.push({...p}); final.push({...p}); }
    });
    // A lista mostra só o que a fase publica: tira os campos de apoio do sorteio
    const clean = l => l.map(({num, name, birth, pcd, notes}) => ({num, name, birth, pcd, notes}));
    // Preliminar retificado: corrige erro de digitação em algumas notas do primeiro preliminar
    const preliminar2 = preliminar.map(x => !x.fixed && rand() < .06 ? {...x, notes: x.notes.map(n => round2(Math.min(10, n + .5)))} : x);
    return {id, name: nm, vagas, vagasPcd: Math.max(1, Math.round(vagas * .05)), disc,
      rows: {pre: clean(pre), "preliminar-1": clean(preliminar), "preliminar-2": clean(preliminar2), final: clean(final)},
      out: {pre: [], "preliminar-1": outPre, "preliminar-2": outPre, final: outFinal}};
  };

  // Inscrição de exemplo da conta do protótipo (sessao.js: CETAM-2026-11542, Técnico em Informática).
  // Conferência baixou a nota de Matemática no preliminar e o recurso devolveu no final.
  const maria = {num: "CETAM-2026-11542", name: "Maria da Silva Souza", birth: "05/03/1990", pcd: false,
    notes: [9.2, 8.75], declared: [9.2, 8.75], fixed: {preliminar: [9.2, 7.75], final: [9.2, 8.75]}};

  const PT_MAT = ["L. Portuguesa", "Matemática"];
  window.COPEC_RESULTADOS = {
    "cetam-2026-1": {
      phases: [
        {key: "pre", type: "pre", label: "Pré-avaliação", date: "28/11/2025",
          text: "Notas como cada candidato informou na inscrição, antes da conferência dos documentos. A classificação ainda pode mudar."},
        {key: "preliminar-1", type: "preliminar", label: "Resultado preliminar", date: "19/12/2025",
          text: "Notas conferidas com o histórico escolar enviado. Substituído pelo resultado preliminar retificado de 20/12/2025."},
        {key: "preliminar-2", type: "preliminar", label: "Resultado preliminar retificado", date: "20/12/2025",
          text: "Corrige notas digitadas com erro no resultado preliminar de 19/12/2025. Quem não concordar pode entrar com recurso até 22/12/2025."},
        {key: "final", type: "final", label: "Resultado final", date: "12/01/2026",
          text: "Resultado depois dos recursos. É esta classificação que vale para a matrícula."}
      ],
      groups: [
        {city: "Manaus", place: "Escola Técnica Rio Negro", courses: [
          course("ti-rn-noite", "Técnico em Informática · Noturno", 30, PT_MAT, 37, [maria]),
          course("enf-rn-manha", "Técnico em Enfermagem · Matutino", 25, ["L. Portuguesa", "Matemática", "Ciências"], 31)
        ]},
        {city: "Manaus", place: "Escola Técnica Ponta Negra", courses: [
          course("log-pn-tarde", "Técnico em Logística · Vespertino", 20, PT_MAT, 26),
          course("conf-pn-noite", "Técnico em Confeitaria · Noturno", 20, PT_MAT, 23)
        ]},
        {city: "Itacoatiara", place: "Escola Técnica de Itacoatiara", courses: [
          course("enf-ita-noite", "Técnico em Enfermagem · Noturno", 20, ["L. Portuguesa", "Matemática", "Ciências"], 22)
        ]},
        {city: "Parintins", place: "Escola Técnica de Parintins", courses: [
          course("ti-pin-tarde", "Técnico em Informática · Vespertino", 20, PT_MAT, 16)
        ]}
      ]
    }
  };
})();
