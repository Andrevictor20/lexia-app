// Questões AUTORAIS lote 9 (2027-01-02): 80 criadas para as
// leis mais fracas do banco medido nos arquivos questoes*.ts
// existentes (2.248 questões: Drogas 21, SUS 22, LDB 22, LINDB
// 23, Execução Penal 23, Direitos Autorais 24, Improbidade 25,
// Processo Administrativo 25, CTB 25 e Estatuto da Pessoa
// Idosa 25) — 16 por grupo: Drogas e SUS, LDB e LINDB,
// Execução Penal e Direitos Autorais, Improbidade e Processo
// Administrativo e CTB e Estatuto da Pessoa Idosa (8 por lei)
// — no estilo FGV/Cebraspe (caso curto + 4 alternativas).
// Critério: artigo vigente do pacote (expo/src/dados/leis.json)
// lido antes da redação, ainda não usado pelas autorais
// existentes, gabarito sustentado literalmente pelo texto do
// artigo, distrator por troca de prazo/sujeito/exceção, certa
// distribuída entre as 4 posições (4 por posição em cada
// grupo de 16). Rotuladas "Autoral Lexia · no estilo
// FGV/Cebraspe": nunca fingir questão de banca. Coordenador
// integra em questoes.ts (este arquivo não é importado ainda
// de propósito).
import type { Questao } from "./questoes.ts";

