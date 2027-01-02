// Questões AUTORAIS lote 14 (2027-01-02): 80 criadas para as
// leis mais fracas do banco na contagem real informada:
// lindb (44), improbidade (45), sus (46), codigo-eleitoral
// (47), direitos-autorais (48), ctb, execucao-penal,
// maria-da-penha e propriedade-industrial (49 cada),
// inquilinato, lgpd e sociedades-anonimas (50 cada). Lindb e
// improbidade ficaram fora por não terem 8 artigos vigentes
// inéditos (conferido por grep leiId+numero nos questoes*.ts
// e em data/questoes.json: lindb só tem inédito o art. 25,
// vetado; improbidade só 17-A, 24 e 25, sem artigo
// substantivo aproveitável), completando a lista as 10 leis
// seguintes, da sus a sociedades-anonimas. 8 questões por
// lei, no estilo FGV/Cebraspe (caso curto + 4 alternativas).
// Critério: artigo vigente do pacote (data/leis/*.json) lido
// antes da redação, ainda não usado pelas questões
// existentes (grep leiId+numero nos questoes*.ts e em
// data/questoes.json; vetados/revogados/sem substância
// descartados na escolha, como sus 35 e ctb 67-A), gabarito
// sustentado pelo texto do artigo, distrator por troca de
// prazo/sujeito/exceção, certa distribuída entre as 4
// posições (2 por posição em cada lei). Sem exceções: todos
// os 80 artigos são inéditos no banco. Rotuladas "Autoral
// Lexia · no estilo FGV/Cebraspe": nunca fingir questão de
// banca. Coordenador integra em questoes.ts (este arquivo
// não é importado ainda de propósito).
import type { Questao } from "./questoes.ts";

