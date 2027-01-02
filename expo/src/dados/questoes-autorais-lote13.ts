// Questões AUTORAIS lote 13 (2027-01-02): 80 criadas para as
// leis mais fracas do banco na contagem real (grep leiId nos
// questoes*.ts): maria-da-penha (40), ctb e inquilinato (41
// cada), lgpd (42), estatuto-idoso, juizados e processo-adm
// (43 cada). Lindb (44) e improbidade (45) ficaram fora por
// não terem 8 artigos vigentes inéditos (lindb: só o art. 25,
// vetado; improbidade: só 3 inéditos, nenhum substantivo
// aproveitável), o que inviabiliza a
// regra de artigo inédito; completaram a lista, no empate de
// 46, inclusao, ldb e drogas, escolhidas por terem mais
// artigos ainda não usados que sus (93, 73 e 59
// contra 45). 8 questões por lei, no estilo FGV/Cebraspe
// (caso curto + 4 alternativas). Critério: artigo vigente do
// pacote (data/leis/*.json) lido antes da redação, ainda não
// usado pelas questões existentes (grep leiId+numero nos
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

export const QUESTOES_AUTORAIS_LOTE13: Questao[] = [
  {
    "id": "autoral-lote13-maria-da-penha-10-A",
    "leiId": "maria-da-penha",
    "numero": "10-A",
    "ref": "Lei Maria da Penha · Art. 10-A",
    "area": "Social",
    "q": "Mulher em situação de violência doméstica procura atendimento policial e pericial. Segundo a Lei Maria da Penha:",
    "alts": [
      "É direito dela o atendimento especializado e ininterrupto, prestado por servidores previamente capacitados, preferencialmente do sexo feminino, sem contato direto com investigados ou suspeitos e sem revitimização por sucessivas inquirições sobre o mesmo fato.",
      "O atendimento especializado é prestado apenas em horário comercial, por qualquer servidor, ainda que sem capacitação prévia.",
      "Na inquirição, é garantido o contato direto da mulher, de familiares e de testemunhas com investigados ou suspeitos.",
      "A não revitimização impõe sucessivas inquirições sobre o mesmo fato nos âmbitos criminal, cível e administrativo, inclusive sobre a vida privada."
    ],
    "certa": 0,
    "porque": "O art. 10-A assegura atendimento policial e pericial especializado e ininterrupto, preferencialmente por servidoras capacitadas, e veda contato direto com investigados e revitimização.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-maria-da-penha-12-A",
    "leiId": "maria-da-penha",
    "numero": "12-A",
    "ref": "Lei Maria da Penha · Art. 12-A",
    "area": "Social",
    "q": "Estado formula sua política de atendimento à mulher em situação de violência doméstica e familiar. Segundo a Lei Maria da Penha, ele dará prioridade, no âmbito da Polícia Civil:",
    "alts": [
      "Apenas à criação de Deams, vedada a criação de núcleos investigativos de feminicídio.",
      "À criação de Delegacias Especializadas de Atendimento à Mulher (Deams), de Núcleos Investigativos de Feminicídio e de equipes especializadas para atendimento e investigação das violências graves contra a mulher.",
      "À criação de equipes especializadas no âmbito da Polícia Militar, excluída a Polícia Civil.",
      "Somente a campanhas de divulgação, sem prioridade para estruturas especializadas de atendimento e investigação."
    ],
    "certa": 1,
    "porque": "O art. 12-A manda Estados e Distrito Federal priorizarem, na Polícia Civil, Deams, Núcleos Investigativos de Feminicídio e equipes especializadas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-maria-da-penha-12-D",
    "leiId": "maria-da-penha",
    "numero": "12-D",
    "ref": "Lei Maria da Penha · Art. 12-D",
    "area": "Social",
    "q": "Verificado risco atual ou iminente à vida ou à integridade física ou psicológica da mulher ou de seus dependentes, em município que não é sede de comarca, o delegado submete o agressor à monitoração eletrônica. Segundo a Lei Maria da Penha:",
    "alts": [
      "A monitoração eletrônica só cabe após condenação definitiva do agressor.",
      "O delegado pode aplicá-la em qualquer município, ainda que sede de comarca, sem comunicar o juiz.",
      "A medida é imediata; o juiz será comunicado no prazo máximo de 24 horas e decidirá, em igual prazo, sobre manutenção ou revogação, dando ciência ao Ministério Público concomitantemente.",
      "O juiz será comunicado em até 72 horas e decidirá em igual prazo, dispensada a ciência ao Ministério Público."
    ],
    "certa": 2,
    "porque": "O art. 12-D prevê monitoração eletrônica imediata por autoridade judicial ou, onde o município não é sede de comarca, pelo delegado, com comunicação e decisão judicial em 24 horas e ciência ao Ministério Público.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-maria-da-penha-14-A",
    "leiId": "maria-da-penha",
    "numero": "14-A",
    "ref": "Lei Maria da Penha · Art. 14-A",
    "area": "Social",
    "q": "Ofendida quer propor divórcio contra o agressor e também discutir a partilha de bens. Segundo a Lei Maria da Penha:",
    "alts": [
      "Ela é obrigada a propor o divórcio no Juizado de Violência Doméstica, incluída a partilha de bens.",
      "O Juizado de Violência Doméstica é competente para o divórcio e, necessariamente, para a partilha de bens.",
      "Se a violência começar após o ajuizamento do divórcio, a ação perde qualquer preferência no juízo onde estiver.",
      "Ela tem a opção de propor o divórcio ou a dissolução de união estável no Juizado de Violência Doméstica e Familiar contra a Mulher, mas exclui-se da competência desse Juizado a pretensão de partilha de bens."
    ],
    "certa": 3,
    "porque": "O art. 14-A dá à ofendida a opção pelo Juizado para divórcio ou dissolução de união estável, excluída a partilha; se a violência surge depois do ajuizamento, a ação tem preferência onde estiver.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-maria-da-penha-16-A",
    "leiId": "maria-da-penha",
    "numero": "16-A",
    "ref": "Lei Maria da Penha · Art. 16-A",
    "area": "Social",
    "q": "Ofendida soube quem é o autor do crime praticado no âmbito de violência doméstica e familiar contra a mulher, mas só exerceu o direito de queixa ou de representação dez meses depois. Segundo a Lei Maria da Penha:",
    "alts": [
      "Ela ainda não decaiu do direito, pois o prazo é de 12 meses, contado do dia em que veio a saber quem é o autor do crime.",
      "Ela decaiu do direito, pois o prazo é de 6 meses, contado do dia em que veio a saber quem é o autor do crime.",
      "Ela ainda não decaiu, pois o prazo de 12 meses conta-se sempre da data do fato, ainda que ignorada a autoria.",
      "O direito de queixa ou de representação, nesse âmbito, não está sujeito a prazo de decadência."
    ],
    "certa": 0,
    "porque": "O art. 16-A fixa decadência de 12 meses do conhecimento da autoria para queixa ou representação nos crimes de violência doméstica e familiar contra a mulher.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-maria-da-penha-17-A",
    "leiId": "maria-da-penha",
    "numero": "17-A",
    "ref": "Lei Maria da Penha · Art. 17-A",
    "area": "Social",
    "q": "Processo apura crime praticado no contexto de violência doméstica e familiar contra a mulher. Segundo a Lei Maria da Penha:",
    "alts": [
      "O sigilo abrange o nome da ofendida, o nome do autor do fato e todos os demais dados do processo.",
      "O nome da ofendida ficará sob sigilo, mas o sigilo não abrange o nome do autor do fato nem os demais dados do processo.",
      "Ficará sob sigilo apenas o nome do autor do fato, permanecendo público o nome da ofendida.",
      "O nome da ofendida só ficará sob sigilo se ela o requerer expressamente ao juiz."
    ],
    "certa": 1,
    "porque": "O art. 17-A impõe sigilo ao nome da ofendida, sem abranger o nome do autor do fato nem os demais dados do processo.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-maria-da-penha-35",
    "leiId": "maria-da-penha",
    "numero": "35",
    "ref": "Lei Maria da Penha · Art. 35",
    "area": "Social",
    "q": "Município avalia criar estruturas de enfrentamento à violência doméstica e familiar contra a mulher. Segundo a Lei Maria da Penha, União, Distrito Federal, Estados e Municípios poderão criar e promover, no limite de suas competências:",
    "alts": [
      "Apenas casas-abrigos, vedados centros de educação e de reabilitação para os agressores.",
      "Somente delegacias especializadas, excluídos centros de atendimento integral e multidisciplinar.",
      "Centros de atendimento integral e multidisciplinar, casas-abrigos, delegacias e serviços especializados, programas e campanhas de enfrentamento e centros de educação e de reabilitação para os agressores.",
      "Estruturas de atendimento apenas para a mulher, sem alcançar seus dependentes em nenhuma hipótese."
    ],
    "certa": 2,
    "porque": "O art. 35 autoriza os entes federativos, em suas competências, a criar centros multidisciplinares, casas-abrigos, serviços especializados, campanhas e centros de educação e reabilitação de agressores.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-maria-da-penha-38-A",
    "leiId": "maria-da-penha",
    "numero": "38-A",
    "ref": "Lei Maria da Penha · Art. 38-A",
    "area": "Social",
    "q": "Juiz concede medida protetiva de urgência a mulher em situação de violência doméstica. Segundo a Lei Maria da Penha:",
    "alts": [
      "O registro da medida é facultativo e pode ser feito em até 30 dias da concessão.",
      "O banco de dados é mantido pelo Ministério Público, com acesso restrito ao juiz que concedeu a medida.",
      "O acesso ao registro é vedado aos órgãos de assistência social, para preservar o sigilo da medida.",
      "A medida será imediatamente registrada em banco de dados mantido e regulamentado pelo Conselho Nacional de Justiça, com acesso instantâneo do Ministério Público, da Defensoria Pública e dos órgãos de segurança pública e de assistência social."
    ],
    "certa": 3,
    "porque": "O art. 38-A determina registro imediato da medida protetiva em banco do Conselho Nacional de Justiça, com acesso instantâneo de Ministério Público, Defensoria, segurança pública e assistência social.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-inquilinato-10",
    "leiId": "inquilinato",
    "numero": "10",
    "ref": "Lei do Inquilinato · Art. 10",
    "area": "Civil",
    "q": "Locador de imóvel urbano morre durante a vigência do contrato. Segundo a Lei do Inquilinato:",
    "alts": [
      "A locação extingue-se automaticamente com a morte do locador.",
      "A locação transmite-se aos herdeiros do locador.",
      "A locação transmite-se ao locatário, que se torna proprietário do imóvel.",
      "A locação só continua se os herdeiros e o locatário celebrarem novo contrato em 30 dias."
    ],
    "certa": 1,
    "porque": "O art. 10 dispõe que, morrendo o locador, a locação se transmite aos herdeiros.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-inquilinato-25",
    "leiId": "inquilinato",
    "numero": "25",
    "ref": "Lei do Inquilinato · Art. 25",
    "area": "Civil",
    "q": "Contrato atribui ao locatário tributos, encargos e despesas ordinárias de condomínio, e o locador antecipa esses pagamentos sem reembolso integral. Segundo a Lei do Inquilinato:",
    "alts": [
      "O locador só poderá cobrar tais verbas ao fim da locação, vedada a cobrança junto com o aluguel do mês.",
      "As vantagens da antecipação pertencerão sempre ao locatário, ainda que não reembolse integralmente o locador.",
      "O locador poderá cobrar tais verbas juntamente com o aluguel do mês a que se refiram, e a ele pertencerão as vantagens advindas da antecipação.",
      "A regra alcança apenas despesas extraordinárias de condomínio, excluídos tributos e encargos."
    ],
    "certa": 2,
    "porque": "O art. 25 permite cobrar tributos, encargos e condomínio ordinário junto com o aluguel do mês e atribui ao locador as vantagens da antecipação, salvo reembolso integral pelo locatário.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-inquilinato-29",
    "leiId": "inquilinato",
    "numero": "29",
    "ref": "Lei do Inquilinato · Art. 29",
    "area": "Civil",
    "q": "Locatário aceita a proposta de venda do imóvel no exercício da preferência, mas o locador desiste do negócio. Segundo a Lei do Inquilinato:",
    "alts": [
      "A desistência é livre e não gera responsabilidade, pois ainda não houve escritura.",
      "O locador responde apenas por danos emergentes, expressamente excluídos os lucros cessantes.",
      "Quem responde pelos prejuízos da desistência é o locatário que aceitou a proposta.",
      "A desistência acarreta ao locador responsabilidade pelos prejuízos ocasionados, inclusive lucros cessantes."
    ],
    "certa": 3,
    "porque": "O art. 29 responsabiliza o locador que desiste após a aceitação da proposta pelos prejuízos, inclusive lucros cessantes.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-inquilinato-30",
    "leiId": "inquilinato",
    "numero": "30",
    "ref": "Lei do Inquilinato · Art. 30",
    "area": "Civil",
    "q": "Imóvel locado está sublocado em sua totalidade e o proprietário decide vendê-lo. Segundo a Lei do Inquilinato:",
    "alts": [
      "A preferência caberá ao sublocatário e, em seguida, ao locatário; havendo pluralidade de pretendentes locatários, caberá ao mais antigo e, se da mesma data, ao mais idoso.",
      "A preferência caberá primeiro ao locatário e só depois ao sublocatário.",
      "Havendo pluralidade de pretendentes, a preferência caberá ao locatário mais recente e, se da mesma data, ao mais jovem.",
      "Sendo vários os sublocatários, a preferência caberá apenas ao que primeiro manifestar interesse, vedado o exercício em comum."
    ],
    "certa": 0,
    "porque": "O art. 30 dá preferência ao sublocatário, depois ao locatário; entre locatários, ao mais antigo e, na mesma data, ao mais idoso.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-inquilinato-35",
    "leiId": "inquilinato",
    "numero": "35",
    "ref": "Lei do Inquilinato · Art. 35",
    "area": "Civil",
    "q": "Sem cláusula contratual em contrário, locatário faz benfeitoria necessária sem autorização e benfeitoria útil com autorização do locador. Segundo a Lei do Inquilinato:",
    "alts": [
      "A necessária só é indenizável se autorizada, e a útil nunca é indenizável.",
      "Ambas serão indenizáveis e permitem o exercício do direito de retenção.",
      "Nenhuma das duas é indenizável, embora ambas permitam retenção.",
      "As duas são indenizáveis, mas nenhuma permite o exercício do direito de retenção."
    ],
    "certa": 1,
    "porque": "O art. 35, salvo contrato em contrário, torna indenizáveis as benfeitorias necessárias, ainda que não autorizadas, e as úteis autorizadas, com direito de retenção.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-inquilinato-36",
    "leiId": "inquilinato",
    "numero": "36",
    "ref": "Lei do Inquilinato · Art. 36",
    "area": "Civil",
    "q": "Locatário instalou benfeitoria voluptuária removível sem afetar o imóvel e, finda a locação, quer indenização ou retirá-la. Segundo a Lei do Inquilinato:",
    "alts": [
      "A benfeitoria voluptuária é sempre indenizável, ainda que possa ser levantada.",
      "A benfeitoria voluptuária não pode ser levantada em nenhuma hipótese, ainda que removível sem dano.",
      "A benfeitoria voluptuária não será indenizável, mas poderá ser levantada finda a locação, desde que a retirada não afete a estrutura e a substância do imóvel.",
      "A benfeitoria voluptuária pode ser levantada mesmo que sua retirada afete a estrutura e a substância do imóvel."
    ],
    "certa": 2,
    "porque": "O art. 36 nega indenização às benfeitorias voluptuárias, permitindo seu levantamento ao fim da locação se não afetar estrutura e substância do imóvel.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-inquilinato-39",
    "leiId": "inquilinato",
    "numero": "39",
    "ref": "Lei do Inquilinato · Art. 39",
    "area": "Civil",
    "q": "Locação por prazo certo é prorrogada por prazo indeterminado e o contrato nada dispõe sobre a garantia. Segundo a Lei do Inquilinato:",
    "alts": [
      "A garantia cessa automaticamente no fim do prazo certo inicialmente ajustado.",
      "A prorrogação por prazo indeterminado extingue qualquer garantia, salvo nova contratação expressa.",
      "A garantia se estende apenas até a sentença de despejo, ainda que o imóvel não tenha sido devolvido.",
      "A garantia da locação se estende até a efetiva devolução do imóvel, ainda que prorrogada a locação por prazo indeterminado."
    ],
    "certa": 3,
    "porque": "O art. 39, salvo disposição contrária, estende a garantia até a efetiva devolução do imóvel, mesmo na prorrogação por prazo indeterminado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-inquilinato-40",
    "leiId": "inquilinato",
    "numero": "40",
    "ref": "Lei do Inquilinato · Art. 40",
    "area": "Civil",
    "q": "Fiador morre durante a locação e o locador quer nova garantia. Segundo a Lei do Inquilinato:",
    "alts": [
      "O locador poderá exigir novo fiador ou a substituição da modalidade de garantia, notificando o locatário para apresentar nova garantia em 30 dias, sob pena de desfazimento da locação.",
      "A morte do fiador não autoriza exigir novo fiador nem substituir a garantia.",
      "O locatário terá 10 dias para apresentar nova garantia, sem pena de desfazimento da locação.",
      "O locador só pode exigir substituição da garantia em caso de falência do fiador, nunca por sua morte."
    ],
    "certa": 0,
    "porque": "O art. 40 autoriza exigir novo fiador ou substituição da garantia, inclusive por morte do fiador, com notificação para nova garantia em 30 dias sob pena de desfazimento.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-ctb-5",
    "leiId": "ctb",
    "numero": "5",
    "ref": "CTB · Art. 5º",
    "area": "Administrativo",
    "q": "Prefeitura sustenta que o Sistema Nacional de Trânsito é formado só por órgãos federais de fiscalização. Segundo o CTB:",
    "alts": [
      "O Sistema é formado apenas por órgãos e entidades da União.",
      "A finalidade do Sistema limita-se à fiscalização e à aplicação de penalidades.",
      "O Sistema é o conjunto de órgãos e entidades da União, dos Estados, do Distrito Federal e dos Municípios, com finalidade que abrange planejamento, administração, normatização, registro e licenciamento, formação de condutores, educação, engenharia, policiamento, fiscalização, julgamento de infrações e aplicação de penalidades.",
      "Os Municípios não integram o Sistema Nacional de Trânsito."
    ],
    "certa": 2,
    "porque": "O art. 5º define o Sistema Nacional de Trânsito como conjunto de órgãos e entidades de todos os entes federativos, com finalidades amplas de planejamento a penalidades.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-ctb-7",
    "leiId": "ctb",
    "numero": "7",
    "ref": "CTB · Art. 7º",
    "area": "Administrativo",
    "q": "Em reunião sobre a composição do Sistema Nacional de Trânsito, discute-se o papel do CONTRAN e das JARI. Segundo o CTB:",
    "alts": [
      "O CONTRAN é o órgão máximo executivo de trânsito da União, e as JARI não compõem o Sistema.",
      "As Polícias Militares não compõem o Sistema Nacional de Trânsito.",
      "Os CETRAN são órgãos executivos municipais de trânsito, sem função normativa ou consultiva.",
      "Compõem o Sistema, entre outros, o CONTRAN, coordenador do Sistema e órgão máximo normativo e consultivo, os CETRAN e o CONTRANDIFE, a Polícia Rodoviária Federal, as Polícias Militares dos Estados e do Distrito Federal e as JARI."
    ],
    "certa": 3,
    "porque": "O art. 7º lista a composição do Sistema, com o CONTRAN como coordenador e órgão máximo normativo e consultivo, incluídas PRF, Polícias Militares e JARI.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-ctb-12",
    "leiId": "ctb",
    "numero": "12",
    "ref": "CTB · Art. 12",
    "area": "Administrativo",
    "q": "CONTRAN pretende editar norma regulamentar prevista no Código e responder a consulta sobre aplicação da legislação de trânsito. Segundo o CTB, compete ao CONTRAN:",
    "alts": [
      "Estabelecer as normas regulamentares referidas no Código e as diretrizes da Política Nacional de Trânsito, criar Câmaras Temáticas e responder às consultas relativas à aplicação da legislação de trânsito.",
      "Julgar os recursos interpostos contra decisões das JARI em todo o país.",
      "Expedir diretamente a Carteira Nacional de Habilitação de todos os condutores.",
      "Realizar o patrulhamento ostensivo nas rodovias e estradas federais."
    ],
    "certa": 0,
    "porque": "O art. 12 atribui ao CONTRAN normas regulamentares, diretrizes da Política Nacional de Trânsito, Câmaras Temáticas e resposta a consultas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-ctb-16",
    "leiId": "ctb",
    "numero": "16",
    "ref": "CTB · Art. 16",
    "area": "Administrativo",
    "q": "Condutor multado por órgão executivo estadual quer recorrer da penalidade. Segundo o CTB:",
    "alts": [
      "As JARI funcionam apenas junto ao CONTRAN e julgam recursos de penalidades de todo o país.",
      "Junto a cada órgão ou entidade executivos de trânsito ou rodoviário funcionarão JARI, órgãos colegiados responsáveis pelo julgamento dos recursos contra penalidades por eles impostas, com regimento próprio e apoio administrativo e financeiro do órgão junto ao qual funcionem.",
      "As JARI são órgãos singulares, sem regimento próprio nem apoio do órgão junto ao qual funcionam.",
      "Compete às JARI julgar crimes de trânsito, e não recursos contra penalidades administrativas."
    ],
    "certa": 1,
    "porque": "O art. 16 prevê JARI junto a cada órgão executivo de trânsito ou rodoviário, colegiadas, para julgar recursos contra penalidades por eles impostas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-ctb-20",
    "leiId": "ctb",
    "numero": "20",
    "ref": "CTB · Art. 20",
    "area": "Administrativo",
    "q": "Polícia Rodoviária Federal atua em rodovia federal onde ocorreu sinistro de trânsito. Segundo o CTB, compete a ela, no âmbito das rodovias e estradas federais:",
    "alts": [
      "Licenciar veículos e expedir Certificados de Registro e de Licenciamento Anual.",
      "Fiscalizar apenas vias municipais, vedada a aplicação de multa em rodovias federais.",
      "Realizar patrulhamento ostensivo, executar a fiscalização de trânsito aplicando advertência por escrito, multa e medidas administrativas cabíveis, e efetuar levantamento dos locais de sinistros e dos serviços de atendimento, socorro e salvamento de vítimas.",
      "Aplicar somente advertência por escrito, sem multa nem medidas administrativas."
    ],
    "certa": 2,
    "porque": "O art. 20 atribui à Polícia Rodoviária Federal, nas rodovias e estradas federais, patrulhamento, fiscalização com advertência, multa e medidas administrativas, e levantamento de sinistros.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-ctb-25",
    "leiId": "ctb",
    "numero": "25",
    "ref": "CTB · Art. 25",
    "area": "Administrativo",
    "q": "Município sem órgão executivo de trânsito quer delegar atividades previstas no Código. Segundo o CTB:",
    "alts": [
      "É vedada a delegação, por convênio, de qualquer atividade prevista no Código.",
      "Sem órgão executivo municipal, a prefeitura não pode celebrar convênio, ainda que com órgão do Sistema.",
      "O consórcio com outro ente federativo é expressamente vedado para essas atividades.",
      "Os órgãos e entidades executivos do Sistema poderão celebrar convênio delegando atividades, com vistas à maior eficiência e à segurança; sem órgão executivo municipal, a prefeitura pode celebrar o convênio diretamente com órgão ou entidade do Sistema, permitido inclusive o consórcio com outro ente federativo."
    ],
    "certa": 3,
    "porque": "O art. 25 permite convênio de delegação entre órgãos executivos e, sem órgão municipal, convênio direto da prefeitura, inclusive em consórcio.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-ctb-27",
    "leiId": "ctb",
    "numero": "27",
    "ref": "CTB · Art. 27",
    "area": "Administrativo",
    "q": "Condutor vai colocar o veículo em circulação em via pública para viagem longa. Segundo o CTB, antes disso ele deverá:",
    "alts": [
      "Verificar a existência e as boas condições de funcionamento dos equipamentos de uso obrigatório e assegurar-se de combustível suficiente para chegar ao local de destino.",
      "Verificar apenas o combustível, pois equipamentos obrigatórios só são conferidos na fiscalização.",
      "Verificar os equipamentos obrigatórios somente depois de iniciar a circulação.",
      "Assegurar-se de combustível apenas até o posto mais próximo, ainda que insuficiente para o destino."
    ],
    "certa": 0,
    "porque": "O art. 27 impõe, antes da circulação, verificar equipamentos obrigatórios em boas condições e combustível suficiente para o destino.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-ctb-33",
    "leiId": "ctb",
    "numero": "33",
    "ref": "CTB · Art. 33",
    "area": "Administrativo",
    "q": "Condutor, próximo a uma interseção, cogita ultrapassar o veículo à frente aproveitando espaço lateral. Segundo o CTB:",
    "alts": [
      "A ultrapassagem é permitida nas interseções se o sinal estiver verde para o condutor.",
      "Nas interseções e suas proximidades, o condutor não poderá efetuar ultrapassagem.",
      "A proibição de ultrapassar nas interseções vale apenas no período noturno.",
      "Nas proximidades de interseção, a ultrapassagem é permitida pelo acostamento."
    ],
    "certa": 1,
    "porque": "O art. 33 proíbe ultrapassagem nas interseções e suas proximidades.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-lgpd-32",
    "leiId": "lgpd",
    "numero": "32",
    "ref": "LGPD · Art. 32",
    "area": "Civil",
    "q": "Autoridade nacional quer estimular transparência no tratamento de dados pelo Poder Público. Segundo a LGPD, ela poderá:",
    "alts": [
      "Obrigar qualquer empresa privada a publicar relatório de impacto, com base neste artigo.",
      "Determinar a publicação de relatórios de impacto, vedada a sugestão de padrões e boas práticas.",
      "Solicitar relatórios apenas de agentes do Poder Público municipal, excluídos os demais entes.",
      "Solicitar a agentes do Poder Público a publicação de relatórios de impacto à proteção de dados pessoais e sugerir a adoção de padrões e de boas práticas para esses tratamentos."
    ],
    "certa": 3,
    "porque": "O art. 32 permite à autoridade nacional solicitar a agentes do Poder Público relatórios de impacto e sugerir padrões e boas práticas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-lgpd-34",
    "leiId": "lgpd",
    "numero": "34",
    "ref": "LGPD · Art. 34",
    "area": "Civil",
    "q": "Autoridade nacional avalia se país estrangeiro oferece nível de proteção de dados adequado para transferência internacional. Segundo a LGPD, ela levará em consideração, entre outros:",
    "alts": [
      "As normas do país de destino, a natureza dos dados, a observância dos princípios e direitos dos titulares, as medidas de segurança previstas em regulamento e as garantias judiciais e institucionais de respeito aos direitos de proteção de dados.",
      "Apenas a natureza dos dados, ignoradas as normas do país de destino.",
      "Somente a existência de acordo comercial entre o Brasil e o país de destino.",
      "Exclusivamente as medidas de segurança do controlador brasileiro, sem avaliar garantias judiciais do destino."
    ],
    "certa": 0,
    "porque": "O art. 34 lista critérios da avaliação do nível de proteção do destino, das normas e natureza dos dados às garantias judiciais e institucionais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-lgpd-36",
    "leiId": "lgpd",
    "numero": "36",
    "ref": "LGPD · Art. 36",
    "area": "Civil",
    "q": "Empresa altera garantias apresentadas como suficientes para transferência internacional de dados. Segundo a LGPD:",
    "alts": [
      "As alterações dispensam qualquer comunicação, pois as garantias já foram apresentadas uma vez.",
      "As alterações nas garantias deverão ser comunicadas à autoridade nacional.",
      "As alterações devem ser comunicadas apenas aos titulares, vedada a comunicação à autoridade nacional.",
      "As alterações só precisam ser comunicadas se houver incidente de segurança comprovado."
    ],
    "certa": 1,
    "porque": "O art. 36 determina comunicar à autoridade nacional alterações nas garantias de transferência internacional referidas no art. 33, II.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-lgpd-39",
    "leiId": "lgpd",
    "numero": "39",
    "ref": "LGPD · Art. 39",
    "area": "Civil",
    "q": "Operador recebe instruções do controlador para tratar dados pessoais, mas pretende tratá-los de outro modo por conta própria. Segundo a LGPD:",
    "alts": [
      "O operador pode alterar as instruções do controlador sempre que julgar mais eficiente.",
      "Cabe ao operador definir as finalidades do tratamento, sem verificação pelo controlador.",
      "O operador deverá realizar o tratamento segundo as instruções fornecidas pelo controlador, que verificará a observância das próprias instruções e das normas sobre a matéria.",
      "O controlador não deve verificar a observância de suas instruções pelo operador."
    ],
    "certa": 2,
    "porque": "O art. 39 submete o operador às instruções do controlador, a quem cabe verificar seu cumprimento e o das normas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-lgpd-40",
    "leiId": "lgpd",
    "numero": "40",
    "ref": "LGPD · Art. 40",
    "area": "Civil",
    "q": "Autoridade nacional estuda padronizar portabilidade e guarda de registros de tratamento. Segundo a LGPD, ela poderá dispor sobre:",
    "alts": [
      "Apenas padrões de segurança, excluídas portabilidade e livre acesso aos dados.",
      "Tempo de guarda dos registros sem considerar necessidade nem transparência.",
      "Padrões de interoperabilidade somente para o Poder Público, vedados aos demais agentes.",
      "Padrões de interoperabilidade para fins de portabilidade, livre acesso aos dados e segurança, assim como sobre o tempo de guarda dos registros, tendo em vista especialmente a necessidade e a transparência."
    ],
    "certa": 3,
    "porque": "O art. 40 autoriza a autoridade nacional a dispor sobre interoperabilidade para portabilidade, livre acesso e segurança, e sobre tempo de guarda de registros.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-lgpd-43",
    "leiId": "lgpd",
    "numero": "43",
    "ref": "LGPD · Art. 43",
    "area": "Civil",
    "q": "Titular sofre dano em tratamento de dados e o agente alega culpa exclusiva de terceiro. Segundo a LGPD, os agentes de tratamento só não serão responsabilizados quando provarem:",
    "alts": [
      "Que não realizaram o tratamento atribuído, que não houve violação à legislação de proteção de dados, ou que o dano decorre de culpa exclusiva do titular ou de terceiro.",
      "Que houve culpa concorrente do titular, ainda que também tenham violado a legislação.",
      "Que o dano foi pequeno, independentemente de violação à legislação.",
      "Que desconheciam a legislação de proteção de dados aplicável ao tratamento."
    ],
    "certa": 0,
    "porque": "O art. 43 afasta a responsabilidade apenas com prova de não realização do tratamento, ausência de violação ou culpa exclusiva do titular ou de terceiro.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-lgpd-44",
    "leiId": "lgpd",
    "numero": "44",
    "ref": "LGPD · Art. 44",
    "area": "Civil",
    "q": "Tratamento de dados não forneceu a segurança que o titular podia esperar e o controlador deixou de adotar medidas de segurança, causando o dano. Segundo a LGPD:",
    "alts": [
      "O tratamento só é irregular se violar literalmente um artigo da lei, sendo irrelevante a segurança esperada pelo titular.",
      "O tratamento é irregular quando deixa de observar a legislação ou não fornece a segurança esperada, consideradas circunstâncias como modo de realização, resultado e riscos esperados e técnicas disponíveis à época; responde pelos danos quem, ao deixar de adotar as medidas de segurança previstas em lei, der causa ao dano.",
      "Na avaliação da segurança esperada, consideram-se apenas técnicas criadas depois do tratamento.",
      "Quem deixa de adotar as medidas de segurança e dá causa ao dano não responde por ele."
    ],
    "certa": 1,
    "porque": "O art. 44 define tratamento irregular por inobservância da legislação ou falta da segurança esperada e responsabiliza quem omite as medidas do art. 46 e causa o dano.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-lgpd-47",
    "leiId": "lgpd",
    "numero": "47",
    "ref": "LGPD · Art. 47",
    "area": "Civil",
    "q": "Tratamento de dados pessoais terminou, mas pessoa que interveio em uma de suas fases mantém acesso a informações sigilosas. Segundo a LGPD:",
    "alts": [
      "A obrigação de garantir a segurança cessa automaticamente com o término do tratamento.",
      "A obrigação alcança apenas o controlador, nunca outras pessoas que intervieram no tratamento.",
      "Os agentes de tratamento ou qualquer outra pessoa que intervenha em uma das fases do tratamento obriga-se a garantir a segurança da informação em relação aos dados pessoais, mesmo após o seu término.",
      "A segurança da informação só deve ser garantida durante a fase de coleta dos dados."
    ],
    "certa": 2,
    "porque": "O art. 47 obriga agentes e qualquer interveniente no tratamento a garantir a segurança da informação mesmo após o término.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-processo-adm-7",
    "leiId": "processo-adm",
    "numero": "7",
    "ref": "Lei 9.784/1999 · Art. 7º",
    "area": "Administrativo",
    "q": "Órgão federal recebe muitos pedidos equivalentes e cada interessado apresenta o requerimento de forma diversa. Segundo a Lei 9.784/1999:",
    "alts": [
      "Os órgãos e entidades administrativas deverão elaborar modelos ou formulários padronizados para assuntos que importem pretensões equivalentes.",
      "É vedada a padronização de formulários no processo administrativo federal.",
      "Modelos padronizados só cabem para pretensões completamente distintas entre si.",
      "Cabe ao interessado elaborar o formulário padronizado do órgão."
    ],
    "certa": 0,
    "porque": "O art. 7º determina que órgãos e entidades elaborem modelos ou formulários padronizados para pretensões equivalentes.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-processo-adm-17",
    "leiId": "processo-adm",
    "numero": "17",
    "ref": "Lei 9.784/1999 · Art. 17",
    "area": "Administrativo",
    "q": "Não há competência legal específica para decidir determinado processo administrativo federal. Segundo a Lei 9.784/1999:",
    "alts": [
      "O processo deverá ser iniciado perante a autoridade de maior grau hierárquico.",
      "O processo deverá ser iniciado perante a autoridade de menor grau hierárquico para decidir.",
      "O processo só pode ser iniciado perante o Presidente da República.",
      "Inexistindo competência específica, o processo não pode ser iniciado."
    ],
    "certa": 1,
    "porque": "O art. 17 manda iniciar o processo, sem competência específica, perante a autoridade de menor grau hierárquico para decidir.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-processo-adm-20",
    "leiId": "processo-adm",
    "numero": "20",
    "ref": "Lei 9.784/1999 · Art. 20",
    "area": "Administrativo",
    "q": "Servidor que atuará no processo tem inimizade notória com o cônjuge de um dos interessados. Segundo a Lei 9.784/1999:",
    "alts": [
      "A suspeição só pode ser arguida por inimizade com o próprio interessado, nunca com seu cônjuge.",
      "Parentes e afins só geram suspeição até o segundo grau.",
      "Pode ser arguida a suspeição de autoridade ou servidor que tenha amizade íntima ou inimizade notória com algum dos interessados ou com seus cônjuges, companheiros, parentes e afins até o terceiro grau.",
      "Qualquer amizade comum, ainda que não íntima, basta para a suspeição prevista neste artigo."
    ],
    "certa": 2,
    "porque": "O art. 20 admite suspeição por amizade íntima ou inimizade notória com interessados, cônjuges, companheiros, parentes e afins até o terceiro grau.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-processo-adm-21",
    "leiId": "processo-adm",
    "numero": "21",
    "ref": "Lei 9.784/1999 · Art. 21",
    "area": "Administrativo",
    "q": "Alegação de suspeição é indeferida e o interessado quer recorrer, pedindo a suspensão imediata do processo. Segundo a Lei 9.784/1999:",
    "alts": [
      "O recurso contra o indeferimento tem efeito suspensivo automático.",
      "O indeferimento de alegação de suspeição é irrecorrível.",
      "Só cabe recurso se a alegação de suspeição tiver sido deferida.",
      "O indeferimento de alegação de suspeição poderá ser objeto de recurso, sem efeito suspensivo."
    ],
    "certa": 3,
    "porque": "O art. 21 prevê recurso contra o indeferimento da suspeição, sem efeito suspensivo.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-processo-adm-23",
    "leiId": "processo-adm",
    "numero": "23",
    "ref": "Lei 9.784/1999 · Art. 23",
    "area": "Administrativo",
    "q": "Ato do processo administrativo começou no horário normal, mas seu adiamento prejudicaria o procedimento. Segundo a Lei 9.784/1999:",
    "alts": [
      "Os atos devem realizar-se em dias úteis, no horário normal de funcionamento da repartição, mas serão concluídos depois do horário normal os já iniciados cujo adiamento prejudique o curso regular do procedimento ou cause dano ao interessado ou à Administração.",
      "Os atos podem realizar-se em qualquer dia, inclusive feriados, sem restrição de horário.",
      "Ato iniciado e não concluído no horário normal deve ser sempre interrompido e refeito no dia útil seguinte.",
      "Atos já iniciados só podem ser concluídos depois do horário se houver concordância de todos os interessados."
    ],
    "certa": 0,
    "porque": "O art. 23 fixa dias úteis e horário normal, permitindo concluir depois do horário atos já iniciados cujo adiamento cause prejuízo ou dano.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-processo-adm-27",
    "leiId": "processo-adm",
    "numero": "27",
    "ref": "Lei 9.784/1999 · Art. 27",
    "area": "Administrativo",
    "q": "Administrado desatende a intimação no processo administrativo federal. Segundo a Lei 9.784/1999:",
    "alts": [
      "O desatendimento importa confissão dos fatos alegados pela Administração.",
      "O desatendimento não importa reconhecimento da verdade dos fatos nem renúncia a direito, e no prosseguimento será garantido o direito de ampla defesa ao interessado.",
      "O desatendimento importa renúncia ao direito discutido no processo.",
      "Quem desatende à intimação perde o direito de ampla defesa no prosseguimento."
    ],
    "certa": 1,
    "porque": "O art. 27 nega ao desatendimento da intimação efeitos de confissão ou renúncia e garante ampla defesa no prosseguimento.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-processo-adm-30",
    "leiId": "processo-adm",
    "numero": "30",
    "ref": "Lei 9.784/1999 · Art. 30",
    "area": "Administrativo",
    "q": "Parte junta ao processo administrativo prova obtida por meio ilícito, alegando sua relevância. Segundo a Lei 9.784/1999:",
    "alts": [
      "Provas ilícitas são admissíveis se forem relevantes para a decisão.",
      "A inadmissibilidade alcança apenas provas ilícitas obtidas em processo penal.",
      "São inadmissíveis no processo administrativo as provas obtidas por meios ilícitos.",
      "A autoridade pode valorar livremente a prova ilícita, desde que motive a decisão."
    ],
    "certa": 2,
    "porque": "O art. 30 declara inadmissíveis, no processo administrativo, as provas obtidas por meios ilícitos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-processo-adm-31",
    "leiId": "processo-adm",
    "numero": "31",
    "ref": "Lei 9.784/1999 · Art. 31",
    "area": "Administrativo",
    "q": "Matéria de interesse geral está em processo administrativo e terceiros querem se manifestar antes da decisão. Segundo a Lei 9.784/1999:",
    "alts": [
      "A consulta pública dispensa despacho motivado e só pode ocorrer depois da decisão.",
      "Quem comparece à consulta pública torna-se automaticamente interessado do processo.",
      "A Administração não precisa responder às alegações apresentadas na consulta pública.",
      "O órgão competente poderá, mediante despacho motivado, abrir consulta pública antes da decisão, se não houver prejuízo para a parte interessada; o comparecimento não confere, por si, a condição de interessado, mas confere direito a resposta fundamentada, que poderá ser comum a alegações substancialmente iguais."
    ],
    "certa": 3,
    "porque": "O art. 31 permite consulta pública motivada antes da decisão, sem prejuízo à parte; comparecer não torna interessado, mas dá direito a resposta fundamentada.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-juizados-12",
    "leiId": "juizados",
    "numero": "12",
    "ref": "Lei 9.099/1995 · Art. 12",
    "area": "Processo",
    "q": "Juizado Especial Cível pretende realizar atos processuais à noite, conforme as normas de organização judiciária. Segundo a Lei 9.099/1995:",
    "alts": [
      "Os atos processuais são sempre secretos e vedados em horário noturno.",
      "Os atos processuais serão públicos e poderão realizar-se em horário noturno, conforme dispuserem as normas de organização judiciária.",
      "Atos em horário noturno só são permitidos nos Juizados Especiais Criminais.",
      "A publicidade dos atos impede sua realização fora do horário comercial."
    ],
    "certa": 1,
    "porque": "O art. 12 estabelece atos processuais públicos, realizáveis em horário noturno conforme a organização judiciária.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-juizados-12-A",
    "leiId": "juizados",
    "numero": "12-A",
    "ref": "Lei 9.099/1995 · Art. 12-A",
    "area": "Processo",
    "q": "Prazo de dez dias é fixado para interposição de recurso no Juizado Especial Cível. Segundo a Lei 9.099/1995:",
    "alts": [
      "O prazo conta-se em dias corridos, incluídos sábados, domingos e feriados.",
      "Contam-se só dias úteis para atos comuns, mas dias corridos para recursos.",
      "Na contagem de prazo em dias, estabelecido por lei ou pelo juiz, para qualquer ato processual, inclusive recursos, computar-se-ão somente os dias úteis.",
      "Sábados contam como dias úteis para todos os prazos do Juizado."
    ],
    "certa": 2,
    "porque": "O art. 12-A manda computar somente dias úteis nos prazos em dias, inclusive para recursos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-juizados-13",
    "leiId": "juizados",
    "numero": "13",
    "ref": "Lei 9.099/1995 · Art. 13",
    "area": "Processo",
    "q": "Ato processual no Juizado atingiu sua finalidade, mas uma parte pede sua nulidade sem demonstrar prejuízo. Segundo a Lei 9.099/1995:",
    "alts": [
      "A nulidade deve ser pronunciada ainda que não tenha havido prejuízo.",
      "Ato que preenche sua finalidade é inválido se não observar forma diversa prevista para o processo comum.",
      "Atos processuais em outras comarcas não podem ser solicitados por meio idôneo de comunicação.",
      "Os atos serão válidos sempre que preencherem as finalidades para as quais foram realizados, atendidos os critérios legais, e não se pronunciará qualquer nulidade sem que tenha havido prejuízo."
    ],
    "certa": 3,
    "porque": "O art. 13 valida atos que preenchem suas finalidades e veda pronunciar nulidade sem prejuízo.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-juizados-19",
    "leiId": "juizados",
    "numero": "19",
    "ref": "Lei 9.099/1995 · Art. 19",
    "area": "Processo",
    "q": "Parte muda de endereço durante o processo no Juizado e não comunica ao juízo, que intima no endereço anterior. Segundo a Lei 9.099/1995:",
    "alts": [
      "As intimações serão feitas na forma da citação ou por qualquer outro meio idôneo; dos atos da audiência as partes consideram-se desde logo cientes; e, sem comunicação da mudança de endereço, reputam-se eficazes as intimações enviadas ao local anteriormente indicado.",
      "Intimação só pode ser feita pessoalmente por oficial de justiça.",
      "A mudança de endereço não comunicada torna ineficaz qualquer intimação no endereço anterior.",
      "Dos atos praticados em audiência, as partes só se consideram cientes após nova intimação escrita."
    ],
    "certa": 0,
    "porque": "O art. 19 admite intimação por meio idôneo, ciência imediata dos atos da audiência e eficácia da intimação no endereço anterior se a mudança não for comunicada.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-juizados-22",
    "leiId": "juizados",
    "numero": "22",
    "ref": "Lei 9.099/1995 · Art. 22",
    "area": "Processo",
    "q": "Partes obtêm conciliação não presencial no Juizado, por transmissão de sons e imagens em tempo real. Segundo a Lei 9.099/1995:",
    "alts": [
      "O acordo é homologado pelo conciliador, sem necessidade de sentença do juiz togado.",
      "A conciliação será conduzida pelo juiz togado ou leigo ou por conciliador sob sua orientação; obtida, será reduzida a escrito e homologada pelo juiz togado por sentença com eficácia de título executivo, cabível também a forma não presencial com os recursos tecnológicos disponíveis.",
      "É vedada a conciliação não presencial no Juizado Especial Cível.",
      "A sentença homologatória da conciliação não tem eficácia de título executivo."
    ],
    "certa": 1,
    "porque": "O art. 22 regula a conciliação por juiz togado, leigo ou conciliador orientado, homologação pelo juiz togado com eficácia executiva e forma não presencial.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-juizados-23",
    "leiId": "juizados",
    "numero": "23",
    "ref": "Lei 9.099/1995 · Art. 23",
    "area": "Processo",
    "q": "Demandado não comparece à tentativa de conciliação não presencial designada pelo Juizado. Segundo a Lei 9.099/1995:",
    "alts": [
      "O processo será arquivado sem sentença pelo não comparecimento do demandado.",
      "O conciliador proferirá sentença no lugar do juiz togado.",
      "Se o demandado não comparecer ou recusar-se a participar da tentativa de conciliação não presencial, o juiz togado proferirá sentença.",
      "O não comparecimento impõe nova tentativa de conciliação não presencial, vedada a sentença."
    ],
    "certa": 2,
    "porque": "O art. 23 determina que, ausente ou recusante o demandado na conciliação não presencial, o juiz togado profira sentença.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-juizados-26",
    "leiId": "juizados",
    "numero": "26",
    "ref": "Lei 9.099/1995 · Art. 26",
    "area": "Processo",
    "q": "Instituído o juízo arbitral no Juizado, o árbitro encerra a instrução. Segundo a Lei 9.099/1995:",
    "alts": [
      "O árbitro tem quinze dias após a instrução para apresentar o laudo.",
      "O laudo do árbitro dispensa homologação pelo juiz togado.",
      "A sentença homologatória do laudo é recorrível por apelação comum.",
      "Ao término da instrução, ou nos cinco dias subsequentes, o árbitro apresentará o laudo ao juiz togado para homologação por sentença irrecorrível."
    ],
    "certa": 3,
    "porque": "O art. 26 fixa apresentação do laudo ao término da instrução ou em cinco dias, para homologação por sentença irrecorrível.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-juizados-27",
    "leiId": "juizados",
    "numero": "27",
    "ref": "Lei 9.099/1995 · Art. 27",
    "area": "Processo",
    "q": "Não foi instituído juízo arbitral e a audiência de instrução e julgamento não pode realizar-se imediatamente sem prejuízo à defesa. Segundo a Lei 9.099/1995:",
    "alts": [
      "Proceder-se-á imediatamente à audiência desde que não resulte prejuízo para a defesa; não sendo possível, será designada para um dos quinze dias subsequentes, cientes desde logo partes e testemunhas eventualmente presentes.",
      "A audiência será designada para um dos trinta dias subsequentes, ainda que possível realizá-la de imediato.",
      "A audiência deve realizar-se imediatamente mesmo com prejuízo para a defesa.",
      "Não instituído o juízo arbitral, o processo é extinto sem audiência de instrução e julgamento."
    ],
    "certa": 0,
    "porque": "O art. 27 manda realizar de imediato a audiência sem prejuízo à defesa ou designá-la para um dos quinze dias subsequentes.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-estatuto-idoso-26",
    "leiId": "estatuto-idoso",
    "numero": "26",
    "ref": "Estatuto da Pessoa Idosa · Art. 26",
    "area": "Social",
    "q": "Pessoa com 68 anos quer continuar exercendo atividade profissional. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "O exercício de atividade profissional é vedado a partir dos 60 anos.",
      "O direito alcança apenas atividades intelectuais, excluídas as que exigem condições físicas.",
      "Ela tem direito ao exercício de atividade profissional, respeitadas suas condições físicas, intelectuais e psíquicas.",
      "As condições físicas, intelectuais e psíquicas da pessoa idosa são irrelevantes para o exercício profissional."
    ],
    "certa": 2,
    "porque": "O art. 26 assegura à pessoa idosa o exercício de atividade profissional, respeitadas suas condições físicas, intelectuais e psíquicas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-estatuto-idoso-30",
    "leiId": "estatuto-idoso",
    "numero": "30",
    "ref": "Estatuto da Pessoa Idosa · Art. 30",
    "area": "Social",
    "q": "Pessoa idosa perdeu a condição de segurado, mas tinha, na data do requerimento, o tempo de contribuição exigido para carência da aposentadoria por idade. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "A perda da condição de segurado impede sempre a aposentadoria por idade.",
      "A carência é dispensada para a aposentadoria por idade da pessoa idosa.",
      "Exige-se qualidade de segurado na data da concessão, ainda que cumprida a carência no requerimento.",
      "A perda da condição de segurado não será considerada para a concessão da aposentadoria por idade, desde que conte com, no mínimo, o tempo de contribuição correspondente ao exigido para carência na data do requerimento."
    ],
    "certa": 3,
    "porque": "O art. 30 desconsidera a perda da qualidade de segurado para aposentadoria por idade se cumprida a carência na data do requerimento.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-estatuto-idoso-36",
    "leiId": "estatuto-idoso",
    "numero": "36",
    "ref": "Estatuto da Pessoa Idosa · Art. 36",
    "area": "Social",
    "q": "Adulto acolhe pessoa idosa em situação de risco social em seu núcleo familiar. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "O acolhimento caracteriza a dependência econômica da pessoa idosa, para os efeitos legais.",
      "O acolhimento caracteriza, por si, a curatela da pessoa idosa.",
      "Só o acolhimento por entidade pública caracteriza dependência econômica.",
      "O acolhimento por núcleo familiar não produz efeitos legais."
    ],
    "certa": 0,
    "porque": "O art. 36 caracteriza como dependência econômica, para efeitos legais, o acolhimento de pessoa idosa em risco social por adulto ou núcleo familiar.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-estatuto-idoso-43",
    "leiId": "estatuto-idoso",
    "numero": "43",
    "ref": "Estatuto da Pessoa Idosa · Art. 43",
    "area": "Social",
    "q": "Direitos de pessoa idosa são ameaçados por omissão da família e por sua condição pessoal. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "As medidas de proteção só cabem após violação consumada, nunca diante de ameaça.",
      "As medidas de proteção são aplicáveis sempre que os direitos forem ameaçados ou violados por ação ou omissão da sociedade ou do Estado, por falta, omissão ou abuso da família, curador ou entidade de atendimento, ou em razão de sua condição pessoal.",
      "A omissão da família não enseja medidas de proteção, apenas a ação do Estado.",
      "A condição pessoal da pessoa idosa é expressamente excluída das hipóteses de proteção."
    ],
    "certa": 1,
    "porque": "O art. 43 aplica medidas de proteção diante de ameaça ou violação por sociedade ou Estado, família, curador ou entidade, ou pela condição pessoal.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-estatuto-idoso-44",
    "leiId": "estatuto-idoso",
    "numero": "44",
    "ref": "Estatuto da Pessoa Idosa · Art. 44",
    "area": "Social",
    "q": "Juiz avalia aplicar mais de uma medida de proteção a pessoa idosa. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "As medidas de proteção devem ser sempre aplicadas cumulativamente.",
      "É vedada a aplicação cumulativa de medidas de proteção.",
      "As medidas poderão ser aplicadas isolada ou cumulativamente e levarão em conta os fins sociais a que se destinam e o fortalecimento dos vínculos familiares e comunitários.",
      "As medidas devem priorizar o afastamento dos vínculos familiares e comunitários."
    ],
    "certa": 2,
    "porque": "O art. 44 permite aplicação isolada ou cumulativa das medidas, orientada aos fins sociais e ao fortalecimento de vínculos familiares e comunitários.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-estatuto-idoso-46",
    "leiId": "estatuto-idoso",
    "numero": "46",
    "ref": "Estatuto da Pessoa Idosa · Art. 46",
    "area": "Social",
    "q": "Município e organização não governamental articulam ações de atendimento a pessoas idosas. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "A política de atendimento é exclusiva da União, sem participação de Estados e Municípios.",
      "Apenas ações governamentais compõem a política de atendimento, excluídas as não governamentais.",
      "Os Municípios não participam da política de atendimento à pessoa idosa.",
      "A política de atendimento far-se-á por meio do conjunto articulado de ações governamentais e não governamentais da União, dos Estados, do Distrito Federal e dos Municípios."
    ],
    "certa": 3,
    "porque": "O art. 46 estrutura a política de atendimento como conjunto articulado de ações governamentais e não governamentais de todos os entes federativos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-estatuto-idoso-49",
    "leiId": "estatuto-idoso",
    "numero": "49",
    "ref": "Estatuto da Pessoa Idosa · Art. 49",
    "area": "Social",
    "q": "Entidade de longa permanência mantém pessoas idosas em grandes grupos impessoais e troca sua instituição sem motivo. Segundo o Estatuto da Pessoa Idosa, ela deve adotar, entre outros, os princípios de:",
    "alts": [
      "Preservação dos vínculos familiares, atendimento personalizado e em pequenos grupos, manutenção na mesma instituição salvo força maior, participação comunitária e preservação da identidade com ambiente de respeito e dignidade; o dirigente responde civil e criminalmente por atos em detrimento da pessoa idosa, sem prejuízo das sanções administrativas.",
      "Atendimento impessoal em grandes grupos e troca livre de instituição.",
      "Afastamento dos vínculos familiares para facilitar a institucionalização.",
      "Responsabilidade do dirigente apenas administrativa, excluídas as esferas civil e criminal."
    ],
    "certa": 0,
    "porque": "O art. 49 impõe às entidades de longa permanência vínculos familiares, pequenos grupos, permanência salvo força maior, participação comunitária e dignidade, com responsabilidade civil e criminal do dirigente.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-estatuto-idoso-50",
    "leiId": "estatuto-idoso",
    "numero": "50",
    "ref": "Estatuto da Pessoa Idosa · Art. 50",
    "area": "Social",
    "q": "Entidade pública de atendimento a pessoa idosa presta serviço sem contrato escrito e impõe assistência religiosa a todos. Segundo o Estatuto da Pessoa Idosa, são obrigações das entidades, entre outras:",
    "alts": [
      "Contrato verbal basta, dispensada a especificação de atendimento, obrigações e preços.",
      "Celebrar contrato escrito especificando atendimento, obrigações e preços, se for o caso; fornecer vestuário adequado, se pública, e alimentação suficiente; oferecer instalações habitáveis, visitas, cuidados de saúde e atividades; e propiciar assistência religiosa àqueles que desejarem, conforme suas crenças.",
      "A assistência religiosa deve ser imposta a todas as pessoas idosas atendidas.",
      "Entidade pública não tem obrigação de fornecer vestuário adequado nem alimentação suficiente."
    ],
    "certa": 1,
    "porque": "O art. 50 lista obrigações das entidades, do contrato escrito e alimentação e vestuário da entidade pública à assistência religiosa apenas a quem desejar.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-inclusao-33",
    "leiId": "inclusao",
    "numero": "33",
    "ref": "Lei Brasileira de Inclusão · Art. 33",
    "area": "Social",
    "q": "Poder público é cobrado por moradia acessível para pessoa com deficiência. Segundo a Lei Brasileira de Inclusão, compete ao poder público:",
    "alts": [
      "Apenas divulgar a política habitacional, vedadas providências para cumprir as regras de moradia.",
      "Divulgar a política habitacional sem ênfase nos dispositivos sobre acessibilidade.",
      "Transferir a agentes privados, exclusivamente, o cumprimento das regras de moradia acessível.",
      "Adotar as providências necessárias para o cumprimento das regras de moradia da Lei e divulgar, para agentes interessados e beneficiários, a política habitacional federal, estadual, distrital e municipal, com ênfase nos dispositivos sobre acessibilidade."
    ],
    "certa": 3,
    "porque": "O art. 33 atribui ao poder público providências para a moradia prevista na Lei e divulgação da política habitacional com ênfase em acessibilidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-inclusao-35",
    "leiId": "inclusao",
    "numero": "35",
    "ref": "Lei Brasileira de Inclusão · Art. 35",
    "area": "Social",
    "q": "Programa de estímulo ao trabalho autônomo e ao cooperativismo é desenhado sem participação de pessoas com deficiência. Segundo a Lei Brasileira de Inclusão:",
    "alts": [
      "É finalidade primordial das políticas públicas de trabalho e emprego promover e garantir acesso e permanência da pessoa com deficiência no campo de trabalho; programas de empreendedorismo e trabalho autônomo, incluídos cooperativismo e associativismo, devem prever sua participação e linhas de crédito, quando necessárias.",
      "As políticas devem garantir apenas o acesso, não a permanência no campo de trabalho.",
      "Programas de trabalho autônomo e cooperativismo estão excluídos da participação da pessoa com deficiência.",
      "Linhas de crédito para empreendedorismo da pessoa com deficiência são vedadas."
    ],
    "certa": 0,
    "porque": "O art. 35 fixa acesso e permanência no trabalho como finalidade primordial e exige participação e crédito, quando necessário, em programas de empreendedorismo e trabalho autônomo.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-inclusao-38",
    "leiId": "inclusao",
    "numero": "38",
    "ref": "Lei Brasileira de Inclusão · Art. 38",
    "area": "Social",
    "q": "Empresa privada contrata entidade para realizar processo seletivo para emprego, sem observar normas de acessibilidade. Segundo a Lei Brasileira de Inclusão:",
    "alts": [
      "A obrigação alcança apenas processos seletivos públicos.",
      "A entidade contratada para processo seletivo público ou privado para cargo, função ou emprego está obrigada a observar a Lei e outras normas de acessibilidade vigentes.",
      "A obrigação é só da empresa contratante, nunca da entidade que realiza a seleção.",
      "Em processo seletivo privado, a acessibilidade é facultativa."
    ],
    "certa": 1,
    "porque": "O art. 38 obriga a entidade contratada para seleção pública ou privada a observar a Lei e as normas de acessibilidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-inclusao-39",
    "leiId": "inclusao",
    "numero": "39",
    "ref": "Lei Brasileira de Inclusão · Art. 39",
    "area": "Social",
    "q": "Família de pessoa com deficiência em situação de dependência busca assistência social. Segundo a Lei Brasileira de Inclusão:",
    "alts": [
      "A assistência social limita-se à garantia de renda, excluídas acolhida e convivência familiar.",
      "A família da pessoa com deficiência está excluída da política de assistência social prevista no artigo.",
      "Os serviços, programas, projetos e benefícios da assistência social à pessoa com deficiência e sua família visam à segurança de renda, acolhida, habilitação e reabilitação, autonomia e convivência familiar e comunitária, com serviços da Proteção Social Básica e Especial do Suas e, na dependência, cuidadores sociais para cuidados básicos e instrumentais.",
      "Serviços para pessoa com deficiência em dependência não devem contar com cuidadores sociais."
    ],
    "certa": 2,
    "porque": "O art. 39 define objetivos da assistência social à pessoa com deficiência e família, pelo Suas, com cuidadores sociais na situação de dependência.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-inclusao-42",
    "leiId": "inclusao",
    "numero": "42",
    "ref": "Lei Brasileira de Inclusão · Art. 42",
    "area": "Social",
    "q": "Editora recusa ofertar obra intelectual em formato acessível a pessoa com deficiência, alegando proteção de direitos de propriedade intelectual. Segundo a Lei Brasileira de Inclusão:",
    "alts": [
      "A recusa é permitida quando fundada em proteção de direitos de propriedade intelectual.",
      "O acesso em formato acessível alcança apenas atividades esportivas, não bens culturais.",
      "Programas de televisão, cinema e teatro estão excluídos do acesso em formato acessível.",
      "A pessoa com deficiência tem direito à cultura, ao esporte, ao turismo e ao lazer em igualdade de oportunidades, com acesso a bens culturais e atividades em formato acessível, sendo vedada a recusa de oferta de obra intelectual em formato acessível sob qualquer argumento, inclusive propriedade intelectual."
    ],
    "certa": 3,
    "porque": "O art. 42 garante cultura, esporte, turismo e lazer em igualdade, com formato acessível, e veda recusa de obra acessível inclusive por propriedade intelectual.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-inclusao-45",
    "leiId": "inclusao",
    "numero": "45",
    "ref": "Lei Brasileira de Inclusão · Art. 45",
    "area": "Social",
    "q": "Hotel já existente, sem impossibilidade técnica, disponibiliza apenas um dormitório acessível entre cem, fora de rota acessível. Segundo a Lei Brasileira de Inclusão:",
    "alts": [
      "Estabelecimentos já existentes devem disponibilizar pelo menos 10% de dormitórios acessíveis, garantida no mínimo uma unidade, localizados em rotas acessíveis; a dispensa por impossibilidade técnica de risco estrutural exige laudo técnico estrutural renovado a cada cinco anos.",
      "Basta disponibilizar 1% dos dormitórios acessíveis, ainda que fora de rotas acessíveis.",
      "O laudo de impossibilidade técnica, uma vez emitido, dispensa o hotel definitivamente.",
      "Hotéis novos podem ser construídos sem desenho universal nem meios de acessibilidade."
    ],
    "certa": 0,
    "porque": "O art. 45 exige desenho universal nos novos meios de hospedagem e, nos existentes, ao menos 10% de dormitórios acessíveis em rotas acessíveis, com dispensa técnica comprovada e laudo renovável a cada cinco anos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-inclusao-46",
    "leiId": "inclusao",
    "numero": "46",
    "ref": "Lei Brasileira de Inclusão · Art. 46",
    "area": "Social",
    "q": "Empresa de transporte coletivo sustenta que acessibilidade diz respeito só ao veículo. Segundo a Lei Brasileira de Inclusão:",
    "alts": [
      "A acessibilidade no transporte coletivo limita-se aos veículos, excluídos terminais e pontos de parada.",
      "O direito ao transporte e à mobilidade da pessoa com deficiência ou com mobilidade reduzida será assegurado em igualdade de oportunidades, pela eliminação de obstáculos e barreiras; integram os serviços de transporte coletivo os veículos, terminais, estações, pontos de parada, sistema viário e a prestação do serviço.",
      "O direito alcança apenas o transporte coletivo terrestre, excluídos aquaviário e aéreo.",
      "Barreiras na prestação do serviço estão fora do direito ao transporte e à mobilidade."
    ],
    "certa": 1,
    "porque": "O art. 46 assegura transporte e mobilidade em igualdade, abrangendo veículos, terminais, estações, paradas, sistema viário e prestação do serviço.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-inclusao-48",
    "leiId": "inclusao",
    "numero": "48",
    "ref": "Lei Brasileira de Inclusão · Art. 48",
    "area": "Social",
    "q": "Terminal e veículos de transporte coletivo em operação não têm comunicação acessível do itinerário nem prioridade de embarque. Segundo a Lei Brasileira de Inclusão:",
    "alts": [
      "A acessibilidade é exigida apenas dos veículos terrestres, não de estações, portos e terminais.",
      "A comunicação acessível deve informar apenas o destino final do itinerário.",
      "Veículos, instalações, estações, portos e terminais em operação devem ser acessíveis ao uso por todas as pessoas, com sistema de comunicação acessível sobre todos os pontos do itinerário e prioridade e segurança no embarque e desembarque, conforme normas técnicas.",
      "A prioridade é assegurada no embarque, mas vedada no desembarque."
    ],
    "certa": 2,
    "porque": "O art. 48 exige acessibilidade de veículos e estruturas de transporte coletivo, comunicação acessível do itinerário e prioridade e segurança em embarque e desembarque.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-ldb-26",
    "leiId": "ldb",
    "numero": "26",
    "ref": "LDB · Art. 26",
    "area": "Social",
    "q": "Escola monta currículo só com base nacional comum e torna arte e educação física facultativas para todos. Segundo a LDB:",
    "alts": [
      "Currículos da educação infantil, do ensino fundamental e do ensino médio têm base nacional comum complementada por parte diversificada conforme características regionais e locais; o ensino da arte é componente curricular obrigatório da educação básica e a educação física é obrigatória, com prática facultativa apenas nas hipóteses legais.",
      "O currículo deve ter apenas base nacional comum, vedada parte diversificada regional ou local.",
      "O ensino da arte é componente facultativo da educação básica.",
      "A prática de educação física é facultativa a todos os alunos, sem hipóteses legais específicas."
    ],
    "certa": 0,
    "porque": "O art. 26 prevê base nacional comum com parte diversificada, arte obrigatória e educação física obrigatória com prática facultativa nas hipóteses legais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-ldb-26-B",
    "leiId": "ldb",
    "numero": "26-B",
    "ref": "LDB · Art. 26-B",
    "area": "Social",
    "q": "Escola privada de ensino médio sustenta que abordagens sobre experiências e perspectivas femininas são facultativas e restritas à história. Segundo a LDB:",
    "alts": [
      "A inclusão é obrigatória apenas em estabelecimentos públicos de ensino fundamental.",
      "Nos estabelecimentos de ensino fundamental e médio, públicos e privados, é obrigatória a inclusão de abordagens fundamentadas nas experiências e perspectivas femininas nos conteúdos curriculares, abrangendo história, ciência, artes e cultura do Brasil e do mundo.",
      "As abordagens devem limitar-se à história, excluídas ciência, artes e cultura.",
      "A inclusão é facultativa, como sugestão curricular às escolas."
    ],
    "certa": 1,
    "porque": "O art. 26-B torna obrigatória, no fundamental e médio públicos e privados, a inclusão de abordagens das experiências e perspectivas femininas nos conteúdos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-ldb-35-B",
    "leiId": "ldb",
    "numero": "35-B",
    "ref": "LDB · Art. 35-B",
    "area": "Social",
    "q": "Escola de ensino médio estrutura currículo só com itinerários formativos e oferta mediada por tecnologia como regra. Segundo a LDB:",
    "alts": [
      "O currículo compõe-se apenas de itinerários formativos, dispensada a formação geral básica.",
      "O ensino mediado por tecnologia é a regra geral de oferta do ensino médio.",
      "O currículo do ensino médio será composto de formação geral básica e itinerários formativos, com oportunidades de projetos de vida dos estudantes; a oferta é presencial, admitido excepcionalmente o ensino mediado por tecnologia na forma de regulamento.",
      "Projetos de vida dos estudantes estão excluídos das propostas pedagógicas do ensino médio."
    ],
    "certa": 2,
    "porque": "O art. 35-B compõe o ensino médio de formação geral básica e itinerários formativos, presencial, com mediação tecnológica apenas excepcional.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-ldb-36-B",
    "leiId": "ldb",
    "numero": "36-B",
    "ref": "LDB · Art. 36-B",
    "area": "Social",
    "q": "Aluno que já concluiu o ensino médio quer curso técnico, e outro quer cursá-lo articulado ao médio. Segundo a LDB, a educação profissional técnica de nível médio será desenvolvida:",
    "alts": [
      "Apenas na forma subsequente, vedada a articulação com o ensino médio.",
      "Apenas articulada ao ensino médio, vedados cursos para quem já o concluiu.",
      "Sem qualquer articulação com a aprendizagem profissional.",
      "Nas formas articulada com o ensino médio e subsequente, em cursos para quem já concluiu o ensino médio, podendo também ser oferecida em articulação com a aprendizagem profissional."
    ],
    "certa": 3,
    "porque": "O art. 36-B prevê educação técnica de nível médio articulada ou subsequente, inclusive em articulação com a aprendizagem profissional.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-ldb-46",
    "leiId": "ldb",
    "numero": "46",
    "ref": "LDB · Art. 46",
    "area": "Social",
    "q": "Instituição de educação superior sustenta que credenciamento e reconhecimento de curso valem por prazo indeterminado. Segundo a LDB:",
    "alts": [
      "Autorização e reconhecimento de cursos e credenciamento de instituições de educação superior têm prazos limitados e são renovados periodicamente após processo regular de avaliação, cuja reavaliação pode resultar em desativação de cursos, intervenção, suspensão de prerrogativas da autonomia ou descredenciamento.",
      "Credenciamento e reconhecimento têm prazo indeterminado e renovação automática.",
      "A avaliação periódica não pode resultar em desativação de curso nem descredenciamento.",
      "A renovação independe de processo regular de avaliação."
    ],
    "certa": 0,
    "porque": "O art. 46 fixa prazos limitados e renovação periódica após avaliação para cursos e instituições superiores, com sanções possíveis na reavaliação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-ldb-47",
    "leiId": "ldb",
    "numero": "47",
    "ref": "LDB · Art. 47",
    "area": "Social",
    "q": "Instituição de educação superior planeja ano letivo de 180 dias, contando o período de exames finais. Segundo a LDB:",
    "alts": [
      "O mínimo é de 180 dias, incluído o tempo de exames finais.",
      "Na educação superior, o ano letivo regular, independente do ano civil, tem no mínimo duzentos dias de trabalho acadêmico efetivo, excluído o tempo reservado aos exames finais, quando houver.",
      "O ano letivo regular deve coincidir necessariamente com o ano civil.",
      "O tempo de exames finais conta como trabalho acadêmico efetivo para o mínimo legal."
    ],
    "certa": 1,
    "porque": "O art. 47 exige mínimo de duzentos dias de trabalho acadêmico efetivo na educação superior, excluídos exames finais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-ldb-48",
    "leiId": "ldb",
    "numero": "48",
    "ref": "LDB · Art. 48",
    "area": "Social",
    "q": "Diploma de curso superior reconhecido é registrado, e graduado no exterior busca validade automática no Brasil. Segundo a LDB:",
    "alts": [
      "Diploma registrado tem validade apenas no Estado da instituição emissora.",
      "Instituições não universitárias registram os próprios diplomas, sem indicação do Conselho Nacional de Educação.",
      "Diplomas de cursos superiores reconhecidos, quando registrados, têm validade nacional; universidades registram os próprios diplomas e os de instituições não universitárias são registrados em universidades indicadas pelo Conselho Nacional de Educação; diplomas estrangeiros de graduação são revalidados por universidades públicas de mesmo nível e área ou equivalente, respeitada a reciprocidade.",
      "Diploma estrangeiro de graduação tem validade automática no Brasil, sem revalidação."
    ],
    "certa": 2,
    "porque": "O art. 48 dá validade nacional a diplomas reconhecidos e registrados, regula o registro e exige revalidação de diplomas estrangeiros de graduação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-ldb-52",
    "leiId": "ldb",
    "numero": "52",
    "ref": "LDB · Art. 52",
    "area": "Social",
    "q": "Instituição quer ser reconhecida como universidade com um terço de docentes mestres ou doutores e um terço em tempo integral. Segundo a LDB, universidades caracterizam-se por:",
    "alts": [
      "Pelo menos metade do corpo docente com doutorado e metade em tempo parcial.",
      "Produção intelectual apenas individual, vedada a institucionalizada.",
      "Proibição de universidades especializadas por campo do saber.",
      "Produção intelectual institucionalizada, pelo menos um terço do corpo docente com titulação de mestrado ou doutorado e um terço do corpo docente em regime de tempo integral, sendo facultada a criação de universidades especializadas por campo do saber."
    ],
    "certa": 3,
    "porque": "O art. 52 caracteriza universidades por produção intelectual institucionalizada, um terço de mestres ou doutores e um terço em tempo integral.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-drogas-19",
    "leiId": "drogas",
    "numero": "19",
    "ref": "Lei 11.343/2006 · Art. 19",
    "area": "Penal",
    "q": "Campanha de prevenção ao uso indevido de drogas usa preconceito e estratégia única para todas as populações. Segundo a Lei 11.343/2006, as atividades de prevenção devem observar, entre outros:",
    "alts": [
      "A estigmatização de usuários como estratégia preventiva recomendada.",
      "Conceitos objetivos e fundamentação científica para evitar preconceitos e estigmatização, fortalecimento da autonomia e responsabilidade individual, estratégias diferenciadas conforme especificidades socioculturais e drogas utilizadas, e reconhecimento do não-uso, do retardamento do uso e da redução de riscos como resultados desejáveis.",
      "Estratégia única e indiferenciada para todas as populações e drogas.",
      "A redução de riscos como resultado vedado das atividades preventivas."
    ],
    "certa": 1,
    "porque": "O art. 19 fixa princípios de prevenção: fundamentação científica sem estigmatização, autonomia, estratégias diferenciadas e não-uso, retardamento e redução de riscos como resultados desejáveis.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-drogas-23-A",
    "leiId": "drogas",
    "numero": "23-A",
    "ref": "Lei 11.343/2006 · Art. 23-A",
    "area": "Penal",
    "q": "Usuário de drogas é encaminhado diretamente à internação como primeira opção, sem rede de atenção. Segundo a Lei 11.343/2006:",
    "alts": [
      "A internação é a modalidade prioritária de tratamento do usuário ou dependente.",
      "O tratamento deve ocorrer isolado dos serviços de assistência social.",
      "O tratamento deverá ser ordenado em rede de atenção à saúde, com prioridade para modalidades ambulatoriais e, excepcionalmente, internação em unidades de saúde e hospitais gerais, articulado com assistência social e com preparação para reinserção social e econômica.",
      "A reinserção social e econômica está excluída das etapas do tratamento."
    ],
    "certa": 2,
    "porque": "O art. 23-A ordena o tratamento em rede de atenção, priorizando ambulatório, com internação excepcional e articulação social e reinserção.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-drogas-25",
    "leiId": "drogas",
    "numero": "25",
    "ref": "Lei 11.343/2006 · Art. 25",
    "area": "Penal",
    "q": "Instituição da sociedade civil sem fins lucrativos, de saúde e assistência social, atende dependentes e pede recursos do Funad. Segundo a Lei 11.343/2006:",
    "alts": [
      "Instituições com fins lucrativos têm o mesmo acesso previsto neste artigo.",
      "O recebimento de recursos do Funad é direito incondicional, independentemente de disponibilidade orçamentária.",
      "Os recursos só podem vir de fundos municipais, nunca do Funad.",
      "Ela poderá receber recursos do Funad, condicionados à disponibilidade orçamentária e financeira."
    ],
    "certa": 3,
    "porque": "O art. 25 permite a instituições civis sem fins lucrativos de saúde e assistência social receber recursos do Funad, conforme disponibilidade orçamentária e financeira.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-drogas-29",
    "leiId": "drogas",
    "numero": "29",
    "ref": "Lei 11.343/2006 · Art. 29",
    "area": "Penal",
    "q": "Juiz impõe a medida educativa de multa ao usuário, considerando a reprovabilidade da conduta e sua capacidade econômica. Segundo a Lei 11.343/2006:",
    "alts": [
      "Fixará dias-multa nunca inferiores a 40 nem superiores a 100, com valor de um trinta avos até 3 vezes o maior salário mínimo, e os valores serão creditados à conta do Fundo Nacional Antidrogas.",
      "Fixará de 10 a 50 dias-multa, com valor de até 5 vezes o maior salário mínimo.",
      "A capacidade econômica do agente é irrelevante para o valor do dia-multa.",
      "Os valores da multa serão creditados ao orçamento geral do Município do fato."
    ],
    "certa": 0,
    "porque": "O art. 29 fixa a multa educativa entre 40 e 100 dias-multa, de 1/30 a 3 vezes o maior salário mínimo, creditada ao Fundo Nacional Antidrogas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-drogas-30",
    "leiId": "drogas",
    "numero": "30",
    "ref": "Lei 11.343/2006 · Art. 30",
    "area": "Penal",
    "q": "Discute-se o prazo prescricional das penas previstas para o usuário de drogas. Segundo a Lei 11.343/2006:",
    "alts": [
      "Prescreve em 1 ano apenas a execução das penas.",
      "Prescrevem em 2 anos a imposição e a execução das penas, observado, quanto à interrupção do prazo, o disposto no Código Penal.",
      "Imposição e execução das penas são imprescritíveis.",
      "A interrupção do prazo prescricional é vedada neste caso."
    ],
    "certa": 1,
    "porque": "O art. 30 fixa prescrição de 2 anos para imposição e execução das penas, com interrupção conforme o Código Penal.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-drogas-43",
    "leiId": "drogas",
    "numero": "43",
    "ref": "Lei 11.343/2006 · Art. 43",
    "area": "Penal",
    "q": "Juiz fixa multa por crime de tráfico e a considera ineficaz diante da situação econômica do acusado, mesmo no máximo. Segundo a Lei 11.343/2006:",
    "alts": [
      "O dia-multa valerá no máximo 3 vezes o maior salário mínimo.",
      "Em concurso de crimes, as multas são absorvidas pela maior, nunca cumulativas.",
      "O dia-multa valerá de um trinta avos a 5 vezes o maior salário mínimo, segundo as condições econômicas; em concurso de crimes as multas são sempre cumulativas e podem ser aumentadas até o décuplo se ineficazes, ainda que aplicadas no máximo.",
      "A multa ineficaz pode ser aumentada apenas até o dobro."
    ],
    "certa": 2,
    "porque": "O art. 43 fixa dia-multa de 1/30 a 5 vezes o maior salário mínimo, cumulação em concurso e aumento até o décuplo se ineficaz.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-drogas-50-A",
    "leiId": "drogas",
    "numero": "50-A",
    "ref": "Lei 11.343/2006 · Art. 50-A",
    "area": "Penal",
    "q": "Drogas são apreendidas sem prisão em flagrante e a autoridade quer destruí-las sem guardar amostra. Segundo a Lei 11.343/2006:",
    "alts": [
      "A incineração deve ocorrer em até 10 dias, sem guarda de amostra.",
      "A destruição sem flagrante é vedada em qualquer hipótese.",
      "A amostra para laudo definitivo só é guardada quando há prisão em flagrante.",
      "A destruição será feita por incineração no prazo máximo de 30 dias da apreensão, guardando-se amostra necessária à realização do laudo definitivo."
    ],
    "certa": 3,
    "porque": "O art. 50-A manda incinerar drogas apreendidas sem flagrante em até 30 dias, guardada amostra para o laudo definitivo.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote13-drogas-54",
    "leiId": "drogas",
    "numero": "54",
    "ref": "Lei 11.343/2006 · Art. 54",
    "area": "Penal",
    "q": "Autos do inquérito por crime da Lei de Drogas chegam ao juízo e são abertos ao Ministério Público. Segundo a Lei 11.343/2006, no prazo de 10 dias ele poderá:",
    "alts": [
      "Requerer o arquivamento, requisitar as diligências que entender necessárias ou oferecer denúncia, arrolando até 5 testemunhas e requerendo as demais provas pertinentes.",
      "Oferecer denúncia arrolando até 8 testemunhas, no prazo de 5 dias.",
      "Apenas oferecer denúncia, vedados arquivamento e requisição de diligências.",
      "Requerer arquivamento somente após audiência de instrução e julgamento."
    ],
    "certa": 0,
    "porque": "O art. 54 dá ao Ministério Público 10 dias para arquivamento, diligências ou denúncia com até 5 testemunhas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  }
];
