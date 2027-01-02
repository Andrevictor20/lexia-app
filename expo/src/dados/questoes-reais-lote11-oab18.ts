// Questões REAIS de prova oficial pública — LOTE 11 (2027-01-02):
// FGV, Exame de Ordem Unificado OAB 18º (XVIII, 29/11/2015),
// 1ª fase, Tipo 1 (Branca).
// Caderno e gabaritos preliminares oficiais (s.oab.org.br):
// 18 caderno Tipo 1
// https://s.oab.org.br/arquivos/2019/10/823d2784-02fa-4ebb-a969-dc08122640f5.pdf
// 18 gabaritos preliminares
// https://s.oab.org.br/arquivos/2019/10/daf7cc4c-dff7-48f4-b768-eec3dcf93567.pdf
// Hashes SHA-256 conferidos na coleta:
// 18 caderno  ddb24aa0e7fcf71931c305449937cd9ec20366be9d8d30b6141fb63ef961c95c
// 18 gabarito 9e8ba125aa2d5a10d089bfa2c5449fdc5bfc828d41a0c621150cc49d846ea1e8
// Nota sobre o gabarito: não foi localizado gabarito
// definitivo separado nem comunicado oficial do XVIII
// Exame no s.oab.org.br; o gabarito usado é o preliminar
// oficial. A ausência de anulações foi conferida em fonte
// secundária (Lauda OAB, questões anuladas por exame, que
// registra o XVIII com comunicado e nenhuma anulada;
// histórico de anulações do Prova da Ordem, que registra
// nenhuma questão anulada no XVIII), de modo que nenhuma
// questão foi excluída por anulação. É, portanto,
// preliminar sem anulações localizadas, não gabarito
// definitivo rotulado como tal. "certa" é o índice da
// letra do gabarito preliminar do Tipo 1
// (A=0, B=1, C=2, D=3).
// Examinadas 80; entraram 58 ligadas a artigo existente do
// pacote (31 leis).
// Fora: 22 — nenhuma anulada localizada, 2 de Filosofia
// (questões 11 e 12) e 20 sem artigo claro no pacote ou
// com resposta não sustentada hoje (questões 1, 5 e 9: só
// Código de Ética e Disciplina sem âncora clara no EAOAB;
// questão 14: pressupostos do controle de
// constitucionalidade, doutrina sem artigo único claro;
// questão 20: Convenção Americana sobre Direitos Humanos,
// liberdade de expressão e censura prévia; questão 22:
// Caso Damião Ximenes e Corte Interamericana de Direitos
// Humanos, Convenção Americana; questão 29: sanções de
// improbidade de oito a dez anos em 2015, cuja resposta
// não é sustentada pela redação atual do art. 12 da Lei
// 8.429/1992 no pacote; questão 32: duração de contrato
// de serviços continuados limitada a sessenta meses, Lei
// 8.666/1993, cuja resposta não é sustentada pela Lei
// 14.133/2021 do pacote; questão 33: dispensa de
// licitação para organização social, Lei 8.666/1993 fora
// do pacote; questão 34: caducidade de concessão de
// serviço público, Lei 8.987/1995; questão 36: Áreas de
// Preservação Permanente, Lei 12.651/2012; questão 48:
// cheque com cruzamento especial, Lei 7.357/1985;
// questão 49: duplicata de prestação de serviços, Lei
// 5.474/1968; questão 50: franquia empresarial, Lei
// 8.955/1994; questão 68: interceptação telefônica em
// crime punido com detenção, Lei 9.296/1996; questão 69:
// ação penal do estupro condicionada à representação em
// 2015, cuja resposta não é sustentada pela redação
// atual do art. 225 do CP no pacote; questão 70: multa
// por descumprimento de cláusula normativa, Súmula 384 do
// TST sem artigo único claro no pacote; questão 73:
// vigilante de banco e categoria profissional, Súmula 257
// do TST sem artigo único claro no pacote; questão 74:
// alteração de regulamento interno da empresa, Súmula 51
// do TST sem artigo único claro no pacote; questão 80:
// exceção de incompetência com manifestação em 24 horas
// em 2015, cuja resposta não é sustentada pela redação
// atual do art. 800 da CLT no pacote).
// Licença/uso: questão de exame público com fonte citada, tese do
// ato oficial (Lei 9.610/1998, art. 8º, IV); nenhuma licença da
// FGV/OAB foi concedida nem é alegada — uso comercial em app pago
// pede confirmação de advogado (ver ATRIBUICOES.md). Enunciado e
// alternativas são os da prova; o "porque" é da Lexia, ligado ao
// artigo do pacote. Alternativas são embaralhadas na exibição.
// Integração em questoes.ts é do coordenador (este arquivo ainda
// não é importado).
import type { Questao } from "./questoes.ts";

