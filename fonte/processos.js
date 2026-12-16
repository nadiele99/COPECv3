/* Dados de exemplo dos processos, compartilhados pela home e pela página do processo.
   No projeto real isso vem da API. Status da Copec (phase), mesmos nomes do site atual:
   aberto (inscrições abertas) → andamento (resultados e recursos) → fechado (resultado final homologado) → antigo (arquivado, só consulta).
   events: [data, título, "open"|"closed", tipo do ícone, link opcional]; files: [data, nome]. Sempre do mais recente para o mais antigo. */
window.COPEC = {
  // "Hoje" fixo do protótipo, para os prazos baterem com os dados de exemplo
  today: new Date(2026, 11, 4),
  phases: [["aberto","Aberto"],["andamento","Em andamento"],["fechado","Fechado"],["antigo","Antigo"]],
  procs: [
    {
      id:"pss-manaquiri", phase:"aberto", org:"PMM", orgName:"Prefeitura Municipal de Manaquiri · SEMEDE", city:"Manaquiri",
      title:"Processo Seletivo Simplificado nº 001/2026 · SEMEDE", type:"Processo seletivo simplificado",
      published:"2026-11-20", start:"2026-11-24", end:"2026-12-08", fee:"R$ 50,00", spots:"128", level:"Médio e superior",
      about:"A Prefeitura Municipal de Manaquiri, por meio da Secretaria Municipal de Educação, torna pública a abertura de inscrições para o processo seletivo simplificado de contratação temporária de profissionais para as unidades da rede pública municipal de ensino de Manaquiri/AM.",
      roles:["Professor de Educação Infantil","Professor de Ensino Fundamental I e II","Pedagogo","Apoio Administrativo Educacional","Merendeira e Auxiliar de Serviços Gerais"],
      reqs:["Escolaridade exigida para o cargo, comprovada na análise documental","Ter 18 anos completos na data da contratação","Estar em dia com as obrigações eleitorais e militares"],
      steps:[["24/11","Abertura das inscrições"],["08/12","Fim das inscrições"],["15/12","Relação de inscritos com pontuação"],["22/12","Resultado preliminar da análise documental"],["12/01","Resultado final"]],
      events:[["03/12/2026","Retificação nº 02 do edital publicada","open","pdf"],["24/11/2026","Link de inscrição","open","link"],["24/11/2026","Reimpressão do formulário/comprovante de inscrição","open","print"],["24/11/2026","Solicitação de isenção da taxa","closed","link"]],
      files:[["03/12/2026","Retificação nº 02 · Edital de Processo Seletivo Simplificado"],["27/11/2026","Retificação nº 01 · Edital de Processo Seletivo Simplificado"],["20/11/2026","Edital de abertura · SEMEDE"],["20/11/2026","Anexo I · Quadro de vagas por cargo"],["20/11/2026","Anexo II · Tabela de pontuação de títulos"],["20/11/2026","Anexo III · Modelo de declaração"]],
      contact:"pssmanaquiri@cetam.am.gov.br"
    },
    {
      id:"cetam-cursos", phase:"aberto", org:"CETAM", orgName:"Centro de Educação Tecnológica do Amazonas", city:"Manaus e interior",
      title:"Cursos Técnicos e Especializações Técnicas · 1º semestre de 2027", type:"Cursos",
      published:"2026-11-28", start:"2026-12-01", end:"2026-12-18", fee:"Gratuito", spots:"2.400", level:"Ensino médio",
      about:"O Governo do Estado do Amazonas, por intermédio do CETAM, torna público o processo seletivo para cursos técnicos e especializações técnicas. Leia o edital para saber mais sobre os cursos, datas e prazos disponíveis também no cronograma do processo.",
      roles:["Técnico em Enfermagem","Técnico em Informática","Técnico em Administração","Técnico em Segurança do Trabalho","Especialização Técnica em Enfermagem do Trabalho"],
      reqs:["Ensino médio concluído ou em curso, conforme o curso escolhido","Inscrição exclusivamente pela internet"],
      steps:[["01/12","Abertura das inscrições"],["18/12","Fim das inscrições"],["11/01","Prova objetiva"],["13/01","Gabarito preliminar"],["30/01","Resultado final"]],
      events:[["01/12/2026","Link de inscrição","open","link"],["01/12/2026","Consulta de cursos e vagas por município","open","link"]],
      files:[["28/11/2026","Edital de abertura"],["28/11/2026","Quadro de cursos e vagas por município"],["28/11/2026","Anexo · Conteúdo programático da prova"]],
      contact:"processoseletivocetam@cetam.am.gov.br"
    },
    {
      id:"seduc-diretores", phase:"aberto", org:"SEDUC", orgName:"Secretaria de Estado de Educação e Desporto", city:"Capital e interior",
      title:"PSS para Diretores e Administradores Escolares · Capital e Interior", type:"Processo seletivo simplificado",
      published:"2026-11-10", start:"2026-11-12", end:"2026-12-05", fee:"R$ 60,00", spots:"350", level:"Superior",
      about:"Processo seletivo simplificado para a função de novos diretores e administradores escolares da SEDUC/AM, com análise de títulos e entrevista.",
      roles:["Diretor Escolar","Administrador Escolar"],
      reqs:["Licenciatura plena","Experiência mínima de 3 anos na educação básica","Ser servidor efetivo da SEDUC/AM"],
      steps:[["12/11","Abertura das inscrições"],["05/12","Fim das inscrições"],["12/12","Resultado preliminar"],["19/12","Entrevistas"],["09/01","Resultado final"]],
      events:[["20/11/2026","Retificação nº 01 publicada","open","pdf"],["12/11/2026","Link de inscrição","open","link"],["12/11/2026","Reimpressão do comprovante de inscrição","open","print"],["12/11/2026","Solicitação de isenção da taxa","closed","link"]],
      files:[["20/11/2026","Retificação nº 01"],["10/11/2026","Edital de abertura"],["10/11/2026","Anexo I · Modelo de currículo"],["10/11/2026","Anexo II · Roteiro da entrevista"]],
      contact:"pssdiretores@cetam.am.gov.br"
    },
    {
      id:"seduc-indigena", phase:"aberto", org:"SEDUC", orgName:"Secretaria de Estado de Educação e Desporto", city:"Interior · área indígena",
      title:"PSS Interior · Área Indígena · Edital nº 003/2026", type:"Processo seletivo simplificado",
      published:"2026-12-02", start:"2026-12-03", end:"2027-01-10", fee:"Isento", spots:"420", level:"Médio e superior", exemption:true,
      about:"Processo seletivo simplificado para contratação temporária de professores para escolas indígenas da rede estadual no interior do Amazonas.",
      roles:["Professor Indígena · Ensino Fundamental","Professor Indígena · Ensino Médio","Professor de Língua Indígena"],
      reqs:["Pertencer à etnia da comunidade atendida","Escolaridade exigida para o cargo","Declaração da comunidade indígena"],
      steps:[["03/12","Abertura das inscrições"],["10/01","Fim das inscrições"],["24/01","Resultado preliminar"],["07/02","Resultado final"]],
      events:[["03/12/2026","Link de inscrição","open","link"]],
      files:[["02/12/2026","Edital nº 003/2026"],["02/12/2026","Anexo · Modelo de declaração da comunidade indígena"]],
      contact:"pssindigena@cetam.am.gov.br"
    },
    {
      id:"pss-tefe", phase:"aberto", org:"PMT", orgName:"Prefeitura Municipal de Tefé · SEMSA", city:"Tefé",
      title:"Processo Seletivo Simplificado nº 003/2026 · Saúde", type:"Processo seletivo simplificado",
      published:"2026-11-25", start:"2026-11-28", end:"2026-12-12", fee:"R$ 50,00", spots:"74", level:"Médio, técnico e superior",
      about:"Processo seletivo simplificado para contratação temporária de profissionais para as unidades de saúde do município de Tefé/AM.",
      roles:["Enfermeiro","Técnico em Enfermagem","Farmacêutico","Agente de Endemias"],
      reqs:["Escolaridade e registro no conselho de classe, quando exigido","Ter 18 anos completos na data da contratação"],
      steps:[["28/11","Abertura das inscrições"],["12/12","Fim das inscrições"],["19/12","Resultado preliminar da análise curricular"],["09/01","Resultado final"]],
      events:[["28/11/2026","Link de inscrição","open","link"],["28/11/2026","Reimpressão do comprovante de inscrição","open","print"]],
      files:[["25/11/2026","Edital de abertura · SEMSA Tefé"],["25/11/2026","Anexo I · Quadro de vagas"]],
      contact:"psstefe@cetam.am.gov.br"
    },
    {
      id:"pss-parintins", phase:"aberto", org:"PMP", orgName:"Prefeitura Municipal de Parintins · SEMED", city:"Parintins",
      title:"Processo Seletivo Simplificado nº 001/2026 · Educação", type:"Processo seletivo simplificado",
      published:"2026-11-27", start:"2026-12-01", end:"2026-12-15", fee:"R$ 40,00", spots:"96", level:"Médio e superior",
      about:"Processo seletivo simplificado para contratação temporária de professores e apoio escolar para a rede municipal de ensino de Parintins/AM.",
      roles:["Professor de Educação Infantil","Professor de Ensino Fundamental","Auxiliar de Sala","Merendeira"],
      reqs:["Escolaridade exigida para o cargo","Ter 18 anos completos na data da contratação"],
      steps:[["01/12","Abertura das inscrições"],["15/12","Fim das inscrições"],["22/12","Resultado preliminar"],["12/01","Resultado final"]],
      events:[["01/12/2026","Link de inscrição","open","link"]],
      files:[["27/11/2026","Edital de abertura · SEMED Parintins"],["27/11/2026","Anexo I · Quadro de vagas"]],
      contact:"pssparintins@cetam.am.gov.br"
    },
    {
      id:"cetam-fic", phase:"aberto", org:"CETAM", orgName:"Centro de Educação Tecnológica do Amazonas", city:"Manaus e interior",
      title:"Cursos de Qualificação Profissional · Dezembro de 2026", type:"Cursos",
      published:"2026-12-01", start:"2026-12-02", end:"2026-12-20", fee:"Gratuito", spots:"1.200", level:"Fundamental",
      about:"Cursos rápidos de qualificação profissional, gratuitos, em Manaus e no interior. Leia o edital para ver os cursos, as turmas e os pré-requisitos de cada um.",
      roles:["Assistente Administrativo","Eletricista Instalador Predial","Cuidador de Idosos","Operador de Computador"],
      reqs:["Ter 16 anos completos","Ensino fundamental, conforme o curso"],
      steps:[["02/12","Abertura das inscrições"],["20/12","Fim das inscrições"],["06/01","Resultado do sorteio das vagas"],["12/01","Início das aulas"]],
      events:[["02/12/2026","Link de inscrição","open","link"]],
      files:[["01/12/2026","Edital de abertura"],["01/12/2026","Quadro de cursos e turmas"]],
      contact:"processoseletivocetam@cetam.am.gov.br"
    },
    {
      id:"pss-itacoatiara", phase:"andamento", org:"PMI", orgName:"Prefeitura Municipal de Itacoatiara · SEMSA", city:"Itacoatiara",
      title:"Processo Seletivo Simplificado nº 002/2026 · Saúde", type:"Processo seletivo simplificado",
      published:"2026-10-01", start:"2026-10-06", end:"2026-10-27", fee:"R$ 50,00", spots:"96", level:"Médio, técnico e superior",
      about:"Processo seletivo simplificado para contratação temporária de profissionais de saúde para as unidades básicas e o hospital regional de Itacoatiara/AM, com análise curricular e de títulos.",
      roles:["Enfermeiro","Técnico em Enfermagem","Agente Comunitário de Saúde","Fisioterapeuta"],
      reqs:["Registro ativo no conselho de classe, quando exigido","Escolaridade exigida para o cargo"],
      steps:[["06/10","Abertura das inscrições"],["27/10","Fim das inscrições"],["18/11","Relação de inscritos com pontuação"],["02/12","Resultado preliminar da análise documental"],["03/12","Recursos contra o resultado preliminar"],["09/12","Resposta dos recursos"],["14/12","Resultado final"],["16/12","Homologação do resultado final"]],
      events:[["03/12/2026","Entrada de recurso contra o resultado preliminar da análise documental","open","link"],["02/12/2026","Resultado preliminar da análise documental","open","pdf"],["18/11/2026","Relação de inscritos com pontuação autodeclarada","open","pdf"],["06/10/2026","Link de inscrição","closed","link"],["06/10/2026","Reimpressão do formulário/comprovante de inscrição","open","print"]],
      files:[["18/11/2026","Quantitativo de inscritos"],["18/11/2026","Relação de inscrições canceladas"],["20/10/2026","Retificação nº 02 · Edital de Processo Seletivo Simplificado"],["13/10/2026","Retificação nº 01 · Edital de Processo Seletivo Simplificado"],["01/10/2026","Edital de abertura · SEMSA"]],
      contact:"pssitacoatiara@cetam.am.gov.br"
    },
    {
      id:"cetam-2026-1", phase:"fechado", org:"CETAM", orgName:"Centro de Educação Tecnológica do Amazonas", city:"Manaus e interior",
      title:"Cursos Técnicos e Especializações · 1º semestre de 2026", type:"Cursos",
      published:"2025-10-20", start:"2025-10-27", end:"2025-11-21", fee:"Gratuito", spots:"2.200", level:"Ensino médio",
      about:"Processo seletivo para cursos técnicos e especializações técnicas do CETAM no 1º semestre de 2026, por análise das notas de Língua Portuguesa e Matemática (e Ciências, nos cursos da saúde) informadas na inscrição e conferidas com o histórico escolar. Resultado final homologado.",
      roles:["Técnico em Enfermagem","Técnico em Informática","Técnico em Logística","Especialização em Enfermagem do Trabalho"],
      reqs:["Ensino médio concluído ou em curso, conforme o curso escolhido"],
      steps:[["27/10","Abertura das inscrições"],["21/11","Fim das inscrições"],["28/11","Pré-avaliação das notas informadas"],["19/12","Resultado preliminar"],["22/12","Recursos contra o resultado preliminar"],["12/01","Resultado final"],["20/01","Homologação"]],
      events:[["20/01/2026","Homologação do resultado final","open","pdf"],["12/01/2026","Resultado final","open","link","resultado-final.html?pub=final#cetam-2026-1"],["22/12/2025","Entrada de recurso contra o resultado preliminar","closed","link"],["20/12/2025","Resultado preliminar retificado","open","link","resultado-preliminar.html?pub=preliminar-2#cetam-2026-1"],["19/12/2025","Resultado preliminar","open","link","resultado-preliminar.html?pub=preliminar-1#cetam-2026-1"],["28/11/2025","Pré-avaliação das notas informadas","open","link","resultado-pre-avaliacao.html?pub=pre#cetam-2026-1"],["27/10/2025","Link de inscrição","closed","link"]],
      files:[["20/01/2026","Homologação do resultado final"],["12/01/2026","Resultado final por curso e município"],["20/12/2025","Resultado preliminar retificado por curso e município"],["19/12/2025","Resultado preliminar por curso e município"],["28/11/2025","Pré-avaliação das notas informadas"],["24/11/2025","Relação de inscritos por município"],["03/11/2025","Retificação nº 01"],["20/10/2025","Edital de abertura"]],
      contact:"processoseletivocetam@cetam.am.gov.br"
    },
    {
      id:"seduc-diretores-2025", phase:"fechado", org:"SEDUC", orgName:"Secretaria de Estado de Educação e Desporto", city:"Capital e interior",
      title:"PSS 2025 · Diretores e Administradores Escolares", type:"Processo seletivo simplificado",
      published:"2025-03-10", start:"2025-03-12", end:"2025-04-02", fee:"R$ 60,00", spots:"300", level:"Superior",
      about:"Processo seletivo simplificado de 2025 para diretores e administradores escolares da SEDUC/AM, com análise de títulos e entrevista. Resultado final homologado.",
      roles:["Diretor Escolar","Administrador Escolar"],
      reqs:["Licenciatura plena","Experiência mínima de 3 anos na educação básica"],
      steps:[["12/03","Abertura das inscrições"],["02/04","Fim das inscrições"],["22/04","Resultado preliminar"],["05/05","Entrevistas"],["26/05","Resultado final"],["02/06","Homologação"]],
      events:[["02/06/2025","Homologação do resultado final","open","pdf"],["26/05/2025","Resultado final","open","pdf"],["05/05/2025","Convocação para entrevista","open","pdf"],["22/04/2025","Resultado preliminar","open","pdf"],["12/03/2025","Link de inscrição","closed","link"]],
      files:[["02/06/2025","Homologação do resultado final"],["26/05/2025","Resultado final"],["05/05/2025","Convocação para entrevista"],["22/04/2025","Resultado preliminar"],["10/03/2025","Edital de abertura"]],
      contact:"pssdiretores@cetam.am.gov.br"
    },
    {
      id:"seduc-pss-2014", phase:"antigo", org:"SEDUC", orgName:"Secretaria de Estado de Educação e Desporto", city:"Capital e interior",
      title:"Processo Seletivo Simplificado 2014 · Professores", type:"Processo seletivo simplificado",
      published:"2014-01-06", start:"2014-01-13", end:"2014-01-24", fee:"R$ 40,00", spots:"1.500", level:"Superior",
      about:"Processo seletivo simplificado de 2014 para contratação temporária de professores da rede estadual. Processo arquivado: ficam disponíveis o edital e os resultados para consulta.",
      roles:["Professor"], reqs:["Licenciatura na área"],
      steps:[["13/01","Abertura das inscrições"],["24/01","Fim das inscrições"],["21/02","Resultado preliminar"],["14/03","Resultado final"]],
      events:[["14/03/2014","Resultado final","open","pdf"],["21/02/2014","Resultado preliminar","open","pdf"],["13/01/2014","Link de inscrição","closed","link"]],
      files:[["14/03/2014","Resultado final"],["21/02/2014","Resultado preliminar"],["06/01/2014","Edital de abertura"]],
      contact:"copec@cetam.am.gov.br"
    }
  ]
};
