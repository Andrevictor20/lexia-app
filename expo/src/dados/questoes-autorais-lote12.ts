// Questões AUTORAIS lote 12 (2027-01-02): 80 criadas para as
// 10 leis mais fracas do banco na contagem real (grep leiId
// nos questoes*.ts): codigo-eleitoral, drogas, inclusao, ldb,
// licitacoes e sus (38 cada), execucao-penal,
// propriedade-industrial e sociedades-anonimas (39 cada) e
// direitos-autorais (40; empate com maria-da-penha, escolhida
// por ter mais artigos vigentes ainda não usados). Das
// candidatas sugeridas, falencias (56) e previdencia (99)
// ficaram fora por já estarem fortes; licitacoes (38) entrou
// no lugar. 8 questões por lei, no estilo FGV/Cebraspe (caso
// curto + 4 alternativas). Critério: artigo vigente do pacote
// (data/leis/*.json) lido antes da redação, ainda não usado
// pelas questões existentes (grep leiId+numero nos
// questoes*.ts; artigos vetados/revogados/ausentes do pacote
// foram descartados na escolha), gabarito sustentado pelo
// texto do artigo, distrator por troca de prazo/sujeito/
// exceção, certa distribuída entre as 4 posições (2 por
// posição em cada lei). Sem exceções: todos os 80 artigos
// são inéditos no banco. Rotuladas "Autoral Lexia · no estilo
// FGV/Cebraspe": nunca fingir questão de banca. Coordenador
// integra em questoes.ts (este arquivo não é importado ainda
// de propósito).
import type { Questao } from "./questoes.ts";