export const QUESTOES_REAIS_LOTE11_OAB18: Questao[] = [
  {
    "id": "real-fgv-oab18-q2",
    "leiId": "estatuto-advocacia",
    "numero": "7",
    "ref": "EAOAB · Art. 7º",
    "area": "Processo",
    "q": "Os advogados criminalistas X e Y atuavam em diversas ações penais e inquéritos em favor de um grupo de pessoas acusadas de pertencer a determinada organização criminosa, supostamente destinada ao tráfico de drogas. Ao perceber que não havia outros meios disponíveis para a obtenção de provas contra os investigados, o juiz, no âmbito de um dos inquéritos instaurados para investigar o grupo, atendendo à representação da autoridade policial e considerando manifestação favorável do Ministério Público, determinou o afastamento do sigilo telefônico dos advogados constituídos nos autos dos aludidos procedimentos, embora não houvesse indícios da prática de crimes por estes últimos. As conversas entre os investigados e seus advogados, bem como aquelas havidas entre os advogados X e Y, foram posteriormente usadas para fundamentar a denúncia oferecida contra seus clientes. Considerando-se a hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "A prova é lícita, pois não havia outro meio disponível para a obtenção de provas.",
      "A prova é lícita, pois tratava-se de investigação de prática de crime cometido no âmbito de organização criminosa.",
      "Considerando que não havia outro meio disponível para a obtenção de provas, bem como que se tratava de investigação de prática de crime cometido no âmbito de organização criminosa, é ilícita a prova obtida a partir dos diálogos havidos entre os advogados e seus clientes. É, no entanto, lícita a prova obtida a partir dos diálogos havidos entre os advogados X e Y.",
      "A prova é ilícita, uma vez que as comunicações telefônicas do advogado são invioláveis quando disserem respeito ao exercício da profissão, bem como se não houver indícios da prática de crime pelo advogado."
    ],
    "certa": 3,
    "porque": "É direito do advogado a inviolabilidade de suas comunicações telefônicas relativas ao exercício da advocacia, sendo ilícita a prova obtida sem indícios de crime do próprio advogado (EAOAB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 2"
  },
  {
    "id": "real-fgv-oab18-q3",
    "leiId": "estatuto-advocacia",
    "numero": "34",
    "ref": "EAOAB · Art. 34",
    "area": "Processo",
    "q": "A advogada Ana retirou de cartório os autos de determinado processo de conhecimento em que representava a parte ré, para apresentar contestação. Protocolou a petição tempestivamente, mas deixou de devolver os autos em seguida por esquecimento, só o fazendo após ficar pouco mais de um mês com os autos em seu poder. Ao perceber que Ana não devolvera os autos imediatamente após cumprir o prazo, o magistrado exarou despacho pelo qual a advogada foi proibida de retirar novamente os autos do cartório em carga, até o final do processo. Nos termos do Estatuto da Advocacia, deve-se assentar quanto à sanção disciplinar que",
    "alts": [
      "não se aplica porque Ana não chegou a ser intimada a devolver os autos.",
      "não se aplica porque Ana ficou menos de três meses com os autos em seu poder.",
      "aplica-se porque Ana reteve abusivamente os autos em seu poder.",
      "aplica-se porque Ana não poderia ter retirado os autos de cartório para cumprir o prazo assinalado para contestação."
    ],
    "certa": 0,
    "porque": "Reter autos só é infração disciplinar quando a retenção é abusiva; sem intimação para devolver, não se configura o abuso punível (EAOAB · Art. 34).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 3"
  },
  {
    "id": "real-fgv-oab18-q4",
    "leiId": "estatuto-advocacia",
    "numero": "9",
    "ref": "EAOAB · Art. 9º",
    "area": "Processo",
    "q": "Fernanda, estudante do 8º período de Direito, requereu inscrição junto à Seccional da OAB do estado onde reside. A inscrição foi indeferida, em razão de Fernanda ser serventuária do Tribunal de Justiça do estado. Fernanda recorreu da decisão, alegando que preenche todos os requisitos exigidos em lei para a inscrição de estagiário e que o exercício de cargo incompatível com a advocacia não impede a inscrição do estudante de Direito como estagiário. Merece ser revista a decisão que indeferiu a inscrição de estagiário de Fernanda?",
    "alts": [
      "Sim, pois Fernanda exerce cargo incompatível com a advocacia e não com a realização de estágio.",
      "Não, pois as incompatibilidades previstas em lei para o exercício da advocacia também devem ser observadas quando do requerimento de inscrição de estagiário.",
      "Sim, pois o cargo de serventuário do Tribunal de Justiça não é incompatível com a advocacia, menos ainda com a realização de estágio.",
      "Não, pois apenas estudantes do último período do curso de Direito podem requerer inscrição como estagiários."
    ],
    "certa": 1,
    "porque": "Quem exerce atividade incompatível com a advocacia pode frequentar o estágio para aprendizagem, mas é vedada a sua inscrição como estagiário na OAB (EAOAB · Art. 9º).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 4"
  },
  {
    "id": "real-fgv-oab18-q6",
    "leiId": "estatuto-advocacia",
    "numero": "72",
    "ref": "EAOAB · Art. 72",
    "area": "Processo",
    "q": "O Presidente de determinada Seccional da OAB recebeu representação contra advogado que nela era inscrito por meio de missiva anônima, que narrava grave infração disciplinar. Considerando a via eleita para a apresentação da representação, foi determinado o arquivamento do expediente, sem instauração de processo disciplinar. Pouco tempo depois, foi publicada matéria jornalística sobre investigação realizada pela Polícia Federal que tinha como objeto a mesma infração disciplinar que havia sido narrada na missiva anônima e indicando o nome do investigado naquele procedimento inquisitorial. Com base na reportagem, foi determinada, pelo Presidente da Seccional, a instauração de processo disciplinar. Sobre o procedimento adotado pelo Presidente da Seccional em questão, assinale a afirmativa correta.",
    "alts": [
      "Deveria ter instaurado processo disciplinar quando recebeu a missiva anônima.",
      "Não poderia ter instaurado processo disciplinar em nenhuma das oportunidades.",
      "Deveria ter instaurado processo disciplinar em qualquer uma das oportunidades.",
      "Poderia ter instaurado processo disciplinar a partir da publicação da matéria jornalística."
    ],
    "certa": 3,
    "porque": "O processo disciplinar instaura-se de ofício ou mediante representação, de modo que a notícia jornalística da infração pode fundamentar a instauração de ofício pelo Presidente da Seccional (EAOAB · Art. 72).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 6"
  },
  {
    "id": "real-fgv-oab18-q7",
    "leiId": "estatuto-advocacia",
    "numero": "15",
    "ref": "EAOAB · Art. 15",
    "area": "Processo",
    "q": "Os advogados Márcio, Bruno e Jorge, inscritos nas Seccionais do Paraná e de Santa Catarina da Ordem dos Advogados resolveram constituir determinada sociedade civil de advogados, para atuação na área tributária. A sede da sociedade estava localizada em Curitiba. Como os três sócios estavam inscritos na Seccional de Santa Catarina, eles requereram o registro da sociedade também nessa Seccional. Márcio, por outro lado, já fazendo parte da sociedade com Bruno e Jorge, requereu, juntamente com seu irmão, igualmente advogado, o registro de outra sociedade de advogados também na Seccional do Paraná, esta com especialização na área tributária. As sociedades não são filiais. Sobre a hipótese descrita é correto afirmar que a sociedade de advogados de Márcio, Bruno e Jorge",
    "alts": [
      "não poderá ser registrada na seccional de Santa Catarina, pois apenas tem sede na Seccional do Paraná. Márcio não poderá requerer inscrição em outra sociedade de advogados no Paraná.",
      "não poderá ser registrada na seccional de Santa Catarina, pois apenas tem sede na Seccional do Paraná. Márcio poderá requerer inscrição em outra sociedade de advogados no Paraná.",
      "poderá ser registrada na seccional de Santa Catarina, pois os três advogados que dela fazem parte estão inscritos na Seccional em questão. Márcio não poderá requerer inscrição em outra sociedade de advogados no Paraná.",
      "poderá ser registrada na seccional de Santa Catarina, pois os três advogados que dela fazem parte estão inscritos na Seccional em questão. Márcio poderá requerer inscrição em outra sociedade de advogados no Paraná."
    ],
    "certa": 0,
    "porque": "A sociedade de advogados adquire personalidade jurídica com o registro na Seccional da sede, e nenhum advogado pode integrar mais de uma sociedade com sede ou filial na mesma área territorial do Conselho Seccional (EAOAB · Art. 15).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 7"
  },
  {
    "id": "real-fgv-oab18-q8",
    "leiId": "estatuto-advocacia",
    "numero": "17",
    "ref": "EAOAB · Art. 17",
    "area": "Processo",
    "q": "Gabriela é sócia de uma sociedade de advogados, tendo, no exercício de suas atividades profissionais, representado judicialmente Júlia. Entretanto, Gabriela, agindo com culpa, deixou de praticar ato imprescindível à defesa de Júlia em processo judicial, acarretando-lhe danos materiais e morais. Em uma eventual demanda proposta por Júlia, a fim de ver ressarcidos os danos sofridos, deve-se considerar que",
    "alts": [
      "Gabriela e a sociedade de advogados não podem ser responsabilizadas civilmente pelos danos, pois, no exercício profissional, o advogado apenas responde pelos atos que pratica mediante dolo, compreendido por meio do binômio consciência e vontade.",
      "a sociedade de advogados não pode ser responsabilizada civilmente pelos atos ou omissões praticados pessoalmente por Gabriela. Assim, apenas a advogada responderá pela sua omissão decorrente de culpa, no âmbito da responsabilidade civil e disciplinar.",
      "Gabriela e a sociedade de advogados responderão civilmente pela omissão decorrente de culpa, sem prejuízo da responsabilidade disciplinar da advogada, cuidando-se de hipótese de responsabilidade civil solidária entre ambas.",
      "Gabriela e a sociedade de advogados podem ser responsabilizadas civilmente pela omissão decorrente de culpa. A responsabilidade civil de Gabriela será subsidiária à da sociedade e ilimitada pelos danos causados, sem prejuízo de sua responsabilidade disciplinar."
    ],
    "certa": 3,
    "porque": "Além da sociedade, o sócio responde subsidiária e ilimitadamente pelos danos causados aos clientes por ação ou omissão no exercício da advocacia, sem prejuízo da responsabilidade disciplinar (EAOAB · Art. 17).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 8"
  },
  {
    "id": "real-fgv-oab18-q10",
    "leiId": "estatuto-advocacia",
    "numero": "7",
    "ref": "EAOAB · Art. 7º",
    "area": "Processo",
    "q": "Alice, advogada, em audiência judicial, dirigiu a palavra de maneira ríspida a certa testemunha e ao magistrado, tendo este entendido que houve a prática dos crimes de injúria e desacato, respectivamente. Por isso, o juiz determinou a extração de cópias da ata e remessa à Promotoria de Justiça com atribuição para investigação penal da comarca. Considerando a situação narrada, a disciplina do Estatuto da OAB e o entendimento do Supremo Tribunal Federal, sobre as manifestações de Alice, proferidas no exercício de sua atividade profissional, é correto afirmar que",
    "alts": [
      "podem configurar injúria e desacato puníveis, pois o Supremo Tribunal Federal declarou inconstitucional a imunidade profissional prevista no Art. 7º, § 2º, do Estatuto da OAB, já que a Constituição Federal consagra a incolumidade da honra e imagem.",
      "não podem constituir injúria ou desacato puníveis. Isso porque o advogado tem imunidade profissional, nos termos do Art. 7º, § 2º, do Estatuto da OAB, cuja integral constitucionalidade foi declarada pelo Supremo Tribunal Federal.",
      "não podem constituir injúria, mas podem configurar desacato punível. Isso porque o advogado tem imunidade profissional, nos termos do Art. 7º, § 2º, do Estatuto da OAB, mas esta, de acordo com o Supremo Tribunal Federal, não compreende o desacato, sob pena de conflitar com a autoridade do magistrado na condução da atividade jurisdicional.",
      "não podem constituir injúria ou desacato puníveis, mas podem caracterizar crime de desobediência. Isso porque o advogado tem imunidade profissional, nos termos do Art. 7º, § 2º, do Estatuto da OAB, cuja constitucionalidade foi declarada pelo Supremo Tribunal Federal, com a ressalva ao delito de desobediência, a fim de não conflitar com a autoridade do magistrado na condução da atividade jurisdicional."
    ],
    "certa": 2,
    "porque": "O advogado tem imunidade profissional pelas manifestações no exercício da atividade, que não constituem injúria punível, mas, segundo o STF, a imunidade não compreende o desacato ao magistrado (EAOAB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 10"
  },
  {
    "id": "real-fgv-oab18-q13",
    "leiId": "constituicao-federal",
    "numero": "102",
    "ref": "CF/88 · Art. 102",
    "area": "Constitucional",
    "q": "A Lei Z, elaborada recentemente pelo Poder Legislativo do Município M, foi promulgada e passou a produzir seus efeitos regulares após a Câmara Municipal ter derrubado o veto aposto pelo Prefeito. A peculiaridade é que o conteúdo da lei é praticamente idêntico ao de outras leis que foram editadas em milhares de outros Municípios, o que lhe atribui inegável relevância. Inconformado com a derrubada do veto, o Prefeito do Município M, partindo da premissa de que a Lei Z possui diversas normas violadoras da ordem constitucional federal, pretende que sua inconstitucionalidade seja submetida à apreciação do Supremo Tribunal Federal. A partir das informações acima, assinale a opção que se encontra em consonância com o sistema de controle de constitucionalidade adotado no Brasil.",
    "alts": [
      "O Prefeito do Município M, como agente legitimado pela Constituição Federal, está habilitado a propor arguição de descumprimento de preceito fundamental questionando a constitucionalidade dos dispositivos que entende violadores da ordem constitucional federal.",
      "A temática pode ser objeto de ação direta de inconstitucionalidade ou de arguição de descumprimento de preceito fundamental, se proposta por qualquer um dos legitimados pelo Art. 103 da Constituição Federal.",
      "A Lei Z não poderá ser objeto de ação, pela via concentrada, perante o Supremo Tribunal Federal, já que, de acordo com o sistema de controle de constitucionalidade adotado no Brasil, atos normativos municipais só podem ser objeto de controle, caso se utilize como paradigma de confronto a Constituição Federal, pela via difusa.",
      "Os dispositivos normativos da Lei Z, sem desconsiderar a possibilidade de ser realizado o controle incidental pela via difusa, podem ser objeto de controle por via de arguição de descumprimento de preceito fundamental, se proposta por qualquer um dos legitimados pelo Art. 103 da Constituição Federal."
    ],
    "certa": 3,
    "porque": "Lei municipal contrária à Constituição pode ser objeto de arguição de descumprimento de preceito fundamental perante o STF, proposta por legitimado do art. 103, sem afastar o controle difuso (CF/88 · Art. 102).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 13"
  },
  {
    "id": "real-fgv-oab18-q15",
    "leiId": "constituicao-federal",
    "numero": "81",
    "ref": "CF/88 · Art. 81",
    "area": "Constitucional",
    "q": "Ao proferir um discurso em sua cidade natal, José, deputado federal pelo Estado E, afirma, de forma contundente, que um país democrático tem por regra inviolável escolher o chefe do Poder Executivo por meio de eleições diretas. Complementa sua fala afirmando que o Brasil poderia ser considerado um país democrático, já que a Constituição Cidadã de 1988 não prevê eleição de Presidente pela via indireta. Segundo a Constituição da República, o deputado está",
    "alts": [
      "equivocado, pois há previsão de eleição indireta somente na eventualidade de vacância do cargo de Presidente da República nos últimos seis meses do seu mandato.",
      "correto, pois, sendo o voto direto cláusula pétrea prevista na Constituição, não pode haver situação constitucional que possibilite o uso do voto indireto.",
      "equivocado, pois há previsão de eleição indireta no caso de vacância dos cargos de Presidente e Vice-presidente da República nos últimos dois anos do mandato.",
      "correto, pois não há previsão de eleição indireta em caso de vacância, já que o cargo de Presidente da República viria a ser ocupado pelo Presidente da Câmara dos Deputados."
    ],
    "certa": 2,
    "porque": "Vagando os cargos de Presidente e Vice-Presidente nos últimos dois anos do mandato, a eleição para o período restante é feita pelo Congresso Nacional, ou seja, indireta (CF/88 · Art. 81).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 15"
  },
  {
    "id": "real-fgv-oab18-q16",
    "leiId": "constituicao-federal",
    "numero": "243",
    "ref": "CF/88 · Art. 243",
    "area": "Constitucional",
    "q": "Luiz é proprietário de uma grande fazenda localizada na zona rural do Estado X. Lá, cultiva café de excelente qualidade – e com grande produtividade – para fins de exportação. Porém, uma fiscalização realizada por agentes do Ministério do Trabalho e do Emprego constatou a exploração de mão de obra escrava. Independentemente das sanções previstas em lei, caso tal prática seja devidamente comprovada, de forma definitiva, pelos órgãos jurisdicionais competentes, a Constituição Federal dispõe que",
    "alts": [
      "a propriedade deve ser objeto de desapropriação, respeitado o direito à justa e prévia indenização a que faz jus o proprietário.",
      "a propriedade deve ser objeto de expropriação, sem qualquer indenização, e, no caso em tela, destinada à reforma agrária.",
      "o direito de propriedade de Luiz deve ser respeitado, tendo em vista serem as terras em comento produtivas.",
      "o direito da propriedade de Luiz deve ser respeitado, pois a expropriação é instituto cabível somente nos casos de cultura ilegal de plantas psicotrópicas."
    ],
    "certa": 1,
    "porque": "Propriedade onde se explora trabalho escravo, comprovada a prática, será expropriada sem indenização e destinada à reforma agrária ou a programas de habitação popular (CF/88 · Art. 243).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 16"
  },
  {
    "id": "real-fgv-oab18-q17",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Um grupo autodenominado “Sangue Puro” passou a se organizar sob a forma de associação. No seu estatuto, é possível identificar claros propósitos de incitação à violência contra indivíduos pertencentes a determinadas minorias sociais. Diversas organizações não governamentais voltadas à defesa dos direitos humanos, bem como o Ministério Público, ajuizaram medidas judiciais solicitando a sua imediata dissolução. Segundo a Constituição Federal, a respeito da hipótese formulada, assinale a afirmativa correta.",
    "alts": [
      "A associação não poderá sofrer qualquer intervenção do Poder Judiciário, pois é vedada a interferência estatal no funcionamento das associações.",
      "Caso o pedido de dissolução seja acolhido, a associação poderá ser compulsoriamente dissolvida, independentemente do trânsito em julgado da sentença judicial.",
      "A associação poderá ter suas atividades imediatamente suspensas por decisão judicial, independentemente do seu trânsito em julgado.",
      "Apenas se justificaria a intervenção estatal se caracterizada a natureza paramilitar da associação em comento."
    ],
    "certa": 2,
    "porque": "As associações só podem ser compulsoriamente dissolvidas ou ter atividades suspensas por decisão judicial, exigindo-se trânsito em julgado apenas para a dissolução (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 17"
  },
  {
    "id": "real-fgv-oab18-q18",
    "leiId": "constituicao-federal",
    "numero": "18",
    "ref": "CF/88 · Art. 18",
    "area": "Constitucional",
    "q": "A parte da população do Estado V situada ao sul do seu território, insatisfeita com a pouca atenção que vem recebendo dos últimos governos, organiza-se e dá início a uma campanha para promover a criação de um novo Estado-membro da República Federativa do Brasil – o Estado N, que passaria a ocupar o território situado na parte sul do Estado V. O tema desperta muita discussão em todo o Estado, sendo que alguns argumentos favoráveis e outros contrários ao desmembramento começam a ganhar publicidade na mídia. Reconhecido constitucionalista analisa os argumentos listados a seguir e afirma que apenas um deles pode ser referendado pelo sistema jurídico-constitucional brasileiro. Assinale-o.",
    "alts": [
      "O desmembramento não poderia ocorrer, pois uma das características fundamentais do Estado Federal é a impossibilidade de ocorrência do chamado direito de secessão.",
      "O desmembramento poderá ocorrer, contanto que haja aprovação, por via plebiscitária, exclusivamente por parte da população que atualmente habita o território que formaria o Estado N.",
      "Além de aprovação pela população interessada, o desmembramento também pressupõe a edição de lei complementar pelo Congresso Nacional com esse objeto.",
      "Além de manifestação da população interessada, o sistema constitucional brasileiro exige que o desmembramento dos Estados seja precedido de divulgação de estudos de viabilidade."
    ],
    "certa": 2,
    "porque": "O desmembramento de Estado para formar novo Estado depende de aprovação da população interessada em plebiscito e de lei complementar do Congresso Nacional (CF/88 · Art. 18).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 18"
  },
  {
    "id": "real-fgv-oab18-q19",
    "leiId": "constituicao-federal",
    "numero": "24",
    "ref": "CF/88 · Art. 24",
    "area": "Constitucional",
    "q": "A Assembleia Legislativa do Estado M, ao constatar a ausência de normas gerais sobre matéria em que a União, os Estados e o Distrito Federal possuem competência legislativa concorrente, resolve tomar providências no sentido de legislar sobre o tema, preenchendo os vazios normativos decorrentes dessa lacuna. Assim, dois anos após a Lei E/2013 ter sido promulgada pelo Estado M, o Congresso Nacional promulga a Lei F/2015, estabelecendo normas gerais sobre a matéria. Sobre esse caso, assinale a afirmativa correta.",
    "alts": [
      "A Lei E/2013 foi devidamente revogada pela Lei F/2015, posto não ser admissível, no caso, que norma estadual pudesse preservar a sua eficácia diante da promulgação de norma federal a respeito da mesma temática.",
      "A Lei E/2013 perde a sua eficácia somente naquilo que contrariar as normas gerais introduzidas pela Lei F/2015, mantendo eficácia a parte que, compatível com a Lei F/2015, seja suplementar a ela.",
      "A Lei F/2015 não poderá viger no território do Estado M, já que a edição anterior da Lei E/2013, veiculando normas específicas, afasta a eficácia das normas gerais editadas pela União em momento posterior.",
      "A competência legislativa concorrente, por ser uma espécie de competência comum entre todos os entes federativos, pode ser usada indistintamente por qualquer deles, prevalecendo, no caso de conflito, a lei posterior, editada pelo Estado ou pela União."
    ],
    "certa": 1,
    "porque": "Na competência concorrente, a lei federal superveniente sobre normas gerais suspende a eficácia da lei estadual apenas no que lhe for contrário (CF/88 · Art. 24).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 19"
  },
  {
    "id": "real-fgv-oab18-q21",
    "leiId": "constituicao-federal",
    "numero": "109",
    "ref": "CF/88 · Art. 109",
    "area": "Constitucional",
    "q": "O STJ decidiu, no dia 10/12/2014, que uma causa relativa à violação de Direitos Humanos deve passar da Justiça Estadual para a Justiça Federal, configurando o chamado Incidente de Deslocamento de Competência. A causa trata do desaparecimento de três moradores de rua e da suspeita de tortura contra um quarto indivíduo. Desde a promulgação da Emenda 45, em 2004, essa é a terceira vez que o STJ admite o Incidente de Deslocamento de Competência. De acordo com o que está expressamente previsto na Constituição Federal, a finalidade desse Incidente é o de",
    "alts": [
      "garantir o direito de acesso à Justiça.",
      "assegurar o cumprimento de obrigações decorrentes de tratados internacionais de Direitos Humanos dos quais o Brasil seja parte.",
      "combater a morosidade de órgãos da Administração Pública e do Poder Judiciário.",
      "combater a corrupção em entes públicos dos Estados e do Distrito Federal."
    ],
    "certa": 1,
    "porque": "O incidente de deslocamento de competência serve para assegurar o cumprimento de obrigações decorrentes de tratados internacionais de direitos humanos dos quais o Brasil seja parte (CF/88 · Art. 109).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 21"
  },
  {
    "id": "real-fgv-oab18-q23",
    "leiId": "lindb",
    "numero": "7",
    "ref": "LINDB · Art. 7º",
    "area": "Civil",
    "q": "Ricardo, brasileiro naturalizado, mora na cidade do Rio de Janeiro há 9 (nove) anos. Em visita a parentes italianos, conhece Giulia, residente em Roma, com quem passa a ter um relacionamento amoroso. Após 3 (três) anos de namoro a distância, ficam noivos e celebram matrimônio em território italiano. De comum acordo, o casal estabelece seu primeiro domicílio em São Paulo, onde ambos possuem oportunidades de trabalho. À luz das regras de Direito Internacional Privado, veiculadas na Lei de Introdução às Normas do Direito Brasileiro (LINDB), não havendo pacto antenupcial, assinale a opção que indica a legislação que irá reger o regime de bens entre os cônjuges.",
    "alts": [
      "Aplicável a Lei italiana, haja vista que nenhum dos cônjuges é brasileiro nato.",
      "Aplicável a Lei italiana, em razão do local em que foi realizado o casamento.",
      "Aplicável a Lei brasileira, em razão do domicílio do cônjuge varão.",
      "Aplicável a Lei brasileira, porque aqui constituído o primeiro domicílio do casal."
    ],
    "certa": 3,
    "porque": "O regime de bens obedece à lei do país do domicílio dos nubentes e, se diverso, à do primeiro domicílio conjugal, no caso o Brasil (LINDB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 23"
  },
  {
    "id": "real-fgv-oab18-q24",
    "leiId": "constituicao-federal",
    "numero": "105",
    "ref": "CF/88 · Art. 105",
    "area": "Processo",
    "q": "Uma carta rogatória foi encaminhada, nos termos da Convenção Interamericana sobre Cartas Rogatórias, para citação de pessoa física domiciliada em São Paulo, para responder a processo de divórcio nos Estados Unidos. A esse respeito, assinale a opção correta.",
    "alts": [
      "Não será necessário obter exequatur em função do tratado multilateral ratificado por ambos os países.",
      "O STJ deverá conceder o exequatur, cabendo à justiça estadual cumprir a ordem de citação.",
      "A concessão de exequatur caberá ao STJ e seu posterior cumprimento à justiça federal.",
      "A concessão de exequatur e seu posterior cumprimento caberão à autoridade central indicada na Convenção Interamericana sobre Cartas Rogatórias."
    ],
    "certa": 2,
    "porque": "Compete ao STJ conceder exequatur às cartas rogatórias, cabendo à Justiça Federal a sua execução (CF/88 · Arts. 105 e 109).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 24"
  },
  {
    "id": "real-fgv-oab18-q25",
    "leiId": "ctn",
    "numero": "7",
    "ref": "CTN · Art. 7º",
    "area": "Tributário",
    "q": "A União instituiu determinado tributo federal e conferiu a uma autarquia as tarefas de fiscalizá-lo e arrecadá-lo. Tendo em vista a situação narrada, assinale a opção correta.",
    "alts": [
      "A capacidade tributária ativa (realizar atos de fiscalização e arrecadação) é delegável.",
      "Trata-se de caso de delegação da competência tributária da União.",
      "Não é possível que a União revogue, a qualquer tempo e por ato unilateral, a atribuição que conferiu a tal autarquia.",
      "Em eventual discussão judicial proposta por um contribuinte do tributo, a autarquia não terá prazo em dobro para recorrer."
    ],
    "certa": 0,
    "porque": "A competência tributária é indelegável, mas é delegável a atribuição das funções de arrecadar ou fiscalizar tributos, a chamada capacidade tributária ativa (CTN · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 25"
  },
  {
    "id": "real-fgv-oab18-q26",
    "leiId": "ctn",
    "numero": "106",
    "ref": "CTN · Art. 106",
    "area": "Tributário",
    "q": "Antônio, prestador de serviço de manutenção e reparo de instrumentos musicais, sujeito à incidência do Imposto Sobre Serviços (ISS), deixou de recolher o tributo incidente sobre fato gerador consumado em janeiro de 2013 (quando a alíquota do ISS era de 5% sobre o total auferido pelos serviços prestados e a multa pelo inadimplemento do tributo era de 25% sobre o ISS devido e não recolhido). Em 30 de agosto de 2013, o Município credor aprovou lei que: (a) reduziu para 2% a alíquota do ISS sobre a atividade de manutenção e reparo de instrumentos musicais; e (b) reduziu a multa pelo inadimplemento do imposto incidente nessa mesma atividade, que passou a ser de 10% sobre o ISS devido e não recolhido. Em fevereiro de 2014, o Município X promoveu o lançamento do imposto, exigindo do contribuinte o montante de R$ 25.000,00 – sendo R$ 20.000,00 de imposto (5% sobre R$ 400.000,00, valor dos serviços prestados) e R$ 5.000,00 a título de multa pela falta de pagamento (25% do imposto devido). Sobre a hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "O lançamento está correto em relação ao imposto e à multa.",
      "O lançamento está incorreto tanto em relação ao imposto (que deveria observar a nova alíquota de 2%) quanto em relação à multa (que deveria ser de 10% sobre o ISS devido e não recolhido).",
      "O lançamento está correto em relação à multa, mas incorreto em relação ao imposto (que deveria observar a nova alíquota de 2%).",
      "O lançamento está correto em relação ao imposto, mas incorreto em relação à multa (que deveria ser de 10% sobre o ISS devido e não recolhido)."
    ],
    "certa": 3,
    "porque": "O imposto segue a lei do fato gerador, mas a lei nova que comina penalidade menos severa aplica-se a ato não definitivamente julgado, reduzindo a multa (CTN · Art. 106).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 26"
  },
  {
    "id": "real-fgv-oab18-q27",
    "leiId": "constituicao-federal",
    "numero": "153",
    "ref": "CF/88 · Art. 153",
    "area": "Tributário",
    "q": "A Presidência da República, por meio do Decreto 123, de 1º de janeiro de 2015, aprovou novas alíquotas para o Imposto sobre Produtos Industrializados (IPI), dentro das balizas fiadas na lei tributária, a saber: Cigarro – alíquota de 100% Vestuário – alíquota de 10% Macarrão – alíquota zero Sobre a hipótese, é possível afirmar que",
    "alts": [
      "o referido decreto é inconstitucional, uma vez que viola o princípio da legalidade.",
      "o referido decreto é inconstitucional, uma vez que viola o princípio do não confisco.",
      "as alíquotas são diferenciadas em razão da progressividade do IPI.",
      "as alíquotas são diferenciadas em razão do princípio da seletividade do IPI."
    ],
    "certa": 3,
    "porque": "O IPI será seletivo em função da essencialidade do produto, o que explica alíquotas altas para cigarro e zero para macarrão (CF/88 · Art. 153).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 27"
  },
  {
    "id": "real-fgv-oab18-q28",
    "leiId": "constituicao-federal",
    "numero": "150",
    "ref": "CF/88 · Art. 150",
    "area": "Tributário",
    "q": "Prefeito de um determinado município resolveu conceder isenção de IPTU, por 10 (dez) anos, a proprietários de imóveis que sejam portadores de deficiência e que realizem investimento nas condições de acessibilidade de suas propriedades. Com base na situação apresentada, assinale a afirmativa correta.",
    "alts": [
      "É possível que o município institua a isenção por meio de decreto.",
      "Tal isenção constitui caso de suspensão da exigibilidade daqueles créditos tributários.",
      "Somente por meio de lei específica municipal pode ser concedida isenção de IPTU.",
      "A isenção concedida em função de determinadas condições, como é o caso, pode ser revogada a qualquer tempo."
    ],
    "certa": 2,
    "porque": "Isenção de tributo só pode ser concedida mediante lei específica do ente competente, no caso lei municipal específica para o IPTU (CF/88 · Art. 150).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 28"
  },
  {
    "id": "real-fgv-oab18-q30",
    "leiId": "constituicao-federal",
    "numero": "37",
    "ref": "CF/88 · Art. 37",
    "area": "Administrativo",
    "q": "O Estado XYZ pretende criar uma nova universidade estadual sob a forma de fundação pública. Considerando que é intenção do Estado atribuir personalidade jurídica de direito público a tal fundação, assinale a afirmativa correta.",
    "alts": [
      "Tal fundação há de ser criada com o registro de seus atos constitutivos, após a edição de lei ordinária autorizando sua instituição.",
      "Tal fundação há de ser criada por lei ordinária específica.",
      "Não é possível a criação de uma fundação pública com personalidade jurídica de direito público.",
      "Tal fundação há de ser criada por lei complementar específica."
    ],
    "certa": 1,
    "porque": "Somente por lei específica pode ser criada fundação pública, cabendo à lei complementar definir suas áreas de atuação (CF/88 · Art. 37).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 30"
  },
  {
    "id": "real-fgv-oab18-q31",
    "leiId": "constituicao-federal",
    "numero": "41",
    "ref": "CF/88 · Art. 41",
    "area": "Administrativo",
    "q": "Marcos Paulo é servidor público federal há mais de 5 (cinco) anos e, durante todo esse tempo, nunca sofreu qualquer sanção administrativa, apesar de serem frequentes suas faltas e seus atrasos ao serviço. No último mês, entretanto, as constantes ausências chamaram a atenção de seu chefe, que, ao buscar a ficha de frequência do servidor, descobriu que Marcos Paulo faltara mais de 90 (noventa) dias no último ano. A respeito do caso apresentado, assinale a afirmativa correta.",
    "alts": [
      "Marcos Paulo, servidor público estável, só pode ser demitido após decisão judicial transitada em julgado.",
      "Marcos Paulo, servidor público estável, pode ser demitido pela sua inassiduidade após decisão em processo administrativo em que lhe seja assegurada ampla defesa.",
      "Marcos Paulo, servidor público estável que nunca sofrera qualquer punição na esfera administrativa, não pode ser demitido em razão de sua inassiduidade.",
      "Marcos Paulo, servidor público estável, não pode ser demitido em razão de sua inassiduidade, pois esta somente autoriza a aplicação das sanções de advertência e suspensão."
    ],
    "certa": 1,
    "porque": "O servidor estável só perde o cargo, entre outras hipóteses, mediante processo administrativo em que lhe seja assegurada ampla defesa, inclusive por inassiduidade (CF/88 · Art. 41).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 31"
  },
  {
    "id": "real-fgv-oab18-q35",
    "leiId": "constituicao-federal",
    "numero": "225",
    "ref": "CF/88 · Art. 225",
    "area": "Administrativo",
    "q": "Determinada sociedade empresária consulta seu advogado para obter informações sobre as exigências ambientais que possam incidir em seus projetos, especialmente no que tange à apresentação e aprovação de Estudo Prévio de Impacto Ambiental e seu respectivo Relatório (EIA/RIMA). Considerando a disciplina do EIA/RIMA pelo ordenamento jurídico, assinale a afirmativa correta.",
    "alts": [
      "O EIA/RIMA é um estudo simplificado, integrante do licenciamento ambiental, destinado a avaliar os impactos ao meio ambiente natural, não abordando impactos aos meios artificial e cultural, pois esses componentes, segundo pacífico entendimento doutrinário e jurisprudencial, não integram o conceito de “meio ambiente”.",
      "O EIA/RIMA é exigido em todas as atividades e empreendimentos que possam causar impactos ambientais, devendo ser aprovado previamente à concessão da denominada Licença Ambiental Prévia.",
      "O EIA/RIMA, além de ser aprovado entre as Licenças Ambientais Prévia e de Instalação, tem a sua metodologia e o seu conteúdo regrados exclusivamente por Resoluções do Conselho Nacional do Meio Ambiente (CONAMA), podendo a entidade / o órgão ambiental licenciador dispensá-lo segundo critérios discricionários e independentemente de fundamentação, ainda que a atividade esteja prevista em Resolução CONAMA como passível de EIA/RIMA.",
      "O EIA-RIMA é um instrumento de avaliação de impactos ambientais, de natureza preventiva, exigido para atividades/empreendimentos não só efetiva como potencialmente capazes de causar significativa degradação, sendo certo que a sua publicidade é uma imposição Constitucional (CRFB/1988)."
    ],
    "certa": 3,
    "porque": "Para obra ou atividade potencialmente causadora de significativa degradação do meio ambiente, exige-se estudo prévio de impacto ambiental, ao qual se dará publicidade (CF/88 · Art. 225).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 35"
  },
  {
    "id": "real-fgv-oab18-q37",
    "leiId": "codigo-civil",
    "numero": "275",
    "ref": "CC · Art. 275",
    "area": "Civil",
    "q": "Joana e suas quatro irmãs, para comemorar as bodas de ouro de seus pais, contrataram Ricardo para organizar a festa. No contrato ficou acordado que as cinco irmãs arcariam solidariamente com todos os gastos. Ricardo, ao requerer o sinal de pagamento, previamente estipulado no contrato, não obteve sucesso, pois cada uma das irmãs informava que a outra tinha ficado responsável pelo pagamento. Ainda assim, Ricardo cumpriu sua parte do acordado. Ao final da festa, Ricardo foi até Joana para cobrar pelo serviço, sem sucesso. Sobre a situação apresentada, assinale a afirmativa correta.",
    "alts": [
      "Se Ricardo resolver ajuizar demanda em face somente de Joana, as outras irmãs, ainda assim, permanecerão responsáveis pelo débito.",
      "Se Joana pagar o preço total do serviço sozinha, poderá cobrar das outras, ficando sem receber se uma delas se tornar insolvente.",
      "Se uma das irmãs de Joana falecer deixando dois filhos, qualquer um deles deverá arcar com o total da parte de sua mãe.",
      "Ricardo deve cobrar de cada irmã a sua quota-parte para receber o total do serviço, uma vez que se trata de obrigação divisível."
    ],
    "certa": 0,
    "porque": "Na solidariedade passiva, a propositura de ação contra um ou alguns dos devedores não importa renúncia da solidariedade quanto aos demais (CC · Art. 275).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 37"
  },
  {
    "id": "real-fgv-oab18-q38",
    "leiId": "inquilinato",
    "numero": "12",
    "ref": "Lei 8.245/1991 · Art. 12",
    "area": "Civil",
    "q": "João Henrique residia com sua companheira Natália em imóvel alugado a ele por Frederico pelo prazo certo de trinta meses, tendo como fiador Waldemar, pai de João Henrique. A união do casal, porém, chegou ao fim, de forma que João Henrique deixou o lar quando faltavam seis meses para o fim do prazo da locação. O locador e o fiador foram comunicados a respeito da saída de João Henrique do imóvel. Sobre o caso apresentado, assinale a afirmativa correta.",
    "alts": [
      "Como o locatário era João Henrique, sua saída do imóvel implica a extinção do contrato de locação, podendo Frederico exigir, imediatamente, que Natália o desocupe.",
      "Como João Henrique era o locatário, sua saída permite que Natália continue residindo no imóvel apenas até o término do prazo contratual, momento em que o contrato se extingue, sem possibilidade de renovação, salvo nova convenção entre Natália e Frederico.",
      "Com a saída do locatário do imóvel, a locação prossegue automaticamente tendo Natália como locatária, porém a fiança prestada por Waldemar caduca, permitindo a Frederico exigir de Natália o oferecimento de nova garantia, sob pena de resolução do contrato.",
      "Com a saída do locatário, a locação prossegue com Natália, permitido a Waldemar exonerar-se da fiança em até trinta dias da data em que for cientificado da saída do seu filho do imóvel; ainda assim, a exoneração só produzirá efeitos cento e vinte dias depois de notificado o locador."
    ],
    "certa": 3,
    "porque": "Dissolvida a união, a locação residencial prossegue com o companheiro que permanece no imóvel, podendo o fiador exonerar-se em 30 dias da comunicação, com efeitos 120 dias após notificar o locador (Lei 8.245/1991 · Art. 12).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 38"
  },
  {
    "id": "real-fgv-oab18-q39",
    "leiId": "codigo-civil",
    "numero": "1428",
    "ref": "CC · Art. 1.428",
    "area": "Civil",
    "q": "Vitor e Paula celebram entre si, por escritura particular levada a registro em cartório de títulos e documentos, contrato de mútuo por meio do qual Vitor toma emprestada de Paula a quantia de R$ 10.000,00, obrigando-se a restituir o montante no prazo de três meses. Em garantia da dívida, Vitor constitui em favor de Paula, por meio de instrumento particular, direito real de penhor sobre uma joia de que é proprietário. Vencido o prazo estabelecido para o pagamento da dívida, Vitor procura Paula e explica que não dispõe de dinheiro para quitar o débito. Propõe então que, em vez da quantia devida, Paula receba, em pagamento da dívida, a propriedade da coisa empenhada. Assinale a opção que indica a orientação correta a ser transmitida a Paula.",
    "alts": [
      "Para ter validade, o acordo sugerido por Vitor deve ser celebrado mediante escritura pública.",
      "O acordo sugerido por Vitor não tem validade, uma vez que constitui espécie de pacto proibido pela lei.",
      "Para ter validade, o acordo sugerido deve ser homologado em juízo.",
      "O acordo sugerido por Vitor é válido, uma vez que constitui espécie de pacto cuja licitude é expressamente reconhecida pela lei."
    ],
    "certa": 3,
    "porque": "É nulo o pacto que autoriza o credor pignoratício a ficar com a coisa dada em garantia, mas, após o vencimento, o devedor pode dá-la em pagamento da dívida (CC · Art. 1.428).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 39"
  },
  {
    "id": "real-fgv-oab18-q40",
    "leiId": "codigo-civil",
    "numero": "1659",
    "ref": "CC · Art. 1.659",
    "area": "Civil",
    "q": "Roberto e Ana casaram-se, em 2005, pelo regime da comunhão parcial de bens. Em 2008, Roberto ganhou na loteria e, com os recursos auferidos, adquiriu um imóvel no Recreio dos Bandeirantes. Em 2014, Roberto foi agraciado com uma casa em Santa Teresa, fruto da herança de sua tia. Em 2015, Roberto e Ana se separaram. Tendo em vista o regime de bens do casamento, assinale a afirmativa correta.",
    "alts": [
      "Os imóveis situados no Recreio dos Bandeirantes e em Santa Teresa são bens comuns e, por isso, deverão ser partilhados em virtude da separação do casal.",
      "Apenas o imóvel situado no Recreio dos Bandeirantes deve ser partilhado, sendo o imóvel situado em Santa Teresa bem particular de Roberto.",
      "Apenas o imóvel situado em Santa Teresa deve ser partilhado, sendo o imóvel situado no Recreio dos Bandeirantes excluído da comunhão, por ter sido adquirido com o produto de bem advindo de fato eventual.",
      "Nenhum dos dois imóveis deverá ser partilhado, tendo em vista que ambos são bens particulares de Roberto."
    ],
    "certa": 1,
    "porque": "Na comunhão parcial, excluem-se da comunhão os bens recebidos por sucessão, mas comunicam-se os adquiridos por fato eventual, como o prêmio de loteria (CC · Arts. 1.659 e 1.660).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 40"
  },
  {
    "id": "real-fgv-oab18-q41",
    "leiId": "codigo-civil",
    "numero": "420",
    "ref": "CC · Art. 420",
    "area": "Civil",
    "q": "Renato é proprietário de um imóvel e o coloca à venda, atraindo o interesse de Mário. Depois de algumas visitas ao imóvel e conversas sobre o seu valor, Renato e Mário, acompanhados de corretor, realizam negócio por preço certo, que deveria ser pago em três parcelas: a primeira, paga naquele ato a título de sinal e princípio de pagamento, mediante recibo que dava o negócio por concluído de forma irretratável; a segunda deveria ser paga em até trinta dias, contra a exibição das certidões negativas do vendedor; a terceira seria paga na data da lavratura da escritura definitiva, em até noventa dias a contar do fechamento do negócio. Antes do pagamento da segunda parcela, Mário celebra, com terceiros, contratos de promessa de locação do imóvel por temporada, recebendo a metade de cada aluguel antecipadamente. Renato, ao tomar conhecimento de que Mário havia celebrado as promessas de locação por temporada, percebeu que o imóvel possuía esse potencial de exploração. Em virtude disso, Renato arrependeu-se do negócio e, antes do vencimento da segunda parcela do preço, notificou o comprador e o corretor, dando o negócio por desfeito. Com base na hipótese formulada, assinale a afirmativa correta.",
    "alts": [
      "O vendedor perde o sinal pago para o comprador, porém nada mais lhe pode ser exigido, não sendo devida a comissão do corretor, já que o negócio foi desfeito antes de aperfeiçoar-se.",
      "O vendedor perde o sinal pago para o comprador, porém nada mais lhe pode ser exigido pelo comprador. Contudo, é devida a comissão do corretor, não obstante o desfazimento do negócio antes de aperfeiçoar-se.",
      "O vendedor perde o sinal pago e o comprador pode exigir uma indenização pelos prejuízos a que a desistência deu causa, se o seu valor superar o do sinal dado, não sendo devida a comissão do corretor, já que o negócio foi desfeito antes de aperfeiçoar-se.",
      "O vendedor perde o sinal pago e o comprador pode exigir uma indenização pelos prejuízos a que a desistência deu causa, se o seu valor superar o do sinal dado, sendo devida a comissão do corretor, não obstante o desfazimento do negócio antes de aperfeiçoar-se."
    ],
    "certa": 3,
    "porque": "Estipulado o arrependimento, quem o exerce perde o sinal ou o devolve com o equivalente, sem direito a indenização suplementar além das arras, e a comissão do corretor é devida se o negócio se concluiu (CC · Arts. 420 e 725).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 41"
  },
  {
    "id": "real-fgv-oab18-q42",
    "leiId": "codigo-civil",
    "numero": "1267",
    "ref": "CC · Art. 1.267",
    "area": "Civil",
    "q": "Por meio de contrato verbal, João alugou sua bicicleta a José, que se comprometeu a pagar o aluguel mensal de R$ 100,00 (cem reais), bem como a restituir a coisa alugada ao final do sexto mês de locação. Antes de esgotado o prazo do contrato de locação, João deseja celebrar contrato de compra e venda com Otávio, de modo a transmitir imediatamente a propriedade da bicicleta. Não obstante a coisa permanecer na posse direta de José, entende-se que",
    "alts": [
      "o adquirente Otávio, caso venda a bicicleta antes de encerrado o prazo da locação, deve obrigatoriamente depositar o preço em favor do locatário José.",
      "João não pode celebrar contrato de compra e venda da bicicleta antes de encerrado o prazo da locação celebrada com José.",
      "é possível transmitir imediatamente a propriedade para Otávio, por meio da estipulação, no contrato de compra e venda, da cessão do direito à restituição da coisa em favor de Otávio.",
      "é possível transmitir imediatamente a propriedade para Otávio, por meio da estipulação, no contrato de compra e venda, do constituto possessório em favor de Otávio."
    ],
    "certa": 2,
    "porque": "Subentende-se a tradição quando o transmitente cede ao adquirente o direito à restituição da coisa que se encontra em poder de terceiro (CC · Art. 1.267).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 42"
  },
  {
    "id": "real-fgv-oab18-q43",
    "leiId": "codigo-civil",
    "numero": "1775",
    "ref": "CC · Art. 1.775",
    "area": "Civil",
    "q": "Fabiana e Mauro são casados pelo regime da separação convencional de bens e possuem dois filhos: Amanda e Pedro, de 19 e 16 anos, respectivamente. Mauro é filho de José, que se encontra com 65 anos. Mauro sofreu um acidente automobilístico e, em razão da violência do acidente, está em estado de coma, impossibilitado de exercer os atos da vida civil, razão pela qual sua interdição tornou-se necessária. Diante dos fatos narrados, assinale a afirmativa correta.",
    "alts": [
      "Fabiana, em razão do regime de bens que rege o casamento, não poderá ser nomeada curadora de Mauro.",
      "Como Mauro possui ascendente vivo e capaz, este será nomeado seu curador, na forma da lei.",
      "A filha de Mauro, por ser maior e capaz, será nomeada sua curadora, na forma da lei.",
      "Fabiana será nomeada curadora de Mauro, na forma da lei."
    ],
    "certa": 3,
    "porque": "O cônjuge não separado judicialmente ou de fato é, de direito, curador do outro quando interdito, independentemente do regime de bens (CC · Art. 1.775).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 43"
  },
  {
    "id": "real-fgv-oab18-q44",
    "leiId": "eca",
    "numero": "49",
    "ref": "ECA · Art. 49",
    "area": "Infância",
    "q": "Isabela e Matheus pretendem ingressar com ação judicial própria a fim de adotar a criança P., hoje com 4 anos, que está sob guarda de fato do casal desde quando tinha 1 ano de idade. Os pais biológicos do infante são conhecidos e não se opõem à referida adoção, até porque as famílias mantêm convívio em datas festivas, uma vez que Isabela e Matheus consideram importante que P. conheça sua matriz biológica e mantenha convivência com os membros de sua família originária. Partindo das diretrizes impostas pelo ECA e sua interpretação à luz da norma civilista aplicáveis à situação narrada, assinale a afirmativa correta.",
    "alts": [
      "Durante o processo de adoção, Isabela, que reside fora do país, pode, mediante procuração, constituir Matheus como seu mandatário com poderes especiais para representar sua esposa e ajuizar a ação como adoção conjunta.",
      "Dispensável a oitiva dos pais biológicos em audiência, desde que eles manifestem concordância com o pedido de adoção por escritura pública ou declaração de anuência com firma reconhecida.",
      "Concluído o processo de adoção com observância aos critérios de regularidade e legalidade, caso ocorra o evento da morte de Isabela e Matheus antes de P. atingir a maioridade civil, ainda assim não se reestabelecerá o poder familiar dos pais biológicos.",
      "A adoção é medida excepcional, que decorre de incompatibilidade de os pais biológicos cumprirem os deveres inerentes ao poder familiar, motivo pelo qual, mesmo os pais de P. sendo conhecidos, a oitiva deles no curso do processo é mera faculdade e pode ser dispensada."
    ],
    "certa": 2,
    "porque": "A morte dos adotantes não restabelece o poder familiar dos pais biológicos (ECA · Art. 49).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 44"
  },
  {
    "id": "real-fgv-oab18-q45",
    "leiId": "eca",
    "numero": "103",
    "ref": "ECA · Art. 103",
    "area": "Infância",
    "q": "J., com 11 anos, L., com 12 anos, e M., com 13 anos de idade, são alunos do 8º ano do ensino fundamental de uma conceituada escola particular. Os três, desde que foram estudar na mesma turma, passaram a causar diversos problemas para o transcurso normal das aulas, tais como: escutar música; conversar; dormir; colocar os pés nas mesas e não desligar o aparelho celular. O professor de matemática, inconformado com a conduta desrespeitosa dos alunos, repreende-os, avisando que os encaminhará para a direção da escola. Ato contínuo, os alunos reagem da seguinte forma: J. chama o professor de “velho idiota”; L. levanta e sai da sala no meio da aula; e M. ameaça matá-lo. Diante dos atos de indisciplina dos três alunos, a direção da escola entra em contato com o seu departamento jurídico para, com base no Estatuto da Criança e do Adolescente, receber a orientação de como proceder. Com base na hipótese apresentada, assinale a opção que apresenta a orientação recebida pela direção escolar.",
    "alts": [
      "Os atos de indisciplina praticados por J., L. e M. deverão ser coibidos pela própria direção escolar.",
      "J. e M. praticaram atos infracionais. J. deverá ser encaminhado ao Conselho Tutelar e M. para a autoridade policial. A indisciplina de L. deverá ser coibida pela própria direção escolar.",
      "J., L. e M. praticaram atos infracionais e deverão ser encaminhados para a autoridade policial.",
      "J. e M. praticaram atos infracionais. Ambos deverão ser encaminhados para a autoridade policial. A indisciplina de L. deverá ser coibida pela própria direção escolar."
    ],
    "certa": 1,
    "porque": "Conduta descrita como crime ou contravenção é ato infracional; a criança é encaminhada ao Conselho Tutelar e o adolescente, à autoridade policial, ficando a mera indisciplina com a escola (ECA · Art. 103).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 45"
  },
  {
    "id": "real-fgv-oab18-q46",
    "leiId": "cdc",
    "numero": "18",
    "ref": "CDC · Art. 18",
    "area": "Consumidor",
    "q": "Dulce, cinquenta e oito anos de idade, fumante há três décadas, foi diagnosticada como portadora de enfisema pulmonar. Trata-se de uma doença pulmonar obstrutiva crônica caracterizada pela dilatação excessiva dos alvéolos pulmonares, que causa a perda da capacidade respiratória e uma consequente oxigenação insuficiente. Em razão do avançado estágio da doença, foi prescrito como essencial o tratamento de suplementação de oxigênio. Para tanto, Joana, filha de Dulce, adquiriu para sua mãe um aparelho respiratório na loja Saúde e Bem-Estar. Porém, com uma semana de uso, o produto parou de funcionar. Joana procurou imediatamente a loja para substituição do aparelho, oportunidade na qual foi informada pela gerente que deveria aguardar o prazo legal de trinta dias para conserto do produto pelo fabricante. Com base no caso narrado, em relação ao Código de Proteção e Defesa do Consumidor, assinale a afirmativa correta.",
    "alts": [
      "Está correta a orientação da vendedora. Joana deverá aguardar o prazo legal de trinta dias para conserto e, caso não seja sanado o vício, exigir a substituição do produto, a devolução do dinheiro corrigido monetariamente ou o abatimento proporcional do preço.",
      "Joana não é consumidora destinatária final do produto, logo tem apenas direito ao conserto do produto durável no prazo de noventa dias, mas não à devolução da quantia paga.",
      "Joana não precisa aguardar o prazo legal de trinta dias para conserto, pois tem direito de exigir a substituição imediata do produto, em razão de sua essencialidade.",
      "Na impossibilidade de substituição do produto por outro da mesma espécie, Joana poderá optar por um modelo diverso, sem direito à restituição de eventual diferença de preço, e, se este for de valor maior, não será devida por Joana qualquer complementação."
    ],
    "certa": 2,
    "porque": "Tratando-se de produto essencial, o consumidor não precisa aguardar o prazo de 30 dias para o conserto e pode exigir de imediato a substituição do produto (CDC · Art. 18).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 46"
  },
  {
    "id": "real-fgv-oab18-q47",
    "leiId": "cdc",
    "numero": "20",
    "ref": "CDC · Art. 20",
    "area": "Consumidor",
    "q": "Hugo colidiu com seu veículo e necessitou de reparos na lataria e na pintura. Para tanto, procurou, por indicação de um amigo, os serviços da Oficina Mecânica M, oportunidade na qual lhe foi ofertado orçamento escrito, válido por 15 (quinze) dias, com o valor da mão de obra e dos materiais a serem utilizados na realização do conserto do automóvel. Hugo, na certeza da boa indicação, contratou pela primeira vez com a Oficina. Considerando as regras do Código de Proteção e Defesa do Consumidor, assinale a afirmativa correta.",
    "alts": [
      "Segundo a lei do consumidor, o orçamento tem prazo de validade obrigatório de 10 (dez) dias, contados do seu recebimento pelo consumidor Hugo. Logo, no caso, somente durante esse período a Oficina Mecânica M estará vinculada ao valor orçado.",
      "Uma vez aprovado o orçamento pelo consumidor, os contraentes estarão vinculados, sendo correto afirmar que Hugo não responderá por quaisquer ônus ou acréscimos no valor dos materiais orçados; contudo, ele poderá vir a responder pela necessidade de contratação de terceiros não previstos no orçamento prévio.",
      "Se o serviço de pintura contratado por Hugo apresentar vícios de qualidade, é correto afirmar que ele terá tríplice opção, à sua escolha, de exigir da oficina mecânica: a reexecução do serviço sem custo adicional; a devolução de eventual quantia já paga, corrigida monetariamente, ou o abatimento do preço de forma proporcional.",
      "A lei consumerista considera prática abusiva a execução de serviços sem a prévia elaboração de orçamento, o que pode ser feito por qualquer meio, oral ou escrito, exigindo-se, para sua validade, o consentimento expresso ou tácito do consumidor."
    ],
    "certa": 2,
    "porque": "Pelos vícios de qualidade do serviço, o consumidor pode exigir, à sua escolha, a reexecução sem custo, a devolução da quantia paga corrigida ou o abatimento proporcional do preço (CDC · Art. 20).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 47"
  },
  {
    "id": "real-fgv-oab18-q51",
    "leiId": "codigo-civil",
    "numero": "1028",
    "ref": "CC · Art. 1.028",
    "area": "Empresarial",
    "q": "O contrato da sociedade do tipo simples Angélica Médicos Associados é omisso quanto à possibilidade de sucessão por morte de sócio. Inocência, uma das sócias, consulta você para saber qual a regra prevista no Código Civil para esse caso. Você respondeu corretamente que, com a morte de sócio,",
    "alts": [
      "opera-se a dissolução da sociedade de pleno direito. Caberá a liquidação da quota do sócio falecido, cujo valor, considerado pelo montante efetivamente realizado, será apurado, com base no último balanço aprovado, salvo disposição contratual em contrário.",
      "opera-se a sucessão dos herdeiros do sócio falecido na sociedade. Os herdeiros poderão pleitear o levantamento de balanço de resultado econômico para verificação da situação patrimonial da sociedade à data do óbito, salvo disposição contratual em contrário.",
      "opera-se a resolução da sociedade em relação ao sócio falecido. Caberá a liquidação da quota do falecido, cujo valor, considerado pelo montante efetivamente realizado, será apurado, com base na situação patrimonial da sociedade à data do óbito, verificada em balanço especialmente levantado, salvo disposição contratual em contrário.",
      "opera-se a substituição do sócio falecido mediante acordo dos sócios remanescentes com os herdeiros. Os herdeiros poderão pleitear a liquidação da quota com base no valor econômico da sociedade, a ser apurado em avaliação por três peritos ou por sociedade especializada, mediante laudo fundamentado, salvo disposição contratual em contrário."
    ],
    "certa": 2,
    "porque": "Com a morte de sócio, sem disposição contratual diversa, liquidar-se-á sua quota pelo valor apurado em balanço especialmente levantado à data do óbito (CC · Arts. 1.028 e 1.031).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 51"
  },
  {
    "id": "real-fgv-oab18-q52",
    "leiId": "falencias",
    "numero": "45",
    "ref": "Lei 11.101/2005 · Art. 45",
    "area": "Empresarial",
    "q": "Calçados Machadinho Ltda. requereu sua recuperação judicial e o pedido foi devidamente processado. O devedor não alterou, no plano de recuperação, o valor ou as condições originais de pagamento do crédito de Curtume Arroio do Sal Ltda. EPP, referentes ao contrato de fornecimento de couro sintético, no valor de R$ 288.000,00 (duzentos e oitenta e oito mil reais). Com base nessas informações e nas disposições da Lei nº 11.101/2005, assinale a afirmativa correta.",
    "alts": [
      "A credora não terá direito a voto nas assembleias de credores realizadas durante a recuperação judicial e o crédito não será considerado para fins de verificação de quórum de deliberação.",
      "O crédito será novado com a concessão da recuperação judicial, após a aprovação do plano pela assembleia de credores, como todos os demais créditos sujeitos à recuperação.",
      "A credora poderá votar nas assembleias de credores realizadas durante a recuperação, com base no valor de seu crédito, na classe dos credores microempresários e empresários de pequeno porte (Classe 4).",
      "A partir do processamento da recuperação judicial, é permitido à credora ajuizar ação de cobrança em face do devedor pela manutenção das condições originais de pagamento do crédito no plano de recuperação."
    ],
    "certa": 0,
    "porque": "O credor não terá direito a voto nem será considerado para o quórum de deliberação se o plano de recuperação judicial não alterar o valor ou as condições originais de pagamento de seu crédito (Lei 11.101/2005 · Art. 45).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 52"
  },
  {
    "id": "real-fgv-oab18-q53",
    "leiId": "cpc",
    "numero": "309",
    "ref": "CPC · Art. 309",
    "area": "Processo",
    "q": "Alan ajuizou medida cautelar preparatória em face de Roberta, obtendo deferimento de pedido liminar para indisponibilizar a venda de veículos de propriedade da ré. De posse da decisão liminar, Alan protocolizou ofício junto ao órgão competente em 30 de janeiro, tendo a liminar sido efetivada em 10 de fevereiro, ou seja, quatro dias antes da citação de Roberta. As datas citadas eram dias úteis. Com base na hipótese narrada, assinale a afirmativa correta.",
    "alts": [
      "O ajuizamento da ação principal dentro do prazo legal veda ao magistrado revogar a decisão liminar antes da sentença de mérito.",
      "O ajuizamento da ação principal no dia 14 de março acarreta a perda da eficácia da liminar deferida e a extinção da medida cautelar.",
      "A eventual falta de diligência de Alan ao inobservar o prazo legal para execução da decisão liminar acarretará a automática extinção dos processos cautelar e principal.",
      "O indeferimento do pedido acautelatório liminar formulado por Alan obsta o ajuizamento da ação principal, por falta de interesse."
    ],
    "certa": 1,
    "porque": "Cessa a eficácia da tutela concedida em caráter antecedente se o autor não deduzir o pedido principal no prazo legal de 30 dias da efetivação (CPC · Art. 309).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 53"
  },
  {
    "id": "real-fgv-oab18-q54",
    "leiId": "cpc",
    "numero": "914",
    "ref": "CPC · Art. 914",
    "area": "Processo",
    "q": "Henrique fora condenado pelo juízo da 10ª Vara Cível da Comarca da Capital do Rio de Janeiro ao pagamento de indenização por danos morais causados a Marlon, no valor de R$ 100.000,00, tendo tal decisão transitada em julgado. Na fase de cumprimento de sentença, não houve o pagamento voluntário da quantia, nem foram encontrados bens no foro da causa, razão pela qual procedeu-se à avaliação e penhora de imóvel de veraneio de Henrique, situado no Guarujá/SP, mediante carta precatória. O Oficial de Justiça, mesmo certificando em seu laudo não possuir o conhecimento especializado necessário para o ato, avaliou o imóvel em R$ 150.000,00. Nesse caso, a impugnação ao cumprimento de sentença que verse unicamente o vício de avaliação",
    "alts": [
      "poderá ser oferecida no juízo deprecante ou deprecado, sendo o juízo deprecante o competente para julgá-la.",
      "poderá ser oferecida no juízo deprecante ou deprecado, sendo o juízo deprecado o competente para julgá-la.",
      "deverá ser oferecida no juízo deprecado, sendo o juízo deprecante o competente para julgá-la.",
      "deverá ser oferecida no juízo deprecante, sendo o juízo deprecado o competente para julgá-la."
    ],
    "certa": 1,
    "porque": "Na execução por carta, a impugnação pode ser oferecida no juízo deprecante ou no deprecado, mas, versando unicamente sobre vício da avaliação feita no deprecado, é este o competente para julgá-la (CPC · Art. 914).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 54"
  },
  {
    "id": "real-fgv-oab18-q55",
    "leiId": "cpc",
    "numero": "537",
    "ref": "CPC · Art. 537",
    "area": "Processo",
    "q": "X contratou um plano de saúde com cobertura integral e sem carência junto à operadora Saúde 100%, em 19 de outubro de 2012. Seis meses depois, precisou se submeter a uma cirurgia na coluna, mas o plano se negou a cobri-la, sob alegação de que tal procedimento não estava previsto em contrato. Inconformado, X ajuizou ação visando ao cumprimento forçado da obrigação, demanda essa distribuída perante a 10ª Vara Cível da comarca do Rio de Janeiro, de titularidade do magistrado Y. Após regular tramitação, o pedido autoral foi julgado procedente, tendo em sentença sido fixado o prazo de 10 dias para a efetivação da cirurgia, sob pena de multa de R$ 1.000,00 por dia de atraso. Três meses depois do trânsito em julgado, e ainda não tendo sido cumprida a obrigação, X requereu a majoração da multa diária, pedido este indeferido pelo juiz Y, sob alegação de estar impedido de atuar por força da coisa julgada material. Sobre os fatos, assinale a afirmativa correta.",
    "alts": [
      "O magistrado agiu corretamente, cabendo ao autor apenas cobrar a multa vencida.",
      "A multa poderia ser aumentada, ou até mesmo substituída por outra medida de apoio mais efetiva, a fim de concretizar o direito do autor.",
      "A multa somente poderia ser aumentada se o autor conseguisse modificar a sentença por meio de uma ação rescisória.",
      "A multa não poderia ser aumentada, mas o juiz poderia condenar a empresa ré a pagar danos morais ao autor."
    ],
    "certa": 1,
    "porque": "O juiz pode modificar o valor ou a periodicidade da multa vincenda se ela se tornar insuficiente ou excessiva, mesmo após o trânsito em julgado (CPC · Art. 537).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 55"
  },
  {
    "id": "real-fgv-oab18-q56",
    "leiId": "cpc",
    "numero": "969",
    "ref": "CPC · Art. 969",
    "area": "Processo",
    "q": "Márcia trafegava regularmente a 40 km/h em uma rua da cidade de Salvador/BA quando seu carro foi abalroado pelo veículo de Tânia que, ao atender a uma ligação do telefone celular enquanto dirigia, perdeu a direção e invadiu a pista contrária de rolamento, causando o acidente. Acalmados os ânimos, as partes não chegaram a um acordo, pelo que Márcia ajuizou, perante a 2ª Vara Cível de Salvador/BA, uma ação de reparação de danos materiais, danos morais e lucros cessantes contra Tânia, que, após ser regularmente citada, contestou todos os pedidos autorais, alegando não ter dado causa ao acidente. Em sentença, após o tramitar processual em que foram cumpridas todas as exigências procedimentais, o magistrado julga procedentes os pedidos de danos materiais e de danos morais, rejeitando, porém, o de pedido de lucros cessantes, por entender inexistirem provas desse dano alegado, tendo tal sentença transitada em julgado em 19/10/2012. Sobre os fatos descritos, assinale a afirmativa correta.",
    "alts": [
      "Márcia poderá propor uma nova demanda com o objetivo de obter os lucros cessantes, desde que apresente, nesse novo processo, as provas da ocorrência desse dano.",
      "Se Tânia quiser se valer de uma ação rescisória, terá somente até o dia 19/10/2013 para fazê-lo, sob pena de decadência.",
      "Admitindo-se a hipótese de que Tânia descobrisse que o juiz é irmão de Márcia, ela poderia se valer de uma ação anulatória para fazer cessar os efeitos da sentença, haja vista a falta de imparcialidade do julgador.",
      "Eventual ação rescisória proposta por Tânia não impede a execução da decisão da sentença por parte de Márcia, ainda que Tânia demonstre que a sentença foi injusta."
    ],
    "certa": 3,
    "porque": "A propositura da ação rescisória não impede o cumprimento da decisão rescindenda, ressalvada a concessão de tutela provisória (CPC · Art. 969).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 56"
  },
  {
    "id": "real-fgv-oab18-q57",
    "leiId": "cpc",
    "numero": "960",
    "ref": "CPC · Art. 960",
    "area": "Processo",
    "q": "Dominique, cidadão francês, foi parte em procedimento arbitral que teve como sede uma câmara localizada em Paris, na França, tendo este também sido o local onde a sentença foi proferida. Ele obteve êxito em sua pretensão, que foi julgada conforme a legislação francesa, e, agora, deseja receber da parte sucumbente os valores a que faz jus. A parte devedora é brasileira e possui patrimônio no Brasil, sendo a condenação de natureza cível. Ele procura você para, como advogado(a), orientá-lo. Assinale a opção que indica o procedimento que Dominique deve adotar.",
    "alts": [
      "Iniciar procedimento de cumprimento de sentença perante uma das varas cíveis da comarca onde está localizada a devedora, uma vez que a sentença arbitral, conforme legislação processual brasileira, é titulo executivo judicial.",
      "Ajuizar ação de execução perante uma das varas cíveis da comarca onde está localizada a devedora, uma vez que a sentença arbitral, conforme legislação processual brasileira, é titulo executivo extrajudicial.",
      "Dar início aos trâmites para recebimento dos valores perante os tribunais de Paris, na França, uma vez que esse foi o local onde foi conduzido o procedimento de arbitragem.",
      "Obter, preliminarmente, a homologação da sentença arbitral perante o Superior Tribunal de Justiça, uma vez que, pelas características narradas na questão, trata-se de sentença arbitral estrangeira."
    ],
    "certa": 3,
    "porque": "A sentença arbitral proferida no estrangeiro é decisão estrangeira e depende de homologação perante o STJ para ser executada no Brasil (CPC · Art. 960).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 57"
  },
  {
    "id": "real-fgv-oab18-q58",
    "leiId": "cpc",
    "numero": "625",
    "ref": "CPC · Art. 625",
    "area": "Processo",
    "q": "Edgar pleiteou a remoção da inventariante Joana, nomeada nos autos do processo de inventário dos bens deixados por morte de sua genitora Maria, argumentando que a inventariante não prestou as primeiras declarações no prazo legal e não está defendendo os interesses do espólio. Acerca do incidente de remoção de inventariante e as regras previstas no Código de Processo Civil, assinale a afirmativa correta.",
    "alts": [
      "O incidente de remoção de inventariante, proposto por Edgar, deverá tramitar nos próprios autos da ação de inventário.",
      "O juiz, ao receber o requerimento de remoção de inventariante, deverá, conforme previsão expressa do CPC, afastar Joana de suas funções imediatamente e, em seguida, determinar a sua intimação para defender-se e produzir provas.",
      "Acolhido o pedido de remoção da inventariante Joana, o magistrado deverá nomear, prioritariamente, Edgar, em razão de ser o autor do requerimento.",
      "Removida a inventariante Joana, esta deverá entregar imediatamente ao substituto os bens do espólio de Maria e, se deixar de fazê-lo, será compelida mediante mandado de busca e apreensão ou imissão de posse, conforme se tratar de bem móvel ou imóvel."
    ],
    "certa": 3,
    "porque": "O inventariante removido entregará imediatamente ao substituto os bens do espólio e, se não o fizer, será compelido por busca e apreensão ou imissão na posse, conforme o bem (CPC · Art. 625).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 58"
  },
  {
    "id": "real-fgv-oab18-q59",
    "leiId": "codigo-penal",
    "numero": "16",
    "ref": "CP · Art. 16",
    "area": "Penal",
    "q": "Mário subtraiu uma TV do seu local de trabalho. Ao chegar em casa com a coisa subtraída, é convencido pela esposa a devolvê-la, o que efetivamente vem a fazer no dia seguinte, quando o fato já havia sido registrado na delegacia. O comportamento de Mário, de acordo com a teoria do delito, configura",
    "alts": [
      "desistência voluntária, não podendo responder por furto.",
      "arrependimento eficaz, não podendo responder por furto.",
      "arrependimento posterior, com reflexo exclusivamente no processo dosimétrico da pena.",
      "furto, sendo totalmente irrelevante a devolução do bem a partir de convencimento da esposa."
    ],
    "certa": 2,
    "porque": "Nos crimes sem violência ou grave ameaça, reparado o dano ou restituída a coisa antes do recebimento da denúncia, a pena é reduzida de um a dois terços pelo arrependimento posterior (CP · Art. 16).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 59"
  },
  {
    "id": "real-fgv-oab18-q60",
    "leiId": "codigo-penal",
    "numero": "213",
    "ref": "CP · Art. 213",
    "area": "Penal",
    "q": "Glória é contratada como secretária de Felipe, um grande executivo de uma sociedade empresarial. Felipe se apaixona por Glória, mas ela nunca lhe deu atenção fora daquela necessária para a profissão. Felipe, então, simula a existência de uma reunião de negócios e pede para que a secretária fique no local para auxiliá-lo. À noite, Glória comparece à sala do executivo acreditando que ocorreria a reunião, quando é surpreendida por este, que coloca uma faca em seu pescoço e exige a prática de atos sexuais, sendo, em razão do medo, atendido. Após o ato, Felipe afirmou que Glória deveria comparecer normalmente ao trabalho no dia seguinte e ainda lhe entregou duas notas de R$ 100,00. Diante da situação narrada, é correto afirmar que Felipe deverá responder pela prática do crime de",
    "alts": [
      "violação sexual mediante fraude.",
      "assédio sexual.",
      "favorecimento da prostituição ou outra forma de exploração sexual.",
      "estupro."
    ],
    "certa": 3,
    "porque": "Constranger alguém, mediante violência ou grave ameaça, a praticar ato libidinoso configura estupro (CP · Art. 213).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 60"
  },
  {
    "id": "real-fgv-oab18-q61",
    "leiId": "codigo-penal",
    "numero": "288",
    "ref": "CP · Art. 288",
    "area": "Penal",
    "q": "No ano de 2014, Bruno, Bernardo e Bianca se uniram com a intenção de praticar, reiteradamente, a contravenção penal de jogo do bicho. Para tanto, reuniam-se toda quarta-feira e decidiam em quais locais o jogo do bicho seria explorado. Chegaram, efetivamente, em uma oportunidade, a explorar o jogo do bicho em determinado estabelecimento. Considerando apenas as informações narradas, Bruno, Bernardo e Bianca responderão",
    "alts": [
      "pela contravenção penal do jogo do bicho, apenas.",
      "pela contravenção penal do jogo do bicho e pelo crime de associação criminosa.",
      "pela contravenção penal do jogo do bicho e pelo crime de organização criminosa.",
      "pelo crime de associação criminosa, apenas."
    ],
    "certa": 0,
    "porque": "A associação criminosa exige o fim específico de cometer crimes; associar-se para praticar contravenção penal, como o jogo do bicho, não configura o delito (CP · Art. 288).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 61"
  },
  {
    "id": "real-fgv-oab18-q62",
    "leiId": "codigo-penal",
    "numero": "134",
    "ref": "CP · Art. 134",
    "area": "Penal",
    "q": "Cacau, de 20 anos, moça pacata residente em uma pequena fazenda no interior do Mato Grosso, mantém um relacionamento amoroso secreto com Noel, filho de um dos empregados de seu pai. Em razão da relação, fica grávida, mas mantém a situação em segredo pelo temor que tinha de seu pai. Após o nascimento de um bebê do sexo masculino, Cacau, sem que ninguém soubesse, em estado puerperal, para ocultar sua desonra, leva a criança para local diverso do parto e a deixa embaixo de uma árvore no meio da fazenda vizinha, sem prestar assistência devida, para que alguém encontrasse e acreditasse que aquele recém-nascido fora deixado por desconhecido. Apesar de a fazenda vizinha ser habitada, ninguém encontra a criança nas 06 horas seguintes, vindo o bebê a falecer. A perícia confirmou que, apesar do estado puerperal, Cacau era imputável no momento dos fatos. Considerando a situação narrada, é correto afirmar que Cacau deverá ser responsabilizada pelo crime de",
    "alts": [
      "abandono de incapaz qualificado.",
      "homicídio doloso.",
      "infanticídio.",
      "exposição ou abandono de recém-nascido qualificado."
    ],
    "certa": 3,
    "porque": "Expor ou abandonar recém-nascido para ocultar desonra própria, resultando a morte, configura exposição ou abandono de recém-nascido qualificado (CP · Art. 134).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 62"
  },
  {
    "id": "real-fgv-oab18-q63",
    "leiId": "codigo-penal",
    "numero": "121",
    "ref": "CP · Art. 121",
    "area": "Penal",
    "q": "Maria mantém relacionamento clandestino com João. Acreditando estar grávida, procura o seu amigo Pedro, que é auxiliar de enfermagem, e implora para que ele faça o aborto. Pedro, que já auxiliou diversas cirurgias legais de aborto, acreditando ter condições técnicas de realizar o ato sozinho, atende ao pedido de sua amiga, preocupado com a situação pessoal de Maria, que não poderia assumir a gravidez por ela anunciada. Durante a cirurgia, em razão da imperícia de Pedro, Maria vem a falecer, ficando apurado que, na verdade, ela não estava grávida. Em razão do fato narrado, Pedro deverá responder pelo crime de",
    "alts": [
      "aborto tentado com consentimento da gestante qualificado pelo resultado morte.",
      "aborto tentado com consentimento da gestante.",
      "homicídio culposo.",
      "homicídio doloso."
    ],
    "certa": 2,
    "porque": "Sem gravidez, não há aborto possível; a morte causada por imperícia na tentativa de aborto responde como homicídio culposo (CP · Art. 121).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 63"
  },
  {
    "id": "real-fgv-oab18-q64",
    "leiId": "juizados",
    "numero": "89",
    "ref": "Lei 9.099/1995 · Art. 89",
    "area": "Penal",
    "q": "Vinícius, primário e de bons antecedentes e regularmente habilitado, dirigia seu veículo em rodovia na qual a velocidade máxima permitida era de 80 km/h. No banco do carona estava sua namorada Estefânia. Para testar a potência do automóvel, ele passou a dirigir a 140 km/h, acabando por perder o controle do carro, vindo a cair em um barranco. Devido ao acidente, Estefânia sofreu lesão corporal e foi socorrida por policiais rodoviários. No marcador do carro ficou registrada a velocidade desenvolvida. Apesar do ferimento sofrido, a vítima afirmou não querer ver o autor processado por tal comportamento imprudente. Apresentado o inquérito ao Ministério Público, foi oferecida denúncia contra Vinícius pela prática do injusto do Art. 303 da Lei nº 9503/97 (Código de Trânsito Brasileiro), que prevê a pena de 06 meses a 02 anos de detenção e a suspensão ou proibição da permissão ou da habilitação para dirigir veículo automotor. Considerando o acima exposto, a defesa de Vinícius deverá requerer",
    "alts": [
      "a extinção do processo por não ter o Ministério Público legitimidade para oferecer denúncia, em razão da ausência de representação da vítima.",
      "a realização de audiência de composição civil.",
      "a realização de audiência para proposta de transação penal.",
      "a suspensão condicional do processo, caso a denúncia seja recebida."
    ],
    "certa": 3,
    "porque": "Nos crimes com pena mínima igual ou inferior a um ano, como a lesão corporal culposa de trânsito, o Ministério Público pode propor a suspensão condicional do processo (Lei 9.099/1995 · Art. 89).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 64"
  },
  {
    "id": "real-fgv-oab18-q65",
    "leiId": "cpp",
    "numero": "120",
    "ref": "CPP · Art. 120",
    "area": "Processo",
    "q": "Bruna foi presa em flagrante e denunciada pela prática de um crime de falsificação de documento público. Na ocasião da prisão, foi apreendida uma mochila que estava dentro do veículo de Bruna, sendo que em seu interior existiam algumas joias. Diante da natureza do crime apurado, não existe mais interesse na mochila apreendida com as joias para o desenrolar do processo. Cláudia, colega de trabalho de Bruna, requer a restituição desses bens, alegando ser proprietária. Existe, porém, dúvida quanto ao direito da reclamante. Considerando as informações narradas na hipótese, é correto afirmar que",
    "alts": [
      "a restituição poderá ser ordenada pela autoridade policial ou pelo juiz, sempre ouvido o Ministério Público.",
      "o pedido de restituição não deverá ser autuado em autos em apartado.",
      "havendo dúvida sobre o verdadeiro dono, não superada no incidente, o juiz remeterá as partes para o juízo cível, ordenando o depósito das coisas.",
      "não caberá produção de provas no incidente de restituição."
    ],
    "certa": 2,
    "porque": "Se houver dúvida sobre o direito do reclamante à restituição da coisa apreendida, o juiz remeterá as partes ao juízo cível, ordenando o depósito das coisas (CPP · Art. 120).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 65"
  },
  {
    "id": "real-fgv-oab18-q66",
    "leiId": "cpp",
    "numero": "185",
    "ref": "CPP · Art. 185",
    "area": "Processo",
    "q": "O Ministério Público ofereceu denúncia em face de Cristiano, Luiz e Leonel pela prática do crime de associação para o tráfico. Na audiência designada para realização dos interrogatórios, Cristiano, preso em outra unidade da Federação, foi interrogado através de vídeoconferência. Luiz foi interrogado na presença física do magistrado e respondeu às perguntas realizadas. Já Leonel optou por permanecer em silêncio. Sobre o interrogatório, considerando as informações narradas, assinale a afirmativa correta.",
    "alts": [
      "O interrogatório judicial, notadamente após o advento da Lei nº 10.792/2003, deve ser interpretado apenas como meio de prova e não também como ato de defesa dos acusados.",
      "Luiz, ainda que não impute crime a terceiro, não poderá mentir sobre os fatos a ele imputados, apesar de poder permanecer em silêncio.",
      "A defesa técnica de Cristiano não poderá, em hipótese alguma, formular perguntas para o corréu Luiz.",
      "O interrogatório por vídeoconferência de Cristiano pode ser considerado válido se fundamentado, pelo magistrado, no risco concreto de fuga durante o deslocamento."
    ],
    "certa": 3,
    "porque": "Excepcionalmente, por decisão fundamentada, o interrogatório do réu preso pode ser feito por videoconferência para prevenir risco de fuga durante o deslocamento (CPP · Art. 185).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 66"
  },
  {
    "id": "real-fgv-oab18-q67",
    "leiId": "cpp",
    "numero": "70",
    "ref": "CPP · Art. 70",
    "area": "Processo",
    "q": "Estando preso e cumprindo pena na cidade de Campos, interior do estado do Rio de Janeiro, Paulo efetua ligação telefônica para a casa de Maria, localizada na cidade de Niterói, no mesmo Estado, anunciando o falso sequestro do filho desta e exigindo o depósito da quantia de R$ 2.000,00 (dois mil reais), a ser efetuado em conta bancária na cidade do Rio de Janeiro. Maria, atemorizada, efetua a transferência do respectivo valor, no mesmo dia, de sua conta-corrente de uma agência bancária situada em São Gonçalo. Descoberto o fato e denunciado pelo crime de extorsão, assinale a opção que indica o juízo competente para o julgamento.",
    "alts": [
      "Vara Criminal de Campos.",
      "Vara Criminal de Niterói.",
      "Vara Criminal de São Gonçalo.",
      "Vara Criminal do Rio de Janeiro."
    ],
    "certa": 1,
    "porque": "A competência é determinada, de regra, pelo lugar em que se consumar a infração; na extorsão, onde a vítima é constrangida, no caso Niterói (CPP · Art. 70).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 67"
  },
  {
    "id": "real-fgv-oab18-q71",
    "leiId": "clt",
    "numero": "462",
    "ref": "CLT · Art. 462",
    "area": "Trabalho",
    "q": "Plácido, empregado de um restaurante, sem qualquer motivo, passou a agredir verbalmente seu superior, até que, violentamente, quebrou uma mesa e uma cadeira que estavam próximas. Contornada a situação, Plácido foi dispensado e a empresa descontou no seu TRCT os valores do prejuízo com os móveis, que correspondiam a 60% do salário do trabalhador. Sobre o episódio apresentado, assinale a opção correta.",
    "alts": [
      "A empresa pode descontar o valor mesmo sem previsão contratual para tanto, pois a atitude de Plácido, ao praticar o dano, foi dolosa.",
      "O desconto na remuneração do empregado relativo ao dano causado é vedado em qualquer hipótese.",
      "A empresa só poderia descontar o valor do dano causado por Plácido se houvesse previsão contratual nesse sentido.",
      "Não estando a parcela relacionada a um desconto tipificado em lei, não pode haver o desconto nas verbas devidas a Plácido."
    ],
    "certa": 0,
    "porque": "O desconto por dano causado pelo empregado é lícito, mesmo sem previsão contratual, quando o empregado agiu com dolo (CLT · Art. 462).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 71"
  },
  {
    "id": "real-fgv-oab18-q72",
    "leiId": "clt",
    "numero": "392-C",
    "ref": "CLT · Art. 392-C",
    "area": "Trabalho",
    "q": "Jefferson, empregado da sociedade empresária Editora Século XIX, resolve adotar, sozinho, uma criança de 5 anos de idade. Diante da hipótese, de acordo com a legislação em vigor, assinale a afirmativa correta.",
    "alts": [
      "Jefferson não terá direito à licença-maternidade, por falta de dispositivo legal.",
      "Jefferson receberá salário-maternidade, mas não terá direito à licença-maternidade, porque a regra aplica-se apenas às mulheres.",
      "Jefferson terá direito à licença-maternidade, pois este direito aplica-se à pessoa que adotar, independentemente do gênero.",
      "Jefferson terá direito à licença-maternidade de 60 dias."
    ],
    "certa": 2,
    "porque": "A licença-maternidade do adotante aplica-se, no que couber, ao empregado que adotar ou obtiver guarda judicial para fins de adoção, independentemente do gênero (CLT · Art. 392-C).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 72"
  },
  {
    "id": "real-fgv-oab18-q75",
    "leiId": "clt",
    "numero": "130",
    "ref": "CLT · Art. 130",
    "area": "Trabalho",
    "q": "Jorge, Luiz e Pedro trabalham na mesma empresa. Na época designada para o gozo das férias, eles foram informados pelo empregador que Jorge não teria direito às férias porque havia faltado, injustificadamente, 34 dias ao longo do período aquisitivo; que Luiz teria que fracionar as férias em três períodos de 10 dias e que Pedro deveria converter 2/3 das férias em abono pecuniário, podendo gozar de apenas 1/3 destas, em razão da necessidade de serviço do setor de ambos. Diante disso, assinale a afirmativa correta.",
    "alts": [
      "A informação do empregador foi correta nos três casos.",
      "Apenas no caso de Jorge o empregador está correto.",
      "O empregador agiu corretamente nos casos de Jorge e de Luiz, mas não no de Pedro.",
      "O empregador está errado nas três hipóteses."
    ],
    "certa": 1,
    "porque": "Quem falta injustificadamente mais de 32 dias no período aquisitivo perde o direito às férias; o fracionamento em três períodos de 10 dias e a conversão de 2/3 em abono não são permitidos (CLT · Arts. 130, 134 e 143).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 75"
  },
  {
    "id": "real-fgv-oab18-q76",
    "leiId": "clt",
    "numero": "821",
    "ref": "CLT · Art. 821",
    "area": "Trabalho",
    "q": "A empresa XPTO Ltda., necessitando dispensar empregado estável, ajuizou inquérito para apuração de falta grave em face de seu empregado. No dia da audiência, a empresa apresentou seis testemunhas, protestando pela oitiva de todas. O empregado apresentou três testemunhas, afirmando ser este o limite na Justiça do Trabalho. Assinale a alternativa que mostra qual advogado agiu da forma determinada na CLT.",
    "alts": [
      "O advogado da empresa agiu corretamente, pois trata-se de inquérito para apuração de falta grave.",
      "O juiz determinou que a empresa dispensasse três das seis testemunhas, pois é necessário o equilíbrio com a outra parte. Logo, ambos os advogados agiram corretamente, levando o número de testemunhas que entendiam cabível.",
      "O advogado do empregado está correto, pois o limite de testemunhas para o processo de rito ordinário é de três para cada parte.",
      "Os dois advogados se equivocaram, pois o limite legal é de três por processo no rito ordinário, sendo as testemunhas do juízo."
    ],
    "certa": 0,
    "porque": "Cada parte pode indicar até três testemunhas, salvo no inquérito para apuração de falta grave, em que o limite é de seis (CLT · Art. 821).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 76"
  },
  {
    "id": "real-fgv-oab18-q77",
    "leiId": "clt",
    "numero": "775",
    "ref": "CLT · Art. 775",
    "area": "Trabalho",
    "q": "Em ação trabalhista, a parte ré recebeu a notificação da sentença em um sábado. Assinale a opção que, de acordo com a CLT, indica o dia a partir do qual se iniciará a contagem do prazo recursal.",
    "alts": [
      "O início do prazo será na segunda-feira e a contagem do prazo deverá ser iniciada na terça-feira, se forem dias úteis.",
      "O início do prazo será na segunda-feira e a contagem do prazo também deverá ser iniciada na própria segunda-feira, se dia útil.",
      "O início do prazo será no sábado, mas a contagem do prazo será iniciada na terça-feira, se dia útil.",
      "O início do prazo será no sábado, mas a contagem do prazo será iniciada na segunda-feira, se dia útil."
    ],
    "certa": 0,
    "porque": "Os prazos contam-se em dias úteis, excluído o dia do começo: notificada no sábado, a parte tem o prazo iniciado na segunda-feira e a contagem a partir da terça-feira (CLT · Art. 775).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 77"
  },
  {
    "id": "real-fgv-oab18-q78",
    "leiId": "clt",
    "numero": "790-B",
    "ref": "CLT · Art. 790-B",
    "area": "Trabalho",
    "q": "Marcos ajuizou reclamação trabalhista em face de sua ex-empregadora, a sociedade empresária Cardinal Roupas Ltda., afirmando ter sofrido acidente do trabalho (doença profissional). Em razão disso, requereu indenização por danos material e moral. Foi determinada a realização de perícia, que concluiu pela ausência de nexo causal entre o problema sofrido e as condições ambientais. Na audiência de instrução, foram ouvidas cinco testemunhas e colhidos os depoimentos pessoais. Com base na prova oral, o juiz se convenceu de que havia o nexo causal e os demais requisitos para a responsabilidade civil, pelo que deferiu o pedido. Diante da situação retratada, e em relação aos honorários periciais, assinale a afirmativa correta.",
    "alts": [
      "O trabalhador sucumbiu no objeto da perícia feita pelo expert, de modo que pagará os honorários.",
      "Uma vez que a perícia não identificou o nexo causal, mas o juiz, sim, os honorários serão rateados entre as partes.",
      "A empresa pagará os honorários, pois foi sucumbente na pretensão objeto da perícia.",
      "Não havendo disposição a respeito, ficará a critério do juiz, com liberdade, determinar quem pagará os honorários."
    ],
    "certa": 2,
    "porque": "A responsabilidade pelos honorários periciais é da parte sucumbente na pretensão objeto da perícia, no caso a empresa condenada (CLT · Art. 790-B).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 78"
  },
  {
    "id": "real-fgv-oab18-q79",
    "leiId": "clt",
    "numero": "852-H",
    "ref": "CLT · Art. 852-H",
    "area": "Trabalho",
    "q": "Em sede de reclamação trabalhista sob o rito sumaríssimo, as testemunhas do autor não compareceram à audiência, apesar de convidadas verbalmente por ele. Na audiência, nada foi comprovado acerca da alegação do convite às testemunhas. Diante disso, assinale a afirmativa correta.",
    "alts": [
      "A audiência deverá prosseguir, pois não cabe a intimação das testemunhas, uma vez que não foi comprovado o convite a elas.",
      "As testemunhas deverão ser intimadas porque a busca da verdade real é um princípio que deve sempre prevalecer.",
      "As testemunhas deverão ser conduzidas coercitivamente, porque não se admite que descumpram seu dever de cidadania.",
      "O feito deverá ser adiado para novo comparecimento espontâneo das testemunhas."
    ],
    "certa": 0,
    "porque": "No rito sumaríssimo, só é deferida a intimação da testemunha que, comprovadamente convidada, deixar de comparecer; sem a comprovação, a audiência prossegue (CLT · Art. 852-H).",
    "origem": "real",
    "fonte": "FGV · OAB 18º Exame · Questão 79"
  },
];
