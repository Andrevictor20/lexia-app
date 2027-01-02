// Questões AUTORAIS lote 11 (2027-01-02): 80 criadas para as
// leis fracas inquilinato, maria-da-penha, direitos-autorais,
// ctb, juizados, lindb, lgpd, processo-adm, estatuto-idoso e
// improbidade (8 por lei) — no estilo FGV/Cebraspe (caso
// curto + 4 alternativas). Critério: artigo vigente do pacote
// (data/leis/*.json) lido antes da redação, ainda não usado
// pelas questões existentes (grep leiId+numero nos
// questoes*.ts), gabarito sustentado pelo texto do artigo,
// distrator por troca de prazo/sujeito/exceção, certa
// distribuída entre as 4 posições (2 por posição em cada
// lei). Exceção documentada: a LINDB só tem 6 artigos
// vigentes ainda não usados (13, 16, 18, 27, 29, 30; o 25 é
// vetado), por isso os arts. 22, § 3º, e 26, § 1º, foram
// reusados com foco em parágrafo ainda não explorado.
// Rotuladas "Autoral Lexia · no estilo FGV/Cebraspe": nunca
// fingir questão de banca. Coordenador integra em
// questoes.ts (este arquivo não é importado ainda de
// propósito).
import type { Questao } from "./questoes.ts";