export const QUESTOES_AUTORAIS_LOTE9: Questao[] = [
  {
    "id": "autoral-drogas-3-l91",
    "leiId": "drogas",
    "numero": "3",
    "ref": "Lei 11.343/2006 · Art. 3º",
    "area": "Penal",
    "q": "Gestor estadual sustenta que o Sisnad cuida apenas da repressão ao tráfico e não se articula com saúde e assistência social. Segundo a Lei de Drogas:",
    "alts": [
      "O Sisnad tem a finalidade de articular, integrar, organizar e coordenar atividades de prevenção do uso indevido, atenção e reinserção social de usuários e dependentes, bem como de repressão da produção não autorizada e do tráfico ilícito, atuando em articulação com o SUS e com o SUAS.",
      "O Sisnad tem finalidade exclusivamente repressiva, sem atuação em prevenção, atenção ou reinserção social.",
      "O Sisnad atua isoladamente, vedada articulação com o SUS e com o SUAS.",
      "Os sistemas estaduais, distrital e municipais integram o Sisnad compulsoriamente, sem adesão."
    ],
    "certa": 0,
    "porque": "O art. 3º reúne prevenção, atenção, reinserção e repressão, prevê adesão dos sistemas locais e articulação com SUS e SUAS.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-drogas-19-a-l92",
    "leiId": "drogas",
    "numero": "19-A",
    "ref": "Lei 11.343/2006 · Art. 19-A",
    "area": "Penal",
    "q": "Município programa campanha oficial sobre drogas e discute o período e o conteúdo da Semana Nacional de Políticas sobre Drogas. Segundo a Lei de Drogas:",
    "alts": [
      "A Semana Nacional de Políticas sobre Drogas é comemorada anualmente na primeira semana de janeiro.",
      "A Semana Nacional de Políticas sobre Drogas é comemorada anualmente na quarta semana de junho, com intensificação de difusão de informações, debate público, boas práticas de prevenção, tratamento, acolhimento e reinserção, divulgação de campanhas, mobilização da comunidade e dos sistemas de ensino.",
      "No período, são intensificadas apenas ações de repressão ao tráfico, sem difusão de informações nem debate público.",
      "A mobilização dos sistemas de ensino é vedada durante a Semana Nacional de Políticas sobre Drogas."
    ],
    "certa": 1,
    "porque": "O art. 19-A fixa a quarta semana de junho e lista as ações intensificadas, incluindo comunidade e sistemas de ensino.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-drogas-23-b-l93",
    "leiId": "drogas",
    "numero": "23-B",
    "ref": "Lei 11.343/2006 · Art. 23-B",
    "area": "Penal",
    "q": "Usuário procura atendimento na rede de atenção à saúde e a equipe discute avaliação, plano individual, prazo e sigilo. Segundo a Lei de Drogas:",
    "alts": [
      "O atendimento dispensa avaliação prévia e plano individual, bastando a procura espontânea do usuário.",
      "O PIA deve ser elaborado em até noventa dias do ingresso e suas informações são públicas.",
      "O atendimento depende de avaliação prévia por equipe técnica multidisciplinar e multissetorial e de elaboração de Plano Individual de Atendimento (PIA), a ser elaborado em até trinta dias do ingresso, com participação dos familiares ou responsáveis, sendo sigilosas as informações da avaliação e do plano.",
      "A participação de familiares ou responsáveis no PIA é proibida em qualquer hipótese."
    ],
    "certa": 2,
    "porque": "O art. 23-B exige avaliação multidisciplinar e PIA em até 30 dias, com família e sigilo das informações.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-drogas-26-a-l94",
    "leiId": "drogas",
    "numero": "26-A",
    "ref": "Lei 11.343/2006 · Art. 26-A",
    "area": "Penal",
    "q": "Comunidade terapêutica acolhedora recebe dependente e discute voluntariedade, avaliação e isolamento. Segundo a Lei de Drogas:",
    "alts": [
      "A permanência na comunidade terapêutica acolhedora é compulsória e dispensa formalização por escrito.",
      "O isolamento físico do usuário ou dependente é permitido como regra do acolhimento.",
      "Pessoas com comprometimento grave que exija atenção médico-hospitalar contínua são as elegíveis preferenciais ao acolhimento, sem encaminhamento à rede de saúde.",
      "O acolhimento caracteriza-se, entre outros, por adesão e permanência voluntárias formalizadas por escrito, ambiente residencial, avaliação médica prévia, plano individual de atendimento e vedação de isolamento físico; quem tem comprometimento grave que mereça atenção médico-hospitalar contínua ou de emergência deve ser encaminhado à rede de saúde."
    ],
    "certa": 3,
    "porque": "O art. 26-A exige voluntariedade escrita, avaliação médica e PIA, veda isolamento físico e manda encaminhar casos graves à rede de saúde.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-drogas-45-l95",
    "leiId": "drogas",
    "numero": "45",
    "ref": "Lei 11.343/2006 · Art. 45",
    "area": "Penal",
    "q": "Agente, em razão da dependência de droga, era ao tempo do fato inteiramente incapaz de entender o caráter ilícito da conduta. Segundo a Lei de Drogas:",
    "alts": [
      "É isento de pena o agente que, em razão da dependência, ou sob efeito de droga proveniente de caso fortuito ou força maior, era inteiramente incapaz de entender o caráter ilícito do fato ou de determinar-se conforme esse entendimento, qualquer que tenha sido a infração; ao absolver por força pericial, o juiz pode determinar encaminhamento para tratamento médico adequado.",
      "A dependência nunca isenta de pena, ainda que o agente fosse inteiramente incapaz de entender o caráter ilícito do fato.",
      "A isenção só alcança infrações previstas na própria Lei de Drogas, nunca outra infração penal.",
      "Absolvido o agente, é vedado ao juiz determinar encaminhamento para tratamento médico adequado."
    ],
    "certa": 0,
    "porque": "O art. 45 isenta de pena na incapacidade total por dependência ou efeito fortuito/força maior e permite encaminhamento a tratamento.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-drogas-50-l96",
    "leiId": "drogas",
    "numero": "50",
    "ref": "Lei 11.343/2006 · Art. 50",
    "area": "Penal",
    "q": "Ocorre prisão em flagrante por tráfico e a autoridade policial discute comunicação, laudo e destruição da droga apreendida. Segundo a Lei de Drogas:",
    "alts": [
      "A comunicação ao juiz pode aguardar trinta dias, sem vista ao Ministério Público.",
      "A autoridade de polícia judiciária comunica imediatamente o juiz competente, remetendo cópia do auto, com vista ao Ministério Público em vinte e quatro horas; para o auto e a materialidade basta laudo de constatação de natureza e quantidade firmado por perito oficial ou, na falta, pessoa idônea, e o juiz, em dez dias, certifica a regularidade formal e determina a destruição guardando amostra para o laudo definitivo.",
      "Para lavrar o auto de prisão em flagrante é indispensável o laudo definitivo, não bastando o de constatação.",
      "Determinada a destruição, nenhuma amostra pode ser guardada para o laudo definitivo."
    ],
    "certa": 1,
    "porque": "O art. 50 prevê comunicação imediata, vista ao MP em 24 horas, suficiência do laudo de constatação e destruição determinada em 10 dias com amostra guardada.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-drogas-60-l97",
    "leiId": "drogas",
    "numero": "60",
    "ref": "Lei 11.343/2006 · Art. 60",
    "area": "Penal",
    "q": "No curso de inquérito por tráfico, há suspeita de que valores sejam proveito do crime e discute-se apreensão e prova de origem lícita. Segundo a Lei de Drogas:",
    "alts": [
      "A apreensão de bens suspeitos só pode ser decretada depois do trânsito em julgado da condenação.",
      "O prazo para o acusado apresentar provas da origem lícita é de trinta dias, inclusive para veículo apreendido em transporte de droga ilícita.",
      "O juiz, a requerimento do Ministério Público ou do assistente de acusação, ou mediante representação da autoridade de polícia judiciária, pode decretar apreensão e outras medidas assecuratórias sobre bens, direitos ou valores suspeitos de serem produto ou proveito dos crimes da Lei, facultando ao acusado provar a origem lícita em cinco dias, exceto no caso de veículo apreendido em transporte de droga ilícita.",
      "Provada a origem lícita, o juiz deve manter a apreensão de qualquer bem, sem liberação."
    ],
    "certa": 2,
    "porque": "O art. 60 permite medidas assecuratórias no inquérito ou ação penal e prazo de 5 dias para prova de origem lícita, com exceção do veículo usado no transporte.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-drogas-64-l98",
    "leiId": "drogas",
    "numero": "64",
    "ref": "Lei 11.343/2006 · Art. 64",
    "area": "Penal",
    "q": "União pretende apoiar programa estadual de prevenção e reinserção com recursos do Fundo Nacional Antidrogas. Segundo a Lei de Drogas:",
    "alts": [
      "É vedado à União firmar convênio com Estados e Distrito Federal para programas sobre drogas.",
      "Os recursos do Funad só podem financiar repressão ao tráfico, nunca prevenção, atenção ou reinserção social.",
      "O convênio dispensa qualquer relação com equipamentos ou recursos do Funad.",
      "A União, por intermédio do Ministério da Justiça e do Ministério da Segurança Pública, no âmbito de suas competências, pode firmar convênio com Estados, Distrito Federal e organismos orientados à prevenção, atenção, reinserção social e repressão, com vistas à liberação de equipamentos e recursos do Funad para programas relacionados às drogas."
    ],
    "certa": 3,
    "porque": "O art. 64 autoriza convênios da União com Estados, DF e organismos, com liberação de equipamentos e recursos do Funad.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sus-10-l99",
    "leiId": "sus",
    "numero": "10",
    "ref": "Lei 8.080/1990 · Art. 10",
    "area": "Social",
    "q": "Dois municípios vizinhos querem desenvolver em conjunto ações e serviços de saúde que lhes correspondem. Segundo a Lei do SUS:",
    "alts": [
      "Os municípios podem constituir consórcios para desenvolver em conjunto as ações e os serviços de saúde que lhes correspondam, aplicando-se aos consórcios administrativos intermunicipais o princípio da direção única; no nível municipal, o SUS pode organizar-se em distritos para integrar recursos, técnicas e práticas voltadas à cobertura total das ações de saúde.",
      "Municípios são proibidos de constituir consórcios para ações e serviços de saúde.",
      "Aos consórcios intermunicipais aplica-se o princípio da direção múltipla e concorrente.",
      "No nível municipal, o SUS não pode organizar-se em distritos."
    ],
    "certa": 0,
    "porque": "O art. 10 permite consórcios municipais com direção única e organização municipal em distritos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sus-12-l910",
    "leiId": "sus",
    "numero": "12",
    "ref": "Lei 8.080/1990 · Art. 12",
    "area": "Social",
    "q": "Política de saúde depende de áreas fora do SUS, como saneamento e educação, e discute-se comissão nacional para articulá-las. Segundo a Lei do SUS:",
    "alts": [
      "As comissões intersetoriais são subordinadas ao Ministério da Educação e excluem a sociedade civil.",
      "Serão criadas comissões intersetoriais de âmbito nacional, subordinadas ao Conselho Nacional de Saúde, integradas pelos Ministérios e órgãos competentes e por entidades representativas da sociedade civil, para articular políticas e programas de interesse para a saúde cuja execução envolva áreas não compreendidas no âmbito do SUS.",
      "As comissões intersetoriais têm âmbito apenas municipal e não se subordinam ao Conselho Nacional de Saúde.",
      "A finalidade das comissões intersetoriais é executar diretamente serviços hospitalares do SUS."
    ],
    "certa": 1,
    "porque": "O art. 12 cria comissões intersetoriais nacionais subordinadas ao Conselho Nacional de Saúde para articular áreas fora do SUS.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sus-13-l911",
    "leiId": "sus",
    "numero": "13",
    "ref": "Lei 8.080/1990 · Art. 13",
    "area": "Social",
    "q": "Comissão intersetorial define quais atividades de articulação de políticas e programas deve abranger em especial. Segundo a Lei do SUS:",
    "alts": [
      "A articulação abrangerá apenas alimentação e nutrição, excluídas saneamento e saúde do trabalhador.",
      "Ciência e tecnologia e recursos humanos são expressamente excluídos da articulação.",
      "A articulação abrangerá, em especial, alimentação e nutrição, saneamento e meio ambiente, vigilância sanitária e farmacoepidemiologia, recursos humanos, ciência e tecnologia e saúde do trabalhador.",
      "A articulação limita-se a vigilância sanitária, sem meio ambiente nem farmacoepidemiologia."
    ],
    "certa": 2,
    "porque": "O art. 13 lista alimentação, saneamento, vigilância, recursos humanos, ciência e tecnologia e saúde do trabalhador.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sus-14-l912",
    "leiId": "sus",
    "numero": "14",
    "ref": "Lei 8.080/1990 · Art. 14",
    "area": "Social",
    "q": "Serviços de saúde e instituições de ensino querem instância permanente para formação de pessoal do SUS. Segundo a Lei do SUS:",
    "alts": [
      "A integração entre serviços de saúde e instituições de ensino é vedada pela Lei do SUS.",
      "As comissões têm por finalidade apenas fiscalizar hospitais privados, sem formação de recursos humanos.",
      "As instituições de ensino profissional e superior não participam dessas comissões.",
      "Devem ser criadas Comissões Permanentes de integração entre os serviços de saúde e as instituições de ensino profissional e superior, para propor prioridades, métodos e estratégias de formação e educação continuada dos recursos humanos do SUS, bem como pesquisa e cooperação técnica entre essas instituições."
    ],
    "certa": 3,
    "porque": "O art. 14 prevê Comissões Permanentes de integração saúde-ensino para formação, educação continuada, pesquisa e cooperação técnica.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sus-20-l913",
    "leiId": "sus",
    "numero": "20",
    "ref": "Lei 8.080/1990 · Art. 20",
    "area": "Social",
    "q": "Profissional liberal legalmente habilitado e clínica privada atuam por iniciativa própria na promoção, proteção e recuperação da saúde. Segundo a Lei do SUS:",
    "alts": [
      "Os serviços privados de assistência à saúde caracterizam-se pela atuação, por iniciativa própria, de profissionais liberais legalmente habilitados e de pessoas jurídicas de direito privado na promoção, proteção e recuperação da saúde.",
      "Serviços privados de saúde só podem ser prestados por pessoas jurídicas de direito público.",
      "Profissional liberal, ainda que legalmente habilitado, não pode atuar em serviço privado de assistência à saúde.",
      "A atuação privada limita-se à recuperação da saúde, excluídas promoção e proteção."
    ],
    "certa": 0,
    "porque": "O art. 20 define serviços privados pela iniciativa própria de profissionais liberais habilitados e pessoas jurídicas de direito privado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sus-22-l914",
    "leiId": "sus",
    "numero": "22",
    "ref": "Lei 8.080/1990 · Art. 22",
    "area": "Social",
    "q": "Clínica privada de assistência à saúde questiona se deve observar normas do SUS sobre condições de funcionamento. Segundo a Lei do SUS:",
    "alts": [
      "Serviços privados de saúde funcionam sem observância de princípios éticos ou normas do órgão de direção do SUS.",
      "Na prestação de serviços privados de assistência à saúde, devem ser observados os princípios éticos e as normas expedidas pelo órgão de direção do SUS quanto às condições para seu funcionamento.",
      "As normas do órgão de direção do SUS valem apenas para serviços públicos, nunca para condições de funcionamento de privados.",
      "Só princípios éticos devem ser observados, vedadas normas sobre condições de funcionamento."
    ],
    "certa": 1,
    "porque": "O art. 22 impõe princípios éticos e normas do órgão de direção do SUS às condições de funcionamento dos serviços privados.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sus-28-l915",
    "leiId": "sus",
    "numero": "28",
    "ref": "Lei 8.080/1990 · Art. 28",
    "area": "Social",
    "q": "Servidor do SUS é nomeado para cargo de chefia e pretende exercê-lo em tempo parcial, acumulando outro estabelecimento. Segundo a Lei do SUS:",
    "alts": [
      "Chefia, direção e assessoramento no SUS podem ser exercidos em tempo parcial como regra.",
      "Servidor que legalmente acumula dois cargos é proibido de atuar em mais de um estabelecimento do SUS.",
      "Cargos e funções de chefia, direção e assessoramento no SUS só podem ser exercidos em regime de tempo integral; servidores que legalmente acumulam dois cargos ou empregos podem atuar em mais de um estabelecimento do SUS, regra também aplicável aos de tempo integral, exceto ocupantes de chefia, direção ou assessoramento.",
      "A exceção dos ocupantes de chefia, direção ou assessoramento não existe para servidores em tempo integral."
    ],
    "certa": 2,
    "porque": "O art. 28 exige tempo integral para chefia, direção e assessoramento e regula a atuação em mais de um estabelecimento.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sus-38-l916",
    "leiId": "sus",
    "numero": "38",
    "ref": "Lei 8.080/1990 · Art. 38",
    "area": "Social",
    "q": "Hospital com finalidade lucrativa pede subvenção pública para custear serviços de saúde. Segundo a Lei do SUS:",
    "alts": [
      "Subvenções e auxílios a instituições de saúde com finalidade lucrativa são obrigatórios.",
      "A vedação alcança apenas auxílios, mas permite subvenções a instituições lucrativas.",
      "A destinação é permitida desde que a instituição lucrativa atenda pacientes do SUS uma vez por mês.",
      "Não é permitida a destinação de subvenções e auxílios a instituições prestadoras de serviços de saúde com finalidade lucrativa."
    ],
    "certa": 3,
    "porque": "O art. 38 veda subvenções e auxílios a instituições prestadoras de serviços de saúde com finalidade lucrativa.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ldb-8-l91",
    "leiId": "ldb",
    "numero": "8",
    "ref": "LDB · Art. 8º",
    "area": "Social",
    "q": "União, Estados, Distrito Federal e Municípios discutem como organizar seus sistemas de ensino e o papel federal. Segundo a LDB:",
    "alts": [
      "União, Estados, Distrito Federal e Municípios organizam, em regime de colaboração, os respectivos sistemas de ensino; à União cabe coordenar a política nacional de educação, articulando níveis e sistemas e exercendo função normativa, redistributiva e supletiva, e os sistemas têm liberdade de organização nos termos da Lei.",
      "Cada ente organiza seu sistema de ensino isoladamente, vedado regime de colaboração.",
      "À União cabe apenas executar o ensino fundamental municipal, sem função normativa, redistributiva ou supletiva.",
      "Os sistemas de ensino não têm liberdade de organização, devendo copiar integralmente o sistema federal."
    ],
    "certa": 0,
    "porque": "O art. 8º prevê regime de colaboração, coordenação federal normativa, redistributiva e supletiva e liberdade de organização dos sistemas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ldb-11-l92",
    "leiId": "ldb",
    "numero": "11",
    "ref": "LDB · Art. 11",
    "area": "Social",
    "q": "Município define suas incumbências educacionais, incluindo educação infantil, ensino fundamental e transporte escolar. Segundo a LDB:",
    "alts": [
      "O Município deve oferecer prioritariamente o ensino superior, deixando educação infantil e ensino fundamental aos Estados.",
      "O Município deve, entre outros, organizar e desenvolver órgãos e instituições oficiais de seu sistema, baixar normas complementares, autorizar, credenciar e supervisionar estabelecimentos, oferecer educação infantil em creches e pré-escolas e, com prioridade, o ensino fundamental, e assumir o transporte escolar dos alunos da rede municipal.",
      "Autorizar, credenciar e supervisionar estabelecimentos do sistema municipal é incumbência exclusiva da União.",
      "O transporte escolar dos alunos da rede municipal é vedado ao Município assumir."
    ],
    "certa": 1,
    "porque": "O art. 11 lista incumbências municipais, com educação infantil, prioridade ao fundamental e transporte escolar da rede municipal.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ldb-12-l93",
    "leiId": "ldb",
    "numero": "12",
    "ref": "LDB · Art. 12",
    "area": "Social",
    "q": "Escola discute proposta pedagógica, recuperação de alunos e notificação ao Conselho Tutelar por faltas. Segundo a LDB:",
    "alts": [
      "A proposta pedagógica é elaborada exclusivamente pelo Ministério da Educação, sem incumbência da escola.",
      "Alunos de menor rendimento não devem receber meios de recuperação providos pela escola.",
      "O estabelecimento de ensino deve elaborar e executar sua proposta pedagógica, administrar pessoal e recursos, assegurar dias letivos e horas-aula, prover meios de recuperação dos alunos de menor rendimento, articular-se com famílias e comunidade e notificar ao Conselho Tutelar alunos com faltas acima de trinta por cento do percentual permitido em lei, além de promover medidas contra violência e bullying.",
      "A notificação ao Conselho Tutelar só ocorre quando as faltas superarem noventa por cento do percentual permitido em lei."
    ],
    "certa": 2,
    "porque": "O art. 12 atribui à escola proposta pedagógica, recuperação, articulação com famílias e notificação ao Conselho Tutelar acima de 30% do percentual permitido.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ldb-21-l94",
    "leiId": "ldb",
    "numero": "21",
    "ref": "LDB · Art. 21",
    "area": "Social",
    "q": "Estudante organiza seu percurso e pergunta como a educação escolar se compõe na LDB:",
    "alts": [
      "A educação escolar compõe-se apenas de ensino fundamental e ensino médio, sem educação infantil nem superior.",
      "A educação básica é formada exclusivamente pelo ensino médio e pela educação superior.",
      "Educação infantil integra a educação superior, e não a educação básica.",
      "A educação escolar compõe-se de educação básica, formada pela educação infantil, ensino fundamental e ensino médio, e de educação superior."
    ],
    "certa": 3,
    "porque": "O art. 21 compõe a educação escolar de educação básica (infantil, fundamental e médio) e educação superior.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ldb-23-l95",
    "leiId": "ldb",
    "numero": "23",
    "ref": "LDB · Art. 23",
    "area": "Social",
    "q": "Escola quer organizar a educação básica em ciclos, reclassificar aluno transferido e adaptar o calendário às peculiaridades locais. Segundo a LDB:",
    "alts": [
      "A educação básica pode organizar-se em séries anuais, períodos semestrais, ciclos, alternância regular de períodos de estudos, grupos não-seriados ou outra forma recomendada pelo interesse da aprendizagem; a escola pode reclassificar alunos, inclusive em transferências no País e no exterior, e o calendário pode adequar-se às peculiaridades locais sem reduzir as horas letivas previstas.",
      "A educação básica só pode organizar-se em séries anuais, vedados ciclos e grupos não-seriados.",
      "A reclassificação de alunos transferidos do exterior é proibida.",
      "A adequação do calendário às peculiaridades locais autoriza reduzir livremente as horas letivas previstas."
    ],
    "certa": 0,
    "porque": "O art. 23 admite diversas organizações, reclassificação e calendário adaptado sem redução das horas letivas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ldb-30-l96",
    "leiId": "ldb",
    "numero": "30",
    "ref": "LDB · Art. 30",
    "area": "Social",
    "q": "Família procura vaga para criança de dois anos e outra de quatro anos e pergunta onde a educação infantil é oferecida. Segundo a LDB:",
    "alts": [
      "Creches atendem crianças de quatro a cinco anos, e pré-escolas, crianças de até três anos.",
      "A educação infantil é oferecida em creches, ou entidades equivalentes, para crianças de até três anos de idade, e em pré-escolas, para crianças de quatro a cinco anos de idade.",
      "A educação infantil é oferecida apenas em pré-escolas, para crianças de seis a sete anos.",
      "Crianças de até três anos devem ser matriculadas no ensino fundamental."
    ],
    "certa": 1,
    "porque": "O art. 30 destina creches a até 3 anos e pré-escolas a crianças de 4 a 5 anos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ldb-31-l97",
    "leiId": "ldb",
    "numero": "31",
    "ref": "LDB · Art. 31",
    "area": "Social",
    "q": "Pré-escola define carga horária, jornada, frequência e avaliação na educação infantil. Segundo a LDB:",
    "alts": [
      "A avaliação na educação infantil tem objetivo de promoção para o ensino fundamental.",
      "A carga horária mínima anual é de quatrocentas horas distribuídas em cem dias de trabalho educacional.",
      "A educação infantil organiza-se com avaliação por acompanhamento e registro do desenvolvimento, sem objetivo de promoção, carga horária mínima anual de oitocentas horas em no mínimo duzentos dias, atendimento mínimo de quatro horas diárias no turno parcial e sete na jornada integral e, na pré-escola, frequência mínima de sessenta por cento do total de horas.",
      "Na pré-escola, exige-se frequência mínima de noventa e cinco por cento do total de horas."
    ],
    "certa": 2,
    "porque": "O art. 31 fixa avaliação sem promoção, 800 horas em 200 dias, jornadas de 4 e 7 horas e frequência mínima de 60% na pré-escola.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ldb-33-l98",
    "leiId": "ldb",
    "numero": "33",
    "ref": "LDB · Art. 33",
    "area": "Social",
    "q": "Escola pública de ensino fundamental oferece ensino religioso e discute matrícula e proselitismo. Segundo a LDB:",
    "alts": [
      "A matrícula no ensino religioso é obrigatória para todos os alunos do ensino fundamental público.",
      "O proselitismo religioso é permitido nas escolas públicas de ensino fundamental.",
      "O ensino religioso deve ocorrer fora dos horários normais e não integra a formação básica do cidadão.",
      "O ensino religioso, de matrícula facultativa, é parte integrante da formação básica do cidadão e disciplina dos horários normais das escolas públicas de ensino fundamental, assegurado o respeito à diversidade cultural religiosa do Brasil e vedadas quaisquer formas de proselitismo."
    ],
    "certa": 3,
    "porque": "O art. 33 prevê ensino religioso facultativo, nos horários normais, com respeito à diversidade e vedação ao proselitismo.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lindb-2-l99",
    "leiId": "lindb",
    "numero": "2",
    "ref": "LINDB · Art. 2º",
    "area": "Civil",
    "q": "Lei sem prazo de vigência temporária é seguida por lei nova sobre o mesmo tema e discute-se revogação e repristinação. Segundo a LINDB:",
    "alts": [
      "Não se destinando à vigência temporária, a lei terá vigor até que outra a modifique ou revogue; a posterior revoga a anterior quando expressamente o declare, seja com ela incompatível ou regule inteiramente a matéria, e, salvo disposição em contrário, a lei revogada não se restaura por ter a revogadora perdido a vigência.",
      "Lei sem vigência temporária perde vigor automaticamente após um ano de publicação.",
      "Lei nova que estabeleça disposições gerais ou especiais a par das existentes sempre revoga a anterior.",
      "A lei revogada restaura-se automaticamente quando a lei revogadora perde a vigência, sem exceção."
    ],
    "certa": 0,
    "porque": "O art. 2º prevê vigor até modificação ou revogação, hipóteses de revogação e regra contrária à repristinação automática.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lindb-3-l910",
    "leiId": "lindb",
    "numero": "3",
    "ref": "LINDB · Art. 3º",
    "area": "Civil",
    "q": "Motorista autuado alega que desconhecia a lei que impunha a conduta e, por isso, não deveria cumpri-la. Segundo a LINDB:",
    "alts": [
      "Quem desconhece a lei fica escusado de cumpri-la até ser pessoalmente notificado.",
      "Ninguém se escusa de cumprir a lei alegando que não a conhece.",
      "O desconhecimento da lei só escusa estrangeiros em visita ao Brasil.",
      "A alegação de desconhecimento suspende a lei por quarenta e cinco dias para o alegante."
    ],
    "certa": 1,
    "porque": "O art. 3º é direto: ninguém se escusa de cumprir a lei alegando que não a conhece.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lindb-5-l911",
    "leiId": "lindb",
    "numero": "5",
    "ref": "LINDB · Art. 5º",
    "area": "Civil",
    "q": "Juiz interpreta lei cuja aplicação literal frustraria sua finalidade social e o bem comum. Segundo a LINDB:",
    "alts": [
      "Na aplicação da lei, o juiz deve ignorar fins sociais e exigências do bem comum.",
      "O juiz atenderá apenas ao interesse econômico da parte mais forte.",
      "Na aplicação da lei, o juiz atenderá aos fins sociais a que ela se dirige e às exigências do bem comum.",
      "Fins sociais só podem ser considerados pelo legislador, nunca pelo juiz ao aplicar a lei."
    ],
    "certa": 2,
    "porque": "O art. 5º manda o juiz atender aos fins sociais da lei e às exigências do bem comum.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lindb-8-l912",
    "leiId": "lindb",
    "numero": "8",
    "ref": "LINDB · Art. 8º",
    "area": "Civil",
    "q": "Bem situado no exterior, móvel trazido pelo proprietário e coisa dada em penhor geram dúvida sobre a lei aplicável. Segundo a LINDB:",
    "alts": [
      "Bens são sempre qualificados pela lei brasileira, ainda que situados no exterior.",
      "Bens móveis trazidos pelo proprietário regulam-se pela lei do país de origem da fabricação.",
      "O penhor regula-se pela lei do domicílio do devedor, ainda que a coisa esteja na posse de terceiro em outro país.",
      "Para qualificar os bens e regular as relações a eles concernentes, aplica-se a lei do país em que estiverem situados; quanto aos bens móveis que o proprietário trouxer ou se destinarem a transporte para outros lugares, aplica-se a lei do país de domicílio do proprietário, e o penhor regula-se pela lei do domicílio de quem tiver a coisa apenhada em sua posse."
    ],
    "certa": 3,
    "porque": "O art. 8º adota a lei da situação do bem, com regras próprias para móveis do proprietário e para o penhor.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lindb-15-l913",
    "leiId": "lindb",
    "numero": "15",
    "ref": "LINDB · Art. 15",
    "area": "Civil",
    "q": "Sentença proferida no estrangeiro é trazida para execução no Brasil e conferem-se seus requisitos. Segundo a LINDB:",
    "alts": [
      "A sentença estrangeira será executada no Brasil se proferida por juiz competente, com citação das partes ou revelia legalmente verificada, trânsito em julgado e formalidades necessárias à execução no lugar em que foi proferida, tradução por intérprete autorizado e homologação, observada a competência indicada no art. 105, I, i, da Constituição Federal.",
      "Sentença estrangeira executa-se no Brasil sem tradução e sem homologação, bastando apresentá-la ao oficial de justiça.",
      "A citação das partes é dispensável, ainda que não tenha havido revelia legalmente verificada.",
      "O trânsito em julgado no país de origem impede a execução no Brasil."
    ],
    "certa": 0,
    "porque": "O art. 15 lista competência, citação ou revelia, trânsito em julgado, formalidades, tradução autorizada e homologação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lindb-17-l914",
    "leiId": "lindb",
    "numero": "17",
    "ref": "LINDB · Art. 17",
    "area": "Civil",
    "q": "Ato e sentença de outro país, bem como declaração de vontade, ofendem a ordem pública brasileira. Segundo a LINDB:",
    "alts": [
      "Leis, atos e sentenças estrangeiros têm eficácia automática no Brasil, mesmo ofendendo a ordem pública.",
      "As leis, atos e sentenças de outro país, bem como quaisquer declarações de vontade, não terão eficácia no Brasil quando ofenderem a soberania nacional, a ordem pública e os bons costumes.",
      "Apenas sentenças estrangeiras podem perder eficácia; leis, atos e declarações de vontade, nunca.",
      "A ofensa aos bons costumes é irrelevante para a eficácia no Brasil."
    ],
    "certa": 1,
    "porque": "O art. 17 nega eficácia no Brasil ao que ofender soberania nacional, ordem pública e bons costumes.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lindb-19-l915",
    "leiId": "lindb",
    "numero": "19",
    "ref": "LINDB · Art. 19",
    "area": "Civil",
    "q": "Ato celebrado por cônsul brasileiro na vigência do Decreto-Lei nº 4.657/1942 satisfaz todos os requisitos legais. Segundo a LINDB:",
    "alts": [
      "Atos de cônsules brasileiros são sempre inválidos, ainda que satisfaçam todos os requisitos legais.",
      "A validade dispensa o cumprimento de qualquer requisito legal.",
      "Reputam-se válidos os atos celebrados pelos cônsules brasileiros na vigência do Decreto-Lei nº 4.657, de 4 de setembro de 1942, desde que satisfaçam todos os requisitos legais.",
      "Só são válidos atos consulares celebrados antes de 4 de setembro de 1942."
    ],
    "certa": 2,
    "porque": "O art. 19 reputa válidos os atos consulares indicados, satisfeitos todos os requisitos legais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lindb-22-l916",
    "leiId": "lindb",
    "numero": "22",
    "ref": "LINDB · Art. 22",
    "area": "Civil",
    "q": "Órgão de controle julga conduta de gestor público que enfrentou obstáculos reais e discute sanção. Segundo a LINDB:",
    "alts": [
      "Obstáculos e dificuldades reais do gestor devem ser ignorados na interpretação de normas de gestão pública.",
      "Na aplicação de sanções, antecedentes do agente e danos à administração são irrelevantes.",
      "Considerar dificuldades do gestor autoriza prejudicar livremente direitos dos administrados.",
      "Na interpretação de normas sobre gestão pública, serão considerados os obstáculos e as dificuldades reais do gestor e as exigências das políticas públicas a seu cargo, sem prejuízo dos direitos dos administrados; na aplicação de sanções, consideram-se natureza e gravidade da infração, danos à administração, circunstâncias agravantes ou atenuantes e antecedentes do agente."
    ],
    "certa": 3,
    "porque": "O art. 22 manda considerar obstáculos reais do gestor e, nas sanções, gravidade, danos, circunstâncias e antecedentes.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-execucao-penal-10-l91",
    "leiId": "execucao-penal",
    "numero": "10",
    "ref": "Lei 7.210/1984 · Art. 10",
    "area": "Penal",
    "q": "Preso e internado pedem assistência do Estado e egresso pergunta se ela também o alcança. Segundo a Lei de Execução Penal:",
    "alts": [
      "A assistência ao preso e ao internado é dever do Estado, objetivando prevenir o crime e orientar o retorno à convivência em sociedade, e estende-se ao egresso.",
      "A assistência ao preso e ao internado é mera faculdade do Estado, sem objetivo de retorno à convivência social.",
      "A assistência não se estende ao egresso em hipótese alguma.",
      "A assistência é dever exclusivo da família do preso, vedada atuação do Estado."
    ],
    "certa": 0,
    "porque": "O art. 10 torna a assistência dever do Estado, voltada à prevenção e ao retorno social, estendida ao egresso.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-execucao-penal-24-l92",
    "leiId": "execucao-penal",
    "numero": "24",
    "ref": "Lei 7.210/1984 · Art. 24",
    "area": "Penal",
    "q": "Internado quer participar de culto e possuir livro de instrução religiosa, enquanto outro recusa atividade religiosa. Segundo a Lei de Execução Penal:",
    "alts": [
      "A participação em atividade religiosa é obrigatória para todos os presos e internados.",
      "A assistência religiosa, com liberdade de culto, será prestada aos presos e internados, permitindo-se participação nos serviços organizados no estabelecimento penal e posse de livros de instrução religiosa, com local apropriado para cultos, e nenhum preso ou internado poderá ser obrigado a participar de atividade religiosa.",
      "É proibida a posse de livros de instrução religiosa no estabelecimento penal.",
      "O estabelecimento penal não deve ter local apropriado para cultos religiosos."
    ],
    "certa": 1,
    "porque": "O art. 24 garante assistência religiosa com liberdade de culto e veda obrigar preso ou internado a participar.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-execucao-penal-28-l93",
    "leiId": "execucao-penal",
    "numero": "28",
    "ref": "Lei 7.210/1984 · Art. 28",
    "area": "Penal",
    "q": "Condenado trabalha no estabelecimento penal e discute finalidade, segurança e regime jurídico desse trabalho. Segundo a Lei de Execução Penal:",
    "alts": [
      "O trabalho do condenado tem finalidade exclusivamente punitiva, sem caráter educativo ou produtivo.",
      "O trabalho do preso está sujeito integralmente ao regime da Consolidação das Leis do Trabalho.",
      "O trabalho do condenado, como dever social e condição de dignidade humana, terá finalidade educativa e produtiva, aplicando-se à sua organização e métodos as precauções de segurança e higiene, e o trabalho do preso não está sujeito ao regime da Consolidação das Leis do Trabalho.",
      "Precauções de segurança e higiene não se aplicam à organização do trabalho do condenado."
    ],
    "certa": 2,
    "porque": "O art. 28 dá ao trabalho finalidade educativa e produtiva, com segurança e higiene, fora do regime da CLT.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-execucao-penal-39-l94",
    "leiId": "execucao-penal",
    "numero": "39",
    "ref": "Lei 7.210/1984 · Art. 39",
    "area": "Penal",
    "q": "Condenado discute deveres de disciplina, indenização à vítima e ao Estado e conservação da cela. Segundo a Lei de Execução Penal:",
    "alts": [
      "Indenizar a vítima ou seus sucessores não é dever do condenado.",
      "A indenização ao Estado pelas despesas de manutenção é obrigatória mesmo quando impossível, sem desconto da remuneração.",
      "Higiene pessoal e asseio da cela são deveres apenas do preso provisório, nunca do condenado.",
      "Constituem deveres do condenado, entre outros, comportamento disciplinado e cumprimento fiel da sentença, obediência ao servidor, execução do trabalho e das ordens recebidas, indenização à vítima ou sucessores, indenização ao Estado, quando possível, das despesas de manutenção mediante desconto proporcional da remuneração, higiene pessoal, asseio da cela e conservação dos objetos de uso pessoal."
    ],
    "certa": 3,
    "porque": "O art. 39 lista deveres do condenado, incluindo disciplina, trabalho, indenizações, higiene e conservação de objetos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-execucao-penal-55-l95",
    "leiId": "execucao-penal",
    "numero": "55",
    "ref": "Lei 7.210/1984 · Art. 55",
    "area": "Penal",
    "q": "Direção do estabelecimento avalia recompensa a condenado colaborador e dedicado ao trabalho. Segundo a Lei de Execução Penal:",
    "alts": [
      "As recompensas têm em vista o bom comportamento reconhecido em favor do condenado, sua colaboração com a disciplina e sua dedicação ao trabalho.",
      "Recompensas destinam-se a punir mau comportamento e indisciplina do condenado.",
      "Colaboração com a disciplina e dedicação ao trabalho são irrelevantes para recompensas.",
      "Recompensas só podem premiar condenados que não trabalham."
    ],
    "certa": 0,
    "porque": "O art. 55 vincula recompensas a bom comportamento, colaboração com a disciplina e dedicação ao trabalho.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-execucao-penal-59-l96",
    "leiId": "execucao-penal",
    "numero": "59",
    "ref": "Lei 7.210/1984 · Art. 59",
    "area": "Penal",
    "q": "Praticada falta disciplinar, a direção quer punir de imediato, sem procedimento nem defesa. Segundo a Lei de Execução Penal:",
    "alts": [
      "Falta disciplinar pode ser punida sem procedimento de apuração e sem direito de defesa.",
      "Praticada a falta disciplinar, deverá ser instaurado procedimento para sua apuração, conforme regulamento, assegurado o direito de defesa, e a decisão será motivada.",
      "A decisão sobre falta disciplinar dispensa motivação em qualquer caso.",
      "O procedimento de apuração é facultativo mesmo quando houver punição disciplinar."
    ],
    "certa": 1,
    "porque": "O art. 59 exige procedimento de apuração da falta disciplinar, com defesa e decisão motivada.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-execucao-penal-76-l97",
    "leiId": "execucao-penal",
    "numero": "76",
    "ref": "Lei 7.210/1984 · Art. 76",
    "area": "Penal",
    "q": "Administração penitenciária estrutura seu quadro de pessoal e funções de direção, chefia e assessoramento. Segundo a Lei de Execução Penal:",
    "alts": [
      "O Quadro do Pessoal Penitenciário terá categoria funcional única, sem especificação de atribuições.",
      "Funções de direção, chefia e assessoramento não integram a organização do quadro penitenciário.",
      "O Quadro do Pessoal Penitenciário será organizado em diferentes categorias funcionais, segundo as necessidades do serviço, com especificação de atribuições relativas às funções de direção, chefia e assessoramento do estabelecimento e às demais funções.",
      "A organização do quadro independe das necessidades do serviço."
    ],
    "certa": 2,
    "porque": "O art. 76 organiza o pessoal penitenciário em categorias funcionais conforme as necessidades do serviço.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-execucao-penal-82-l98",
    "leiId": "execucao-penal",
    "numero": "82",
    "ref": "Lei 7.210/1984 · Art. 82",
    "area": "Penal",
    "q": "Estabelecimento penal recebe condenados, presos provisórios, submetidos a medida de segurança e egressos, incluindo mulher e pessoa maior de sessenta anos. Segundo a Lei de Execução Penal:",
    "alts": [
      "Estabelecimentos penais destinam-se apenas a condenados definitivos, nunca a presos provisórios ou egressos.",
      "Mulher e maior de sessenta anos devem ser recolhidos juntos, sem estabelecimento próprio e adequado.",
      "O mesmo conjunto arquitetônico nunca pode abrigar estabelecimentos de destinação diversa, ainda que isolados.",
      "Os estabelecimentos penais destinam-se ao condenado, ao submetido a medida de segurança, ao preso provisório e ao egresso; a mulher e o maior de sessenta anos, separadamente, serão recolhidos a estabelecimento próprio e adequado à sua condição pessoal, e o mesmo conjunto arquitetônico pode abrigar estabelecimentos de destinação diversa desde que devidamente isolados."
    ],
    "certa": 3,
    "porque": "O art. 82 define destinatários dos estabelecimentos penais e recolhimento separado de mulher e maior de 60 anos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-direitos-autorais-15-l99",
    "leiId": "direitos-autorais",
    "numero": "15",
    "ref": "Lei 9.610/1998 · Art. 15",
    "area": "Empresarial",
    "q": "Revisor que apenas atualizou e fiscalizou a edição de obra reivindica coautoria junto ao autor. Segundo a Lei de Direitos Autorais:",
    "alts": [
      "A coautoria é atribuída àqueles em cujo nome, pseudônimo ou sinal convencional a obra for utilizada, e não se considera coautor quem simplesmente auxiliou o autor na produção da obra literária, artística ou científica, revendo-a, atualizando-a ou fiscalizando ou dirigindo sua edição ou apresentação.",
      "Quem apenas revisa, atualiza ou fiscaliza a edição é sempre coautor da obra.",
      "A coautoria dispensa utilização da obra em nome, pseudônimo ou sinal convencional do coautor.",
      "Auxiliar o autor na produção, sem criar, gera automaticamente todos os direitos de coautor."
    ],
    "certa": 0,
    "porque": "O art. 15 atribui coautoria a quem a obra é utilizada em nome, pseudônimo ou sinal, excluindo mero auxílio de revisão ou fiscalização.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-direitos-autorais-18-l910",
    "leiId": "direitos-autorais",
    "numero": "18",
    "ref": "Lei 9.610/1998 · Art. 18",
    "area": "Empresarial",
    "q": "Autora de poema inédito não fez registro algum e teme não ter proteção autoral. Segundo a Lei de Direitos Autorais:",
    "alts": [
      "Sem registro, a obra não recebe qualquer proteção autoral.",
      "A proteção aos direitos de que trata a Lei independe de registro.",
      "O registro é constitutivo do direito de autor e deve preceder a criação da obra.",
      "A proteção independente de registro vale apenas para obras musicais."
    ],
    "certa": 1,
    "porque": "O art. 18 estabelece que a proteção autoral independe de registro.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-direitos-autorais-22-l911",
    "leiId": "direitos-autorais",
    "numero": "22",
    "ref": "Lei 9.610/1998 · Art. 22",
    "area": "Empresarial",
    "q": "Escritor cria romance e pergunta a quem pertencem os direitos sobre a obra. Segundo a Lei de Direitos Autorais:",
    "alts": [
      "Pertencem ao editor todos os direitos morais e patrimoniais sobre a obra criada pelo autor.",
      "Ao autor pertencem apenas direitos patrimoniais, nunca morais.",
      "Pertencem ao autor os direitos morais e patrimoniais sobre a obra que criou.",
      "Direitos morais e patrimoniais pertencem ao primeiro leitor que registrar a obra."
    ],
    "certa": 2,
    "porque": "O art. 22 atribui ao autor os direitos morais e patrimoniais sobre a obra que criou.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-direitos-autorais-28-l912",
    "leiId": "direitos-autorais",
    "numero": "28",
    "ref": "Lei 9.610/1998 · Art. 28",
    "area": "Empresarial",
    "q": "Compositor quer impedir terceiro de explorar sua obra musical sem autorização. Segundo a Lei de Direitos Autorais:",
    "alts": [
      "Qualquer pessoa pode utilizar, fruir e dispor da obra alheia sem autorização do autor.",
      "O autor tem direito apenas de dispor da obra, mas não de utilizá-la ou fruí-la com exclusividade.",
      "O direito exclusivo alcança somente obras científicas, não literárias ou artísticas.",
      "Cabe ao autor o direito exclusivo de utilizar, fruir e dispor da obra literária, artística ou científica."
    ],
    "certa": 3,
    "porque": "O art. 28 reserva ao autor o direito exclusivo de utilizar, fruir e dispor da obra.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-direitos-autorais-30-l913",
    "leiId": "direitos-autorais",
    "numero": "30",
    "ref": "Lei 9.610/1998 · Art. 30",
    "area": "Empresarial",
    "q": "Titular disponibiliza obra ao público por tempo determinado e editora reproduz exemplares sem controle de quantidade. Segundo a Lei de Direitos Autorais:",
    "alts": [
      "No exercício do direito de reprodução, o titular pode colocar a obra à disposição do público na forma, local e pelo tempo que desejar, a título oneroso ou gratuito, e, em qualquer modalidade de reprodução, a quantidade de exemplares será informada e controlada, cabendo a quem reproduzir manter registros que permitam ao autor fiscalizar o aproveitamento econômico da exploração.",
      "O titular só pode disponibilizar a obra gratuitamente e por tempo indeterminado.",
      "Quem reproduz a obra não precisa informar nem controlar a quantidade de exemplares.",
      "Registros de reprodução são proibidos, para impedir fiscalização do autor."
    ],
    "certa": 0,
    "porque": "O art. 30 permite disponibilizar a obra na forma, local e tempo desejados e exige controle e registros da reprodução.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-direitos-autorais-38-l914",
    "leiId": "direitos-autorais",
    "numero": "38",
    "ref": "Lei 9.610/1998 · Art. 38",
    "area": "Empresarial",
    "q": "Pintor alienou quadro original que depois é revendido com aumento de preço em leilão. Segundo a Lei de Direitos Autorais:",
    "alts": [
      "O direito de sequência é renunciável e alienável e corresponde a, no máximo, um por cento do preço total.",
      "O autor tem direito irrenunciável e inalienável de perceber, no mínimo, cinco por cento sobre o aumento do preço verificável em cada revenda de obra de arte ou manuscrito originais que houver alienado; se não perceber no ato da revenda, o vendedor é depositário da quantia, salvo operação por leiloeiro, quando este será o depositário.",
      "O percentual mínimo incide sobre o preço integral da revenda, ainda que não haja aumento.",
      "Em revenda por leiloeiro, ninguém responde como depositário da quantia devida ao autor."
    ],
    "certa": 1,
    "porque": "O art. 38 garante ao autor no mínimo 5% sobre o aumento de preço na revenda de obra de arte ou manuscrito original.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-direitos-autorais-43-l915",
    "leiId": "direitos-autorais",
    "numero": "43",
    "ref": "Lei 9.610/1998 · Art. 43",
    "area": "Empresarial",
    "q": "Obra pseudônima é publicada sem revelar o autor e discute-se o prazo de proteção dos direitos patrimoniais. Segundo a Lei de Direitos Autorais:",
    "alts": [
      "O prazo de proteção de obra anônima ou pseudônima é de cinquenta anos contados da criação.",
      "O prazo conta-se da data exata da primeira publicação, sem referência a primeiro de janeiro do ano seguinte.",
      "Será de setenta anos o prazo de proteção aos direitos patrimoniais sobre obras anônimas ou pseudônimas, contado de primeiro de janeiro do ano imediatamente posterior ao da primeira publicação, aplicando-se a regra geral do art. 41 se o autor se der a conhecer antes do termo desse prazo.",
      "Se o autor se der a conhecer antes do termo, o prazo de setenta anos torna-se perpétuo."
    ],
    "certa": 2,
    "porque": "O art. 43 fixa 70 anos para obras anônimas ou pseudônimas, de 1º de janeiro do ano seguinte à primeira publicação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-direitos-autorais-48-l916",
    "leiId": "direitos-autorais",
    "numero": "48",
    "ref": "Lei 9.610/1998 · Art. 48",
    "area": "Empresarial",
    "q": "Escultura situada permanentemente em praça pública é fotografada e desenhada por terceiros. Segundo a Lei de Direitos Autorais:",
    "alts": [
      "Obra situada permanentemente em logradouro público não pode ser fotografada nem desenhada por terceiros.",
      "A representação livre só é permitida por pintura, vedadas fotografia e procedimentos audiovisuais.",
      "A liberdade de representação alcança obras em logradouros públicos apenas temporariamente expostas.",
      "As obras situadas permanentemente em logradouros públicos podem ser representadas livremente, por meio de pinturas, desenhos, fotografias e procedimentos audiovisuais."
    ],
    "certa": 3,
    "porque": "O art. 48 permite representar livremente obras situadas permanentemente em logradouros públicos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-improbidade-7-l91",
    "leiId": "improbidade",
    "numero": "7",
    "ref": "Lei 8.429/1992 · Art. 7º",
    "area": "Administrativo",
    "q": "Autoridade toma conhecimento de indícios de ato de improbidade em órgão público. Segundo a Lei de Improbidade Administrativa:",
    "alts": [
      "Se houver indícios de ato de improbidade, a autoridade que conhecer dos fatos representará ao Ministério Público competente, para as providências necessárias.",
      "Havendo indícios de improbidade, a autoridade deve arquivar os fatos sem comunicar o Ministério Público.",
      "A representação deve ser feita ao Tribunal de Contas, vedada comunicação ao Ministério Público.",
      "Só com prova definitiva de improbidade a autoridade pode representar ao Ministério Público."
    ],
    "certa": 0,
    "porque": "O art. 7º manda a autoridade que conhecer indícios de improbidade representar ao Ministério Público competente.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-improbidade-8-l92",
    "leiId": "improbidade",
    "numero": "8",
    "ref": "Lei 8.429/1992 · Art. 8º",
    "area": "Administrativo",
    "q": "Agente que causou dano ao erário morre deixando herança, e cobra-se reparação do herdeiro além do valor herdado. Segundo a Lei de Improbidade Administrativa:",
    "alts": [
      "O herdeiro responde pela reparação ilimitadamente, com todo o seu patrimônio pessoal.",
      "O sucessor ou herdeiro daquele que causar dano ao erário ou se enriquecer ilicitamente está sujeito apenas à obrigação de repará-lo até o limite do valor da herança ou do patrimônio transferido.",
      "Sucessor e herdeiro nunca podem ser obrigados a reparar dano ao erário causado pelo antecessor.",
      "O limite da reparação é o dobro do valor da herança ou do patrimônio transferido."
    ],
    "certa": 1,
    "porque": "O art. 8º limita a obrigação do sucessor ou herdeiro ao valor da herança ou do patrimônio transferido.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-improbidade-14-l93",
    "leiId": "improbidade",
    "numero": "14",
    "ref": "Lei 8.429/1992 · Art. 14",
    "area": "Administrativo",
    "q": "Cidadã quer provocar investigação de ato de improbidade perante autoridade administrativa competente. Segundo a Lei de Improbidade Administrativa:",
    "alts": [
      "Somente agente público pode representar para investigação de ato de improbidade.",
      "A representação pode ser anônima e oral, sem qualificação, fato, autoria ou indicação de provas.",
      "Qualquer pessoa pode representar à autoridade administrativa competente para instauração de investigação de ato de improbidade, em representação escrita ou reduzida a termo e assinada, com qualificação do representante, informações sobre fato e autoria e indicação das provas de que tenha conhecimento; rejeitada por falta de formalidades em despacho fundamentado, a rejeição não impede representação ao Ministério Público.",
      "Rejeitada a representação por falta de formalidades, fica proibida representação ao Ministério Público."
    ],
    "certa": 2,
    "porque": "O art. 14 permite representação por qualquer pessoa, com formalidades, e a rejeição não impede ida ao Ministério Público.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-improbidade-15-l94",
    "leiId": "improbidade",
    "numero": "15",
    "ref": "Lei 8.429/1992 · Art. 15",
    "area": "Administrativo",
    "q": "Comissão processante apura ato de improbidade em procedimento administrativo e discute comunicação a órgãos de controle. Segundo a Lei de Improbidade Administrativa:",
    "alts": [
      "O procedimento administrativo de improbidade é sigiloso para o Ministério Público e para o Tribunal de Contas.",
      "A comissão processante só comunica o Tribunal de Contas, nunca o Ministério Público.",
      "Representante do Ministério Público não pode acompanhar o procedimento, ainda que a requerimento.",
      "A comissão processante dará conhecimento ao Ministério Público e ao Tribunal ou Conselho de Contas da existência de procedimento administrativo para apurar ato de improbidade, podendo o Ministério Público ou o Tribunal ou Conselho de Contas, a requerimento, designar representante para acompanhar o procedimento."
    ],
    "certa": 3,
    "porque": "O art. 15 exige conhecimento ao MP e ao Tribunal ou Conselho de Contas, que podem designar representante para acompanhar.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-improbidade-18-l95",
    "leiId": "improbidade",
    "numero": "18",
    "ref": "Lei 8.429/1992 · Art. 18",
    "area": "Administrativo",
    "q": "Sentença julga procedente ação de improbidade por enriquecimento ilícito e dano ao erário, com réu sem capacidade de pagar de imediato. Segundo a Lei de Improbidade Administrativa:",
    "alts": [
      "A sentença condenará ao ressarcimento dos danos e à perda ou reversão dos bens e valores ilicitamente adquiridos em favor da pessoa jurídica prejudicada, descontados os serviços efetivamente prestados na apuração do ressarcimento, e o juiz pode autorizar parcelamento em até quarenta e oito parcelas mensais corrigidas se o réu demonstrar incapacidade financeira de saldar o débito de imediato.",
      "O ressarcimento e a perda de bens revertem em favor do próprio réu condenado.",
      "Serviços efetivamente prestados nunca são descontados na apuração do ressarcimento.",
      "O parcelamento pode chegar a cento e vinte parcelas, mesmo sem incapacidade financeira demonstrada."
    ],
    "certa": 0,
    "porque": "O art. 18 destina ressarcimento e perda ou reversão à pessoa jurídica prejudicada e admite até 48 parcelas por incapacidade financeira.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-improbidade-19-l96",
    "leiId": "improbidade",
    "numero": "19",
    "ref": "Lei 8.429/1992 · Art. 19",
    "area": "Administrativo",
    "q": "Pessoa representa por ato de improbidade contra agente público sabendo que ele é inocente. Segundo a Lei de Improbidade Administrativa:",
    "alts": [
      "Representar sabendo o denunciado inocente é conduta lícita e sem sanção penal.",
      "Constitui crime a representação por ato de improbidade contra agente público ou terceiro beneficiário quando o autor da denúncia o sabe inocente, punido com detenção de seis a dez meses e multa, além de indenizar o denunciado pelos danos materiais, morais ou à imagem provocados.",
      "A pena é de reclusão de dois a quatro anos, sem multa nem indenização ao denunciado.",
      "Só há crime se o denunciado for terceiro beneficiário, nunca agente público."
    ],
    "certa": 1,
    "porque": "O art. 19 criminaliza representação sabidamente falsa, com detenção de 6 a 10 meses, multa e indenização.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-improbidade-20-l97",
    "leiId": "improbidade",
    "numero": "20",
    "ref": "Lei 8.429/1992 · Art. 20",
    "area": "Administrativo",
    "q": "Agente condenado por improbidade ainda pode recorrer e discute-se perda da função, suspensão de direitos políticos e afastamento cautelar. Segundo a Lei de Improbidade Administrativa:",
    "alts": [
      "Perda da função e suspensão de direitos políticos efetivam-se com a simples prolação da sentença, antes do trânsito em julgado.",
      "O afastamento cautelar é sempre com perda da remuneração e por prazo indeterminado.",
      "A perda da função pública e a suspensão dos direitos políticos só se efetivam com o trânsito em julgado da sentença condenatória, podendo a autoridade judicial determinar afastamento do cargo, emprego ou função, sem prejuízo da remuneração, quando necessário à instrução ou para evitar iminente prática de novos ilícitos, por até noventa dias prorrogáveis uma única vez por igual prazo mediante decisão motivada.",
      "O afastamento pode ser prorrogado ilimitadamente, sem decisão motivada."
    ],
    "certa": 2,
    "porque": "O art. 20 exige trânsito em julgado para perda da função e suspensão política e limita afastamento a 90 dias prorrogáveis uma vez.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-improbidade-21-l98",
    "leiId": "improbidade",
    "numero": "21",
    "ref": "Lei 8.429/1992 · Art. 21",
    "area": "Administrativo",
    "q": "Contas do agente foram aprovadas pelo Tribunal de Contas e não houve dano ao patrimônio em conduta que não é do art. 10. Segundo a Lei de Improbidade Administrativa:",
    "alts": [
      "Aprovação das contas pelo Tribunal de Contas impede automaticamente qualquer sanção por improbidade.",
      "Sem dano efetivo ao patrimônio, nenhuma sanção pode ser aplicada, inclusive fora do art. 10 e do ressarcimento.",
      "Atos e provas dos órgãos de controle são proibidos de ser considerados pelo juiz.",
      "A aplicação das sanções independe da efetiva ocorrência de dano ao patrimônio público, salvo quanto à pena de ressarcimento e às condutas do art. 10, e independe da aprovação ou rejeição das contas pelo controle interno ou pelo Tribunal ou Conselho de Contas, cujos atos e provas serão considerados pelo juiz na formação de sua convicção."
    ],
    "certa": 3,
    "porque": "O art. 21 torna as sanções independentes de dano, com ressalvas, e da aprovação ou rejeição das contas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-processo-adm-4-l99",
    "leiId": "processo-adm",
    "numero": "4",
    "ref": "Lei 9.784/1999 · Art. 4º",
    "area": "Administrativo",
    "q": "Administrado apresenta fatos em processo administrativo federal e discute seus deveres perante a Administração. Segundo a Lei do Processo Administrativo:",
    "alts": [
      "São deveres do administrado, sem prejuízo de outros em ato normativo, expor os fatos conforme a verdade, proceder com lealdade, urbanidade e boa-fé, não agir de modo temerário e prestar informações solicitadas colaborando para o esclarecimento dos fatos.",
      "O administrado pode expor fatos contrários à verdade sem violar dever algum.",
      "Lealdade, urbanidade e boa-fé são deveres apenas da Administração, nunca do administrado.",
      "Prestar informações solicitadas e colaborar para esclarecer fatos é proibido ao administrado."
    ],
    "certa": 0,
    "porque": "O art. 4º lista deveres do administrado: verdade, lealdade, urbanidade, boa-fé, não temeridade e colaboração.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-processo-adm-5-l910",
    "leiId": "processo-adm",
    "numero": "5",
    "ref": "Lei 9.784/1999 · Art. 5º",
    "area": "Administrativo",
    "q": "Órgão federal avalia instaurar processo administrativo sem pedido de interessado. Segundo a Lei do Processo Administrativo:",
    "alts": [
      "O processo administrativo só pode iniciar-se a pedido de interessado, nunca de ofício.",
      "O processo administrativo pode iniciar-se de ofício ou a pedido de interessado.",
      "O processo administrativo só pode iniciar-se de ofício, vedado pedido de interessado.",
      "O início depende sempre de autorização judicial prévia."
    ],
    "certa": 1,
    "porque": "O art. 5º admite início do processo administrativo de ofício ou a pedido de interessado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-processo-adm-6-l911",
    "leiId": "processo-adm",
    "numero": "6",
    "ref": "Lei 9.784/1999 · Art. 6º",
    "area": "Administrativo",
    "q": "Interessado protocola requerimento inicial escrito com falha sanável e servidor quer recusar o recebimento sem motivo. Segundo a Lei do Processo Administrativo:",
    "alts": [
      "O requerimento inicial dispensa identificação, pedido, fatos, data e assinatura em qualquer caso.",
      "A Administração pode recusar imotivadamente documentos e não deve orientar sobre falhas.",
      "O requerimento inicial, salvo solicitação oral admitida, deve ser escrito e conter órgão ou autoridade a que se dirige, identificação do interessado ou representante, domicílio ou local para comunicações, pedido com fatos e fundamentos, data e assinatura, sendo vedada à Administração a recusa imotivada de recebimento de documentos, devendo o servidor orientar o interessado quanto ao suprimento de eventuais falhas.",
      "Solicitação oral é a única forma admitida para requerimento inicial."
    ],
    "certa": 2,
    "porque": "O art. 6º exige dados do requerimento escrito e veda recusa imotivada, com orientação para suprir falhas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-processo-adm-10-l912",
    "leiId": "processo-adm",
    "numero": "10",
    "ref": "Lei 9.784/1999 · Art. 10",
    "area": "Administrativo",
    "q": "Jovem de dezessete anos quer atuar sozinho em processo administrativo federal sem previsão especial em ato normativo. Segundo a Lei do Processo Administrativo:",
    "alts": [
      "São capazes para processo administrativo os maiores de dezesseis anos, sem ressalva.",
      "A capacidade processual administrativa independe de idade em qualquer hipótese.",
      "Previsão especial em ato normativo próprio não pode ressalvar a regra dos maiores de dezoito anos.",
      "São capazes, para fins de processo administrativo, os maiores de dezoito anos, ressalvada previsão especial em ato normativo próprio."
    ],
    "certa": 3,
    "porque": "O art. 10 fixa capacidade aos maiores de 18 anos, ressalvada previsão especial em ato normativo próprio.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-processo-adm-22-l913",
    "leiId": "processo-adm",
    "numero": "22",
    "ref": "Lei 9.784/1999 · Art. 22",
    "area": "Administrativo",
    "q": "Servidor produz ato em processo administrativo e discute forma, firma, autenticação de cópias e paginação. Segundo a Lei do Processo Administrativo:",
    "alts": [
      "Os atos do processo administrativo não dependem de forma determinada senão quando a lei expressamente a exigir, devem ser produzidos por escrito, em vernáculo, com data, local e assinatura da autoridade responsável, o reconhecimento de firma só é exigido, salvo imposição legal, quando houver dúvida de autenticidade, a autenticação de cópias pode ser feita pelo órgão administrativo e as páginas serão numeradas sequencialmente e rubricadas.",
      "Todo ato do processo administrativo depende de forma determinada, ainda que a lei não a exija.",
      "Reconhecimento de firma é sempre obrigatório, mesmo sem dúvida de autenticidade e sem imposição legal.",
      "As páginas do processo não devem ser numeradas nem rubricadas."
    ],
    "certa": 0,
    "porque": "O art. 22 dispensa forma determinada sem exigência legal e regula escrita, firma, autenticação e paginação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-processo-adm-29-l914",
    "leiId": "processo-adm",
    "numero": "29",
    "ref": "Lei 9.784/1999 · Art. 29",
    "area": "Administrativo",
    "q": "Na instrução de processo administrativo, interessado quer propor prova e órgão quer evitar ônus excessivo. Segundo a Lei do Processo Administrativo:",
    "alts": [
      "Interessados são proibidos de propor atuações probatórias na instrução.",
      "As atividades de instrução para averiguar e comprovar dados necessários à decisão realizam-se de ofício ou mediante impulsão do órgão responsável, sem prejuízo do direito dos interessados de propor atuações probatórias, e os atos que exijam atuação dos interessados devem realizar-se do modo menos oneroso para estes.",
      "A instrução só pode ocorrer a pedido do interessado, nunca de ofício ou por impulsão do órgão.",
      "Atos de instrução com atuação dos interessados devem ser feitos do modo mais oneroso possível para eles."
    ],
    "certa": 1,
    "porque": "O art. 29 prevê instrução de ofício ou por impulsão do órgão, com direito a propor provas e menor ônus aos interessados.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-processo-adm-44-l915",
    "leiId": "processo-adm",
    "numero": "44",
    "ref": "Lei 9.784/1999 · Art. 44",
    "area": "Administrativo",
    "q": "Encerrada a instrução de processo administrativo sem prazo legal diverso, interessado quer manifestar-se. Segundo a Lei do Processo Administrativo:",
    "alts": [
      "Encerrada a instrução, o interessado não pode mais manifestar-se em hipótese alguma.",
      "O prazo máximo de manifestação é de noventa dias, ainda que outro prazo seja legalmente fixado.",
      "Encerrada a instrução, o interessado terá direito de manifestar-se no prazo máximo de dez dias, salvo se outro prazo for legalmente fixado.",
      "A manifestação após a instrução depende de autorização judicial."
    ],
    "certa": 2,
    "porque": "O art. 44 garante manifestação do interessado em até 10 dias após a instrução, salvo prazo legal diverso.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-processo-adm-48-l916",
    "leiId": "processo-adm",
    "numero": "48",
    "ref": "Lei 9.784/1999 · Art. 48",
    "area": "Administrativo",
    "q": "Cidadão protocola solicitação em matéria de competência de órgão federal e aguarda resposta expressa. Segundo a Lei do Processo Administrativo:",
    "alts": [
      "A Administração pode permanecer silente indefinidamente sobre solicitações de sua competência.",
      "O dever de decidir alcança apenas processos administrativos, nunca solicitações ou reclamações.",
      "A decisão pode ser implícita e secreta, sem emissão explícita.",
      "A Administração tem o dever de explicitamente emitir decisão nos processos administrativos e sobre solicitações ou reclamações, em matéria de sua competência."
    ],
    "certa": 3,
    "porque": "O art. 48 impõe à Administração o dever de decidir explicitamente processos, solicitações e reclamações de sua competência.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ctb-26-l91",
    "leiId": "ctb",
    "numero": "26",
    "ref": "CTB · Art. 26",
    "area": "Administrativo",
    "q": "Usuário da via deposita objetos na pista e cria obstáculo ao trânsito de veículos e pedestres. Segundo o CTB:",
    "alts": [
      "Os usuários das vias terrestres devem abster-se de todo ato que possa constituir perigo ou obstáculo para o trânsito de veículos, pessoas ou animais, ou causar danos a propriedades públicas ou privadas, e de obstruir o trânsito ou torná-lo perigoso atirando, depositando ou abandonando objetos ou substâncias na via.",
      "Usuários das vias podem depositar objetos na pista desde que sinalizem com as mãos.",
      "A vedação alcança apenas perigo a veículos, nunca a pessoas, animais ou propriedades.",
      "Obstruir o trânsito abandonando substâncias na via é permitido fora do horário de pico."
    ],
    "certa": 0,
    "porque": "O art. 26 impõe aos usuários das vias abster-se de perigo, obstáculo, dano e obstrução do trânsito.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ctb-28-l92",
    "leiId": "ctb",
    "numero": "28",
    "ref": "CTB · Art. 28",
    "area": "Administrativo",
    "q": "Condutor dirige distraído, sem domínio do veículo, em via movimentada. Segundo o CTB:",
    "alts": [
      "O condutor só precisa ter domínio do veículo em rodovias, não em vias urbanas.",
      "O condutor deverá, a todo momento, ter domínio de seu veículo, dirigindo-o com atenção e cuidados indispensáveis à segurança do trânsito.",
      "Atenção e cuidados indispensáveis à segurança são exigidos apenas de condutores profissionais.",
      "Ter domínio do veículo é recomendação facultativa, sem dever imposto ao condutor."
    ],
    "certa": 1,
    "porque": "O art. 28 exige do condutor domínio do veículo a todo momento, com atenção e cuidados indispensáveis.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ctb-30-l93",
    "leiId": "ctb",
    "numero": "30",
    "ref": "CTB · Art. 30",
    "area": "Administrativo",
    "q": "Condutor percebe que o veículo atrás quer ultrapassá-lo, primeiro na faixa da esquerda e depois em outra faixa. Segundo o CTB:",
    "alts": [
      "Na faixa da esquerda, o condutor deve acelerar para impedir a ultrapassagem.",
      "Nas demais faixas, o condutor deve mudar imediatamente para a faixa da esquerda.",
      "Ao perceber que outro que o segue tem propósito de ultrapassá-lo, o condutor deve, se estiver na faixa da esquerda, deslocar-se para a faixa da direita sem acelerar a marcha e, se estiver nas demais faixas, manter-se naquela em que circula sem acelerar; veículos mais lentos em fila devem manter distância suficiente para permitir que os que ultrapassem se intercalem com segurança.",
      "Veículos lentos em fila devem andar colados, sem espaço para intercalação segura."
    ],
    "certa": 2,
    "porque": "O art. 30 manda facilitar a ultrapassagem sem acelerar e manter distância entre veículos lentos em fila.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ctb-38-l94",
    "leiId": "ctb",
    "numero": "38",
    "ref": "CTB · Art. 38",
    "area": "Administrativo",
    "q": "Condutor vai sair da via à direita e, em outra manobra, à esquerda em pista de dois sentidos. Segundo o CTB:",
    "alts": [
      "Ao sair à direita, o condutor deve aproximar-se do eixo da pista e fazer a manobra no maior espaço possível.",
      "Durante a mudança de direção, pedestres e ciclistas devem sempre ceder passagem ao veículo que manobra.",
      "Veículos em sentido contrário nunca têm preferência durante a manobra de mudança de direção.",
      "Antes de entrar à direita ou à esquerda, em outra via ou lotes lindeiros, o condutor deve, ao sair pelo lado direito, aproximar-se o máximo possível do bordo direito e executar a manobra no menor espaço possível e, ao sair pelo lado esquerdo, aproximar-se o máximo possível do eixo ou linha divisória em pista de dois sentidos, cedendo passagem durante a mudança de direção a pedestres, ciclistas e veículos em sentido contrário, respeitadas as normas de preferência."
    ],
    "certa": 3,
    "porque": "O art. 38 regula posicionamento para conversão e cessão de passagem a pedestres, ciclistas e sentido contrário.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ctb-44-l95",
    "leiId": "ctb",
    "numero": "44",
    "ref": "CTB · Art. 44",
    "area": "Administrativo",
    "q": "Condutor aproxima-se de cruzamento com pedestre atravessando e veículo com preferência. Segundo o CTB:",
    "alts": [
      "Ao aproximar-se de qualquer tipo de cruzamento, o condutor deve demonstrar prudência especial, transitando em velocidade moderada, de forma que possa deter seu veículo com segurança para dar passagem a pedestre e a veículos que tenham direito de preferência.",
      "Em cruzamentos, o condutor deve acelerar para atravessar antes de pedestres e veículos preferenciais.",
      "Prudência especial e velocidade moderada são exigidas apenas em cruzamentos com semáforo.",
      "Dar passagem a pedestre e a veículo com preferência é facultativo no cruzamento."
    ],
    "certa": 0,
    "porque": "O art. 44 exige prudência especial e velocidade moderada em cruzamentos para dar passagem a quem tem preferência.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ctb-48-l96",
    "leiId": "ctb",
    "numero": "48",
    "ref": "CTB · Art. 48",
    "area": "Administrativo",
    "q": "Motorista estaciona em via com acostamento e motociclista para junto à guia da calçada. Segundo o CTB:",
    "alts": [
      "Veículo estacionado deve ficar no sentido contrário ao fluxo e afastado da guia da calçada.",
      "Nas paradas, carga ou descarga e estacionamentos, o veículo deve ser posicionado no sentido do fluxo, paralelo ao bordo da pista e junto à guia da calçada, admitidas exceções sinalizadas; em vias com acostamento, veículos parados ou estacionados devem ficar fora da pista de rolamento, e o estacionamento de veículos motorizados de duas rodas será perpendicular à guia e junto a ela, salvo sinalização diversa.",
      "Em via com acostamento, veículos estacionados devem permanecer sobre a pista de rolamento.",
      "Veículos motorizados de duas rodas estacionam paralelamente à guia, nunca perpendicularmente."
    ],
    "certa": 1,
    "porque": "O art. 48 regula posição em parada e estacionamento, acostamento e veículos de duas rodas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ctb-61-l97",
    "leiId": "ctb",
    "numero": "61",
    "ref": "CTB · Art. 61",
    "area": "Administrativo",
    "q": "Via urbana coletora e rodovia de pista simples não têm sinalização regulamentadora de velocidade. Segundo o CTB:",
    "alts": [
      "Sem sinalização, a velocidade máxima em via coletora é de oitenta quilômetros por hora.",
      "Em rodovia de pista simples sem sinalização, automóveis podem trafegar a cento e dez quilômetros por hora como regra geral.",
      "Onde não existir sinalização regulamentadora, a velocidade máxima será, nas vias urbanas, de oitenta quilômetros por hora nas de trânsito rápido, sessenta nas arteriais, quarenta nas coletoras e trinta nas locais e, nas rodovias de pista simples, de cem quilômetros por hora para automóveis, camionetas, caminhonetes e motocicletas e noventa para os demais veículos.",
      "Nas vias locais sem sinalização, a velocidade máxima é de sessenta quilômetros por hora."
    ],
    "certa": 2,
    "porque": "O art. 61 fixa limites sem sinalização: urbanas 80/60/40/30 e pista simples 100 para automóveis e afins e 90 para demais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ctb-70-l98",
    "leiId": "ctb",
    "numero": "70",
    "ref": "CTB · Art. 70",
    "area": "Administrativo",
    "q": "Pedestre atravessa sobre faixa delimitada e outro não concluiu a travessia quando o semáforo libera veículos. Segundo o CTB:",
    "alts": [
      "Pedestre sobre faixa delimitada nunca tem prioridade de passagem.",
      "Se o semáforo liberar veículos, quem não concluiu a travessia perde imediatamente qualquer preferência.",
      "A prioridade do pedestre na faixa vale inclusive contra sinalização semafórica em qualquer hipótese, sem exceção.",
      "Pedestres atravessando a via sobre faixas delimitadas para esse fim terão prioridade de passagem, exceto nos locais com sinalização semafórica, onde se respeitam as disposições do Código, e nesses locais será dada preferência aos pedestres que não tenham concluído a travessia, mesmo com mudança do semáforo liberando os veículos."
    ],
    "certa": 3,
    "porque": "O art. 70 dá prioridade ao pedestre na faixa, com exceção semafórica e preferência a quem não concluiu a travessia.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-estatuto-idoso-11-l99",
    "leiId": "estatuto-idoso",
    "numero": "11",
    "ref": "Estatuto da Pessoa Idosa · Art. 11",
    "area": "Social",
    "q": "Pessoa idosa necessita de alimentos de familiares e discute a forma de prestação. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "Os alimentos serão prestados à pessoa idosa na forma da lei civil.",
      "Alimentos à pessoa idosa são prestados exclusivamente na forma da lei penal.",
      "É vedada a prestação de alimentos à pessoa idosa por familiares.",
      "Os alimentos seguem apenas regras internas de instituições de longa permanência."
    ],
    "certa": 0,
    "porque": "O art. 11 remete a prestação de alimentos à pessoa idosa à forma da lei civil.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-estatuto-idoso-18-l910",
    "leiId": "estatuto-idoso",
    "numero": "18",
    "ref": "Estatuto da Pessoa Idosa · Art. 18",
    "area": "Social",
    "q": "Instituição de saúde atende pessoas idosas sem capacitar profissionais nem orientar cuidadores familiares. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "Instituições de saúde estão dispensadas de critérios mínimos para atender pessoas idosas.",
      "As instituições de saúde devem atender aos critérios mínimos para atendimento às necessidades da pessoa idosa, promovendo treinamento e capacitação dos profissionais, assim como orientação a cuidadores familiares e grupos de autoajuda.",
      "Treinamento e capacitação de profissionais para atender pessoas idosas são proibidos.",
      "Orientação a cuidadores familiares e grupos de autoajuda não cabe às instituições de saúde."
    ],
    "certa": 1,
    "porque": "O art. 18 exige critérios mínimos, capacitação profissional e orientação a cuidadores e grupos de autoajuda.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-estatuto-idoso-21-l911",
    "leiId": "estatuto-idoso",
    "numero": "21",
    "ref": "Estatuto da Pessoa Idosa · Art. 21",
    "area": "Social",
    "q": "Poder público cria curso para pessoas idosas com computação e comunicação e discute currículos e material didático. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "O acesso da pessoa idosa à educação dispensa adequação de currículos, metodologias e material didático.",
      "Cursos especiais para pessoas idosas devem excluir comunicação, computação e avanços tecnológicos.",
      "O poder público criará oportunidades de acesso da pessoa idosa à educação, adequando currículos, metodologias e material didático aos programas educacionais a ela destinados, e os cursos especiais para pessoas idosas incluirão conteúdo de técnicas de comunicação, computação e demais avanços tecnológicos, para integração à vida moderna.",
      "Criar oportunidades de educação para pessoas idosas é vedado ao poder público."
    ],
    "certa": 2,
    "porque": "O art. 21 prevê acesso à educação adaptado e cursos especiais com comunicação, computação e tecnologia.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-estatuto-idoso-24-l912",
    "leiId": "estatuto-idoso",
    "numero": "24",
    "ref": "Estatuto da Pessoa Idosa · Art. 24",
    "area": "Social",
    "q": "Emissora discute manter espaço voltado a pessoas idosas e ao envelhecimento em sua programação. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "Meios de comunicação são proibidos de manter espaços ou horários especiais para pessoas idosas.",
      "Os espaços especiais só podem ter finalidade comercial, nunca informativa, educativa, artística ou cultural.",
      "O público em geral não pode ser destinatário de conteúdo sobre o processo de envelhecimento.",
      "Os meios de comunicação manterão espaços ou horários especiais voltados às pessoas idosas, com finalidade informativa, educativa, artística e cultural, e ao público sobre o processo de envelhecimento."
    ],
    "certa": 3,
    "porque": "O art. 24 manda meios de comunicação manter espaços ou horários especiais para pessoas idosas e sobre envelhecimento.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-estatuto-idoso-28-l913",
    "leiId": "estatuto-idoso",
    "numero": "28",
    "ref": "Estatuto da Pessoa Idosa · Art. 28",
    "area": "Social",
    "q": "Poder público desenha programas de trabalho e aposentadoria para pessoas idosas e trabalhadores mais velhos. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "O Poder Público criará e estimulará programas de profissionalização especializada para pessoas idosas, aproveitando potenciais e habilidades em atividades regulares e remuneradas, de preparação dos trabalhadores para a aposentadoria com antecedência mínima de um ano e de estímulo às empresas privadas para admissão de pessoas idosas ao trabalho.",
      "Programas de profissionalização de pessoas idosas só podem envolver atividades irregulares e não remuneradas.",
      "A preparação para aposentadoria deve começar no máximo um mês antes, sem estímulo a novos projetos sociais.",
      "Estimular empresas privadas a admitir pessoas idosas ao trabalho é vedado ao Poder Público."
    ],
    "certa": 0,
    "porque": "O art. 28 prevê profissionalização especializada, preparação para aposentadoria com 1 ano de antecedência e estímulo à admissão.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-estatuto-idoso-37-l914",
    "leiId": "estatuto-idoso",
    "numero": "37",
    "ref": "Estatuto da Pessoa Idosa · Art. 37",
    "area": "Social",
    "q": "Pessoa idosa sem grupo familiar e sem recursos precisa de moradia e instituição de longa permanência sem identificação externa. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "Moradia digna da pessoa idosa só é admitida em instituição pública, nunca com família ou desacompanhada.",
      "A pessoa idosa tem direito a moradia digna no seio da família natural ou substituta, desacompanhada de familiares quando assim desejar ou em instituição pública ou privada; a assistência integral em entidade de longa permanência será prestada quando verificada inexistência de grupo familiar, casa-lar, abandono ou carência de recursos próprios ou da família, e toda instituição de atendimento deve manter identificação externa visível, sob pena de interdição.",
      "Entidade de longa permanência deve acolher mesmo havendo grupo familiar e recursos, sem verificar abandono ou carência.",
      "Instituição de atendimento à pessoa idosa pode funcionar sem identificação externa visível, sem risco de interdição."
    ],
    "certa": 1,
    "porque": "O art. 37 garante moradia digna, regula longa permanência e exige identificação externa visível sob pena de interdição.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-estatuto-idoso-42-l915",
    "leiId": "estatuto-idoso",
    "numero": "42",
    "ref": "Estatuto da Pessoa Idosa · Art. 42",
    "area": "Social",
    "q": "Pessoa idosa embarca e desembarca de ônibus do transporte coletivo em terminal movimentado. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "No embarque e desembarque do transporte coletivo, a pessoa idosa deve ser a última, sem prioridade.",
      "Prioridade é assegurada apenas no embarque, nunca no desembarque.",
      "São asseguradas a prioridade e a segurança da pessoa idosa nos procedimentos de embarque e desembarque nos veículos do sistema de transporte coletivo.",
      "Segurança no embarque e desembarque de pessoa idosa não é assegurada pelo Estatuto."
    ],
    "certa": 2,
    "porque": "O art. 42 assegura prioridade e segurança da pessoa idosa no embarque e desembarque do transporte coletivo.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-estatuto-idoso-48-l916",
    "leiId": "estatuto-idoso",
    "numero": "48",
    "ref": "Estatuto da Pessoa Idosa · Art. 48",
    "area": "Social",
    "q": "Entidade não governamental de assistência à pessoa idosa quer inscrever seu programa e manter sua unidade. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "A manutenção das unidades é responsabilidade exclusiva das pessoas idosas atendidas.",
      "Entidades não governamentais de assistência são dispensadas de inscrever programas na Vigilância Sanitária e no Conselho da Pessoa Idosa.",
      "Instalações inadequadas e dirigentes sem idoneidade não impedem a inscrição do programa.",
      "As entidades de atendimento são responsáveis pela manutenção das próprias unidades, observadas normas do órgão competente da Política Nacional da Pessoa Idosa, e entidades governamentais e não governamentais de assistência ficam sujeitas à inscrição de seus programas perante a Vigilância Sanitária e o Conselho Municipal da Pessoa Idosa ou, em sua falta, o Conselho Estadual ou Nacional, com instalações adequadas, objetivos e plano de trabalho compatíveis, constituição regular e idoneidade dos dirigentes."
    ],
    "certa": 3,
    "porque": "O art. 48 atribui manutenção às entidades e exige inscrição de programas com requisitos de instalações, plano, constituição e idoneidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
];
