// Questões REAIS de prova oficial pública — LOTE 12 (2027-01-02):
// FGV, Exame de Ordem Unificado OAB 14º (XIV, 03/08/2014),
// 1ª fase, Tipo 1 (Branca).
// Caderno Tipo 1, gabaritos preliminares e comunicado oficiais
// (s.oab.org.br, página de Editais e Provas do XIV Exame):
// 14 caderno Tipo 1
// https://s.oab.org.br/arquivos/2019/10/55923b81-a9f3-4557-9c68-bc05a1e84b4d.pdf
// 14 gabaritos preliminares
// https://s.oab.org.br/arquivos/2019/10/f8b8e86f-75e3-4c8c-a1d4-52c2ffa1eb06.pdf
// 14 comunicado de 29/08/2014 (manutenção do gabarito)
// https://s.oab.org.br/arquivos/2019/10/99af5011-8866-4704-b0a9-ae66bcb35312.pdf
// Hashes SHA-256 conferidos na coleta:
// 14 caderno   8f6ebc66b2624e67df2bae1b6b9d1d9ae3b6c5279e1ac307afa3818ecf05f635
// 14 gabarito  01d0f0bf59aa8558da0bc55822dc79b5ea633da14c71864a521a48257434c5af
// 14 comunicado ec17562a27ee09fef771cb0f5d1448a233aad26d47c11561111e0c9a2b696cb8
// Ressalva sobre o gabarito: não há documento separado de
// gabaritos definitivos do XIV Exame na página oficial; o
// gabarito usado é o preliminar oficial de 03/08/2014, mantido
// integralmente pelo comunicado oficial de 29/08/2014, que
// registrou não ter havido anulação de questão da prova
// objetiva após a análise dos recursos. Não se rotula o
// preliminar como definitivo. "certa" é o índice da letra
// desse gabarito do Tipo 1 (A=0, B=1, C=2, D=3).
// Examinadas 80; entraram 51 ligadas a artigo existente do
// pacote (31 leis) e com resposta sustentada pela redação
// atual.
// Fora: 29 — nenhuma anulada (comunicado de 29/08/2014), 2 de
// Filosofia (questões 11 e 12) e 27 sem artigo claro no
// pacote ou com resposta não sustentada hoje (questão 2:
// comunicações epistolares presumidas confidenciais, só
// Código de Ética e Disciplina, sem artigo claro no EAOAB do
// pacote; questão 8: imposição de advogados pelo cliente,
// Código de Ética e Disciplina; questão 10: publicidade por
// correspondência, Código de Ética e Disciplina; questão 19:
// ADI, ADO e ADC, Lei 9.868/1999; questão 22: Comissão
// Nacional da Verdade, Lei 12.528/2011; questão 23: execução
// de sentença da Corte Interamericana, Convenção Americana
// fora do pacote; questão 24: condição jurídica do
// estrangeiro, Lei 6.815/1980 revogada; questão 29:
// concessão de serviço público precedida de obra, Lei
// 8.987/1995; questão 30: qualificação como OSCIP, Lei
// 9.790/1999; questão 31: reversão de servidor, Lei
// 8.112/1990; questão 32: cartel e infração da ordem
// econômica, Lei 12.529/2011, sem artigo único claro no
// pacote; questão 33: poder de polícia e multa ambiental,
// doutrina sem artigo único claro no pacote; questão 35:
// licença ambiental de instalação, Lei Complementar
// 140/2011 e normas do Conama; questão 36: Reserva Legal,
// Lei 12.651/2012; questão 48: penalidade da CVM, Lei
// 6.385/1976; questão 49: protesto de duplicata por
// indicações, Lei 5.474/1968; questão 50: alienação
// fiduciária de imóvel, Lei 9.514/1997; questão 54: mandado
// de segurança, Lei 12.016/2009; questão 55: tutela coletiva
// e ação civil pública, Lei 7.347/1985; questão 58:
// litisconsórcio em ação revisional de aluguel, classificação
// doutrinária sem artigo único claro no pacote; questão 68:
// prestação de serviços à comunidade como condição do regime
// aberto, súmula do STJ sem artigo único claro na LEP do
// pacote; questão 72: intervalo intrajornada fracionado, cuja
// resposta de 2014 (uma hora extra diária integral) não é
// sustentada pela redação atual do art. 71 da CLT no pacote;
// questão 74: repouso semanal já incluído no salário do
// mensalista, Lei 605/1949; questão 75: dispensa
// discriminatória, Lei 9.029/1995; questão 78: homologação de
// acordo trabalhista, súmula do TST sem artigo único claro na
// CLT do pacote; questão 79: tutela antecipada concedida na
// sentença e mandado de segurança, súmula do TST sem artigo
// único claro no pacote; questão 80: controle de ponto com 18
// empregados, cuja resposta de 2014 não é sustentada hoje,
// pois a redação atual do art. 74 da CLT só exige anotação de
// horário em estabelecimentos com mais de 20 trabalhadores).
// O XIV foi anterior ao CPC/2015: das questões de Processo
// Civil, só entraram as com correspondência em artigo do CPC
// do pacote e resposta sustentada hoje (questões 53, 56 e
// 57).
// Licença/uso: questão de exame público com fonte citada, tese do
// ato oficial (Lei 9.610/1998, art. 8º, IV); nenhuma licença da
// FGV/OAB foi concedida nem é alegada — uso comercial em app pago
// pede confirmação de advogado (ver ATRIBUICOES.md). Enunciado e
// alternativas são os da prova; o "porque" é da Lexia, ligado ao
// artigo do pacote. Alternativas são embaralhadas na exibição.
// Integração em questoes.ts é do coordenador (este arquivo ainda
// não é importado).
import type { Questao } from "./questoes.ts";