export const QUESTOES_AUTORAIS_LOTE11: Questao[] = [
  {
    "id": "autoral-lote11-inquilinato-7",
    "leiId": "inquilinato",
    "numero": "7",
    "ref": "Lei do Inquilinato · Art. 7º",
    "area": "Civil",
    "q": "Extinguiu-se o usufruto e o nu-proprietário, sem aquiescência escrita à locação feita pelo usufrutuário, quer denunciá-la. Segundo a Lei do Inquilinato:",
    "alts": [
      "A locação poderá ser denunciada, com prazo de trinta dias para a desocupação, devendo a denúncia ser exercitada em noventa dias contados da averbação da extinção do usufruto, presumindo-se, após esse prazo, a concordância na manutenção da locação.",
      "A denúncia exige prazo de noventa dias para desocupação e deve ser exercitada em trinta dias da averbação da extinção do usufruto.",
      "Extinto o usufruto, a locação é sempre mantida, ainda que não tenha havido aquiescência escrita do nu-proprietário.",
      "Passados noventa dias sem denúncia, presume-se a discordância do nu-proprietário e a locação se resolve automaticamente."
    ],
    "certa": 0,
    "porque": "O art. 7º permite a denúncia com 30 dias para desocupação, exercitada em 90 dias da extinção/averbação, sob pena de presunção de concordância.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-inquilinato-11",
    "leiId": "inquilinato",
    "numero": "11",
    "ref": "Lei do Inquilinato · Art. 11",
    "area": "Civil",
    "q": "Locatário de imóvel residencial morre, deixando cônjuge residente no imóvel; em outro caso, morre o locatário de loja. Segundo a Lei do Inquilinato:",
    "alts": [
      "Na locação residencial, sub-roga-se apenas o espólio, vedada a permanência do cônjuge sobrevivente residente.",
      "Na locação residencial, ficam sub-rogados nos direitos e obrigações o cônjuge sobrevivente ou o companheiro e, sucessivamente, os herdeiros necessários e as pessoas que viviam na dependência econômica do falecido, desde que residentes no imóvel; na não residencial, o espólio e, se for o caso, seu sucessor no negócio.",
      "Herdeiros necessários e dependentes econômicos sub-rogam-se ainda que não residam no imóvel, com prioridade sobre o cônjuge.",
      "Na locação não residencial, sub-rogam-se o cônjuge e os dependentes econômicos, excluídos espólio e sucessor no negócio."
    ],
    "certa": 1,
    "porque": "O art. 11 distingue a sub-rogação residencial (cônjuge/companheiro, herdeiros necessários e dependentes residentes) da não residencial (espólio e sucessor no negócio).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-inquilinato-15",
    "leiId": "inquilinato",
    "numero": "15",
    "ref": "Lei do Inquilinato · Art. 15",
    "area": "Civil",
    "q": "Locação principal foi rescindida e o sublocatário quer manter a sublocação contra o locador. Segundo a Lei do Inquilinato:",
    "alts": [
      "Finda a locação principal, a sublocação se mantém automaticamente contra o locador pelo prazo restante.",
      "A sublocação só se resolve se a locação principal terminar por culpa do sublocatário.",
      "Rescindida ou finda a locação, qualquer que seja a causa, resolvem-se as sublocações, assegurado o direito de indenização do sublocatário contra o sublocador.",
      "Resolvida a sublocação, o sublocatário tem indenização assegurada contra o locador, nunca contra o sublocador."
    ],
    "certa": 2,
    "porque": "O art. 15 resolve as sublocações com o fim da locação, qualquer que seja a causa, com indenização do sublocatário contra o sublocador.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-inquilinato-16",
    "leiId": "inquilinato",
    "numero": "16",
    "ref": "Lei do Inquilinato · Art. 16",
    "area": "Civil",
    "q": "Sublocador foi demandado pelo locador e o sublocatário ainda lhe deve valores, vencendo aluguéis durante a lide. Segundo a Lei do Inquilinato:",
    "alts": [
      "O sublocatário responde solidariamente e em primeiro lugar por toda a dívida do sublocador, mesmo sem ser demandado este.",
      "O sublocatário nada responde ao locador, ainda que deva ao sublocador demandado.",
      "A responsabilidade subsidiária do sublocatário exclui os aluguéis vencidos durante a lide.",
      "O sublocatário responde subsidiariamente ao locador pela importância que dever ao sublocador, quando este for demandado, e ainda pelos aluguéis que se vencerem durante a lide."
    ],
    "certa": 3,
    "porque": "O art. 16 prevê responsabilidade subsidiária do sublocatário pelo que dever ao sublocador demandado e pelos aluguéis vencidos na lide.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-inquilinato-20",
    "leiId": "inquilinato",
    "numero": "20",
    "ref": "Lei do Inquilinato · Art. 20",
    "area": "Civil",
    "q": "Locador de imóvel residencial comum exige pagamento antecipado de seis meses de aluguel, sem garantia do art. 42 e fora de locação para temporada. Segundo a Lei do Inquilinato:",
    "alts": [
      "Salvo as hipóteses do art. 42 e da locação para temporada, o locador não poderá exigir o pagamento antecipado do aluguel.",
      "O locador pode exigir pagamento antecipado de qualquer locação, desde que previsto em contrato.",
      "A vedação ao pagamento antecipado vale só para locação para temporada, liberada nas demais.",
      "Pagamento antecipado só é vedado quando houver garantia do art. 42."
    ],
    "certa": 0,
    "porque": "O art. 20 veda exigir aluguel antecipado, salvo as hipóteses do art. 42 e a locação para temporada.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-inquilinato-23",
    "leiId": "inquilinato",
    "numero": "23",
    "ref": "Lei do Inquilinato · Art. 23",
    "area": "Civil",
    "q": "Locatário atrasa o aluguel, modifica a forma interna do imóvel sem consentimento escrito e recusa vistoria combinada. Segundo a Lei do Inquilinato, o locatário é obrigado a:",
    "alts": [
      "Pagar o aluguel até o trigésimo dia útil do mês seguinte, se o contrato silenciar sobre o prazo.",
      "Pagar pontualmente aluguel e encargos no prazo estipulado ou, em sua falta, até o sexto dia útil do mês seguinte ao vencido, não modificar a forma interna ou externa do imóvel sem consentimento prévio e por escrito do locador e permitir a vistoria mediante combinação prévia de dia e hora.",
      "Modificar a forma interna do imóvel livremente, exigido consentimento escrito apenas para a forma externa.",
      "Permitir vistoria a qualquer hora, sem combinação prévia de dia e hora com o locador."
    ],
    "certa": 1,
    "porque": "O art. 23 fixa deveres como pagar até o sexto dia útil na falta de prazo, não modificar o imóvel sem consentimento escrito e permitir vistoria combinada.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-inquilinato-24",
    "leiId": "inquilinato",
    "numero": "24",
    "ref": "Lei do Inquilinato · Art. 24",
    "area": "Civil",
    "q": "Moradores de habitação coletiva multifamiliar considerada em condições precárias pelo Poder Público querem depositar judicialmente aluguel e encargos. Segundo a Lei do Inquilinato:",
    "alts": [
      "O depósito judicial é vedado em habitação coletiva, ainda que precária a construção.",
      "O levantamento dos depósitos é livre ao locador antes de qualquer regularização do imóvel.",
      "Locatários ou sublocatários poderão depositar judicialmente o aluguel e os encargos; o levantamento só será deferido com a comunicação da regularização pela autoridade pública, podendo os depósitos ser levantados, por ordem judicial, para as obras necessárias, e quem deixar o imóvel fica desobrigado do aluguel durante as obras de regularização.",
      "Quem deixar o imóvel durante as obras continua obrigado ao aluguel por todo o período da regularização."
    ],
    "certa": 2,
    "porque": "O art. 24 autoriza o depósito judicial em habitação coletiva precária e regula levantamento, obras e desobrigação de quem sair.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-inquilinato-27",
    "leiId": "inquilinato",
    "numero": "27",
    "ref": "Lei do Inquilinato · Art. 27",
    "area": "Civil",
    "q": "Locador vai vender o imóvel locado a terceiro e avisa o locatário apenas do preço, omitindo forma de pagamento e ônus reais. Segundo a Lei do Inquilinato:",
    "alts": [
      "A preferência do locatário dispensa igualdade de condições com terceiros e comunicação das condições do negócio.",
      "Basta comunicar o preço; forma de pagamento, ônus reais e exame da documentação são informações vedadas ao locatário.",
      "A preferência só existe em dação em pagamento, excluídas venda, promessa de venda e cessão de direitos.",
      "O locatário tem preferência para adquirir o imóvel, em igualdade de condições com terceiros, devendo o locador dar-lhe conhecimento do negócio por notificação judicial, extrajudicial ou outro meio de ciência inequívoca, com todas as condições, em especial preço, forma de pagamento, existência de ônus reais e local e horário para examinar a documentação."
    ],
    "certa": 3,
    "porque": "O art. 27 garante preferência em igualdade de condições, com comunicação completa do negócio ao locatário.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-maria-da-penha-15",
    "leiId": "maria-da-penha",
    "numero": "15",
    "ref": "Lei 11.340/2006 · Art. 15",
    "area": "Social",
    "q": "Mulher em situação de violência doméstica ajuíza processo cível regido pela Lei Maria da Penha e escolhe onde demandar. Segundo a Lei 11.340/2006, é competente, por opção da ofendida, o Juizado:",
    "alts": [
      "Do seu domicílio ou de sua residência, do lugar do fato em que se baseou a demanda ou do domicílio do agressor.",
      "Apenas do domicílio do agressor, vedada opção pelo domicílio da ofendida.",
      "Somente do lugar do fato, excluídos domicílio da ofendida e do agressor.",
      "Do domicílio do Ministério Público, por opção do agressor."
    ],
    "certa": 0,
    "porque": "O art. 15 dá à ofendida a opção entre seu domicílio/residência, o lugar do fato e o domicílio do agressor.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-maria-da-penha-21",
    "leiId": "maria-da-penha",
    "numero": "21",
    "ref": "Lei 11.340/2006 · Art. 21",
    "area": "Social",
    "q": "Agressor preso será solto e a ofendida quer ser avisada; pedem que ela mesma entregue a intimação a ele. Segundo a Lei Maria da Penha:",
    "alts": [
      "A ofendida só é notificada do ingresso do agressor na prisão, nunca da saída.",
      "A ofendida deverá ser notificada dos atos processuais relativos ao agressor, especialmente ingresso e saída da prisão, sem prejuízo da intimação do advogado constituído ou do defensor público, e não poderá entregar intimação ou notificação ao agressor.",
      "A ofendida pode entregar pessoalmente intimação ou notificação ao agressor.",
      "A notificação da ofendida dispensa e impede a intimação do advogado constituído ou do defensor público."
    ],
    "certa": 1,
    "porque": "O art. 21 manda notificar a ofendida, sobretudo de ingresso e saída da prisão, e veda que ela entregue intimação ao agressor.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-maria-da-penha-27",
    "leiId": "maria-da-penha",
    "numero": "27",
    "ref": "Lei 11.340/2006 · Art. 27",
    "area": "Social",
    "q": "Mulher em violência doméstica participará de atos processuais cíveis e criminais sem advogado. Segundo a Lei Maria da Penha:",
    "alts": [
      "O acompanhamento por advogado é exigido só nos atos criminais, vedado nos cíveis.",
      "A mulher deve comparecer sozinha a todos os atos, sem ressalva alguma.",
      "Em todos os atos processuais, cíveis e criminais, a mulher em situação de violência doméstica e familiar deverá estar acompanhada de advogado, ressalvado o previsto no art. 19 da Lei.",
      "O acompanhamento é facultativo e cabe ao agressor escolher o advogado da ofendida."
    ],
    "certa": 2,
    "porque": "O art. 27 exige acompanhamento por advogado em todos os atos cíveis e criminais, ressalvado o art. 19.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-maria-da-penha-28",
    "leiId": "maria-da-penha",
    "numero": "28",
    "ref": "Lei 11.340/2006 · Art. 28",
    "area": "Social",
    "q": "Mulher em violência doméstica busca Defensoria Pública na delegacia e em juízo. Segundo a Lei Maria da Penha:",
    "alts": [
      "O acesso à Defensoria é garantido só em sede judicial, vedado na policial.",
      "O atendimento deve ser genérico, proibido atendimento específico e humanizado.",
      "A garantia alcança apenas mulheres com advogado particular já constituído.",
      "É garantido a toda mulher em situação de violência doméstica e familiar o acesso aos serviços de Defensoria Pública ou de Assistência Judiciária Gratuita, nos termos da lei, em sede policial e judicial, mediante atendimento específico e humanizado."
    ],
    "certa": 3,
    "porque": "O art. 28 garante acesso à Defensoria ou assistência gratuita, em sede policial e judicial, com atendimento específico e humanizado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-maria-da-penha-29",
    "leiId": "maria-da-penha",
    "numero": "29",
    "ref": "Lei 11.340/2006 · Art. 29",
    "area": "Social",
    "q": "Juizado de Violência Doméstica recém-criado estrutura equipe de atendimento multidisciplinar. Segundo a Lei Maria da Penha:",
    "alts": [
      "Os Juizados que vierem a ser criados poderão contar com equipe de atendimento multidisciplinar, integrada por profissionais especializados nas áreas psicossocial, jurídica e de saúde.",
      "A equipe multidisciplinar é vedada nos Juizados de Violência Doméstica.",
      "A equipe só pode ser integrada por profissionais da área policial.",
      "Áreas psicossocial, jurídica e de saúde são expressamente excluídas da equipe."
    ],
    "certa": 0,
    "porque": "O art. 29 prevê equipe multidisciplinar psicossocial, jurídica e de saúde nos Juizados.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-maria-da-penha-30",
    "leiId": "maria-da-penha",
    "numero": "30",
    "ref": "Lei 11.340/2006 · Art. 30",
    "area": "Social",
    "q": "Equipe multidisciplinar é chamada a subsidiar o juiz e a orientar ofendida, agressor e familiares. Segundo a Lei Maria da Penha, compete à equipe, entre outras atribuições da legislação local:",
    "alts": [
      "Fornecer subsídios apenas ao agressor, vedados laudos ao juiz, ao Ministério Público e à Defensoria.",
      "Fornecer subsídios por escrito ao juiz, ao Ministério Público e à Defensoria Pública, mediante laudos ou verbalmente em audiência, e desenvolver trabalhos de orientação, encaminhamento, prevenção e outras medidas voltados para a ofendida, o agressor e os familiares, com especial atenção às crianças e aos adolescentes.",
      "Atuar só por escrito, proibida manifestação verbal em audiência.",
      "Excluir crianças e adolescentes de qualquer atenção especial nos trabalhos de orientação e prevenção."
    ],
    "certa": 1,
    "porque": "O art. 30 atribui à equipe subsidiar juiz, MP e Defensoria e desenvolver orientação, encaminhamento e prevenção.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-maria-da-penha-33",
    "leiId": "maria-da-penha",
    "numero": "33",
    "ref": "Lei 11.340/2006 · Art. 33",
    "area": "Social",
    "q": "Comarca ainda não estruturou Juizado de Violência Doméstica e Familiar contra a Mulher. Segundo a Lei Maria da Penha:",
    "alts": [
      "Sem Juizado estruturado, as causas ficam suspensas até sua criação, sem competência de vara alguma.",
      "As varas criminais acumulam só a competência criminal, vedada a cível.",
      "Enquanto não estruturados os Juizados, as varas criminais acumularão as competências cível e criminal para conhecer e julgar as causas de violência doméstica e familiar contra a mulher, garantido o direito de preferência para o processo e o julgamento dessas causas nas varas criminais.",
      "Nas varas criminais, essas causas devem ir para o fim da fila, proibida preferência."
    ],
    "certa": 2,
    "porque": "O art. 33 faz as varas criminais acumularem competências cível e criminal, com preferência, enquanto não houver Juizado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-maria-da-penha-37",
    "leiId": "maria-da-penha",
    "numero": "37",
    "ref": "Lei 11.340/2006 · Art. 37",
    "area": "Social",
    "q": "Associação de atuação na área, constituída há oito meses, quer defender interesses transindividuais da Lei Maria da Penha. Segundo a Lei 11.340/2006:",
    "alts": [
      "A associação precisa estar constituída há pelo menos cinco anos, sem possibilidade de dispensa judicial.",
      "A defesa transindividual é exclusiva das associações, vedada ao Ministério Público.",
      "O juiz pode dispensar a pré-constituição mesmo havendo outra entidade com representatividade adequada, como regra.",
      "A defesa dos interesses e direitos transindividuais poderá ser exercida, concorrentemente, pelo Ministério Público e por associação de atuação na área, regularmente constituída há pelo menos um ano, podendo o juiz dispensar o requisito da pré-constituição quando não houver outra entidade com representatividade adequada."
    ],
    "certa": 3,
    "porque": "O art. 37 prevê atuação concorrente do MP e de associação constituída há pelo menos um ano, com dispensa judicial excepcional.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-direitos-autorais-11",
    "leiId": "direitos-autorais",
    "numero": "11",
    "ref": "Lei 9.610/1998 · Art. 11",
    "area": "Empresarial",
    "q": "Empresa alega ser autora originária de romance escrito por pessoa física contratada. Segundo a Lei de Direitos Autorais:",
    "alts": [
      "Autor é a pessoa física criadora de obra literária, artística ou científica, podendo a proteção concedida ao autor aplicar-se às pessoas jurídicas nos casos previstos na Lei.",
      "Autor é sempre a pessoa jurídica que financia a obra, ainda que criada por pessoa física.",
      "A proteção do autor nunca pode aplicar-se a pessoas jurídicas, mesmo nos casos previstos na Lei.",
      "Só é autor quem registra a obra, ainda que não a tenha criado."
    ],
    "certa": 0,
    "porque": "O art. 11 define autor como pessoa física criadora e admite proteção a pessoas jurídicas nos casos legais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-direitos-autorais-12",
    "leiId": "direitos-autorais",
    "numero": "12",
    "ref": "Lei 9.610/1998 · Art. 12",
    "area": "Empresarial",
    "q": "Escritora quer identificar-se na obra apenas pelas iniciais e por pseudônimo. Segundo a Lei de Direitos Autorais:",
    "alts": [
      "A identificação do autor exige nome civil completo, vedados iniciais e pseudônimo.",
      "Para se identificar como autor, o criador poderá usar seu nome civil, completo ou abreviado até por suas iniciais, pseudônimo ou qualquer outro sinal convencional.",
      "Pseudônimo é permitido, mas sinal convencional é expressamente proibido.",
      "Nome abreviado só é admitido com autorização judicial prévia."
    ],
    "certa": 1,
    "porque": "O art. 12 permite nome civil completo ou abreviado até as iniciais, pseudônimo ou outro sinal convencional.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-direitos-autorais-13",
    "leiId": "direitos-autorais",
    "numero": "13",
    "ref": "Lei 9.610/1998 · Art. 13",
    "area": "Empresarial",
    "q": "Obra traz, conforme o uso, indicação de autoria de determinada pessoa, sem prova em contrário. Segundo a Lei de Direitos Autorais:",
    "alts": [
      "A indicação de autoria na utilização da obra é irrelevante, ainda sem prova em contrário.",
      "Considera-se autor o editor, sempre que a obra indicar outra pessoa.",
      "Considera-se autor da obra intelectual, não havendo prova em contrário, aquele que, por uma das modalidades de identificação previstas, tiver, em conformidade com o uso, indicada ou anunciada essa qualidade na sua utilização.",
      "A presunção de autoria vale mesmo havendo prova em contrário definitiva."
    ],
    "certa": 2,
    "porque": "O art. 13 presume autor quem tiver essa qualidade indicada ou anunciada na utilização, sem prova em contrário.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-direitos-autorais-14",
    "leiId": "direitos-autorais",
    "numero": "14",
    "ref": "Lei 9.610/1998 · Art. 14",
    "area": "Empresarial",
    "q": "Tradutor traduz obra caída em domínio público e quer impedir outra tradução independente da mesma obra. Segundo a Lei de Direitos Autorais:",
    "alts": [
      "Quem traduz obra em domínio público pode impedir qualquer outra tradução, ainda que independente.",
      "Adaptação de obra em domínio público não gera titularidade alguma de direitos de autor.",
      "A oposição só é vedada quando a outra tradução for cópia da primeira.",
      "É titular de direitos de autor quem adapta, traduz, arranja ou orquestra obra caída no domínio público, não podendo opor-se a outra adaptação, arranjo, orquestração ou tradução, salvo se for cópia da sua."
    ],
    "certa": 3,
    "porque": "O art. 14 reconhece titularidade a quem adapta/traduz obra em domínio público, sem poder opor-se a outra versão que não seja cópia.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-direitos-autorais-16",
    "leiId": "direitos-autorais",
    "numero": "16",
    "ref": "Lei 9.610/1998 · Art. 16",
    "area": "Empresarial",
    "q": "Filme e desenho animado discutem quem são seus coautores. Segundo a Lei de Direitos Autorais:",
    "alts": [
      "São coautores da obra audiovisual o autor do assunto ou argumento literário, musical ou lítero-musical e o diretor, considerando-se coautores de desenhos animados os que criam os desenhos utilizados na obra audiovisual.",
      "Coautor da obra audiovisual é apenas o produtor, excluídos autor do argumento e diretor.",
      "Quem cria os desenhos de desenho animado nunca é considerado coautor.",
      "O diretor é coautor, mas o autor do argumento musical é expressamente excluído."
    ],
    "certa": 0,
    "porque": "O art. 16 reconhece como coautores o autor do assunto/argumento e o diretor, e, nos desenhos animados, os criadores dos desenhos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-direitos-autorais-17",
    "leiId": "direitos-autorais",
    "numero": "17",
    "ref": "Lei 9.610/1998 · Art. 17",
    "area": "Empresarial",
    "q": "Participante de obra coletiva quer proibir seu nome na obra sem perder a remuneração contratada. Segundo a Lei de Direitos Autorais:",
    "alts": [
      "Proibir o nome na obra coletiva faz o participante perder automaticamente a remuneração contratada.",
      "É assegurada a proteção às participações individuais em obras coletivas; qualquer participante, no exercício de seus direitos morais, poderá proibir que se indique ou anuncie seu nome na obra coletiva, sem prejuízo do direito à remuneração contratada, cabendo ao organizador a titularidade dos direitos patrimoniais sobre o conjunto.",
      "A titularidade dos direitos patrimoniais sobre o conjunto cabe a cada participante isoladamente, nunca ao organizador.",
      "Participações individuais em obras coletivas não têm proteção assegurada."
    ],
    "certa": 1,
    "porque": "O art. 17 protege participações individuais, permite vedar o nome sem perder remuneração e dá ao organizador os direitos patrimoniais do conjunto.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-direitos-autorais-32",
    "leiId": "direitos-autorais",
    "numero": "32",
    "ref": "Lei 9.610/1998 · Art. 32",
    "area": "Empresarial",
    "q": "Obra em coautoria indivisível: um coautor quer publicá-la sem consentimento dos demais e há divergência entre eles. Segundo a Lei de Direitos Autorais:",
    "alts": [
      "Qualquer coautor pode publicar sozinho a obra indivisível, sem consentimento e sem responder por perdas e danos.",
      "Havendo divergência, decide sempre o coautor mais antigo, vedada decisão por maioria.",
      "Nenhum coautor poderá, sem consentimento dos demais, publicar a obra ou autorizar-lhe a publicação, salvo na coleção de suas obras completas, sob pena de perdas e danos; havendo divergência, os coautores decidirão por maioria, assegurado ao dissidente não contribuir para as despesas, renunciando à parte nos lucros, e vedar seu nome na obra.",
      "O coautor dissidente é obrigado a contribuir para as despesas e a manter seu nome na obra."
    ],
    "certa": 2,
    "porque": "O art. 32 exige consentimento para publicar obra indivisível em coautoria, decide divergência por maioria e protege o dissidente.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-direitos-autorais-36",
    "leiId": "direitos-autorais",
    "numero": "36",
    "ref": "Lei 9.610/1998 · Art. 36",
    "area": "Empresarial",
    "q": "Jornal publica artigo assinado e, passados quarenta dias, quer continuar explorando-o economicamente sem nova autorização. Segundo a Lei de Direitos Autorais:",
    "alts": [
      "Artigos assinados pertencem economicamente ao editor para sempre, sem prazo de retorno ao autor.",
      "A autorização de artigo assinado dura a periodicidade acrescida de noventa dias.",
      "Escritos não assinados e sem reserva pertencem sempre ao autor, vedado direito do editor mesmo sem convenção contrária.",
      "O direito de utilização econômica dos escritos publicados pela imprensa diária ou periódica, exceto os assinados ou com sinal de reserva, pertence ao editor, salvo convenção em contrário; a autorização para artigos assinados não produz efeito além do prazo da periodicidade acrescido de vinte dias da publicação, findo o qual o autor recobra seu direito."
    ],
    "certa": 3,
    "porque": "O art. 36 dá ao editor a utilização econômica dos escritos não assinados/sem reserva e limita a autorização dos assinados à periodicidade mais vinte dias.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-ctb-1",
    "leiId": "ctb",
    "numero": "1",
    "ref": "CTB · Art. 1º",
    "area": "Administrativo",
    "q": "Órgão de trânsito causou dano a cidadão por erro na manutenção de programa de trânsito seguro e discute sua responsabilidade. Segundo o CTB:",
    "alts": [
      "O trânsito em condições seguras é direito de todos e dever dos órgãos e entidades do Sistema Nacional de Trânsito, que respondem, no âmbito de suas competências, objetivamente, por danos causados aos cidadãos em virtude de ação, omissão ou erro na execução e manutenção de programas, projetos e serviços que garantam esse direito, com prioridade à defesa da vida.",
      "Os órgãos de trânsito respondem apenas subjetivamente, exigida prova de dolo do agente em qualquer dano.",
      "Trânsito seguro é dever só dos condutores, sem dever dos órgãos do Sistema Nacional de Trânsito.",
      "A prioridade das ações de trânsito é a arrecadação, excluídas defesa da vida, saúde e meio-ambiente."
    ],
    "certa": 0,
    "porque": "O art. 1º reconhece trânsito seguro como direito de todos, impõe responsabilidade objetiva aos órgãos e prioridade à defesa da vida.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-ctb-2",
    "leiId": "ctb",
    "numero": "2",
    "ref": "CTB · Art. 2º",
    "area": "Administrativo",
    "q": "Condutor alega que praia aberta à circulação e estacionamento privado de uso coletivo não são vias terrestres para o CTB. Segundo o Código:",
    "alts": [
      "Praias abertas à circulação pública são expressamente excluídas do conceito de vias terrestres.",
      "São vias terrestres urbanas e rurais ruas, avenidas, logradouros, caminhos, passagens, estradas e rodovias, considerando-se também vias terrestres as praias abertas à circulação pública, as vias internas de condomínios de unidades autônomas e as vias e áreas de estacionamento de estabelecimentos privados de uso coletivo.",
      "Vias internas de condomínios de unidades autônomas nunca são vias terrestres para o CTB.",
      "Estacionamento de estabelecimento privado de uso coletivo é área fora do alcance do Código em qualquer hipótese."
    ],
    "certa": 1,
    "porque": "O art. 2º lista vias terrestres e equipara praias abertas, vias internas de condomínios e estacionamentos privados de uso coletivo.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-ctb-32",
    "leiId": "ctb",
    "numero": "32",
    "ref": "CTB · Art. 32",
    "area": "Administrativo",
    "q": "Motorista quer ultrapassar em curva sem visibilidade, em ponte e em travessia de pedestres, sem sinalização permissiva. Segundo o CTB:",
    "alts": [
      "A ultrapassagem em curva sem visibilidade é livre, vedada apenas em retas.",
      "Pontes, viadutos e travessias de pedestres são locais preferenciais de ultrapassagem.",
      "O condutor não poderá ultrapassar veículos em vias com duplo sentido e pista única, nos trechos em curvas e aclives sem visibilidade suficiente, nas passagens de nível, pontes e viadutos e nas travessias de pedestres, exceto quando houver sinalização permitindo a ultrapassagem.",
      "Sinalização permitindo ultrapassagem é irrelevante: a proibição é absoluta mesmo com ela."
    ],
    "certa": 2,
    "porque": "O art. 32 proíbe ultrapassar nos locais listados, exceto com sinalização permitindo.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-ctb-35",
    "leiId": "ctb",
    "numero": "35",
    "ref": "CTB · Art. 35",
    "area": "Administrativo",
    "q": "Condutor fará conversão à esquerda e retorno sem indicar o propósito. Segundo o CTB:",
    "alts": [
      "A indicação do propósito deve ser feita só depois de concluída a conversão.",
      "Gesto convencional de braço é vedado; só a buzina indica deslocamento lateral.",
      "Transposição de faixas e retornos não são deslocamento lateral para esse dever.",
      "Antes de iniciar manobra que implique deslocamento lateral, o condutor deverá indicar seu propósito de forma clara e com a devida antecedência, por meio da luz indicadora de direção ou gesto convencional de braço, entendendo-se por deslocamento lateral transposição de faixas, conversões e retornos."
    ],
    "certa": 3,
    "porque": "O art. 35 exige indicar deslocamento lateral com antecedência, por luz indicadora ou gesto de braço.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-ctb-36",
    "leiId": "ctb",
    "numero": "36",
    "ref": "CTB · Art. 36",
    "area": "Administrativo",
    "q": "Veículo sai de lote lindeiro e ingressa na via, exigindo preferência sobre quem já transita. Segundo o CTB:",
    "alts": [
      "O condutor que for ingressar numa via, procedente de lote lindeiro, deverá dar preferência aos veículos e pedestres que por ela estejam transitando.",
      "Quem sai de lote lindeiro tem preferência sobre veículos e pedestres da via.",
      "A preferência é devida só a veículos, nunca a pedestres que transitam pela via.",
      "Ingressar de lote lindeiro dispensa qualquer cuidado com quem já está na via."
    ],
    "certa": 0,
    "porque": "O art. 36 impõe a quem ingressa de lote lindeiro dar preferência a veículos e pedestres da via.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-ctb-40",
    "leiId": "ctb",
    "numero": "40",
    "ref": "CTB · Art. 40",
    "area": "Administrativo",
    "q": "Motorista dirige à noite, em túnel de dia sob chuva, e motociclista circula de dia sem farol baixo. Segundo o CTB:",
    "alts": [
      "Farol de luz baixa à noite é facultativo, exigido apenas de dia em túneis.",
      "O condutor manterá acesos os faróis por luz baixa à noite e, mesmo durante o dia, em túneis e sob chuva, neblina ou cerração; veículos de transporte coletivo em faixas próprias e motocicletas, motonetas e ciclomotores usarão farol de luz baixa durante o dia e à noite.",
      "Motocicletas só devem usar farol baixo à noite, vedado durante o dia.",
      "Sob chuva, neblina ou cerração durante o dia, os faróis devem permanecer apagados."
    ],
    "certa": 1,
    "porque": "O art. 40 regula luz baixa à noite, em túneis e mau tempo, e farol diurno para coletivo em faixa própria e motocicletas e similares.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-ctb-41",
    "leiId": "ctb",
    "numero": "41",
    "ref": "CTB · Art. 41",
    "area": "Administrativo",
    "q": "Condutor usa buzina longa em área urbana para cumprimentar amigo e, fora da área urbana, para advertir ultrapassagem. Segundo o CTB:",
    "alts": [
      "A buzina pode ser usada em toque longo para qualquer finalidade, inclusive cumprimentos.",
      "Fora das áreas urbanas, é vedado buzinar para advertir propósito de ultrapassagem.",
      "O condutor só poderá fazer uso de buzina, em toque breve, para fazer as advertências necessárias a fim de evitar sinistros e, fora das áreas urbanas, quando for conveniente advertir condutor de que se tem o propósito de ultrapassá-lo.",
      "Evitar sinistros não é situação que autorize uso de buzina, ainda que em toque breve."
    ],
    "certa": 2,
    "porque": "O art. 41 só permite buzina em toque breve para evitar sinistros e, fora de área urbana, advertir ultrapassagem.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-ctb-43",
    "leiId": "ctb",
    "numero": "43",
    "ref": "CTB · Art. 43",
    "area": "Administrativo",
    "q": "Condutor reduz bruscamente a velocidade sem sinalizar e transita muito abaixo do fluxo sem causa justificada. Segundo o CTB, ao regular a velocidade ele deverá:",
    "alts": [
      "Transitar a velocidade anormalmente reduzida obstruindo o fluxo é conduta recomendada sem causa justificada.",
      "Diminuir a velocidade dispensa sinalização e verificação de risco, mesmo sem perigo iminente.",
      "Condições meteorológicas e intensidade do trânsito são irrelevantes para regular a velocidade.",
      "Observar constantemente condições da via, do veículo e da carga, condições meteorológicas e intensidade do trânsito, obedecer aos limites máximos, não obstruir a marcha normal dos demais sem causa justificada e, ao diminuir a velocidade, certificar-se de que pode fazê-lo sem risco, indicando a manobra com antecedência e sinalização devida."
    ],
    "certa": 3,
    "porque": "O art. 43 manda regular a velocidade conforme condições e limites, sem obstruir o fluxo e sinalizando a redução.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-juizados-1",
    "leiId": "juizados",
    "numero": "1",
    "ref": "Lei 9.099/1995 · Art. 1º",
    "area": "Processo",
    "q": "Estado cria Juizado Especial e discute sua natureza e finalidades. Segundo a Lei 9.099/1995:",
    "alts": [
      "Os Juizados Especiais Cíveis e Criminais, órgãos da Justiça Ordinária, serão criados pela União, no Distrito Federal e nos Territórios, e pelos Estados, para conciliação, processo, julgamento e execução, nas causas de sua competência.",
      "Juizados Especiais são órgãos administrativos dos Municípios, sem função de julgamento.",
      "A criação cabe só aos Municípios, vedada à União e aos Estados.",
      "Conciliação e execução são excluídas das finalidades dos Juizados."
    ],
    "certa": 0,
    "porque": "O art. 1º define Juizados como órgãos da Justiça Ordinária criados pela União e pelos Estados para conciliar, processar, julgar e executar.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-juizados-4",
    "leiId": "juizados",
    "numero": "4",
    "ref": "Lei 9.099/1995 · Art. 4º",
    "area": "Processo",
    "q": "Autor de ação de reparação de dano quer propor a causa no Juizado do seu domicílio. Segundo a Lei 9.099/1995, é competente o Juizado do foro:",
    "alts": [
      "Apenas do domicílio do réu, vedado foro do domicílio do autor mesmo em reparação de dano.",
      "Do domicílio do réu ou, a critério do autor, do local de suas atividades ou estabelecimento, do lugar onde a obrigação deva ser satisfeita e, nas ações de reparação de dano de qualquer natureza, do domicílio do autor ou do local do ato ou fato, podendo a ação, em qualquer hipótese, ser proposta no foro do domicílio do réu.",
      "Do lugar da obrigação somente, excluídos domicílio do réu e local do ato ou fato.",
      "Em reparação de dano, o foro é exclusivamente o do domicílio do agressor, sem opção do autor."
    ],
    "certa": 1,
    "porque": "O art. 4º lista os foros competentes, incluindo domicílio do autor ou local do fato em reparação de dano.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-juizados-5",
    "leiId": "juizados",
    "numero": "5",
    "ref": "Lei 9.099/1995 · Art. 5º",
    "area": "Processo",
    "q": "Juiz do Juizado quer determinar provas e valorizar regras de experiência comum ou técnica. Segundo a Lei 9.099/1995:",
    "alts": [
      "O Juiz não pode determinar provas, limitado às que as partes espontaneamente apresentarem.",
      "Regras de experiência comum ou técnica devem ser expressamente desconsideradas pelo Juiz.",
      "O Juiz dirigirá o processo com liberdade para determinar as provas a serem produzidas, para apreciá-las e para dar especial valor às regras de experiência comum ou técnica.",
      "A apreciação das provas é vinculada a tarifa legal, sem liberdade do Juiz."
    ],
    "certa": 2,
    "porque": "O art. 5º dá ao Juiz liberdade para determinar e apreciar provas e valorizar experiência comum ou técnica.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-juizados-7",
    "leiId": "juizados",
    "numero": "7",
    "ref": "Lei 9.099/1995 · Art. 7º",
    "area": "Processo",
    "q": "Juizado recruta conciliadores e juízes leigos, e um juiz leigo quer advogar perante os Juizados durante suas funções. Segundo a Lei 9.099/1995:",
    "alts": [
      "Juízes leigos são recrutados entre advogados com mais de um ano de experiência, sem impedimento algum.",
      "Conciliadores devem ser recrutados preferentemente entre quem não tem formação em Direito.",
      "Juiz leigo pode advogar livremente perante os Juizados durante o desempenho de suas funções.",
      "Conciliadores e Juízes leigos são auxiliares da Justiça, recrutados, os primeiros, preferentemente entre bacharéis em Direito e, os segundos, entre advogados com mais de cinco anos de experiência, ficando os Juízes leigos impedidos de exercer a advocacia perante os Juizados Especiais enquanto no desempenho de suas funções."
    ],
    "certa": 3,
    "porque": "O art. 7º trata de conciliadores e juízes leigos, experiência de mais de cinco anos e impedimento de advogar nos Juizados.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-juizados-10",
    "leiId": "juizados",
    "numero": "10",
    "ref": "Lei 9.099/1995 · Art. 10",
    "area": "Processo",
    "q": "Parte pede intervenção de terceiro e assistência no Juizado, além de litisconsórcio. Segundo a Lei 9.099/1995:",
    "alts": [
      "Não se admitirá, no processo, qualquer forma de intervenção de terceiro nem de assistência, admitindo-se o litisconsórcio.",
      "Intervenção de terceiro e assistência são amplamente admitidas, vedado o litisconsórcio.",
      "Admite-se assistência, mas litisconsórcio é proibido em qualquer hipótese.",
      "Qualquer forma de intervenção de terceiro é obrigatória quando houver interesse de terceiro."
    ],
    "certa": 0,
    "porque": "O art. 10 veda intervenção de terceiro e assistência, admitindo litisconsórcio.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-juizados-15",
    "leiId": "juizados",
    "numero": "15",
    "ref": "Lei 9.099/1995 · Art. 15",
    "area": "Processo",
    "q": "Autor cumula pedidos conexos cuja soma ultrapassa o limite do art. 3º, e alternativamente formula pedidos alternativos. Segundo a Lei 9.099/1995:",
    "alts": [
      "Pedidos cumulados não precisam ser conexos e podem ultrapassar livremente o limite do art. 3º.",
      "Os pedidos mencionados no art. 3º poderão ser alternativos ou cumulados; na cumulação, desde que conexos e a soma não ultrapasse o limite fixado naquele dispositivo.",
      "Pedidos alternativos são vedados, admitida apenas a cumulação.",
      "A soma dos pedidos cumulados deve ultrapassar o limite legal para caber no Juizado."
    ],
    "certa": 1,
    "porque": "O art. 15 admite pedidos alternativos ou cumulados conexos dentro do limite do art. 3º.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-juizados-16",
    "leiId": "juizados",
    "numero": "16",
    "ref": "Lei 9.099/1995 · Art. 16",
    "area": "Processo",
    "q": "Pedido foi registrado no Juizado e a Secretaria discute distribuição, autuação e prazo da conciliação. Segundo a Lei 9.099/1995:",
    "alts": [
      "A sessão de conciliação só é designada após distribuição e autuação, no prazo de sessenta dias.",
      "O prazo da sessão de conciliação é de cinco dias, contados da sentença.",
      "Registrado o pedido, independentemente de distribuição e autuação, a Secretaria do Juizado designará a sessão de conciliação, a realizar-se no prazo de quinze dias.",
      "Registrado o pedido, é vedado designar sessão de conciliação."
    ],
    "certa": 2,
    "porque": "O art. 16 manda designar conciliação em quinze dias, independentemente de distribuição e autuação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-juizados-18",
    "leiId": "juizados",
    "numero": "18",
    "ref": "Lei 9.099/1995 · Art. 18",
    "area": "Processo",
    "q": "Réu pessoa jurídica será citado e cogita-se citação por edital. Segundo a Lei 9.099/1995:",
    "alts": [
      "Citação por edital é a forma preferencial no Juizado Especial.",
      "Pessoa jurídica só pode ser citada pessoalmente na pessoa do sócio majoritário, vedada entrega à recepção.",
      "Comparecimento espontâneo não supre falta ou nulidade da citação.",
      "A citação far-se-á por correspondência com aviso de recebimento em mão própria, tratando-se de pessoa jurídica ou firma individual mediante entrega ao encarregado da recepção obrigatoriamente identificado, e, sendo necessário, por oficial de justiça independentemente de mandado ou carta precatória, não se fazendo citação por edital e suprindo o comparecimento espontâneo a falta ou nulidade da citação."
    ],
    "certa": 3,
    "porque": "O art. 18 regula as formas de citação, veda edital e reconhece suprimento pelo comparecimento espontâneo.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-lindb-13",
    "leiId": "lindb",
    "numero": "13",
    "ref": "LINDB · Art. 13",
    "area": "Civil",
    "q": "Parte quer provar fato ocorrido em país estrangeiro com meio de prova desconhecido pela lei brasileira. Segundo a LINDB:",
    "alts": [
      "A prova dos fatos ocorridos em país estrangeiro rege-se pela lei que nele vigorar, quanto ao ônus e aos meios de produzir-se, não admitindo os tribunais brasileiros provas que a lei brasileira desconheça.",
      "A prova de fato ocorrido no estrangeiro rege-se sempre e só pela lei brasileira, quanto a ônus e meios.",
      "Tribunais brasileiros devem admitir qualquer prova estrangeira, ainda que desconhecida pela lei brasileira.",
      "O ônus da prova segue a lei estrangeira, mas os meios seguem sempre a lei do domicílio das partes."
    ],
    "certa": 0,
    "porque": "O art. 13 submete ônus e meios de prova de fatos no estrangeiro à lei local, vedadas provas desconhecidas pela lei brasileira.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-lindb-16",
    "leiId": "lindb",
    "numero": "16",
    "ref": "LINDB · Art. 16",
    "area": "Civil",
    "q": "Lei estrangeira aplicável remete a outra lei, e o juiz cogita seguir essa remissão. Segundo a LINDB:",
    "alts": [
      "Aplicada a lei estrangeira, deve-se seguir toda remissão que ela fizer a outra lei.",
      "Quando se houver de aplicar a lei estrangeira, ter-se-á em vista a disposição desta, sem considerar-se qualquer remissão por ela feita a outra lei.",
      "A disposição da lei estrangeira é ignorada, valendo apenas sua remissão a outra lei.",
      "A remissão só é desconsiderada se as partes assim convencionarem por escrito."
    ],
    "certa": 1,
    "porque": "O art. 16 manda aplicar a disposição da lei estrangeira sem considerar remissão a outra lei.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-lindb-18",
    "leiId": "lindb",
    "numero": "18",
    "ref": "LINDB · Art. 18",
    "area": "Civil",
    "q": "Brasileiros no exterior querem casar no consulado e, depois, divorciar-se consensualmente com filho menor. Segundo a LINDB:",
    "alts": [
      "Autoridades consulares não podem celebrar casamento de brasileiros no exterior.",
      "Divórcio consensual consular é permitido mesmo havendo filhos menores ou incapazes do casal.",
      "São competentes as autoridades consulares brasileiras para celebrar casamento de brasileiros e atos de Registro Civil e tabelionato; também poderão celebrar separação e divórcio consensuais de brasileiros, não havendo filhos menores ou incapazes do casal e observados os requisitos legais, sendo indispensável assistência de advogado devidamente constituído.",
      "A assistência de advogado é dispensável na separação e no divórcio consensuais consulares."
    ],
    "certa": 2,
    "porque": "O art. 18 atribui competência consular para casamento e registro e para separação/divórcio consensuais sem filhos menores ou incapazes, com advogado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-lindb-27",
    "leiId": "lindb",
    "numero": "27",
    "ref": "LINDB · Art. 27",
    "area": "Civil",
    "q": "Decisão em processo administrativo causou prejuízo anormal a envolvido, e discute-se compensação. Segundo a LINDB:",
    "alts": [
      "Compensação por prejuízos anormais do processo é vedada nas esferas administrativa e judicial.",
      "A decisão sobre compensação dispensa motivação e oitiva prévia das partes.",
      "Compromisso processual para regular a compensação é expressamente proibido.",
      "A decisão do processo, nas esferas administrativa, controladora ou judicial, poderá impor compensação por benefícios indevidos ou prejuízos anormais ou injustos resultantes do processo ou da conduta dos envolvidos, devendo a decisão sobre compensação ser motivada, ouvidas previamente as partes, podendo ser celebrado compromisso processual para preveni-la ou regulá-la."
    ],
    "certa": 3,
    "porque": "O art. 27 admite compensação por benefícios indevidos ou prejuízos anormais/injustos, com motivação, oitiva e possível compromisso.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-lindb-29",
    "leiId": "lindb",
    "numero": "29",
    "ref": "LINDB · Art. 29",
    "area": "Civil",
    "q": "Autoridade administrativa editará ato normativo geral e cogita consulta pública eletrônica. Segundo a LINDB:",
    "alts": [
      "Em qualquer órgão ou Poder, a edição de atos normativos por autoridade administrativa, salvo os de mera organização interna, poderá ser precedida de consulta pública para manifestação de interessados, preferencialmente por meio eletrônico, a qual será considerada na decisão, devendo a convocação conter a minuta do ato e fixar prazo e condições da consulta.",
      "Consulta pública é vedada antes de atos normativos administrativos.",
      "Atos de mera organização interna são os únicos que podem ser precedidos de consulta pública.",
      "A convocação da consulta não pode conter a minuta do ato normativo."
    ],
    "certa": 0,
    "porque": "O art. 29 admite consulta pública prévia, preferencialmente eletrônica, com minuta, prazo e condições na convocação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-lindb-30",
    "leiId": "lindb",
    "numero": "30",
    "ref": "LINDB · Art. 30",
    "area": "Civil",
    "q": "Autoridade pública emite súmula administrativa e resposta a consulta para aumentar segurança jurídica. Segundo a LINDB:",
    "alts": [
      "Regulamentos, súmulas administrativas e respostas a consultas são proibidos como instrumentos de segurança jurídica.",
      "As autoridades públicas devem atuar para aumentar a segurança jurídica na aplicação das normas, inclusive por meio de regulamentos, súmulas administrativas e respostas a consultas, instrumentos que terão caráter vinculante em relação ao órgão ou entidade a que se destinam, até ulterior revisão.",
      "Esses instrumentos nunca têm caráter vinculante para o órgão destinatário.",
      "O caráter vinculante é perpétuo, vedada ulterior revisão."
    ],
    "certa": 1,
    "porque": "O art. 30 impõe atuação pela segurança jurídica e dá caráter vinculante, até revisão, a regulamentos, súmulas e respostas a consultas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-lindb-22",
    "leiId": "lindb",
    "numero": "22",
    "ref": "LINDB · Art. 22",
    "area": "Civil",
    "q": "Agente já sofreu sanção por um fato e será sancionado novamente, em outra esfera, pelo mesmo fato. Segundo a LINDB:",
    "alts": [
      "Sanções já aplicadas pelo mesmo fato devem ser ignoradas na dosimetria das demais.",
      "A consideração vale só para sanções de natureza diversa e fatos diferentes.",
      "As sanções aplicadas ao agente serão levadas em conta na dosimetria das demais sanções de mesma natureza e relativas ao mesmo fato.",
      "A dosimetria deve sempre somar integralmente todas as sanções, sem levar em conta as já aplicadas."
    ],
    "certa": 2,
    "porque": "O art. 22, § 3º, manda levar em conta sanções já aplicadas na dosimetria das demais de mesma natureza pelo mesmo fato (reuso sinalizado: só restam 6 artigos vigentes não usados na LINDB).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-lindb-26",
    "leiId": "lindb",
    "numero": "26",
    "ref": "LINDB · Art. 26",
    "area": "Civil",
    "q": "Autoridade celebrará compromisso para eliminar incerteza jurídica, querendo desonerar permanentemente dever reconhecido por orientação geral. Segundo a LINDB, o compromisso:",
    "alts": [
      "Poderá conferir desoneração permanente de dever reconhecido por orientação geral.",
      "Dispensa prever obrigações, prazo de cumprimento e sanções por descumprimento.",
      "Deve buscar solução desproporcional e incompatível com os interesses gerais.",
      "Buscará solução jurídica proporcional, equânime, eficiente e compatível com os interesses gerais, não poderá conferir desoneração permanente de dever ou condicionamento de direito reconhecidos por orientação geral e deverá prever com clareza as obrigações das partes, o prazo para cumprimento e as sanções por descumprimento."
    ],
    "certa": 3,
    "porque": "O art. 26, § 1º, exige solução proporcional e clara e veda desoneração permanente (reuso sinalizado: só restam 6 artigos vigentes não usados na LINDB).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-lgpd-13",
    "leiId": "lgpd",
    "numero": "13",
    "ref": "LGPD · Art. 13",
    "area": "Civil",
    "q": "Órgão de pesquisa acessa bases de dados pessoais para estudo em saúde pública e quer transferir dados a terceiro e divulgar resultados identificando pessoas. Segundo a LGPD:",
    "alts": [
      "Os órgãos de pesquisa poderão ter acesso a bases de dados pessoais, tratados exclusivamente dentro do órgão e estritamente para estudos e pesquisas, em ambiente controlado e seguro, com anonimização ou pseudonimização sempre que possível; a divulgação em nenhuma hipótese poderá revelar dados pessoais e não é permitida, em circunstância alguma, a transferência dos dados a terceiro.",
      "O órgão de pesquisa pode transferir os dados a terceiro sempre que conveniente ao estudo.",
      "A divulgação dos resultados pode revelar dados pessoais dos participantes.",
      "O tratamento pode ocorrer fora do órgão, sem ambiente controlado e seguro."
    ],
    "certa": 0,
    "porque": "O art. 13 limita o acesso para estudos em saúde pública, veda revelar dados na divulgação e proíbe transferência a terceiro.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-lgpd-22",
    "leiId": "lgpd",
    "numero": "22",
    "ref": "LGPD · Art. 22",
    "area": "Civil",
    "q": "Titulares de dados querem defender seus direitos em juízo, individual e coletivamente. Segundo a LGPD:",
    "alts": [
      "A defesa judicial dos titulares só pode ser coletiva, vedada a individual.",
      "A defesa dos interesses e dos direitos dos titulares de dados poderá ser exercida em juízo, individual ou coletivamente, na forma da legislação pertinente sobre instrumentos de tutela individual e coletiva.",
      "Titulares não podem defender seus direitos em juízo, apenas perante o controlador.",
      "A tutela coletiva é expressamente proibida para direitos de titulares de dados."
    ],
    "certa": 1,
    "porque": "O art. 22 admite defesa judicial individual ou coletiva dos direitos dos titulares.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-lgpd-24",
    "leiId": "lgpd",
    "numero": "24",
    "ref": "LGPD · Art. 24",
    "area": "Civil",
    "q": "Empresa pública em regime de concorrência e outra operacionalizando política pública tratam dados pessoais. Segundo a LGPD:",
    "alts": [
      "Empresa pública em concorrência recebe sempre tratamento de órgão público, nunca o de pessoa privada.",
      "Ao operacionalizar política pública, a sociedade de economia mista é tratada como particular comum.",
      "Empresas públicas e sociedades de economia mista que atuam em regime de concorrência terão o mesmo tratamento dispensado às pessoas jurídicas de direito privado particulares; quando operacionalizarem políticas públicas, no âmbito da execução delas, terão o mesmo tratamento dispensado aos órgãos e entidades do Poder Público.",
      "Empresas públicas e sociedades de economia mista estão fora da LGPD em qualquer regime."
    ],
    "certa": 2,
    "porque": "O art. 24 distingue o tratamento conforme concorrência ou operacionalização de políticas públicas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-lgpd-25",
    "leiId": "lgpd",
    "numero": "25",
    "ref": "LGPD · Art. 25",
    "area": "Civil",
    "q": "Órgão público mantém dados em formato fechado, dificultando uso compartilhado e acesso do público. Segundo a LGPD:",
    "alts": [
      "Dados do Poder Público devem ser mantidos em formato não interoperável, para impedir uso compartilhado.",
      "Formato estruturado é exigido apenas para fins comerciais privados, vedado para políticas públicas.",
      "Disseminação e acesso das informações pelo público são finalidades proibidas desse formato.",
      "Os dados deverão ser mantidos em formato interoperável e estruturado para o uso compartilhado, com vistas à execução de políticas públicas, à prestação de serviços públicos, à descentralização da atividade pública e à disseminação e ao acesso das informações pelo público em geral."
    ],
    "certa": 3,
    "porque": "O art. 25 exige formato interoperável e estruturado para uso compartilhado e acesso público.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-lgpd-29",
    "leiId": "lgpd",
    "numero": "29",
    "ref": "LGPD · Art. 29",
    "area": "Civil",
    "q": "Autoridade nacional quer informações de órgão público sobre tratamento de dados e emitir parecer técnico. Segundo a LGPD:",
    "alts": [
      "A autoridade nacional poderá solicitar, a qualquer momento, aos órgãos e entidades do poder público a realização de operações de tratamento, informações específicas sobre âmbito e natureza dos dados e outros detalhes do tratamento, e poderá emitir parecer técnico complementar para garantir o cumprimento da Lei.",
      "A autoridade nacional só pode pedir informações ao Poder Público uma vez por ano.",
      "Parecer técnico complementar da autoridade nacional é vedado para garantir cumprimento da LGPD.",
      "Órgãos públicos podem recusar qualquer informação sobre âmbito e natureza dos dados tratados."
    ],
    "certa": 0,
    "porque": "O art. 29 permite à autoridade nacional solicitar informações e operações e emitir parecer técnico complementar.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-lgpd-30",
    "leiId": "lgpd",
    "numero": "30",
    "ref": "LGPD · Art. 30",
    "area": "Civil",
    "q": "Autoridade nacional pretende normatizar comunicação e uso compartilhado de dados pessoais pelo Poder Público. Segundo a LGPD:",
    "alts": [
      "Normas complementares sobre comunicação e uso compartilhado são vedadas à autoridade nacional.",
      "A autoridade nacional poderá estabelecer normas complementares para as atividades de comunicação e de uso compartilhado de dados pessoais.",
      "A competência para essas normas é exclusiva de cada órgão público isoladamente.",
      "Uso compartilhado de dados pessoais não pode ser objeto de norma alguma."
    ],
    "certa": 1,
    "porque": "O art. 30 autoriza a autoridade nacional a estabelecer normas complementares de comunicação e uso compartilhado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-lgpd-31",
    "leiId": "lgpd",
    "numero": "31",
    "ref": "LGPD · Art. 31",
    "area": "Civil",
    "q": "Órgão público infracciona a LGPD no tratamento de dados e a autoridade nacional quer fazer cessar a violação. Segundo a LGPD:",
    "alts": [
      "A autoridade nacional nada pode fazer diante de infração de órgão público.",
      "O informe da autoridade nacional deve determinar a manutenção da violação.",
      "Quando houver infração à Lei em decorrência do tratamento de dados pessoais por órgãos públicos, a autoridade nacional poderá enviar informe com medidas cabíveis para fazer cessar a violação.",
      "Infrações de órgãos públicos são punidas apenas com multa ao titular dos dados."
    ],
    "certa": 2,
    "porque": "O art. 31 permite à autoridade nacional enviar informe com medidas para cessar violação por órgão público.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-lgpd-38",
    "leiId": "lgpd",
    "numero": "38",
    "ref": "LGPD · Art. 38",
    "area": "Civil",
    "q": "Autoridade nacional determina relatório de impacto a controlador, inclusive de dados sensíveis. Segundo a LGPD:",
    "alts": [
      "Relatório de impacto nunca pode abranger dados sensíveis.",
      "O relatório dispensa descrever tipos de dados, metodologia e medidas de mitigação de risco.",
      "Segredos comercial e industrial devem ser integralmente expostos no relatório, sem observância alguma.",
      "A autoridade nacional poderá determinar ao controlador que elabore relatório de impacto à proteção de dados pessoais, inclusive de dados sensíveis, nos termos de regulamento e observados segredos comercial e industrial, contendo no mínimo descrição dos tipos de dados coletados, metodologia de coleta e de garantia da segurança e análise de medidas, salvaguardas e mecanismos de mitigação de risco."
    ],
    "certa": 3,
    "porque": "O art. 38 regula o relatório de impacto determinado pela autoridade nacional e seu conteúdo mínimo.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-processo-adm-1",
    "leiId": "processo-adm",
    "numero": "1",
    "ref": "Lei 9.784/1999 · Art. 1º",
    "area": "Administrativo",
    "q": "Processo tramita em órgão do Judiciário da União no desempenho de função administrativa. Segundo a Lei do Processo Administrativo Federal:",
    "alts": [
      "A Lei estabelece normas básicas sobre o processo administrativo no âmbito da Administração Federal direta e indireta, visando à proteção dos direitos dos administrados e ao melhor cumprimento dos fins da Administração, aplicando-se também aos órgãos dos Poderes Legislativo e Judiciário da União quando no desempenho de função administrativa.",
      "A Lei aplica-se só à Administração indireta, excluída a direta.",
      "Órgãos do Legislativo e do Judiciário da União nunca se submetem à Lei, mesmo em função administrativa.",
      "Proteção dos direitos dos administrados é finalidade expressamente afastada da Lei."
    ],
    "certa": 0,
    "porque": "O art. 1º fixa âmbito e finalidades e estende a Lei a Legislativo e Judiciário da União em função administrativa.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-processo-adm-8",
    "leiId": "processo-adm",
    "numero": "8",
    "ref": "Lei 9.784/1999 · Art. 8º",
    "area": "Administrativo",
    "q": "Pluralidade de interessados com pedidos de conteúdo e fundamentos idênticos quer formular um único requerimento. Segundo a Lei 9.784/1999:",
    "alts": [
      "Pedidos idênticos de vários interessados devem ser sempre formulados separadamente, sem exceção.",
      "Quando os pedidos de uma pluralidade de interessados tiverem conteúdo e fundamentos idênticos, poderão ser formulados em um único requerimento, salvo preceito legal em contrário.",
      "Um único requerimento é admitido mesmo com conteúdo e fundamentos totalmente diversos, como regra.",
      "Preceito legal em contrário é irrelevante e não impede o requerimento único."
    ],
    "certa": 1,
    "porque": "O art. 8º admite requerimento único para pedidos idênticos, salvo preceito legal contrário.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-processo-adm-9",
    "leiId": "processo-adm",
    "numero": "9",
    "ref": "Lei 9.784/1999 · Art. 9º",
    "area": "Administrativo",
    "q": "Associação representativa e pessoas com interesses difusos querem atuar como interessados em processo administrativo. Segundo a Lei 9.784/1999, são legitimados como interessados:",
    "alts": [
      "Apenas quem iniciou o processo pode ser interessado, ainda que a decisão afete direitos de terceiros.",
      "Associações representativas não têm legitimidade para direitos e interesses coletivos.",
      "Pessoas físicas ou jurídicas que iniciem o processo como titulares de direitos ou interesses individuais ou em representação, aqueles que, sem o terem iniciado, têm direitos ou interesses que possam ser afetados pela decisão, organizações e associações representativas quanto a direitos e interesses coletivos e pessoas ou associações legalmente constituídas quanto a direitos ou interesses difusos.",
      "Direitos e interesses difusos não legitimam pessoa ou associação alguma como interessada."
    ],
    "certa": 2,
    "porque": "O art. 9º lista os legitimados como interessados, incluindo coletivos e difusos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-processo-adm-11",
    "leiId": "processo-adm",
    "numero": "11",
    "ref": "Lei 9.784/1999 · Art. 11",
    "area": "Administrativo",
    "q": "Órgão quer renunciar à competência que a lei lhe atribuiu como própria, sem delegação nem avocação legal. Segundo a Lei 9.784/1999:",
    "alts": [
      "A competência é renunciável livremente pelo órgão, sem necessidade de lei.",
      "Delegação e avocação legalmente admitidas são proibidas em qualquer hipótese.",
      "A competência deve ser exercida por órgão diverso daquele a que foi atribuída como própria.",
      "A competência é irrenunciável e se exerce pelos órgãos administrativos a que foi atribuída como própria, salvo os casos de delegação e avocação legalmente admitidos."
    ],
    "certa": 3,
    "porque": "O art. 11 declara a competência irrenunciável, salvo delegação e avocação legais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-processo-adm-12",
    "leiId": "processo-adm",
    "numero": "12",
    "ref": "Lei 9.784/1999 · Art. 12",
    "area": "Administrativo",
    "q": "Órgão quer delegar parte de sua competência a órgão não subordinado, por conveniência técnica e territorial, sem impedimento legal. Segundo a Lei 9.784/1999:",
    "alts": [
      "Um órgão administrativo e seu titular poderão, se não houver impedimento legal, delegar parte da competência a outros órgãos ou titulares, ainda que não hierarquicamente subordinados, quando conveniente por circunstâncias de índole técnica, social, econômica, jurídica ou territorial, aplicando-se isso também à delegação de órgãos colegiados a seus presidentes.",
      "Delegação só é possível a órgão hierarquicamente subordinado, em qualquer caso.",
      "Conveniência técnica ou territorial não fundamenta delegação de competência.",
      "Órgãos colegiados são proibidos de delegar competência a seus presidentes."
    ],
    "certa": 0,
    "porque": "O art. 12 admite delegação parcial, mesmo sem subordinação, por conveniência técnica, social, econômica, jurídica ou territorial.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-processo-adm-14",
    "leiId": "processo-adm",
    "numero": "14",
    "ref": "Lei 9.784/1999 · Art. 14",
    "area": "Administrativo",
    "q": "Autoridade delega competência sem publicar o ato e o delegado decide sem mencionar a delegação. Segundo a Lei 9.784/1999:",
    "alts": [
      "Delegação e revogação dispensam publicação no meio oficial.",
      "O ato de delegação e sua revogação deverão ser publicados no meio oficial, especificando matérias e poderes transferidos, limites, duração, objetivos e recurso cabível; a delegação é revogável a qualquer tempo e as decisões adotadas por delegação devem mencionar explicitamente essa qualidade, considerando-se editadas pelo delegado.",
      "O ato de delegação não precisa especificar limites, duração, objetivos nem recurso cabível.",
      "Decisões por delegação consideram-se editadas pelo delegante e não devem mencionar a delegação."
    ],
    "certa": 1,
    "porque": "O art. 14 exige publicação e conteúdo do ato de delegação, revogabilidade e menção expressa nas decisões do delegado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-processo-adm-19",
    "leiId": "processo-adm",
    "numero": "19",
    "ref": "Lei 9.784/1999 · Art. 19",
    "area": "Administrativo",
    "q": "Servidor impedido continua atuando no processo sem comunicar o impedimento. Segundo a Lei 9.784/1999:",
    "alts": [
      "Servidor impedido deve continuar atuando e só comunicar ao final do processo.",
      "Omitir a comunicação do impedimento é falta leve sem efeito disciplinar algum.",
      "A autoridade ou servidor que incorrer em impedimento deve comunicar o fato à autoridade competente, abstendo-se de atuar, constituindo a omissão do dever de comunicar o impedimento falta grave, para efeitos disciplinares.",
      "A comunicação deve ser feita ao interessado, mantida a atuação do impedido."
    ],
    "certa": 2,
    "porque": "O art. 19 impõe comunicar impedimento e abster-se de atuar, sob pena de falta grave.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-processo-adm-24",
    "leiId": "processo-adm",
    "numero": "24",
    "ref": "Lei 9.784/1999 · Art. 24",
    "area": "Administrativo",
    "q": "Sem disposição específica, administrado deve praticar ato no processo e pede dilação do prazo com justificativa comprovada. Segundo a Lei 9.784/1999:",
    "alts": [
      "O prazo geral é de quinze dias, vedada qualquer dilação.",
      "A dilação pode chegar ao quádruplo do prazo, sem justificação alguma.",
      "Motivo de força maior não excepciona o prazo de cinco dias.",
      "Inexistindo disposição específica, os atos do órgão ou autoridade responsável e dos administrados devem ser praticados no prazo de cinco dias, salvo motivo de força maior, podendo o prazo ser dilatado até o dobro, mediante comprovada justificação."
    ],
    "certa": 3,
    "porque": "O art. 24 fixa prazo geral de cinco dias, salvo força maior, dilatável até o dobro com justificação comprovada.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-estatuto-idoso-12",
    "leiId": "estatuto-idoso",
    "numero": "12",
    "ref": "Estatuto da Pessoa Idosa · Art. 12",
    "area": "Social",
    "q": "Pessoa idosa cobra alimentos de um só dos filhos, embora haja outros prestadores. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "A obrigação alimentar é solidária, podendo a pessoa idosa optar entre os prestadores.",
      "A obrigação alimentar é subsidiária e a pessoa idosa deve cobrar de todos ao mesmo tempo.",
      "A pessoa idosa não pode optar entre prestadores, devendo seguir ordem rígida de nascimento.",
      "Solidariedade alimentar só existe entre cônjuges, nunca em favor da pessoa idosa."
    ],
    "certa": 0,
    "porque": "O art. 12 declara solidária a obrigação alimentar, com opção da pessoa idosa entre prestadores.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-estatuto-idoso-13",
    "leiId": "estatuto-idoso",
    "numero": "13",
    "ref": "Estatuto da Pessoa Idosa · Art. 13",
    "area": "Social",
    "q": "Transação sobre alimentos de pessoa idosa é celebrada perante o Promotor de Justiça. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "Transação de alimentos perante Promotor ou Defensor não produz efeito algum.",
      "As transações relativas a alimentos poderão ser celebradas perante o Promotor de Justiça ou Defensor Público, que as referendará, passando a ter efeito de título executivo extrajudicial nos termos da lei processual civil.",
      "O referendo é vedado ao Promotor de Justiça e ao Defensor Público.",
      "A transação referendada vira título executivo judicial, dispensada a lei processual civil."
    ],
    "certa": 1,
    "porque": "O art. 13 admite transação de alimentos referendada por Promotor ou Defensor, com efeito de título executivo extrajudicial.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-estatuto-idoso-19",
    "leiId": "estatuto-idoso",
    "numero": "19",
    "ref": "Estatuto da Pessoa Idosa · Art. 19",
    "area": "Social",
    "q": "Serviço de saúde privado suspeita de violência contra pessoa idosa e cogita não notificar por ser só suspeita. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "A notificação compulsória só cabe após confirmação, nunca na suspeita.",
      "Serviços privados de saúde estão dispensados da notificação compulsória.",
      "Casos de suspeita ou confirmação de violência contra pessoas idosas serão objeto de notificação compulsória pelos serviços de saúde públicos e privados à autoridade sanitária e obrigatoriamente comunicados a autoridade policial, Ministério Público ou Conselho Municipal, Estadual ou Nacional da Pessoa Idosa, entendendo-se por violência qualquer ação ou omissão, em local público ou privado, que cause morte, dano ou sofrimento físico ou psicológico.",
      "Violência abrange apenas ação em local público que cause morte, excluídos omissão e sofrimento psicológico."
    ],
    "certa": 2,
    "porque": "O art. 19 impõe notificação compulsória de suspeita ou confirmação de violência e define seu alcance.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-estatuto-idoso-22",
    "leiId": "estatuto-idoso",
    "numero": "22",
    "ref": "Estatuto da Pessoa Idosa · Art. 22",
    "area": "Social",
    "q": "Escola discute inserir nos currículos conteúdos sobre envelhecimento e valorização da pessoa idosa. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "Conteúdos sobre envelhecimento são vedados nos currículos do ensino formal.",
      "A inserção é exigida só no ensino superior, excluídos os demais níveis.",
      "Respeito e valorização da pessoa idosa devem ser retirados dos currículos mínimos.",
      "Nos currículos mínimos dos diversos níveis de ensino formal serão inseridos conteúdos voltados ao processo de envelhecimento, ao respeito e à valorização da pessoa idosa, de forma a eliminar o preconceito e a produzir conhecimentos sobre a matéria."
    ],
    "certa": 3,
    "porque": "O art. 22 manda inserir envelhecimento, respeito e valorização da pessoa idosa nos currículos mínimos de todos os níveis formais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-estatuto-idoso-25",
    "leiId": "estatuto-idoso",
    "numero": "25",
    "ref": "Estatuto da Pessoa Idosa · Art. 25",
    "area": "Social",
    "q": "Universidade oferta cursos de extensão a pessoas idosas e poder público apoia universidade aberta. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "As instituições de educação superior ofertarão às pessoas idosas, na perspectiva da educação ao longo da vida, cursos e programas de extensão, presenciais ou a distância, de atividades formais e não formais, apoiando o poder público a criação de universidade aberta para pessoas idosas e incentivando publicação de livros e periódicos adequados, que facilitem a leitura.",
      "Cursos de extensão para pessoas idosas só podem ser presenciais, vedada a distância.",
      "Educação ao longo da vida é perspectiva expressamente afastada para pessoas idosas.",
      "O poder público deve impedir a criação de universidade aberta para pessoas idosas."
    ],
    "certa": 0,
    "porque": "O art. 25 prevê extensão presencial ou a distância, universidade aberta e publicações acessíveis à pessoa idosa.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-estatuto-idoso-35",
    "leiId": "estatuto-idoso",
    "numero": "35",
    "ref": "Estatuto da Pessoa Idosa · Art. 35",
    "area": "Social",
    "q": "Entidade filantrópica de longa permanência cobra de pessoa idosa 90% de seu benefício e dispensa contrato. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "Contrato de prestação de serviços é facultativo para entidades de longa permanência.",
      "Todas as entidades de longa permanência ou casa-lar são obrigadas a firmar contrato de prestação de serviços com a pessoa idosa abrigada; na entidade filantrópica ou casa-lar, é facultada cobrança de participação no custeio, cuja forma, estabelecida pelo Conselho Municipal da Pessoa Idosa ou da Assistência Social, não poderá exceder 70% de qualquer benefício previdenciário ou assistencial percebido.",
      "A participação no custeio pode chegar a 90% do benefício da pessoa idosa.",
      "A forma de participação é fixada livremente pela entidade, sem Conselho Municipal algum."
    ],
    "certa": 1,
    "porque": "O art. 35 exige contrato e limita a participação no custeio a 70% do benefício.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-estatuto-idoso-38",
    "leiId": "estatuto-idoso",
    "numero": "38",
    "ref": "Estatuto da Pessoa Idosa · Art. 38",
    "area": "Social",
    "q": "Programa habitacional público reserva unidades a pessoas idosas e define localização e financiamento. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "A reserva é de pelo menos 30% das unidades, obrigatoriamente nos andares mais altos.",
      "Critérios de financiamento devem ignorar rendimentos de aposentadoria e pensão.",
      "Nos programas habitacionais públicos ou subsidiados com recursos públicos, a pessoa idosa goza de prioridade na aquisição de imóvel para moradia própria, com reserva de pelo menos 3% das unidades residenciais, equipamentos urbanos comunitários voltados à pessoa idosa, eliminação de barreiras arquitetônicas e urbanísticas, critérios de financiamento compatíveis com aposentadoria e pensão e unidades reservadas preferencialmente no pavimento térreo.",
      "Prioridade da pessoa idosa só existe em programas habitacionais privados sem recurso público."
    ],
    "certa": 2,
    "porque": "O art. 38 garante prioridade habitacional, reserva mínima de 3%, acessibilidade, financiamento compatível e térreo preferencial.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-estatuto-idoso-41",
    "leiId": "estatuto-idoso",
    "numero": "41",
    "ref": "Estatuto da Pessoa Idosa · Art. 41",
    "area": "Social",
    "q": "Estacionamento público e privado discute reserva de vagas a pessoas idosas. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "A reserva é de 1% das vagas, apenas em estacionamentos públicos.",
      "As vagas reservadas devem ficar nos locais de pior comodidade para a pessoa idosa.",
      "Estacionamentos privados estão expressamente dispensados da reserva.",
      "É assegurada a reserva para as pessoas idosas, nos termos da lei local, de 5% das vagas nos estacionamentos públicos e privados, posicionadas de forma a garantir a melhor comodidade à pessoa idosa."
    ],
    "certa": 3,
    "porque": "O art. 41 assegura 5% das vagas, nos termos da lei local, na melhor comodidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-improbidade-8-A",
    "leiId": "improbidade",
    "numero": "8-A",
    "ref": "Lei 8.429/1992 · Art. 8-A",
    "area": "Administrativo",
    "q": "Empresa incorporou outra que praticara improbidade antes da incorporação, sem simulação ou fraude. Segundo a Lei de Improbidade:",
    "alts": [
      "A responsabilidade sucessória aplica-se também em alteração contratual, transformação, incorporação, fusão ou cisão societária; na fusão e na incorporação, a responsabilidade da sucessora é restrita à reparação integral do dano, até o limite do patrimônio transferido, não lhe sendo aplicáveis as demais sanções por atos anteriores à fusão ou incorporação, exceto simulação ou evidente intuito de fraude devidamente comprovados.",
      "Incorporação afasta qualquer responsabilidade sucessória por improbidade anterior.",
      "Na incorporação, a sucessora responde por todas as sanções, sem limite do patrimônio transferido, mesmo sem fraude.",
      "Simulação ou evidente intuito de fraude comprovados impedem aplicar as demais sanções à sucessora."
    ],
    "certa": 0,
    "porque": "O art. 8-A estende a responsabilidade sucessória a operações societárias e limita fusão/incorporação à reparação até o patrimônio transferido, salvo fraude.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-improbidade-17-C",
    "leiId": "improbidade",
    "numero": "17-C",
    "ref": "Lei 8.429/1992 · Art. 17-C",
    "area": "Administrativo",
    "q": "Sentença em ação de improbidade presume elementos do ato, ignora consequências práticas e não fundamenta sanção por ofensa a princípios. Segundo a Lei de Improbidade, a sentença deverá:",
    "alts": [
      "Os elementos dos arts. 9º, 10 e 11 podem ser presumidos na sentença.",
      "Indicar de modo preciso os fundamentos que demonstram os elementos dos arts. 9º, 10 e 11, que não podem ser presumidos, considerar consequências práticas ao decidir com base em valores abstratos, obstáculos reais do gestor e, nas sanções, proporcionalidade, natureza, gravidade e impacto da infração, extensão do dano, proveito patrimonial, circunstâncias e antecedentes, indicando critérios objetivos na ofensa a princípios; ilegalidade sem dolo que a qualifique não configura improbidade e não haverá remessa necessária.",
      "Ilegalidade sem dolo qualificador configura improbidade automaticamente.",
      "Há remessa necessária obrigatória em todas as sentenças de improbidade."
    ],
    "certa": 1,
    "porque": "O art. 17-C impõe fundamentação precisa, consideração de consequências e dosimetria, exige dolo e afasta remessa necessária.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-improbidade-17-D",
    "leiId": "improbidade",
    "numero": "17-D",
    "ref": "Lei 8.429/1992 · Art. 17-D",
    "area": "Administrativo",
    "q": "Ação de improbidade é ajuizada para controlar legalidade de política pública e proteger meio ambiente. Segundo a Lei de Improbidade:",
    "alts": [
      "A ação de improbidade é ação civil comum, própria para controlar políticas públicas.",
      "Proteção do meio ambiente e de interesses difusos é finalidade central da ação de improbidade.",
      "A ação por improbidade administrativa é repressiva, de caráter sancionatório, destinada à aplicação de sanções de caráter pessoal, e não constitui ação civil, vedado seu ajuizamento para controle de legalidade de políticas públicas e para proteção do patrimônio público e social, do meio ambiente e de outros interesses difusos, coletivos e individuais homogêneos, submetidos, ressalvada a Lei, aos termos da Lei nº 7.347/1985.",
      "Sanções da ação de improbidade têm caráter coletivo, nunca pessoal."
    ],
    "certa": 2,
    "porque": "O art. 17-D define a ação como repressiva e sancionatória pessoal e veda usá-la para controle de políticas públicas e tutela difusa.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-improbidade-18-A",
    "leiId": "improbidade",
    "numero": "18-A",
    "ref": "Lei 8.429/1992 · Art. 18-A",
    "area": "Administrativo",
    "q": "Réu pede, no cumprimento de sentença, unificação de sanções por continuidade de ilícito e por novos atos ilícitos. Segundo a Lei de Improbidade:",
    "alts": [
      "Na continuidade de ilícito, aplica-se sempre a soma integral, ainda que menos benéfica ao réu.",
      "A unificação ocorre de ofício na fase de conhecimento, vedado requerimento do réu no cumprimento.",
      "Suspensão de direitos políticos pode chegar a quarenta anos como limite máximo.",
      "A requerimento do réu, na fase de cumprimento da sentença, o juiz unificará sanções com outras já impostas; na continuidade de ilícito, promoverá a maior sanção aumentada de um terço ou a soma das penas, o que for mais benéfico ao réu, e, na prática de novos atos ilícitos pelo mesmo sujeito, somará as sanções, observando suspensão de direitos políticos e proibição de contratar ou receber incentivos o limite máximo de vinte anos."
    ],
    "certa": 3,
    "porque": "O art. 18-A regula unificação de sanções, continuidade com aumento de um terço ou soma mais benéfica e teto de vinte anos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-improbidade-22",
    "leiId": "improbidade",
    "numero": "22",
    "ref": "Lei 8.429/1992 · Art. 22",
    "area": "Administrativo",
    "q": "Ministério Público apura ilícito de improbidade e o investigado quer manifestar-se por escrito e juntar documentos. Segundo a Lei de Improbidade:",
    "alts": [
      "Para apurar ilícito previsto na Lei, o Ministério Público, de ofício, a requerimento de autoridade administrativa ou mediante representação, poderá instaurar inquérito civil ou procedimento investigativo assemelhado e requisitar inquérito policial, garantida ao investigado oportunidade de manifestação por escrito e de juntada de documentos que comprovem suas alegações e auxiliem na elucidação dos fatos.",
      "O Ministério Público só pode apurar improbidade mediante autorização do investigado.",
      "É vedado ao investigado manifestar-se por escrito ou juntar documentos na apuração.",
      "Requisitar instauração de inquérito policial é proibido ao Ministério Público nessa apuração."
    ],
    "certa": 0,
    "porque": "O art. 22 autoriza inquérito civil ou procedimento assemelhado e requisição de inquérito policial, com manifestação escrita do investigado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-improbidade-23-A",
    "leiId": "improbidade",
    "numero": "23-A",
    "ref": "Lei 8.429/1992 · Art. 23-A",
    "area": "Administrativo",
    "q": "Órgão público nunca capacita agentes que atuam com prevenção e repressão à improbidade. Segundo a Lei de Improbidade:",
    "alts": [
      "Capacitação de agentes de prevenção e repressão à improbidade é vedada ao poder público.",
      "É dever do poder público oferecer contínua capacitação aos agentes públicos e políticos que atuem com prevenção ou repressão de atos de improbidade administrativa.",
      "O dever alcança apenas agentes políticos, excluídos os públicos.",
      "A capacitação deve ser única e inicial, proibida a continuidade."
    ],
    "certa": 1,
    "porque": "O art. 23-A impõe capacitação contínua a agentes públicos e políticos de prevenção e repressão à improbidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-improbidade-23-B",
    "leiId": "improbidade",
    "numero": "23-B",
    "ref": "Lei 8.429/1992 · Art. 23-B",
    "area": "Administrativo",
    "q": "Ação de improbidade é julgada improcedente sem má-fé, e discute-se adiantamento de custas e honorários sucumbenciais. Segundo a Lei de Improbidade:",
    "alts": [
      "Custas e honorários periciais devem ser adiantados em toda ação de improbidade.",
      "Na improcedência, há honorários sucumbenciais automáticos, ainda sem má-fé comprovada.",
      "Nas ações e acordos regidos pela Lei, não haverá adiantamento de custas, preparo, emolumentos, honorários periciais e quaisquer outras despesas; na procedência, custas e despesas serão pagas ao final, e haverá condenação em honorários sucumbenciais na improcedência apenas se comprovada má-fé.",
      "Na procedência, custas e despesas nunca são pagas ao final."
    ],
    "certa": 2,
    "porque": "O art. 23-B veda adiantamento de despesas, manda pagar ao final na procedência e exige má-fé para sucumbência na improcedência.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote11-improbidade-23-C",
    "leiId": "improbidade",
    "numero": "23-C",
    "ref": "Lei 8.429/1992 · Art. 23-C",
    "area": "Administrativo",
    "q": "Recursos públicos de partido político foram dilapidados com enriquecimento ilícito, e discute-se o regime de responsabilização. Segundo a Lei de Improbidade:",
    "alts": [
      "Recursos públicos de partidos e fundações são imunes a qualquer responsabilização.",
      "A responsabilização segue exclusivamente o Código Penal, vedada a Lei nº 9.096/1995.",
      "Dilapidação de recursos de fundações partidárias é expressamente excluída da regra.",
      "Atos que ensejem enriquecimento ilícito, perda patrimonial, desvio, apropriação, malbaratamento ou dilapidação de recursos públicos dos partidos políticos ou de suas fundações serão responsabilizados nos termos da Lei nº 9.096/1995."
    ],
    "certa": 3,
    "porque": "O art. 23-C remete à Lei nº 9.096/1995 a responsabilização por atos sobre recursos públicos de partidos e fundações.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
];