export const QUESTOES_AUTORAIS_LOTE12: Questao[] = [
  {
    "id": "autoral-lote12-codigo-eleitoral-3",
    "leiId": "codigo-eleitoral",
    "numero": "3",
    "ref": "Código Eleitoral · Art. 3º",
    "area": "Constitucional",
    "q": "Cidadão pretende candidatar-se a cargo eletivo, mas não preenche uma condição legal de elegibilidade. Segundo o Código Eleitoral:",
    "alts": [
      "Qualquer cidadão pode pretender investidura em cargo eletivo, respeitadas as condições constitucionais e legais de elegibilidade e incompatibilidade.",
      "Qualquer cidadão pode pretender investidura em cargo eletivo, independentemente de condições de elegibilidade ou incompatibilidade.",
      "Somente cidadãos filiados há mais de dez anos podem pretender investidura em cargo eletivo.",
      "A investidura em cargo eletivo dispensa o respeito às incompatibilidades previstas em lei."
    ],
    "certa": 0,
    "porque": "O art. 3º assegura a qualquer cidadão pretender cargo eletivo, respeitadas elegibilidade e incompatibilidade constitucionais e legais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-codigo-eleitoral-8",
    "leiId": "codigo-eleitoral",
    "numero": "8",
    "ref": "Código Eleitoral · Art. 8º",
    "area": "Constitucional",
    "q": "Brasileiro nato só se alistou aos 21 anos, sem hipótese de dispensa. Segundo o Código Eleitoral, quem não se alistar até os 19 anos (nato) ou até um ano depois de adquirida a nacionalidade (naturalizado):",
    "alts": [
      "Incorrerá em multa de 30% a 100% sobre o salário-mínimo da região, cobrada apenas após a primeira eleição perdida.",
      "Incorrerá em multa de 3% a 10% sobre o valor do salário-mínimo da região, imposta pelo juiz e cobrada no ato da inscrição eleitoral.",
      "Perderá definitivamente o direito de se alistar eleitor.",
      "Incorrerá em multa fixa de um salário-mínimo, imposta pelo Tribunal Regional Eleitoral."
    ],
    "certa": 1,
    "porque": "O art. 8º prevê multa de 3% a 10% do salário-mínimo regional para o alistamento tardio do nato (19 anos) e do naturalizado (um ano).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-codigo-eleitoral-20",
    "leiId": "codigo-eleitoral",
    "numero": "20",
    "ref": "Código Eleitoral · Art. 20",
    "area": "Constitucional",
    "q": "Interessado quer arguir, perante o Tribunal Superior Eleitoral, a suspeição de um de seus membros por parcialidade partidária. Segundo o Código Eleitoral:",
    "alts": [
      "A suspeição de membro do Tribunal Superior só pode ser arguida pelo Procurador-Geral, nunca por qualquer interessado.",
      "A parcialidade partidária não é motivo admitido para arguir suspeição perante o Tribunal Superior.",
      "Qualquer interessado poderá arguir a suspeição ou impedimento dos membros do Tribunal, do Procurador-Geral ou de funcionários de sua Secretaria, nos casos da lei processual civil ou penal e por motivo de parcialidade partidária, mediante o processo previsto em regimento.",
      "Será legítima a suspeição ainda que o excipiente a provoque ou pratique ato que importe aceitação do arguido."
    ],
    "certa": 2,
    "porque": "O art. 20 admite a arguição por qualquer interessado, inclusive por parcialidade partidária; o parágrafo único torna ilegítima a suspeição provocada ou aceita pelo excipiente.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-codigo-eleitoral-21",
    "leiId": "codigo-eleitoral",
    "numero": "21",
    "ref": "Código Eleitoral · Art. 21",
    "area": "Constitucional",
    "q": "Juiz eleitoral entende inconveniente uma instrução emanada do Tribunal Superior Eleitoral e cogita não cumpri-la. Segundo o Código Eleitoral:",
    "alts": [
      "Os juízes inferiores podem suspender o cumprimento de instruções do Tribunal Superior até confirmação pelo Tribunal Regional.",
      "O cumprimento imediato é devido apenas às decisões judiciais, não às instruções do Tribunal Superior.",
      "Tribunais inferiores cumprem os atos do Tribunal Superior somente se houver concordância do Ministério Público Eleitoral.",
      "Os Tribunais e juízes inferiores devem dar imediato cumprimento às decisões, mandados, instruções e outros atos emanados do Tribunal Superior Eleitoral."
    ],
    "certa": 3,
    "porque": "O art. 21 impõe imediato cumprimento, pelos Tribunais e juízes inferiores, de decisões, mandados, instruções e outros atos do TSE.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-codigo-eleitoral-28",
    "leiId": "codigo-eleitoral",
    "numero": "28",
    "ref": "Código Eleitoral · Art. 28",
    "area": "Constitucional",
    "q": "Tribunal Regional Eleitoral vai deliberar com apenas parte de seus membros presentes. Segundo o Código Eleitoral:",
    "alts": [
      "Os Tribunais Regionais deliberam por maioria de votos, em sessão pública, com a presença da maioria de seus membros; havendo impedimento e não existindo quórum, o membro será substituído por outro da mesma categoria, designado na forma da Constituição.",
      "Os Tribunais Regionais deliberam por maioria de votos, em sessão secreta, com a presença de qualquer número de membros.",
      "Exige-se unanimidade e presença de todos os membros para qualquer deliberação do Tribunal Regional.",
      "No impedimento sem quórum, o substituto será sempre de categoria diversa, indicado pelo Procurador Regional."
    ],
    "certa": 0,
    "porque": "O art. 28 exige maioria de votos, sessão pública e presença da maioria; sem quórum por impedimento, substitui-se por membro da mesma categoria.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-codigo-eleitoral-36",
    "leiId": "codigo-eleitoral",
    "numero": "36",
    "ref": "Código Eleitoral · Art. 36",
    "area": "Constitucional",
    "q": "Vai ser formada a junta eleitoral de uma zona. Segundo o Código Eleitoral:",
    "alts": [
      "As juntas compõem-se de três juízes de direito e de 6 cidadãos de notória idoneidade, nomeados 10 dias antes da eleição.",
      "As juntas eleitorais compõem-se de um juiz de direito, que será o presidente, e de 2 ou 4 cidadãos de notória idoneidade, nomeados 60 dias antes da eleição, depois de aprovação do Tribunal Regional, pelo presidente deste.",
      "Os membros das juntas são nomeados pelo juiz eleitoral da zona, sem aprovação do Tribunal Regional.",
      "Os nomes indicados não são publicados, sendo vedada impugnação pelos partidos."
    ],
    "certa": 1,
    "porque": "O art. 36 prevê juiz de direito presidente mais 2 ou 4 cidadãos idôneos, nomeados 60 dias antes, após aprovação do TRE; os nomes são publicados 10 dias antes da nomeação, com impugnação partidária em 3 dias.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-codigo-eleitoral-40",
    "leiId": "codigo-eleitoral",
    "numero": "40",
    "ref": "Código Eleitoral · Art. 40",
    "area": "Constitucional",
    "q": "Encerrada a votação, discute-se quem apura as eleições da zona e expede diploma aos eleitos municipais. Segundo o Código Eleitoral, compete à Junta Eleitoral:",
    "alts": [
      "Apurar as eleições em 30 dias e expedir diploma aos eleitos para cargos estaduais e federais.",
      "Apenas contar os votos, cabendo ao Tribunal Superior resolver as impugnações da apuração zonal.",
      "Apurar, no prazo de 10 dias, as eleições realizadas nas zonas sob sua jurisdição, resolver impugnações e incidentes da contagem e da apuração, expedir os boletins de apuração e o diploma aos eleitos para cargos municipais.",
      "Expedir diploma aos eleitos municipais somente quando houver uma única junta no município, vedada a atuação conjunta."
    ],
    "certa": 2,
    "porque": "O art. 40 atribui à Junta apurar em 10 dias, resolver impugnações, expedir boletins e diplomas municipais; havendo mais de uma junta, diplomas pela presidida pelo juiz mais antigo.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-codigo-eleitoral-91",
    "leiId": "codigo-eleitoral",
    "numero": "91",
    "ref": "Código Eleitoral · Art. 91",
    "area": "Constitucional",
    "q": "Partido quer registrar separadamente os candidatos a prefeito e a vice-prefeito, em chapas distintas. Segundo o Código Eleitoral:",
    "alts": [
      "Prefeito e vice podem ser registrados em chapas separadas, desde que do mesmo partido.",
      "A chapa é indivisível apenas para presidente e vice, sendo divisível nas eleições municipais.",
      "O registro de senador dispensa o registro de suplente partidário.",
      "O registro de candidatos a presidente e vice, governador e vice ou prefeito e vice far-se-á sempre em chapa única e indivisível, ainda que resulte de aliança de partidos; o de senador, com o do suplente partidário."
    ],
    "certa": 3,
    "porque": "O art. 91 impõe chapa única e indivisível para os cargos majoritários com vice e registro do senador com seu suplente partidário.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-drogas-1",
    "leiId": "drogas",
    "numero": "1",
    "ref": "Lei 11.343/2006 · Art. 1º",
    "area": "Penal",
    "q": "Substância capaz de causar dependência foi incluída em lista atualizada pelo Poder Executivo da União, sem lei específica que a nomeie. Segundo a Lei de Drogas:",
    "alts": [
      "Só são drogas as substâncias nomeadas expressamente no texto da Lei 11.343/2006, vedada lista do Poder Executivo.",
      "Consideram-se drogas as substâncias ou produtos capazes de causar dependência, assim especificados em lei ou relacionados em listas atualizadas periodicamente pelo Poder Executivo da União; a Lei institui o Sisnad e define crimes, entre outras medidas.",
      "A Lei institui o Sisnad apenas para repressão ao tráfico, sem medidas de prevenção, atenção ou reinserção social.",
      "Listas de drogas são atualizadas periodicamente pelo Poder Judiciário da União."
    ],
    "certa": 1,
    "porque": "O art. 1º institui o Sisnad e, no parágrafo único, define drogas também pelas listas atualizadas pelo Poder Executivo da União.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-drogas-22",
    "leiId": "drogas",
    "numero": "22",
    "ref": "Lei 11.343/2006 · Art. 22",
    "area": "Penal",
    "q": "Serviço de atenção a usuário de drogas trata todos os atendidos de forma idêntica, ignorando peculiaridades socioculturais. Segundo a Lei de Drogas, as atividades de atenção e reinserção social devem observar, entre outros:",
    "alts": [
      "Tratamento idêntico para todos, vedadas estratégias diferenciadas conforme peculiaridades socioculturais.",
      "Respeito condicionado à abstinência prévia comprovada do usuário ou dependente.",
      "Respeito ao usuário e ao dependente, independentemente de quaisquer condições, observados direitos fundamentais e princípios do SUS e da Política Nacional de Assistência Social, e adoção de estratégias diferenciadas que considerem as peculiaridades socioculturais dos atendidos e familiares.",
      "Exclusão dos familiares das atividades de atenção e reinserção social."
    ],
    "certa": 2,
    "porque": "O art. 22, I e II, exige respeito incondicional e estratégias diferenciadas conforme as peculiaridades socioculturais, alcançando também familiares.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-drogas-24",
    "leiId": "drogas",
    "numero": "24",
    "ref": "Lei 11.343/2006 · Art. 24",
    "area": "Penal",
    "q": "Município quer conceder benefício a instituição privada que mantém programa de reinserção de dependentes no mercado de trabalho, encaminhados por órgão oficial. Segundo a Lei de Drogas:",
    "alts": [
      "Somente a União poderá conceder tais benefícios, vedada a atuação de Estados e Municípios.",
      "Benefícios só podem ser concedidos a instituições públicas, nunca privadas.",
      "O benefício independe de encaminhamento por órgão oficial, bastando a procura espontânea.",
      "A União, os Estados, o Distrito Federal e os Municípios poderão conceder benefícios às instituições privadas que desenvolverem programas de reinserção no mercado de trabalho do usuário e do dependente de drogas encaminhados por órgão oficial."
    ],
    "certa": 3,
    "porque": "O art. 24 autoriza todos os entes federativos a beneficiar instituições privadas de reinserção laboral de usuários/dependentes encaminhados por órgão oficial.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-drogas-27",
    "leiId": "drogas",
    "numero": "27",
    "ref": "Lei 11.343/2006 · Art. 27",
    "area": "Penal",
    "q": "Juiz aplicou ao usuário uma das penas do capítulo próprio e cogita substituí-la depois. Segundo a Lei de Drogas:",
    "alts": [
      "As penas previstas nesse capítulo poderão ser aplicadas isolada ou cumulativamente, bem como substituídas a qualquer tempo, ouvidos o Ministério Público e o defensor.",
      "As penas só podem ser aplicadas cumulativamente, vedada a aplicação isolada.",
      "A substituição só é possível antes do trânsito em julgado e sem ouvir o defensor.",
      "Substituída a pena, é dispensada a oitiva do Ministério Público."
    ],
    "certa": 0,
    "porque": "O art. 27 permite aplicação isolada ou cumulativa e substituição a qualquer tempo, ouvidos MP e defensor.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-drogas-47",
    "leiId": "drogas",
    "numero": "47",
    "ref": "Lei 11.343/2006 · Art. 47",
    "area": "Penal",
    "q": "Na sentença condenatória, avaliação de profissional de saúde competente atesta que o agente necessita de tratamento. Segundo a Lei de Drogas:",
    "alts": [
      "O encaminhamento para tratamento independe de avaliação de profissional de saúde.",
      "O juiz determinará o encaminhamento do agente para tratamento, com base nessa avaliação e observado o disposto no art. 26 da Lei.",
      "Atestada a necessidade, o juiz apenas recomenda o tratamento, sem determiná-lo na sentença.",
      "A avaliação deve ser feita exclusivamente pelo Ministério Público."
    ],
    "certa": 1,
    "porque": "O art. 47 manda o juiz, na sentença condenatória e com base em avaliação de profissional de saúde competente, determinar o encaminhamento para tratamento.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-drogas-48",
    "leiId": "drogas",
    "numero": "48",
    "ref": "Lei 11.343/2006 · Art. 48",
    "area": "Penal",
    "q": "Agente praticou apenas a conduta do art. 28, sem concurso com os crimes dos arts. 33 a 37. Segundo a Lei de Drogas:",
    "alts": [
      "Será processado pelo rito ordinário do CPP, vedada a Lei dos Juizados Especiais Criminais.",
      "O concurso com crimes dos arts. 33 a 37 é irrelevante para definir o rito do art. 28.",
      "Será processado e julgado na forma dos arts. 60 e seguintes da Lei 9.099/1995 (Juizados Especiais Criminais), aplicando-se subsidiariamente ao procedimento do título o CPP e a Lei de Execução Penal.",
      "Ao procedimento não se aplicam, nem subsidiariamente, o CPP e a Lei de Execução Penal."
    ],
    "certa": 2,
    "porque": "O art. 48, § 1º, remete a conduta do art. 28, sem concurso com os arts. 33 a 37, aos Juizados Especiais Criminais; o caput prevê aplicação subsidiária do CPP e da LEP.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-drogas-49",
    "leiId": "drogas",
    "numero": "49",
    "ref": "Lei 11.343/2006 · Art. 49",
    "area": "Penal",
    "q": "Em processo por tráfico (art. 33, caput), testemunha colaboradora está ameaçada. Segundo a Lei de Drogas:",
    "alts": [
      "Os instrumentos protetivos da Lei 9.807/1999 são vedados nos crimes de tráfico.",
      "A proteção alcança apenas testemunhas, excluídos colaboradores.",
      "O juiz empregará os instrumentos protetivos ainda que as circunstâncias não o recomendem, em qualquer conduta da Lei.",
      "Tratando-se das condutas dos arts. 33, caput e § 1º, e 34 a 37, o juiz, sempre que as circunstâncias o recomendem, empregará os instrumentos protetivos de colaboradores e testemunhas previstos na Lei 9.807/1999."
    ],
    "certa": 3,
    "porque": "O art. 49 prevê, para os arts. 33, caput e § 1º, e 34 a 37, o emprego dos instrumentos da Lei 9.807/1999 quando as circunstâncias recomendarem.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-drogas-51",
    "leiId": "drogas",
    "numero": "51",
    "ref": "Lei 11.343/2006 · Art. 51",
    "area": "Penal",
    "q": "Inquérito por crime da Lei de Drogas tem indiciado preso; outro, indiciado solto. Segundo a Lei:",
    "alts": [
      "O inquérito será concluído em 30 dias, se o indiciado estiver preso, e em 90 dias, quando solto, prazos que podem ser duplicados pelo juiz, ouvido o Ministério Público, mediante pedido justificado da autoridade policial.",
      "Os prazos são de 90 dias para preso e 30 dias para solto, improrrogáveis.",
      "A duplicação dos prazos é decidida pela autoridade policial, sem ouvir o Ministério Público.",
      "Preso ou solto, o prazo é sempre de 15 dias."
    ],
    "certa": 0,
    "porque": "O art. 51 fixa 30 dias (preso) e 90 dias (solto), duplicáveis pelo juiz, ouvido o MP, a pedido justificado da polícia judiciária.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-inclusao-13",
    "leiId": "inclusao",
    "numero": "13",
    "ref": "Lei 13.146/2015 · Art. 13",
    "area": "Social",
    "q": "Pessoa com deficiência recusou atendimento de saúde, mas surge risco de morte. Segundo a Lei Brasileira de Inclusão:",
    "alts": [
      "Pode ser atendida sem consentimento sempre que a equipe de saúde julgar conveniente.",
      "Mesmo em risco de morte, é absolutamente vedado atender sem consentimento prévio.",
      "Somente será atendida sem seu consentimento prévio, livre e esclarecido em casos de risco de morte e de emergência em saúde, resguardado seu superior interesse e adotadas as salvaguardas legais cabíveis.",
      "O atendimento sem consentimento dispensa salvaguardas legais e o superior interesse da pessoa."
    ],
    "certa": 2,
    "porque": "O art. 13 admite atendimento sem consentimento prévio, livre e esclarecido só em risco de morte e emergência em saúde, com salvaguardas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-inclusao-17",
    "leiId": "inclusao",
    "numero": "17",
    "ref": "Lei 13.146/2015 · Art. 17",
    "area": "Social",
    "q": "Pessoa com deficiência e sua família não sabem como acessar políticas públicas disponíveis. Segundo a LBI:",
    "alts": [
      "A orientação cabe apenas ao SUS, vedada a atuação articulada do Suas.",
      "Informações sobre políticas públicas são prestadas só à pessoa com deficiência, excluída a família.",
      "Os serviços podem fornecer informações apenas nas áreas de saúde e assistência social.",
      "Os serviços do SUS e do Suas deverão promover ações articuladas para garantir à pessoa com deficiência e sua família informações, orientações e formas de acesso às políticas públicas, visando à plena participação social."
    ],
    "certa": 3,
    "porque": "O art. 17 impõe ações articuladas de SUS e Suas para informações e acesso a políticas públicas, em áreas variadas, à pessoa e à família.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-inclusao-21",
    "leiId": "inclusao",
    "numero": "21",
    "ref": "Lei 13.146/2015 · Art. 21",
    "area": "Social",
    "q": "Esgotaram-se os meios de atenção à saúde da pessoa com deficiência no local de residência e ela precisa tratar-se fora. Segundo a LBI:",
    "alts": [
      "Será prestado atendimento fora de domicílio, para diagnóstico e tratamento, garantidos o transporte e a acomodação da pessoa com deficiência e de seu acompanhante.",
      "O atendimento fora de domicílio cobre apenas o tratamento, nunca o diagnóstico.",
      "Transporte e acomodação são garantidos só à pessoa com deficiência, excluído o acompanhante.",
      "Esgotados os meios locais, o atendimento fora de domicílio é facultativo e sem garantia de transporte."
    ],
    "certa": 0,
    "porque": "O art. 21 garante atendimento fora de domicílio para diagnóstico e tratamento, com transporte e acomodação da pessoa e do acompanhante.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-inclusao-23",
    "leiId": "inclusao",
    "numero": "23",
    "ref": "Lei 13.146/2015 · Art. 23",
    "area": "Social",
    "q": "Plano privado de saúde cobra valor diferenciado de pessoa com deficiência em razão de sua condição. Segundo a LBI:",
    "alts": [
      "A cobrança diferenciada é permitida se prevista em contrato do plano de saúde.",
      "São vedadas todas as formas de discriminação contra a pessoa com deficiência, inclusive por cobrança de valores diferenciados por planos e seguros privados de saúde em razão de sua condição.",
      "A vedação alcança apenas planos públicos, não os privados.",
      "Discriminação é vedada, mas a cobrança diferenciada por condição de deficiência é exceção expressa."
    ],
    "certa": 1,
    "porque": "O art. 23 veda toda discriminação, inclusive cobrança diferenciada por planos e seguros privados de saúde.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-inclusao-24",
    "leiId": "inclusao",
    "numero": "24",
    "ref": "Lei 13.146/2015 · Art. 24",
    "area": "Social",
    "q": "Serviço público de saúde não oferece comunicação acessível a pessoa com deficiência com necessidades complexas de comunicação. Segundo a LBI:",
    "alts": [
      "O acesso acessível é assegurado apenas nos serviços públicos, excluídos os privados.",
      "A capacitação das equipes é eventual, vedada a forma permanente.",
      "É assegurado o acesso aos serviços de saúde públicos e privados e às informações por tecnologia assistiva e todas as formas de comunicação previstas na Lei; os serviços públicos implementarão comunicação aumentativa e alternativa de baixa tecnologia e capacitarão permanentemente suas equipes.",
      "Tecnologia assistiva não pode ser usada para acesso às informações de saúde."
    ],
    "certa": 2,
    "porque": "O art. 24 assegura acesso público e privado com tecnologia assistiva e comunicação acessível, com implementação e capacitação permanente nos serviços públicos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-inclusao-30",
    "leiId": "inclusao",
    "numero": "30",
    "ref": "Lei 13.146/2015 · Art. 30",
    "area": "Social",
    "q": "Candidato com deficiência inscreve-se em processo seletivo de instituição de ensino superior privada. Segundo a LBI, devem ser adotadas medidas como:",
    "alts": [
      "As medidas valem só para instituições públicas, nunca privadas.",
      "O formulário de inscrição não pode conter campos sobre recursos de acessibilidade.",
      "Provas em formatos acessíveis são vedadas por quebrarem a isonomia do processo seletivo.",
      "Atendimento preferencial nas dependências e serviços da instituição e formulário de inscrição com campos específicos para informar os recursos de acessibilidade e tecnologia assistiva necessários, além de provas em formatos acessíveis."
    ],
    "certa": 3,
    "porque": "O art. 30 impõe, em IES e educação profissional públicas e privadas, atendimento preferencial, formulário com campos de acessibilidade e provas acessíveis.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-inclusao-31",
    "leiId": "inclusao",
    "numero": "31",
    "ref": "Lei 13.146/2015 · Art. 31",
    "area": "Social",
    "q": "Pessoa com deficiência em situação de dependência, sem autossustentabilidade e com vínculos familiares fragilizados, precisa de moradia. Segundo a LBI:",
    "alts": [
      "Ela tem direito à moradia digna, inclusive em residência inclusiva, cuja proteção integral será prestada no âmbito do Suas a quem esteja em dependência, sem condições de autossustentabilidade e com vínculos familiares fragilizados ou rompidos.",
      "Moradia digna só é reconhecida no seio da família natural, vedada a residência inclusiva.",
      "A residência inclusiva é prestada no âmbito do SUS, nunca do Suas.",
      "O poder público não deve apoiar moradia para a vida independente da pessoa com deficiência."
    ],
    "certa": 0,
    "porque": "O art. 31 reconhece moradia digna em várias formas, inclusive residência inclusiva no Suas, e apoio público à moradia para vida independente.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-inclusao-32",
    "leiId": "inclusao",
    "numero": "32",
    "ref": "Lei 13.146/2015 · Art. 32",
    "area": "Social",
    "q": "Programa habitacional subsidiado com recursos públicos não reservou unidades para pessoas com deficiência. Segundo a LBI:",
    "alts": [
      "A reserva mínima é de 30% das unidades habitacionais.",
      "A pessoa com deficiência ou seu responsável goza de prioridade na aquisição de imóvel para moradia própria, com reserva de, no mínimo, 3% das unidades habitacionais e acessibilidade nas áreas comuns e unidades do piso térreo em edificação multifamiliar.",
      "A prioridade vale apenas para aquisição por responsável, nunca pela própria pessoa com deficiência.",
      "Em edificação multifamiliar, dispensa-se acessibilidade nas áreas de uso comum."
    ],
    "certa": 1,
    "porque": "O art. 32 assegura prioridade habitacional, reserva mínima de 3% e acessibilidade em áreas comuns e térreo, com adaptação razoável nos demais pisos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-ldb-15",
    "leiId": "ldb",
    "numero": "15",
    "ref": "LDB · Art. 15",
    "area": "Social",
    "q": "Escola pública de educação básica quer gerir seus recursos com alguma autonomia. Segundo a LDB:",
    "alts": [
      "A autonomia é apenas pedagógica, vedadas a administrativa e a de gestão financeira.",
      "A autonomia dispensa a observância das normas gerais de direito financeiro público.",
      "Unidades escolares privadas são as únicas destinatárias da autonomia progressiva.",
      "Os sistemas de ensino assegurarão às unidades escolares públicas de educação básica progressivos graus de autonomia pedagógica, administrativa e de gestão financeira, observadas as normas gerais de direito financeiro público."
    ],
    "certa": 3,
    "porque": "O art. 15 assegura autonomia pedagógica, administrativa e financeira progressiva às escolas públicas de educação básica.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-ldb-16",
    "leiId": "ldb",
    "numero": "16",
    "ref": "LDB · Art. 16",
    "area": "Social",
    "q": "Instituição de educação superior mantida pela iniciativa privada questiona a qual sistema pertence. Segundo a LDB, o sistema federal de ensino compreende:",
    "alts": [
      "As instituições de ensino mantidas pela União, as instituições de educação superior mantidas pela iniciativa privada e os órgãos federais de educação.",
      "Apenas as instituições mantidas pela União e os órgãos federais, excluídas as privadas de educação superior.",
      "Todas as instituições de educação básica privadas do país.",
      "As instituições mantidas pelos Estados e Municípios, exclusivamente."
    ],
    "certa": 0,
    "porque": "O art. 16 inclui no sistema federal as instituições da União, as de educação superior privadas e os órgãos federais de educação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-ldb-37",
    "leiId": "ldb",
    "numero": "37",
    "ref": "LDB · Art. 37",
    "area": "Social",
    "q": "Trabalhador adulto não concluiu o ensino médio na idade própria e busca retomar os estudos. Segundo a LDB:",
    "alts": [
      "A EJA destina-se apenas a quem não concluiu o ensino fundamental, excluído o médio.",
      "A educação de jovens e adultos destina-se a quem não teve acesso ou continuidade de estudos nos ensinos fundamental e médio na idade própria, constituindo instrumento de educação e aprendizagem ao longo da vida, com oportunidades gratuitas asseguradas pelos sistemas de ensino.",
      "As oportunidades educacionais da EJA são necessariamente pagas pelo aluno.",
      "O Poder Público não deve estimular o acesso e a permanência do trabalhador na EJA."
    ],
    "certa": 1,
    "porque": "O art. 37 destina a EJA a quem não estudou na idade própria (fundamental e médio), com gratuidade e estímulo ao trabalhador.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-ldb-38",
    "leiId": "ldb",
    "numero": "38",
    "ref": "LDB · Art. 38",
    "area": "Social",
    "q": "Jovem de 16 anos quer exame supletivo de conclusão do ensino médio; outro, de 19, também. Segundo a LDB:",
    "alts": [
      "O exame de conclusão do ensino médio é aberto aos maiores de 15 anos.",
      "O exame de conclusão do ensino fundamental exige idade mínima de 18 anos.",
      "Os exames supletivos realizam-se no nível de conclusão do ensino fundamental para maiores de 15 anos e no de conclusão do ensino médio para maiores de 18 anos, compreendendo a base nacional comum do currículo.",
      "Conhecimentos adquiridos por meios informais não podem ser aferidos nem reconhecidos por exames."
    ],
    "certa": 2,
    "porque": "O art. 38 fixa maiores de 15 anos (fundamental) e maiores de 18 anos (médio), com reconhecimento de saberes informais por exames.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-ldb-40",
    "leiId": "ldb",
    "numero": "40",
    "ref": "LDB · Art. 40",
    "area": "Social",
    "q": "Curso de educação profissional será oferecido no ambiente de trabalho, articulado ao ensino regular. Segundo a LDB:",
    "alts": [
      "A educação profissional só pode ocorrer em instituições especializadas, vedado o ambiente de trabalho.",
      "É vedada a articulação da educação profissional com o ensino regular.",
      "Estratégias de educação continuada não podem desenvolver educação profissional.",
      "A educação profissional será desenvolvida em articulação com o ensino regular ou por diferentes estratégias de educação continuada, em instituições especializadas ou no ambiente de trabalho."
    ],
    "certa": 3,
    "porque": "O art. 40 admite educação profissional articulada ao ensino regular ou por educação continuada, em instituições especializadas ou no trabalho.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-ldb-41",
    "leiId": "ldb",
    "numero": "41",
    "ref": "LDB · Art. 41",
    "area": "Social",
    "q": "Profissional aprendeu no trabalho conhecimentos de educação profissional e quer certificação para concluir estudos. Segundo a LDB:",
    "alts": [
      "O conhecimento adquirido na educação profissional e tecnológica, inclusive no trabalho, poderá ser objeto de avaliação, reconhecimento e certificação para prosseguimento ou conclusão de estudos.",
      "Conhecimento adquirido no trabalho nunca pode ser certificado.",
      "A certificação serve apenas para prosseguimento, vedada para conclusão de estudos.",
      "Avaliação e reconhecimento são vedados, admitida só a certificação automática."
    ],
    "certa": 0,
    "porque": "O art. 41 permite avaliar, reconhecer e certificar saberes da educação profissional, inclusive do trabalho, para prosseguir ou concluir estudos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-ldb-42",
    "leiId": "ldb",
    "numero": "42",
    "ref": "LDB · Art. 42",
    "area": "Social",
    "q": "Instituição de educação profissional quer abrir curso especial à comunidade, sem exigir nível de escolaridade. Segundo a LDB:",
    "alts": [
      "A matrícula em curso especial exige sempre o nível de escolaridade do curso regular correspondente.",
      "Além dos cursos regulares, oferecerá cursos especiais abertos à comunidade, condicionada a matrícula à capacidade de aproveitamento e não necessariamente ao nível de escolaridade.",
      "Cursos especiais são fechados à comunidade, restritos a alunos regulares.",
      "A capacidade de aproveitamento é irrelevante para a matrícula."
    ],
    "certa": 1,
    "porque": "O art. 42 prevê cursos especiais abertos à comunidade, com matrícula pela capacidade de aproveitamento, não necessariamente pela escolaridade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-ldb-44",
    "leiId": "ldb",
    "numero": "44",
    "ref": "LDB · Art. 44",
    "area": "Social",
    "q": "Candidato concluiu o ensino médio e avalia cursos de educação superior. Segundo a LDB, ela abrange, entre outros:",
    "alts": [
      "Cursos de graduação abertos a quem não concluiu o ensino médio, sem processo seletivo.",
      "Cursos sequenciais exigem diploma de graduação prévio.",
      "Cursos sequenciais por campo de saber, abertos a quem concluiu o ensino médio ou equivalente e atende aos requisitos da instituição, e cursos de graduação, abertos a quem concluiu o ensino médio ou equivalente e foi classificado em processo seletivo.",
      "Pós-graduação compreende apenas especialização, excluídos mestrado e doutorado."
    ],
    "certa": 2,
    "porque": "O art. 44 lista sequenciais e graduação (ensino médio concluído; graduação com processo seletivo) e pós-graduação com mestrado, doutorado e especialização.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-licitacoes-2",
    "leiId": "licitacoes",
    "numero": "2",
    "ref": "Lei 14.133/2021 · Art. 2º",
    "area": "Administrativo",
    "q": "Administração vai locar imóvel e contratar serviço de tecnologia da informação. Segundo a Lei 14.133/2021, ela se aplica a:",
    "alts": [
      "Alienação e concessão de direito real de uso de bens, compra, locação, concessão e permissão de uso de bens públicos, prestação de serviços, obras e serviços de arquitetura e engenharia e contratações de tecnologia da informação e comunicação.",
      "Apenas a obras e serviços de engenharia, excluídas locação e tecnologia da informação.",
      "Compra e locação, mas nunca concessão ou permissão de uso de bens públicos.",
      "Somente a prestação de serviços técnico-profissionais especializados."
    ],
    "certa": 0,
    "porque": "O art. 2º lista o âmbito de aplicação, incluindo locação, serviços, obras/engenharia e TIC.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-licitacoes-3",
    "leiId": "licitacoes",
    "numero": "3",
    "ref": "Lei 14.133/2021 · Art. 3º",
    "area": "Administrativo",
    "q": "Contrato tem por objeto operação de crédito externo e gestão da dívida pública. Segundo a Lei 14.133/2021:",
    "alts": [
      "Operações de crédito subordinam-se integralmente à Lei, sem exceção.",
      "Não se subordinam ao regime da Lei os contratos de operação de crédito, interno ou externo, e gestão de dívida pública, incluídas contratações de agente financeiro e concessão de garantia relacionadas, nem as contratações sujeitas a normas de legislação própria.",
      "A exclusão alcança só crédito interno, nunca o externo.",
      "Contratações sujeitas a legislação própria subordinam-se sempre à Lei 14.133/2021."
    ],
    "certa": 1,
    "porque": "O art. 3º exclui operações de crédito e gestão de dívida pública e contratações regidas por legislação própria.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-licitacoes-4",
    "leiId": "licitacoes",
    "numero": "4",
    "ref": "Lei 14.133/2021 · Art. 4º",
    "area": "Administrativo",
    "q": "Microempresa disputa licitação de compra de bens cujo item tem valor estimado superior à receita bruta máxima de empresa de pequeno porte. Segundo a Lei 14.133/2021:",
    "alts": [
      "Os benefícios da LC 123/2006 aplicam-se sem qualquer limite de valor do item.",
      "A Lei 14.133/2021 veda aplicar a LC 123/2006 a licitações e contratos.",
      "Aplicam-se às licitações e contratos os arts. 42 a 49 da Lei Complementar 123/2006, mas não ao item cujo valor estimado supere a receita bruta máxima admitida para enquadramento como empresa de pequeno porte.",
      "O limite é a receita bruta máxima de microempresa, e não a de empresa de pequeno porte."
    ],
    "certa": 2,
    "porque": "O art. 4º aplica os arts. 42 a 49 da LC 123/2006, exceto item acima da receita bruta máxima de EPP.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-licitacoes-6",
    "leiId": "licitacoes",
    "numero": "6",
    "ref": "Lei 14.133/2021 · Art. 6º",
    "area": "Administrativo",
    "q": "Em processo licitatório, discute-se a diferença entre órgão e entidade. Segundo a Lei 14.133/2021:",
    "alts": [
      "Órgão é dotado de personalidade jurídica; entidade é mera unidade interna sem personalidade.",
      "Órgão e entidade são sinônimos, ambos com personalidade jurídica.",
      "Administração é o conjunto de órgãos, e Administração Pública, um único órgão atuante.",
      "Órgão é unidade de atuação integrante da estrutura da Administração Pública; entidade é unidade de atuação dotada de personalidade jurídica."
    ],
    "certa": 3,
    "porque": "O art. 6º, I e II, distingue órgão (sem personalidade, integrante da estrutura) de entidade (com personalidade jurídica).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-licitacoes-9",
    "leiId": "licitacoes",
    "numero": "9",
    "ref": "Lei 14.133/2021 · Art. 9º",
    "area": "Administrativo",
    "q": "Agente público inclui no edital exigência que restringe a competição e prefere licitantes sediados no município. Segundo a Lei 14.133/2021:",
    "alts": [
      "É vedado ao agente público admitir, prever, incluir ou tolerar situações que comprometam, restrinjam ou frustrem o caráter competitivo, estabeleçam preferências por naturalidade, sede ou domicílio dos licitantes, ou sejam impertinentes ou irrelevantes para o objeto.",
      "Preferência por sede do licitante é admitida para fomentar a economia local.",
      "A vedação alcança apenas incluir, sendo permitido tolerar restrição à competição.",
      "Exigências impertinentes ao objeto são admitidas se previstas no edital."
    ],
    "certa": 0,
    "porque": "O art. 9º, I, veda frustrar a competição, preferências por naturalidade/sede/domicílio e exigências impertinentes ou irrelevantes.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-licitacoes-14",
    "leiId": "licitacoes",
    "numero": "14",
    "ref": "Lei 14.133/2021 · Art. 14",
    "area": "Administrativo",
    "q": "Autor do projeto básico quer disputar a licitação da obra relacionada ao seu projeto. Segundo a Lei 14.133/2021:",
    "alts": [
      "O autor do projeto básico pode disputar, desde que pessoa física.",
      "Não poderão disputar licitação ou participar da execução do contrato, direta ou indiretamente, o autor do anteprojeto, projeto básico ou executivo, quando a licitação versar sobre obra, serviços ou fornecimento de bens a eles relacionados.",
      "A vedação alcança só a execução do contrato, nunca a disputa da licitação.",
      "Empresa da qual o autor seja detentor de mais de 5% do capital com direito a voto pode participar livremente."
    ],
    "certa": 1,
    "porque": "O art. 14, I e II, veda ao autor do projeto e a empresas a ele ligadas (inclusive mais de 5% do capital votante) disputar ou executar o objeto relacionado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-licitacoes-15",
    "leiId": "licitacoes",
    "numero": "15",
    "ref": "Lei 14.133/2021 · Art. 15",
    "area": "Administrativo",
    "q": "Duas empresas querem disputar licitação em consórcio, sem vedação justificada no processo. Segundo a Lei 14.133/2021:",
    "alts": [
      "Consórcio é sempre vedado, ainda sem justificativa no processo licitatório.",
      "Dispensa-se indicar empresa líder do consórcio.",
      "Pessoa jurídica poderá participar em consórcio, com comprovação de compromisso de constituição, indicação da empresa líder representante perante a Administração e somatório dos quantitativos e valores dos consorciados para habilitação técnica e econômico-financeira.",
      "Para habilitação, conta apenas os quantitativos da empresa líder, vedado o somatório."
    ],
    "certa": 2,
    "porque": "O art. 15 admite consórcio salvo vedação justificada, com compromisso, líder e somatório para habilitação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-licitacoes-16",
    "leiId": "licitacoes",
    "numero": "16",
    "ref": "Lei 14.133/2021 · Art. 16",
    "area": "Administrativo",
    "q": "Cooperativa de profissionais quer participar de licitação indicando nominalmente os cooperados que executarão o objeto. Segundo a Lei 14.133/2021:",
    "alts": [
      "A Administração deve indicar nominalmente os cooperados executores.",
      "Dispensa-se demonstrativo de atuação em regime cooperado.",
      "Cooperativas são vedadas em qualquer licitação.",
      "Cooperativas podem participar se observarem a legislação aplicável, apresentarem demonstrativo de atuação em regime cooperado e qualquer cooperado com igual qualificação for capaz de executar o objeto, vedado à Administração indicar nominalmente pessoas."
    ],
    "certa": 3,
    "porque": "O art. 16 admite cooperativas com regime cooperado comprovado e fungibilidade dos cooperados qualificados, sem indicação nominal pela Administração.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-sus-6-A",
    "leiId": "sus",
    "numero": "6-A",
    "ref": "Lei 8.080/1990 · Art. 6-A",
    "area": "Social",
    "q": "Farmácia pública municipal não divulga seus estoques de medicamentos. Segundo a Lei 8.080/1990:",
    "alts": [
      "A divulgação dos estoques é facultativa e anual.",
      "As instâncias gestoras do SUS são obrigadas a disponibilizar em suas páginas eletrônicas os estoques de medicamentos das farmácias públicas sob sua gestão, com atualização quinzenal, de forma acessível ao cidadão comum.",
      "A obrigação alcança apenas a instância federal do SUS.",
      "Os estoques devem ser divulgados só em Diário Oficial, vedada a internet."
    ],
    "certa": 1,
    "porque": "O art. 6º-A obriga as instâncias gestoras a publicar estoques das farmácias públicas na internet, com atualização quinzenal.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-sus-14-A",
    "leiId": "sus",
    "numero": "14-A",
    "ref": "Lei 8.080/1990 · Art. 14-A",
    "area": "Social",
    "q": "Gestores discutem aspectos operacionais da gestão compartilhada do SUS. Segundo a Lei 8.080/1990:",
    "alts": [
      "As Comissões Intergestores são órgãos de controle externo, sem pactuação entre gestores.",
      "Cabe às Comissões aprovar os planos de saúde, substituindo os conselhos de saúde.",
      "As Comissões Intergestores Bipartite e Tripartite são foros de negociação e pactuação entre gestores quanto aos aspectos operacionais do SUS, decidindo sobre gestão compartilhada em conformidade com os planos de saúde aprovados pelos conselhos de saúde.",
      "A Comissão Tripartite reúne apenas gestores municipais e estaduais, excluída a União."
    ],
    "certa": 2,
    "porque": "O art. 14-A reconhece CIB e CIT como foros de negociação e pactuação operacional, conforme planos aprovados pelos conselhos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-sus-19-C",
    "leiId": "sus",
    "numero": "19-C",
    "ref": "Lei 8.080/1990 · Art. 19-C",
    "area": "Social",
    "q": "Discute-se quem financia o Subsistema de Atenção à Saúde Indígena. Segundo a Lei 8.080/1990:",
    "alts": [
      "O financiamento cabe exclusivamente aos Municípios com população indígena.",
      "O Subsistema é financiado apenas por doações privadas.",
      "Estados e Distrito Federal financiam o Subsistema com recursos próprios, excluída a União.",
      "Caberá à União, com seus recursos próprios, financiar o Subsistema de Atenção à Saúde Indígena."
    ],
    "certa": 3,
    "porque": "O art. 19-C atribui à União, com recursos próprios, financiar o Subsistema de Atenção à Saúde Indígena.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-sus-19-J",
    "leiId": "sus",
    "numero": "19-J",
    "ref": "Lei 8.080/1990 · Art. 19-J",
    "area": "Social",
    "q": "Mulher em exame em unidade privada quer acompanhante maior de idade, sem notificação prévia. Segundo a Lei 8.080/1990:",
    "alts": [
      "Em consultas, exames e procedimentos em unidades públicas ou privadas, toda mulher tem direito a acompanhante maior de idade durante todo o atendimento, independentemente de notificação prévia, de livre indicação da paciente ou de seu representante legal se impossibilitada de manifestar vontade.",
      "O direito ao acompanhante vale só em unidades públicas e exige notificação prévia.",
      "O acompanhante é indicado pela unidade de saúde, não pela paciente.",
      "O acompanhante não tem dever de sigilo sobre as informações de saúde conhecidas."
    ],
    "certa": 0,
    "porque": "O art. 19-J assegura acompanhante maior de idade em unidades públicas ou privadas, sem notificação prévia, indicado pela paciente/representante e obrigado ao sigilo.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-sus-19-T",
    "leiId": "sus",
    "numero": "19-T",
    "ref": "Lei 8.080/1990 · Art. 19-T",
    "area": "Social",
    "q": "Gestor do SUS quer reembolsar medicamento experimental sem autorização da Anvisa. Segundo a Lei 8.080/1990:",
    "alts": [
      "Medicamento experimental pode ser reembolsado se houver prescrição médica.",
      "São vedados, em todas as esferas de gestão do SUS, pagamento, ressarcimento ou reembolso de medicamento, produto e procedimento experimental ou de uso não autorizado pela Anvisa, bem como dispensação ou reembolso de medicamento sem registro na Anvisa, ressalvadas as exceções legais.",
      "A vedação alcança só a esfera federal de gestão do SUS.",
      "Medicamento importado sem registro na Anvisa pode ser dispensado livremente pelo SUS."
    ],
    "certa": 1,
    "porque": "O art. 19-T veda, em todas as esferas, reembolso de experimental/não autorizado e dispensação sem registro na Anvisa, salvo exceções legais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-sus-26-C",
    "leiId": "sus",
    "numero": "26-C",
    "ref": "Lei 8.080/1990 · Art. 26-C",
    "area": "Social",
    "q": "Profissional de saúde prefere atendimento presencial à telessaúde já na primeira consulta. Segundo a Lei 8.080/1990:",
    "alts": [
      "O profissional é obrigado a usar telessaúde na primeira consulta.",
      "A decisão sobre telessaúde cabe exclusivamente ao gestor do serviço.",
      "São asseguradas ao profissional liberdade e completa independência para decidir sobre usar ou não a telessaúde, inclusive na primeira consulta, podendo indicar ou optar pelo atendimento presencial sempre que entender necessário.",
      "Optar pelo presencial só é permitido após a primeira consulta remota."
    ],
    "certa": 2,
    "porque": "O art. 26-C garante liberdade e independência do profissional quanto à telessaúde, inclusive na primeira consulta.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-sus-26-H",
    "leiId": "sus",
    "numero": "26-H",
    "ref": "Lei 8.080/1990 · Art. 26-H",
    "area": "Social",
    "q": "Profissional atende por telessaúde pacientes de outra jurisdição, sem atuar presencialmente nela. Segundo a Lei 8.080/1990:",
    "alts": [
      "Exige-se inscrição secundária em cada jurisdição atendida por telessaúde.",
      "A dispensa vale também para atuação presencial na outra jurisdição.",
      "A inscrição complementar é obrigatória, mas gratuita.",
      "É dispensada a inscrição secundária ou complementar do profissional que exercer a profissão em outra jurisdição exclusivamente por meio da modalidade telessaúde."
    ],
    "certa": 3,
    "porque": "O art. 26-H dispensa inscrição secundária/complementar quando a atuação em outra jurisdição é exclusivamente por telessaúde.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-sus-32",
    "leiId": "sus",
    "numero": "32",
    "ref": "Lei 8.080/1990 · Art. 32",
    "area": "Social",
    "q": "Recursos de doações e de taxas arrecadadas no âmbito do SUS são classificados como de outras fontes. Segundo a Lei 8.080/1990, são de outras fontes os provenientes de:",
    "alts": [
      "Serviços prestados sem prejuízo da assistência à saúde, ajuda, contribuições, doações e donativos, alienações patrimoniais e rendimentos de capital, taxas, multas, emolumentos e preços públicos arrecadados no SUS e rendas eventuais, inclusive comerciais e industriais.",
      "Apenas de doações e donativos, excluídas taxas e multas.",
      "Serviços prestados ainda que com prejuízo da assistência à saúde.",
      "Somente de rendas comerciais, vedadas as industriais."
    ],
    "certa": 0,
    "porque": "O art. 32 lista as outras fontes: serviços sem prejuízo da assistência, doações, alienações/rendimentos, taxas/multas/emolumentos/preços públicos e rendas eventuais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-execucao-penal-1",
    "leiId": "execucao-penal",
    "numero": "1",
    "ref": "Lei 7.210/1984 · Art. 1º",
    "area": "Penal",
    "q": "Discute-se a finalidade da execução penal além de cumprir a sentença. Segundo a Lei de Execução Penal:",
    "alts": [
      "A execução penal objetiva apenas efetivar a sentença, sem relação com integração social.",
      "A integração social alcança o condenado, excluído o internado.",
      "A execução penal tem por objetivo efetivar as disposições de sentença ou decisão criminal e proporcionar condições para a harmônica integração social do condenado e do internado.",
      "O objetivo é proporcionar condições de integração social, dispensado o cumprimento da decisão criminal."
    ],
    "certa": 2,
    "porque": "O art. 1º une efetivação da sentença/decisão criminal e condições para harmônica integração social de condenado e internado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-execucao-penal-5",
    "leiId": "execucao-penal",
    "numero": "5",
    "ref": "Lei 7.210/1984 · Art. 5º",
    "area": "Penal",
    "q": "Condenados com antecedentes e personalidades distintas receberão o mesmo tratamento classificatório. Segundo a LEP:",
    "alts": [
      "A classificação considera apenas o crime cometido, ignorados antecedentes e personalidade.",
      "É vedada a individualização da execução penal.",
      "A classificação serve para uniformizar a execução, não para individualizá-la.",
      "Os condenados serão classificados segundo seus antecedentes e personalidade, para orientar a individualização da execução penal."
    ],
    "certa": 3,
    "porque": "O art. 5º manda classificar por antecedentes e personalidade para orientar a individualização da execução.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-execucao-penal-7",
    "leiId": "execucao-penal",
    "numero": "7",
    "ref": "Lei 7.210/1984 · Art. 7º",
    "area": "Penal",
    "q": "Estabelecimento penal vai compor a Comissão Técnica de Classificação de condenado à pena privativa de liberdade. Segundo a LEP:",
    "alts": [
      "A Comissão, existente em cada estabelecimento, será presidida pelo Diretor e composta, no mínimo, por dois chefes de serviço, um psiquiatra, um psicólogo e um assistente social.",
      "A Comissão é presidida pelo juiz da execução e composta só por agentes penitenciários.",
      "Dispensa-se psiquiatra, psicólogo e assistente social na composição mínima.",
      "Nos demais casos, a Comissão atua junto ao Ministério Público, integrada por promotores."
    ],
    "certa": 0,
    "porque": "O art. 7º prevê Comissão presidida pelo Diretor, com dois chefes de serviço, psiquiatra, psicólogo e assistente social; nos demais casos, junto ao Juízo, com fiscais do Serviço Social.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-execucao-penal-8",
    "leiId": "execucao-penal",
    "numero": "8",
    "ref": "Lei 7.210/1984 · Art. 8º",
    "area": "Penal",
    "q": "Condenado em regime fechado e outro em semiaberto serão avaliados para classificação. Segundo a LEP:",
    "alts": [
      "O exame criminológico é facultativo no regime fechado e obrigatório no semiaberto.",
      "O condenado em regime fechado será submetido a exame criminológico para adequada classificação e individualização da execução; ao exame poderá ser submetido também o condenado em regime semiaberto.",
      "O exame destina-se apenas a aferir periculosidade, sem relação com classificação.",
      "Condenado em regime semiaberto nunca pode ser submetido ao exame."
    ],
    "certa": 1,
    "porque": "O art. 8º impõe exame criminológico no regime fechado e o admite, facultativamente, no semiaberto.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-execucao-penal-9",
    "leiId": "execucao-penal",
    "numero": "9",
    "ref": "Lei 7.210/1984 · Art. 9º",
    "area": "Penal",
    "q": "Comissão precisa de dados sobre a personalidade do condenado. Segundo a LEP, observando a ética profissional e as peças do processo, ela poderá:",
    "alts": [
      "Requisitar dados apenas de repartições públicas, vedados estabelecimentos privados.",
      "Entrevistar pessoas somente com autorização do condenado.",
      "Entrevistar pessoas, requisitar de repartições ou estabelecimentos privados dados e informações sobre o condenado e realizar outras diligências e exames necessários.",
      "Dispensar a ética profissional e as peças do processo no exame."
    ],
    "certa": 2,
    "porque": "O art. 9º autoriza entrevistas, requisição de dados a repartições e estabelecimentos privados e outras diligências/exames, com ética profissional.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-execucao-penal-12",
    "leiId": "execucao-penal",
    "numero": "12",
    "ref": "Lei 7.210/1984 · Art. 12",
    "area": "Penal",
    "q": "Preso reclama falta de alimentação, vestuário e instalações higiênicas. Segundo a LEP:",
    "alts": [
      "A assistência material compreende apenas alimentação, excluídos vestuário e higiene.",
      "A assistência material é devida só ao preso, nunca ao internado.",
      "Instalações higiênicas são facultativas, conforme o estabelecimento.",
      "A assistência material ao preso e ao internado consistirá no fornecimento de alimentação, vestuário e instalações higiênicas."
    ],
    "certa": 3,
    "porque": "O art. 12 define a assistência material como alimentação, vestuário e instalações higiênicas, ao preso e ao internado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-execucao-penal-14",
    "leiId": "execucao-penal",
    "numero": "14",
    "ref": "Lei 7.210/1984 · Art. 14",
    "area": "Penal",
    "q": "Estabelecimento penal não tem estrutura para a assistência médica necessária a preso; há também gestante presa. Segundo a LEP:",
    "alts": [
      "A assistência à saúde, preventiva e curativa, compreende atendimento médico, farmacêutico e odontológico; não aparelhado o estabelecimento, será prestada em outro local, mediante autorização da direção, assegurado acompanhamento médico à mulher, principalmente no pré-natal e pós-parto, extensivo ao recém-nascido.",
      "A assistência à saúde é só curativa, excluída a preventiva e o atendimento odontológico.",
      "Sem estrutura local, a assistência é simplesmente suspensa.",
      "O acompanhamento no pré-natal não se estende ao recém-nascido."
    ],
    "certa": 0,
    "porque": "O art. 14 prevê assistência preventiva e curativa (médica, farmacêutica e odontológica), em outro local se necessário, e acompanhamento à mulher e ao recém-nascido.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-execucao-penal-16",
    "leiId": "execucao-penal",
    "numero": "16",
    "ref": "Lei 7.210/1984 · Art. 16",
    "area": "Penal",
    "q": "Unidade da Federação não mantém assistência jurídica gratuita nos estabelecimentos penais. Segundo a LEP:",
    "alts": [
      "A assistência jurídica gratuita é facultativa e prestada só fora dos estabelecimentos penais.",
      "As Unidades da Federação deverão ter serviços de assistência jurídica, integral e gratuita, pela Defensoria Pública, dentro e fora dos estabelecimentos penais, prestando-lhe auxílio estrutural, pessoal e material e local apropriado de atendimento nos estabelecimentos.",
      "O serviço cabe ao Ministério Público, vedada a Defensoria Pública.",
      "Dispensa-se local apropriado para atendimento do Defensor Público no estabelecimento."
    ],
    "certa": 1,
    "porque": "O art. 16 impõe assistência jurídica integral e gratuita pela Defensoria Pública, dentro e fora dos estabelecimentos, com apoio estrutural e local apropriado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-propriedade-industrial-16",
    "leiId": "propriedade-industrial",
    "numero": "16",
    "ref": "Lei 9.279/1996 · Art. 16",
    "area": "Empresarial",
    "q": "Pedido de patente depositado em país com acordo com o Brasil é depois depositado aqui, com reivindicação de prioridade suplementada 40 dias após o depósito. Segundo a Lei da Propriedade Industrial:",
    "alts": [
      "A suplementação de prioridades pode ocorrer em até 6 meses após o depósito no Brasil.",
      "Fatos ocorridos no prazo de prioridade invalidam o depósito posterior.",
      "Prioridade só existe para depósito em organização internacional, nunca em país com acordo.",
      "Será assegurado direito de prioridade nos prazos do acordo, sem invalidação por fatos ocorridos nesses prazos; a reivindicação é feita no ato do depósito, podendo ser suplementada dentro de 60 dias por outras prioridades anteriores ao depósito no Brasil."
    ],
    "certa": 3,
    "porque": "O art. 16 assegura prioridade nos prazos do acordo e admite suplementação em 60 dias por prioridades anteriores ao depósito brasileiro.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-propriedade-industrial-21",
    "leiId": "propriedade-industrial",
    "numero": "21",
    "ref": "Lei 9.279/1996 · Art. 21",
    "area": "Empresarial",
    "q": "Pedido de patente não atende formalmente aos requisitos, mas contém dados do objeto, depositante e inventor. Segundo a LPI:",
    "alts": [
      "Poderá ser entregue, mediante recibo datado, ao INPI, que estabelecerá exigências a cumprir em 30 dias, sob pena de devolução ou arquivamento; cumpridas, o depósito considera-se efetuado na data do recibo.",
      "O pedido é recusado de imediato, ainda que contenha objeto, depositante e inventor.",
      "As exigências devem ser cumpridas em 90 dias, sem pena de arquivamento.",
      "Cumpridas as exigências, o depósito vale da data do cumprimento, não do recibo."
    ],
    "certa": 0,
    "porque": "O art. 21 admite entrega com recibo datado, exigências em 30 dias e depósito considerado na data do recibo se cumpridas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-propriedade-industrial-26",
    "leiId": "propriedade-industrial",
    "numero": "26",
    "ref": "Lei 9.279/1996 · Art. 26",
    "area": "Empresarial",
    "q": "Depositante quer dividir o pedido de patente em dois, já encerrado o exame. Segundo a LPI:",
    "alts": [
      "A divisão é permitida a qualquer tempo, mesmo após o final do exame.",
      "O pedido poderá ser dividido em dois ou mais, de ofício ou a requerimento do depositante, até o final do exame, desde que o dividido faça referência específica ao original e não exceda a matéria revelada nele.",
      "O pedido dividido pode exceder a matéria revelada no original.",
      "A divisão só pode ser feita de ofício, vedado requerimento do depositante."
    ],
    "certa": 1,
    "porque": "O art. 26 permite divisão até o final do exame, com referência ao original e sem exceder sua matéria; requerimento em desacordo é arquivado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-propriedade-industrial-28",
    "leiId": "propriedade-industrial",
    "numero": "28",
    "ref": "Lei 9.279/1996 · Art. 28",
    "area": "Empresarial",
    "q": "Pedido de patente foi dividido em três. Segundo a LPI:",
    "alts": [
      "Paga-se uma única retribuição pelo pedido original, isentos os divididos.",
      "Retribuições são devidas apenas pelo primeiro pedido dividido.",
      "Cada pedido dividido estará sujeito ao pagamento das retribuições correspondentes.",
      "Pedidos divididos de ofício são isentos, e os a requerimento, não."
    ],
    "certa": 2,
    "porque": "O art. 28 sujeita cada pedido dividido ao pagamento das retribuições correspondentes.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-propriedade-industrial-29",
    "leiId": "propriedade-industrial",
    "numero": "29",
    "ref": "Lei 9.279/1996 · Art. 29",
    "area": "Empresarial",
    "q": "Depositante quer retirar pedido de patente 20 meses após o depósito, sem prioridade anterior. Segundo a LPI:",
    "alts": [
      "A retirada pode ser pedida em até 36 meses do depósito.",
      "Pedido retirado ou abandonado nunca é publicado.",
      "O prazo conta-se da publicação do pedido, não do depósito ou da prioridade.",
      "O pedido retirado ou abandonado será obrigatoriamente publicado, e o pedido de retirada deverá ser apresentado em até 16 meses contados do depósito ou da prioridade mais antiga."
    ],
    "certa": 3,
    "porque": "O art. 29 impõe publicação do pedido retirado/abandonado e prazo de 16 meses para pedir a retirada.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-propriedade-industrial-31",
    "leiId": "propriedade-industrial",
    "numero": "31",
    "ref": "Lei 9.279/1996 · Art. 31",
    "area": "Empresarial",
    "q": "Publicado o pedido de patente, interessado quer apresentar documentos para subsidiar o exame, que o INPI pretende iniciar 30 dias após a publicação. Segundo a LPI:",
    "alts": [
      "Publicado o pedido e até o final do exame, é facultada aos interessados a apresentação de documentos e informações para subsidiar o exame, que não será iniciado antes de decorridos 60 dias da publicação.",
      "Só o depositante pode apresentar documentos para subsidiar o exame.",
      "O exame pode iniciar imediatamente após a publicação do pedido.",
      "Documentos de interessados só são admitidos após o final do exame."
    ],
    "certa": 0,
    "porque": "O art. 31 faculta a interessados subsidiar o exame até seu final e veda iniciá-lo antes de 60 dias da publicação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-propriedade-industrial-33",
    "leiId": "propriedade-industrial",
    "numero": "33",
    "ref": "Lei 9.279/1996 · Art. 33",
    "area": "Empresarial",
    "q": "Depositante deixou passar 40 meses do depósito sem requerer o exame do pedido de patente. Segundo a LPI:",
    "alts": [
      "O prazo para requerer o exame é de 60 meses, sem pena de arquivamento.",
      "O exame deve ser requerido pelo depositante ou qualquer interessado em 36 meses do depósito, sob pena de arquivamento, podendo o pedido ser desarquivado a requerimento do depositante em 60 dias do arquivamento, mediante retribuição específica, sob pena de arquivamento definitivo.",
      "Só o depositante pode requerer o exame, vedado a qualquer interessado.",
      "O desarquivamento pode ser pedido a qualquer tempo, sem retribuição."
    ],
    "certa": 1,
    "porque": "O art. 33 fixa 36 meses para requerer o exame, arquivamento por omissão e desarquivamento em 60 dias com retribuição específica.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-propriedade-industrial-35",
    "leiId": "propriedade-industrial",
    "numero": "35",
    "ref": "Lei 9.279/1996 · Art. 35",
    "area": "Empresarial",
    "q": "No exame técnico do pedido de patente, discute-se o conteúdo do relatório de busca e parecer. Segundo a LPI, ele é relativo a:",
    "alts": [
      "Apenas à patenteabilidade, excluídas exigências técnicas.",
      "Valor econômico da invenção e preço de licenciamento.",
      "Patenteabilidade do pedido, adaptação do pedido à natureza reivindicada, reformulação do pedido ou divisão e exigências técnicas.",
      "Adaptação à natureza reivindicada, vedada sugestão de divisão."
    ],
    "certa": 2,
    "porque": "O art. 35 lista patenteabilidade, adaptação à natureza reivindicada, reformulação/divisão e exigências técnicas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-sociedades-anonimas-13",
    "leiId": "sociedades-anonimas",
    "numero": "13",
    "ref": "Lei 6.404/1976 · Art. 13",
    "area": "Empresarial",
    "q": "Companhia emite ações por preço inferior ao valor nominal; outro subscritor contribui acima do nominal. Segundo a Lei das S.A.:",
    "alts": [
      "É vedada a emissão de ações por preço inferior ao valor nominal, importando a infração nulidade do ato ou operação e responsabilidade dos infratores, sem prejuízo da ação penal; a contribuição que ultrapassar o nominal constitui reserva de capital.",
      "Emissão abaixo do valor nominal é permitida com aprovação da assembleia.",
      "A infração gera apenas responsabilidade civil, sem nulidade do ato.",
      "O excedente sobre o valor nominal integra o capital social, não reserva de capital."
    ],
    "certa": 0,
    "porque": "O art. 13 veda emissão abaixo do nominal, com nulidade e responsabilidade; o ágio do subscritor é reserva de capital.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-sociedades-anonimas-21",
    "leiId": "sociedades-anonimas",
    "numero": "21",
    "ref": "Lei 6.404/1976 · Art. 21",
    "area": "Empresarial",
    "q": "Ações ainda não tiveram o preço de emissão integralmente pago e a companhia quer emiti-las ao portador. Segundo a LSA:",
    "alts": [
      "Ações podem ser ao portador antes do integral pagamento do preço de emissão.",
      "Além dos casos regulados em lei especial, as ações terão obrigatoriamente forma nominativa ou endossável até o integral pagamento do preço de emissão.",
      "Até o pagamento integral, a forma obrigatória é exclusivamente ao portador.",
      "A forma das ações é livre desde a emissão, sem relação com o pagamento."
    ],
    "certa": 1,
    "porque": "O art. 21 impõe forma nominativa ou endossável até o integral pagamento do preço de emissão, ressalvada lei especial.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-sociedades-anonimas-22",
    "leiId": "sociedades-anonimas",
    "numero": "22",
    "ref": "Lei 6.404/1976 · Art. 22",
    "area": "Empresarial",
    "q": "Estatuto de companhia aberta prevê ações ordinárias ao portador não conversíveis. Segundo a LSA:",
    "alts": [
      "O estatuto pode vedar a conversão das ordinárias ao portador da companhia aberta.",
      "A conversão depende da vontade da companhia, não do acionista.",
      "O estatuto determina a forma das ações e a conversibilidade de uma em outra; as ordinárias da companhia aberta e ao menos uma classe das ordinárias da fechada, quando ao portador, serão obrigatoriamente conversíveis, à vontade do acionista, em nominativas endossáveis.",
      "Na companhia fechada, nenhuma classe de ordinárias ao portador precisa ser conversível."
    ],
    "certa": 2,
    "porque": "O art. 22 e seu parágrafo único impõem conversibilidade, à vontade do acionista, das ordinárias ao portador da aberta e de ao menos uma classe da fechada.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-sociedades-anonimas-23",
    "leiId": "sociedades-anonimas",
    "numero": "23",
    "ref": "Lei 6.404/1976 · Art. 23",
    "area": "Empresarial",
    "q": "Companhia quer emitir certificado de ação antes de cumprir as formalidades para seu funcionamento legal; entradas foram em bens. Segundo a LSA:",
    "alts": [
      "Certificado pode ser emitido antes das formalidades de funcionamento, sem nulidade.",
      "Entradas em bens dispensam formalidades de transmissão para emissão do certificado.",
      "A companhia nunca pode cobrar custo de substituição de certificado pedido pelo acionista.",
      "A emissão de certificado só é permitida depois de cumpridas as formalidades necessárias ao funcionamento legal da companhia, sob pena de nulidade do certificado e responsabilidade dos infratores; entradas não em dinheiro exigem ainda formalidades de transmissão dos bens ou realização dos créditos."
    ],
    "certa": 3,
    "porque": "O art. 23 condiciona o certificado ao funcionamento legal e, nas entradas não monetárias, à transmissão dos bens/créditos; pode cobrar substituição pedida.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-sociedades-anonimas-26",
    "leiId": "sociedades-anonimas",
    "numero": "26",
    "ref": "Lei 6.404/1976 · Art. 26",
    "area": "Empresarial",
    "q": "Certificado de ação ao portador terá cupões de dividendos anexados. Segundo a LSA:",
    "alts": [
      "Aos certificados das ações ao portador podem ser anexados cupões relativos a dividendos ou outros direitos, contendo denominação da companhia, lugar da sede, número de ordem do certificado, classe da ação e número de ordem do cupão.",
      "Cupões só podem ser anexados a certificados de ações nominativas.",
      "Os cupões dispensam indicação da classe da ação e do número do certificado.",
      "Cupões relativos a outros direitos, além de dividendos, são vedados."
    ],
    "certa": 0,
    "porque": "O art. 26 admite cupões de dividendos ou outros direitos nos certificados ao portador, com os elementos do parágrafo único.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-sociedades-anonimas-27",
    "leiId": "sociedades-anonimas",
    "numero": "27",
    "ref": "Lei 6.404/1976 · Art. 27",
    "area": "Empresarial",
    "q": "Companhia contrata instituição financeira autorizada pela CVM para escrituração e guarda dos livros de ações. Segundo a LSA:",
    "alts": [
      "Mesmo contratado o agente emissor, a companhia continua emitindo certificados livremente.",
      "Contratado o serviço de agente emissor, somente ele poderá praticar os atos relativos aos registros e emitir certificados, e seu nome constará das publicações e ofertas públicas de valores mobiliários da companhia.",
      "O nome do agente emissor é sigiloso e não consta de ofertas públicas.",
      "Qualquer instituição financeira, mesmo sem autorização da CVM, pode manter o serviço."
    ],
    "certa": 1,
    "porque": "O art. 27 permite contratar agente emissor autorizado pela CVM, com exclusividade dos atos de registro/emissão e nome nas publicações e ofertas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-sociedades-anonimas-31",
    "leiId": "sociedades-anonimas",
    "numero": "31",
    "ref": "Lei 6.404/1976 · Art. 31",
    "area": "Empresarial",
    "q": "Discute-se como se presume a propriedade e como se transfere ação nominativa. Segundo a LSA:",
    "alts": [
      "A propriedade presume-se pela simples posse do certificado, sem inscrição em livro.",
      "A transferência opera-se por endosso no certificado, dispensado termo em livro.",
      "A propriedade presume-se pela inscrição do nome do acionista no livro de Registro de Ações Nominativas ou pelo extrato da instituição custodiante como proprietária fiduciária; a transferência opera-se por termo no livro de Transferência, datado e assinado por cedente e cessionário ou representantes.",
      "Extrato de instituição custodiante não serve para presumir propriedade."
    ],
    "certa": 2,
    "porque": "O art. 31 presume propriedade pela inscrição no livro ou extrato da custodiante e transfere por termo datado e assinado no livro próprio.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-sociedades-anonimas-36",
    "leiId": "sociedades-anonimas",
    "numero": "36",
    "ref": "Lei 6.404/1976 · Art. 36",
    "area": "Empresarial",
    "q": "Estatuto de companhia fechada quer limitar a circulação das ações nominativas impedindo a negociação. Segundo a LSA:",
    "alts": [
      "A limitação pode impedir totalmente a negociação das ações.",
      "Limitação criada por alteração estatutária aplica-se a todos, mesmo sem concordância expressa.",
      "Companhia aberta pode impor as mesmas limitações pelo estatuto, sem restrições.",
      "O estatuto da companhia fechada pode impor limitações à circulação das ações nominativas, desde que as regule minuciosamente e não impeça a negociação nem sujeite o acionista ao arbítrio da administração ou da maioria; limitação criada por alteração estatutária só se aplica a quem com ela expressamente concordar."
    ],
    "certa": 3,
    "porque": "O art. 36 admite limitações minuciosas na fechada, sem impedir negociação nem arbítrio, e alteração só alcança quem concordar expressamente.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-direitos-autorais-10",
    "leiId": "direitos-autorais",
    "numero": "10",
    "ref": "Lei 9.610/1998 · Art. 10",
    "area": "Empresarial",
    "q": "Revista mensal deixou de sair há 8 meses e outro editor quer usar seu título; jornal anual parou há 18 meses. Segundo a Lei de Direitos Autorais:",
    "alts": [
      "Título de obra nunca é protegido, ainda que original e inconfundível.",
      "A proteção abrange o título da obra, se original e inconfundível com o de obra do mesmo gênero divulgada antes por outro autor; o título de publicações periódicas é protegido até um ano após a saída do último número, ou dois anos se anuais.",
      "Periódicos anuais têm proteção de apenas um ano após o último número.",
      "A proteção do título independe de ser inconfundível com obra anterior do mesmo gênero."
    ],
    "certa": 1,
    "porque": "O art. 10 protege título original e inconfundível; periódicos, até um ano após o último número, dois se anuais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-direitos-autorais-19",
    "leiId": "direitos-autorais",
    "numero": "19",
    "ref": "Lei 9.610/1998 · Art. 19",
    "area": "Empresarial",
    "q": "Autor quer registrar sua obra, mas teme que sem registro não tenha direitos. Segundo a LDA:",
    "alts": [
      "O registro é obrigatório para o autor exercer qualquer direito sobre a obra.",
      "É vedado ao autor registrar a obra em órgão público.",
      "É facultado ao autor registrar a sua obra no órgão público definido na Lei 5.988/1973, tratando-se de faculdade, não de condição imposta pelo dispositivo.",
      "O registro só pode ser feito por editora, nunca pelo autor."
    ],
    "certa": 2,
    "porque": "O art. 19 faculta ao autor registrar a obra no órgão público indicado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-direitos-autorais-20",
    "leiId": "direitos-autorais",
    "numero": "20",
    "ref": "Lei 9.610/1998 · Art. 20",
    "area": "Empresarial",
    "q": "Autor vai registrar a obra e pergunta sobre custo do serviço. Segundo a LDA:",
    "alts": [
      "O registro é necessariamente gratuito, vedada retribuição.",
      "O valor da retribuição é fixado livremente pelo autor no pedido.",
      "A retribuição é estabelecida por lei estadual de cada unidade da Federação.",
      "Para os serviços de registro será cobrada retribuição, cujo valor e processo de recolhimento serão estabelecidos por ato do titular do órgão da administração pública federal a que estiver vinculado o registro."
    ],
    "certa": 3,
    "porque": "O art. 20 prevê retribuição pelo registro, com valor e recolhimento por ato do titular do órgão federal vinculado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-direitos-autorais-21",
    "leiId": "direitos-autorais",
    "numero": "21",
    "ref": "Lei 9.610/1998 · Art. 21",
    "area": "Empresarial",
    "q": "Discute-se como se organizam os serviços de registro de obras intelectuais. Segundo a LDA:",
    "alts": [
      "Os serviços de registro serão organizados conforme preceitua o § 2º do art. 17 da Lei 5.988/1973.",
      "Os serviços de registro são organizados por cada Município.",
      "A organização segue o Código Civil, sem remissão à Lei 5.988/1973.",
      "Não há previsão legal sobre a organização dos serviços de registro."
    ],
    "certa": 0,
    "porque": "O art. 21 remete a organização dos serviços de registro ao § 2º do art. 17 da Lei 5.988/1973.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-direitos-autorais-23",
    "leiId": "direitos-autorais",
    "numero": "23",
    "ref": "Lei 9.610/1998 · Art. 23",
    "area": "Empresarial",
    "q": "Coautores divergem sobre o exercício dos direitos da obra, sem convenção entre eles. Segundo a LDA:",
    "alts": [
      "Cada coautor exerce os direitos isoladamente, sem necessidade de comum acordo.",
      "Os coautores exercerão, de comum acordo, os seus direitos, salvo convenção em contrário.",
      "Prevalece sempre a vontade do coautor mais antigo, ainda sem convenção.",
      "Convenção em contrário é vedada entre coautores."
    ],
    "certa": 1,
    "porque": "O art. 23 impõe exercício de comum acordo pelos coautores, salvo convenção em contrário.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-direitos-autorais-25",
    "leiId": "direitos-autorais",
    "numero": "25",
    "ref": "Lei 9.610/1998 · Art. 25",
    "area": "Empresarial",
    "q": "Produtor e roteirista reivindicam o exercício dos direitos morais sobre obra audiovisual. Segundo a LDA:",
    "alts": [
      "Os direitos morais da obra audiovisual cabem exclusivamente ao produtor.",
      "Diretor e roteirista exercem os direitos morais em conjunto, obrigatoriamente.",
      "Cabe exclusivamente ao diretor o exercício dos direitos morais sobre a obra audiovisual.",
      "Obra audiovisual não admite exercício de direitos morais."
    ],
    "certa": 2,
    "porque": "O art. 25 atribui exclusivamente ao diretor o exercício dos direitos morais sobre a obra audiovisual.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-direitos-autorais-26",
    "leiId": "direitos-autorais",
    "numero": "26",
    "ref": "Lei 9.610/1998 · Art. 26",
    "area": "Empresarial",
    "q": "Projeto arquitetônico foi alterado sem consentimento do autor durante a construção, e o proprietário continua atribuindo-lhe a autoria após o repúdio. Segundo a LDA:",
    "alts": [
      "Alterado o projeto sem consentimento, o autor não pode repudiar a autoria.",
      "O repúdio só é possível antes do início da construção.",
      "Após o repúdio, o proprietário pode atribuir a autoria ao autor sem responder por danos.",
      "O autor poderá repudiar a autoria de projeto alterado sem seu consentimento durante a execução ou após a conclusão, e o proprietário responde pelos danos se, após o repúdio, der como sendo do autor a autoria do projeto repudiado."
    ],
    "certa": 3,
    "porque": "O art. 26 permite repudiar projeto alterado sem consentimento, na execução ou após a conclusão, com responsabilidade do proprietário que insistir na atribuição.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote12-direitos-autorais-31",
    "leiId": "direitos-autorais",
    "numero": "31",
    "ref": "Lei 9.610/1998 · Art. 31",
    "area": "Empresarial",
    "q": "Autor autorizou a reprodução de sua obra em livro e a editora quer também adaptá-la para o cinema com a mesma autorização. Segundo a LDA:",
    "alts": [
      "As diversas modalidades de utilização de obras literárias, artísticas ou científicas ou de fonogramas são independentes entre si, e a autorização concedida pelo autor ou produtor não se estende a quaisquer das demais.",
      "Autorizada uma modalidade, todas as demais estão automaticamente autorizadas.",
      "A independência vale só para fonogramas, não para obras literárias.",
      "A autorização do produtor estende-se a todas as modalidades do autor."
    ],
    "certa": 0,
    "porque": "O art. 31 declara independentes as modalidades de utilização; autorização para uma não se estende às demais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
];
