// Questões AUTORAIS lote 3 (2027-01-02): 80 criadas para as 4 leis
// novas do pacote (EAOAB, LGPD, Lei do Inquilinato e Código
// Eleitoral), 20 por lei, no estilo FGV (caso curto + 4
// alternativas). Critério: artigo vigente do pacote lido antes da
// redação, gabarito sustentado literalmente pelo texto do artigo,
// distrator por troca de prazo/sujeito/exceção, certa distribuída
// entre as 4 posições (5 por posição em cada lei). Rotuladas
// "Autoral Lexia · no estilo FGV": nunca fingir questão de banca.
// Áreas nas categorias existentes do app: EAOAB em Processo,
// LGPD e Inquilinato em Civil, Código Eleitoral em Constitucional.
// Coordenador integra em questoes.ts (este arquivo não é importado
// ainda de propósito).
import type { Questao } from "./questoes.ts";

export const QUESTOES_AUTORAIS_LOTE3: Questao[] = [

  {
    "id": "autoral-estatuto-advocacia-1-l31",
    "leiId": "estatuto-advocacia",
    "numero": "1",
    "ref": "EAOAB · Art. 1º",
    "area": "Processo",
    "q": "Cidadão sem inscrição na OAB impetra habeas corpus em favor de um vizinho preso. Segundo o Estatuto da Advocacia, essa impetração:",
    "alts": [
      "Não se inclui na atividade privativa de advocacia, em qualquer instância ou tribunal.",
      "É atividade privativa de advocacia e só pode ser feita por advogado inscrito.",
      "Só é permitida a não advogado perante juizados especiais.",
      "Depende de autorização prévia do Conselho Seccional da OAB."
    ],
    "certa": 0,
    "porque": "O art. 1º, § 1º, exclui a impetração de habeas corpus, em qualquer instância ou tribunal, da atividade privativa de advocacia.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-estatuto-advocacia-2-l32",
    "leiId": "estatuto-advocacia",
    "numero": "2",
    "ref": "EAOAB · Art. 2º",
    "area": "Processo",
    "q": "Advogada, no exercício da profissão, manifesta-se em audiência em defesa do constituinte. Nos termos do Estatuto, ela é:",
    "alts": [
      "Inviolável de forma absoluta, mesmo fora dos limites da lei.",
      "Inviolável por seus atos e manifestações, nos limites da lei, e indispensável à administração da justiça.",
      "Subordinada ao magistrado durante a audiência.",
      "Responsável apenas perante o cliente, sem função social."
    ],
    "certa": 1,
    "porque": "O art. 2º declara o advogado indispensável à administração da justiça e inviolável por atos e manifestações no exercício da profissão, nos limites da lei.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-estatuto-advocacia-4-l33",
    "leiId": "estatuto-advocacia",
    "numero": "4",
    "ref": "EAOAB · Art. 4º",
    "area": "Processo",
    "q": "Pessoa não inscrita na OAB pratica ato privativo de advogado em processo judicial. Segundo o Estatuto, esse ato é:",
    "alts": [
      "Válido, se o cliente ratificar o ato depois.",
      "Anulável apenas se houver prejuízo comprovado à parte contrária.",
      "Nulo, sem prejuízo das sanções civis, penais e administrativas.",
      "Válido, mas sujeito apenas a multa administrativa."
    ],
    "certa": 2,
    "porque": "O art. 4º declara nulos os atos privativos de advogado praticados por pessoa não inscrita na OAB, sem prejuízo das sanções civis, penais e administrativas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-estatuto-advocacia-5-l34",
    "leiId": "estatuto-advocacia",
    "numero": "5",
    "ref": "EAOAB · Art. 5º",
    "area": "Processo",
    "q": "Em situação urgente, advogado atua em juízo sem procuração do cliente. Segundo o Estatuto, ele se obriga a apresentá-la no prazo de:",
    "alts": [
      "Cinco dias, improrrogável.",
      "Dez dias, prorrogável por igual período.",
      "Trinta dias, improrrogável.",
      "Quinze dias, prorrogável por igual período."
    ],
    "certa": 3,
    "porque": "Afirmando urgência, o advogado pode atuar sem procuração, obrigando-se a apresentá-la em quinze dias, prorrogável por igual período (art. 5º, § 1º).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-estatuto-advocacia-6-l35",
    "leiId": "estatuto-advocacia",
    "numero": "6",
    "ref": "EAOAB · Art. 6º",
    "area": "Processo",
    "q": "Durante audiência, magistrado afirma que o advogado lhe é subordinado e deve acatar suas ordens sem protestar. Segundo o Estatuto:",
    "alts": [
      "Não há hierarquia nem subordinação entre advogados, magistrados e membros do Ministério Público, devendo todos tratar-se com consideração e respeito recíprocos.",
      "Há subordinação do advogado ao magistrado apenas em audiência.",
      "Há hierarquia do Ministério Público sobre o advogado, mas não do magistrado.",
      "A subordinação existe, mas o tratamento deve ser respeitoso."
    ],
    "certa": 0,
    "porque": "O art. 6º nega hierarquia ou subordinação entre advogados, magistrados e membros do Ministério Público.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-estatuto-advocacia-7-l36",
    "leiId": "estatuto-advocacia",
    "numero": "7",
    "ref": "EAOAB · Art. 7º",
    "area": "Processo",
    "q": "Cliente está preso e considerado incomunicável. A advogada, ainda sem procuração, quer falar com ele pessoal e reservadamente. Segundo o Estatuto, esse contato é:",
    "alts": [
      "Vedado enquanto durar a incomunicabilidade.",
      "Direito da advogada, mesmo sem procuração, ainda que o cliente esteja incomunicável.",
      "Permitido apenas com autorização do juiz e na presença de agente penitenciário.",
      "Permitido só depois da juntada da procuração aos autos."
    ],
    "certa": 1,
    "porque": "É direito do advogado comunicar-se com clientes, pessoal e reservadamente, mesmo sem procuração, quando presos ou detidos, ainda que considerados incomunicáveis (art. 7º, III).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-estatuto-advocacia-8-l37",
    "leiId": "estatuto-advocacia",
    "numero": "8",
    "ref": "EAOAB · Art. 8º",
    "area": "Processo",
    "q": "Bacharel em direito, com diploma de instituição credenciada, pede inscrição como advogado sem ter sido aprovado no Exame de Ordem. Segundo o Estatuto:",
    "alts": [
      "A inscrição deve ser deferida, pois o diploma substitui o Exame de Ordem.",
      "A inscrição é possível como advogado, mas sem poder postular em juízo.",
      "A inscrição exige, entre outros requisitos, aprovação em Exame de Ordem, capacidade civil, idoneidade moral e compromisso perante o conselho.",
      "Basta prestar compromisso perante o conselho para suprir o Exame de Ordem."
    ],
    "certa": 2,
    "porque": "O art. 8º lista os requisitos de inscrição, incluindo diploma, aprovação em Exame de Ordem, idoneidade moral e compromisso perante o conselho.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-estatuto-advocacia-10-l38",
    "leiId": "estatuto-advocacia",
    "numero": "10",
    "ref": "EAOAB · Art. 10",
    "area": "Processo",
    "q": "Advogado com inscrição principal em um Estado passa a intervir judicialmente em outro, em oito causas por ano. Segundo o Estatuto, ele deve:",
    "alts": [
      "Transferir a inscrição principal, pois qualquer atuação fora do Estado exige transferência.",
      "Nada fazer, porque a inscrição principal vale para todo o país sem suplementar.",
      "Promover inscrição suplementar apenas se exceder de vinte causas por ano.",
      "Promover inscrição suplementar no Conselho Seccional desse outro território, pois habitualidade é intervenção que excede de cinco causas por ano."
    ],
    "certa": 3,
    "porque": "Além da principal, exige-se inscrição suplementar onde o advogado exercer habitualmente a profissão, considerada habitual a intervenção judicial que exceder de cinco causas por ano (art. 10, § 2º).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-estatuto-advocacia-11-l39",
    "leiId": "estatuto-advocacia",
    "numero": "11",
    "ref": "EAOAB · Art. 11",
    "area": "Processo",
    "q": "Advogado passa a exercer, em caráter definitivo, atividade incompatível com a advocacia. Segundo o Estatuto, sua inscrição deve ser:",
    "alts": [
      "Cancelada, inclusive de ofício pelo conselho competente.",
      "Apenas licenciada, por se tratar de incompatibilidade.",
      "Suspensa por trinta dias a doze meses.",
      "Mantida, desde que ele não advogue em causa própria."
    ],
    "certa": 0,
    "porque": "Cancela-se a inscrição de quem passar a exercer, em caráter definitivo, atividade incompatível com a advocacia, com cancelamento de ofício (art. 11, IV e § 1º); o licenciamento é para incompatibilidade temporária.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-estatuto-advocacia-22-l310",
    "leiId": "estatuto-advocacia",
    "numero": "22",
    "ref": "EAOAB · Art. 22",
    "area": "Processo",
    "q": "Contrato de honorários nada estipula sobre o momento do pagamento. Salvo estipulação em contrário, o Estatuto prevê que os honorários são devidos:",
    "alts": [
      "Integralmente no início do serviço.",
      "Um terço no início do serviço, outro terço até a decisão de primeira instância e o restante no final.",
      "Metade no início e metade no trânsito em julgado.",
      "Somente ao final, após o trânsito em julgado."
    ],
    "certa": 1,
    "porque": "O art. 22, § 3º, reparte os honorários em terços: início, decisão de primeira instância e final, salvo estipulação em contrário.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-estatuto-advocacia-25-l311",
    "leiId": "estatuto-advocacia",
    "numero": "25",
    "ref": "EAOAB · Art. 25",
    "area": "Processo",
    "q": "Advogado renunciou ao mandato e o cliente não pagou os honorários devidos. A ação de cobrança de honorários prescreve em:",
    "alts": [
      "Três anos, contados da renúncia ou revogação do mandato.",
      "Cinco anos, contados apenas do trânsito em julgado da causa.",
      "Cinco anos, contados da renúncia ou revogação do mandato.",
      "Dez anos, contados do vencimento do contrato."
    ],
    "certa": 2,
    "porque": "Prescreve em cinco anos a ação de cobrança de honorários, contado o prazo, entre outras hipóteses, da renúncia ou revogação do mandato (art. 25, V).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-estatuto-advocacia-28-l312",
    "leiId": "estatuto-advocacia",
    "numero": "28",
    "ref": "EAOAB · Art. 28",
    "area": "Processo",
    "q": "Policial civil em atividade, também bacharel aprovado no Exame de Ordem, quer advogar apenas em causa própria. Segundo o Estatuto:",
    "alts": [
      "Ele pode advogar em causa própria, vedada apenas a defesa de terceiros.",
      "Ele pode advogar se obtiver autorização do superior hierárquico.",
      "A incompatibilidade só alcança militares na ativa, não policiais civis.",
      "A advocacia é incompatível, mesmo em causa própria, com cargos ou funções vinculados à atividade policial de qualquer natureza."
    ],
    "certa": 3,
    "porque": "O art. 28, V, declara incompatível com a advocacia, mesmo em causa própria, cargo ou função vinculado à atividade policial de qualquer natureza.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-estatuto-advocacia-30-l313",
    "leiId": "estatuto-advocacia",
    "numero": "30",
    "ref": "EAOAB · Art. 30",
    "area": "Processo",
    "q": "Servidor da administração direta quer advogar contra a Fazenda Pública que o remunera. Segundo o Estatuto, ele:",
    "alts": [
      "É impedido de exercer a advocacia contra a Fazenda Pública que o remunere ou à qual seja vinculada a entidade empregadora.",
      "Pode advogar, pois servidor público não sofre impedimento nem incompatibilidade.",
      "Só é impedido se ocupar cargo de direção.",
      "Pode advogar, desde que fora do horário de expediente."
    ],
    "certa": 0,
    "porque": "O art. 30, I, impede servidores da administração direta, indireta e fundacional de advogar contra a Fazenda que os remunera; docentes de cursos jurídicos ficam fora dessa hipótese.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-estatuto-advocacia-34-l314",
    "leiId": "estatuto-advocacia",
    "numero": "34",
    "ref": "EAOAB · Art. 34",
    "area": "Processo",
    "q": "Advogado revela, sem justa causa, informação sigilosa que o cliente lhe confiou. Segundo o Estatuto, essa conduta:",
    "alts": [
      "É permitida se a informação for verdadeira.",
      "Constitui infração disciplinar: violar, sem justa causa, sigilo profissional.",
      "Só é infração se causar prejuízo econômico ao cliente.",
      "É mera falta ética, sem natureza disciplinar."
    ],
    "certa": 1,
    "porque": "O art. 34, VII, tipifica como infração disciplinar violar, sem justa causa, sigilo profissional.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-estatuto-advocacia-35-l315",
    "leiId": "estatuto-advocacia",
    "numero": "35",
    "ref": "EAOAB · Art. 35",
    "area": "Processo",
    "q": "Assinale a opção que lista apenas sanções disciplinares previstas no Estatuto da Advocacia.",
    "alts": [
      "Advertência, censura, suspensão e prisão simples.",
      "Multa, suspensão, exclusão e demissão.",
      "Censura, suspensão, exclusão e multa.",
      "Censura, advertência reservada, multa e cassação de diploma."
    ],
    "certa": 2,
    "porque": "O art. 35 lista as sanções disciplinares: censura, suspensão, exclusão e multa.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-estatuto-advocacia-37-l316",
    "leiId": "estatuto-advocacia",
    "numero": "37",
    "ref": "EAOAB · Art. 37",
    "area": "Processo",
    "q": "Advogado reincide em infração disciplinar e sofre suspensão. Segundo o Estatuto, a suspensão acarreta interdição do exercício profissional:",
    "alts": [
      "Apenas no Estado da inscrição principal, por até seis meses.",
      "Em todo o território nacional, pelo prazo de um a três anos.",
      "Apenas perante o tribunal onde ocorreu a infração, por trinta dias.",
      "Em todo o território nacional, pelo prazo de trinta dias a doze meses."
    ],
    "certa": 3,
    "porque": "A suspensão, aplicável também na reincidência, interdita o exercício profissional em todo o território nacional por trinta dias a doze meses (art. 37, II e § 1º).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-estatuto-advocacia-38-l317",
    "leiId": "estatuto-advocacia",
    "numero": "38",
    "ref": "EAOAB · Art. 38",
    "area": "Processo",
    "q": "Advogado já sofreu suspensão por três vezes e comete nova infração grave. Para a sanção de exclusão, o Estatuto exige:",
    "alts": [
      "Manifestação favorável de dois terços dos membros do Conselho Seccional competente.",
      "Decisão unânime do Conselho Federal.",
      "Manifestação favorável da maioria simples do Tribunal de Ética e Disciplina.",
      "Sentença judicial transitada em julgado."
    ],
    "certa": 0,
    "porque": "A exclusão cabe, entre outras hipóteses, após três suspensões e exige manifestação favorável de dois terços dos membros do Conselho Seccional competente (art. 38, I e parágrafo único).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-estatuto-advocacia-43-l318",
    "leiId": "estatuto-advocacia",
    "numero": "43",
    "ref": "EAOAB · Art. 43",
    "area": "Processo",
    "q": "Infração disciplinar foi constatada oficialmente pela OAB. A pretensão à punibilidade prescreve em:",
    "alts": [
      "Três anos, contados da data do fato, ainda que não constatado.",
      "Cinco anos, contados da data da constatação oficial do fato.",
      "Cinco anos, contados do trânsito em julgado da decisão disciplinar.",
      "Dez anos, contados da constatação oficial do fato."
    ],
    "certa": 1,
    "porque": "O art. 43 fixa prescrição de cinco anos da pretensão à punibilidade, contados da constatação oficial do fato.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-estatuto-advocacia-44-l319",
    "leiId": "estatuto-advocacia",
    "numero": "44",
    "ref": "EAOAB · Art. 44",
    "area": "Processo",
    "q": "Sobre a Ordem dos Advogados do Brasil, o Estatuto dispõe que a OAB:",
    "alts": [
      "É autarquia federal subordinada ao Ministério da Justiça.",
      "É associação privada sem personalidade jurídica própria.",
      "É serviço público, dotada de personalidade jurídica e forma federativa, sem vínculo funcional ou hierárquico com órgãos da Administração Pública.",
      "Mantém vínculo hierárquico com o Poder Judiciário."
    ],
    "certa": 2,
    "porque": "O art. 44 define a OAB como serviço público com personalidade jurídica e forma federativa, e o § 1º nega vínculo funcional ou hierárquico com a Administração Pública.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-estatuto-advocacia-72-l320",
    "leiId": "estatuto-advocacia",
    "numero": "72",
    "ref": "EAOAB · Art. 72",
    "area": "Processo",
    "q": "Instaurado processo disciplinar contra advogado, um jornalista pede acesso integral aos autos antes do término. Segundo o Estatuto:",
    "alts": [
      "O processo é público desde a instauração, por força da transparência.",
      "O sigilo só vale para a defesa prévia, não para a instrução.",
      "Qualquer interessado pode acessar, mediante requerimento fundamentado.",
      "O processo disciplinar tramita em sigilo até o seu término, com acesso apenas às partes, seus defensores e à autoridade judiciária competente."
    ],
    "certa": 3,
    "porque": "O art. 72, § 2º, impõe sigilo ao processo disciplinar até o término, com acesso restrito às partes, defensores e autoridade judiciária competente.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-lgpd-1-l31",
    "leiId": "lgpd",
    "numero": "1",
    "ref": "LGPD · Art. 1º",
    "area": "Civil",
    "q": "A Lei Geral de Proteção de Dados Pessoais dispõe sobre o tratamento de dados pessoais com o objetivo de proteger:",
    "alts": [
      "Os direitos fundamentais de liberdade e de privacidade e o livre desenvolvimento da personalidade da pessoa natural.",
      "Apenas os segredos comerciais das empresas que tratam dados.",
      "Somente dados tratados em meios digitais por órgãos públicos.",
      "O sigilo bancário e fiscal, exclusivamente."
    ],
    "certa": 0,
    "porque": "O art. 1º declara o objetivo de proteger liberdade, privacidade e livre desenvolvimento da personalidade da pessoa natural, inclusive nos meios digitais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-lgpd-3-l32",
    "leiId": "lgpd",
    "numero": "3",
    "ref": "LGPD · Art. 3º",
    "area": "Civil",
    "q": "Empresa sediada no exterior oferece serviços a indivíduos localizados no Brasil e trata seus dados pessoais. Segundo a LGPD, a lei:",
    "alts": [
      "Não se aplica, porque a sede da empresa está fora do Brasil.",
      "Aplica-se, porque a atividade tem por objetivo a oferta ou o fornecimento de bens ou serviços ou o tratamento de dados de indivíduos localizados no território nacional.",
      "Só se aplica se os dados forem armazenados em servidor no Brasil.",
      "Só se aplica a pessoas jurídicas de direito público."
    ],
    "certa": 1,
    "porque": "O art. 3º, II, atrai a aplicação da LGPD quando o tratamento objetiva oferta de bens ou serviços ou dados de indivíduos localizados no território nacional, independentemente da sede.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-lgpd-4-l33",
    "leiId": "lgpd",
    "numero": "4",
    "ref": "LGPD · Art. 4º",
    "area": "Civil",
    "q": "Pessoa natural mantém agenda pessoal de contatos de amigos, sem qualquer finalidade econômica. Segundo a LGPD, esse tratamento:",
    "alts": [
      "Submete-se à lei e exige consentimento escrito de cada contato.",
      "Submete-se à lei apenas se a agenda estiver em meio digital.",
      "Não se submete à lei, por ser realizado por pessoa natural para fins exclusivamente particulares e não econômicos.",
      "Exige comunicação prévia à ANPD."
    ],
    "certa": 2,
    "porque": "O art. 4º, I, exclui da LGPD o tratamento por pessoa natural para fins exclusivamente particulares e não econômicos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-lgpd-5-l34",
    "leiId": "lgpd",
    "numero": "5",
    "ref": "LGPD · Art. 5º",
    "area": "Civil",
    "q": "Empresa coleta dados sobre convicção religiosa e saúde de seus clientes. Segundo a LGPD, esses dados são:",
    "alts": [
      "Dados anonimizados, por não identificarem ninguém.",
      "Dados pessoais comuns, sem regime especial.",
      "Dados públicos, por serem declarados pelo próprio titular.",
      "Dados pessoais sensíveis, pois abrangem convicção religiosa e dado referente à saúde vinculados a pessoa natural."
    ],
    "certa": 3,
    "porque": "O art. 5º, II, define como sensível o dado sobre convicção religiosa e o referente à saúde, entre outros, quando vinculado a pessoa natural.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-lgpd-6-l35",
    "leiId": "lgpd",
    "numero": "6",
    "ref": "LGPD · Art. 6º",
    "area": "Civil",
    "q": "Loja coleta, para uma simples compra, dados muito além dos pertinentes e proporcionais à finalidade informada. Essa conduta fere o princípio da:",
    "alts": [
      "Necessidade: limitação do tratamento ao mínimo necessário, com dados pertinentes, proporcionais e não excessivos.",
      "Publicidade, que impõe divulgar todos os dados coletados.",
      "Livre iniciativa, que autoriza coletar o máximo de dados possível.",
      "Segurança, que exige coletar dados em excesso para prevenir fraudes."
    ],
    "certa": 0,
    "porque": "O princípio da necessidade (art. 6º, III) limita o tratamento ao mínimo necessário, com dados pertinentes, proporcionais e não excessivos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-lgpd-7-l36",
    "leiId": "lgpd",
    "numero": "7",
    "ref": "LGPD · Art. 7º",
    "area": "Civil",
    "q": "Banco trata dados pessoais de cliente para proteção do crédito, sem o consentimento dele. Segundo a LGPD, esse tratamento:",
    "alts": [
      "É ilícito, porque todo tratamento exige consentimento do titular.",
      "É hipótese legal de tratamento prevista na lei, ao lado do consentimento e de outras bases como obrigação legal e execução de contrato.",
      "Só é lícito com autorização judicial prévia.",
      "Só é lícito para órgãos públicos."
    ],
    "certa": 1,
    "porque": "O art. 7º lista hipóteses de tratamento além do consentimento, como obrigação legal, execução de contrato, legítimo interesse e proteção do crédito.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-lgpd-8-l37",
    "leiId": "lgpd",
    "numero": "8",
    "ref": "LGPD · Art. 8º",
    "area": "Civil",
    "q": "Titular que consentiu com o tratamento de seus dados quer revogar o consentimento. Segundo a LGPD, a revogação:",
    "alts": [
      "Só pode ocorrer ao fim do contrato, mediante pagamento de taxa.",
      "É vedada depois de iniciado o tratamento.",
      "Pode ocorrer a qualquer momento, por manifestação expressa, em procedimento gratuito e facilitado, ratificados os tratamentos anteriores sob o consentimento.",
      "Exige decisão judicial."
    ],
    "certa": 2,
    "porque": "O art. 8º, § 5º, permite revogar o consentimento a qualquer momento, por procedimento gratuito e facilitado, ratificados os tratamentos realizados sob o consentimento anterior.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-lgpd-11-l38",
    "leiId": "lgpd",
    "numero": "11",
    "ref": "LGPD · Art. 11",
    "area": "Civil",
    "q": "Clínica quer tratar dados de saúde de pacientes com base no consentimento. Segundo a LGPD, tratando-se de dado sensível, o consentimento deve ser:",
    "alts": [
      "Genérico, bastando autorização ampla para qualquer finalidade.",
      "Presumido pelo simples comparecimento à clínica.",
      "Dispensável em qualquer hipótese de dado de saúde.",
      "Específico e destacado, para finalidades específicas, do titular ou de seu responsável legal."
    ],
    "certa": 3,
    "porque": "O art. 11, I, exige consentimento específico e destacado, para finalidades específicas, no tratamento de dados sensíveis.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-lgpd-14-l39",
    "leiId": "lgpd",
    "numero": "14",
    "ref": "LGPD · Art. 14",
    "area": "Civil",
    "q": "Aplicativo voltado a crianças trata dados pessoais delas. Segundo a LGPD, o tratamento de dados de crianças deve ser realizado:",
    "alts": [
      "Em seu melhor interesse e com consentimento específico e em destaque de pelo menos um dos pais ou do responsável legal.",
      "Sem qualquer consentimento, por se tratar de menor de idade.",
      "Com consentimento genérico da própria criança.",
      "Apenas com autorização judicial em todos os casos."
    ],
    "certa": 0,
    "porque": "O art. 14 impõe o melhor interesse da criança e consentimento específico e em destaque de pelo menos um dos pais ou responsável legal.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-lgpd-16-l310",
    "leiId": "lgpd",
    "numero": "16",
    "ref": "LGPD · Art. 16",
    "area": "Civil",
    "q": "Terminado o tratamento, empresa quer conservar os dados pessoais dos titulares. Segundo a LGPD, a conservação após o término:",
    "alts": [
      "É livre, por prazo indeterminado, para qualquer finalidade comercial futura.",
      "É autorizada apenas para finalidades como cumprimento de obrigação legal ou regulatória e estudo por órgão de pesquisa, garantida, sempre que possível, a anonimização.",
      "É absolutamente vedada, sem exceção.",
      "Depende apenas de aviso no site da empresa."
    ],
    "certa": 1,
    "porque": "Após o término, os dados são eliminados, autorizada a conservação nas hipóteses do art. 16, como obrigação legal e estudo por órgão de pesquisa.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-lgpd-18-l311",
    "leiId": "lgpd",
    "numero": "18",
    "ref": "LGPD · Art. 18",
    "area": "Civil",
    "q": "Titular pede à empresa a portabilidade de seus dados a outro fornecedor e a eliminação dos dados tratados com seu consentimento. Segundo a LGPD, ele:",
    "alts": [
      "Não tem direito à portabilidade, apenas ao acesso.",
      "Só pode pedir eliminação mediante decisão judicial.",
      "Tem direito a ambos, mediante requisição, observada a regulamentação da autoridade nacional e as hipóteses de conservação previstas em lei.",
      "Tem direito apenas se pagar os custos do procedimento."
    ],
    "certa": 2,
    "porque": "O art. 18, V e VI, garante portabilidade a outro fornecedor e eliminação dos dados tratados com consentimento, exceto nas hipóteses do art. 16.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-lgpd-20-l312",
    "leiId": "lgpd",
    "numero": "20",
    "ref": "LGPD · Art. 20",
    "area": "Civil",
    "q": "Cliente teve crédito negado por decisão tomada unicamente com base em tratamento automatizado de seus dados. Segundo a LGPD, ele tem direito a:",
    "alts": [
      "Apenas saber o nome do funcionário que negou o crédito.",
      "Nada, porque decisão automatizada é irrecorrível.",
      "Indenização automática, sem revisão da decisão.",
      "Solicitar a revisão da decisão automatizada que afete seus interesses, incluídas as que definam perfil de crédito."
    ],
    "certa": 3,
    "porque": "O art. 20 garante revisão de decisões tomadas unicamente com base em tratamento automatizado que afetem os interesses do titular, inclusive perfil de crédito.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-lgpd-26-l313",
    "leiId": "lgpd",
    "numero": "26",
    "ref": "LGPD · Art. 26",
    "area": "Civil",
    "q": "Órgão público quer transferir a empresa privada dados pessoais de base a que tem acesso, para finalidade comercial da empresa. Segundo a LGPD:",
    "alts": [
      "É vedado ao Poder Público transferir a entidades privadas dados de suas bases, exceto nas hipóteses legais, como execução descentralizada de atividade pública ou dados publicamente acessíveis.",
      "A transferência é livre, desde que haja contrato.",
      "A transferência depende apenas de aviso aos titulares.",
      "A transferência é permitida se a empresa pagar pelo acesso."
    ],
    "certa": 0,
    "porque": "O art. 26, § 1º, veda a transferência de dados do Poder Público a entidades privadas fora das exceções legais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-lgpd-33-l314",
    "leiId": "lgpd",
    "numero": "33",
    "ref": "LGPD · Art. 33",
    "area": "Civil",
    "q": "Empresa brasileira quer transferir dados pessoais para país que não proporciona grau de proteção adequado. Segundo a LGPD, a transferência internacional:",
    "alts": [
      "É livre, pois a LGPD não regula transferência internacional.",
      "Só é permitida nas hipóteses legais, como garantias comprovadas pelo controlador, autorização da autoridade nacional ou consentimento específico e em destaque do titular.",
      "É absolutamente vedada para qualquer país sem proteção adequada, sem exceção.",
      "Depende apenas de cláusula no contrato com o titular."
    ],
    "certa": 1,
    "porque": "O art. 33 lista os casos permitidos de transferência internacional, incluindo garantias do controlador, autorização da ANPD e consentimento específico e em destaque.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-lgpd-37-l315",
    "leiId": "lgpd",
    "numero": "37",
    "ref": "LGPD · Art. 37",
    "area": "Civil",
    "q": "Controlador trata dados com base no legítimo interesse, mas não mantém qualquer registro das operações. Segundo a LGPD:",
    "alts": [
      "O registro é facultativo e apenas recomendado.",
      "Só o operador deve manter registro, nunca o controlador.",
      "Controlador e operador devem manter registro das operações de tratamento que realizarem, especialmente quando baseado no legítimo interesse.",
      "O registro só é exigido para dados sensíveis."
    ],
    "certa": 2,
    "porque": "O art. 37 obriga controlador e operador a manter registro das operações de tratamento, especialmente quando baseado no legítimo interesse.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-lgpd-41-l316",
    "leiId": "lgpd",
    "numero": "41",
    "ref": "LGPD · Art. 41",
    "area": "Civil",
    "q": "Sobre o encarregado pelo tratamento de dados pessoais, a LGPD dispõe que:",
    "alts": [
      "Sua indicação é proibida para empresas privadas.",
      "Ele substitui a ANPD na aplicação de sanções.",
      "Sua identidade deve permanecer sigilosa.",
      "O controlador deverá indicá-lo, divulgando publicamente sua identidade e contato, e ele atua como canal com titulares e com a ANPD, aceitando reclamações e comunicações."
    ],
    "certa": 3,
    "porque": "O art. 41 exige indicação do encarregado pelo controlador, com divulgação pública de identidade e contato e atribuições como aceitar reclamações dos titulares e receber comunicações da ANPD.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-lgpd-42-l317",
    "leiId": "lgpd",
    "numero": "42",
    "ref": "LGPD · Art. 42",
    "area": "Civil",
    "q": "Operador descumpre a legislação de proteção de dados e causa dano moral a titulares. Segundo a LGPD, o operador:",
    "alts": [
      "Responde solidariamente pelos danos quando descumprir as obrigações da legislação ou não seguir as instruções lícitas do controlador, equiparando-se a controlador.",
      "Nunca responde, pois a responsabilidade é só do controlador.",
      "Responde apenas se houver decisão da ANPD.",
      "Responde somente por dano patrimonial, nunca moral."
    ],
    "certa": 0,
    "porque": "O art. 42 obriga a reparar dano patrimonial, moral, individual ou coletivo e prevê responsabilidade solidária do operador que descumpre a legislação ou as instruções lícitas do controlador.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-lgpd-48-l318",
    "leiId": "lgpd",
    "numero": "48",
    "ref": "LGPD · Art. 48",
    "area": "Civil",
    "q": "Controlador sofre incidente de segurança que pode acarretar risco relevante aos titulares. Segundo a LGPD, ele deverá comunicar o fato:",
    "alts": [
      "Apenas internamente, sem comunicar titulares.",
      "À autoridade nacional e ao titular, em prazo razoável definido pela autoridade nacional.",
      "Somente à polícia, em qualquer prazo.",
      "Apenas se o incidente for divulgado pela imprensa."
    ],
    "certa": 1,
    "porque": "O art. 48 impõe comunicar à ANPD e ao titular incidente de segurança que possa acarretar risco ou dano relevante.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-lgpd-52-l319",
    "leiId": "lgpd",
    "numero": "52",
    "ref": "LGPD · Art. 52",
    "area": "Civil",
    "q": "Empresa privada infringe a LGPD. A multa simples aplicável pela autoridade nacional pode chegar a:",
    "alts": [
      "Até 10% do faturamento mundial, sem teto.",
      "Até 2% do lucro líquido, limitada a R$ 5 milhões por infração.",
      "Até 2% do faturamento da pessoa jurídica, grupo ou conglomerado no Brasil no último exercício, excluídos os tributos, limitada a R$ 50 milhões por infração.",
      "Valor fixo de R$ 50 milhões por infração, sem relação com faturamento."
    ],
    "certa": 2,
    "porque": "O art. 52, II, prevê multa simples de até 2% do faturamento no Brasil, excluídos tributos, limitada a R$ 50 milhões por infração.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-lgpd-55-K-l320",
    "leiId": "lgpd",
    "numero": "55-K",
    "ref": "LGPD · Art. 55-K",
    "area": "Civil",
    "q": "Dois órgãos públicos pretendem aplicar sanções da LGPD ao mesmo controlador pelo mesmo fato. Segundo a lei, a aplicação das sanções previstas na LGPD compete:",
    "alts": [
      "A qualquer órgão público, cumulativamente.",
      "Ao órgão que primeiro instaurar o processo, com exclusão da ANPD.",
      "Apenas ao Poder Judiciário.",
      "Exclusivamente à ANPD, prevalecendo suas competências sobre as correlatas de outras entidades ou órgãos da administração pública."
    ],
    "certa": 3,
    "porque": "O art. 55-K atribui exclusivamente à ANPD a aplicação das sanções da LGPD, com prevalência sobre competências correlatas de outros órgãos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inquilinato-2-l31",
    "leiId": "inquilinato",
    "numero": "2",
    "ref": "Lei do Inquilinato · Art. 2º",
    "area": "Civil",
    "q": "Imóvel é alugado a dois locatários, sem cláusula em contrário no contrato. Segundo a Lei do Inquilinato, eles:",
    "alts": [
      "Entendem-se solidários, se o contrário não se estipulou.",
      "Respondem cada um apenas pela metade do aluguel, sem solidariedade.",
      "Só respondem solidariamente se houver fiador.",
      "Não respondem pelo aluguel um do outro em nenhuma hipótese."
    ],
    "certa": 0,
    "porque": "Havendo mais de um locador ou locatário, entende-se que são solidários se o contrário não se estipulou (art. 2º).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inquilinato-3-l32",
    "leiId": "inquilinato",
    "numero": "3",
    "ref": "Lei do Inquilinato · Art. 3º",
    "area": "Civil",
    "q": "Casado quer celebrar contrato de locação por doze anos sem a concordância do cônjuge. Segundo a Lei do Inquilinato:",
    "alts": [
      "Locação por mais de dez anos é proibida.",
      "O contrato pode ser ajustado por qualquer prazo, mas depende de vênia conjugal se igual ou superior a dez anos; sem ela, o cônjuge não fica obrigado a observar o prazo excedente.",
      "A vênia conjugal é exigida para qualquer prazo de locação.",
      "Sem vênia conjugal, o contrato inteiro é nulo."
    ],
    "certa": 1,
    "porque": "O art. 3º permite qualquer prazo, exigindo vênia conjugal se igual ou superior a dez anos; ausente, o cônjuge não se obriga pelo prazo excedente.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inquilinato-4-l33",
    "leiId": "inquilinato",
    "numero": "4",
    "ref": "Lei do Inquilinato · Art. 4º",
    "area": "Civil",
    "q": "Durante o prazo estipulado do contrato, locador quer reaver o imóvel sem motivo previsto em lei, e o locatário quer devolvê-lo antes do fim. Segundo a Lei do Inquilinato:",
    "alts": [
      "Ambos podem encerrar o contrato a qualquer tempo, sem multa.",
      "O locador pode reaver com aviso de trinta dias; o locatário não pode devolver antes do fim.",
      "O locador não pode reaver o imóvel durante o prazo estipulado; o locatário pode devolvê-lo pagando a multa pactuada, proporcional ao período de cumprimento.",
      "O locatário pode devolver sem multa em qualquer caso."
    ],
    "certa": 2,
    "porque": "O art. 4º veda ao locador reaver o imóvel durante o prazo e permite ao locatário devolvê-lo pagando multa proporcional ao período cumprido.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inquilinato-5-l34",
    "leiId": "inquilinato",
    "numero": "5",
    "ref": "Lei do Inquilinato · Art. 5º",
    "area": "Civil",
    "q": "Finda a locação, locador quer reaver o imóvel do locatário que nele permanece. Seja qual for o fundamento do término, a ação cabível é a de:",
    "alts": [
      "Reintegração de posse, em qualquer caso.",
      "Usucapião.",
      "Consignação em pagamento.",
      "Despejo."
    ],
    "certa": 3,
    "porque": "O art. 5º dispõe que, seja qual for o fundamento do término da locação, a ação do locador para reaver o imóvel é a de despejo.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inquilinato-6-l35",
    "leiId": "inquilinato",
    "numero": "6",
    "ref": "Lei do Inquilinato · Art. 6º",
    "area": "Civil",
    "q": "Locatário em contrato por prazo indeterminado quer encerrar a locação. Segundo a Lei do Inquilinato, ele pode denunciá-la:",
    "alts": [
      "Mediante aviso por escrito ao locador, com antecedência mínima de trinta dias; sem o aviso, o locador pode exigir um mês de aluguel e encargos.",
      "Apenas com autorização judicial.",
      "Mediante aviso verbal, sem prazo mínimo e sem qualquer consequência.",
      "Somente após cinco anos de vigência."
    ],
    "certa": 0,
    "porque": "O art. 6º permite denunciar a locação por prazo indeterminado com aviso escrito de no mínimo trinta dias, sob pena de um mês de aluguel e encargos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inquilinato-8-l36",
    "leiId": "inquilinato",
    "numero": "8",
    "ref": "Lei do Inquilinato · Art. 8º",
    "area": "Civil",
    "q": "Imóvel alugado por tempo determinado, com cláusula de vigência em caso de alienação averbada na matrícula, é vendido durante a locação. O adquirente:",
    "alts": [
      "Pode denunciar sempre, com trinta dias para desocupação.",
      "Não pode denunciar o contrato nessa hipótese; fora dela, poderia denunciá-lo com prazo de noventa dias para desocupação.",
      "Pode despejar imediatamente o locatário.",
      "Só pode denunciar após o fim do prazo, mesmo sem cláusula de vigência."
    ],
    "certa": 1,
    "porque": "O art. 8º permite ao adquirente denunciar com noventa dias, salvo locação por tempo determinado com cláusula de vigência averbada na matrícula.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inquilinato-9-l37",
    "leiId": "inquilinato",
    "numero": "9",
    "ref": "Lei do Inquilinato · Art. 9º",
    "area": "Civil",
    "q": "Locatário deixou de pagar aluguel e encargos. Segundo a Lei do Inquilinato, a locação também poderá ser desfeita:",
    "alts": [
      "Apenas por mútuo acordo entre as partes.",
      "Somente se o locador precisar do imóvel para uso próprio.",
      "Em decorrência da falta de pagamento do aluguel e demais encargos, assim como por mútuo acordo ou infração legal ou contratual.",
      "Apenas após cinco anos de inadimplência."
    ],
    "certa": 2,
    "porque": "O art. 9º lista hipóteses de desfazimento, incluindo mútuo acordo, infração legal ou contratual e falta de pagamento de aluguel e encargos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inquilinato-13-l38",
    "leiId": "inquilinato",
    "numero": "13",
    "ref": "Lei do Inquilinato · Art. 13",
    "area": "Civil",
    "q": "Locatário subloca parte do imóvel sem avisar o locador, que demora a se opor. Segundo a Lei do Inquilinato:",
    "alts": [
      "A sublocação é livre, independentemente de consentimento.",
      "O silêncio do locador por qualquer tempo presume consentimento.",
      "Basta consentimento verbal posterior do locador.",
      "A sublocação depende do consentimento prévio e escrito do locador, e o consentimento não se presume pela simples demora em manifestar oposição."
    ],
    "certa": 3,
    "porque": "Cessão, sublocação e empréstimo dependem de consentimento prévio e escrito, não presumido pela simples demora do locador (art. 13 e § 1º).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inquilinato-17-l39",
    "leiId": "inquilinato",
    "numero": "17",
    "ref": "Lei do Inquilinato · Art. 17",
    "area": "Civil",
    "q": "Contrato fixa aluguel em dólares, vinculado à variação cambial. Segundo a Lei do Inquilinato:",
    "alts": [
      "É livre a convenção do aluguel, mas vedada sua estipulação em moeda estrangeira e a vinculação à variação cambial ou ao salário mínimo.",
      "A cláusula é válida, por ser livre a convenção do aluguel.",
      "Só é vedada a vinculação ao salário mínimo, não à moeda estrangeira.",
      "A cláusula vale se o locatário concordar por escrito."
    ],
    "certa": 0,
    "porque": "O art. 17 declara livre a convenção do aluguel, vedando estipulação em moeda estrangeira e vinculação à variação cambial ou ao salário mínimo.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inquilinato-19-l310",
    "leiId": "inquilinato",
    "numero": "19",
    "ref": "Lei do Inquilinato · Art. 19",
    "area": "Civil",
    "q": "Sem acordo sobre novo valor, locador quer pedir revisão judicial do aluguel para ajustá-lo ao preço de mercado. Segundo a lei, ele pode fazê-lo:",
    "alts": [
      "A qualquer tempo, desde o primeiro mês.",
      "Após três anos de vigência do contrato ou do acordo anteriormente realizado.",
      "Apenas após cinco anos de vigência.",
      "Somente se o locatário concordar com a revisão."
    ],
    "certa": 1,
    "porque": "Não havendo acordo, locador ou locatário pode pedir revisão judicial após três anos de vigência do contrato ou do acordo anterior (art. 19).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inquilinato-21-l311",
    "leiId": "inquilinato",
    "numero": "21",
    "ref": "Lei do Inquilinato · Art. 21",
    "area": "Civil",
    "q": "Locatário subloca o imóvel cobrando do sublocatário aluguel maior que o da locação principal. Segundo a Lei do Inquilinato:",
    "alts": [
      "A cobrança maior é válida, por liberdade contratual.",
      "O excesso só é vedado em habitações coletivas multifamiliares.",
      "O aluguel da sublocação não pode exceder o da locação, e o descumprimento autoriza o sublocatário a reduzi-lo até o limite legal.",
      "O sublocatário deve pagar o excesso e pedir devolução ao fim do contrato."
    ],
    "certa": 2,
    "porque": "O art. 21 veda aluguel de sublocação superior ao da locação e autoriza o sublocatário a reduzi-lo até o limite estabelecido.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inquilinato-26-l312",
    "leiId": "inquilinato",
    "numero": "26",
    "ref": "Lei do Inquilinato · Art. 26",
    "area": "Civil",
    "q": "Imóvel precisa de reparos urgentes que incumbem ao locador e duram quarenta dias. Segundo a Lei do Inquilinato, o locatário:",
    "alts": [
      "Pode impedir os reparos urgentes em qualquer caso.",
      "Não tem direito a abatimento nem a resilir, qualquer que seja a duração.",
      "Só pode resilir se os reparos durarem mais de noventa dias.",
      "É obrigado a consentir os reparos; durando mais de trinta dias, pode resilir o contrato, e mais de dez dias já gera abatimento proporcional do aluguel pelo período excedente."
    ],
    "certa": 3,
    "porque": "O art. 26 obriga o locatário a consentir reparos urgentes do locador, com abatimento se passarem de dez dias e resilição se passarem de trinta.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inquilinato-37-l313",
    "leiId": "inquilinato",
    "numero": "37",
    "ref": "Lei do Inquilinato · Art. 37",
    "area": "Civil",
    "q": "Locador exige, no mesmo contrato, caução e fiança do locatário. Segundo a Lei do Inquilinato:",
    "alts": [
      "É vedada, sob pena de nulidade, mais de uma modalidade de garantia num mesmo contrato de locação.",
      "A exigência é válida, pois quanto mais garantias, melhor.",
      "Só é vedada a cumulação de caução com seguro fiança.",
      "A cumulação vale se o locatário aceitar por escrito."
    ],
    "certa": 0,
    "porque": "O art. 37 lista as modalidades de garantia e veda, sob pena de nulidade, mais de uma no mesmo contrato.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inquilinato-38-l314",
    "leiId": "inquilinato",
    "numero": "38",
    "ref": "Lei do Inquilinato · Art. 38",
    "area": "Civil",
    "q": "Locador pede caução em dinheiro equivalente a seis meses de aluguel, para ficar em sua conta corrente. Segundo a Lei do Inquilinato:",
    "alts": [
      "A caução em dinheiro é livre quanto ao valor e ao depósito.",
      "A caução em dinheiro não pode exceder o equivalente a três meses de aluguel e deve ser depositada em caderneta de poupança autorizada e regulamentada.",
      "O limite é de seis meses, sem exigência de poupança.",
      "Caução em dinheiro é proibida; só se admite em bens imóveis."
    ],
    "certa": 1,
    "porque": "O art. 38, § 2º, limita a caução em dinheiro a três meses de aluguel, depositada em caderneta de poupança autorizada e regulamentada.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inquilinato-45-l315",
    "leiId": "inquilinato",
    "numero": "45",
    "ref": "Lei do Inquilinato · Art. 45",
    "area": "Civil",
    "q": "Cláusula contratual proíbe a prorrogação da locação prevista em lei e afasta o direito à renovação do locatário comercial. Segundo a Lei do Inquilinato, essa cláusula é:",
    "alts": [
      "Válida, por liberdade contratual das partes.",
      "Anulável apenas se o locatário for hipossuficiente.",
      "Nula de pleno direito, por visar a elidir os objetivos da lei.",
      "Válida se registrada em cartório."
    ],
    "certa": 2,
    "porque": "O art. 45 declara nulas de pleno direito cláusulas que elidam os objetivos da lei, como as que proíbem a prorrogação ou afastam o direito à renovação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inquilinato-46-l316",
    "leiId": "inquilinato",
    "numero": "46",
    "ref": "Lei do Inquilinato · Art. 46",
    "area": "Civil",
    "q": "Locação residencial escrita por trinta e seis meses chega ao fim do prazo, sem qualquer aviso. Segundo a Lei do Inquilinato:",
    "alts": [
      "O contrato se prorroga automaticamente por prazo indeterminado em qualquer caso.",
      "É indispensável notificação com noventa dias de antecedência.",
      "O locador só retoma o imóvel para uso próprio.",
      "A resolução do contrato ocorre findo o prazo estipulado, independentemente de notificação ou aviso, por ser prazo igual ou superior a trinta meses."
    ],
    "certa": 3,
    "porque": "Nas locações escritas por prazo igual ou superior a trinta meses, a resolução ocorre findo o prazo, independentemente de notificação ou aviso (art. 46).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inquilinato-47-l317",
    "leiId": "inquilinato",
    "numero": "47",
    "ref": "Lei do Inquilinato · Art. 47",
    "area": "Civil",
    "q": "Locação residencial escrita por doze meses chega ao fim e o locatário permanece no imóvel. Segundo a Lei do Inquilinato:",
    "alts": [
      "Findo o prazo, a locação prorroga-se automaticamente por prazo indeterminado, e o imóvel só pode ser retomado nas hipóteses legais, como as do art. 9º ou vigência ininterrupta superior a cinco anos.",
      "O contrato se resolve automaticamente, sem prorrogação.",
      "O locador pode retomar a qualquer tempo, com trinta dias de aviso.",
      "A prorrogação depende de novo contrato escrito."
    ],
    "certa": 0,
    "porque": "Ajustada por prazo inferior a trinta meses, a locação prorroga-se automaticamente por prazo indeterminado, com retomada só nas hipóteses do art. 47.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inquilinato-48-l318",
    "leiId": "inquilinato",
    "numero": "48",
    "ref": "Lei do Inquilinato · Art. 48",
    "area": "Civil",
    "q": "Família aluga imóvel mobiliado por sessenta dias para lazer nas férias. Segundo a Lei do Inquilinato, trata-se de locação para temporada porque:",
    "alts": [
      "Toda locação de imóvel mobiliado é para temporada, sem limite de prazo.",
      "É destinada à residência temporária, para lazer e outros fatos de determinado tempo, contratada por prazo não superior a noventa dias.",
      "O prazo máximo da temporada é de cento e oitenta dias.",
      "Temporada só existe para tratamento de saúde."
    ],
    "certa": 1,
    "porque": "O art. 48 considera locação para temporada a de residência temporária para lazer, cursos, saúde etc., por prazo não superior a noventa dias.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inquilinato-51-l319",
    "leiId": "inquilinato",
    "numero": "51",
    "ref": "Lei do Inquilinato · Art. 51",
    "area": "Civil",
    "q": "Comerciante quer renovar a locação do ponto comercial pelo mesmo prazo. Segundo a Lei do Inquilinato, ele terá direito à renovação se, cumulativamente:",
    "alts": [
      "O contrato for verbal e tiver um ano de vigência.",
      "Ele explorar qualquer ramo há pelo menos um ano.",
      "O contrato a renovar foi escrito e por prazo determinado, com prazo mínimo ou soma ininterrupta de cinco anos, e ele explora o comércio no mesmo ramo há pelo menos três anos ininterruptos.",
      "O prazo do contrato for de três anos e o ramo, de cinco anos."
    ],
    "certa": 2,
    "porque": "O art. 51 exige, cumulativamente, contrato escrito por prazo determinado, mínimo de cinco anos e exploração do mesmo ramo por três anos ininterruptos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inquilinato-62-l320",
    "leiId": "inquilinato",
    "numero": "62",
    "ref": "Lei do Inquilinato · Art. 62",
    "area": "Civil",
    "q": "Em ação de despejo por falta de pagamento, locatário citado quer evitar a rescisão da locação. Segundo a Lei do Inquilinato, ele pode:",
    "alts": [
      "Pagar apenas o aluguel do mês, sem encargos, a qualquer tempo.",
      "Evitar a rescisão apenas com concordância do locador.",
      "Depositar o débito em trinta dias, sem custas nem honorários.",
      "Efetuar, em quinze dias contados da citação, o pagamento do débito atualizado mediante depósito judicial, incluídos aluguéis vencidos, multas, juros, custas e honorários."
    ],
    "certa": 3,
    "porque": "O art. 62, II, permite evitar a rescisão pagando o débito atualizado em quinze dias da citação, por depósito judicial, com os acréscimos legais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-codigo-eleitoral-14-l31",
    "leiId": "codigo-eleitoral",
    "numero": "14",
    "ref": "Código Eleitoral · Art. 14",
    "area": "Constitucional",
    "q": "Juiz de Tribunal Eleitoral já serviu por dois biênios consecutivos e quer continuar por mais um. Segundo o Código Eleitoral, os juízes dos Tribunais Eleitorais servem:",
    "alts": [
      "Obrigatoriamente por dois anos, e nunca por mais de dois biênios consecutivos, salvo motivo justificado quanto à obrigatoriedade.",
      "Por quatro anos, renováveis sem limite.",
      "Por dois anos, renováveis por quantos biênios consecutivos quiserem.",
      "Por tempo indeterminado, até a aposentadoria."
    ],
    "certa": 0,
    "porque": "O art. 14 fixa serviço obrigatório de dois anos e veda mais de dois biênios consecutivos nos Tribunais Eleitorais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-codigo-eleitoral-22-l32",
    "leiId": "codigo-eleitoral",
    "numero": "22",
    "ref": "Código Eleitoral · Art. 22",
    "area": "Constitucional",
    "q": "Compete ao Tribunal Superior Eleitoral processar e julgar originariamente:",
    "alts": [
      "O registro de candidatos a prefeito e vereador.",
      "O registro e a cassação de registro de partidos políticos, de seus diretórios nacionais e de candidatos à Presidência e vice-presidência da República.",
      "Todas as eleições municipais do país.",
      "Apenas recursos contra decisões de juízes eleitorais."
    ],
    "certa": 1,
    "porque": "O art. 22, I, a, atribui ao TSE julgar originariamente registro e cassação de partidos, diretórios nacionais e candidatos a Presidente e vice.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-codigo-eleitoral-32-l33",
    "leiId": "codigo-eleitoral",
    "numero": "32",
    "ref": "Código Eleitoral · Art. 32",
    "area": "Constitucional",
    "q": "A jurisdição de cada zona eleitoral cabe, segundo o Código Eleitoral:",
    "alts": [
      "Ao prefeito do município sede da zona.",
      "A um servidor do cartório eleitoral escolhido pelo TRE.",
      "A um juiz de direito em efetivo exercício e, na falta deste, ao seu substituto legal que goze das prerrogativas constitucionais da magistratura.",
      "Ao presidente da Câmara Municipal."
    ],
    "certa": 2,
    "porque": "O art. 32 atribui a jurisdição da zona eleitoral a juiz de direito em efetivo exercício ou, na falta, ao substituto legal.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-codigo-eleitoral-42-l34",
    "leiId": "codigo-eleitoral",
    "numero": "42",
    "ref": "Código Eleitoral · Art. 42",
    "area": "Constitucional",
    "q": "Para efeito de inscrição eleitoral, considera-se domicílio eleitoral:",
    "alts": [
      "O lugar de nascimento do eleitor, sempre.",
      "A capital do Estado onde o eleitor trabalha.",
      "O município onde o eleitor paga impostos.",
      "O lugar de residência ou moradia do requerente; havendo mais de uma, qualquer delas."
    ],
    "certa": 3,
    "porque": "O art. 42, parágrafo único, define domicílio eleitoral como residência ou moradia do requerente, qualquer delas se houver mais de uma.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-codigo-eleitoral-71-l35",
    "leiId": "codigo-eleitoral",
    "numero": "71",
    "ref": "Código Eleitoral · Art. 71",
    "area": "Constitucional",
    "q": "Eleitor deixou de votar em três eleições consecutivas, sem justificar nem pagar multa. Segundo o Código Eleitoral, isso é causa de:",
    "alts": [
      "Cancelamento da inscrição eleitoral, com exclusão do eleitor.",
      "Suspensão dos direitos políticos por cinco anos.",
      "Prisão simples de até seis meses.",
      "Apenas multa, sem qualquer efeito sobre a inscrição."
    ],
    "certa": 0,
    "porque": "O art. 71, V, prevê cancelamento por deixar de votar em três eleições consecutivas, acarretando exclusão do eleitor.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-codigo-eleitoral-82-l36",
    "leiId": "codigo-eleitoral",
    "numero": "82",
    "ref": "Código Eleitoral · Art. 82",
    "area": "Constitucional",
    "q": "Segundo o Código Eleitoral, o sufrágio é universal e direto; o voto é:",
    "alts": [
      "Facultativo e público.",
      "Obrigatório e secreto.",
      "Obrigatório e público.",
      "Facultativo e secreto para todos os eleitores."
    ],
    "certa": 1,
    "porque": "O art. 82 dispõe: o sufrágio é universal e direto; o voto, obrigatório e secreto.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-codigo-eleitoral-84-l37",
    "leiId": "codigo-eleitoral",
    "numero": "84",
    "ref": "Código Eleitoral · Art. 84",
    "area": "Constitucional",
    "q": "A eleição para a Câmara dos Deputados, Assembleias Legislativas e Câmaras Municipais obedece, segundo o Código Eleitoral, ao princípio:",
    "alts": [
      "Majoritário de turno único para todos os cargos.",
      "Da nomeação pelos chefes do Executivo.",
      "Da representação proporcional.",
      "Do sorteio entre os candidatos registrados."
    ],
    "certa": 2,
    "porque": "O art. 84 submete as eleições para Câmara dos Deputados, Assembleias e Câmaras Municipais ao princípio da representação proporcional.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-codigo-eleitoral-87-l38",
    "leiId": "codigo-eleitoral",
    "numero": "87",
    "ref": "Código Eleitoral · Art. 87",
    "area": "Constitucional",
    "q": "Cidadão sem filiação partidária quer concorrer a cargo eletivo como candidato avulso. Segundo o Código Eleitoral:",
    "alts": [
      "A candidatura avulsa é permitida com apoiamento de eleitores.",
      "Basta registrar-se diretamente no cartório eleitoral.",
      "A candidatura avulsa só é vedada para Presidente da República.",
      "Somente podem concorrer às eleições candidatos registrados por partidos."
    ],
    "certa": 3,
    "porque": "O art. 87 dispõe que somente podem concorrer às eleições candidatos registrados por partidos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-codigo-eleitoral-106-l39",
    "leiId": "codigo-eleitoral",
    "numero": "106",
    "ref": "Código Eleitoral · Art. 106",
    "area": "Constitucional",
    "q": "Em eleição proporcional com 100 mil votos válidos e 10 lugares a preencher, o quociente eleitoral é:",
    "alts": [
      "10 mil, resultado da divisão dos votos válidos pelos lugares a preencher, desprezada fração igual ou inferior a meio e equivalente a um se superior.",
      "100 mil, igual ao total de votos válidos.",
      "1 mil, resultado da divisão dos lugares pelos votos.",
      "Definido livremente pelo Tribunal Regional Eleitoral."
    ],
    "certa": 0,
    "porque": "O art. 106 determina o quociente eleitoral dividindo votos válidos pelos lugares a preencher na circunscrição.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-codigo-eleitoral-110-l310",
    "leiId": "codigo-eleitoral",
    "numero": "110",
    "ref": "Código Eleitoral · Art. 110",
    "area": "Constitucional",
    "q": "Na apuração, dois candidatos empatam nas condições de eleição previstas no Código Eleitoral. Haver-se-á por eleito:",
    "alts": [
      "O candidato com maior patrimônio declarado.",
      "O candidato mais idoso.",
      "O candidato sorteado pela Junta Eleitoral.",
      "Nenhum dos dois, com nova eleição entre eles."
    ],
    "certa": 1,
    "porque": "O art. 110 resolve o empate em favor do candidato mais idoso.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-codigo-eleitoral-141-l311",
    "leiId": "codigo-eleitoral",
    "numero": "141",
    "ref": "Código Eleitoral · Art. 141",
    "area": "Constitucional",
    "q": "No dia da eleição, força armada quer se posicionar junto à seção eleitoral. Segundo o Código Eleitoral, ela deve conservar-se:",
    "alts": [
      "Dentro da seção, para garantir a ordem.",
      "A dez metros da seção, independentemente de ordem.",
      "A cem metros da seção eleitoral, sem se aproximar do lugar de votação nem nele penetrar sem ordem do presidente da mesa.",
      "Fora do município onde ocorre a votação."
    ],
    "certa": 2,
    "porque": "O art. 141 mantém a força armada a cem metros da seção, vedando aproximação ou entrada sem ordem do presidente da mesa.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-codigo-eleitoral-219-l312",
    "leiId": "codigo-eleitoral",
    "numero": "219",
    "ref": "Código Eleitoral · Art. 219",
    "area": "Constitucional",
    "q": "Parte pede nulidade de ato eleitoral sem demonstrar qualquer prejuízo, e foi ela quem deu causa ao vício. Segundo o Código Eleitoral:",
    "alts": [
      "A nulidade deve ser declarada sempre, ainda sem prejuízo.",
      "Quem deu causa ao vício pode se beneficiar da nulidade.",
      "Nulidade eleitoral nunca pode ser declarada de ofício.",
      "O juiz deve abster-se de pronunciar nulidades sem demonstração de prejuízo, e a nulidade não pode ser requerida pela parte que lhe deu causa nem a ela aproveitar."
    ],
    "certa": 3,
    "porque": "O art. 219 impõe atender aos fins da lei eleitoral, sem nulidade sem prejuízo, e veda requerê-la quem lhe deu causa.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-codigo-eleitoral-235-l313",
    "leiId": "codigo-eleitoral",
    "numero": "235",
    "ref": "Código Eleitoral · Art. 235",
    "area": "Constitucional",
    "q": "Eleitor sofre violência moral em sua liberdade de votar às vésperas do pleito. O juiz eleitoral ou presidente da mesa receptora pode expedir salvo-conduto:",
    "alts": [
      "Válido entre setenta e duas horas antes e quarenta e oito horas depois do pleito, com cominação de prisão por desobediência até cinco dias.",
      "Válido por trinta dias após a eleição, sem qualquer cominação.",
      "Apenas no dia da eleição, sem proteção anterior ou posterior.",
      "Somente com autorização do Tribunal Superior Eleitoral."
    ],
    "certa": 0,
    "porque": "O art. 235 prevê salvo-conduto em favor do eleitor que sofre violência na liberdade de votar, válido de 72 horas antes a 48 horas depois do pleito.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-codigo-eleitoral-236-l314",
    "leiId": "codigo-eleitoral",
    "numero": "236",
    "ref": "Código Eleitoral · Art. 236",
    "area": "Constitucional",
    "q": "Três dias antes da eleição, autoridade quer prender eleitor por fato sem flagrante e sem sentença condenatória por crime inafiançável. Segundo o Código Eleitoral:",
    "alts": [
      "A prisão é livre, sem qualquer garantia eleitoral.",
      "Nenhuma autoridade pode prender ou deter eleitor desde cinco dias antes até quarenta e oito horas depois do encerramento da eleição, salvo flagrante, sentença por crime inafiançável ou desrespeito a salvo-conduto.",
      "A garantia só vale no dia da eleição.",
      "A garantia protege apenas candidatos, nunca eleitores."
    ],
    "certa": 1,
    "porque": "O art. 236 veda prisão de eleitor de cinco dias antes a 48 horas depois da eleição, salvo flagrante, sentença por crime inafiançável ou desrespeito a salvo-conduto.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-codigo-eleitoral-240-l315",
    "leiId": "codigo-eleitoral",
    "numero": "240",
    "ref": "Código Eleitoral · Art. 240",
    "area": "Constitucional",
    "q": "Candidato quer iniciar propaganda eleitoral em junho do ano da eleição. Segundo o Código Eleitoral, a propaganda de candidatos a cargos eletivos somente é permitida:",
    "alts": [
      "Desde 1º de janeiro do ano da eleição.",
      "Apenas nos trinta dias anteriores ao pleito.",
      "Após o dia 15 de agosto do ano da eleição.",
      "Desde a convenção partidária, em qualquer mês."
    ],
    "certa": 2,
    "porque": "O art. 240 permite propaganda de candidatos somente após 15 de agosto do ano da eleição.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-codigo-eleitoral-257-l316",
    "leiId": "codigo-eleitoral",
    "numero": "257",
    "ref": "Código Eleitoral · Art. 257",
    "area": "Constitucional",
    "q": "Recurso eleitoral é interposto contra decisão que não envolve cassação de registro, afastamento de titular nem perda de mandato. Segundo o Código Eleitoral:",
    "alts": [
      "Todo recurso eleitoral suspende automaticamente a decisão.",
      "Recurso eleitoral nunca pode ter efeito suspensivo, sem exceção.",
      "O efeito suspensivo depende de pagamento de caução.",
      "Os recursos eleitorais não têm efeito suspensivo, ressalvado o recurso ordinário contra decisão que resulte em cassação de registro, afastamento do titular ou perda de mandato."
    ],
    "certa": 3,
    "porque": "O art. 257 nega efeito suspensivo aos recursos eleitorais, com exceção do recurso ordinário contra cassação, afastamento ou perda de mandato.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-codigo-eleitoral-258-l317",
    "leiId": "codigo-eleitoral",
    "numero": "258",
    "ref": "Código Eleitoral · Art. 258",
    "area": "Constitucional",
    "q": "Lei eleitoral não fixou prazo especial para determinado recurso. Segundo o Código Eleitoral, ele deve ser interposto em:",
    "alts": [
      "Três dias da publicação do ato, resolução ou despacho.",
      "Quinze dias da publicação, como no processo civil.",
      "Dez dias da publicação, em qualquer caso.",
      "Cinco dias, contados do conhecimento informal da decisão."
    ],
    "certa": 0,
    "porque": "Sempre que a lei não fixar prazo especial, o recurso eleitoral deve ser interposto em três dias da publicação (art. 258).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-codigo-eleitoral-299-l318",
    "leiId": "codigo-eleitoral",
    "numero": "299",
    "ref": "Código Eleitoral · Art. 299",
    "area": "Constitucional",
    "q": "Cabo eleitoral oferece dinheiro a eleitor para que vote em determinado candidato, mas o eleitor recusa. Segundo o Código Eleitoral, a conduta:",
    "alts": [
      "Não é crime, porque a oferta foi recusada.",
      "Configura crime eleitoral, ainda que a oferta não seja aceita, com pena de reclusão até quatro anos e multa.",
      "É mera infração administrativa, sem pena criminal.",
      "Só é crime se o eleitor efetivamente votar no candidato."
    ],
    "certa": 1,
    "porque": "O art. 299 pune dar, oferecer ou prometer vantagem para obter voto, ainda que a oferta não seja aceita.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-codigo-eleitoral-355-l319",
    "leiId": "codigo-eleitoral",
    "numero": "355",
    "ref": "Código Eleitoral · Art. 355",
    "area": "Constitucional",
    "q": "As infrações penais definidas no Código Eleitoral são, segundo o próprio Código:",
    "alts": [
      "De ação privada, dependente de queixa do ofendido.",
      "De ação pública condicionada à representação do partido.",
      "De ação pública.",
      "Apenas infrações administrativas, sem ação penal."
    ],
    "certa": 2,
    "porque": "O art. 355 dispõe que as infrações penais do Código Eleitoral são de ação pública.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-codigo-eleitoral-357-l320",
    "leiId": "codigo-eleitoral",
    "numero": "357",
    "ref": "Código Eleitoral · Art. 357",
    "area": "Constitucional",
    "q": "Verificada infração penal eleitoral, o Ministério Público oferecerá a denúncia dentro do prazo de:",
    "alts": [
      "Três dias.",
      "Quinze dias.",
      "Trinta dias, prorrogável por igual período.",
      "Dez dias."
    ],
    "certa": 3,
    "porque": "O art. 357 fixa prazo de dez dias para o Ministério Público oferecer a denúncia, verificada a infração penal eleitoral.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
];