export const QUESTOES_REAIS_LOTE12_OAB14: Questao[] = [
  {
    "id": "real-fgv-oab14-q1",
    "leiId": "estatuto-advocacia",
    "numero": "5",
    "ref": "EAOAB · Art. 5º",
    "area": "Processo",
    "q": "Matheus é estagiário vinculado ao escritório Renato e Associados. No exercício da sua atividade, por ordem do advogado supervisor, o estagiário acompanha o cliente diretor da sociedade Tamoaí S/A. Por motivos alheios à vontade do estagiário, que se disse inocente de qualquer deslize, o diretor veio a se desentender com Matheus, e, por força desse evento, o escritório resolve renunciar ao mandato conferido pela pessoa jurídica. Nos termos do Estatuto da Advocacia, sobre o caso descrito, assinale a afirmativa correta.",
    "alts": [
      "O advogado pode afastar-se do processo em que atua sem comunicação ao cliente.",
      "A renúncia deve ser notificada ao cliente pelos advogados mandatários.",
      "A renúncia aos poderes conferidos no mandato dependerá do cliente do escritório.",
      "A renúncia ao mandato, sem respeitar o prazo legal, implica abandono da causa."
    ],
    "certa": 1,
    "porque": "A renúncia ao mandato deve ser notificada ao cliente, e o advogado continua a representá-lo durante os dez dias seguintes à notificação da renúncia, salvo substituição antes desse prazo (EAOAB · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 1"
  },
  {
    "id": "real-fgv-oab14-q3",
    "leiId": "estatuto-advocacia",
    "numero": "7",
    "ref": "EAOAB · Art. 7º",
    "area": "Processo",
    "q": "O advogado Antônio de Souza encontra-se preso cautelarmente, em cela comum, por força de decreto de prisão preventiva proferido no âmbito de ação penal a que responde por suposta prática de reiteradas fraudes contra a Previdência. O advogado de Antônio requereu ao magistrado que decretou a prisão a transferência de seu cliente para sala de estado-maior. Como não havia sala de estado-maior disponível na localidade, o magistrado determinou que Antônio deveria permanecer em prisão domiciliar até que houvesse sala de estado-maior disponível. Sobre a decisão do magistrado, assinale a opção correta.",
    "alts": [
      "O magistrado decidiu corretamente, pois, de acordo com o EAOAB, é direito do advogado não ser recolhido preso, antes de sentença transitada em julgado, senão em sala de Estado-maior e, na sua falta, em prisão domiciliar.",
      "O magistrado não decidiu corretamente, pois o advogado, assim como qualquer outro cidadão que tenha concluído curso superior, tem direito a ser recolhido preso em prisão especial, mas não em sala de estado-maior, que apenas é garantida a magistrados e membros do Ministério Público.",
      "O magistrado decidiu corretamente, devendo o advogado permanecer em prisão domiciliar, mesmo havendo sala de Estado Maior, após eventual trânsito em julgado de sua condenação.",
      "O magistrado não decidiu corretamente, pois o advogado apenas tem direito a não ser recolhido preso, antes de sentença transitada em julgado, em sala de estado-maior e, na sua falta, em prisão domiciliar, quando o crime que lhe esteja sendo imputado decorra do exercício regular da profissão de advogado."
    ],
    "certa": 0,
    "porque": "É direito do advogado não ser recolhido preso, antes de sentença transitada em julgado, senão em sala de Estado-maior e, na sua falta, em prisão domiciliar (EAOAB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 3"
  },
  {
    "id": "real-fgv-oab14-q4",
    "leiId": "estatuto-advocacia",
    "numero": "38",
    "ref": "EAOAB · Art. 38",
    "area": "Processo",
    "q": "Ao requerer sua inscrição nos quadros da OAB, Maria assinou e apresentou declaração em que afirmava não exercer cargo incompatível com a advocacia. No entanto, exercia ela ainda o cargo de Oficial de Justiça no Tribunal de Justiça do seu Estado. Pouco tempo depois, já bem sucedida como advogada, pediu exoneração do referido cargo. No entanto, um desafeto seu, tendo descoberto que Maria, ao ingressar nos quadros da OAB, ainda exercia o cargo de Oficial de Justiça, comunicou o fato à entidade, que abriu processo disciplinar para apuração da conduta de Maria, tendo ela sido punida por ter feito falsa prova de um dos requisitos para a inscrição na OAB. De acordo com o EAOAB, assinale a opção que indica a penalidade que deve ser aplicada a Maria.",
    "alts": [
      "Maria não deve ser punida porque, ao tempo em que os fatos foram levados ao conhecimento da OAB, ela já não mais exercia cargo incompatível com a advocacia.",
      "Maria não deve ser punida porque o cargo de Oficial de Justiça não é incompatível com o exercício da advocacia, não tendo Maria, portanto, feito prova falsa de requisito para inscrição na OAB.",
      "Maria deve ser punida com a pena de suspensão, pelo prazo de trinta dias.",
      "Maria deve ser punida com a pena de exclusão dos quadros da OAB."
    ],
    "certa": 3,
    "porque": "Fazer falsa prova de qualquer dos requisitos para inscrição na OAB é infração disciplinar punida com exclusão dos quadros da OAB (EAOAB · Arts. 34 e 38).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 4"
  },
  {
    "id": "real-fgv-oab14-q5",
    "leiId": "estatuto-advocacia",
    "numero": "28",
    "ref": "EAOAB · Art. 28",
    "area": "Processo",
    "q": "Cláudia, advogada, inicialmente transitou pelo direito privado, com assunção de causas individuais e coletivas. Ao ser contratada por uma associação civil, deparou com questões mais pertinentes ao direito público e, por força disso, realizou novos estudos e contatou colegas mais experientes na matéria. Ao aprofundar suas relações jurídicas, também iniciou participação política na defesa de temas essenciais à cidadania. Por força disso, Cláudia foi eleita prefeita do município X em eleição bastante disputada, tendo vencido seu oponente, o também advogado Pradel, por apenas cem votos. Eleita e empossada, motivada pelo sentido conciliatório, convidou seu antigo oponente para ocupar cargo em comissão na Secretaria Municipal de Fazenda. A partir da hipótese apresentada, observadas as regras do Estatuto da OAB, assinale a opção correta.",
    "alts": [
      "A prefeita exerce função incompatível com a advocacia.",
      "O secretário municipal pode atuar em ações contra o município.",
      "A prefeita deve pedir autorização para exercer a advocacia.",
      "O secretário municipal pode atuar em pleitos contra o Estado federado."
    ],
    "certa": 0,
    "porque": "A advocacia é incompatível, mesmo em causa própria, com a atividade de chefe do Poder Executivo, como a de prefeita (EAOAB · Art. 28).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 5"
  },
  {
    "id": "real-fgv-oab14-q6",
    "leiId": "estatuto-advocacia",
    "numero": "7",
    "ref": "EAOAB · Art. 7º",
    "area": "Processo",
    "q": "Às 15h15, o advogado Armando aguardava, no corredor do fórum, o início de uma audiência criminal designada para as 14h30. A primeira audiência do dia havia sido iniciada no horário correto, às 13h30, e a audiência da qual Armando participaria era a segunda da pauta daquela data. Armando é avisado por um serventuário de que a primeira audiência havia sido interrompida por uma hora para que o acusado, que não se sentira bem, recebesse atendimento médico, e que, por tal motivo, todas as demais audiências do dia seriam iniciadas com atraso. Mesmo assim, Armando informa ao serventuário que não iria aguardar mais, afirmando que, de acordo com o EAOAB, tem direito, após trinta minutos do horário designado, a se retirar do recinto onde se encontre aguardando pregão para ato judicial. A partir do caso apresentado, assinale a opção correta.",
    "alts": [
      "Armando poderia se retirar do recinto, pois o advogado tem o direito de não aguardar por mais de trinta minutos para a realização de ato judicial.",
      "Armando não poderia se retirar do recinto, pois a autoridade que presidiria o ato judicial do qual Armando participaria estava presente.",
      "Armando não poderia se retirar do recinto, pois a prerrogativa por ele invocada não é válida para audiências criminais.",
      "Armando poderia se retirar do recinto, pois não deu causa ao atraso da audiência."
    ],
    "certa": 1,
    "porque": "O advogado só pode retirar-se do recinto após trinta minutos do horário designado se ainda não tiver comparecido a autoridade que deva presidir ao ato; no caso, a autoridade estava presente e a audiência anterior fora interrompida (EAOAB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 6"
  },
  {
    "id": "real-fgv-oab14-q7",
    "leiId": "estatuto-advocacia",
    "numero": "34",
    "ref": "EAOAB · Art. 34",
    "area": "Processo",
    "q": "O estagiário Marcos trabalha em determinado escritório de advocacia e participou ativamente da elaboração de determinada peça processual que estava para ser analisada pelo magistrado da Vara em que o processo tramitava, assinando, ao final, a petição, em conjunto com alguns advogados do escritório. Como conhecia muito bem a causa, resolveu falar com o magistrado com o objetivo de ressaltar, de viva voz, alguns detalhes relevantes. Quando o magistrado percebeu que estava recebendo o estagiário do escritório, e não um dos advogados que atuava na causa, informou ao estagiário que não poderia tratar com ele sobre o processo, solicitando que os advogados viessem em seu lugar, se entendessem necessário. Marcos, muito aborrecido, afirmou que faria uma representação contra o magistrado, por entender que suas prerrogativas profissionais foram violadas. A respeito da conduta de Marcos, assinale a opção correta.",
    "alts": [
      "Marcos teve sua prerrogativa profissional violada, pois é direito do advogado e do estagiário inscrito na OAB dirigir-se diretamente ao magistrado nas salas e gabinetes de trabalho, independentemente de horário previamente marcado, observando-se a ordem de chegada.",
      "Marcos não teve sua prerrogativa profissional violada, pois apenas deve dirigir-se diretamente ao magistrado quando os advogados que atuam na causa estiverem impossibilitados de fazê-lo, sendo a atuação do estagiário subsidiária em relação à atuação do advogado.",
      "Marcos não teve sua prerrogativa profissional violada, pois apenas o advogado tem direito de dirigir-se diretamente ao magistrado nas salas e gabinetes de trabalho, independentemente de horário previamente marcado, observando-se a ordem de chegada. Ao contrário, Marcos praticou ato excedente à sua habilitação e, em razão disso, ficará impedido, posteriormente, de obter sua inscrição definitiva como advogado.",
      "Marcos não teve sua prerrogativa profissional violada, pois apenas o advogado tem direito de dirigir-se diretamente ao magistrado nas salas e gabinetes de trabalho, independentemente de horário previamente marcado, observando-se a ordem de chegada. Ao contrário, Marcos praticou ato excedente à sua habilitação e deve ser punido com pena de censura."
    ],
    "certa": 3,
    "porque": "Dirigir-se diretamente ao magistrado é direito do advogado, e praticar o estagiário ato excedente de sua habilitação é infração disciplinar punida com censura (EAOAB · Arts. 7º, 34 e 36).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 7"
  },
  {
    "id": "real-fgv-oab14-q9",
    "leiId": "estatuto-advocacia",
    "numero": "7",
    "ref": "EAOAB · Art. 7º",
    "area": "Processo",
    "q": "A advogada Ana integrou o departamento jurídico da empresa XYZ Ltda. e, portanto, participava de reuniões internas, com sócios e diretores, e externas, com clientes e fornecedores, tendo acesso a todos os documentos da sociedade, inclusive aos de natureza contábil, conhecendo assim, diversos fatos e informações relevantes sobre a empresa. Alguns anos após ter deixado os quadros da XYZ Ltda., Ana recebeu intimação para comparecer a determinada audiência e a prestar depoimento, como testemunha arrolada pela defesa, no âmbito de ação penal em que um dos sócios da empresa figurava como acusado do crime de sonegação fiscal. Ao comparecer à audiência, Ana afirmou que não prestaria depoimento sobre os fatos dos quais tomou conhecimento enquanto integrava o jurídico da XYZ Ltda. O magistrado que presidia o ato ressaltou que seu depoimento havia sido solicitado pelo próprio sócio da empresa, que a estaria, portanto, desobrigando do dever de guardar sigilo. Sobre a questão apresentada, observadas as regras do Estatuto da OAB e do Código de Ética e Disciplina da OAB, assinale a opção correta.",
    "alts": [
      "Ana terá o dever de depor, pois o bem jurídico administração da justiça é mais relevante do que o bem jurídico inviolabilidade dos segredos.",
      "Ana terá o dever de depor, pois foi desobrigada por seu ex-cliente do dever de guardar sigilo sobre os fatos de que tomou conhecimento quando atuou como advogada da XYZ Ltda.",
      "Ana terá o dever de depor, pois não integra mais o departamento jurídico da empresa XYZ Ltda., tendo cessado, portanto, seu dever de guardar sigilo.",
      "Ana não terá o dever de depor, pois o advogado tem o direito de se recusar a depor, como testemunha, sobre fato relacionado à pessoa de quem foi ou seja advogado, mesmo quando solicitado pelo cliente."
    ],
    "certa": 3,
    "porque": "É direito do advogado recusar-se a depor como testemunha sobre fato relacionado com pessoa de quem seja ou foi advogado, mesmo quando autorizado ou solicitado pelo constituinte (EAOAB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 9"
  },
  {
    "id": "real-fgv-oab14-q13",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "A Sra. Maria da Silva é participante ativa da AMA-X (Associação de Moradores e Amigos do bairro X). Todos os dias, no fim da tarde, a Sra. Maria da Silva e um grupo de associados reuniam-se na praça da cidade, distribuindo material sobre os problemas do bairro. A associação convocava os moradores para esses encontros por meio da rádio da cidade e comunicava, previamente, o local e a hora das reuniões às autoridades competentes. Certa tarde, um grupo da Associação de Moradores do bairro Y ocupou o local que os participantes da AMA-X habitualmente utilizavam. O grupo do bairro Y não havia avisado, previamente, a autoridade competente sobre o evento, organizado em espaço público. A Sra. Maria da Silva, indignada com a utilização do mesmo espaço, e tendo sido frustrada a reunião de seu grupo, solicitou aos policiais militares, presentes no local, que tomassem as medidas necessárias para permitir a realização do encontro da AMA-X. Em relação à liberdade de associação e manifestação, assinale a afirmativa correta.",
    "alts": [
      "A AMA-X deve buscar novo local de manifestação, tendo em vista que o local de reunião é público e que a associação do bairro Y possui os mesmos direitos de reunião e manifestação.",
      "A associação do bairro Y deve buscar novo local de manifestação, pois não tem o direito de frustrar reunião anteriormente convocada para o mesmo local, já que houve prévio aviso à autoridade competente sobre o uso do espaço público pela AMA-X.",
      "A AMA-X deve dividir o espaço com a associação do bairro Y, tendo em vista que o local de reunião é público e que o direito à livre manifestação de ideias é garantido.",
      "A associação do bairro Y poderá ser dissolvida por ato da autoridade pública municipal em razão de não ter comunicado previamente à Prefeitura a realização de suas reuniões em espaço público."
    ],
    "certa": 1,
    "porque": "Todos podem reunir-se pacificamente em locais abertos ao público, desde que não frustrem outra reunião anteriormente convocada para o mesmo local, sendo apenas exigido prévio aviso à autoridade competente (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 13"
  },
  {
    "id": "real-fgv-oab14-q14",
    "leiId": "constituicao-federal",
    "numero": "34",
    "ref": "CF/88 · Art. 34",
    "area": "Constitucional",
    "q": "O instituto da intervenção é de extrema excepcionalidade, razão pela qual restam minuciosamente delineadas as hipóteses na CRFB/88. Assinale a opção que contempla, à luz da CRFB/88, hipótese correta de intervenção.",
    "alts": [
      "O Estado X, sob o pretexto de celeridade e efetividade, vem realizando somente contratações diretas, sem a aplicação da Lei Federal de Licitações e Contratos Administrativos – Lei n. 8.666/93. Nessa situação, poderá a União intervir no Estado X para prover a execução de lei federal.",
      "O Município Y, localizado no Estado Z, não vem destinando nos últimos seis meses o mínimo exigido da receita municipal na manutenção das escolas públicas municipais, sob o fundamento de que a iniciativa privada realiza melhor ensino. Nesta hipótese, tanto a União quanto o Estado Z, à luz da CRFB/88, poderão intervir no Município Y para garantir a aplicação do mínimo exigido da receita municipal na aludida manutenção.",
      "Nos casos de desobediência à ordem ou decisão judiciária, a decretação de intervenção independe de requisição judicial.",
      "O Município Z, em razão de problemas orçamentários, em 2013, decidiu, excepcionalmente, pela primeira vez na sua história, não realizar o pagamento da sua dívida fundada. À luz da CRFB/88, poderá o Estado W, onde está localizado o referido Município, intervir no ente menor para garantir o pagamento da dívida fundada."
    ],
    "certa": 0,
    "porque": "A União pode intervir nos Estados, excepcionalmente, para prover a execução de lei federal, como a Lei de Licitações e Contratos Administrativos (CF/88 · Art. 34).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 14"
  },
  {
    "id": "real-fgv-oab14-q15",
    "leiId": "constituicao-federal",
    "numero": "136",
    "ref": "CF/88 · Art. 136",
    "area": "Constitucional",
    "q": "O estado de defesa e o estado de sítio são tidos como legalidades extraordinárias, verdadeiras excepcionalidades que possibilitam inclusive a suspensão de determinas garantias constitucionais. As hipóteses de incidência e o procedimento são exaustivamente tratados pela CRFB/88. Com base na previsão constitucional dos referidos institutos, assinale a opção correta.",
    "alts": [
      "O estado de defesa e o estado de sítio podem ser decretados pelo Presidente da República, bastando a oitiva prévia do Conselho da República, do Conselho de Defesa Nacional e do Procurador-Geral da República.",
      "No estado de defesa, a oitiva do Congresso Nacional é posterior à sua decretação. Por sua vez, no estado de sítio, o Congresso Nacional deve ser ouvido previamente à decretação.",
      "Poderá o Presidente da República, à luz da CRFB/88, decretar estado de defesa em resposta a agressão armada de país vizinho.",
      "Em sendo hipótese de estado de sítio, o Congresso Nacional deverá ser fechado até o término das medidas coercitivas, para sua salvaguarda."
    ],
    "certa": 1,
    "porque": "No estado de defesa, o Congresso Nacional é ouvido depois da decretação; já o estado de sítio depende de autorização prévia do Congresso Nacional (CF/88 · Arts. 136 e 137).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 15"
  },
  {
    "id": "real-fgv-oab14-q16",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Deise pretende ter acesso a informações pertinentes à atividade estatal que estão em poder de específico órgão público, aduzindo que todos os dados de interesse coletivo ou geral devem ser públicos. Nos termos da Constituição Federal, o direito de acesso às informações estatais",
    "alts": [
      "é absoluto, em decorrência da publicidade dos atos.",
      "tem, como limite, o sigilo imprescindível à segurança do Estado.",
      "depende de autorização excepcional do Executivo.",
      "está limitado aos dados constantes nos sítios de informações estatais."
    ],
    "certa": 1,
    "porque": "Todos têm direito a receber dos órgãos públicos informações de interesse coletivo ou geral, ressalvadas aquelas cujo sigilo seja imprescindível à segurança da sociedade e do Estado (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 16"
  },
  {
    "id": "real-fgv-oab14-q17",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Isabella promove ação popular em face do Município X, por entender que determinados gastos realizados estariam causando graves prejuízos ao patrimônio público. O pedido veio a ser julgado improcedente, por total carência de provas. Inconformada, Isabella apresenta a mesma ação com fundamento em novos elementos, e, mais uma vez, o pedido vem a ser julgado improcedente por carência de provas. Nos termos da Constituição Federal e da legislação de regência, assinale a opção correta.",
    "alts": [
      "Sendo o pedido julgado improcedente, haverá condenação em honorários advocatícios.",
      "A improcedência por ausência de provas caracteriza a má-fé do autor popular.",
      "A reiteração na propositura da mesma ação acarreta o pagamento de custas pelo autor popular.",
      "As custas serão devidas se declarada, expressamente, a má-fé do autor popular."
    ],
    "certa": 3,
    "porque": "Na ação popular, o autor fica isento de custas judiciais e do ônus da sucumbência, salvo comprovada má-fé, de modo que as custas só são devidas se declarada expressamente a má-fé (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 17"
  },
  {
    "id": "real-fgv-oab14-q18",
    "leiId": "constituicao-federal",
    "numero": "66",
    "ref": "CF/88 · Art. 66",
    "area": "Constitucional",
    "q": "Maria da Silva, deputada federal integrante do partido Alfa, vem a ter projeto de sua iniciativa aprovado, com apoio de outros partidos políticos. Para sua surpresa, o texto do seu projeto veio a ser vetado na integralidade por decisão do Presidente da República. Após tomar ciência do veto presidencial, a deputada, com o intuito de derrubá-lo, procura as lideranças dos partidos que apoiaram seu projeto. Nos termos da Constituição Federal, assinale a opção que apresenta o procedimento correto.",
    "alts": [
      "Vetado o projeto de lei, ocorrerá o seu arquivamento.",
      "Após o veto, a matéria somente poderá ser reapreciada no ano subsequente.",
      "O veto poderá ser rejeitado, o que acarretará o envio do projeto para promulgação pelo Presidente da República.",
      "A apreciação do veto deverá ocorrer, em separado, por cada Casa Legislativa, podendo ser rejeitado pela maioria absoluta de cada uma delas."
    ],
    "certa": 2,
    "porque": "O veto presidencial é apreciado em sessão conjunta e pode ser rejeitado pelo voto da maioria absoluta dos Deputados e Senadores, caso em que o projeto é enviado para promulgação (CF/88 · Art. 66).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 18"
  },
  {
    "id": "real-fgv-oab14-q20",
    "leiId": "constituicao-federal",
    "numero": "109",
    "ref": "CF/88 · Art. 109",
    "area": "Constitucional",
    "q": "Em maio de 1996, o Brasil instituiu seu primeiro Programa Nacional de Direitos Humanos (PNDH 1). Na Introdução do PNDH 2, adotado em maio de 2002, vem escrito o seguinte: “Entre as principais medidas legislativas que resultaram de proposições do PNDH figuram... a transferência da justiça militar para a justiça comum dos crimes dolosos contra a vida praticados por policiais militares (Lei 9.299/96), que permitiu o indiciamento e o julgamento de policiais militares em casos de múltiplas e graves violações como os do Carandiru, Corumbiara e Eldorado dos Carajás; a tipificação do crime de tortura (Lei 9.455/97), que constituiu marco referencial para o combate a essa prática criminosa no Brasil; e a construção da proposta de reforma do Poder Judiciário, na qual se inclui, entre outras medidas destinadas a agilizar o processamento dos responsáveis por violações, a chamada ‘federalização’ dos crimes de direitos humanos.” Em relação ao último ponto descrito, é correto dizer que a federalização contra os crimes de direitos humanos pode ocorrer apenas no seguinte caso:",
    "alts": [
      "havendo indício de violação de direitos humanos previstos na legislação nacional ou nos tratados internacionais.",
      "havendo grave violação de direitos humanos previstos nos tratados internacionais de direitos humanos dos quais o Brasil seja parte.",
      "havendo violação das leis protetivas dos direitos humanos, tais quais as leis citadas na Introdução do PNDH 2.",
      "havendo grave violação dos direitos humanos previstos na Constituição Federal."
    ],
    "certa": 1,
    "porque": "Nas hipóteses de grave violação de direitos humanos, o Procurador-Geral da República pode suscitar o deslocamento de competência para a Justiça Federal com a finalidade de assegurar o cumprimento de obrigações decorrentes de tratados internacionais de direitos humanos dos quais o Brasil seja parte (CF/88 · Art. 109).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 20"
  },
  {
    "id": "real-fgv-oab14-q21",
    "leiId": "constituicao-federal",
    "numero": "68",
    "ref": "CF/88 · Art. 68 do ADCT",
    "area": "Constitucional",
    "q": "Em 2014, em pelo menos 24 Estados do Brasil, estavam cadastradas mais de 3.500 comunidades quilombolas. As comunidades quilombolas são grupos étnico-raciais, segundo critérios de autoatribuição, com trajetória histórica própria, dotados de relações territoriais específicas e com ancestralidade negra relacionada com a resistência à opressão histórica sofrida. O constituinte brasileiro reconheceu a identidade dos quilombolas e, especificamente, seu direito fundamental à",
    "alts": [
      "expressão cultural e artística.",
      "educação em escolas próprias.",
      "prática religiosa e litúrgica conforme suas tradições.",
      "propriedade definitiva das terras que estejam ocupando."
    ],
    "certa": 3,
    "porque": "Aos remanescentes das comunidades dos quilombos que estejam ocupando suas terras é reconhecida a propriedade definitiva, devendo o Estado emitir-lhes os títulos respectivos (CF/88 · Art. 68 do ADCT).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 21"
  },
  {
    "id": "real-fgv-oab14-q25",
    "leiId": "constituicao-federal",
    "numero": "150",
    "ref": "CF/88 · Art. 150",
    "area": "Tributário",
    "q": "Visando a proteger a indústria de tecnologia da informação, o governo federal baixou medida, mediante decreto, em que majora de 15% para 20% a alíquota do Imposto sobre a Importação de Produtos Estrangeiros para monitores de vídeo procedentes do exterior, limites esses que foram previstos em lei. A respeito da modificação de alíquota do Imposto de Importação, assinale a afirmativa correta.",
    "alts": [
      "Deve observar a reserva de lei complementar.",
      "Deve ser promovida por lei ordinária.",
      "Deve observar o princípio da irretroatividade.",
      "Deve observar o princípio da anterioridade."
    ],
    "certa": 2,
    "porque": "O Imposto de Importação é exceção à anterioridade, mas continua sujeito à irretroatividade: é vedado cobrar tributos em relação a fatos geradores ocorridos antes do início da vigência da lei que os houver aumentado (CF/88 · Art. 150).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 25"
  },
  {
    "id": "real-fgv-oab14-q26",
    "leiId": "constituicao-federal",
    "numero": "195",
    "ref": "CF/88 · Art. 195",
    "area": "Tributário",
    "q": "Empresa X, constituída em 1980, entrou com ação na Justiça Federal impugnando a cobrança da Contribuição Sobre o Lucro – CSLL, alegando que, apesar de prevista no Art. 195, I, c, da Constituição Federal, trata-se de um tributo que tem o lucro como fato gerador. Dessa forma, haveria um bis in idem em relação ao Imposto Sobre a Renda das Pessoas Jurídicas (Art. 153, III da CRFB), o que é vedado pelo próprio texto constitucional. A partir do caso narrado e considerando a jurisprudência dominante do Supremo Tribunal Federal, assinale a afirmativa correta.",
    "alts": [
      "A empresa tem razão porque os dois tributos têm o lucro como fato gerador, o que é vedado pela Constituição Federal.",
      "A empresa, por ter sido constituída anteriormente à Constituição Federal de 1988, tem direito adquirido a não pagar a CSLL.",
      "A empresa não tem razão, porque ambos os tributos estão previstos na CRFB.",
      "A empresa tem razão, pela clara violação à vedação ao confisco prevista no Art. 150, IV, da CRFB."
    ],
    "certa": 2,
    "porque": "A contribuição social sobre o lucro e o imposto sobre a renda estão ambos previstos na Constituição, de modo que a empresa não tem razão ao alegar bis in idem vedado (CF/88 · Arts. 153 e 195).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 26"
  },
  {
    "id": "real-fgv-oab14-q27",
    "leiId": "ctn",
    "numero": "125",
    "ref": "CTN · Art. 125",
    "area": "Tributário",
    "q": "Lei municipal que dispõe sobre o Imposto sobre a Propriedade Predial e Territorial Urbana – IPTU − estabelece a solidariedade entre os proprietários de um mesmo imóvel. Os efeitos da solidariedade estão listados nas opções a seguir, à exceção de uma. Assinale-a.",
    "alts": [
      "A interrupção da decadência, em favor ou contra um dos obrigados, favorece ou prejudica os demais.",
      "A interrupção da prescrição, em favor ou contra um dos obrigados, favorece ou prejudica aos demais.",
      "O pagamento efetuado por um dos obrigados aproveita os demais.",
      "A isenção ou remissão de crédito exonera todos os obrigados, salvo se outorgada pessoalmente a um deles, subsistindo, nesse caso, a solidariedade quanto aos demais pelo saldo."
    ],
    "certa": 0,
    "porque": "São efeitos da solidariedade tributária o pagamento por um dos obrigados aproveitar aos demais, a isenção ou remissão exonerar todos salvo outorga pessoal e a interrupção da prescrição favorecer ou prejudicar os demais; a interrupção da decadência não consta da lista (CTN · Art. 125).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 27"
  },
  {
    "id": "real-fgv-oab14-q28",
    "leiId": "ctn",
    "numero": "185",
    "ref": "CTN · Art. 185",
    "area": "Tributário",
    "q": "Presume-se fraudulenta a alienação ou oneração de bens ou rendas por sujeito passivo em débito para com a Fazenda Pública",
    "alts": [
      "por crédito tributário ainda não inscrito em dívida ativa, desde que não tenham sido reservados pelo devedor bens ou rendas suficientes ao total pagamento da dívida.",
      "por crédito tributário regularmente inscrito em dívida ativa, desde que não tenham sido reservados pelo devedor bens ou rendas suficientes ao total pagamento da dívida inscrita.",
      "por crédito tributário regularmente inscrito em dívida ativa, mesmo que tenham sido reservados pelo devedor bens ou rendas suficientes ao total pagamento da dívida inscrita.",
      "por crédito tributário ainda não inscrito em dívida ativa, objeto de impugnação administrativa oferecida pelo contribuinte."
    ],
    "certa": 1,
    "porque": "Presume-se fraudulenta a alienação ou oneração de bens ou rendas por sujeito passivo em débito para com a Fazenda Pública por crédito tributário regularmente inscrito como dívida ativa, salvo reserva de bens ou rendas suficientes ao total pagamento da dívida inscrita (CTN · Art. 185).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 28"
  },
  {
    "id": "real-fgv-oab14-q34",
    "leiId": "improbidade",
    "numero": "11",
    "ref": "Lei 8.429/1992 · Art. 11",
    "area": "Administrativo",
    "q": "Caio, chefe de gabinete do prefeito do município X, ocupante exclusivamente de cargo em comissão, conhecendo os planos concretos da prefeitura para levar asfaltamento, saneamento e outras intervenções urbanísticas a um bairro mais distante, revela a alguns construtores tal fato, levando-os a adquirir numerosos terrenos naquela localidade antes que ocorresse sua valorização imobiliária. Caio recusa, expressamente, todos os presentes enviados pelos construtores. Sobre a situação hipotética descrita acima, assinale a opção correta.",
    "alts": [
      "O ato de improbidade pode estar configurado com a mera comunicação, antes da divulgação oficial, da medida a ser adotada pela prefeitura, que valorizará determinados imóveis, ainda que não tenha havido qualquer vantagem para Caio.",
      "A configuração da improbidade administrativa depende, sempre, da existência de enriquecimento ilícito por parte de Caio ou de lesão ao erário, requisitos ausentes no caso concreto.",
      "Caio, caso venha a ser condenado criminalmente pela prática das condutas acima descritas, não poderá responder por improbidade administrativa, sob pena de haver bis in idem.",
      "Caio não responde por ato de improbidade, por não ser servidor de carreira; responde, todavia, por crime de responsabilidade, na qualidade de agente político, ocupante de cargo em comissão."
    ],
    "certa": 0,
    "porque": "Constitui improbidade administrativa revelar fato ou circunstância de que o agente tem ciência em razão das atribuições e que deva permanecer em segredo, propiciando beneficiamento por informação privilegiada, ainda que sem vantagem para o próprio agente (Lei 8.429/1992 · Art. 11).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 34"
  },
  {
    "id": "real-fgv-oab14-q37",
    "leiId": "codigo-civil",
    "numero": "1406",
    "ref": "CC · Art. 1.406",
    "area": "Civil",
    "q": "Sara e Bernardo doaram o imóvel que lhes pertencia a Miguel, ficando o imóvel gravado com usufruto em favor dos doadores. Dessa forma, quanto aos deveres dos usufrutuários, assinale a afirmativa INCORRETA:",
    "alts": [
      "Não devem pagar as deteriorações resultantes do exercício regular do usufruto.",
      "Devem arcar com as despesas ordinárias de conservação do bem no estado em que o receberam.",
      "Devem arcar com os tributos inerentes à posse da coisa usufruída.",
      "Não devem comunicar ao dono a ocorrência de lesão produzida contra a posse da coisa."
    ],
    "certa": 3,
    "porque": "O usufrutuário é obrigado a dar ciência ao dono de qualquer lesão produzida contra a posse da coisa ou os direitos deste, sendo incorreta a afirmativa de que não deve comunicar a lesão (CC · Art. 1.406).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 37"
  },
  {
    "id": "real-fgv-oab14-q38",
    "leiId": "codigo-civil",
    "numero": "335",
    "ref": "CC · Art. 335",
    "area": "Civil",
    "q": "João é locatário de um imóvel residencial de propriedade de Marcela, pagando mensalmente o aluguel por meio da entrega pessoal da quantia ajustada. O locatário tomou ciência do recente falecimento de Marcela ao ler “comunicação de falecimento” publicada pelos filhos maiores e capazes de Marcela, em jornal de grande circulação. Marcela, à época do falecimento, era viúva. Aproximando-se o dia de vencimento da obrigação contratual, João pretende quitar o valor ajustado. Todavia, não sabe a quem pagar e sequer tem conhecimento sobre a existência de inventário. De acordo com os dispositivos que regem as regras de pagamento, assinale a afirmativa correta.",
    "alts": [
      "João estará desobrigado do pagamento do aluguel desde a data do falecimento de Marcela.",
      "João deverá proceder à imputação do pagamento, em sua integralidade, a qualquer dos filhos de Marcela, visto que são seus herdeiros.",
      "João estará autorizado a consignar em pagamento o valor do aluguel aos filhos de Marcela.",
      "João deverá utilizar-se da dação em pagamento para adimplir a obrigação junto aos filhos maiores de Marcela, estando estes obrigados a aceitar."
    ],
    "certa": 2,
    "porque": "A consignação em pagamento tem lugar quando o credor for desconhecido ou ocorrer dúvida sobre quem deva legitimamente receber o objeto do pagamento, como no falecimento da locadora sem conhecimento de inventário (CC · Art. 335).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 38"
  },
  {
    "id": "real-fgv-oab14-q39",
    "leiId": "codigo-civil",
    "numero": "1757",
    "ref": "CC · Art. 1.757",
    "area": "Civil",
    "q": "Marcos e Paula, casados, pais de Isabel e Marcelo, menores impúberes, faleceram em um grave acidente automobilístico. Em decorrência deste fato, Pedro, avô materno nomeado tutor dos menores, restou incumbido, nos termos do testamento, do dever de administrar o patrimônio dos netos, avaliado em dois milhões de reais. De acordo com o testamento, o tutor foi dispensado de prestar contas de sua administração. Diante dos fatos narrados e considerando as regras de Direito Civil sobre prestação de contas no exercício da tutela, assinale a opção correta.",
    "alts": [
      "Pedro está dispensado de prestar contas do exercício da tutela, tendo em vista o disposto no testamento deixado pelos pais de Isabel e Marcelo, por ser um direito disponível.",
      "Caso Pedro falecesse no exercício da tutela, haveria dispensa de seus herdeiros prestarem contas da administração dos bens de Isabel e Marcelo.",
      "A responsabilidade de Pedro de prestar contas da administração da tutela cessará quando Isabel e Marcelo atingirem a maioridade e derem a devida quitação.",
      "Pedro tem a obrigação de prestar contas da administração da tutela de dois em dois anos e também quando deixar o exercício da tutela, ou sempre que for determinado judicialmente."
    ],
    "certa": 3,
    "porque": "Os tutores prestarão contas de dois em dois anos, e também quando deixarem o exercício da tutela ou toda vez que o juiz achar conveniente, ainda que os pais tivessem disposto o contrário (CC · Arts. 1.755 e 1.757).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 39"
  },
  {
    "id": "real-fgv-oab14-q40",
    "leiId": "codigo-civil",
    "numero": "38",
    "ref": "CC · Art. 38",
    "area": "Civil",
    "q": "Raul, cidadão brasileiro, no meio de uma semana comum, desaparece sem deixar qualquer notícia para sua ex-esposa e filhos, sem deixar cartas ou qualquer indicação sobre seu paradeiro. Raul, que sempre fora um trabalhador exemplar, acumulara em seus anos de labor um patrimônio relevante. Como Raul morava sozinho, já que seus filhos tinham suas próprias famílias e ele havia se separado de sua esposa 4 (quatro) anos antes, somente após uma semana seus parentes e amigos deram por sua falta e passaram a se preocupar com o seu desaparecimento. Sobre a situação apresentada, assinale a opção correta.",
    "alts": [
      "Para ser decretada a ausência, é necessário que a pessoa tenha desaparecido há mais de 10 (dez) dias. Como faz apenas uma semana que Raul desapareceu, não pode ser declarada sua ausência, com a consequente nomeação de curador.",
      "Em sendo declarada a ausência, o curador a ser nomeado será a ex-esposa de Raul.",
      "A abertura da sucessão provisória somente se dará ultrapassados três anos da arrecadação dos bens de Raul.",
      "Se Raul contasse com 85 (oitenta e cinco) anos e os parentes e amigos já não soubessem dele há 8 (oito) anos, poderia ser feita de forma direta a abertura da sucessão definitiva."
    ],
    "certa": 3,
    "porque": "Pode-se requerer a sucessão definitiva provando-se que o ausente conta oitenta anos de idade e que de cinco anos datam as últimas notícias dele, requisitos atendidos por Raul, com 85 anos e 8 anos sem notícias (CC · Art. 38).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 40"
  },
  {
    "id": "real-fgv-oab14-q41",
    "leiId": "codigo-civil",
    "numero": "725",
    "ref": "CC · Art. 725",
    "area": "Civil",
    "q": "Marina comprometeu-se a obter para Mônica um negócio de compra e venda de um imóvel para que ela pudesse abrir seu curso de inglês. Marina encontrou uma grande sala em um prédio bem localizado e informou a Mônica que entraria em contato com o vendedor para saber detalhes do imóvel. A partir da hipótese apresentada, assinale a opção correta.",
    "alts": [
      "Marina marca uma reunião entre o vendedor e Mônica, mas o negócio não se realiza por arrependimento das partes. Sem pagar a comissão, Mônica dispensa Marina, que reclama seu pagamento, explicando que conseguiu o negócio e que não importa se não ocorreu a compra da sala.",
      "Passado o prazo contratual para a obtenção do negócio, o próprio vendedor entra em contato com Mônica para celebrar o negócio, liberando-a, portanto, de pagar a comissão de Marina.",
      "Como a obrigação de Marina é apenas de obtenção do negócio, a responsabilidade pela segurança e pelo risco é apenas do vendedor, sendo desnecessário que Marina se procupe com esses detalhes.",
      "A remuneração de Marina deve ser previamente ajustada entre as partes; caso contrário, Mônica pagará o valor que achar suficiente."
    ],
    "certa": 0,
    "porque": "A remuneração é devida ao corretor uma vez conseguido o resultado previsto no contrato de mediação, ou ainda que este não se efetive em virtude de arrependimento das partes (CC · Art. 725).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 41"
  },
  {
    "id": "real-fgv-oab14-q42",
    "leiId": "codigo-civil",
    "numero": "1856",
    "ref": "CC · Art. 1.856",
    "area": "Civil",
    "q": "Segundo o Código Civil de 2002, acerca do direito de representação, instituto do Direito das Sucessões, assinale a opção correta.",
    "alts": [
      "É possível que o filho renuncie à herança do pai e, depois, represente-o na sucessão do avô.",
      "Na linha transversal, é permitido o direito de representação em favor dos sobrinhos, quando concorrerem com sobrinhos-netos.",
      "Em não havendo filhos para exercer o direito de representação, este será exercido pelos pais do representado.",
      "O direito de representação consiste no chamamento de determinados parentes do de cujus a suceder em todos os direitos a ele transmitidos, sendo permitido tanto na sucessão legítima quanto na testamentária."
    ],
    "certa": 0,
    "porque": "O renunciante à herança de uma pessoa poderá representá-la na sucessão de outra, de modo que o filho que renunciou à herança do pai pode representá-lo na sucessão do avô (CC · Art. 1.856).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 42"
  },
  {
    "id": "real-fgv-oab14-q43",
    "leiId": "codigo-civil",
    "numero": "157",
    "ref": "CC · Art. 157",
    "area": "Civil",
    "q": "Maria Clara, então com dezoito anos, animada com a conquista da carteira de habilitação, decide retirar suas economias da poupança para adquirir um automóvel. Por saber que estava no início da sua carreira de motorista, resolveu comprar um carro usado e pesquisou nos jornais até encontrar um modelo adequado. Durante a visita de Maria Clara para verificar o estado de conservação do carro, o proprietário, ao perceber que Maria Clara não era conhecedora de automóveis, informou que o preço que constava no jornal não era o que ele estava pedindo, pois o carro havia sofrido manutenção recentemente, além de melhorias que faziam com que o preço fosse aumentado em setenta por cento. Com esse aumento, o valor do carro passou a ser maior do que um modelo novo, zero quilômetro. Contudo, após as explicações do proprietário, Maria Clara fechou o negócio. Sobre a situação apresentada no enunciado, assinale a opção correta.",
    "alts": [
      "Maria Clara sofreu coação para fechar o negócio, diante da insistência do antigo proprietário e, por isso, pode ser proposta a anulação do negócio jurídico no prazo máximo de três anos.",
      "O negócio efetuado por Maria Clara não poderá ser anulado porque decorreu de manifestação de vontade por parte da adquirente. Dessa forma, como não se trata de relação de consumo, Maria Clara não possui essa garantia.",
      "O pai de Maria Clara, inconformado com a situação, pretende anular o negócio efetuado pela filha, porém, como já se passaram três anos, isso não será mais possível, pois já decaiu seu direito.",
      "O negócio jurídico efetuado por Maria Clara pode ser anulado; porém, se o antigo proprietário concordar com a diminuição no preço, o vício no contrato estará sanado."
    ],
    "certa": 3,
    "porque": "Ocorre lesão quando uma pessoa, por inexperiência, se obriga a prestação manifestamente desproporcional; não se decreta a anulação se a parte favorecida concordar com a redução do proveito (CC · Art. 157).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 43"
  },
  {
    "id": "real-fgv-oab14-q44",
    "leiId": "eca",
    "numero": "28",
    "ref": "ECA · Art. 28",
    "area": "Infância",
    "q": "A Declaração Universal dos Direitos da Criança reconhece como necessária ao desenvolvimento completo e harmonioso das crianças e dos adolescentes a necessidade de cuidados e um ambiente de afeto e de segurança moral e material, o que prioritariamente deve ocorrer na companhia e sob a responsabilidade dos pais. Mas, em circunstâncias excepcionais, a criança ou o adolescente podem ser confiados às chamadas famílias substitutas. A respeito da colocação de criança ou adolescente em família substituta, segundo os termos do Estatuto da Criança e do Adolescente, assinale a afirmativa correta.",
    "alts": [
      "O ECA disciplina procedimento específico para a colocação em família substituta de criança ou adolescente indígena, que requer, obrigatoriamente, a intervenção e oitiva de representantes de órgão federal responsável pela política indígena e de antropólogos.",
      "A criança ou adolescente será prévia e necessariamente ouvida pela equipe interprofissional no curso do processo, dispensando-se o consentimento da criança ou adolescente, que será substituído pelo parecer da equipe.",
      "A colocação da criança ou adolescente em família substituta, por ser de caráter provisório e precário, exime o guardião ou o tutor dos deveres de companhia e guarda, que poderão ser transferidos a terceiros.",
      "A guarda e a tutela são as únicas modalidades de colocação da criança ou adolescente em família substituta, que pode ser nacional ou estrangeira, sendo a adoção medida de colocação em família definitiva, não em família substituta."
    ],
    "certa": 0,
    "porque": "Na colocação em família substituta de criança ou adolescente indígena, é obrigatória a intervenção e oitiva de representantes do órgão federal responsável pela política indigenista, entre outros, e de antropólogos (ECA · Art. 28).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 44"
  },
  {
    "id": "real-fgv-oab14-q45",
    "leiId": "eca",
    "numero": "250",
    "ref": "ECA · Art. 250",
    "area": "Infância",
    "q": "O Hotel Botanic recebeu o casal de namorados Júlia e Matheus como hóspedes durante um feriado prolongado. Júlia tem 15 anos de idade e Matheus 18 anos, motivo pelo qual a adolescente foi admitida no estabelecimento, por estar acompanhada de uma pessoa maior de idade. Com base no caso apresentado, a partir do que dispõe o Estatuto da Criança e do Adolescente, assinale a opção correta.",
    "alts": [
      "Trata-se de infração penal, motivo pelo qual, sem prejuízo da pena de multa aplicada ao estabelecimento, o funcionário responsável pela admissão da adolescente está sujeito à responsabilidade criminal pessoal.",
      "Trata-se de prática cotidiana sem implicações administrativas ou criminais previstas na norma especial, uma vez que a adolescente estava acompanhada de pessoa maior de idade que se torna responsável por ela.",
      "Trata-se de infração administrativa, sujeitando-se à aplicação de pena de multa, a hospedagem de adolescente desacompanhado dos pais, responsáveis, ou sem autorização escrita desses ou da autoridade judiciária.",
      "Trata-se de infração administrativa e penal, sujeitando-se o estabelecimento, por determinação da autoridade judiciária, a imediato fechamento por até quinze dias."
    ],
    "certa": 2,
    "porque": "Hospedar adolescente desacompanhado dos pais ou responsável, ou sem autorização escrita desses ou da autoridade judiciária, em hotel ou congênere é infração administrativa punida com multa (ECA · Art. 250).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 45"
  },
  {
    "id": "real-fgv-oab14-q46",
    "leiId": "cdc",
    "numero": "14",
    "ref": "CDC · Art. 14",
    "area": "Consumidor",
    "q": "Um homem foi submetido a cirurgia para remoção de cálculos renais em hospital privado. A intervenção foi realizada por equipe médica não integrante dos quadros de funcionários do referido hospital, apesar de ter sido indicada por esse mesmo hospital. Durante o procedimento, houve perfuração do fígado do paciente, verificada somente três dias após a cirurgia, motivo pelo qual o homem teve que se submeter a novo procedimento cirúrgico, que lhe deixou uma grande cicatriz na região abdominal. O paciente ingressou com ação judicial em face do hospital, visando a indenização por danos morais e estéticos. Partindo dessa narrativa, assinale a opção correta.",
    "alts": [
      "O hospital responde objetivamente pelos danos morais e estéticos decorrentes do erro médico, tendo em vista que ele indicou a equipe médica.",
      "O hospital responderá pelos danos, mas de forma alternativa, não se acumulando os danos morais e estéticos, sob pena de enriquecimento ilícito do autor.",
      "O hospital não responderá pelos danos, uma vez que se trata de responsabilidade objetiva da equipe médica, sendo o hospital parte ilegítima na ação porque apenas prestou serviço de instalações e hospedagem do paciente.",
      "O hospital não responderá pelos danos, tendo em vista que não se aplica a norma consumerista à relação entre médico e paciente, mas, sim, o Código Civil, embora a responsabilidade civil dos profissionais liberais seja objetiva."
    ],
    "certa": 0,
    "porque": "O fornecedor de serviços responde, independentemente da existência de culpa, pela reparação dos danos causados aos consumidores por defeitos relativos à prestação dos serviços, inclusive o hospital que indicou a equipe médica (CDC · Art. 14).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 46"
  },
  {
    "id": "real-fgv-oab14-q47",
    "leiId": "cdc",
    "numero": "52",
    "ref": "CDC · Art. 52",
    "area": "Consumidor",
    "q": "O fornecimento de serviços e de produtos é atividade desenvolvida nas mais diversas modalidades, como ocorre nos serviços de crédito e financiamento, regidos pela norma especial consumerista, que atribuiu disciplina específica para a temática. A respeito do crédito ao consumidor, nos estritos termos do Código de Defesa do Consumidor, assinale a opção correta.",
    "alts": [
      "A informação prévia ao consumidor, a respeito de taxa efetiva de juros, é obrigatória, facultando-se a discriminação dos acréscimos legais, como os tributos e taxas de expediente.",
      "A liquidação antecipada do débito financiado comporta a devolução ou a redução proporcional de encargos, mas só terá cabimento se assim optar o consumidor no momento da contratação do serviço.",
      "As informações sobre o preço e a apresentação do serviço de crédito devem ser, obrigatoriamente, apresentadas em moeda corrente nacional.",
      "A pena moratória decorrente do inadimplemento da obrigação deve respeitar teto do valor da prestação inadimplida, não se podendo exigir do consumidor que suporte cumulativamente a incidência dos juros de mora."
    ],
    "certa": 2,
    "porque": "No fornecimento que envolva outorga de crédito ou financiamento, o fornecedor deve informar prévia e adequadamente o preço do produto ou serviço em moeda corrente nacional (CDC · Art. 52).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 47"
  },
  {
    "id": "real-fgv-oab14-q51",
    "leiId": "codigo-civil",
    "numero": "993",
    "ref": "CC · Art. 993",
    "area": "Empresarial",
    "q": "Mariana, Januária e Cristina decidiram constituir uma sociedade em conta de participação, sendo a primeira sócia ostensiva e as demais sócias participantes. Sobre o caso apresentado, de acordo com as disposições do Código Civil, assinale a opção correta.",
    "alts": [
      "É vedada a participação de mais de um sócio ostensivo na sociedade em conta de participação; logo, as demais sócias não poderão ter a qualidade de sócio ostensivo.",
      "As sócias participantes Januária e Cristina poderão fiscalizar a gestão dos negócios sociais pela sócia ostensiva Mariana.",
      "A sociedade em conta de participação deverá adotar como nome empresarial firma social, da qual deverá fazer parte a sócia ostensiva.",
      "A sociedade somente poderá existir se o contrato não estiver inscrito em qualquer registro, pois é uma sociedade não personificada."
    ],
    "certa": 1,
    "porque": "Na sociedade em conta de participação, o sócio participante tem o direito de fiscalizar a gestão dos negócios sociais pelo sócio ostensivo (CC · Art. 993).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 51"
  },
  {
    "id": "real-fgv-oab14-q52",
    "leiId": "falencias",
    "numero": "165",
    "ref": "Lei 11.101/2005 · Art. 165",
    "area": "Empresarial",
    "q": "Passa Sete Serviços Médicos S/A apresentou a seus credores plano de recuperação extrajudicial, que obteve a aprovação de mais de quatro quintos dos créditos de todas as classes por ele abrangidas. O plano estabeleceu a produção de efeitos anteriores à homologação judicial, exclusivamente, em relação à forma de pagamento dos credores signatários que a ele aderiram, alterando o valor dos créditos com deságio de 30% (trinta por cento). A companhia consultou seu advogado, que se pronunciou corretamente sobre o caso, da seguinte forma:",
    "alts": [
      "o plano não pode estabelecer a produção de efeitos anteriores à homologação, devendo o juiz indeferir sua homologação, permitindo, contudo, novo pedido, desde que sanada a irregularidade.",
      "o plano não pode estabelecer a produção de efeitos anteriores à homologação, devendo o juiz negar liminarmente sua homologação e decretar a falência.",
      "é lícito que o plano estabeleça a produção de efeitos anteriores à homologação, desde que exclusivamente em relação à modificação do valor ou da forma de pagamento dos credores signatários.",
      "é lícito que o plano estabeleça a produção de efeitos anteriores à homologação, desde que exclusivamente em relação à supressão da garantia ou sua substituição de bem objeto de garantia real."
    ],
    "certa": 2,
    "porque": "O plano de recuperação extrajudicial produz efeitos após a homologação judicial, mas é lícito estabelecer produção de efeitos anteriores à homologação exclusivamente em relação à modificação do valor ou da forma de pagamento dos credores signatários (Lei 11.101/2005 · Art. 165).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 52"
  },
  {
    "id": "real-fgv-oab14-q53",
    "leiId": "cpc",
    "numero": "179",
    "ref": "CPC · Art. 179",
    "area": "Processo",
    "q": "A respeito da participação do Ministério Público no Processo Civil, assinale a opção correta.",
    "alts": [
      "O Ministério Público tem a faculdade de intervir nas causas em que há interesses de incapazes.",
      "O Ministério Público, intervindo como fiscal da lei, terá vista dos autos depois das partes, sendo intimado de todos os atos do processo.",
      "O Ministério Público, quando for parte, não gozará de prazos diferenciados para interposição de recursos.",
      "O Ministério Público, intervindo como fiscal da lei, não pode requerer diligências com intuito de comprovar a verdade de fatos relevantes para a causa."
    ],
    "certa": 1,
    "porque": "Nos casos de intervenção como fiscal da ordem jurídica, o Ministério Público terá vista dos autos depois das partes, sendo intimado de todos os atos do processo (CPC · Art. 179).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 53"
  },
  {
    "id": "real-fgv-oab14-q56",
    "leiId": "cpc",
    "numero": "485",
    "ref": "CPC · Art. 485",
    "area": "Processo",
    "q": "Juliana e Marcos são casados sob o regime da comunhão parcial de bens. Entretanto, tornada impossível a vida em comum e diante da existência de filhos menores do casal, ingressam com ação de divórcio perante a Vara de Família e Sucessões competente para a apreciação do litígio. No curso da demanda judicial, um dos cônjuges vem a falecer. Considerando a hipótese narrada, assinale a opção correta.",
    "alts": [
      "O processo será extinto sem resolução do mérito, na forma do Art. 267, inciso IX, do Código de Processo Civil, pois, tratando-se de direito personalíssimo, a ação é intransmissível.",
      "O processo deverá ser suspenso pelo prazo de 30 (trinta) dias, de modo a criar oportunidade à sucessão processual do cônjuge falecido por seus herdeiros legítimos.",
      "Diante do falecimento de um dos cônjuges no curso da ação de divórcio, deverá o juiz efetuar o julgamento da lide no estado em que se encontra, acolhendo a pretensão autoral.",
      "Com o falecimento de uma das partes na ação de divórcio, resolve-se o processo sem resolução do mérito, operando-se o fenômeno processual da confusão entre o autor e réu, conforme Art. 267, X, do CPC."
    ],
    "certa": 0,
    "porque": "O juiz não resolverá o mérito em caso de morte da parte, se a ação for considerada intransmissível por disposição legal, como a ação de divórcio, direito personalíssimo (CPC · Art. 485; na prova, citado o art. 267, IX, do CPC/1973).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 56"
  },
  {
    "id": "real-fgv-oab14-q57",
    "leiId": "cpc",
    "numero": "432",
    "ref": "CPC · Art. 432",
    "area": "Processo",
    "q": "Lino ajuizou ação de cobrança pelo rito ordinário em face de Paulo, pleiteando o pagamento de R$ 100.000,00 (cem mil reais). Em contestação, Paulo alegou pagamento integral da dívida, juntando aos autos diversos recibos. Em resposta à peça de defesa, Lino arguiu a falsidade dos recibos apresentados por Paulo. Considerando as regras sobre a arguição de falsidade previstas no Código de Processo Civil, assinale a opção correta.",
    "alts": [
      "Lino poderia arguir o incidente de falsidade em qualquer tempo, bem como o grau de jurisdição, por não haver preclusão.",
      "No incidente de falsidade instaurado, Paulo será dispensado de intimação para se manifestar, uma vez que o procedimento não está submetido ao contraditório.",
      "Será dispensado o exame pericial dos recibos juntados aos autos se Paulo concordar em retirá-los e Lino não se opuser ao desentranhamento.",
      "O incidente de falsidade suscitado por Lino será processado em apenso aos autos principais, uma vez que o Código de Processo Civil expressamente determina aplicação subsidiária do procedimento estabelecido às exceções de impedimento e suspeição."
    ],
    "certa": 2,
    "porque": "Na arguição de falsidade de documento, não se procederá ao exame pericial se a parte que produziu o documento concordar em retirá-lo e a outra não se opuser (CPC · Art. 432).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 57"
  },
  {
    "id": "real-fgv-oab14-q59",
    "leiId": "codigo-eleitoral",
    "numero": "325",
    "ref": "Código Eleitoral · Art. 325",
    "area": "Constitucional",
    "q": "Jaime, candidato à prefeitura da cidade X, durante o horário de propaganda eleitoral em rede televisiva, proferiu as seguintes palavras: “O atual prefeito e candidato à reeleição, que se mostra defensor da família, posando com esposa e filhos para fotos, foi flagrado na semana passada entrando em um motel com uma prostituta! É esse tipo de governante que você quer?”. A partir do caso exposto, assinale a opção que indica o delito praticado por Jaime.",
    "alts": [
      "Difamação, previsto no Código Eleitoral.",
      "Difamação, previsto no Código Penal.",
      "Injúria, previsto no Código Eleitoral.",
      "Injúria, previsto no Código Penal."
    ],
    "certa": 0,
    "porque": "Difamar alguém, na propaganda eleitoral ou visando a fins de propaganda, imputando-lhe fato ofensivo à sua reputação é o crime de difamação previsto no Código Eleitoral (Código Eleitoral · Art. 325).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 59"
  },
  {
    "id": "real-fgv-oab14-q60",
    "leiId": "codigo-penal",
    "numero": "256",
    "ref": "CP · Art. 256",
    "area": "Penal",
    "q": "José, mestre de obras, foi contratado para realizar a reforma de um escritório no centro da cidade de Niterói. Durante a reforma, José, sem analisar a planta do edifício, derruba uma parede do escritório, com o intuito de unir duas salas contíguas. Dois dias após a derrubada da parede, o prédio desaba, e, no desabamento, morre uma pessoa que estava no local na hora da queda. A perícia consegue apurar que a queda foi provocada pela obra realizada por José, que não poderia derrubar a parede, pois esta seria estrutural no edifício. Diante dos fatos narrados, assinale a opção que indica a responsabilidade penal de José.",
    "alts": [
      "Desabamento doloso em concurso formal com o crime de homicídio doloso.",
      "Desabamento doloso em concurso material com o crime de homicídio culposo.",
      "Desabamento culposo, circunstanciado pela causa de aumento de pena em razão da morte culposa da vítima.",
      "Desabamento culposo, circunstanciado pela causa de aumento de pena em razão da morte dolosa da vítima."
    ],
    "certa": 2,
    "porque": "Causar desabamento culposo expondo a perigo a vida de outrem é crime culposo, com aumento de pena se do fato resulta morte (CP · Arts. 256 e 258).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 60"
  },
  {
    "id": "real-fgv-oab14-q61",
    "leiId": "codigo-penal",
    "numero": "13",
    "ref": "CP · Art. 13",
    "area": "Penal",
    "q": "Isadora, mãe da adolescente Larissa, de 12 anos de idade, saiu um pouco mais cedo do trabalho e, ao chegar à sua casa, da janela da sala, vê seu companheiro, Frederico, mantendo relações sexuais com sua filha no sofá. Chocada com a cena, não teve qualquer reação. Não tendo sido vista por ambos, Isadora decidiu, a partir de então, chegar à sua residência naquele mesmo horário e verificou que o fato se repetia por semanas. Isadora tinha efetiva ciência dos abusos perpetrados por Frederico, porém, muito apaixonada por ele, nada fez. Assim, Isadora, sabendo dos abusos cometidos por seu companheiro contra sua filha, deixa de agir para impedi-los. Nesse caso, é correto afirmar que o crime cometido por Isadora é",
    "alts": [
      "omissivo impróprio.",
      "omissivo próprio.",
      "comissivo.",
      "omissivo por comissão."
    ],
    "certa": 0,
    "porque": "A omissão é penalmente relevante quando o omitente devia e podia agir para evitar o resultado, como a mãe com obrigação de cuidado e vigilância sobre a filha, configurando crime omissivo impróprio (CP · Art. 13).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 61"
  },
  {
    "id": "real-fgv-oab14-q62",
    "leiId": "codigo-penal",
    "numero": "13",
    "ref": "CP · Art. 13",
    "area": "Penal",
    "q": "Wallace, hemofílico, foi atingido por um golpe de faca em uma região não letal do corpo. Júlio, autor da facada, que não tinha dolo de matar, mas sabia da condição de saúde específica de Wallace, sai da cena do crime sem desferir outros golpes, estando Wallace ainda vivo. No entanto, algumas horas depois, Wallace morre, pois, apesar de a lesão ser em local não letal, sua condição fisiológica agravou o seu estado de saúde. Acerca do estudo da relação de causalidade, assinale a opção correta.",
    "alts": [
      "O fato de Wallace ser hemofílico é uma causa relativamente independente preexistente, e Júlio não deve responder por homicídio culposo, mas, sim, por lesão corporal seguida de morte.",
      "O fato de Wallace ser hemofílico é uma causa absolutamente independente preexistente, e Júlio não deve responder por homicídio culposo, mas, sim, por lesão corporal seguida de morte.",
      "O fato de Wallace ser hemofílico é uma causa absolutamente independente concomitante, e Júlio deve responder por homicídio culposo.",
      "O fato de Wallace ser hemofílico é uma causa relativamente independente concomitante, e Júlio não deve responder pela lesão corporal seguida de morte, mas, sim, por homicídio culposo."
    ],
    "certa": 0,
    "porque": "A hemofilia é causa relativamente independente preexistente que não exclui a imputação, respondendo o agente, que não tinha dolo de matar, por lesão corporal seguida de morte (CP · Arts. 13 e 129).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 62"
  },
  {
    "id": "real-fgv-oab14-q63",
    "leiId": "constituicao-federal",
    "numero": "62",
    "ref": "CF/88 · Art. 62",
    "area": "Constitucional",
    "q": "O Presidente da República, diante da nova onda de protestos, decide, por meio de medida provisória, criar um novo tipo penal para coibir os atos de vandalismo. A medida provisória foi convertida em lei, sem impugnações. Com base nos dados fornecidos, assinale a opção correta.",
    "alts": [
      "Não há ofensa ao princípio da reserva legal na criação de tipos penais por meio de medida provisória, quando convertida em lei.",
      "Não há ofensa ao princípio da reserva legal na criação de tipos penais por meio de medida provisória, pois houve avaliação prévia do Congresso Nacional.",
      "Há ofensa ao princípio da reserva legal, pois não é possível a criação de tipos penais por meio de medida provisória.",
      "Há ofensa ao princípio da reserva legal, pois não cabe ao Presidente da República a iniciativa de lei em matéria penal."
    ],
    "certa": 2,
    "porque": "É vedada a edição de medidas provisórias sobre matéria relativa a direito penal, de modo que criar tipo penal por medida provisória ofende a reserva legal, ainda que convertida em lei (CF/88 · Art. 62).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 63"
  },
  {
    "id": "real-fgv-oab14-q64",
    "leiId": "codigo-penal",
    "numero": "21",
    "ref": "CP · Art. 21",
    "area": "Penal",
    "q": "Eslow, holandês e usuário de maconha, que nunca antes havia feito uma viagem internacional, veio ao Brasil para a Copa do Mundo. Assistindo ao jogo Holanda x Brasil decidiu, diante da tensão, fumar um cigarro de maconha nas arquibancadas do estádio. Imediatamente, os policiais militares de plantão o prenderam e o conduziram à Delegacia de Polícia. Diante do Delegado de Polícia, Eslow, completamente assustado, afirma que não sabia que no Brasil a utilização de pequena quantidade de maconha era proibida, pois, no seu país, é um habito assistir a jogos de futebol fumando maconha. Sobre a hipótese apresentada, assinale a opção que apresenta a principal tese defensiva.",
    "alts": [
      "Eslow está em erro de tipo essencial escusável, razão pela qual deve ser absolvido.",
      "Eslow está em erro de proibição direto inevitável, razão pela qual deve ser isento de pena.",
      "Eslow está em erro de tipo permissivo escusável, razão pela qual deve ser punido pelo crime culposo.",
      "Eslow está em erro de proibição, que importa em crime impossível, razão pela qual deve ser absolvido."
    ],
    "certa": 1,
    "porque": "O erro sobre a ilicitude do fato, se inevitável, isenta de pena; é a tese do erro de proibição direto inevitável de quem desconhecia a proibição no Brasil (CP · Art. 21).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 64"
  },
  {
    "id": "real-fgv-oab14-q65",
    "leiId": "cpp",
    "numero": "157",
    "ref": "CPP · Art. 157",
    "area": "Processo",
    "q": "O Delegado de Polícia, desconfiado de que Fabiano é o líder de uma quadrilha que realiza assaltos à mão armada na região, decide, com a sua equipe, realizar uma interceptação telefônica sem autorização judicial. Durante algumas semanas, escutaram diversas conversas, por meio das quais descobriram o local onde a res furtiva era armazenada para posterior revenda. Com essa informação, o Delegado de Polícia representou pela busca e apreensão a ser realizada na residência suspeita, sendo tal diligência autorizada pelo Juízo competente. Munidos do mandado de busca e apreensão, ingressam na residência encontrando diversos objetos fruto de roubo, como joias, celulares, documentos de identidade etc., tudo conforme indicou a interceptação telefônica. Assim, Fabiano foi conduzido à Delegacia, onde se registrou a ocorrência. Acerca do caso narrado, assinale a opção correta.",
    "alts": [
      "A realização da busca e apreensão é admissível, tendo em vista que houve autorização prévia do juízo competente, existindo justa causa para ajuizamento da ação penal.",
      "A realização da busca e apreensão é admissível, apesar da interceptação telefônica ter sido realizada sem autorização judicial, existindo justa causa para ajuizamento da ação penal.",
      "A realização da busca e apreensão não é admissível porque houve representação do Delegado de Polícia, não existindo justa causa para o ajuizamento da ação penal.",
      "A realização da busca e apreensão não é admissível, pois derivou de uma interceptação telefônica ilícita, aplicando-se a teoria dos frutos da árvore envenenada, não existindo justa causa para o ajuizamento da ação penal."
    ],
    "certa": 3,
    "porque": "São inadmissíveis as provas ilícitas e as derivadas das ilícitas, como a busca e apreensão derivada de interceptação telefônica sem autorização judicial, pela teoria dos frutos da árvore envenenada (CPP · Art. 157).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 65"
  },
  {
    "id": "real-fgv-oab14-q66",
    "leiId": "cpp",
    "numero": "621",
    "ref": "CPP · Art. 621",
    "area": "Processo",
    "q": "Eduardo foi denunciado pelo crime de estupro de vulnerável. Durante a instrução, negou a autoria do crime, afirmando estar, na época dos fatos, no município “C”, distante dois quilômetros do local dos fatos. Como a afirmativa não foi corroborada por outros elementos de convicção, o Juiz entendeu que a palavra da vítima deveria ser considerada, condenando Eduardo. A defesa recorreu, mas após longo debate nos Tribunais Superiores, a decisão transitou em julgado desfavoravelmente ao réu. Eduardo dirigiu-se, então, ao município “C”, em busca de provas que pudessem apontar a sua inocência, e, depois de muito procurar, conseguiu as filmagens de um estabelecimento comercial, que estavam esquecidas em um galpão velho. Nas filmagens, Eduardo aparece comprando lanche em uma padaria. Com a prova em mãos, procura seu advogado. Assinale a opção que apresenta a providência a ser adotada pelo advogado de Eduardo.",
    "alts": [
      "O advogado deve ingressar com agravo em execução, pois Eduardo descobriu uma prova que atesta a sua inocência de forma inconteste.",
      "O advogado deve ingressar com revisão criminal, pois Eduardo descobriu uma prova que atesta a sua inocência de forma inconteste.",
      "O advogado deve ingressar com reclamação constitucional, pois Eduardo descobriu uma prova que atesta a sua inocência de forma inconteste.",
      "O advogado deve ingressar com ação de habeas corpus, pois Eduardo descobriu uma prova que atesta a sua inocência de forma inconteste."
    ],
    "certa": 1,
    "porque": "A revisão criminal é admitida quando, após a sentença transitada em julgado, se descobrirem novas provas de inocência do condenado (CPP · Art. 621).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 66"
  },
  {
    "id": "real-fgv-oab14-q67",
    "leiId": "cpp",
    "numero": "384",
    "ref": "CPP · Art. 384",
    "area": "Processo",
    "q": "Wilson está sendo regularmente processado pela prática do crime de furto. Durante a instrução criminal, entretanto, as testemunhas foram uníssonas ao afirmar que, para a subtração, Wilson utilizou-se de grave ameaça, exercida por meio de uma faca. A partir do caso narrado, assinale a opção correta.",
    "alts": [
      "A hipótese é de emendatio libelli e o juiz deve absolver o réu relativamente ao crime que lhe foi imputado.",
      "Não haverá necessidade de aditamento da inicial acusatória, haja vista o fato de que as alegações finais orais acontecem após a oitiva das testemunhas e, com isso, respeitam-se os princípios do contraditório e da ampla defesa.",
      "A hipótese é de mutatio libelli e, nos termos da lei, o Ministério Público deverá fazer o respectivo aditamento.",
      "Caso o magistrado entenda que deve ocorrer o aditamento da inicial acusatória, se o promotor de justiça e, recusar-se a fazê-lo, o juiz estará obrigado a absolver o réu da imputação que lhe foi originalmente atribuída."
    ],
    "certa": 2,
    "porque": "Se, encerrada a instrução, couber nova definição jurídica do fato em consequência de elemento não contido na acusação, como a grave ameaça que transforma furto em roubo, o Ministério Público deverá aditar a denúncia, na hipótese de mutatio libelli (CPP · Art. 384).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 67"
  },
  {
    "id": "real-fgv-oab14-q69",
    "leiId": "cpp",
    "numero": "48",
    "ref": "CPP · Art. 48",
    "area": "Processo",
    "q": "Fábio, vítima de calúnia realizada por Renato e Abel, decide mover ação penal privada em face de ambos. Após o ajuizamento da ação, os autos são encaminhados ao Ministério Público, pois Fábio pretende desistir da ação penal privada movida apenas em face de Renato para prosseguir em face de Abel. Diante dos fatos narrados, assinale a opção correta.",
    "alts": [
      "A ação penal privada é divisível; logo, Fábio poderá desistir da ação penal apenas em face de Renato.",
      "A ação penal privada é indivisível; logo, Fábio não poderá desistir da ação penal apenas em face de Renato.",
      "A ação penal privada é obrigatória, por conta do princípio da obrigatoriedade da ação penal.",
      "A ação penal privada é indisponível; logo, Fábio não poderá desistir da ação penal apenas em face de Renato."
    ],
    "certa": 1,
    "porque": "A queixa contra qualquer dos autores do crime obrigará ao processo de todos, e o Ministério Público velará pela indivisibilidade da ação penal privada, de modo que não é possível desistir apenas em face de um dos querelados (CPP · Art. 48).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 69"
  },
  {
    "id": "real-fgv-oab14-q70",
    "leiId": "clt",
    "numero": "67",
    "ref": "CLT · Art. 67",
    "area": "Trabalho",
    "q": "Jefferson é balconista numa loja e, por determinação do empregador e necessidade do serviço, precisou trabalhar 8 horas em um domingo. Agora Jefferson fará, na mesma semana, a compensação dessas horas. Sobre essa situação, assinale a opção correta.",
    "alts": [
      "Uma vez que as horas foram prestadas no dia de domingo, a compensação deverá ser feita em dobro, ou seja, em 16 horas.",
      "Por imposição legal, as horas devidas devem ser compensadas e pagas ao trabalhador, com acréscimo de 100%, em função do seu sacrifício.",
      "A compensação deve ser feita pela hora simples (8 horas), pois não deve ser confundida com o pagamento, que, no caso, receberia acréscimo de 100%.",
      "Se a empresa estivesse em dificuldade financeira e não quisesse realizar a compensação, poderia criar um banco de horas extras diretamente com o empregado, e lançar nelas as horas extraordinárias."
    ],
    "certa": 2,
    "porque": "É assegurado a todo empregado descanso semanal de 24 horas consecutivas, que deve coincidir com o domingo salvo necessidade do serviço; compensado o domingo trabalhado em outro dia da semana, a compensação é pela hora simples, sem o acréscimo do pagamento sem compensação (CLT · Art. 67).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 70"
  },
  {
    "id": "real-fgv-oab14-q71",
    "leiId": "constituicao-federal",
    "numero": "37",
    "ref": "CF/88 · Art. 37",
    "area": "Trabalho",
    "q": "Em 2012, Maria Júlia foi contratada como estagiária de direito em uma empresa pública federal, que explora atividade bancária. Sua tarefa consistia em permanecer parte do tempo em um caixa para receber o pagamento de contas de água, luz e telefone e, na outra parte, no auxílio de pessoas com dificuldade no uso dos caixas eletrônicos. Com base na hipótese, assinale a opção correta.",
    "alts": [
      "Trata-se de estágio desvirtuado que, assim, gerará como consequência o reconhecimento do vínculo empregatício com a empresa, com anotação da CTPS e pagamento de todos os direitos devidos.",
      "Diante da situação, o Juiz do Trabalho poderá determinar que o administrador responsável pelo desvirtuamento do estágio pague diretamente uma indenização a Maria Júlia, haja vista o princípio constitucional da moralidade.",
      "Não há desvirtuamento de estágio porque, tratando-se a concedente de uma instituição bancária, a atividade de recebimento de contas e auxílio a clientes está inserida na atividade do estagiário.",
      "Não é possível o reconhecimento do vínculo empregatício, haja vista a natureza jurídica daquele que concedeu o estágio, que exige a prévia aprovação em concurso público."
    ],
    "certa": 3,
    "porque": "A investidura em cargo ou emprego público depende de aprovação prévia em concurso público, de modo que o desvirtuamento de estágio em empresa pública não gera reconhecimento de vínculo empregatício sem concurso (CF/88 · Art. 37).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 71"
  },
  {
    "id": "real-fgv-oab14-q73",
    "leiId": "constituicao-federal",
    "numero": "37",
    "ref": "CF/88 · Art. 37",
    "area": "Trabalho",
    "q": "O novo prefeito de Tribobó do Oeste decidiu contratar quatro coveiros para o cemitério público da cidade, o que fez diretamente pelo regime celetista, sem a realização de concurso público. Após um ano de trabalho, os coveiros foram dispensados e ajuizaram reclamação trabalhista, postulando férias vencidas mais 1/3, aviso prévio, 13º salário e depósitos do FGTS, já que sempre receberam os salários em dia. Assinale a opção que contempla a(s) verba(s) de direito a que os coveiros efetivamente fazem jus.",
    "alts": [
      "Todas as verbas indicadas, pois decorrem do contrato de trabalho celetista.",
      "Aviso prévio, 13º salário e FGTS, por terem efetivo cunho rescisório.",
      "Apenas os depósitos de FGTS.",
      "Apenas os depósitos de FGTS e férias vencidas mais 1/3, por ter o FGTS natureza salarial e as férias serem direito adquirido pelo ano trabalhado."
    ],
    "certa": 2,
    "porque": "A contratação de servidores sem concurso público viola a exigência constitucional de aprovação prévia em concurso, e os coveiros fazem jus apenas aos depósitos do FGTS pelo período trabalhado (CF/88 · Art. 37).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 73"
  },
  {
    "id": "real-fgv-oab14-q76",
    "leiId": "clt",
    "numero": "844",
    "ref": "CLT · Art. 844",
    "area": "Trabalho",
    "q": "Determinada audiência, designada para as 10h, só teve início às 12h, ocasião em que o preposto e o advogado da empresa já tinham se ausentado. A pauta de audiências fora pontualmente iniciada pelo juiz; porém, a complexidade de processos e depoimentos gerou atrasos substanciais. A partir da situação sugerida, assinale a opção correta.",
    "alts": [
      "Não haverá a revelia, pois o atraso do juiz está limitado a 15 minutos, podendo as parte se retirar.",
      "Diante do atraso, o juiz deverá adiar a audiência, já que a parte ré está ausente, mas se fez presente no horário inicial.",
      "O juiz deverá aguardar a parte ausente por 15 minutos, pelo princípio da reciprocidade.",
      "A audiência deverá ser realizada normalmente, cabendo a aplicação da revelia e confissão à parte ré."
    ],
    "certa": 3,
    "porque": "O não comparecimento do reclamado à audiência importa revelia, além de confissão quanto à matéria de fato, ainda que a audiência tenha começado com atraso por complexidade da pauta pontualmente iniciada (CLT · Art. 844).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 76"
  },
  {
    "id": "real-fgv-oab14-q77",
    "leiId": "clt",
    "numero": "896",
    "ref": "CLT · Art. 896",
    "area": "Trabalho",
    "q": "Em ação que tramitou sob o procedimento sumaríssimo, o juiz decidiu determinado pedido de forma contrária ao disposto em orientação jurisprudencial do TST. Em sede de recurso ordinário, com o mesmo fundamento, o TRT manteve a decisão de primeiro grau. Diante disso, a parte entendeu por bem interpor recurso de revista. A partir do caso apresentado, assinale a opção correta.",
    "alts": [
      "O recurso de revista não deverá ser admitido, pois o fundamento da decisão não é contrário à Constituição Federal ou à Súmula do TST.",
      "É cabível o recurso, pois a decisão é contrária ao entendimento do TST.",
      "O recurso de revista é incabível no procedimento sumaríssimo. Logo, não deverá ser admitido.",
      "Deverá ser admitido o recurso de revista, em razão do princípio do duplo grau de jurisdição obrigatório."
    ],
    "certa": 0,
    "porque": "Nas causas sujeitas ao procedimento sumaríssimo, somente será admitido recurso de revista por contrariedade a súmula do TST ou a súmula vinculante do STF e por violação direta da Constituição Federal, não bastando contrariedade a orientação jurisprudencial (CLT · Art. 896).",
    "origem": "real",
    "fonte": "FGV · OAB 14º Exame · Questão 77"
  },
];
