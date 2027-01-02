// Questões REAIS de prova oficial pública — LOTE 7 (2027-01-02):
// FGV, Exame de Ordem Unificado OAB 30º (XXX, 20/10/2019),
// 1ª fase, Tipo 1 (Branca).
// Caderno, gabarito preliminar e comunicados de anulação
// oficiais (s.oab.org.br); não foi localizado gabarito
// definitivo separado no s.oab.org.br para este exame, por
// isso as letras são as do gabarito preliminar oficial,
// mantidas para as questões não anuladas:
// 30 caderno Tipo 1
// https://s.oab.org.br/arquivos/2019/10/5d1e94ef-83ee-4506-a2e9-38c62c98a8d1.pdf
// 30 gabaritos preliminares
// https://s.oab.org.br/arquivos/2019/10/244695e0-d919-4f6d-8aa0-98a3baa100af.pdf
// 30 comunicado de anulação da questão 20 do Tipo 1
// (25/10/2019)
// https://s.oab.org.br/arquivos/2019/10/c9bcb240-dc4c-438a-9fb4-3c942e227d8c.pdf
// 30 comunicado de anulação das questões 30 e 57 do Tipo 1
// (29/10/2019)
// https://s.oab.org.br/arquivos/2019/11/8cd15451-8ddc-4076-b3d2-0bffbfabf2e5.pdf
// Hashes SHA-256 conferidos na coleta:
// 30 caderno    a09217d18cb54568e66985c2759db3cd3513e29029e2a4b2782e2e4d15663ff5
// 30 gabarito   fecad4f03986c402e0e06b88bf05f45faa3e5bd8a8310921d1c6d012493ee101
// 30 comunicado q20
//               42246c81ab48d3e32cc7c06204ec74b7c905e13d38704b6668d5d3e4968e42b7
// 30 comunicado q30/57
//               dc96f2525de156eddb8e5b5602c9aaea6a088fefa5c7408d362aae9d01289067
// Nota sobre o gabarito: o PDF oficial acima traz no corpo
// "GABARITOS PRELIMINARES" do XXX Exame e é o gabarito
// guardado no s.oab.org.br; as questões 20, 30 e 57 do Tipo 1
// constam nele com letra, mas foram anuladas pelos
// comunicados oficiais acima, com pontuação a todos os
// examinandos, e por isso ficaram fora, como as demais
// anuladas dos lotes anteriores. "certa" é o índice da letra
// do gabarito preliminar do Tipo 1 (A=0, B=1, C=2, D=3), para
// as questões não anuladas.
// Examinadas 80; entraram 57 ligadas a artigo existente do
// pacote (31 leis).
// Fora: 23 — 3 anuladas (questões 20, 30 e 57), 2 de
// Filosofia (questões 9 e 10) e 18 sem artigo claro no pacote
// (questões 6 e 7: só Código de Ética e Disciplina/
// Regulamento Geral sem âncora clara no EAOAB; questão 14:
// Lei 13.300/2016 (mandado de injunção coletivo); questão 18:
// Convenção Americana sobre Direitos Humanos; questão 19:
// Lei 13.445/2017 (Migração); questão 27: Lei 12.846/2013
// (anticorrupção); questão 28: Lei 13.303/2016 (estatais);
// questão 29: Lei 8.666/1993, revogada e fora do pacote, que
// traz a Lei 14.133/2021; questão 31: teoria dos motivos
// determinantes, doutrina sem artigo único claro; questões 33
// e 34: Lei 12.651/2012 (Código Florestal) e servidão
// ambiental da Lei 6.938/1981; questão 46: Lei Complementar
// 123/2006 (microempresas); questão 47: comissão, corretagem
// e agência reunidos, sem artigo único claro; questão 50:
// Lei 9.307/1996 (arbitragem); questão 56: Lei 7.347/1985
// (ação civil pública); questão 63: Lei 9.455/1997
// (tortura); questão 70: Leis 4.090/1962 e 4.749/1965 (13º
// salário); questão 71: Lei 8.036/1990 (saque do FGTS)).
// Licença/uso: questão de exame público com fonte citada, tese do
// ato oficial (Lei 9.610/1998, art. 8º, IV); nenhuma licença da
// FGV/OAB foi concedida nem é alegada — uso comercial em app pago
// pede confirmação de advogado (ver ATRIBUICOES.md). Enunciado e
// alternativas são os da prova; o "porque" é da Lexia, ligado ao
// artigo do pacote. Alternativas são embaralhadas na exibição.
// Integração em questoes.ts é do coordenador (este arquivo ainda
// não é importado).
import type { Questao } from "./questoes.ts";