export const QUESTOES_AUTORAIS_LOTE14: Questao[] = [
  {
      "id": "autoral-lote14-sus-14-B",
      "leiId": "sus",
      "numero": "14-B",
      "ref": "Lei 8.080/1990 · Art. 14-B",
      "area": "Social",
      "q": "Secretários estaduais e municipais de saúde querem representação institucional para tratar de matérias de saúde. Segundo a Lei 8.080/1990:",
      "alts": [
          "O Conass e o Conasems são reconhecidos como entidades representativas dos entes estaduais e municipais, declarados de utilidade pública e de relevante função social, podendo receber recursos da União por meio do Fundo Nacional de Saúde.",
          "Apenas o Conass é reconhecido como entidade representativa, vedado o reconhecimento do Conasems.",
          "Conass e Conasems representam apenas os Municípios, sem relação com os entes estaduais.",
          "Os Cosems representam os entes municipais no âmbito estadual ainda que sem vínculo institucional com o Conasems."
      ],
      "certa": 0,
      "porque": "O art. 14-B reconhece Conass e Conasems como entidades representativas estaduais e municipais, de utilidade pública, com recursos via Fundo Nacional de Saúde; os Cosems exigem vínculo com o Conasems.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-sus-19-A",
      "leiId": "sus",
      "numero": "19-A",
      "ref": "Lei 8.080/1990 · Art. 19-A",
      "area": "Social",
      "q": "Serviço de saúde atende, coletivamente, população indígena em determinado território. Segundo a Lei 8.080/1990, essas ações e serviços:",
      "alts": [
          "Ficam fora do âmbito da Lei 8.080/1990, regidos exclusivamente por normas internas da comunidade.",
          "Obedecerão ao disposto na própria Lei 8.080/1990, em todo o território nacional, coletiva ou individualmente.",
          "Obedecem à Lei 8.080/1990 apenas quando prestados individualmente, não coletivamente.",
          "Obedecem à Lei 8.080/1990 apenas na Região Norte do país."
      ],
      "certa": 1,
      "porque": "O art. 19-A determina que as ações e serviços voltados às populações indígenas, em todo o território nacional, coletiva ou individualmente, obedecem à Lei 8.080/1990.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-sus-19-G",
      "leiId": "sus",
      "numero": "19-G",
      "ref": "Lei 8.080/1990 · Art. 19-G",
      "area": "Social",
      "q": "Gestor organiza o Subsistema de Atenção à Saúde Indígena. Segundo a Lei 8.080/1990, ele deverá ser:",
      "alts": [
          "Centralizado na União, sem base distrital e sem integração com a rede do SUS.",
          "Descentralizado, mas dispensado o registro e a notificação da declaração de raça ou cor dos indígenas atendidos.",
          "Descentralizado, hierarquizado e regionalizado, como o SUS, tendo como base os Distritos Sanitários Especiais Indígenas, com o SUS servindo de retaguarda e referência.",
          "Regionalizado, porém com acesso das populações indígenas limitado à atenção primária."
      ],
      "certa": 2,
      "porque": "O art. 19-G prevê subsistema descentralizado, hierarquizado e regionalizado, baseado nos Distritos Sanitários Especiais Indígenas, com registro de raça/cor e acesso a todos os níveis de atenção.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-sus-19-M",
      "leiId": "sus",
      "numero": "19-M",
      "ref": "Lei 8.080/1990 · Art. 19-M",
      "area": "Social",
      "q": "Paciente necessita de medicamento prescrito conforme protocolo clínico da doença. Segundo a Lei 8.080/1990, a assistência terapêutica integral consiste em:",
      "alts": [
          "Apenas dispensação de medicamentos, excluídos procedimentos terapêuticos domiciliares, ambulatoriais ou hospitalares.",
          "Dispensação de qualquer medicamento prescrito, ainda que fora das diretrizes do protocolo clínico e sem a regra supletiva legal.",
          "Oferta de procedimentos terapêuticos apenas no exterior, por serviço não conveniado nem contratado.",
          "Dispensação de medicamentos e produtos de interesse para a saúde conforme diretrizes de protocolo clínico e oferta de procedimentos terapêuticos constantes de tabelas do gestor federal do SUS."
      ],
      "certa": 3,
      "porque": "O art. 19-M define a assistência terapêutica integral como dispensação conforme protocolo clínico e oferta de procedimentos das tabelas do gestor federal, realizados no país por serviço próprio, conveniado ou contratado.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-sus-26-A",
      "leiId": "sus",
      "numero": "26-A",
      "ref": "Lei 8.080/1990 · Art. 26-A",
      "area": "Social",
      "q": "Paciente recusa atendimento por telessaúde e pede consulta presencial. Segundo a Lei 8.080/1990:",
      "alts": [
          "É princípio da telessaúde o direito de recusa a essa modalidade, com garantia do atendimento presencial sempre que solicitado, além do consentimento livre e informado.",
          "A recusa é vedada quando o profissional indicar a telessaúde, sem garantia de atendimento presencial.",
          "O consentimento do paciente é dispensável na telessaúde, bastando a autonomia do profissional.",
          "A telessaúde abrange apenas a medicina, excluídas as demais profissões de saúde regulamentadas."
      ],
      "certa": 0,
      "porque": "O art. 26-A lista princípios da telessaúde, entre eles consentimento livre e informado e direito de recusa com garantia de atendimento presencial; abrange todas as profissões de saúde regulamentadas.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-sus-41",
      "leiId": "sus",
      "numero": "41",
      "ref": "Lei 8.080/1990 · Art. 41",
      "area": "Social",
      "q": "Fundação das Pioneiras Sociais e Instituto Nacional do Câncer desenvolvem ações supervisionadas pela direção nacional do SUS. Segundo a Lei 8.080/1990, essas ações:",
      "alts": [
          "Serão extintas, vedada sua função de referência em serviços e formação de recursos humanos.",
          "Permanecerão como referencial de prestação de serviços, formação de recursos humanos e transferência de tecnologia.",
          "Permanecerão apenas como referencial de financiamento, sem prestação de serviços.",
          "Ficam sob supervisão exclusiva dos Municípios, afastada a direção nacional do SUS."
      ],
      "certa": 1,
      "porque": "O art. 41 mantém as ações da Fundação das Pioneiras Sociais e do INCA, supervisionadas pela direção nacional do SUS, como referencial de serviços, formação e transferência de tecnologia.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-sus-46",
      "leiId": "sus",
      "numero": "46",
      "ref": "Lei 8.080/1990 · Art. 46",
      "area": "Social",
      "q": "Universidade desenvolve tecnologia aplicável aos serviços de saúde e empresa nacional quer adotá-la. Segundo a Lei 8.080/1990, o SUS:",
      "alts": [
          "Vedará a participação do setor privado no investimento em ciência e tecnologia em saúde.",
          "Estimulará a transferência de tecnologia apenas para empresas estrangeiras, excluídas as nacionais.",
          "Estabelecerá mecanismos de incentivos à participação do setor privado no investimento em ciência e tecnologia e estimulará a transferência de tecnologia das universidades e institutos de pesquisa aos serviços de saúde e às empresas nacionais.",
          "Impedirá a transferência de tecnologia de universidades aos serviços de saúde dos entes federativos."
      ],
      "certa": 2,
      "porque": "O art. 46 manda o SUS incentivar o investimento privado em ciência e tecnologia e estimular a transferência de tecnologia de universidades e institutos aos serviços de saúde e empresas nacionais.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-sus-47-A",
      "leiId": "sus",
      "numero": "47-A",
      "ref": "Lei 8.080/1990 · Art. 47-A",
      "area": "Social",
      "q": "Usuário quer saber o tempo médio de espera para exame de atenção especializada no SUS. Segundo a Lei 8.080/1990:",
      "alts": [
          "Os dados de espera são sigilosos e não podem integrar sistema público de informações.",
          "O sistema é mantido por cada Município isoladamente, sem envio obrigatório de dados ao Ministério da Saúde.",
          "As secretarias de saúde estão dispensadas de registrar informações da regulação assistencial.",
          "O SUS contará com sistema de dados públicos, mantido pelo Ministério da Saúde, com informações sobre tempo médio de espera para consultas, procedimentos, exames e demais ações de atenção especializada."
      ],
      "certa": 3,
      "porque": "O art. 47-A cria sistema de dados públicos do Ministério da Saúde sobre tempos médios de espera na atenção especializada, com envio obrigatório de dados pelas secretarias.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-codigo-eleitoral-11",
      "leiId": "codigo-eleitoral",
      "numero": "11",
      "ref": "Código Eleitoral · Art. 11",
      "area": "Constitucional",
      "q": "Eleitor que não votou e não pagou a multa está fora de sua zona e precisa de documento de quitação com a Justiça Eleitoral. Segundo o Código Eleitoral, ele:",
      "alts": [
          "Poderá efetuar o pagamento perante o Juízo da zona em que estiver, em regra no máximo previsto, salvo se quiser aguardar informações do Juízo da inscrição sobre o arbitramento.",
          "Só poderá pagar na zona de inscrição, vedado o pagamento perante outro Juízo eleitoral.",
          "Poderá pagar perante qualquer Juízo, sempre no mínimo previsto, sem possibilidade de aguardar o arbitramento.",
          "Fica dispensado do pagamento por estar fora de sua zona eleitoral."
      ],
      "certa": 0,
      "porque": "O art. 11 permite pagar a multa perante o Juízo da zona onde o eleitor estiver, no máximo previsto, salvo se aguardar informações sobre o arbitramento.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-codigo-eleitoral-23-A",
      "leiId": "codigo-eleitoral",
      "numero": "23-A",
      "ref": "Código Eleitoral · Art. 23-A",
      "area": "Constitucional",
      "q": "TSE pretende regulamentar, por resolução, a organização interna dos partidos políticos, sem autorização legal específica. Segundo o Código Eleitoral:",
      "alts": [
          "O TSE pode regulamentar qualquer matéria eleitoral, inclusive a organização dos partidos, sem autorização legal.",
          "Sua competência normativa regulamentar restringe-se a matérias especificamente autorizadas em lei, sendo vedado tratar de matéria relativa à organização dos partidos políticos.",
          "A vedação alcança apenas matérias de propaganda, permitida a regulamentação da organização partidária.",
          "A competência regulamentar do TSE depende de autorização do Congresso em cada caso concreto."
      ],
      "certa": 1,
      "porque": "O art. 23-A restringe a competência normativa do TSE a matérias especificamente autorizadas em lei e veda tratar da organização dos partidos políticos.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-codigo-eleitoral-49",
      "leiId": "codigo-eleitoral",
      "numero": "49",
      "ref": "Código Eleitoral · Art. 49",
      "area": "Constitucional",
      "q": "Cego alfabetizado pelo sistema Braille reúne as condições de alistamento. Segundo o Código Eleitoral, ele:",
      "alts": [
          "Não pode alistar-se, por não assinar com letras comuns.",
          "Pode qualificar-se apenas por procurador, vedada a aposição do próprio nome em Braille.",
          "Pode qualificar-se mediante preenchimento da fórmula impressa e aposição do nome com as letras do alfabeto Braille, na presença também de funcionário de estabelecimento especializado que subscreverá a declaração prevista.",
          "Pode qualificar-se em Braille, dispensada a presença de funcionário conhecedor do sistema."
      ],
      "certa": 2,
      "porque": "O art. 49 permite ao cego alfabetizado em Braille qualificar-se com o nome nesse alfabeto, com a presença e subscrição de funcionário especializado.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-codigo-eleitoral-72",
      "leiId": "codigo-eleitoral",
      "numero": "72",
      "ref": "Código Eleitoral · Art. 72",
      "area": "Constitucional",
      "q": "Contra eleitor tramita processo de exclusão ainda não concluído. Segundo o Código Eleitoral, durante o processo e até a exclusão ele:",
      "alts": [
          "Fica impedido de votar desde a instauração do processo.",
          "Pode votar, mas o voto é sempre nulo, ainda que o processo não resulte em exclusão.",
          "Só pode votar com autorização do Tribunal Regional Eleitoral.",
          "Pode votar validamente."
      ],
      "certa": 3,
      "porque": "O art. 72 assegura que, durante o processo e até a exclusão, o eleitor pode votar validamente.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-codigo-eleitoral-93",
      "leiId": "codigo-eleitoral",
      "numero": "93",
      "ref": "Código Eleitoral · Art. 93",
      "area": "Constitucional",
      "q": "Partido protocola requerimento de registro de candidato às 20 horas do dia 15 de agosto do ano da eleição. Segundo o Código Eleitoral:",
      "alts": [
          "O prazo terminou improrrogavelmente às dezenove horas do dia 15 de agosto do ano das eleições, de modo que o protocolo está fora do prazo.",
          "O prazo termina às vinte e três horas do dia 15 de agosto, de modo que o protocolo é tempestivo.",
          "O prazo termina às dezenove horas do dia 5 de agosto, data das convenções partidárias.",
          "O prazo é prorrogável por decisão do juiz eleitoral, sem limite de horário."
      ],
      "certa": 0,
      "porque": "O art. 93 fixa o fim do prazo de registro às 19 horas de 15 de agosto; as convenções vão até 5 de agosto.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-codigo-eleitoral-135",
      "leiId": "codigo-eleitoral",
      "numero": "135",
      "ref": "Código Eleitoral · Art. 135",
      "area": "Constitucional",
      "q": "Juiz eleitoral designa local de votação em propriedade pertencente a candidato. Segundo o Código Eleitoral:",
      "alts": [
          "O uso é permitido, desde que a cessão seja gratuita.",
          "É expressamente vedado o uso de propriedade pertencente a candidato, membro de diretório de partido, delegado de partido ou autoridade policial, bem como de seus cônjuges e parentes até o 2º grau.",
          "A vedação alcança apenas propriedade de candidato, não a de parentes.",
          "As mesas receptoras funcionam em lugares designados 30 dias antes da eleição, sem publicação."
      ],
      "certa": 1,
      "porque": "O art. 135 manda designar os lugares 60 dias antes, com publicação e preferência por prédios públicos, vedando propriedade de candidato e das demais pessoas indicadas, inclusive parentes até o 2º grau.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-codigo-eleitoral-233-A",
      "leiId": "codigo-eleitoral",
      "numero": "233-A",
      "ref": "Código Eleitoral · Art. 233-A",
      "area": "Constitucional",
      "q": "Eleitor em trânsito dentro da unidade da Federação de seu domicílio eleitoral habilita-se tempestivamente. Segundo o Código Eleitoral, ele poderá votar em trânsito para:",
      "alts": [
          "Apenas Presidente da República, ainda que em trânsito dentro da própria unidade da Federação.",
          "Todos os cargos, inclusive Prefeito e Vereador do Município de destino.",
          "Presidente da República, Governador, Senador, Deputado Federal, Deputado Estadual e Deputado Distrital, em urnas instaladas nas capitais e em Municípios com mais de cem mil eleitores.",
          "Presidente e Governador apenas, vedado o voto para Senador e Deputados."
      ],
      "certa": 2,
      "porque": "O art. 233-A assegura voto em trânsito nas capitais e Municípios com mais de cem mil eleitores; dentro da UF do domicílio, para os cargos federais e estaduais indicados, com habilitação até 45 dias antes.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-codigo-eleitoral-326-A",
      "leiId": "codigo-eleitoral",
      "numero": "326-A",
      "ref": "Código Eleitoral · Art. 326-A",
      "area": "Constitucional",
      "q": "Com finalidade eleitoral, pessoa dá causa a inquérito policial atribuindo a inocente crime que sabe não ter ele praticado. Segundo o Código Eleitoral, a conduta:",
      "alts": [
          "É mera infração administrativa, sem pena privativa de liberdade.",
          "É crime punido com detenção de 6 meses a 2 anos, sem multa.",
          "Só é crime se houver condenação do inocente no processo instaurado.",
          "É crime punido com reclusão de 2 a 8 anos e multa, com aumento de sexta parte se o agente se serve do anonimato ou de nome suposto."
      ],
      "certa": 3,
      "porque": "O art. 326-A tipifica a denunciação caluniosa com finalidade eleitoral, com reclusão de 2 a 8 anos e multa, aumentada de sexta parte no anonimato ou nome suposto.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-direitos-autorais-34",
      "leiId": "direitos-autorais",
      "numero": "34",
      "ref": "Lei 9.610/1998 · Art. 34",
      "area": "Empresarial",
      "q": "Carta missiva cuja publicação depende de permissão do autor é relevante como prova em processo judicial. Segundo a Lei de Direitos Autorais, ela:",
      "alts": [
          "Poderá ser juntada como documento de prova em processos administrativos e judiciais.",
          "Não pode ser juntada como prova em nenhum processo, ainda que judicial.",
          "Só pode ser juntada em processo administrativo, vedado o uso judicial.",
          "Pode ser publicada livremente por quem a recebeu, sem permissão do autor."
      ],
      "certa": 0,
      "porque": "O art. 34 condiciona a publicação das cartas missivas à permissão do autor, mas permite juntá-las como documento de prova em processos administrativos e judiciais.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-direitos-autorais-40",
      "leiId": "direitos-autorais",
      "numero": "40",
      "ref": "Lei 9.610/1998 · Art. 40",
      "area": "Empresarial",
      "q": "Obra pseudônima é publicada e, depois, o autor se dá a conhecer. Segundo a Lei de Direitos Autorais:",
      "alts": [
          "Os direitos patrimoniais pertencem definitivamente a quem publicou, ainda que o autor se dê a conhecer.",
          "Caberá a quem publicá-la o exercício dos direitos patrimoniais, mas o autor que se der a conhecer assumirá esse exercício, ressalvados os direitos adquiridos por terceiros.",
          "O autor que se der a conhecer assume os direitos patrimoniais sem ressalva dos direitos adquiridos por terceiros.",
          "Obra pseudônima não gera direitos patrimoniais para ninguém."
      ],
      "certa": 1,
      "porque": "O art. 40 atribui o exercício dos direitos patrimoniais de obra anônima ou pseudônima a quem a publicar, assumindo-o o autor que se der a conhecer, ressalvados direitos de terceiros.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-direitos-autorais-45",
      "leiId": "direitos-autorais",
      "numero": "45",
      "ref": "Lei 9.610/1998 · Art. 45",
      "area": "Empresarial",
      "q": "Autor falece sem deixar sucessores e sua obra ainda está no prazo de proteção patrimonial. Segundo a Lei de Direitos Autorais, a obra:",
      "alts": [
          "Permanece protegida até o fim do prazo, ainda que sem sucessores.",
          "Passa ao editor que a publicou por último.",
          "Pertence ao domínio público, assim como a de autor desconhecido, ressalvada a proteção aos conhecimentos étnicos e tradicionais.",
          "Pertence ao domínio público apenas se o autor for desconhecido, nunca por falta de sucessores."
      ],
      "certa": 2,
      "porque": "O art. 45 inclui no domínio público, além das obras com prazo decorrido, as de autores falecidos sem sucessores e as de autor desconhecido.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-direitos-autorais-51",
      "leiId": "direitos-autorais",
      "numero": "51",
      "ref": "Lei 9.610/1998 · Art. 51",
      "area": "Empresarial",
      "q": "Autor cede direitos sobre obras futuras por prazo indeterminado. Segundo a Lei de Direitos Autorais:",
      "alts": [
          "A cessão pode abranger até dez anos, sem redução do preço.",
          "A cessão de obras futuras é nula em qualquer hipótese.",
          "O prazo indeterminado vale integralmente, sem limite legal.",
          "A cessão abrangerá no máximo cinco anos, reduzindo-se a esse prazo o indeterminado ou superior, com diminuição proporcional do preço estipulado."
      ],
      "certa": 3,
      "porque": "O art. 51 limita a cessão sobre obras futuras a cinco anos, reduzindo prazos maiores ou indeterminados com diminuição proporcional do preço.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-direitos-autorais-55",
      "leiId": "direitos-autorais",
      "numero": "55",
      "ref": "Lei 9.610/1998 · Art. 55",
      "area": "Empresarial",
      "q": "Autor morre sem concluir a obra entregue ao editor, e manifestou vontade de só publicá-la por inteiro. Segundo a Lei de Direitos Autorais, o editor:",
      "alts": [
          "Pode considerar resolvido o contrato, editar a obra autônoma mediante pagamento proporcional ou mandar outro terminá-la com consentimento dos sucessores e indicação na edição, sendo vedada a publicação parcial contrária à vontade do autor.",
          "Deve publicar parcialmente a obra, ainda que contra a vontade manifestada pelo autor.",
          "Pode mandar outro terminar a obra sem consentimento dos sucessores e sem indicar o fato na edição.",
          "Não pode resolver o contrato se parte considerável da obra já foi entregue."
      ],
      "certa": 0,
      "porque": "O art. 55 dá ao editor as três opções indicadas e veda publicação parcial se o autor quis só a obra inteira ou assim decidirem os sucessores.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-direitos-autorais-58",
      "leiId": "direitos-autorais",
      "numero": "58",
      "ref": "Lei 9.610/1998 · Art. 58",
      "area": "Empresarial",
      "q": "Originais são entregues em desacordo com o ajustado e o editor não os recusa nos trinta dias seguintes ao recebimento. Segundo a Lei de Direitos Autorais:",
      "alts": [
          "O contrato se resolve automaticamente após trinta dias.",
          "Ter-se-ão por aceitas as alterações introduzidas pelo autor.",
          "As alterações são tidas por recusadas, ainda sem manifestação do editor.",
          "O editor pode recusar os originais a qualquer tempo, sem prazo."
      ],
      "certa": 1,
      "porque": "O art. 58 presume aceitas as alterações se o editor não recusar os originais em desacordo nos trinta dias seguintes ao recebimento.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-direitos-autorais-64",
      "leiId": "direitos-autorais",
      "numero": "64",
      "ref": "Lei 9.610/1998 · Art. 64",
      "area": "Empresarial",
      "q": "Decorridos seis meses do lançamento da edição, editor quer vender como saldo os exemplares restantes. Segundo a Lei de Direitos Autorais:",
      "alts": [
          "Pode vender como saldo desde o lançamento, sem notificar o autor.",
          "Pode vender como saldo após seis meses, com prioridade do autor por sessenta dias.",
          "Só decorrido um ano do lançamento poderá vender como saldo, notificando o autor, que em trinta dias terá prioridade na aquisição pelo preço de saldo.",
          "É vedada, em qualquer tempo, a venda de exemplares como saldo."
      ],
      "certa": 2,
      "porque": "O art. 64 exige um ano do lançamento para venda como saldo e notificação ao autor, com prioridade de aquisição em trinta dias pelo preço de saldo.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-direitos-autorais-67",
      "leiId": "direitos-autorais",
      "numero": "67",
      "ref": "Lei 9.610/1998 · Art. 67",
      "area": "Empresarial",
      "q": "Obra técnica exige atualização imprescindível em nova edição e o autor se nega a fazê-la. Segundo a Lei de Direitos Autorais, o editor:",
      "alts": [
          "Fica impedido de lançar nova edição atualizada.",
          "Pode encarregar outrem, mas sem mencionar o fato na edição.",
          "Deve atualizar pessoalmente a obra, vedado encarregar terceiro.",
          "Poderá encarregar outrem da atualização, mencionando o fato na edição."
      ],
      "certa": 3,
      "porque": "O art. 67 permite ao editor, diante da recusa do autor, encarregar outrem da atualização imprescindível, mencionando o fato na edição.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-ctb-31",
      "leiId": "ctb",
      "numero": "31",
      "ref": "CTB · Art. 31",
      "area": "Administrativo",
      "q": "Condutor pretende ultrapassar ônibus parado efetuando desembarque de passageiros. Segundo o CTB, ele deverá:",
      "alts": [
          "Reduzir a velocidade, dirigindo com atenção redobrada, ou parar o veículo com vistas à segurança dos pedestres.",
          "Acelerar para concluir a ultrapassagem antes que os passageiros desçam.",
          "Ultrapassar pela direita, junto ao meio-fio, sem reduzir a velocidade.",
          "Buzinar continuamente e manter a velocidade da via."
      ],
      "certa": 0,
      "porque": "O art. 31 manda reduzir a velocidade com atenção redobrada ou parar ao ultrapassar transporte coletivo parado em embarque ou desembarque.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-ctb-39",
      "leiId": "ctb",
      "numero": "39",
      "ref": "CTB · Art. 39",
      "area": "Administrativo",
      "q": "Condutor quer fazer retorno em via urbana. Segundo o CTB, a operação deverá ser feita:",
      "alts": [
          "Em qualquer ponto da via, independentemente de sinalização e das condições de segurança.",
          "Nos locais determinados por sinalização ou apropriados, ou em outros que ofereçam segurança e fluidez, observadas as características da via, do veículo, do clima e da movimentação de pedestres e ciclistas.",
          "Apenas em cruzamentos semaforizados, vedados outros locais apropriados.",
          "Somente sobre calçadas e canteiros centrais."
      ],
      "certa": 1,
      "porque": "O art. 39 disciplina o retorno em vias urbanas nos locais determinados ou apropriados, ou outros seguros e fluidos, consideradas as condições indicadas.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-ctb-44-A",
      "leiId": "ctb",
      "numero": "44-A",
      "ref": "CTB · Art. 44-A",
      "area": "Administrativo",
      "q": "Semáforo está vermelho e há sinalização indicativa permitindo conversão à direita. Segundo o CTB:",
      "alts": [
          "A conversão à direita no sinal vermelho é sempre proibida, ainda com sinalização permissiva.",
          "A conversão é livre em qualquer cruzamento com sinal vermelho, dispensada sinalização indicativa.",
          "É livre o movimento de conversão à direita diante do sinal vermelho onde houver sinalização que o permita, observadas as regras de conversão e de preferência ao pedestre.",
          "A conversão só é permitida a veículos de transporte coletivo."
      ],
      "certa": 2,
      "porque": "O art. 44-A torna livre a conversão à direita no sinal vermelho onde houver sinalização indicativa, observados os arts. 44, 45 e 70.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-ctb-46",
      "leiId": "ctb",
      "numero": "46",
      "ref": "CTB · Art. 46",
      "area": "Administrativo",
      "q": "Veículo precisa ser imobilizado temporariamente no leito viário em situação de emergência. Segundo o CTB, deverá ser providenciada:",
      "alts": [
          "Sinalização apenas se a imobilização durar mais de uma hora.",
          "A remoção imediata do veículo, vedada qualquer sinalização de advertência.",
          "Sinalização de advertência somente em rodovias federais.",
          "A imediata sinalização de advertência, na forma estabelecida pelo CONTRAN."
      ],
      "certa": 3,
      "porque": "O art. 46 exige imediata sinalização de advertência, na forma do CONTRAN, na imobilização temporária emergencial no leito viário.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-ctb-49",
      "leiId": "ctb",
      "numero": "49",
      "ref": "CTB · Art. 49",
      "area": "Administrativo",
      "q": "Passageiro quer descer do veículo pelo lado da pista, sem verificar o tráfego. Segundo o CTB:",
      "alts": [
          "Condutor e passageiros não devem abrir a porta, deixá-la aberta ou descer sem se certificarem de que isso não constitui perigo, e o embarque e desembarque devem ocorrer pelo lado da calçada, exceto para o condutor.",
          "O desembarque deve ocorrer sempre pelo lado da pista, inclusive para passageiros.",
          "A porta pode ser aberta sem verificação prévia, cabendo aos demais usuários desviar.",
          "A regra da calçada vale também para o condutor, sem exceção."
      ],
      "certa": 0,
      "porque": "O art. 49 veda abrir porta ou descer sem certificar a ausência de perigo e manda embarque e desembarque pelo lado da calçada, exceto o condutor.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-ctb-165-A",
      "leiId": "ctb",
      "numero": "165-A",
      "ref": "CTB · Art. 165-A",
      "area": "Administrativo",
      "q": "Condutor recusa o teste do etilômetro em fiscalização. Segundo o CTB, a recusa:",
      "alts": [
          "É infração leve, com apenas advertência por escrito.",
          "É infração gravíssima, com multa de dez vezes e suspensão do direito de dirigir por 12 meses, recolhimento do documento de habilitação e retenção do veículo, dobrando a multa na reincidência em até 12 meses.",
          "É infração gravíssima, com multa simples e sem suspensão do direito de dirigir.",
          "Não gera infração, pois o teste é facultativo e sem consequência administrativa."
      ],
      "certa": 1,
      "porque": "O art. 165-A pune a recusa ao teste de alcoolemia como infração gravíssima, multa dez vezes, suspensão de 12 meses e medidas administrativas, com multa em dobro na reincidência.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-ctb-208",
      "leiId": "ctb",
      "numero": "208",
      "ref": "CTB · Art. 208",
      "area": "Administrativo",
      "q": "Condutor avança o sinal vermelho em cruzamento sem sinalização de livre conversão à direita. Segundo o CTB:",
      "alts": [
          "Comete infração média, punida apenas com advertência.",
          "Não comete infração se não houver pedestre atravessando.",
          "Comete infração gravíssima, punida com multa, ressalvada a hipótese de sinalização que permita a livre conversão à direita.",
          "Comete infração gravíssima com suspensão automática do direito de dirigir por 12 meses."
      ],
      "certa": 2,
      "porque": "O art. 208 classifica avançar sinal vermelho ou parada obrigatória como infração gravíssima com multa, exceto onde houver sinalização de livre conversão à direita.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-ctb-253-A",
      "leiId": "ctb",
      "numero": "253-A",
      "ref": "CTB · Art. 253-A",
      "area": "Administrativo",
      "q": "Grupo usa veículos para deliberadamente interromper a circulação em via, sem autorização do órgão de trânsito. Segundo o CTB:",
      "alts": [
          "É infração grave, com multa simples e sem remoção do veículo.",
          "Não é infração se a interrupção tiver finalidade de protesto.",
          "A multa agravada dos organizadores é de dez vezes, igual à dos demais participantes.",
          "É infração gravíssima, com multa de vinte vezes, suspensão do direito de dirigir por 12 meses e remoção do veículo, aplicando-se multa de sessenta vezes aos organizadores."
      ],
      "certa": 3,
      "porque": "O art. 253-A pune usar veículo para interromper deliberadamente a circulação sem autorização: infração gravíssima, multa vinte vezes, suspensão de 12 meses, remoção e sessenta vezes para organizadores.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-execucao-penal-9-A",
      "leiId": "execucao-penal",
      "numero": "9-A",
      "ref": "Lei 7.210/1984 · Art. 9-A",
      "area": "Penal",
      "q": "Condenado a reclusão em regime inicial fechado ingressa no estabelecimento prisional. Segundo a Lei de Execução Penal, ele:",
      "alts": [
          "Será submetido obrigatoriamente à identificação do perfil genético, por extração de DNA com técnica adequada e indolor, podendo a amostra ser usada só para identificação, vedada a fenotipagem genética.",
          "Só será identificado geneticamente se consentir por escrito.",
          "Terá a amostra biológica usada também para fenotipagem genética e pesquisas diversas.",
          "Não terá acesso aos seus dados genéticos nem aos documentos da cadeia de custódia."
      ],
      "certa": 0,
      "porque": "O art. 9º-A impõe identificação genética obrigatória ao condenado a reclusão em regime inicial fechado, com uso exclusivo para identificação e acesso do titular aos dados e à cadeia de custódia.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-execucao-penal-21-A",
      "leiId": "execucao-penal",
      "numero": "21-A",
      "ref": "Lei 7.210/1984 · Art. 21-A",
      "area": "Penal",
      "q": "Órgão responsável realiza o censo penitenciário. Segundo a Lei de Execução Penal, ele deverá apurar, entre outros dados:",
      "alts": [
          "Apenas o número total de presos, vedados dados educacionais.",
          "O nível de escolaridade dos presos, cursos fundamentais, médios e profissionais existentes e atendidos, e a existência de bibliotecas e condições do acervo.",
          "Somente a escolaridade dos presos do sexo masculino.",
          "Exclusivamente dados de saúde, sem informações sobre cursos ou bibliotecas."
      ],
      "certa": 1,
      "porque": "O art. 21-A lista o que o censo penitenciário apura: escolaridade, cursos, bibliotecas e outros dados de aprimoramento educacional.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-execucao-penal-26",
      "leiId": "execucao-penal",
      "numero": "26",
      "ref": "Lei 7.210/1984 · Art. 26",
      "area": "Penal",
      "q": "Liberado definitivo saiu do estabelecimento há oito meses e liberado condicional está em período de prova. Segundo a Lei de Execução Penal, considera-se egresso:",
      "alts": [
          "Apenas o liberado definitivo, pelo prazo de seis meses da saída.",
          "O liberado condicional somente após o fim do período de prova.",
          "O liberado definitivo pelo prazo de um ano da saída e o liberado condicional durante o período de prova.",
          "Qualquer pessoa que já cumpriu pena, sem limite de prazo."
      ],
      "certa": 2,
      "porque": "O art. 26 considera egresso o liberado definitivo por um ano da saída e o liberado condicional durante o período de prova.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-execucao-penal-33",
      "leiId": "execucao-penal",
      "numero": "33",
      "ref": "Lei 7.210/1984 · Art. 33",
      "area": "Penal",
      "q": "Preso em trabalho interno cumpre jornada de dez horas diárias, inclusive domingos. Segundo a Lei de Execução Penal:",
      "alts": [
          "A jornada pode chegar a doze horas, sem descanso semanal.",
          "A jornada mínima é de oito e a máxima de dez horas.",
          "É vedado horário especial mesmo para serviços de conservação e manutenção.",
          "A jornada normal não será inferior a seis nem superior a oito horas, com descanso nos domingos e feriados, admitido horário especial para conservação e manutenção do estabelecimento."
      ],
      "certa": 3,
      "porque": "O art. 33 fixa jornada de seis a oito horas, com descanso em domingos e feriados, e horário especial para conservação e manutenção.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-execucao-penal-41-B",
      "leiId": "execucao-penal",
      "numero": "41-B",
      "ref": "Lei 7.210/1984 · Art. 41-B",
      "area": "Penal",
      "q": "Comunicações entre advogado e cliente foram monitoradas por fundadas razões de conluio criminoso reconhecidas judicialmente. Segundo a Lei de Execução Penal, o conteúdo:",
      "alts": [
          "Será analisado exclusivamente pelo juízo competente para o controle da legalidade da investigação, distinto do juízo da instrução e do julgamento, que não poderá acessar conteúdo indeferido ou ilícito.",
          "Será remetido diretamente ao juízo da instrução, sem controle prévio de legalidade.",
          "Poderá ser acessado pelo juízo da instrução ainda que declarado ilícito.",
          "Será analisado pelo Ministério Público, sem decisão judicial sobre inutilização."
      ],
      "certa": 0,
      "porque": "O art. 41-B submete o conteúdo monitorado à análise exclusiva do juízo de controle, distinto do da instrução, vedando a este o acesso ao conteúdo indeferido ou ilícito.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-execucao-penal-53",
      "leiId": "execucao-penal",
      "numero": "53",
      "ref": "Lei 7.210/1984 · Art. 53",
      "area": "Penal",
      "q": "Diretor do estabelecimento quer aplicar sanção disciplinar não prevista em lei. Segundo a Lei de Execução Penal, constituem sanções disciplinares:",
      "alts": [
          "Apenas advertência verbal e repreensão, vedado o isolamento.",
          "Advertência verbal, repreensão, suspensão ou restrição de direitos, isolamento na própria cela ou local adequado e inclusão no regime disciplinar diferenciado.",
          "Multa e perda definitiva do direito a visitas, entre outras sanções livres do diretor.",
          "Isolamento por prazo indeterminado, sem previsão legal específica."
      ],
      "certa": 1,
      "porque": "O art. 53 enumera as sanções disciplinares: advertência verbal, repreensão, suspensão ou restrição de direitos, isolamento e regime disciplinar diferenciado.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-execucao-penal-81-B",
      "leiId": "execucao-penal",
      "numero": "81-B",
      "ref": "Lei 7.210/1984 · Art. 81-B",
      "area": "Penal",
      "q": "Defensoria Pública atua na execução penal em favor de condenado. Segundo a Lei de Execução Penal, incumbe-lhe, entre outras atribuições:",
      "alts": [
          "Apenas interpor recursos, vedado requerer progressão de regime.",
          "Somente representar ao juiz, sem requerer detração ou remição.",
          "Requerer providências do processo executivo, aplicação de lei posterior favorável, extinção da punibilidade, unificação, detração e remição, progressão e livramento condicional, além da emissão anual do atestado de pena a cumprir.",
          "Requerer o atestado de pena a cumprir a cada cinco anos."
      ],
      "certa": 2,
      "porque": "O art. 81-B lista atribuições da Defensoria na execução, incluindo os requerimentos indicados e o atestado anual de pena a cumprir.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-execucao-penal-119-A",
      "leiId": "execucao-penal",
      "numero": "119-A",
      "ref": "Lei 7.210/1984 · Art. 119-A",
      "area": "Penal",
      "q": "Condenado por crime contra a dignidade sexual pede progressão para regime mais benéfico com saída do estabelecimento. Segundo a Lei de Execução Penal, ele:",
      "alts": [
          "Progredirá automaticamente pelo cumprimento do lapso temporal, dispensado exame criminológico.",
          "Nunca poderá progredir de regime, ainda que o exame seja favorável.",
          "Depende apenas de atestado de boa conduta carcerária, sem exame criminológico.",
          "Somente ingressará em regime mais benéfico ou perceberá benefício que autorize a saída se o exame criminológico afirmar indícios de que não voltará a cometer crimes da mesma natureza."
      ],
      "certa": 3,
      "porque": "O art. 119-A condiciona regime mais benéfico e benefício com saída, para condenado por crime contra a dignidade sexual, a exame criminológico com indícios de não reincidência específica.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-maria-da-penha-31",
      "leiId": "maria-da-penha",
      "numero": "31",
      "ref": "Lei Maria da Penha · Art. 31",
      "area": "Social",
      "q": "Caso de violência doméstica exige avaliação mais aprofundada que a da equipe multidisciplinar. Segundo a Lei Maria da Penha, o juiz:",
      "alts": [
          "Poderá determinar a manifestação de profissional especializado, mediante indicação da equipe de atendimento multidisciplinar.",
          "Deve decidir sem qualquer manifestação especializada, ainda que o caso seja complexo.",
          "Só pode ouvir profissional especializado indicado pelo agressor.",
          "Deve suspender o processo até que as partes contratem peritos particulares."
      ],
      "certa": 0,
      "porque": "O art. 31 permite ao juiz, diante da complexidade, determinar manifestação de profissional especializado indicado pela equipe multidisciplinar.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-maria-da-penha-32",
      "leiId": "maria-da-penha",
      "numero": "32",
      "ref": "Lei Maria da Penha · Art. 32",
      "area": "Social",
      "q": "Tribunal elabora sua proposta orçamentária e quer prever recursos para a equipe multidisciplinar dos Juizados de Violência Doméstica. Segundo a Lei Maria da Penha:",
      "alts": [
          "É vedada qualquer previsão orçamentária para equipes multidisciplinares.",
          "O Poder Judiciário poderá prever recursos para criação e manutenção da equipe de atendimento multidisciplinar, nos termos da Lei de Diretrizes Orçamentárias.",
          "Os recursos devem sair exclusivamente do orçamento do Poder Executivo municipal.",
          "A previsão dispensa observância da Lei de Diretrizes Orçamentárias."
      ],
      "certa": 1,
      "porque": "O art. 32 autoriza o Judiciário a prever, em sua proposta orçamentária e nos termos da LDO, recursos para a equipe multidisciplinar.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-maria-da-penha-34",
      "leiId": "maria-da-penha",
      "numero": "34",
      "ref": "Lei Maria da Penha · Art. 34",
      "area": "Social",
      "q": "Estado institui Juizado de Violência Doméstica e Familiar contra a Mulher. Segundo a Lei Maria da Penha, a instituição:",
      "alts": [
          "Deve ocorrer sem curadorias nem assistência judiciária.",
          "Só pode ocorrer se acompanhada da criação de nova delegacia comum.",
          "Poderá ser acompanhada pela implantação das curadorias necessárias e do serviço de assistência judiciária.",
          "Dispensa qualquer estrutura de apoio à mulher em situação de violência."
      ],
      "certa": 2,
      "porque": "O art. 34 prevê que a instituição dos Juizados poderá ser acompanhada das curadorias necessárias e do serviço de assistência judiciária.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-maria-da-penha-36",
      "leiId": "maria-da-penha",
      "numero": "36",
      "ref": "Lei Maria da Penha · Art. 36",
      "area": "Social",
      "q": "Município mantém programa de atendimento incompatível com as diretrizes da Lei Maria da Penha. Segundo a lei:",
      "alts": [
          "A adaptação é exigida apenas da União, não dos Municípios.",
          "Os entes podem manter órgãos e programas contrários às diretrizes, sem adaptação.",
          "A adaptação depende de autorização do agressor ou da ofendida.",
          "União, Estados, Distrito Federal e Municípios promoverão a adaptação de seus órgãos e programas às diretrizes e aos princípios da Lei."
      ],
      "certa": 3,
      "porque": "O art. 36 impõe a todos os entes federativos adaptar órgãos e programas às diretrizes e princípios da Lei Maria da Penha.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-maria-da-penha-38",
      "leiId": "maria-da-penha",
      "numero": "38",
      "ref": "Lei Maria da Penha · Art. 38",
      "area": "Social",
      "q": "Órgãos oficiais do Sistema de Justiça e Segurança organizam suas bases de dados. Segundo a Lei Maria da Penha:",
      "alts": [
          "As estatísticas sobre violência doméstica e familiar contra a mulher serão incluídas nessas bases, a fim de subsidiar o sistema nacional de dados e informações relativo às mulheres.",
          "As estatísticas de violência contra a mulher devem ficar fora das bases oficiais.",
          "A inclusão depende de autorização de cada agressor identificado.",
          "As Secretarias de Segurança Pública estão proibidas de remeter informações criminais ao Ministério da Justiça."
      ],
      "certa": 0,
      "porque": "O art. 38 manda incluir as estatísticas nas bases oficiais do Sistema de Justiça e Segurança, subsidiando o sistema nacional de dados sobre mulheres.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-maria-da-penha-39",
      "leiId": "maria-da-penha",
      "numero": "39",
      "ref": "Lei Maria da Penha · Art. 39",
      "area": "Social",
      "q": "Ente federativo planeja orçamento para implementar medidas da Lei Maria da Penha. Segundo a lei:",
      "alts": [
          "É vedado prever dotação específica para medidas da Lei.",
          "Poderá estabelecer dotações orçamentárias específicas em cada exercício, observando entre as prioridades a aquisição e manutenção de equipamentos de monitoração eletrônica de agressores e dispositivos de segurança para vítimas.",
          "A prioridade orçamentária é a publicidade institucional, vedada a monitoração eletrônica.",
          "As dotações dispensam observância das leis de diretrizes orçamentárias."
      ],
      "certa": 1,
      "porque": "O art. 39 permite dotações específicas, nos termos das LDOs, com prioridade para monitoração eletrônica de agressores e dispositivos de segurança das vítimas.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-maria-da-penha-40-A",
      "leiId": "maria-da-penha",
      "numero": "40-A",
      "ref": "Lei Maria da Penha · Art. 40-A",
      "area": "Social",
      "q": "Violência doméstica é praticada por motivo alegadamente alheio à condição de mulher da ofendida. Segundo a Lei Maria da Penha:",
      "alts": [
          "A Lei só se aplica se provada motivação de gênero do agressor.",
          "A Lei não se aplica quando o ofensor não for cônjuge da ofendida, ainda que presente situação do art. 5º.",
          "A Lei aplica-se a todas as situações do seu art. 5º, independentemente da causa ou motivação dos atos de violência e da condição do ofensor ou da ofendida.",
          "A aplicação depende da condição econômica da ofendida."
      ],
      "certa": 2,
      "porque": "O art. 40-A determina a aplicação da Lei a todas as situações do art. 5º, independentemente de causa, motivação ou condição do ofensor ou da ofendida.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-maria-da-penha-42",
      "leiId": "maria-da-penha",
      "numero": "42",
      "ref": "Lei Maria da Penha · Art. 42",
      "area": "Social",
      "q": "Crime envolve violência doméstica e familiar contra a mulher e é preciso garantir a execução de medida protetiva de urgência. Segundo a Lei Maria da Penha, que alterou o Código de Processo Penal:",
      "alts": [
          "A prisão preventiva é vedada em crimes de violência doméstica.",
          "Cabe apenas prisão em flagrante, nunca preventiva para garantir medida protetiva.",
          "A prisão preventiva depende de condenação anterior do agressor.",
          "Cabe prisão preventiva nessa hipótese, para garantir a execução das medidas protetivas de urgência."
      ],
      "certa": 3,
      "porque": "O art. 42 acrescentou ao art. 313 do CPP a prisão preventiva em crime de violência doméstica e familiar contra a mulher, para garantir as medidas protetivas de urgência.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-propriedade-industrial-30",
      "leiId": "propriedade-industrial",
      "numero": "30",
      "ref": "Lei 9.279/1996 · Art. 30",
      "area": "Empresarial",
      "q": "Pedido de patente foi depositado e terceiro quer acesso imediato ao seu conteúdo. Segundo a Lei da Propriedade Industrial:",
      "alts": [
          "O pedido será mantido em sigilo por 18 meses do depósito ou da prioridade mais antiga, após o que será publicado, podendo a publicação ser antecipada a requerimento do depositante.",
          "O pedido é publicado imediatamente após o depósito, sem sigilo.",
          "O sigilo dura 12 meses e não pode ser antecipada a publicação.",
          "O sigilo é permanente até a concessão da patente."
      ],
      "certa": 0,
      "porque": "O art. 30 mantém o pedido em sigilo por 18 meses do depósito ou da prioridade mais antiga, com publicação antecipável a pedido do depositante.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-propriedade-industrial-43",
      "leiId": "propriedade-industrial",
      "numero": "43",
      "ref": "Lei 9.279/1996 · Art. 43",
      "area": "Empresarial",
      "q": "Pesquisador usa invenção patenteada, sem autorização, em estudos científicos experimentais. Segundo a Lei da Propriedade Industrial:",
      "alts": [
          "Qualquer uso não autorizado, ainda que experimental, viola os direitos do titular.",
          "Os direitos do titular não alcançam atos de terceiros não autorizados com finalidade experimental, relacionados a estudos ou pesquisas científicas ou tecnológicas, nem atos privados sem finalidade comercial e sem prejuízo econômico ao titular.",
          "O uso experimental é livre apenas para empresas com finalidade comercial.",
          "A preparação de medicamento por prescrição médica para caso individual é sempre vedada."
      ],
      "certa": 1,
      "porque": "O art. 43 exclui dos direitos do titular, entre outros, atos privados sem finalidade comercial e atos experimentais de estudo ou pesquisa.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-propriedade-industrial-62",
      "leiId": "propriedade-industrial",
      "numero": "62",
      "ref": "Lei 9.279/1996 · Art. 62",
      "area": "Empresarial",
      "q": "Licenciado quer que contrato de licença de patente produza efeitos contra terceiros e sirva como prova de uso. Segundo a Lei da Propriedade Industrial:",
      "alts": [
          "O contrato produz efeitos contra terceiros desde a assinatura, dispensada averbação.",
          "Sem averbação, o contrato também não vale como prova de uso.",
          "O contrato deverá ser averbado no INPI para produzir efeitos em relação a terceiros, a partir da publicação da averbação, mas para validade de prova de uso a averbação não é necessária.",
          "A averbação produz efeitos retroativos à data do depósito da patente."
      ],
      "certa": 2,
      "porque": "O art. 62 exige averbação no INPI para efeitos contra terceiros, desde a publicação, dispensando-a para prova de uso.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-propriedade-industrial-84",
      "leiId": "propriedade-industrial",
      "numero": "84",
      "ref": "Lei 9.279/1996 · Art. 84",
      "area": "Empresarial",
      "q": "Depositante de pedido de patente pergunta quando começa a retribuição anual. Segundo a Lei da Propriedade Industrial:",
      "alts": [
          "A retribuição anual é devida desde o depósito, sem prazo adicional.",
          "O pagamento começa no quinto ano e exige notificação prévia do INPI.",
          "Só o titular da patente concedida paga, nunca o depositante do pedido.",
          "Depositante e titular pagam retribuição anual a partir do início do terceiro ano do depósito, dentro dos primeiros 3 meses de cada período anual, podendo pagar nos 6 meses subsequentes com retribuição adicional, independentemente de notificação."
      ],
      "certa": 3,
      "porque": "O art. 84 impõe retribuição anual a depositante e titular desde o terceiro ano do depósito, com prazo ordinário de 3 meses e adicional de 6 meses.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-propriedade-industrial-96",
      "leiId": "propriedade-industrial",
      "numero": "96",
      "ref": "Lei 9.279/1996 · Art. 96",
      "area": "Empresarial",
      "q": "Desenho industrial foi divulgado pelo criador 100 dias antes do depósito, nas situações legais de divulgação não prejudicial. Segundo a Lei da Propriedade Industrial:",
      "alts": [
          "Ele é considerado novo se não compreendido no estado da técnica, e a divulgação nos 180 dias anteriores ao depósito ou à prioridade, nas situações previstas, não se inclui no estado da técnica.",
          "Qualquer divulgação anterior ao depósito destrói a novidade, sem exceção.",
          "O período de graça é de 90 dias, de modo que a divulgação há 100 dias prejudica a novidade.",
          "O estado da técnica considera apenas divulgações ocorridas no Brasil."
      ],
      "certa": 0,
      "porque": "O art. 96 define a novidade do desenho industrial e exclui do estado da técnica a divulgação nos 180 dias anteriores, nas situações do art. 12.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-propriedade-industrial-122",
      "leiId": "propriedade-industrial",
      "numero": "122",
      "ref": "Lei 9.279/1996 · Art. 122",
      "area": "Empresarial",
      "q": "Empresa quer registrar como marca um sinal sonoro distintivo, não perceptível visualmente. Segundo a Lei da Propriedade Industrial:",
      "alts": [
          "Qualquer sinal distintivo, inclusive sonoro e olfativo, é registrável como marca.",
          "São suscetíveis de registro como marca os sinais distintivos visualmente perceptíveis, não compreendidos nas proibições legais.",
          "Apenas palavras podem ser registradas como marca, vedados sinais figurativos.",
          "Sinais visualmente perceptíveis são registráveis ainda que compreendidos nas proibições legais."
      ],
      "certa": 1,
      "porque": "O art. 122 limita o registro de marca a sinais distintivos visualmente perceptíveis e fora das proibições legais.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-propriedade-industrial-135",
      "leiId": "propriedade-industrial",
      "numero": "135",
      "ref": "Lei 9.279/1996 · Art. 135",
      "area": "Empresarial",
      "q": "Titular cede uma marca, mas mantém em seu nome registro de marca semelhante para serviço afim. Segundo a Lei da Propriedade Industrial:",
      "alts": [
          "A cessão parcial é livre, sem consequência para registros semelhantes mantidos.",
          "A pena é apenas multa, mantidos os registros não cedidos.",
          "A cessão deverá compreender todos os registros ou pedidos, em nome do cedente, de marcas iguais ou semelhantes relativas a produto ou serviço idêntico, semelhante ou afim, sob pena de cancelamento ou arquivamento dos não cedidos.",
          "A regra vale só para marcas idênticas de produtos idênticos, não para semelhantes ou afins."
      ],
      "certa": 2,
      "porque": "O art. 135 exige que a cessão compreenda marcas iguais ou semelhantes para produtos ou serviços idênticos, semelhantes ou afins, sob pena de cancelamento ou arquivamento.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-propriedade-industrial-173",
      "leiId": "propriedade-industrial",
      "numero": "173",
      "ref": "Lei 9.279/1996 · Art. 173",
      "area": "Empresarial",
      "q": "Empresa com legítimo interesse quer anular registro de marca e suspender seus efeitos. Segundo a Lei da Propriedade Industrial:",
      "alts": [
          "Só o INPI pode propor ação de nulidade de registro de marca.",
          "O juiz não pode suspender liminarmente os efeitos do registro em nenhuma hipótese.",
          "Qualquer pessoa, mesmo sem legítimo interesse, pode propor a ação.",
          "A ação de nulidade pode ser proposta pelo INPI ou por qualquer pessoa com legítimo interesse, podendo o juiz suspender liminarmente os efeitos do registro e o uso da marca, atendidos os requisitos processuais."
      ],
      "certa": 3,
      "porque": "O art. 173 legitima INPI e pessoa com legítimo interesse para a ação de nulidade e admite suspensão liminar dos efeitos e do uso da marca.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-inquilinato-32",
      "leiId": "inquilinato",
      "numero": "32",
      "ref": "Lei do Inquilinato · Art. 32",
      "area": "Civil",
      "q": "Imóvel locado é doado pelo locador a terceiro e o locatário invoca direito de preferência. Segundo a Lei do Inquilinato:",
      "alts": [
          "O direito de preferência não alcança perda da propriedade ou venda por decisão judicial, permuta, doação, integralização de capital, cisão, fusão e incorporação.",
          "O direito de preferência alcança a doação, podendo o locatário exigir o imóvel gratuitamente.",
          "A preferência alcança permuta e fusão, mas não a venda comum.",
          "A preferência só é afastada na venda por decisão judicial."
      ],
      "certa": 0,
      "porque": "O art. 32 exclui do direito de preferência os casos indicados, incluída a doação.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-inquilinato-42",
      "leiId": "inquilinato",
      "numero": "42",
      "ref": "Lei do Inquilinato · Art. 42",
      "area": "Civil",
      "q": "Locação sem qualquer modalidade de garantia e locador quer receber aluguel antecipadamente no mês vincendo. Segundo a Lei do Inquilinato:",
      "alts": [
          "O locador pode exigir o aluguel até o primeiro dia do mês vincendo, ainda sem garantia.",
          "Não estando a locação garantida, o locador poderá exigir aluguel e encargos até o sexto dia útil do mês vincendo.",
          "Sem garantia, o aluguel só pode ser cobrado após o mês vencido, sem exceção.",
          "A cobrança antecipada é permitida até o décimo dia útil do mês vincendo."
      ],
      "certa": 1,
      "porque": "O art. 42 permite, na locação sem garantia, exigir aluguel e encargos até o sexto dia útil do mês vincendo.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-inquilinato-49",
      "leiId": "inquilinato",
      "numero": "49",
      "ref": "Lei do Inquilinato · Art. 49",
      "area": "Civil",
      "q": "Locação para temporada é contratada e o locador quer receber os aluguéis de uma só vez. Segundo a Lei do Inquilinato:",
      "alts": [
          "Na temporada, é vedado receber aluguéis antecipadamente.",
          "O recebimento antecipado dispensa qualquer garantia para outras obrigações, vedada sua exigência.",
          "O locador poderá receber de uma só vez e antecipadamente aluguéis e encargos, bem como exigir qualquer modalidade de garantia para as demais obrigações do contrato.",
          "Só é permitido receber antecipadamente metade dos aluguéis da temporada."
      ],
      "certa": 2,
      "porque": "O art. 49, na locação para temporada, permite recebimento antecipado integral e exigência de garantia para as demais obrigações.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-inquilinato-52",
      "leiId": "inquilinato",
      "numero": "52",
      "ref": "Lei do Inquilinato · Art. 52",
      "area": "Civil",
      "q": "Locador recusa renovar locação comercial porque usará o imóvel para transferência de fundo de comércio existente há mais de um ano, do qual detém a maioria do capital, em shopping center. Segundo a Lei do Inquilinato:",
      "alts": [
          "A recusa é válida também em shopping center, sem exceção.",
          "O locador nunca pode recusar renovação por uso próprio, em nenhum imóvel.",
          "A transferência de fundo de comércio exige existência superior a cinco anos.",
          "Em shopping centers, o locador não poderá recusar a renovação com fundamento no uso próprio ou transferência de fundo de comércio previsto no inciso II."
      ],
      "certa": 3,
      "porque": "O art. 52 admite a recusa nas hipóteses indicadas, mas o § 2º veda esse fundamento em shopping centers.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-inquilinato-56",
      "leiId": "inquilinato",
      "numero": "56",
      "ref": "Lei do Inquilinato · Art. 56",
      "area": "Civil",
      "q": "Contrato de locação não residencial por prazo determinado chega ao fim, sem notificação, e o locatário permanece 40 dias sem oposição do locador. Segundo a Lei do Inquilinato:",
      "alts": [
          "O contrato cessa de pleno direito findo o prazo, independentemente de notificação, mas, permanecendo o locatário por mais de trinta dias sem oposição, presume-se prorrogada a locação nas condições ajustadas, sem prazo determinado.",
          "O contrato só cessa após notificação expressa do locador.",
          "A permanência por mais de trinta dias renova o contrato pelo mesmo prazo determinado.",
          "A prorrogação presumida ocorre após dez dias de permanência, ainda com oposição do locador."
      ],
      "certa": 0,
      "porque": "O art. 56 prevê cessação de pleno direito no fim do prazo e prorrogação presumida por prazo indeterminado após trinta dias sem oposição.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-inquilinato-60",
      "leiId": "inquilinato",
      "numero": "60",
      "ref": "Lei do Inquilinato · Art. 60",
      "area": "Civil",
      "q": "Ação de despejo é fundada em hipótese legal que exige prova da propriedade. Segundo a Lei do Inquilinato, a petição inicial deverá ser instruída com:",
      "alts": [
          "Apenas cópia do contrato de locação, dispensada prova de propriedade em qualquer despejo.",
          "Prova da propriedade do imóvel ou do compromisso registrado, nas ações fundadas nos incisos indicados do art. 60.",
          "Prova de propriedade apenas na sentença, nunca na inicial.",
          "Certidão negativa de débitos do locatário."
      ],
      "certa": 1,
      "porque": "O art. 60 exige instruir a inicial, nos despejos indicados, com prova da propriedade ou do compromisso registrado.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-inquilinato-65",
      "leiId": "inquilinato",
      "numero": "65",
      "ref": "Lei do Inquilinato · Art. 65",
      "area": "Civil",
      "q": "Findo o prazo de desocupação contado da notificação, locatário não sai e seu irmão, que habita o imóvel, faleceu há dez dias. Segundo a Lei do Inquilinato:",
      "alts": [
          "O despejo pode ser executado imediatamente, ainda no luto, com arrombamento.",
          "O despejo nunca pode empregar força ou arrombamento.",
          "O despejo será efetuado, se necessário com força e arrombamento, mas não poderá ser executado até o trigésimo dia seguinte ao falecimento de cônjuge, ascendente, descendente ou irmão de quem habite o imóvel.",
          "Os móveis do despejado devem ser destruídos se ele não os retirar."
      ],
      "certa": 2,
      "porque": "O art. 65 prevê despejo com força se necessário, móveis entregues a depositário e vedação de execução até o trigésimo dia após o falecimento indicado.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-inquilinato-71",
      "leiId": "inquilinato",
      "numero": "71",
      "ref": "Lei do Inquilinato · Art. 71",
      "area": "Civil",
      "q": "Locatário propõe ação renovatória de locação comercial. Segundo a Lei do Inquilinato, além dos requisitos gerais, a inicial deverá ser instruída, entre outros, com:",
      "alts": [
          "Apenas prova de pagamento do último aluguel, dispensadas as condições da renovação.",
          "Prova de quitação de impostos do locador, ainda que não incumbissem ao locatário.",
          "Dispensa-se indicar fiador e sua idoneidade financeira, ainda que haja fiança.",
          "Prova dos requisitos da renovação, do exato cumprimento do contrato, da quitação de impostos e taxas a seu cargo e indicação clara das condições oferecidas para renovação."
      ],
      "certa": 3,
      "porque": "O art. 71 lista documentos da inicial renovatória, incluindo requisitos, cumprimento do contrato, quitação de tributos do locatário e condições oferecidas.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-lgpd-45",
      "leiId": "lgpd",
      "numero": "45",
      "ref": "LGPD · Art. 45",
      "area": "Civil",
      "q": "Titular sofre violação de direito no âmbito de relação de consumo envolvendo seus dados pessoais. Segundo a LGPD:",
      "alts": [
          "As hipóteses de violação no âmbito das relações de consumo permanecem sujeitas às regras de responsabilidade previstas na legislação pertinente.",
          "A LGPD afasta integralmente a legislação de consumo nesses casos.",
          "Não há responsabilidade do fornecedor por violação de dados do consumidor.",
          "Aplica-se apenas sanção administrativa da ANPD, vedada reparação ao titular."
      ],
      "certa": 0,
      "porque": "O art. 45 mantém, nas relações de consumo, as regras de responsabilidade da legislação pertinente.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-lgpd-49",
      "leiId": "lgpd",
      "numero": "49",
      "ref": "LGPD · Art. 49",
      "area": "Civil",
      "q": "Empresa estrutura sistema de tratamento de dados pessoais sem requisitos de segurança. Segundo a LGPD, os sistemas devem ser estruturados de forma a atender:",
      "alts": [
          "Apenas à conveniência operacional do controlador, sem requisitos de segurança.",
          "Aos requisitos de segurança, aos padrões de boas práticas e de governança, aos princípios gerais da LGPD e às demais normas regulamentares.",
          "Somente às normas internas da empresa, afastados os princípios da LGPD.",
          "A requisitos de segurança apenas quando houver dados sensíveis."
      ],
      "certa": 1,
      "porque": "O art. 49 exige sistemas estruturados conforme segurança, boas práticas e governança, princípios da LGPD e normas regulamentares.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-lgpd-53",
      "leiId": "lgpd",
      "numero": "53",
      "ref": "LGPD · Art. 53",
      "area": "Civil",
      "q": "ANPD vai definir como calcular o valor-base das multas por infração à LGPD. Segundo a lei:",
      "alts": [
          "O valor da multa é fixado caso a caso, sem metodologia prévia.",
          "A metodologia dispensa consulta pública e publicação prévia.",
          "A autoridade nacional definirá, por regulamento próprio sobre sanções administrativas, objeto de consulta pública, as metodologias de cálculo do valor-base das multas, previamente publicadas e fundamentadas.",
          "O regulamento de sanções é editado pelo controlador sancionado."
      ],
      "certa": 2,
      "porque": "O art. 53 manda a ANPD definir, em regulamento com consulta pública, metodologias prévias e fundamentadas para o valor-base das multas.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-lgpd-55-A",
      "leiId": "lgpd",
      "numero": "55-A",
      "ref": "LGPD · Art. 55-A",
      "area": "Civil",
      "q": "Discute-se a natureza jurídica da ANPD. Segundo a LGPD:",
      "alts": [
          "É órgão sem autonomia, subordinado hierarquicamente a secretaria ministerial, sem patrimônio próprio.",
          "É empresa pública com sede em São Paulo e finalidade lucrativa.",
          "É autarquia vinculada ao Poder Judiciário, sem autonomia decisória.",
          "É autarquia de natureza especial vinculada ao Ministério da Justiça e Segurança Pública, com autonomia funcional, técnica, decisória, administrativa e financeira, patrimônio próprio e sede e foro no Distrito Federal."
      ],
      "certa": 3,
      "porque": "O art. 55-A cria a ANPD como autarquia de natureza especial vinculada ao Ministério da Justiça e Segurança Pública, com as autonomias indicadas e sede no Distrito Federal.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-lgpd-55-C",
      "leiId": "lgpd",
      "numero": "55-C",
      "ref": "LGPD · Art. 55-C",
      "area": "Civil",
      "q": "Estrutura-se a composição da ANPD. Segundo a LGPD, ela é composta, entre outros, por:",
      "alts": [
          "Conselho Diretor, órgão máximo de direção, Conselho Nacional de Proteção de Dados Pessoais e da Privacidade, Corregedoria, Ouvidoria, Procuradoria, Auditoria e unidades administrativas e especializadas.",
          "Apenas Conselho Diretor e Ouvidoria, sem corregedoria ou unidades especializadas.",
          "Conselho Diretor subordinado ao Conselho Nacional, órgão máximo de direção.",
          "Somente unidades administrativas, vedada a existência de Procuradoria e Auditoria."
      ],
      "certa": 0,
      "porque": "O art. 55-C enumera a composição da ANPD, com o Conselho Diretor como órgão máximo de direção.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-lgpd-55-J",
      "leiId": "lgpd",
      "numero": "55-J",
      "ref": "LGPD · Art. 55-J",
      "area": "Civil",
      "q": "Titular reclama à ANPD contra controlador após reclamação não solucionada no prazo regulamentar. Segundo a LGPD, compete à ANPD, entre outras atribuições:",
      "alts": [
          "Aplicar sanções sem processo administrativo nem direito de recurso.",
          "Zelar pela proteção dos dados pessoais, fiscalizar e aplicar sanções com contraditório, ampla defesa e recurso, e apreciar petições de titular contra controlador após reclamação não solucionada no prazo regulamentar.",
          "Apreciar petição do titular ainda que ele nunca tenha reclamado ao controlador.",
          "Zelar apenas pelos segredos comercial e industrial, sem proteger dados pessoais."
      ],
      "certa": 1,
      "porque": "O art. 55-J lista competências da ANPD, incluindo fiscalização e sanções com garantias processuais e apreciação de petições após reclamação infrutífera ao controlador.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-lgpd-58-A",
      "leiId": "lgpd",
      "numero": "58-A",
      "ref": "LGPD · Art. 58-A",
      "area": "Civil",
      "q": "Conselho Nacional de Proteção de Dados Pessoais e da Privacidade é instalado. Segundo a LGPD, ele será composto de:",
      "alts": [
          "15 representantes, todos do Poder Executivo federal.",
          "23 representantes, vedada a participação da sociedade civil e de instituições científicas.",
          "23 representantes, titulares e suplentes, incluídos 5 do Poder Executivo federal, representantes do Congresso, do Judiciário, do Ministério Público, da sociedade civil, de instituições científicas, de confederações sindicais e dos setores empresarial e laboral.",
          "30 representantes, sendo 10 do setor empresarial."
      ],
      "certa": 2,
      "porque": "O art. 58-A fixa 23 representantes do Conselho Nacional, com a distribuição entre poderes, sociedade civil, academia e setores indicados.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-lgpd-62",
      "leiId": "lgpd",
      "numero": "62",
      "ref": "LGPD · Art. 62",
      "area": "Civil",
      "q": "Questão envolve acesso a dados tratados pela União para fins da LDB e do Sinaes. Segundo a LGPD:",
      "alts": [
          "O acesso é regulado apenas por cada instituição de ensino, sem ANPD nem Inep.",
          "É vedado qualquer regulamento específico sobre dados educacionais tratados pela União.",
          "A competência é exclusiva do Ministério da Fazenda.",
          "A autoridade nacional e o Inep, no âmbito de suas competências, editarão regulamentos específicos para esse acesso e para os dados do Sistema Nacional de Avaliação da Educação Superior."
      ],
      "certa": 3,
      "porque": "O art. 62 atribui à ANPD e ao Inep editar regulamentos específicos sobre os dados educacionais indicados.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-sociedades-anonimas-4-A",
      "leiId": "sociedades-anonimas",
      "numero": "4-A",
      "ref": "Lei 6.404/1976 · Art. 4-A",
      "area": "Empresarial",
      "q": "Acionistas com 12% das ações em circulação de companhia aberta discordam do valor de avaliação da oferta pública de fechamento. Segundo a Lei das S.A., eles poderão:",
      "alts": [
          "Requerer aos administradores, em 15 dias da divulgação do valor, convocação de assembleia especial para deliberar sobre nova avaliação, podendo convocá-la se os administradores não atenderem em 8 dias.",
          "Exigir nova avaliação com apenas 5% das ações em circulação, sem prazo.",
          "Convocar assembleia especial a qualquer tempo, dispensado requerimento fundamentado.",
          "Obter nova avaliação sem ressarcir custos ainda que o novo valor seja igual ou inferior ao inicial."
      ],
      "certa": 0,
      "porque": "O art. 4º-A exige mínimo de 10% das ações em circulação, requerimento fundamentado em 15 dias e convocação pelos acionistas se não atendidos em 8 dias, com ressarcimento se o novo valor não superar o inicial.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-sociedades-anonimas-34",
      "leiId": "sociedades-anonimas",
      "numero": "34",
      "ref": "Lei 6.404/1976 · Art. 34",
      "area": "Empresarial",
      "q": "Estatuto de companhia prevê ações escriturais mantidas em contas de depósito. Segundo a Lei das S.A.:",
      "alts": [
          "Ações escriturais exigem emissão de certificados físicos.",
          "Todas as ações ou classes podem ser mantidas em contas de depósito sem emissão de certificados, somente instituições financeiras autorizadas pela CVM podem manter a escrituração e a companhia responde por erros do serviço, com regresso contra a depositária.",
          "Qualquer empresa pode manter escrituração de ações, sem autorização da CVM.",
          "A companhia nunca responde por erros no serviço de ações escriturais."
      ],
      "certa": 1,
      "porque": "O art. 34 disciplina ações escriturais, escrituração por instituição autorizada pela CVM e responsabilidade da companhia com direito de regresso.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-sociedades-anonimas-40",
      "leiId": "sociedades-anonimas",
      "numero": "40",
      "ref": "Lei 6.404/1976 · Art. 40",
      "area": "Empresarial",
      "q": "Ação nominativa é gravada com usufruto e promessa de venda. Segundo a Lei das S.A.:",
      "alts": [
          "Ônus sobre ação nominativa dispensam averbação para valer contra terceiros.",
          "A averbação de ação escritural é feita apenas no estatuto social.",
          "Usufruto, fideicomisso, alienação fiduciária e demais ônus devem ser averbados no livro de Registro de Ações Nominativas, e, mediante averbação, promessa de venda e direito de preferência são oponíveis a terceiros.",
          "Promessa de venda averbada não é oponível a terceiros em nenhuma hipótese."
      ],
      "certa": 2,
      "porque": "O art. 40 manda averbar ônus no livro próprio ou nos livros da instituição financeira, tornando promessa de venda e preferência oponíveis a terceiros mediante averbação.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-sociedades-anonimas-48",
      "leiId": "sociedades-anonimas",
      "numero": "48",
      "ref": "Lei 6.404/1976 · Art. 48",
      "area": "Empresarial",
      "q": "Companhia emite partes beneficiárias gratuitas a investidores, sem destinação beneficente a empregados. Segundo a Lei das S.A.:",
      "alts": [
          "Partes beneficiárias gratuitas podem durar até 20 anos, sem exceção.",
          "O prazo de duração é fixado apenas pela assembleia, vedada previsão estatutária.",
          "Estipulado resgate, é proibida a criação de reserva especial.",
          "O estatuto fixará o prazo de duração, que nas atribuídas gratuitamente não poderá ultrapassar 10 anos, ressalvadas as destinadas a sociedades ou fundações beneficentes dos empregados, e, havendo resgate, criará reserva especial."
      ],
      "certa": 3,
      "porque": "O art. 48 manda o estatuto fixar a duração, limita a gratuita a 10 anos com a exceção beneficente e exige reserva especial se houver resgate.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-sociedades-anonimas-58",
      "leiId": "sociedades-anonimas",
      "numero": "58",
      "ref": "Lei 6.404/1976 · Art. 58",
      "area": "Empresarial",
      "q": "Escritura de emissão prevê debêntures com garantia flutuante. Segundo a Lei das S.A., essa garantia:",
      "alts": [
          "Assegura privilégio geral sobre o ativo da companhia, mas não impede a negociação dos bens que compõem esse ativo, podendo as garantias ser constituídas cumulativamente.",
          "Impede qualquer negociação dos bens do ativo da companhia.",
          "Confere apenas direito de voto nas assembleias gerais.",
          "Não pode cumular-se com garantia real em nenhuma hipótese."
      ],
      "certa": 0,
      "porque": "O art. 58 admite debênture com garantia real, flutuante, sem preferência ou subordinada; a flutuante dá privilégio geral sem impedir negociação do ativo.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-sociedades-anonimas-77",
      "leiId": "sociedades-anonimas",
      "numero": "77",
      "ref": "Lei 6.404/1976 · Art. 77",
      "area": "Empresarial",
      "q": "Companhia quer atribuir bônus de subscrição como vantagem adicional a subscritores de debêntures. Segundo a Lei das S.A.:",
      "alts": [
          "Bônus de subscrição só podem ser atribuídos a administradores da companhia.",
          "Os bônus serão alienados pela companhia ou atribuídos como vantagem adicional aos subscritores de emissões de ações ou debêntures, gozando os acionistas de preferência para subscrever a emissão de bônus.",
          "Acionistas não têm preferência para subscrever emissão de bônus.",
          "Bônus só podem acompanhar emissões de ações, nunca de debêntures."
      ],
      "certa": 1,
      "porque": "O art. 77 prevê alienação ou atribuição de bônus como vantagem adicional a subscritores de ações ou debêntures, com preferência dos acionistas.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-sociedades-anonimas-92",
      "leiId": "sociedades-anonimas",
      "numero": "92",
      "ref": "Lei 6.404/1976 · Art. 92",
      "area": "Empresarial",
      "q": "Constituição de companhia por subscrição pública causa prejuízo por inobservância de preceitos legais e por dolo anterior à constituição. Segundo a Lei das S.A.:",
      "alts": [
          "Ninguém responde por prejuízos anteriores à constituição da companhia.",
          "Apenas as instituições financeiras respondem, nunca os fundadores.",
          "Fundadores e instituições financeiras participantes respondem, no âmbito de suas atribuições, pelos prejuízos da inobservância legal, e os fundadores respondem solidariamente por culpa ou dolo em atos anteriores à constituição.",
          "Os fundadores respondem apenas individualmente, vedada solidariedade."
      ],
      "certa": 2,
      "porque": "O art. 92 responsabiliza fundadores e instituições financeiras participantes e impõe solidariedade dos fundadores por culpa ou dolo anteriores à constituição.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
      "id": "autoral-lote14-sociedades-anonimas-110-A",
      "leiId": "sociedades-anonimas",
      "numero": "110-A",
      "ref": "Lei 6.404/1976 · Art. 110-A",
      "area": "Empresarial",
      "q": "Companhia fechada quer criar classe de ações ordinárias com voto plural de 15 votos por ação. Segundo a Lei das S.A.:",
      "alts": [
          "O voto plural pode chegar a 20 votos por ação ordinária.",
          "Voto plural é vedado em companhia fechada.",
          "Na companhia aberta, a classe pode ser criada a qualquer tempo, mesmo após negociação em mercado organizado.",
          "É admitido voto plural não superior a 10 votos por ação ordinária, na companhia fechada e, na aberta, se criado antes da negociação de ações ou valores mobiliários conversíveis em mercados organizados."
      ],
      "certa": 3,
      "porque": "O art. 110-A admite voto plural até 10 votos por ação ordinária, nas companhias e condições indicadas.",
      "origem": "autoral",
      "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  }
];