export const QUESTOES_REAIS_LOTE7_OAB30: Questao[] = [
  {
    "id": "real-fgv-oab30-q1",
    "leiId": "estatuto-advocacia",
    "numero": "7",
    "ref": "EAOAB · Art. 7º",
    "area": "Processo",
    "q": "Em certa situação, uma advogada, inscrita na OAB, foi ofendida em razão do exercício profissional durante a realização de uma audiência judicial. O ocorrido foi amplamente divulgado na mídia, assumindo grande notoriedade e revelando, de modo urgente, a necessidade de desagravo público. Considerando que o desagravo será promovido pelo Conselho competente, seja pelo órgão com atribuição ou pela Diretoria ad referendum, assinale a afirmativa correta.",
    "alts": [
      "A atuação se dará apenas mediante provocação, a pedido da ofendida ou de qualquer outra pessoa. É condição para concessão do desagravo a solicitação de informações à pessoa ou autoridade apontada como ofensora.",
      "A atuação se dará de ofício ou mediante pedido, o qual deverá ser formulado pela ofendida, seu representante legal ou advogado inscrito na OAB. É condição para concessão do desagravo a solicitação de informações à pessoa ou autoridade apontada como ofensora.",
      "A atuação se dará de ofício ou mediante provocação, seja da ofendida ou de qualquer outra pessoa. Não é condição para concessão do desagravo a solicitação de informações à pessoa ou autoridade apontada como ofensora.",
      "A atuação se dará de ofício ou mediante pedido, o qual deverá ser formulado pela ofendida, seu representante legal ou advogado inscrito na OAB. Não é condição para concessão do desagravo a solicitação de informações à pessoa ou autoridade apontada como ofensora."
    ],
    "certa": 2,
    "porque": "O advogado ofendido no exercício da profissão tem direito a desagravo público, promovido de ofício ou mediante provocação, sem que a solicitação de informações ao ofensor seja condição para a concessão (EAOAB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 1"
  },
  {
    "id": "real-fgv-oab30-q2",
    "leiId": "estatuto-advocacia",
    "numero": "5",
    "ref": "EAOAB · Art. 5º",
    "area": "Processo",
    "q": "O advogado Geraldo foi regularmente constituído por certo cliente para defendê-lo em um processo judicial no qual esse cliente é réu. Geraldo ofereceu contestação, e o processo segue atualmente seu trâmite regular, não tendo sido, por ora, designada audiência de instrução e julgamento. Todavia, por razões insuperáveis que o impedem de continuar exercendo o mandato, Geraldo resolve renunciar. Em 12/02/2019, Geraldo fez a notificação válida da renúncia. Três dias depois da notificação, o mandante constituiu novo advogado, substituindo-o. Todo o ocorrido foi informado nos autos. Considerando o caso narrado, de acordo com o Estatuto da Advocacia e da OAB, assinale a afirmativa correta.",
    "alts": [
      "Geraldo continuará a representar o mandante durante os dez dias seguintes à notificação da renúncia.",
      "O dever de Geraldo de representar o mandante cessa diante da substituição do advogado, independentemente do decurso de prazo.",
      "Geraldo continuará a representar o mandante até que seja proferida e publicada sentença nos autos, ainda que recorrível.",
      "Geraldo continuará a representar o mandante até o término da audiência de instrução e julgamento."
    ],
    "certa": 1,
    "porque": "O advogado que renuncia ao mandato continua a representar o mandante nos dez dias seguintes à notificação, salvo se for substituído antes do término desse prazo (EAOAB · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 2"
  },
  {
    "id": "real-fgv-oab30-q3",
    "leiId": "estatuto-advocacia",
    "numero": "63",
    "ref": "EAOAB · Art. 63",
    "area": "Processo",
    "q": "Beatriz, advogada regularmente inscrita na OAB, deseja organizar uma chapa para concorrer à diretoria de Subseção. Ao estudar os pressupostos para a formação da chapa, a realização das eleições e o futuro exercício do cargo, Beatriz concluiu corretamente que",
    "alts": [
      "a chapa deverá ser integrada por advogados em situação regular junto à OAB, que exerçam cargos em comissão, desde que atuem, efetivamente, na profissão há mais de cinco anos.",
      "a eleição será realizada na segunda quinzena do mês de novembro, do último ano do mandato, sendo o comparecimento obrigatório para todos os advogados inscritos na OAB.",
      "o mandato é de três anos, iniciando-se em primeiro de fevereiro do ano seguinte ao da eleição.",
      "o mandato extingue-se automaticamente, antes do seu término, sempre que o titular faltar, sem motivo justificado, a mais de três reuniões ordinárias."
    ],
    "certa": 1,
    "porque": "A eleição dos órgãos da OAB é realizada na segunda quinzena de novembro do último ano do mandato e o comparecimento é obrigatório para todos os advogados inscritos (EAOAB · Art. 63).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 3"
  },
  {
    "id": "real-fgv-oab30-q4",
    "leiId": "estatuto-advocacia",
    "numero": "38",
    "ref": "EAOAB · Art. 38",
    "area": "Processo",
    "q": "O advogado Carlos não adimpliu suas obrigações relativas às anuidades devidas à OAB. Assinale a opção que, corretamente, trata das consequências de tal inadimplemento.",
    "alts": [
      "Carlos deverá quitar o débito em 15 dias contados da notificação para tanto, sob pena de suspensão, independentemente de processo disciplinar. Na terceira suspensão por não pagamento de anuidade, seja a mesma ou anuidades distintas, será cancelada sua inscrição.",
      "Carlos deverá quitar o débito no prazo fixado em notificação, sob pena de suspensão mediante processo disciplinar. Após 15 dias de suspensão, caso não realizado o pagamento da mesma anuidade, será cancelada sua inscrição.",
      "Carlos deverá quitar o débito em 15 dias contados da notificação para tanto, sob pena de suspensão, mediante processo disciplinar. Na terceira suspensão por não pagamento de anuidades, será cancelada sua inscrição.",
      "Carlos deverá quitar o débito em 15 dias contados da notificação para tanto, sob pena de suspensão, independentemente de processo disciplinar. Na segunda suspensão por não pagamento de anuidades distintas, será cancelada sua inscrição, após o transcurso de processo disciplinar."
    ],
    "certa": 2,
    "porque": "O inadimplemento de anuidade gera suspensão mediante processo disciplinar e a aplicação, por três vezes, da suspensão acarreta a exclusão, com o cancelamento da inscrição (EAOAB · Art. 38).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 4"
  },
  {
    "id": "real-fgv-oab30-q5",
    "leiId": "estatuto-advocacia",
    "numero": "12",
    "ref": "EAOAB · Art. 12",
    "area": "Processo",
    "q": "Jailton, advogado, após dez anos de exercício da advocacia, passou a apresentar comportamentos incomuns. Após avaliação médica, ele foi diagnosticado com uma doença mental curável, mediante medicação e tratamento bastante demorado. Segundo as disposições do Estatuto da Advocacia e da OAB, o caso do advogado Jailton incide em causa de",
    "alts": [
      "suspensão do exercício profissional.",
      "impedimento para o exercício profissional.",
      "cancelamento da inscrição profissional.",
      "licença do exercício profissional."
    ],
    "certa": 3,
    "porque": "Licencia-se o profissional que sofrer doença mental considerada curável (EAOAB · Art. 12).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 5"
  },
  {
    "id": "real-fgv-oab30-q8",
    "leiId": "estatuto-advocacia",
    "numero": "30",
    "ref": "EAOAB · Art. 30",
    "area": "Processo",
    "q": "João Pedro, advogado conhecido no Município Alfa, foi eleito para mandato na Câmara Municipal, na legislatura de 2012 a 2015. Após a posse e o exercício do cargo de vereador em 2012 e 2013, João Pedro licenciou-se do mandato em 2014 e 2015 a convite do Prefeito, para exercer o cargo de Procurador-Geral do Município Alfa. Diante desses fatos, João Pedro,",
    "alts": [
      "em 2012 e 2013, poderia exercer a advocacia a favor de entidades paraestatais.",
      "em 2012 e 2013, não poderia exercer a advocacia contra empresa concessionária de serviço público estadual.",
      "em 2014 e 2015, poderia exercer a advocacia privada, desde que não atuasse contra o Município Alfa ou entidade que lhe seja vinculada.",
      "em 2014 e 2015, não poderia exercer a advocacia a favor de autarquia vinculada ao Município Alfa."
    ],
    "certa": 1,
    "porque": "Os membros do Poder Legislativo são impedidos de exercer a advocacia contra ou a favor de empresas concessionárias ou permissionárias de serviço público (EAOAB · Art. 30).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 8"
  },
  {
    "id": "real-fgv-oab30-q11",
    "leiId": "constituicao-federal",
    "numero": "102",
    "ref": "CF/88 · Art. 102",
    "area": "Constitucional",
    "q": "Em março de 2017, o Supremo Tribunal Federal, em decisão definitiva de mérito proferida no âmbito de uma Ação Declaratória de Constitucionalidade, com eficácia contra todos (erga omnes) e efeito vinculante, declarou que a lei federal, que autoriza o uso de determinado agrotóxico no cultivo de soja, é constitucional, desde que respeitados os limites e os parâmetros técnicos estabelecidos pela Agência Nacional de Vigilância Sanitária (ANVISA). Inconformados com tal decisão, os congressistas do partido Y apresentaram um projeto de lei perante a Câmara dos Deputados visando proibir, em todo o território nacional, o uso do referido agrotóxico e, com isso, “derrubar” a decisão da Suprema Corte. Em outubro de 2017, o projeto de lei é apresentado para ser votado. Diante da hipótese narrada, assinale a afirmativa correta.",
    "alts": [
      "A superação legislativa das decisões definitivas de mérito do Supremo Tribunal Federal, no âmbito de uma ação declaratória de constitucionalidade, deve ser feita pela via da emenda constitucional, ou seja, como fruto da atuação do poder constituinte derivado reformador; logo, o projeto de lei proposto deve ser impugnado por mandado de segurança em controle prévio de constitucionalidade.",
      "Embora as decisões definitivas de mérito proferidas pelo Supremo Tribunal Federal nas ações declaratórias de constitucionalidade não vinculem o Poder Legislativo em sua função típica de legislar, a Constituição de 1988 veda a rediscussão de temática já analisada pela Suprema Corte na mesma sessão legislativa, de modo que o projeto de lei apresenta vício formal de inconstitucionalidade.",
      "Como as decisões definitivas de mérito proferidas pelo Supremo Tribunal Federal em sede de controle concentrado de constitucionalidade gozam de eficácia contra todos e efeito vinculante, não poderia ser apresentado projeto de lei que contrariasse questão já pacificada pela Suprema Corte, cabendo sua impugnação pela via da reclamação constitucional.",
      "O Poder Legislativo, em sua função típica de legislar, não fica vinculado às decisões definitivas de mérito proferidas pelo Supremo Tribunal Federal no controle de constitucionalidade, de modo que o projeto de lei apresentado em data posterior ao julgamento poderá ser regularmente votado e, se aprovado, implicará a superação ou reação legislativa da jurisprudência."
    ],
    "certa": 3,
    "porque": "O efeito vinculante das decisões definitivas de mérito do STF em ação declaratória de constitucionalidade não alcança o Poder Legislativo em sua função típica de legislar, que pode aprovar lei em sentido diverso (CF/88 · Art. 102).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 11"
  },
  {
    "id": "real-fgv-oab30-q12",
    "leiId": "constituicao-federal",
    "numero": "199",
    "ref": "CF/88 · Art. 199",
    "area": "Constitucional",
    "q": "Em decorrência de um surto de dengue, o Município Alfa, após regular procedimento licitatório, firmou ajuste com a sociedade empresária Mata Mosquitos Ltda., pessoa jurídica de direito privado com fins lucrativos, visando à prestação de serviços relacionados ao combate à proliferação de mosquitos e à realização de campanhas de conscientização da população local. Nos termos do ajuste celebrado, a sociedade empresarial passaria a integrar, de forma complementar, o Sistema Único de Saúde (SUS). Diante da situação narrada, com base no texto constitucional, assinale a afirmativa correta.",
    "alts": [
      "O ajuste firmado entre o ente municipal e a sociedade empresária é inconstitucional, eis que a Constituição de 1988 veda a participação de entidades privadas com fins lucrativos no Sistema Único de Saúde, ainda que de forma complementar.",
      "A participação complementar de entidades privadas com fins lucrativos no Sistema Único de Saúde é admitida, sendo apenas vedada a destinação de recursos públicos para fins de auxílio ou subvenção às atividades que desempenhem.",
      "O ajuste firmado entre o Município Alfa e a sociedade empresária Mata Mosquito Ltda. encontra-se em perfeita consonância com o texto constitucional, que autoriza a participação de entidades privadas com fins lucrativos no Sistema Único de Saúde e o posterior repasse de recursos públicos.",
      "As ações de vigilância sanitária e epidemiológica, conforme explicita a Constituição de 1988, não se encontram no âmbito de atribuições do Sistema Único de Saúde, razão pela qual devem ser prestadas exclusivamente pelo poder público."
    ],
    "certa": 1,
    "porque": "As instituições privadas podem participar de forma complementar do SUS, mas é vedada a destinação de recursos públicos para auxílios ou subvenções às instituições privadas com fins lucrativos (CF/88 · Art. 199).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 12"
  },
  {
    "id": "real-fgv-oab30-q13",
    "leiId": "constituicao-federal",
    "numero": "136",
    "ref": "CF/88 · Art. 136",
    "area": "Constitucional",
    "q": "As chuvas torrenciais que assolaram as regiões Norte e Nordeste do país resultaram na paralisação de serviços públicos essenciais ligados às áreas de saúde, educação e segurança. Além disso, diversos moradores foram desalojados de suas residências, e o suprimento de alimentos e remédios ficou prejudicado em decorrência dos alagamentos. O Presidente da República, uma vez constatado o estado de calamidade pública de grande proporção, decretou estado de defesa. Dentre as medidas coercitivas adotadas com o propósito de restabelecer a ordem pública estava o uso temporário de ambulâncias e viaturas pertencentes ao Município Alfa. Diante do caso hipotético narrado, assinale a afirmativa correta.",
    "alts": [
      "A fundamentação empregada pelo Presidente da República para decretar o estado de defesa viola a Constituição de 1988, porque esta exige, para tal finalidade, a declaração de estado de guerra ou resposta a agressão armada estrangeira.",
      "Embora seja admitida a decretação do estado de defesa para restabelecer a ordem pública em locais atingidos por calamidades de grandes proporções da natureza, não pode o Presidente da República, durante a vigência do período de exceção, determinar o uso temporário de bens pertencentes a outros entes da federação.",
      "O estado de defesa, no caso em comento, viola o texto constitucional, porque apenas poderia vir a ser decretado pelo Presidente da República caso constatada a ineficácia de medidas adotadas durante o estado de sítio.",
      "A União pode determinar a ocupação e o uso temporário de bens e serviços públicos, respondendo pelos danos e custos decorrentes, porque a necessidade de restabelecer a ordem pública em locais atingidos por calamidades de grandes proporções da natureza é fundamento idôneo para o estado de defesa."
    ],
    "certa": 3,
    "porque": "No estado de defesa, decretado para restabelecer a ordem pública em locais atingidos por calamidades de grandes proporções da natureza, a União pode determinar a ocupação e o uso temporário de bens e serviços públicos, respondendo pelos danos e custos (CF/88 · Art. 136).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 13"
  },
  {
    "id": "real-fgv-oab30-q15",
    "leiId": "constituicao-federal",
    "numero": "217",
    "ref": "CF/88 · Art. 217",
    "area": "Constitucional",
    "q": "Durante campeonato oficial de judô promovido pela Federação de Judô do Estado Alfa, Fernando, um dos atletas inscritos, foi eliminado da competição esportiva em decorrência de uma decisão contestável da arbitragem que dirigiu a luta. Na qualidade de advogado(a) contratado(a) por Fernando, assinale a opção que apresenta a medida juridicamente adequada para o caso narrado.",
    "alts": [
      "Fernando poderá ingressar com processo perante a justiça desportiva para contestar o resultado da luta e, uma vez esgotadas as instâncias desportivas e proferida decisão final sobre o caso, não poderá recorrer ao Poder Judiciário.",
      "Fernando poderá impugnar o resultado da luta perante o Poder Judiciário, independentemente de esgotamento das instâncias da justiça desportiva, em virtude do princípio da inafastabilidade da jurisdição.",
      "Fernando, uma vez esgotadas as instâncias da justiça desportiva (que terá o prazo máximo de 60 dias, contados da instauração do processo, para proferir decisão final), poderá impugnar o teor da decisão perante o Poder Judiciário.",
      "A ordem jurídica, que adotou o princípio da unidade de jurisdição a partir da Constituição de 1988, passou a prever a exclusividade do Poder Judiciário para dirimir todas as questões que venham a ser judicializadas em território nacional, deslegitimando a atuação da justiça desportiva."
    ],
    "certa": 2,
    "porque": "Esgotadas as instâncias da justiça desportiva, que tem o prazo máximo de sessenta dias para a decisão final, a decisão pode ser impugnada perante o Poder Judiciário (CF/88 · Art. 217).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 15"
  },
  {
    "id": "real-fgv-oab30-q16",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Giuseppe, italiano, veio ainda criança para o Brasil, juntamente com seus pais. Desde então, nunca sofreu qualquer tipo de condenação penal, constituiu família, sendo pai de um casal de filhos nascidos no país, possui título de eleitor e nunca deixou de participar dos pleitos eleitorais. Embora tenha se naturalizado brasileiro na década de 1990, não se sente brasileiro. Nesse sentido, Giuseppe afirma que é muito grato ao Brasil, mas que, apesar do longo tempo aqui vivido, não partilha dos mesmos valores espirituais e culturais dos brasileiros. Giuseppe mora em Vitória/ES e descobriu o envolvimento do Ministro de Estado Alfa em fraude em uma licitação cujo resultado beneficiou, indevidamente, a empresa de propriedade de seus irmãos. Indignado com tal atitude, Giuseppe resolveu, em nome da intangibilidade do patrimônio público e do princípio da moralidade administrativa, propor ação popular contra o Ministro de Estado Alfa, ingressando no juízo de primeira instância da justiça comum, não no Supremo Tribunal Federal. Sobre o caso, com base no Direito Constitucional e na jurisprudência do Supremo Tribunal Federal, assinale a afirmativa correta.",
    "alts": [
      "A ação não deve prosperar, uma vez que a competência para processá-la e julgá-la é do Supremo Tribunal Federal, e falta legitimidade ativa para o autor da ação, porque não possui a nacionalidade brasileira, não sendo, portanto, classificado como cidadão brasileiro.",
      "A ação deve prosperar, porque a competência para julgar a ação popular em tela é do juiz de primeira instância da justiça comum, e o autor da ação tem legitimidade ativa porque é cidadão no pleno gozo de seus direitos políticos, muito embora não faça parte da nação brasileira.",
      "A ação não deve prosperar, uma vez que a competência para julgar a mencionada ação popular é do Supremo Tribunal Federal, muito embora não falte legitimidade ad causam para o autor da ação, que é cidadão brasileiro, detentor da nacionalidade brasileira e no pleno gozo dos seus direitos políticos.",
      "A ação deve prosperar, porque a competência para julgar a ação popular em tela tanto pode ser do juiz de primeira instância da justiça comum quanto do Supremo Tribunal Federal, e não falta legitimidade ad causam para o autor da ação, já que integra o povo brasileiro."
    ],
    "certa": 1,
    "porque": "Qualquer cidadão é parte legítima para propor ação popular, inclusive o brasileiro naturalizado no pleno gozo dos direitos políticos, e a competência é do juízo de primeira instância (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 16"
  },
  {
    "id": "real-fgv-oab30-q17",
    "leiId": "constituicao-federal",
    "numero": "176",
    "ref": "CF/88 · Art. 176",
    "area": "Constitucional",
    "q": "Bento ficou surpreso ao ler, em um jornal de grande circulação, que um cidadão americano adquiriu fortuna ao encontrar petróleo em sua propriedade, situada no Estado do Texas. Acresça-se que um amigo, com formação na área de Geologia, tinha informado que as imensas propriedades de Bento possuíam rochas sedimentares normalmente presentes em regiões petrolíferas. Antes de pedir um aprofundado estudo geológico do terreno, Bento buscou um advogado especialista na matéria, a fim de saber sobre possíveis direitos econômicos que lhe caberiam como resultado da extração do petróleo em sua propriedade. O advogado respondeu que, segundo o sistema jurídico-constitucional brasileiro, caso seja encontrado petróleo na propriedade, Bento",
    "alts": [
      "poderá, por ser proprietário do solo e, por extensão, do subsolo de sua propriedade, explorar, per se, a atividade, auferindo para si os bônus e ônus econômicos advindos da exploração.",
      "receberá indenização justa e prévia pela desapropriação do terreno em que se encontra a jazida, mas não terá direito a qualquer participação nos resultados econômicos provenientes da atividade.",
      "terá assegurada, nos termos estabelecidos pela via legislativa ordinária, participação nos resultados econômicos decorrentes da exploração da referida atividade em sua propriedade.",
      "não terá direito a qualquer participação no resultado econômico da atividade, pois, embora seja proprietário do solo, as riquezas extraídas do subsolo são de propriedade exclusiva da União."
    ],
    "certa": 2,
    "porque": "É assegurada ao proprietário do solo a participação nos resultados da lavra de jazidas e demais recursos minerais, na forma da lei (CF/88 · Art. 176).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 17"
  },
  {
    "id": "real-fgv-oab30-q21",
    "leiId": "lindb",
    "numero": "10",
    "ref": "LINDB · Art. 10",
    "area": "Processo",
    "q": "Victor, após divorciar-se no Brasil, transferiu seu domicílio para os Estados Unidos. Os dois filhos brasileiros de sua primeira união continuaram vivendo no Brasil. Victor contraiu novo matrimônio nos Estados Unidos com uma cidadã norte-americana e, alguns anos depois, vem a falecer nos Estados Unidos, deixando um imóvel e aplicações financeiras nesse país. A regra de conexão do direito brasileiro estabelece que a sucessão de Victor será regida",
    "alts": [
      "pela lei brasileira, em razão da nacionalidade brasileira do de cujus.",
      "pela lei brasileira, porque o de cujus tem dois filhos brasileiros.",
      "pela lei norte-americana, em razão do último domicílio do de cujus.",
      "pela lei norte-americana, em razão do local da situação dos bens a serem partilhados."
    ],
    "certa": 2,
    "porque": "A sucessão por morte ou ausência obedece à lei do país em que domiciliado o defunto ou o desaparecido, qualquer que seja a natureza e a situação dos bens (LINDB · Art. 10).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 21"
  },
  {
    "id": "real-fgv-oab30-q22",
    "leiId": "ctn",
    "numero": "106",
    "ref": "CTN · Art. 106",
    "area": "Tributário",
    "q": "A sociedade empresária ABC Ltda. foi autuada pelo Fisco do Estado Z apenas pelo descumprimento de uma determinada obrigação tributária acessória, referente à fiscalização do ICMS prevista em lei estadual (mas sem deixar de recolher o tributo devido). Inconformada, realiza a impugnação administrativa por meio do auto de infração. Antes que sobreviesse a decisão administrativa da impugnação, outra lei estadual extingue a previsão da obrigação acessória que havia sido descumprida. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "A lei estadual não é instrumento normativo hábil para extinguir a previsão dessa obrigação tributária acessória referente ao ICMS, em virtude do caráter nacional desse tributo.",
      "O julgamento administrativo, nesse caso, deverá levar em consideração apenas a legislação tributária vigente na época do fato gerador.",
      "Não é possível a extinção dos efeitos da infração a essa obrigação tributária acessória após a lavratura do respectivo auto de infração.",
      "A superveniência da extinção da previsão dessa obrigação acessória, desde que não tenha havido fraude, nem ausência de pagamento de tributo, constitui hipótese de aplicação da legislação tributária a ato pretérito."
    ],
    "certa": 3,
    "porque": "A lei nova aplica-se a ato ou fato pretérito, não definitivamente julgado, quando deixe de defini-lo como infração, desde que não tenha havido fraude nem falta de pagamento do tributo devido (CTN · Art. 106).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 22"
  },
  {
    "id": "real-fgv-oab30-q23",
    "leiId": "constituicao-federal",
    "numero": "155",
    "ref": "CF/88 · Art. 155",
    "area": "Tributário",
    "q": "Otávio, domiciliado no Estado X, possui ações representativas do capital social da Sociedade BETA S/A, com sede no Estado Y, e decide doar parte da sua participação acionária a Mário, seu filho, então domiciliado no Estado Z. Com dúvidas quanto ao Estado para o qual deverá ser recolhido o imposto sobre a Transmissão Causa Mortis e Doação (ITCD) incidente nessa operação, Mário consulta seu escritório, destacando que o Estado Z estabelece alíquotas inferiores às praticadas pelos demais Estados. Com base nisso, assinale a afirmativa correta.",
    "alts": [
      "O ente competente para exigir o ITCD na operação em análise é o Estado X, onde tem domicílio o doador.",
      "O ITCD deverá ser recolhido ao Estado Y, uma vez que o bem a ser doado consiste em participação acionária relativa à sociedade ali estabelecida, e o imposto compete ao Estado da situação do bem.",
      "O ITCD deverá ser recolhido ao Estado Z, uma vez que o contribuinte do imposto é o donatário.",
      "Doador ou donatário poderão recolher o imposto ao Estado X ou ao Estado Z, pois o contribuinte do imposto é qualquer das partes na operação tributada."
    ],
    "certa": 0,
    "porque": "Na doação de bens móveis, títulos e créditos, o ITCD compete ao Estado onde tiver domicílio o doador (CF/88 · Art. 155).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 23"
  },
  {
    "id": "real-fgv-oab30-q24",
    "leiId": "constituicao-federal",
    "numero": "155",
    "ref": "CF/88 · Art. 155",
    "area": "Tributário",
    "q": "Projeto de Resolução do Senado Federal pretende fixar nacionalmente as alíquotas mínimas do Imposto sobre a Propriedade de Veículos Automotores (IPVA), tributo de competência estadual. Um Senador, membro da Comissão de Constituição, Justiça e Cidadania do Senado Federal, que terá de elaborar parecer sobre o tema, consulta você sobre sua opinião jurídica acerca desse projeto de Resolução. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "O Senado, por ser órgão do Poder Legislativo da União, não possui competência constitucional para, por Resolução, dispor sobre o tema, por se tratar de ingerência indevida da União na autonomia dos Estados.",
      "É lícito ao Senado instituir a referida Resolução, pois existe autorização expressa na Constituição para tal fixação por Resolução do Senado.",
      "A fixação de alíquota mínima de tributo, por mera Resolução do Senado, viola o princípio da legalidade tributária.",
      "Resolução do Senado poderia tratar do tema, desde que ratificada por ao menos dois terços dos membros do Conselho Nacional de Política Fazendária (CONFAZ)."
    ],
    "certa": 1,
    "porque": "O IPVA terá alíquotas mínimas fixadas pelo Senado Federal (CF/88 · Art. 155).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 24"
  },
  {
    "id": "real-fgv-oab30-q25",
    "leiId": "constituicao-federal",
    "numero": "155",
    "ref": "CF/88 · Art. 155",
    "area": "Tributário",
    "q": "O Estado Y concedeu, em 2018, por iniciativa própria e isoladamente, mediante uma lei ordinária estadual, isenção fiscal do Imposto sobre Circulação de Mercadorias e Serviços (ICMS) a um determinado setor de atividade econômica, como forma de atrair investimentos para aquele Estado. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "É suficiente lei ordinária estadual para a concessão de tal isenção de ICMS, por se tratar de tributo de competência estadual.",
      "Ainda que se trate de tributo de competência estadual, somente por lei estadual complementar seria possível a concessão de tal isenção de ICMS.",
      "A lei ordinária estadual pode conceder tal isenção de ICMS, desde que condicionada a uma contrapartida do contribuinte beneficiado.",
      "Apesar de se tratar de tributo de competência estadual, a concessão de tal isenção de ICMS pelo Estado deve ser precedida de deliberação dos Estados e do Distrito Federal (CONFAZ)."
    ],
    "certa": 3,
    "porque": "Cabe à lei complementar regular a forma como, mediante deliberação dos Estados e do Distrito Federal, isenções, incentivos e benefícios fiscais de ICMS serão concedidos e revogados (CF/88 · Art. 155).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 25"
  },
  {
    "id": "real-fgv-oab30-q26",
    "leiId": "ctn",
    "numero": "152",
    "ref": "CTN · Art. 152",
    "area": "Tributário",
    "q": "No final do ano de 2018, o Município X foi gravemente afetado por fortes chuvas que causaram grandes estragos na localidade. Em razão disso, a Assembleia Legislativa do Estado Y, em que está localizado o Município X, aprovou lei estadual ordinária concedendo moratória quanto ao pagamento do Imposto Predial e Territorial Urbano (IPTU) do ano subsequente, em favor de todos os contribuintes desse imposto situados no Município X. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "Lei ordinária não é espécie normativa adequada para concessão de moratória.",
      "Lei estadual pode conceder moratória de IPTU, em situação de calamidade pública ou de guerra externa ou sua iminência.",
      "Lei estadual não pode, em nenhuma hipótese, conceder moratória de IPTU.",
      "A referida moratória somente poderia ser concedida mediante despacho da autoridade administrativa em caráter individual."
    ],
    "certa": 2,
    "porque": "A moratória só pode ser concedida pela pessoa jurídica de direito público competente para instituir o tributo, de modo que lei estadual não pode conceder moratória de IPTU, imposto municipal (CTN · Art. 152).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 26"
  },
  {
    "id": "real-fgv-oab30-q32",
    "leiId": "ctn",
    "numero": "78",
    "ref": "CTN · Art. 78",
    "area": "Administrativo",
    "q": "Após comprar um terreno, Roberto iniciou a construção de sua casa, sem prévia licença, avançando para além dos limites de sua propriedade e ocupando parcialmente a via pública, inclusive com possibilidade de desabamento de parte da obra e risco à integridade dos pedestres. No regular exercício da fiscalização da ocupação do solo urbano, o poder público municipal, observadas as formalidades legais, valendo-se da prerrogativa de direito público que, calcada na lei, autoriza-o a restringir o uso e o gozo da liberdade e da propriedade privada em favor do interesse da coletividade, determinou que Roberto demolisse a parte irregular da obra. O poder administrativo que fundamentou a determinação do Município é o poder",
    "alts": [
      "de hierarquia, e, pelo seu atributo da coercibilidade, o particular é obrigado a obedecer às ordens emanadas pelos agentes públicos, que estão em nível de superioridade hierárquica e podem usar meios indiretos de coerção para fazer valer a supremacia do interesse público sobre o privado.",
      "disciplinar, e o particular está sujeito às sanções impostas pela Administração Pública, em razão do atributo da imperatividade, desde que haja a prévia e imprescindível chancela por parte do Poder Judiciário.",
      "regulamentar, e os agentes públicos estão autorizados a realizar atos concretos para aplicar a lei, ainda que tenham que se valer do atributo da autoexecutoriedade, a fim de concretizar suas determinações, independentemente de prévia ordem judicial.",
      "de polícia, e a fiscalização apresenta duplo aspecto: um preventivo, por meio do qual os agentes públicos procuram impedir um dano social, e um repressivo, que, face à transgressão da norma de polícia, redunda na aplicação de uma sanção."
    ],
    "certa": 3,
    "porque": "O poder de polícia é a atividade da administração pública que, limitando ou disciplinando direito, interesse ou liberdade, regula ato ou abstenção em razão do interesse público, com atuação preventiva e repressiva (CTN · Art. 78).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 32"
  },
  {
    "id": "real-fgv-oab30-q35",
    "leiId": "codigo-civil",
    "numero": "457",
    "ref": "CC · Art. 457",
    "area": "Civil",
    "q": "Joana doou a Renata um livro raro de Direito Civil, que constava da coleção de sua falecida avó, Marta. Esta, na condição de testadora, havia destinado a biblioteca como legado, em testamento, para sua neta, Joana (legatária). Renata se ofereceu para visitar a biblioteca, circunstância na qual se encantou com a coleção de clássicos franceses. Renata, então, ofereceu-se para adquirir, ao preço de R$ 1.000,00 (mil reais), todos os livros da coleção, oportunidade em que foi informada, por Joana, acerca da existência de ação que corria na Vara de Sucessões, movida pelos herdeiros legítimos de Marta. A ação visava impugnar a validade do testamento e, por conseguinte, reconhecer a ineficácia do legado (da biblioteca) recebido por Joana. Mesmo assim, Renata decidiu adquirir a coleção, pagando o respectivo preço. Diante de tais situações, assinale a afirmativa correta.",
    "alts": [
      "Quanto aos livros adquiridos pelo contrato de compra e venda, Renata não pode demandar Joana pela evicção, pois sabia que a coisa era litigiosa.",
      "Com relação ao livro recebido em doação, Joana responde pela evicção, especialmente porque, na data da avença, Renata não sabia da existência de litígio.",
      "A informação prestada por Joana a Renata, acerca da existência de litígio sobre a biblioteca que recebeu em legado, deve ser interpretada como cláusula tácita de reforço da responsabilidade pela evicção.",
      "O contrato gratuito firmado entre Renata e Joana classifica-se como contrato de natureza aleatória, pois Marta soube posteriormente do risco da perda do bem pela evicção."
    ],
    "certa": 0,
    "porque": "Não pode o adquirente demandar pela evicção se sabia que a coisa era alheia ou litigiosa (CC · Art. 457).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 35"
  },
  {
    "id": "real-fgv-oab30-q36",
    "leiId": "codigo-civil",
    "numero": "485",
    "ref": "CC · Art. 485",
    "area": "Civil",
    "q": "Vilmar, produtor rural, possui contratos de compra e venda de safra com diversos pequenos proprietários. Com o intuito de adquirir novos insumos, Vilmar procurou Geraldo, no intuito de adquirir sua safra, cuja expectativa de colheita era de cinco toneladas de milho, que, naquele momento, estava sendo plantado em sua fazenda. Como era a primeira vez que Geraldo contratava com Vilmar, ele ficou em dúvida quanto à estipulação do preço do contrato. Considerando a natureza aleatória do contrato, bem como a dúvida das partes a respeito da estipulação do preço deste, assinale a afirmativa correta.",
    "alts": [
      "A estipulação do preço do contrato entre Vilmar e Geraldo pode ser deixada ao arbítrio exclusivo de uma das partes.",
      "Se Vilmar contratar com Geraldo a compra da colheita de milho, mas, por conta de uma praga inesperada, para cujo evento o agricultor não tiver concorrido com culpa, e este não conseguir colher nenhuma espiga, Vilmar não deverá lhe pagar nada, pois não recebeu o objeto contratado.",
      "Se Vilmar contratar com Geraldo a compra das cinco toneladas de milho, tendo sido plantado o exato número de sementes para cumprir tal quantidade, e se, apesar disso, somente forem colhidas três toneladas de milho, em virtude das poucas chuvas, Geraldo não receberá o valor total, em virtude da entrega em menor quantidade.",
      "A estipulação do preço do contrato entre Vilmar e Geraldo poderá ser deixada ao arbítrio de terceiro, que, desde logo, prometerem designar."
    ],
    "certa": 3,
    "porque": "A fixação do preço pode ser deixada ao arbítrio de terceiro, que os contratantes logo designarem ou prometerem designar (CC · Art. 485).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 36"
  },
  {
    "id": "real-fgv-oab30-q37",
    "leiId": "codigo-civil",
    "numero": "418",
    "ref": "CC · Art. 418",
    "area": "Civil",
    "q": "Lucas, interessado na aquisição de um carro seminovo, procurou Leonardo, que revende veículos usados. Ao final das tratativas, e para garantir que o negócio seria fechado, Lucas pagou a Leonardo um percentual do valor do veículo, a título de sinal. Após a celebração do contrato, porém, Leonardo informou a Lucas que, infelizmente, o carro que haviam negociado já havia sido prometido informalmente para um outro comprador, velho amigo de Leonardo, motivo pelo qual Leonardo não honraria a avença. Frustrado, diante do inadimplemento de Leonardo, Lucas procurou você, como advogado(a), para orientá-lo. Nesse caso, assinale a opção que apresenta a orientação dada.",
    "alts": [
      "Leonardo terá de restituir a Lucas o valor pago a título de sinal, com atualização monetária, juros e honorários de advogado, mas não o seu equivalente.",
      "Leonardo terá de restituir a Lucas o valor pago a título de sinal, mais o seu equivalente, com atualização monetária, juros e honorários de advogado.",
      "Leonardo terá de restituir a Lucas apenas metade do valor pago a título de sinal, pois informou, tão logo quanto possível, que não cumpriria o contrato.",
      "Leonardo não terá de restituir a Lucas o valor pago a título de sinal, pois este é computado como início de pagamento, o qual se perde em caso de inadimplemento."
    ],
    "certa": 1,
    "porque": "Na inexecução por parte de quem recebeu as arras, quem as deu pode ter o contrato por desfeito e exigir a devolução mais o equivalente, com atualização monetária, juros e honorários de advogado (CC · Art. 418).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 37"
  },
  {
    "id": "real-fgv-oab30-q38",
    "leiId": "codigo-civil",
    "numero": "1962",
    "ref": "CC · Art. 1.962",
    "area": "Civil",
    "q": "Juliana, Lorena e Júlia são filhas de Hermes, casado com Dóris. Recentemente, em razão de uma doença degenerativa, Hermes tornou-se paraplégico e começou a exigir cuidados maiores para a manutenção de sua saúde. Nesse cenário, Dóris e as filhas Juliana e Júlia se revezavam a fim de suprir as necessidades de Hermes, causadas pela enfermidade. Quanto a Lorena, esta deixou de visitar o pai após este perder o movimento das pernas, recusando-se a colaborar com a família, inclusive financeiramente. Diante desse contexto, Hermes procura você, como advogado(a), para saber quais medidas ele poderá tomar para que, após sua morte, seu patrimônio não seja transmitido a Lorena. Sobre o caso apresentado, assinale a afirmativa correta.",
    "alts": [
      "A pretensão de Hermes não poderá ser concretizada segundo o Direito brasileiro, visto que o descendente, herdeiro necessário, não poderá ser privado de sua legítima pelo ascendente, em nenhuma hipótese.",
      "Não é necessário que Hermes realize qualquer disposição ainda em vida, pois o abandono pelos descendentes é causa legal de exclusão da sucessão do ascendente, por indignidade.",
      "Existe a possibilidade de deserdar o herdeiro necessário por meio de testamento, mas apenas em razão de ofensa física, injúria grave e relações ilicítas com madastra ou padrasto atribuídas ao descendente.",
      "É possível que Hermes disponha sobre deserdação de Lorena em testamento, indicando, expressamente, o seu desamparo em momento de grave enfermidade como causa que justifica esse ato."
    ],
    "certa": 3,
    "porque": "Autoriza a deserdação dos descendentes por seus ascendentes, entre outras causas, o desamparo do ascendente em alienação mental ou grave enfermidade (CC · Art. 1.962).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 38"
  },
  {
    "id": "real-fgv-oab30-q39",
    "leiId": "codigo-civil",
    "numero": "5",
    "ref": "CC · Art. 5º",
    "area": "Civil",
    "q": "Alberto, adolescente, obteve autorização de seus pais para casar-se aos dezesseis anos de idade com sua namorada Gabriela. O casal viveu feliz nos primeiros meses de casamento, mas, após certo tempo de convivência, começaram a ter constantes desavenças. Assim, a despeito dos esforços de ambos para que o relacionamento progredisse, os dois se divorciaram pouco mais de um ano após o casamento. Muito frustrado, Alberto decidiu reunir algumas economias e adquiriu um pacote turístico para viajar pelo mundo e tentar esquecer o ocorrido. Considerando que Alberto tinha dezessete anos quando celebrou o contrato com a agência de turismo e que o fez sem qualquer participação de seus pais, o contrato é",
    "alts": [
      "válido, pois Alberto é plenamente capaz.",
      "nulo, pois Alberto é absolutamente incapaz.",
      "anulável, pois Alberto é relativamente incapaz.",
      "ineficaz, pois Alberto não pediu a anuência de Gabriela."
    ],
    "certa": 0,
    "porque": "A menoridade cessa pelo casamento, de modo que Alberto, mesmo com dezessete anos após o divórcio, é plenamente capaz (CC · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 39"
  },
  {
    "id": "real-fgv-oab30-q40",
    "leiId": "codigo-civil",
    "numero": "563",
    "ref": "CC · Art. 563",
    "area": "Civil",
    "q": "Lucas, um grande industrial do ramo de couro, decidiu ajudar Pablo, seu amigo de infância, na abertura do seu primeiro negócio: uma pequena fábrica de sapatos. Lucas doou 50 prensas para a fábrica, mas Pablo achou pouco e passou a constantemente importunar o amigo com novas solicitações. Após sucessivos e infrutíferos pedidos de empréstimos de toda ordem, a relação entre os dois se desgasta a tal ponto que Pablo, totalmente fora de controle, atenta contra a vida de Lucas. Este, porém, sobrevive ao atentado e decide revogar a doação feita a Pablo. Ocorre que Pablo havia constituído penhor sobre as prensas, doadas por Lucas, para obter um empréstimo junto ao Banco XPTO, mas, para não interromper a produção, manteve as prensas em sua fábrica. Diante do exposto, assinale a afirmativa correta.",
    "alts": [
      "Para a constituição válida do penhor, é necessário que as coisas empenhadas estejam em poder do credor. Como isso não ocorreu, o penhor realizado por Pablo é nulo.",
      "Tendo em vista que o Banco XPTO figura como terceiro de má-fé, a realização do penhor é causa impeditiva da revogação da doação feita por Lucas.",
      "Como causa superveniente da resolução da propriedade de Pablo, a revogação da doação operada por Lucas não interfere no direito de garantia dado ao Banco XPTO.",
      "Em razão da tentativa de homicídio, a revogação da doação é automática, razão pela qual os direitos adquiridos pelo Banco XPTO resolvem-se junto com a propriedade de Pablo."
    ],
    "certa": 2,
    "porque": "A revogação da doação por ingratidão não prejudica os direitos adquiridos por terceiros, como o penhor dado ao banco (CC · Art. 563).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 40"
  },
  {
    "id": "real-fgv-oab30-q41",
    "leiId": "codigo-civil",
    "numero": "1647",
    "ref": "CC · Art. 1.647",
    "area": "Civil",
    "q": "Arnaldo, publicitário, é casado com Silvana, advogada, sob o regime de comunhão parcial de bens. Silvana sempre considerou diversificar sua atividade profissional e pensa em se tornar sócia de uma sociedade empresária do ramo de tecnologia. Para realizar esse investimento, pretende vender um apartamento adquirido antes de seu casamento com Arnaldo; este, mais conservador na área negocial, não concorda com a venda do bem para empreender. Sobre a situação descrita, assinale a afirmativa correta.",
    "alts": [
      "Silvana não precisa de autorização de Arnaldo para alienar o apartamento, pois destina-se ao incremento da renda familiar.",
      "A autorização de Arnaldo para alienação por Silvana é necessária, por conta do regime da comunhão parcial de bens.",
      "Silvana não precisa de autorização de Arnaldo para alienar o apartamento, pois se trata de bem particular.",
      "A autorização de Arnaldo para alienação por Silvana é necessária e decorre do casamento, independentemente do regime de bens."
    ],
    "certa": 1,
    "porque": "Nenhum dos cônjuges pode, sem autorização do outro, exceto no regime da separação absoluta, alienar ou gravar de ônus real os bens imóveis, ainda que particulares (CC · Art. 1.647).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 41"
  },
  {
    "id": "real-fgv-oab30-q42",
    "leiId": "eca",
    "numero": "241-C",
    "ref": "ECA · Art. 241-C",
    "area": "Infância",
    "q": "Roberta produziu, em seu computador, vídeo de animação em que se percebe a simulação de atos pornográficos entre crianças. O vídeo não mostra nenhuma imagem reconhecível, nenhuma pessoa identificável, mas apresenta, inequivocamente, figuras de crianças, e bem jovens. Sobre o fato apresentado, sob a perspectiva do Estatuto da Criança e do Adolescente, assinale a afirmativa correta.",
    "alts": [
      "Não é ilícito penal: o crime ocorre quando se simula a atividade pornográfica com imagens reais de crianças.",
      "É crime, pois o Estatuto da Criança e do Adolescente prevê a conduta típica de simular a participação de criança ou adolescente em cena pornográfica por meio de qualquer forma de representação visual.",
      "É crime se houver a divulgação pública do filme, pois a mera produção de filme envolvendo simulacro de imagem de criança ou adolescente em situação pornográfica não é reprovada pelo Estatuto da Criança e do Adolescente.",
      "Não é ilícito penal, pois a animação somente se afigura como simulação suficientemente apta a despertar a reprovabilidade criminal se reproduzir a imagem real de alguma criança diretamente identificável."
    ],
    "certa": 1,
    "porque": "É crime simular a participação de criança ou adolescente em cena pornográfica por meio de adulteração, montagem ou modificação de fotografia, vídeo ou qualquer outra forma de representação visual (ECA · Art. 241-C).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 42"
  },
  {
    "id": "real-fgv-oab30-q43",
    "leiId": "eca",
    "numero": "207",
    "ref": "ECA · Art. 207",
    "area": "Infância",
    "q": "Pedro, 16 anos, foi apreendido em flagrante quando subtraía um aparelho de som de uma loja. Questionado sobre sua família, disse não ter absolutamente nenhum familiar conhecido. Encaminhado à autoridade competente, foi-lhe designado defensor dativo, diante da completa carência de pessoas que por ele pudessem responder. Após a prática dos atos iniciais, Pedro requereu ao juiz a substituição do seu defensor por um advogado conhecido, por não ter se sentido bem assistido tecnicamente, não confiando no representante originariamente designado. Com base nessa narrativa, assinale a afirmativa correta.",
    "alts": [
      "É direito do adolescente ter seu defensor substituído por outro de sua preferência, uma vez que não deposita confiança no que lhe foi designado.",
      "A defesa técnica deve permanecer incumbida ao defensor atualmente designado, pois não é facultado ao adolescente optar por sua substituição.",
      "O processo deve ser suspenso, adiando-se os atos até que seja solucionada a questão da representação do adolescente.",
      "A substituição somente deverá ser realizada se evidenciada imperícia técnica, não podendo a mera preferência do adolescente ser motivo para a substituição."
    ],
    "certa": 0,
    "porque": "Se o adolescente não tiver defensor, ser-lhe-á nomeado pelo juiz, ressalvado o direito de, a todo tempo, constituir outro de sua preferência (ECA · Art. 207).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 43"
  },
  {
    "id": "real-fgv-oab30-q44",
    "leiId": "cdc",
    "numero": "18",
    "ref": "CDC · Art. 18",
    "area": "Consumidor",
    "q": "Durante período de intenso calor, o Condomínio do Edifício X, por seu representante, adquiriu, junto à sociedade empresária Equipamentos Aquáticos, peças plásticas recreativas próprias para uso em piscinas, produzidas com material atóxico. Na primeira semana de uso, os produtos soltaram gradualmente sua tinta na vestimenta dos usuários, o que gerou apenas problema estético, na medida em que a pigmentação era atóxica e podia ser removida facilmente das roupas dos usuários por meio de uso de sabão. O Condomínio do Edifício X, por seu representante, procurou você, como advogado(a), buscando orientação para receber de volta o valor pago e ser indenizado pelos danos morais suportados. Nesse caso, cuida-se de",
    "alts": [
      "fato do produto, sendo excluída a responsabilidade civil da sociedade empresária, respondendo pelo evento o fabricante das peças; não cabe indenização por danos extrapatrimoniais, por ser o Condomínio pessoa jurídica, que não sofre essa modalidade de dano.",
      "inaplicabilidade do CDC, haja vista a natureza da relação jurídica estabelecida entre o Condomínio e a sociedade empresária, cabendo a responsabilização civil com base nas regras gerais de Direito Civil, e incabível pleitear indenização por danos morais, por ter o Condomínio a qualidade de pessoa jurídica.",
      "aplicabilidade do CDC somente por meio de medida de defesa coletiva dos condôminos, cuja legitimidade será exercida pelo Condomínio, na defesa dos interesses a título coletivo.",
      "vício do produto, sendo solidária a responsabilidade da sociedade empresária e do fabricante das peças; o Condomínio do Edifício X é parte legítima para ingressar individualmente com a medida judicial por ser consumidor, segundo a teoria finalista mitigada."
    ],
    "certa": 3,
    "porque": "Os fornecedores de produtos de consumo duráveis ou não duráveis respondem solidariamente pelos vícios de qualidade ou quantidade que os tornem impróprios ou inadequados ao consumo ou lhes diminuam o valor (CDC · Art. 18).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 44"
  },
  {
    "id": "real-fgv-oab30-q45",
    "leiId": "cdc",
    "numero": "97",
    "ref": "CDC · Art. 97",
    "area": "Consumidor",
    "q": "O Ministério Público ajuizou ação coletiva em face de Vaquinha Laticínios, em função do descumprimento de normas para o transporte de alimentos lácteos. A sentença condenou a ré ao pagamento de indenização a ser revertida em favor de um fundo específico, bem como a indenizar os consumidores genericamente considerados, além de determinar a publicação da parte dispositiva da sentença em jornais de grande circulação, a fim de que os consumidores tomassem ciência do ato judicial. João, leitor de um dos jornais, procurou você como advogado(a) para saber de seus direitos, uma vez que era consumidor daqueles produtos. Nesse caso, à luz do Código do Consumidor, trata-se de hipótese",
    "alts": [
      "de interesse difuso; por esse motivo, as indenizações pelos prejuízos individuais de João perderão preferência no concurso de crédito frente às condenações decorrentes das ações civis públicas derivadas do mesmo evento danoso.",
      "de interesses individuais homogêneos; nesses casos, tem-se, por inviável, a liquidação e execução individual, devendo João aguardar que o Ministério Público, autor da ação, receba a verba indenizatória genérica para, então, habilitar-se como interessado junto ao referido órgão.",
      "de interesses coletivos; em razão disso, João poderá liquidar e executar a sentença individualmente, mas o mesmo direito não poderia ser exercido por seus sucessores, sendo inviável a sucessão processual na hipótese.",
      "de interesses individuais homogêneos; João pode, em legitimidade originária ou por seus sucessores, por meio de processo de liquidação, provar a existência do seu dano pessoal e do nexo causal, a fim de quantificá-lo e promover a execução."
    ],
    "certa": 3,
    "porque": "A liquidação e a execução da sentença em direitos individuais homogêneos podem ser promovidas pela vítima e seus sucessores, provados o dano pessoal e o nexo causal (CDC · Art. 97).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 45"
  },
  {
    "id": "real-fgv-oab30-q48",
    "leiId": "falencias",
    "numero": "62",
    "ref": "LRF · Art. 62",
    "area": "Empresarial",
    "q": "Além da impontualidade, a falência pode ser decretada pela prática de atos de falência por parte do devedor empresário individual ou dos administradores da sociedade empresária. Assinale a opção que constitui um ato de falência por parte do devedor.",
    "alts": [
      "Deixar de pagar, no vencimento, obrigação líquida materializada em título executivo protestado por falta de pagamento, cuja soma ultrapasse o equivalente a 40 (quarenta) salários mínimos na data do pedido de falência.",
      "Transferir, durante a recuperação judicial, estabelecimento a terceiro sem o consentimento de todos os credores e sem ficar com bens suficientes para solver seu passivo, em cumprimento à disposição de plano de recuperação.",
      "Não pagar, depositar ou nomear à penhora, no prazo de 3 (três) dias, contados da citação, bens suficientes para garantir a execução.",
      "Deixar de cumprir, no prazo estabelecido, obrigação assumida no plano de recuperação judicial, após o cumprimento de todas as obrigações previstas no plano que vencerem até dois anos depois da concessão da recuperação judicial."
    ],
    "certa": 3,
    "porque": "Após o período de fiscalização da recuperação judicial, no descumprimento de qualquer obrigação do plano, qualquer credor poderá requerer a execução específica ou a falência (LRF · Art. 62).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 48"
  },
  {
    "id": "real-fgv-oab30-q49",
    "leiId": "propriedade-industrial",
    "numero": "225",
    "ref": "LPI · Art. 225",
    "area": "Empresarial",
    "q": "Amambaí Inovação e Engenharia S/A obteve, junto ao Instituto Nacional da Propriedade Industrial (INPI), patente de invenção no ano de 2013. Dois anos após, chegou ao conhecimento dos administradores a prática de atos violadores de direitos de patente. No entanto, a ação para reparação de dano causado ao direito de propriedade industrial só foi intentada no ano de 2019. Você é consultado(a), como advogado(a), sobre o caso. Assinale a opção que apresenta seu parecer.",
    "alts": [
      "A reparação do dano causado pode ser pleiteada, porque o direito de patente é protegido por 20 (vinte) anos, a contar da data do depósito.",
      "A pretensão indenizatória, na data da propositura da ação, encontrava-se prescrita, em razão do decurso de mais de 3 (três) anos.",
      "A pretensão indenizatória, na data da propositura da ação, não se encontrava prescrita porque o prazo de 5 (cinco) anos não havia se esgotado.",
      "A reparação do dano causado não pode ser pleiteada, porque a patente concedida não foi objeto de licenciamento pelo seu titular."
    ],
    "certa": 2,
    "porque": "Prescreve em cinco anos a ação para reparação de dano causado ao direito de propriedade industrial (LPI · Art. 225).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 49"
  },
  {
    "id": "real-fgv-oab30-q51",
    "leiId": "cpc",
    "numero": "334",
    "ref": "CPC · Art. 334",
    "area": "Processo",
    "q": "Carolina foi citada para comparecer com seu advogado ao Centro Judiciário de Solução de Conflitos (CEJUSC) da comarca da capital, para Audiência de Mediação (Art. 334 do CPC), interessada em restabelecer o diálogo com Nestor, seu ex-marido. O fato de o advogado de seu ex-cônjuge conversar intimamente com o mediador Teófilo, que asseverava ter celebrado cinco acordos na qualidade de mediador na última semana, retirou sua concentração e a deixou desconfiada da lisura daquela audiência. Não tendo sido possível o acordo nessa primeira oportunidade, foi marcada uma nova sessão de mediação para buscar a composição entre as partes, quinze dias mais tarde. Sobre o caso narrado, assinale a afirmativa correta.",
    "alts": [
      "Carolina pode comparecer sem seu advogado na próxima sessão de mediação.",
      "O advogado só pode atuar como mediador no CEJUSC se realizar concurso público específico para integrar quadro próprio do tribunal.",
      "Pode haver mais de uma sessão destinada à conciliação e à mediação, não podendo exceder 2 (dois) meses da data de realização da primeira sessão, desde que necessária(s) à composição das partes.",
      "O mediador judicial pode atuar como advogado da parte no CEJUSC, pois o CPC apenas impede o exercício da advocacia nos juízos em que desempenhe suas funções."
    ],
    "certa": 2,
    "porque": "Pode haver mais de uma sessão de conciliação e mediação, não podendo exceder a dois meses da data da primeira sessão, desde que necessárias à composição das partes (CPC · Art. 334).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 51"
  },
  {
    "id": "real-fgv-oab30-q52",
    "leiId": "cpc",
    "numero": "343",
    "ref": "CPC · Art. 343",
    "area": "Processo",
    "q": "João dirigia seu carro a caminho do trabalho quando, ao virar em uma esquina, foi atingido por Fernando, que seguia na faixa ao lado. Diante dos danos ocasionados a seu veículo, João ingressou com ação, junto a uma Vara Cível, em face de Fernando, alegando que este trafegava pela faixa que teria como caminho obrigatório a rua para onde aquele seguiria. Realizada a citação, Fernando procurou seu advogado, alegando que, além de oferecer sua defesa nos autos daquele processo, gostaria de formular pedido contra João, uma vez que este teria invadido a faixa sem antes acionar a “seta”, sendo, portanto, o verdadeiro culpado pelo acidente. Considerando o caso narrado, o advogado de Fernando deve",
    "alts": [
      "instruí-lo a ajuizar nova ação, uma vez que não é possível formular pedido contra quem deu origem ao processo.",
      "informar-lhe que poderá, na contestação, propor reconvenção para manifestar pretensão própria, sendo desnecessária a conexão com a ação principal ou com o fundamento da defesa, bastando a identidade das partes.",
      "informar-lhe sobre a possibilidade de propor a reconvenção, advertindo-o, porém, que, caso João desista da ação, a reconvenção restará prejudicada.",
      "informar-lhe que poderá, na contestação, propor reconvenção para manifestar pretensão própria, desde que conexa com a ação principal ou com o fundamento da defesa."
    ],
    "certa": 3,
    "porque": "Na contestação, é lícito ao réu propor reconvenção para manifestar pretensão própria, conexa com a ação principal ou com o fundamento da defesa (CPC · Art. 343).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 52"
  },
  {
    "id": "real-fgv-oab30-q53",
    "leiId": "cpc",
    "numero": "357",
    "ref": "CPC · Art. 357",
    "area": "Processo",
    "q": "Um advogado, com estudos apurados em torno das regras do CPC, resolve entrar em contato com o patrono da parte adversa de um processo em que atua. Sua intenção é tentar um saneamento compartilhado do processo. Diante disso, acerca das situações que autorizam a prática de negócios jurídicos processuais, assinale a afirmativa correta.",
    "alts": [
      "As partes poderão apresentar ao juiz a delimitação consensual das questões de fato e de direito da demanda litigiosa.",
      "As partes não poderão, na fase de saneamento, definir a inversão consensual do ônus probatório, uma vez que a regra sobre produção de provas é matéria de ordem pública.",
      "As partes poderão abrir mão do princípio do contraditório consensualmente de forma integral, em prol do princípio da duração razoável do processo.",
      "As partes poderão afastar a audiência de instrução e julgamento, mesmo se houver provas orais a serem produzidas no feito e que sejam essenciais à solução da controvérsia."
    ],
    "certa": 0,
    "porque": "As partes podem apresentar ao juiz, para homologação, delimitação consensual das questões de fato e de direito sobre as quais recairá a atividade probatória (CPC · Art. 357).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 53"
  },
  {
    "id": "real-fgv-oab30-q54",
    "leiId": "cpc",
    "numero": "130",
    "ref": "CPC · Art. 130",
    "area": "Processo",
    "q": "Daniel, sensibilizado com a necessidade de Joana em alugar um apartamento, disponibiliza-se a ser seu fiador no contrato de locação, fazendo constar nele cláusula de benefício de ordem. Um ano e meio após a assinatura do contrato, Daniel é citado em ação judicial visando à cobrança de aluguéis atrasados. Ciente de que Joana possui bens suficientes para fazer frente à dívida contraída, Daniel consulta você, como advogado(a), sobre a possibilidade de Joana também figurar no polo passivo da ação. Diante do caso narrado, assinale a opção que apresenta a modalidade de intervenção de terceiros a ser arguida por Daniel em sua contestação.",
    "alts": [
      "Assistência.",
      "Denunciação da lide.",
      "Chamamento ao processo.",
      "Nomeação à autoria."
    ],
    "certa": 2,
    "porque": "É admissível o chamamento ao processo, requerido pelo réu, do afiançado, na ação em que o fiador for réu (CPC · Art. 130).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 54"
  },
  {
    "id": "real-fgv-oab30-q55",
    "leiId": "cpc",
    "numero": "1012",
    "ref": "CPC · Art. 1.012",
    "area": "Processo",
    "q": "Cláudio, em face da execução por título extrajudicial que lhe moveu Daniel, ajuizou embargos à execução, os quais foram julgados improcedentes. O advogado de Cláudio, inconformado, interpõe recurso de apelação. Uma semana após a interposição do referido recurso, o advogado de Daniel requer a penhora de um automóvel pertencente a Cláudio. Diante do caso concreto e considerando que o juízo não concedeu efeito suspensivo aos embargos, assinale a afirmativa correta.",
    "alts": [
      "A penhora foi indevida, tendo em vista que os embargos à execução possuem efeito suspensivo decorrente de lei.",
      "O recurso de apelação interposto por Cláudio é dotado de efeito suspensivo por força de lei, tornando a penhora incorreta.",
      "A apelação interposta em face de sentença que julga improcedentes os embargos à execução é dotada de efeito meramente devolutivo, o que não impede a prática de atos de constrição patrimonial, tal como a penhora.",
      "O recurso de apelação não deve ser conhecido, pois o pronunciamento judicial que julga os embargos do executado tem natureza jurídica de decisão interlocutória, devendo ser impugnada por meio de agravo de instrumento."
    ],
    "certa": 2,
    "porque": "Começa a produzir efeitos imediatamente após a publicação a sentença que julga improcedentes os embargos do executado, sem efeito suspensivo da apelação (CPC · Art. 1.012).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 55"
  },
  {
    "id": "real-fgv-oab30-q58",
    "leiId": "execucao-penal",
    "numero": "181",
    "ref": "LEP · Art. 181",
    "area": "Penal",
    "q": "Gabriel foi condenado pela prática de um crime de falso testemunho, sendo-lhe aplicada a pena de 03 anos de reclusão, em regime inicial aberto, substituída a pena privativa de liberdade por duas restritivas de direitos (prestação de serviços à comunidade e limitação de final de semana). Após cumprir o equivalente a 01 ano da pena aplicada, Gabriel deixa de cumprir a prestação de serviços à comunidade. Ao ser informado sobre tal situação pela entidade beneficiada, o juiz da execução, de imediato, converte a pena restritiva de direitos em privativa de liberdade, determinando o cumprimento dos 03 anos da pena imposta em regime semiaberto, já que Gabriel teria demonstrado não preencher as condições para cumprimento de pena em regime aberto. Para impugnar a decisão, o(a) advogado(a) de Gabriel deverá alegar que a conversão da pena restritiva de direitos em privativa de liberdade",
    "alts": [
      "foi válida, mas o regime inicial a ser observado é o aberto, fixado na sentença, e não o semiaberto.",
      "foi válida, inclusive sendo possível ao magistrado determinar a regressão ao regime semiaberto, restando a Gabriel cumprir apenas 02 anos de pena privativa de liberdade, pois os serviços à comunidade já prestados são considerados pena cumprida.",
      "não foi válida, pois o descumprimento da prestação de serviços à comunidade não é causa a justificar a conversão em privativa de liberdade.",
      "não foi válida, pois, apesar de possível a conversão em privativa de liberdade pelo descumprimento da prestação de serviços à comunidade, deveria o apenado ser previamente intimado para justificar o descumprimento."
    ],
    "certa": 3,
    "porque": "A pena de prestação de serviços à comunidade só é convertida em privativa de liberdade quando o descumprimento é injustificado, o que exige prévia intimação do apenado para justificá-lo (LEP · Art. 181).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 58"
  },
  {
    "id": "real-fgv-oab30-q59",
    "leiId": "codigo-penal",
    "numero": "25",
    "ref": "CP · Art. 25",
    "area": "Penal",
    "q": "Enquanto assistia a um jogo de futebol em um bar, Francisco começou a provocar Raul, dizendo que seu clube, que perdia a partida, seria rebaixado. Inconformado com a indevida provocação, Raul, que estava acompanhado de um cachorro de grande porte, atiça o animal a atacar Francisco, o que efetivamente acontece. Na tentativa de se defender, Francisco desfere uma facada no cachorro de Raul, o qual vem a falecer. O fato foi levado à autoridade policial, que instaurou inquérito para apuração. Francisco, então, contrata você, na condição de advogado(a), para patrocinar seus interesses. Considerando os fatos narrados, com relação à conduta praticada por Francisco, você, como advogado(a), deverá esclarecer que seu cliente",
    "alts": [
      "não poderá alegar qualquer excludente de ilicitude, em razão de sua provocação anterior.",
      "atuou escorado na excludente de ilicitude da legítima defesa.",
      "praticou conduta atípica, pois a vida do animal não é protegida penalmente.",
      "atuou escorado na excludente de ilicitude do estado de necessidade."
    ],
    "certa": 1,
    "porque": "Entende-se em legítima defesa quem, usando moderadamente dos meios necessários, repele injusta agressão, atual ou iminente, a direito seu ou de outrem, inclusive o ataque de animal atiçado pelo dono (CP · Art. 25).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 59"
  },
  {
    "id": "real-fgv-oab30-q60",
    "leiId": "codigo-penal",
    "numero": "155",
    "ref": "CP · Art. 155",
    "area": "Penal",
    "q": "Mário trabalhava como jardineiro na casa de uma família rica, sendo tratado por todos como um funcionário exemplar, com livre acesso a toda a residência, em razão da confiança estabelecida. Certo dia, enfrentando dificuldades financeiras, Mário resolveu utilizar o cartão bancário de seu patrão, Joaquim, e, tendo conhecimento da respectiva senha, promoveu o saque da quantia de R$ 1.000,00 (mil reais). Joaquim, ao ser comunicado pelo sistema eletrônico do banco sobre o saque feito em sua conta, efetuou o bloqueio do cartão e encerrou sua conta. Sem saber que o cartão se encontrava bloqueado e a conta encerrada, Mário tentou novo saque no dia seguinte, não obtendo êxito. De posse das filmagens das câmeras de segurança do banco, Mário foi identificado como o autor dos fatos, tendo admitido a prática delitiva. Preocupado com as consequências jurídicas de seus atos, Mário procurou você, como advogado(a), para esclarecimentos em relação à tipificação de sua conduta. Considerando as informações expostas, sob o ponto de vista técnico, você, como advogado(a) de Mário, deverá esclarecer que sua conduta configura",
    "alts": [
      "os crimes de furto simples consumado e de furto simples tentado, na forma continuada.",
      "os crimes de furto qualificado pelo abuso de confiança consumado e de furto qualificado pelo abuso de confiança tentado, na forma continuada.",
      "um crime de furto qualificado pelo abuso de confiança consumado, apenas.",
      "os crimes de furto qualificado pelo abuso de confiança consumado e de furto qualificado pelo abuso de confiança tentado, em concurso material."
    ],
    "certa": 2,
    "porque": "A subtração com abuso de confiança é furto qualificado, e o segundo saque, com o cartão bloqueado e a conta encerrada, não configurou tentativa punível, restando um só crime consumado (CP · Art. 155).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 60"
  },
  {
    "id": "real-fgv-oab30-q61",
    "leiId": "codigo-penal",
    "numero": "123",
    "ref": "CP · Art. 123",
    "area": "Penal",
    "q": "Regina dá à luz seu primeiro filho, Davi. Logo após realizado o parto, ela, sob influência do estado puerperal, comparece ao berçário da maternidade, no intuito de matar Davi. No entanto, pensando tratar-se de seu filho, ela, com uma corda, asfixia Bruno, filho recém-nascido do casal Marta e Rogério, causando-lhe a morte. Descobertos os fatos, Regina é denunciada pelo crime de homicídio qualificado pela asfixia com causa de aumento de pena pela idade da vítima. Diante dos fatos acima narrados, o(a) advogado(a) de Regina, em alegações finais da primeira fase do procedimento do Tribunal do Júri, deverá requerer",
    "alts": [
      "o afastamento da qualificadora, devendo Regina responder pelo crime de homicídio simples com causa de aumento, diante do erro de tipo.",
      "a desclassificação para o crime de infanticídio, diante do erro sobre a pessoa, não podendo ser reconhecida a agravante pelo fato de quem se pretendia atingir ser descendente da agente.",
      "a desclassificação para o crime de infanticídio, diante do erro na execução (aberratio ictus), podendo ser reconhecida a agravante de o crime ser contra descendente, já que são consideradas as características de quem se pretendia atingir.",
      "a desclassificação para o crime de infanticídio, diante do erro sobre a pessoa, podendo ser reconhecida a agravante de o crime ser contra descendente, já que são consideradas as características de quem se pretendia atingir."
    ],
    "certa": 1,
    "porque": "Matar, sob a influência do estado puerperal, o próprio filho, durante o parto ou logo após, é infanticídio, e o erro sobre a pessoa não atrai a agravante de crime contra descendente (CP · Art. 123).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 61"
  },
  {
    "id": "real-fgv-oab30-q62",
    "leiId": "codigo-penal",
    "numero": "97",
    "ref": "CP · Art. 97",
    "area": "Penal",
    "q": "Durante ação penal em que Guilherme figura como denunciado pela prática do crime de abandono de incapaz (Pena: detenção, de 6 meses a 3 anos), foi instaurado incidente de insanidade mental do acusado, constatando o laudo que Guilherme era, na data dos fatos (e permanecia até aquele momento), inteiramente incapaz de entender o caráter ilícito do fato, em razão de doença mental. Não foi indicado, porém, qual seria o tratamento adequado para Guilherme. Durante a instrução, os fatos imputados na denúncia são confirmados, assim como a autoria e a materialidade delitiva. Considerando apenas as informações expostas, com base nas previsões do Código Penal, no momento das alegações finais, a defesa técnica de Guilherme, sob o ponto de vista técnico, deverá requerer",
    "alts": [
      "a absolvição imprópria, com aplicação de medida de segurança de tratamento ambulatorial, podendo a sentença ser considerada para fins de reincidência no futuro.",
      "a absolvição própria, sem aplicação de qualquer sanção, considerando a ausência de culpabilidade.",
      "a absolvição imprópria, com aplicação de medida de segurança de tratamento ambulatorial, não sendo a sentença considerada posteriormente para fins de reincidência.",
      "a absolvição imprópria, com aplicação de medida de segurança de internação pelo prazo máximo de 02 anos, não sendo a sentença considerada posteriormente para fins de reincidência."
    ],
    "certa": 2,
    "porque": "Se o agente for inimputável e o fato for punível com detenção, o juiz pode submetê-lo a tratamento ambulatorial, em absolvição imprópria que não gera reincidência (CP · Art. 97).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 62"
  },
  {
    "id": "real-fgv-oab30-q64",
    "leiId": "cpp",
    "numero": "581",
    "ref": "CPP · Art. 581",
    "area": "Processo",
    "q": "O advogado de Josefina, ré em processo criminal, entendendo que, entre o recebimento da denúncia e o término da instrução, ocorreu a prescrição da pretensão punitiva estatal, apresentou requerimento, antes mesmo do oferecimento de alegações finais, de reconhecimento da extinção da punibilidade da agente, sendo o pedido imediatamente indeferido pelo magistrado. Intimado, caberá ao(à) advogado(a) de Josefina, discordando da decisão, apresentar",
    "alts": [
      "recurso em sentido estrito, no prazo de 5 dias.",
      "recurso de apelação, no prazo de 5 dias.",
      "carta testemunhável, no prazo de 48h.",
      "reclamação constitucional, no prazo de 15 dias."
    ],
    "certa": 0,
    "porque": "Cabe recurso em sentido estrito, no prazo de cinco dias, da decisão que indeferir o pedido de reconhecimento da prescrição ou de outra causa extintiva da punibilidade (CPP · Art. 581).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 64"
  },
  {
    "id": "real-fgv-oab30-q65",
    "leiId": "cpp",
    "numero": "457",
    "ref": "CPP · Art. 457",
    "area": "Processo",
    "q": "Rogério foi denunciado pela prática de um crime de homicídio qualificado por fatos que teriam ocorrido em 2017. Após regular citação e apresentação de resposta à acusação, Rogério decide não comparecer aos atos do processo, apesar de regularmente intimado, razão pela qual foi decretada sua revelia. Em audiência realizada na primeira fase do procedimento do Tribunal do Júri, sem a presença de Rogério, mas tão só de sua defesa técnica, foi proferida decisão de pronúncia. Rogério mudou-se e não informou ao juízo o novo endereço, não sendo localizado para ser pessoalmente intimado dessa decisão, ocorrendo, então, a intimação por edital. Posteriormente, a ação penal teve regular prosseguimento, sem a participação do acusado, sendo designada data para realização da sessão plenária. Ao tomar conhecimento desse fato por terceiros, Rogério procura seu advogado para esclarecimentos, informando não ter interesse em comparecer à sessão plenária. Com base apenas nas informações narradas, o advogado de Rogério deverá esclarecer que",
    "alts": [
      "o processo e o curso do prazo prescricional, diante da intimação por edital, deveriam ficar suspensos.",
      "a intimação da decisão de pronúncia por edital não é admitida pelo Código de Processo Penal.",
      "o julgamento em sessão plenária do Tribunal do Júri, na hipótese, poderá ocorrer mesmo sem a presença do réu.",
      "a revelia gerou presunção de veracidade dos fatos e a intimação foi válida, mas a presença do réu é indispensável para a realização da sessão plenária do Tribunal do Júri."
    ],
    "certa": 2,
    "porque": "O julgamento pelo Tribunal do Júri não será adiado pelo não comparecimento do acusado solto regularmente intimado, inclusive por edital após a pronúncia (CPP · Art. 457).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 65"
  },
  {
    "id": "real-fgv-oab30-q66",
    "leiId": "cpp",
    "numero": "798",
    "ref": "CPP · Art. 798",
    "area": "Processo",
    "q": "Fred foi denunciado e condenado, em primeira instância, pela prática de crime de corrupção ativa, sendo ele e seu advogado intimados do teor da sentença no dia 05 de junho de 2018, terça-feira. A juntada do mandado de intimação do réu ao processo, todavia, somente ocorreu em 11 de junho de 2018, segunda-feira. Considerando as informações narradas, o prazo para interposição de recurso de apelação pelo advogado de Fred, de acordo com a jurisprudência dos Tribunais Superiores, será iniciado",
    "alts": [
      "no dia seguinte à juntada do mandado de intimação (12/06/18), devendo a data final do prazo ser prorrogada para o primeiro dia útil seguinte, caso se encerre no final de semana.",
      "no dia da juntada do mandado de intimação (11/06/18), devendo ser cumprido até o final do prazo de 05 dias previsto em lei, ainda que este ocorra no final de semana.",
      "no dia da intimação (05/06/18), independentemente da data da juntada do mandado, devendo ser cumprido até o final do prazo de 05 dias previsto em lei, ainda que este ocorra no final de semana.",
      "no dia seguinte à intimação (06/06/18), independentemente da data da juntada do mandado, devendo a data final do prazo ser prorrogada para o primeiro dia útil seguinte, caso se encerre no final de semana."
    ],
    "certa": 3,
    "porque": "Os prazos correm da intimação, não se computando o dia do começo, e o prazo que terminar em domingo ou feriado é prorrogado até o dia útil imediato, sem depender da juntada do mandado (CPP · Art. 798).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 66"
  },
  {
    "id": "real-fgv-oab30-q67",
    "leiId": "execucao-penal",
    "numero": "126",
    "ref": "LEP · Art. 126",
    "area": "Penal",
    "q": "Enquanto cumpria pena em regime fechado, Antônio trabalhava na unidade prisional de maneira regular. Após progressão para o regime semiaberto, o apenado passou a estudar por meio de metodologia de ensino a distância, devidamente certificado pelas autoridades educacionais. Com a obtenção de livramento condicional, passou a frequentar curso de educação profissional. Ocorre que havia contra Antônio procedimento administrativo disciplinar em que se investigava a prática de falta grave durante o cumprimento da pena em regime semiaberto, sendo, após observância de todas as formalidades legais, reconhecida a prática da falta grave. Preocupado, Antônio procura seu advogado para esclarecimentos sobre o tempo de pena que poderá ser remido e as consequências do reconhecimento da falta grave. Considerando as informações narradas, o advogado de Antônio deverá esclarecer que",
    "alts": [
      "o trabalho na unidade prisional e o estudo durante cumprimento de pena em regime semiaberto justificam a remição da pena, mas não o curso frequentado durante livramento condicional, sendo certo que a falta grave permite perda de parte dos dias remidos.",
      "o trabalho somente quando realizado em regime fechado ou semiaberto justifica a remição de pena, mas o estudo a distância e a frequência ao curso poderão gerar remição mesmo no regime aberto ou durante livramento condicional, podendo a punição por falta grave gerar perda de parte dos dias remidos.",
      "o reconhecimento de falta grave não permite a perda dos dias remidos com o trabalho na unidade e a frequência a curso em regime semiaberto, mas tão só a regressão do regime de cumprimento da pena.",
      "o tempo remido exclusivamente com o trabalho em regime fechado, mas não com o estudo, será computado como pena cumprida, para todos os efeitos, mas, diante da falta grave, poderá haver perda de todos os dias remidos anteriormente."
    ],
    "certa": 1,
    "porque": "O condenado em regime fechado ou semiaberto pode remir pena por trabalho ou estudo, inclusive estudo a distância certificado e, no regime aberto ou livramento condicional, pela frequência a curso, e a falta grave pode revogar até um terço do tempo remido (LEP · Art. 126).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 67"
  },
  {
    "id": "real-fgv-oab30-q68",
    "leiId": "codigo-penal",
    "numero": "106",
    "ref": "CP · Art. 106",
    "area": "Penal",
    "q": "Após uma partida de futebol amador, realizada em 03/05/2018, o atleta André se desentendeu com jogadores da equipe adversária. Ao final do jogo, dirigiu-se ao estacionamento e encontrou, em seu carro, um bilhete anônimo, em que constavam diversas ofensas à sua honra. Em 28/06/2018, André encontrou um dos jogadores da equipe adversária, Marcelo, que lhe confessou a autoria do bilhete, ressaltando que Luiz e Rogério também estavam envolvidos na ofensa. André, em 17/11/2018, procurou seu advogado, apresentando todas as provas do crime praticado, manifestando seu interesse em apresentar queixa-crime contra os três autores do fato. Diante disso, o advogado do ofendido, após procuração com poderes especiais, apresenta, em 14/12/2018, queixa-crime em face de Luiz, Rogério e Marcelo, imputando-lhes a prática dos crimes de calúnia e injúria. Após o recebimento da queixa-crime pelo magistrado, André se arrependeu de ter buscado a responsabilização penal de Marcelo, tendo em vista que somente descobriu a autoria do crime em decorrência da ajuda por ele fornecida. Diante disso, comparece à residência de Marcelo, informa seu arrependimento, afirma não ter interesse em vê-lo responsabilizado criminalmente e o convida para a festa de aniversário de sua filha, sendo a conversa toda registrada em mídia audiovisual. Considerando as informações narradas, é correto afirmar que o(a) advogado(a) dos querelados poderá",
    "alts": [
      "questionar o recebimento da queixa-crime, com fundamento na ocorrência de decadência, já que oferecida a inicial mais de 06 meses após a data dos fatos.",
      "buscar a extinção da punibilidade dos três querelados, diante da renúncia ao exercício do direito de queixa realizado por André, que poderá ser expresso ou tácito.",
      "buscar a extinção da punibilidade de Marcelo, mas não de Luiz e Rogério, em razão da renúncia ao exercício do direito de queixa realizado por André.",
      "buscar a extinção da punibilidade dos três querelados, caso concordem, diante do perdão oferecido a Marcelo por parte de André, que deverá ser estendido aos demais coautores."
    ],
    "certa": 3,
    "porque": "O perdão, expresso ou tácito, se concedido a qualquer dos querelados, a todos aproveita, desde que aceito (CP · Art. 106).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 68"
  },
  {
    "id": "real-fgv-oab30-q69",
    "leiId": "constituicao-federal",
    "numero": "105",
    "ref": "CF/88 · Art. 105",
    "area": "Processo",
    "q": "Carlos, advogado, em conversa com seus amigos, na cidade de Campinas, afirmou, categoricamente, que o desembargador Tício exigiu R$ 50.000,00 para proferir voto favorável para determinada parte em processo criminal de grande repercussão, na Comarca em que atuava. Ao tomar conhecimento dos fatos, já que uma das pessoas que participavam da conversa era amiga do filho de Tício, o desembargador apresentou queixa-crime, imputando a Carlos o crime de calúnia majorada (Art. 138 c/c. o Art. 141, inciso II, ambos do CP. Pena: 06 meses a 2 anos e multa, aumentada de 1/3). Convicto de que sua afirmativa seria verdadeira, Carlos pretende apresentar exceção da verdade, com a intenção de demonstrar que Tício realmente havia realizado a conduta por ele mencionada. Procura, então, seu advogado, para adoção das medidas cabíveis. Com base apenas nas informações narradas, o advogado de Carlos deverá esclarecer que, para julgamento da exceção da verdade, será competente",
    "alts": [
      "a Vara Criminal da Comarca de Campinas, órgão competente para apreciar a queixa-crime apresentada.",
      "o Juizado Especial Criminal da Comarca de Campinas, órgão competente para apreciar a queixa-crime apresentada.",
      "o Tribunal de Justiça do Estado de São Paulo, apesar de não ser o órgão competente para apreciar a queixa-crime apresentada.",
      "o Superior Tribunal de Justiça, apesar de não ser o órgão competente para apreciar a queixa-crime apresentada."
    ],
    "certa": 3,
    "porque": "Compete ao Superior Tribunal de Justiça processar e julgar, originariamente, os desembargadores dos Tribunais de Justiça nos crimes comuns, inclusive a exceção da verdade na calúnia contra desembargador (CF/88 · Art. 105).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 69"
  },
  {
    "id": "real-fgv-oab30-q72",
    "leiId": "clt",
    "numero": "469",
    "ref": "CLT · Art. 469",
    "area": "Trabalho",
    "q": "João e Maria são casados e trabalham na mesma empresa, localizada em Fortaleza/CE. Maria ocupa cargo de confiança e, por absoluta necessidade do serviço, será transferida para Porto Alegre/RS, lá devendo fixar residência, em razão da distância. Diante da situação retratada e da legislação em vigor, assinale a afirmativa correta.",
    "alts": [
      "A transferência não poderá ser realizada, porque o núcleo familiar seria desfeito, daí ser vedada por Lei.",
      "A transferência poderá ser realizada, mas, como o casal ficará separado, isso deverá durar, no máximo, 1 ano.",
      "João terá direito, pela CLT, a ser transferido para o mesmo local da esposa e, com isso, manter a família unida.",
      "Não há óbice para a transferência, que poderá ser realizada sem que haja obrigação de a empresa transferir João."
    ],
    "certa": 3,
    "porque": "Não estão compreendidos na proibição de transferência sem anuência os empregados que exerçam cargo de confiança, quando a transferência decorra de real necessidade de serviço (CLT · Art. 469).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 72"
  },
  {
    "id": "real-fgv-oab30-q73",
    "leiId": "clt",
    "numero": "404",
    "ref": "CLT · Art. 404",
    "area": "Trabalho",
    "q": "Vera Lúcia tem 17 anos e foi contratada como atendente em uma loja de conveniência, trabalhando em escala de 12x36 horas, no horário de 19 às 7h, com pausa alimentar de 1 hora. Essa escala é prevista no acordo coletivo assinado pela loja com o sindicato de classe, em vigor. A empregada teve a CTPS assinada e tem, como atribuições, auxiliar os clientes, receber o pagamento das compras e dar o troco quando necessário. Diante do quadro apresentado e das normas legais, assinale a afirmativa correta.",
    "alts": [
      "A hipótese trata de trabalho proibido.",
      "O contrato é plenamente válido.",
      "A situação retrata caso de atividade com objeto ilícito.",
      "Por ter 17 anos, Vera Lúcia fica impedida de trabalhar em escala 12x36 horas, devendo ser alterada a jornada."
    ],
    "certa": 0,
    "porque": "Ao menor de dezoito anos é vedado o trabalho noturno, considerado o executado entre as 22 e as 5 horas, tratando-se de trabalho proibido (CLT · Art. 404).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 73"
  },
  {
    "id": "real-fgv-oab30-q74",
    "leiId": "clt",
    "numero": "611-A",
    "ref": "CLT · Art. 611-A",
    "area": "Trabalho",
    "q": "O sindicato dos empregados X entabulou, com o sindicato dos empregadores Y, uma convenção coletiva de trabalho para vigorar de julho de 2019 a junho de 2021. Nela ficou acertado que a jornada seria marcada pelos trabalhadores por meio de um aplicativo desenvolvido pelos sindicatos; que haveria instituição de banco de horas anual; que, nas jornadas de trabalho de até 7 horas diárias, haveria intervalo para refeição de 20 minutos; e que a participação nos lucros seria dividida em 4 parcelas anuais. Considerando o teor da norma coletiva e suas cláusulas, e considerando o disposto na CLT, assinale a afirmativa correta.",
    "alts": [
      "A convenção é nula quanto à participação nos lucros, que não pode ser dividida em mais de 2 parcelas anuais.",
      "É nula a fixação de pausa alimentar inferior a 30 minutos para jornadas superiores a 6 horas, mesmo que por norma coletiva.",
      "Inválida a cláusula referente à modalidade de registro da jornada de trabalho, que não pode ser feito por meio de um aplicativo.",
      "Inválido o banco de horas estipulado, pois, em norma coletiva, ele somente pode ser realizado para compensação semestral."
    ],
    "certa": 1,
    "porque": "A convenção coletiva pode dispor sobre o intervalo intrajornada, respeitado o limite mínimo de trinta minutos para jornadas superiores a seis horas (CLT · Art. 611-A).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 74"
  },
  {
    "id": "real-fgv-oab30-q75",
    "leiId": "clt",
    "numero": "193",
    "ref": "CLT · Art. 193",
    "area": "Trabalho",
    "q": "Edimilson é vigia noturno em um condomínio residencial de apartamentos. Paulo é vigilante armado de uma agência bancária. Letícia é motociclista de entregas de uma empresa de logística. Avalie os três casos apresentados e, observadas as regras da CLT, assinale a afirmativa correta.",
    "alts": [
      "Paulo e Letícia exercem atividade perigosa e fazem jus ao adicional de periculosidade. A atividade de Edimilson não é considerada perigosa, e, por isso, ele não deve receber adicional.",
      "Considerando que os três empregados não lidam com explosivos e inflamáveis, salvo por disposição em norma coletiva, nenhum deles terá direito ao recebimento de adicional de periculosidade.",
      "Os três empregados fazem jus ao adicional de periculosidade, pois as profissões de Edimilson e Paulo estão sujeitas ao risco de violência física e, a de Letícia, a risco de vida.",
      "Apenas Paulo e Edimilson têm direito ao adicional de periculosidade por conta do risco de violência física."
    ],
    "certa": 0,
    "porque": "São perigosas as atividades de segurança pessoal ou patrimonial com exposição a roubos ou violência física e as atividades do trabalhador em motocicleta, mas não a de simples vigia (CLT · Art. 193).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 75"
  },
  {
    "id": "real-fgv-oab30-q76",
    "leiId": "clt",
    "numero": "11-A",
    "ref": "CLT · Art. 11-A",
    "area": "Trabalho",
    "q": "O juiz, em sede de execução trabalhista, intimou a parte para cumprir despacho, determinando que o exequente desse seguimento à execução, indicando os meios de prosseguimento na execução, já que não foram encontrados bens no patrimônio do réu. Com fundamento na legislação vigente, assinale a afirmativa correta.",
    "alts": [
      "O processo ficará parado aguardando a manifestação do exequente por período indefinido de tempo.",
      "A declaração de prescrição somente poderá ocorrer por requerimento da parte contrária.",
      "A prescrição intercorrente ocorrerá após dois anos, se a parte não cumprir com o comando judicial.",
      "O juiz deverá intimar novamente a parte, a fim de dar início ao curso do prazo prescricional."
    ],
    "certa": 2,
    "porque": "Ocorre a prescrição intercorrente no processo do trabalho no prazo de dois anos, contados de quando o exequente deixa de cumprir determinação judicial no curso da execução (CLT · Art. 11-A).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 76"
  },
  {
    "id": "real-fgv-oab30-q77",
    "leiId": "clt",
    "numero": "852-A",
    "ref": "CLT · Art. 852-A",
    "area": "Trabalho",
    "q": "Em sede de reclamação trabalhista proposta por Sávio, os pedidos liquidados somaram valor inferior a 40 salários mínimos nacionais. A ação foi movida em face do ex-empregador e da União, em razão de alegação de responsabilidade subsidiária. Sobre o caso apresentado, assinale a opção que indica o procedimento a ser seguido.",
    "alts": [
      "A ação correrá sob o rito sumaríssimo, pois cabível o rito especial para qualquer parte na Justiça do Trabalho, desde que o valor da causa seja compatível.",
      "A ação correrá sob o rito ordinário, porque, em que pese o valor da causa, figura ente de direito público no polo passivo.",
      "A ação correrá no rito ordinário, mas, caso a primeira ré não seja encontrada, não será possível realizar a citação por edital, em vista de a segunda ré ser a União.",
      "A ação correrá no rito sumaríssimo, e, em caso de prova testemunhal, cada parte terá direito a ouvir até três testemunhas."
    ],
    "certa": 1,
    "porque": "Estão excluídas do procedimento sumaríssimo as demandas em que é parte a Administração Pública direta, autárquica e fundacional, correndo a ação pelo rito ordinário (CLT · Art. 852-A).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 77"
  },
  {
    "id": "real-fgv-oab30-q78",
    "leiId": "clt",
    "numero": "879",
    "ref": "CLT · Art. 879",
    "area": "Trabalho",
    "q": "No decorrer de uma reclamação trabalhista, que transitou em julgado e que se encontra na fase executória, o juiz intimou o autor a apresentar os cálculos de liquidação respectivos, o que foi feito. Então, o juiz determinou que o cálculo fosse levado ao setor de Contadoria da Vara para conferência, tendo o calculista confirmado que os cálculos estavam adequados e em consonância com a coisa julgada. Diante disso, o juiz homologou a conta e determinou que o executado depositasse voluntariamente a quantia, sob pena de execução forçada. Diante dessa narrativa e dos termos da CLT, assinale a afirmativa correta.",
    "alts": [
      "Equivocou-se o juiz, porque ele não poderia homologar o cálculo sem antes conceder vista ao executado pelo prazo de 8 dias.",
      "Correta a atitude do magistrado, porque as contas foram conferidas e foi impressa celeridade ao processo do trabalho, observando a duração razoável do processo.",
      "A Lei não fixa a dinâmica específica para a liquidação, daí porque cada juiz tem liberdade para criar a forma que melhor atenda aos anseios da justiça.",
      "O juiz deveria conceder vista dos cálculos ao executado e ao INSS pelo prazo de 5 dias úteis, pelo que o procedimento adotado está errado."
    ],
    "certa": 0,
    "porque": "Elaborada a conta e tornada líquida, o juízo deve abrir às partes prazo comum de oito dias para impugnação fundamentada, antes de homologar o cálculo (CLT · Art. 879).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 78"
  },
  {
    "id": "real-fgv-oab30-q79",
    "leiId": "clt",
    "numero": "895",
    "ref": "CLT · Art. 895",
    "area": "Trabalho",
    "q": "Wilma foi dispensada sem justa causa e recebeu a indenização correspondente do ex-empregador. Ela, no entanto, alega ter direito a uma equiparação salarial com um colega que realizava as mesmas atividades. Em razão disso, Wilma procura você, como advogado(a), e, com sua assessoria, dá início a um acordo extrajudicial com o ex-empregador. O acordo é materializado em documento, especificando o valor e a identificação da parcela, sendo assinado pelas partes e seus respectivos advogados, e levado à Justiça do Trabalho para homologação. Contudo, a juíza do caso nega-se a homologar o acordo, argumentando que ele seria lesivo à trabalhadora, proferindo decisão nesse sentido. Diante disso, e de acordo com a norma legal, assinale a opção que indica a medida processual adequada para buscar a reforma da decisão proferida.",
    "alts": [
      "Não há medida cabível, por se tratar de decisão interlocutória.",
      "Recurso Ordinário.",
      "Mandado de Segurança.",
      "Novo pedido de homologação de acordo extrajudicial idêntico, mas agora dirigido para outra Vara."
    ],
    "certa": 1,
    "porque": "Cabe recurso ordinário das decisões definitivas ou terminativas das Varas do Trabalho, como a que nega homologação a acordo extrajudicial (CLT · Art. 895).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 79"
  },
  {
    "id": "real-fgv-oab30-q80",
    "leiId": "clt",
    "numero": "899",
    "ref": "CLT · Art. 899",
    "area": "Trabalho",
    "q": "Considere as quatro situações jurídicas a seguir. (i) A Instituição ABCD é uma entidade sem fins lucrativos. (ii) Rosemary é uma empregadora doméstica. (iii) O Instituto Sonhar é uma entidade filantrópica. (iv) Mariana é uma microempreendedora individual. Considere que todas essas pessoas são empregadoras e têm reclamações trabalhistas ajuizadas contra si e que nenhuma delas comprovou ter as condições para ser beneficiária de justiça gratuita. Assinale a opção que indica, nos termos da CLT, quem estará isento de efetuar o depósito recursal para recorrer de uma sentença desfavorável proferida por uma Vara da Justiça do Trabalho.",
    "alts": [
      "A Instituição ABCD e o Instituto Sonhar, somente.",
      "Todos estarão dispensados",
      "Instituto Sonhar, somente.",
      "Mariana e Rosemary, somente."
    ],
    "certa": 2,
    "porque": "São isentos do depósito recursal os beneficiários da justiça gratuita, as entidades filantrópicas e as empresas em recuperação judicial (CLT · Art. 899).",
    "origem": "real",
    "fonte": "FGV · OAB 30º Exame · Questão 80"
  }
];
