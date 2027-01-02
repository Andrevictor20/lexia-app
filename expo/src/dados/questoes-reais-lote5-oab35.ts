// Questões REAIS de prova oficial pública — LOTE 5 (OAB 35º):
// FGV, XXXV Exame de Ordem Unificado OAB (prova aplicada em
// 03/07/2022), 1ª fase, Tipo 1 (Branca).
// Fontes oficiais (s.oab.org.br / oab.org.br):
// notícia do gabarito preliminar (com os cadernos)
//   https://www.oab.org.br/noticia/59908/coordenacao-do-35-eou-divulga-gabarito-preliminar
// caderno Tipo 1
//   https://s.oab.org.br/arquivos/2022/07/c21110a4-4dbf-4103-a846-097d15da3bee.pdf
// gabaritos preliminares
//   https://s.oab.org.br/arquivos/2022/07/e5ee4c3b-3b5d-42f4-bd68-0ac19d7f4e5d.pdf
// comunicado de anulação das questões 50 e 59 do Tipo 1 (18/07/2022)
//   https://s.oab.org.br/arquivos/2022/07/572cf603-99fd-496c-be36-71f4d97a8983.pdf
// resultado definitivo da 1ª fase (01/08/2022)
//   https://s.oab.org.br/arquivos/2022/08/a801a260-6453-4c49-8e9f-832386ceabb4.pdf
// Hashes SHA-256 conferidos na coleta:
// caderno            051bbca2d41cbf1a6c94c1eeced1c6b031994b4420f71b92b464ed663c95c2cf
// gabarito preliminar 5b1bbd7513462faddf6cf2acbd119a13d81cc913bed0f6842922f17cc164ff12
// comunicado anulação e46c5dd1a14232ebc1fb8b77ba2955e42af0c3221bf7bfab2870fe6f8132772f
// resultado definitivo 652f2d924d310acac5a6f7a12a9b54ade4e1e3ea4896d023c293e39672376991
// Gabarito definitivo: não foi localizado PDF oficial separado de
// "gabaritos definitivos" do 35º na página oficial Editais e Provas
// nem nas notícias oficiais do resultado preliminar (59951) e do
// resultado definitivo de 01/08/2022 (59995). A "certa" de cada
// questão é a do gabarito preliminar oficial, confirmada como
// definitiva pelo comunicado oficial de anulação (só as questões
// 50 e 59 do Tipo 1 foram anuladas, sem outra alteração de
// gabarito) e pelo resultado definitivo de 01/08/2022; conferência
// cruzada com cópia de terceiro do gabarito definitivo (QConcursos,
// SHA-256 c741b3fe362505e35e23514aabad9760975817f9e9ec6620691b0ba57f180b04)
// confirmou identidade com o preliminar, exceto 50 e 59 anuladas.
// Examinadas 80; entraram 58 ligadas a artigo existente do pacote
// (31 leis). Fora: 2 anuladas (questões 50 e 59), 2 de Filosofia
// (questões 9 e 10) e 18 sem artigo claro no pacote (questões 2, 5
// e 8: só Código de Ética e Disciplina/Regulamento Geral sem âncora
// no EAOAB; 17: Lei 9.868/1999; 18: Lei 12.986/2014; 19: tratados
// internacionais/controle de convencionalidade; 21: Lei
// 13.445/2017; 26: LC 116/2003; 27: Lei 11.107/2005; 28: Lei
// 8.112/1990; 30: Lei 9.790/1999; 31: Lei 11.079/2004; 33: LC
// 140/2011; 34: Lei 6.938/1981; 47: Lei 5.474/1968; 54: Lei
// 9.307/1996; 60: Lei 10.826/2003; 73: Lei Geral do Desporto).
// Licença/uso: questão de exame público com fonte citada, tese do
// ato oficial (Lei 9.610/1998, art. 8º, IV); nenhuma licença da
// FGV/OAB foi concedida nem é alegada — uso comercial em app pago
// pede confirmação de advogado (ver ATRIBUICOES.md). Enunciado e
// alternativas são os da prova; o "porque" é da Lexia, ligado ao
// artigo do pacote. Alternativas são embaralhadas na exibição.
// Integração em questoes.ts é do coordenador (este arquivo ainda
// não é importado).
import type { Questao } from "./questoes.ts";

export const QUESTOES_REAIS_LOTE5_OAB35: Questao[] =   [
    {
      "id": "real-fgv-oab35-q1",
      "leiId": "estatuto-advocacia",
      "numero": "63",
      "ref": "EAOAB · Art. 63",
      "area": "Processo",
      "q": "Vitor deseja se candidatar ao Cargo de Conselheiro Seccional da OAB. Ao estudar a legislação aplicável, Vitor concluiu que poderia concorrer ao cargo em questão, ainda que",
      "alts": [
        "estivesse em atraso com o pagamento da anuidade.",
        "exercesse efetivamente a profissão há menos de 3 (três) anos.",
        "ocupasse cargo de provimento efetivo em órgão da Administração Pública indireta.",
        "tivesse sido condenado por infração disciplinar resultante da prática de crime há mais de um ano, mesmo sem ter obtido a reabilitação criminal."
      ],
      "certa": 2,
      "porque": "Para concorrer, o candidato deve estar em situação regular, não ocupar cargo exonerável ad nutum, não ter condenação disciplinar sem reabilitação e exercer a profissão há mais de 3 anos; cargo efetivo na Administração indireta não impede a candidatura (EAOAB · Art. 63).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 1"
    },
    {
      "id": "real-fgv-oab35-q3",
      "leiId": "estatuto-advocacia",
      "numero": "22",
      "ref": "EAOAB · Art. 22",
      "area": "Processo",
      "q": "Em certa comarca, em razão da insuficiência do número de defensores públicos em atuação, o Juiz Caio nomeou o advogado Pedro para defender um réu juridicamente necessitado. Quanto aos honorários a serem recebidos por Pedro, assinale a afirmativa correta.",
      "alts": [
        "Pedro apenas terá direito ao recebimento de honorários na hipótese de a parte contrária ser sucumbente, a serem pagos pelo autor.",
        "Pedro tem direito a honorários fixados pelo juiz, independentemente de sucumbência, a serem pagos pelo Estado, segundo a tabela organizada pelo Conselho Seccional da OAB.",
        "Pedro tem direito a honorários fixados pelo juiz, independentemente de sucumbência, a serem pagos pela Defensoria Pública, segundo a tabela organizada pelo Defensor Público Geral do Estado.",
        "Pedro apenas terá direito ao recebimento de honorários na hipótese de a parte contrária ser sucumbente, a serem pagos pela Defensoria Pública."
      ],
      "certa": 1,
      "porque": "Indicado para patrocinar causa de juridicamente necessitado diante da impossibilidade da Defensoria Pública, o advogado tem honorários fixados pelo juiz segundo a tabela do Conselho Seccional e pagos pelo Estado (EAOAB · Art. 22).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 3"
    },
    {
      "id": "real-fgv-oab35-q4",
      "leiId": "estatuto-advocacia",
      "numero": "16",
      "ref": "EAOAB · Art. 16",
      "area": "Processo",
      "q": "Antônio, economista sem formação jurídica, e Pedro, advogado, ambos estudiosos da Análise Econômica do Direito, desejam constituir sociedade de advogados que também fornecerá aos seus clientes serviços de consultoria na área econômica. Ao analisar a possibilidade de registro desse empreendimento, que consideram inovador, Antônio e Pedro concluíram, corretamente, que",
      "alts": [
        "poderá ser efetivado, já que é permitido o registro, nos cartórios de registro civil de pessoas jurídicas e nas juntas comerciais, de sociedade que inclua, entre outras finalidades, a atividade de advocacia.",
        "não poderá ser efetivado, já que somente são admitidas a registro as sociedades de advogados que explorem ciências sociais complementares à advocacia.",
        "poderá ser efetivado, desde que a razão social tenha o nome de, pelo menos, um advogado responsável pela sociedade.",
        "não poderá ser efetivado, já que não são admitidas a registro as sociedades de advogados que incluam como sócio pessoa não inscrita como advogado ou totalmente proibida de advogar."
      ],
      "certa": 3,
      "porque": "Não são admitidas a registro sociedades de advogados que incluam como sócio pessoa não inscrita como advogado ou totalmente proibida de advogar, nem que realizem atividades estranhas à advocacia (EAOAB · Art. 16).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 4"
    },
    {
      "id": "real-fgv-oab35-q6",
      "leiId": "estatuto-advocacia",
      "numero": "56",
      "ref": "EAOAB · Art. 56",
      "area": "Processo",
      "q": "O advogado Cauã Silva foi presidente de certo Conselho Seccional da OAB, tendo seu mandato se encerrado há mais de uma década. Desde então, embora tenha permanecido como aguerrido defensor das prerrogativas e dos direitos dos advogados, Cauã não mais concorreu a nenhum cargo na OAB. Considerando a situação hipotética narrada, assinale a afirmativa correta.",
      "alts": [
        "Cauã, quando cessado seu mandato, deixou de integrar o Conselho Seccional da OAB.",
        "Cauã permanece como membro honorário do Conselho Seccional da OAB, mas não tem direito de voto ou de voz nas sessões.",
        "Cauã é ainda membro honorário do Conselho Seccional da OAB e o será de forma vitalícia, tendo, contudo, apenas direito de voz nas sessões.",
        "Cauã permanece como membro honorário do Conselho Seccional da OAB, a quem são conferidos os direitos a voz e voto nas sessões do Conselho."
      ],
      "certa": 2,
      "porque": "Os ex-presidentes do Conselho Seccional são membros honorários vitalícios, somente com direito a voz nas sessões, sem direito a voto (EAOAB · Art. 56).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 6"
    },
    {
      "id": "real-fgv-oab35-q7",
      "leiId": "estatuto-advocacia",
      "numero": "8",
      "ref": "EAOAB · Art. 8º",
      "area": "Processo",
      "q": "Antônio, brasileiro, formou-se em Direito em uma renomada Universidade de certo país da América do Sul. Lá, conheceu e casou-se com uma nacional daquele país, Ana, que também se formou em Direito na mencionada universidade. Já graduados, Ana e Antônio decidiram mudar-se para o Brasil, e exercer a advocacia em Minas Gerais, uma vez que se especializaram em determinado ramo do Direito em que há bastante similitude com o Direito do país de origem de Ana. Considerando o caso narrado, assinale a afirmativa correta.",
      "alts": [
        "É vedado a Ana o exercício da advocacia no Brasil, salvo, a título precatório, como consultora em Direito Internacional, se não cursar novamente a graduação no nosso país. Antônio, em via diversa, poderá inscrever-se como advogado desde que prove seu título de graduação, obtido na universidade estrangeira, que este seja revalidado e que seja aprovado no Exame de Ordem, cumpridos os demais requisitos legais.",
        "Tanto Ana quanto Antônio poderão inscrever-se como advogados, desde que provem seus títulos de graduação, obtidos na universidade estrangeira, que estes sejam revalidados e que eles sejam aprovados no Exame de Ordem, cumpridos os demais requisitos legais.",
        "É vedado a Ana o exercício da advocacia no Brasil, salvo, a título precatório, como consultora em Direito Internacional, se não cursar novamente a graduação no nosso país. Antônio poderá inscrever-se como advogado desde que prove seu título de graduação, obtido na universidade estrangeira, independentemente de revalidação, e que seja aprovado no Exame de Ordem, cumpridos os demais requisitos legais.",
        "É vedado a Ana e a Antônio o exercício da advocacia no Brasil, salvo, a título precatório, como consultores no Direito estrangeiro, se não cursarem novamente a graduação no nosso país."
      ],
      "certa": 1,
      "porque": "O estrangeiro ou brasileiro não graduado em Direito no Brasil deve fazer prova do título de graduação obtido em instituição estrangeira, devidamente revalidado, além de preencher os demais requisitos de inscrição e aprovação no Exame de Ordem (EAOAB · Art. 8º).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 7"
    },
    {
      "id": "real-fgv-oab35-q11",
      "leiId": "constituicao-federal",
      "numero": "23",
      "ref": "CF/88 · Art. 23",
      "area": "Constitucional",
      "q": "Diante do desafio de promover maior proteção às florestas, à fauna e à flora, reiteradamente atingidas por incêndios e desmatamentos, organizações não-governamentais resolvem provocar o Poder Público, a fim de que sejam adotadas providências concretas para manutenção do equilíbrio climático. Porém, sem saber quais os entes federativos que seriam constitucionalmente competentes para agir na direção almejada, buscam maiores esclarecimentos com competente advogado(a). No âmbito da competência comum estabelecida pela Constituição Federal de 1988, assinale a opção que apresenta a orientação recebida.",
      "alts": [
        "A União deve atuar legislando privativamente a respeito da referida proteção, sendo que, aos demais entes federativos, restará tão somente cumprir as normas editadas pela União, sem que possam suplementá-la.",
        "A União, os Estados, o Distrito Federal e os Municípios são todos competentes para promover a referida proteção, sendo os termos dessa cooperação fixados em legislação primária produzida pelo Congresso Nacional, com quórum de aprovação de maioria absoluta.",
        "A União e os Estados dividirão, com exclusividade, as responsabilidades inerentes à produção das normas e à atuação administrativa, tendo por pressuposto o fato de ter o constituinte originário brasileiro, na Constituição de 1988, adotado uma típica federação de 2º grau.",
        "A referida proteção é uma tarefa precípua da União, podendo o Presidente da República, no uso de suas atribuições constitucionais, se considerar conveniente, delegar tarefas específicas aos Estados, ao Distrito Federal e aos Municípios."
      ],
      "certa": 1,
      "porque": "Proteger o meio ambiente e preservar florestas, fauna e flora é competência comum da União, dos Estados, do Distrito Federal e dos Municípios, com cooperação fixada por lei complementar (CF/88 · Art. 23).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 11"
    },
    {
      "id": "real-fgv-oab35-q12",
      "leiId": "constituicao-federal",
      "numero": "18",
      "ref": "CF/88 · Art. 18",
      "area": "Constitucional",
      "q": "Um agente público federal, em entrevista a jornal de grande circulação, expressou sua insatisfação com o baixo índice de desenvolvimento econômico e social de aproximadamente 25 por cento do amplo território ocupado pelo Estado Alfa, mais precisamente da parte sul do Estado. Por entender que a autoridade estadual não possui os recursos necessários para implementar políticas que desenvolvam essa região, afirma que faz parte da agenda do governo federal transformar a referida área em território federal. O Governador de Alfa, preocupado com o teor do pronunciamento, solicita que os procuradores do Estado informem se tal medida é possível, segundos os parâmetros estabelecidos na Constituição Federal de 1988. O corpo jurídico, então, responde que",
      "alts": [
        "embora na atual configuração da República Federativa do Brasil não conste nenhum território federal, caso venha a ser criado, constituirá um ente dotado de autonomia política plena.",
        "embora não exista território federal na atual configuração da República Federativa do Brasil, a Constituição Federal de 1988 prevê, expressamente, a possibilidade de sua criação.",
        "em respeito ao princípio da autonomia estadual, somente seria possível a criação de território pelo Governador de Alfa, a quem caberia a responsabilidade pela gestão.",
        "ainda que o Brasil já tenha tido territórios federais, a Constituição Federal não prevê tal modalidade, o que afasta a possibilidade de sua criação."
      ],
      "certa": 1,
      "porque": "A criação de Território Federal a partir de área de um Estado depende de aprovação da população diretamente interessada em plebiscito e do Congresso Nacional, por lei complementar (CF/88 · Art. 18).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 12"
    },
    {
      "id": "real-fgv-oab35-q13",
      "leiId": "constituicao-federal",
      "numero": "12",
      "ref": "CF/88 · Art. 12",
      "area": "Constitucional",
      "q": "Doralice, brasileira, funcionária de uma empresa italiana situada em Roma (Itália), conheceu Rocco, italiano, e com ele se casa. Em Milão, em 1998, nasceu Giuseppe, filho do casal, sendo registrado unicamente em repartição pública italiana. Porém, recentemente, Giuseppe, que sempre demonstrou grande afinidade com a cultura brasileira, externou a seus pais e amigos duas ambições: adquirir a nacionalidade brasileira e integrar os quadros do Itamarati, na condição de diplomata brasileiro. Ele procura, então, um escritório de advocacia no Brasil para conhecer as condições necessárias para atingir seus objetivos. De acordo com o sistema jurídico-constitucional brasileiro, Giuseppe",
      "alts": [
        "poderá exercer qualquer cargo público no âmbito da República Federativa do Brasil, uma vez que, por ser filho de pessoa detentora da nacionalidade brasileira, já possui a condição de brasileiro nato.",
        "poderá atingir o seu objetivo de ser um diplomata brasileiro caso lhe seja reconhecida a condição de brasileiro nato, status que somente será alcançado se vier a residir no Brasil e optar pela nacionalidade brasileira.",
        "poderá adquirir a nacionalidade brasileira na condição de brasileiro naturalizado e, assim, seguir a carreira diplomática, pois a Constituição veda qualquer distinção entre brasileiros natos e naturalizados.",
        "não poderá seguir a carreira diplomática pela República Federativa do Brasil, já que sua situação concreta apenas lhe oferece a possibilidade de adquirir a nacionalidade brasileira pela via da naturalização."
      ],
      "certa": 1,
      "porque": "Filho de mãe brasileira nascido no estrangeiro pode optar pela nacionalidade brasileira após a maioridade, residindo no Brasil, tornando-se brasileiro nato; a carreira diplomática é privativa de brasileiro nato (CF/88 · Art. 12).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 13"
    },
    {
      "id": "real-fgv-oab35-q14",
      "leiId": "constituicao-federal",
      "numero": "203",
      "ref": "CF/88 · Art. 203",
      "area": "Social",
      "q": "Lei ordinária do município Alfa dispôs que os benefícios de assistência social voltados à reabilitação das pessoas com deficiência passariam a ser condicionados ao pagamento de contribuição à seguridade social pelos beneficiários. Sobre a questão em comento, com base no texto constitucional, assinale a afirmativa correta.",
      "alts": [
        "Embora a lei seja materialmente compatível com o texto da Constituição de 1988, a competência legislativa para dispor sobre a defesa e reabilitação de pessoas com deficiência é privativa do Estado.",
        "A lei ordinária do município Alfa apresenta vício material, já que a reabilitação das pessoas com deficiência é matéria estranha à assistência social.",
        "A lei em comento, embora materialmente adequada ao texto constitucional, apresenta vício de forma, já que apenas lei complementar pode dispor sobre matérias afetas à assistência social.",
        "Trata-se de lei inconstitucional, uma vez que a Constituição de 1988 estabelece que os benefícios da assistência social serão prestados a quem deles necessitar, independentemente de contribuição à seguridade social."
      ],
      "certa": 3,
      "porque": "A assistência social é prestada a quem dela necessitar, independentemente de contribuição à seguridade social, e tem entre seus objetivos a habilitação e a reabilitação das pessoas com deficiência (CF/88 · Art. 203).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 14"
    },
    {
      "id": "real-fgv-oab35-q15",
      "leiId": "constituicao-federal",
      "numero": "25",
      "ref": "CF/88 · Art. 25",
      "area": "Constitucional",
      "q": "No Preâmbulo da Constituição do Estado Alfa consta: “Nós, Deputados Estaduais Constituintes, no pleno exercício dos poderes outorgados pelo artigo 11 do Ato das Disposições Transitórias da Constituição da República Federativa do Brasil, promulgada em 5 de outubro de 1988, reunidos em Assembleia, no pleno exercício do mandato, de acordo com a vontade política dos cidadãos deste Estado, dentro dos limites autorizados pelos princípios constitucionais que disciplinam a Federação Brasileira, promulgamos, sob a proteção de Deus, a presente Constituição do Estado Alfa.” Diante de tal fragmento e de acordo com a teoria do poder constituinte, o ato em tela deve ser corretamente enquadrado como forma de expressão legítima do poder constituinte",
      "alts": [
        "originário.",
        "derivado difuso.",
        "derivado decorrente.",
        "derivado reformador."
      ],
      "certa": 0,
      "porque": "Os Estados organizam-se e regem-se pelas Constituições que adotarem, observados os princípios da Constituição Federal: é o poder constituinte derivado decorrente (CF/88 · Art. 25).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 15"
    },
    {
      "id": "real-fgv-oab35-q16",
      "leiId": "constituicao-federal",
      "numero": "5",
      "ref": "CF/88 · Art. 5º",
      "area": "Constitucional",
      "q": "O Juízo da 10ª Vara Criminal do Estado Alfa, com base nos elementos probatórios dos autos, defere medida de busca e apreensão a ser realizada na residência de João. Devido à intensa movimentação de pessoas durante o período diurno, bem como para evitar a destruição deliberada de provas, o delegado de polícia determina que as diligências necessárias ao cumprimento da ordem sejam realizadas à noite, quando João estaria dormindo, aumentando as chances de sucesso da incursão. Sobre o caso hipotético narrado, com base no texto constitucional, assinale a afirmativa correta.",
      "alts": [
        "A inviolabilidade de domicílio, embora possa ser relativizada em casos pontuais, não autoriza que as diligências necessárias ao cumprimento do mandado de busca e apreensão na residência de João sejam efetivadas durante o período noturno.",
        "A incursão policial na residência de João se justificaria apenas em caso de flagrante delito, mas, inexistindo a situação de flagrância, o mandado de busca e apreensão expedido pelo Juízo da 10ª Vara Criminal do Estado Alfa é nulo.",
        "O cumprimento da medida de busca e apreensão durante o período noturno é justificado pelas razões invocadas pelo Delegado, de modo que a inviolabilidade de domicílio cede espaço à efetividade e à imperatividade dos atos estatais.",
        "A inviolabidade de domicílio não é uma garantia absoluta e, estando a ordem expedida pelo Juízo da 10ª Vara Criminal devidamente fundamentada, o seu cumprimento pode ser realizado a qualquer hora do dia ou da noite."
      ],
      "certa": 2,
      "porque": "A casa é asilo inviolável: nela ninguém pode entrar sem consentimento do morador, salvo flagrante, desastre ou socorro, ou, durante o dia, por determinação judicial — ordem de busca não autoriza entrada à noite (CF/88 · Art. 5º).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 16"
    },
    {
      "id": "real-fgv-oab35-q20",
      "leiId": "cpc",
      "numero": "961",
      "ref": "CPC · Art. 961",
      "area": "Processo",
      "q": "Thomas, inglês, e Marta, brasileira, que se conheceram na Inglaterra, são grandes admiradores das praias brasileiras, motivo pelo qual resolvem se casar em Natal, cidade de domicílio de Marta. Em seguida, constituem como seu primeiro domicílio conjugal a capital inglesa. O casal, que havia se mudado para Portugal passados cinco anos do início do vínculo conjugal, resolve lá se divorciar. Os consortes não tiveram filhos e, durante o matrimônio, adquiriram bens em Portugal, bem como um imóvel em Natal, onde passavam férias. Acerca do caso narrado, e com base no que dispõem o Código de Processo Civil e a Lei de Introdução às Normas do Direito Brasileiro, assinale a afirmativa correta.",
      "alts": [
        "O casal poderia buscar as autoridades consulares brasileiras em Portugal para a realização do divórcio, sendo consensual.",
        "Se consensual o divórcio, a sentença estrangeira que o decreta produz efeitos no Brasil, independentemente de homologação pelo Superior Tribunal de Justiça.",
        "Se o casal não fez opção expressa pelo regime de comunhão parcial de bens, deverá ser observado o regime legal previsto no Código Civil brasileiro, haja vista que o casamento fora celebrado no país.",
        "Inexistindo acordo entre os cônjuges a respeito da partilha do imóvel situado no Brasil, é possível a homologação da sentença proferida pelo Poder Judiciário português que decretou o divórcio, inclusive no ponto em que determina a partilha do referido bem."
      ],
      "certa": 1,
      "porque": "A sentença estrangeira de divórcio consensual produz efeitos no Brasil independentemente de homologação pelo Superior Tribunal de Justiça (CPC · Art. 961).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 20"
    },
    {
      "id": "real-fgv-oab35-q22",
      "leiId": "constituicao-federal",
      "numero": "157",
      "ref": "CF/88 · Art. 157",
      "area": "Tributário",
      "q": "Marcelo, servidor do Estado X, verificando sua conta bancária, percebeu que houve a retenção a maior do imposto sobre a renda (IRRF) incidente sobre sua remuneração. Objetivando receber a quantia recolhida a maior de volta, Marcelo ajuizou ação de repetição de indébito, incluindo, no polo passivo, o Estado X. Sobre a hipótese descrita, assinale a afirmativa correta.",
      "alts": [
        "O imposto sobre a renda é um tributo de competência exclusiva da União, e, portanto, o polo passivo deve ser integrado pela União.",
        "Marcelo não possui legitimidade ativa para propor a ação de repetição de indébito, visto que não suportou o ônus tributário.",
        "Somente o Estado X tem legitimidade para figurar no polo passivo da ação de restituição de indébito do imposto sobre a renda retido na fonte proposta por seus servidores.",
        "Tanto o Estado X quanto a União deveriam figurar solidariamente no polo passivo da ação de repetição de indébito."
      ],
      "certa": 2,
      "porque": "Pertence ao Estado o imposto de renda retido na fonte sobre rendimentos pagos por ele a seus servidores; por isso, só o Estado tem legitimidade passiva na ação de repetição do indébito (CF/88 · Art. 157).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 22"
    },
    {
      "id": "real-fgv-oab35-q23",
      "leiId": "ctn",
      "numero": "113",
      "ref": "CTN · Art. 113",
      "area": "Tributário",
      "q": "A empresa pública estadual XYZ S.A., com imunidade tributária que a desonera do pagamento de Imposto sobre a Renda de Pessoa Jurídica (IRPJ) reconhecida desde o ano de 2020 por decisão do Supremo Tribunal Federal transitada em julgado, deixou de cumprir diversas obrigações acessórias relativas ao IRPJ referente ao ano-base de 2021. Em decorrência disso, foi autuada e recebeu multa pelo descumprimento de obrigações tributárias acessórias. A empresa procura você, como advogado(a), indagando sobre a validade da exigência desta penalidade pecuniária, uma vez que sua imunidade já foi reconhecida. Diante desse cenário, sobre a autuação fiscal e a respectiva cobrança de multa, assinale a afirmativa correta.",
      "alts": [
        "São inválidas e ilegais, por inexistir a obrigação tributária principal, e aplica-se a regra de que a obrigação acessória segue a obrigação principal.",
        "São válidas e legais, porque o descumprimento da obrigação acessória, mesmo por empresa imune, converte-se em obrigação principal relativamente à penalidade pecuniária.",
        "Só poderiam ser exigidas caso a imunidade tributária daquela empresa não fosse reconhecida ou revogada.",
        "São inválidas e ilegais, porque a imunidade tributária veda, também, a exigência de cumprimento de obrigações acessórias."
      ],
      "certa": 1,
      "porque": "A obrigação acessória, pelo simples fato da sua inobservância, converte-se em obrigação principal relativamente à penalidade pecuniária, mesmo para empresa imune (CTN · Art. 113).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 23"
    },
    {
      "id": "real-fgv-oab35-q24",
      "leiId": "ctn",
      "numero": "174",
      "ref": "CTN · Art. 174",
      "area": "Tributário",
      "q": "A sociedade empresária Comércio de Roupas ABC Ltda. deixou passar o prazo para a interposição dos embargos à execução em ação de execução fiscal ajuizada em agosto de 2021, relativa à cobrança de PIS e COFINS do período de janeiro a março do ano de 2010 não declarados nem pagos, objetos de lançamentos de ofício ocorridos em dezembro de 2014 e não impugnados. Sabendo que a sociedade pretende apresentar uma Exceção de Pré-Executividade visando a afastar a exigibilidade e extinguir a ação de cobrança, seu advogado, como argumento cabível para esta defesa, poderá requerer",
      "alts": [
        "o arrolamento de testemunhas (ex-funcionários) para comprovar que não teria havido vendas no período alegado como fato gerador.",
        "a realização de perícia contábil dos seus livros fiscais para comprovar que não teria havido faturamento no período alegado como fato gerador.",
        "o reconhecimento da prescrição do crédito tributário apenas pela análise dos prazos de lançamento e cobrança judicial.",
        "a juntada da declaração de imposto sobre a renda da pessoa jurídica e a escrituração contábil do exercício fiscal do período alegado como fato gerador para comprovar que a sociedade empresarial teria tido prejuízo e, por isso, não teria ocorrido o fato gerador das contribuições sociais objeto da cobrança."
      ],
      "certa": 2,
      "porque": "A ação para cobrança do crédito tributário prescreve em 5 anos da constituição definitiva; lançado em dezembro de 2014 e cobrado só em agosto de 2021, o crédito estava prescrito (CTN · Art. 174).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 24"
    },
    {
      "id": "real-fgv-oab35-q25",
      "leiId": "ctn",
      "numero": "111",
      "ref": "CTN · Art. 111",
      "area": "Tributário",
      "q": "O Estado Alfa concedeu por lei ordinária, observadas as regras orçamentárias, isenção de IPVA para automóveis exclusivamente elétricos, fundamentando que a tributação possui uma importante função extrafiscal e objetivos ecológicos. José é proprietário de um automóvel registrado perante o DETRAN do Estado Alfa, movido a biogás, combustível considerado inovador e não poluente, produzido a partir de resíduos orgânicos como lixo, cana, biomassa etc. e refinado em biometano para abastecer carros. Desejando José obter para si o mesmo benefício fiscal dos carros elétricos, ele contrata você, como advogado(a), para fins de requerimento administrativo da isenção. Diante desse cenário, assinale a afirmativa correta.",
      "alts": [
        "É possível a concessão do benefício fiscal por analogia e interpretação extensiva aos automóveis movidos a combustível de biogás.",
        "É possível a concessão do benefício fiscal, tendo em vista a função extrafiscal e o objetivo ecológio do combustível de biogás.",
        "Não é possível a concessão do benefício fiscal aos automóveis movidos a biogás, pois deve ser interpretada literalmente a legislação que dispõe sobre a outorga de isenção.",
        "Não é possível a concessão do benefício fiscal aos automóveis movidos a biogás, tendo em vista ser necessário comprovar os benefícios ecológicos por meio de perícia técnica, procedimento vedado na esfera administrativa."
      ],
      "certa": 2,
      "porque": "Interpreta-se literalmente a legislação tributária que disponha sobre outorga de isenção, sem estender o benefício dos carros elétricos aos movidos a biogás (CTN · Art. 111).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 25"
    },
    {
      "id": "real-fgv-oab35-q29",
      "leiId": "licitacoes",
      "numero": "30",
      "ref": "Lei 14.133/2021 · Art. 30",
      "area": "Administrativo",
      "q": "O município Gama almeja realizar licitação para a escolha de um projeto urbanístico, de cunho técnico especializado, de natureza preponderantemente cultural, para a revitalização de seu centro histórico. Para tanto, fez publicar o respectivo edital com as especificações determinadas por lei. Sobre a hipótese, segundo a nova de Lei de Licitações (Lei nº 14.133/21), assinale a afirmativa correta.",
      "alts": [
        "O vencedor da licitação deverá ceder ao município Gama os direitos patrimoniais relativos ao projeto e autorizar sua execução conforme juízo de conveniência e oportunidade das autoridades competentes.",
        "A elaboração do projeto técnico mencionado corresponde a serviço comum, de modo que a modalidade de licitação aplicável pelo município Gama é o pregão.",
        "A modalidade de licitação a ser utilizada pelo município Gama é o diálogo competitivo, porque a Nova Lei de Licitações não prevê o concurso.",
        "A licitação deverá ser realizada como concurso público de provas e títulos, tal como ocorre com a admissão de pessoal, para fins de remunerar o projeto vencedor."
      ],
      "certa": 0,
      "porque": "Nos concursos destinados à elaboração de projeto, o vencedor deve ceder à Administração todos os direitos patrimoniais relativos ao projeto e autorizar sua execução conforme a conveniência e a oportunidade das autoridades (Lei 14.133/2021 · Art. 30).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 29"
    },
    {
      "id": "real-fgv-oab35-q32",
      "leiId": "improbidade",
      "numero": "1",
      "ref": "Lei 8.429/1992 · Art. 1º",
      "area": "Administrativo",
      "q": "Em janeiro de 2022, João, na qualidade de Secretário de Educação do município Alfa, de forma culposa, praticou ato que causou lesão ao erário municipal, na medida em que permitiu, por negligência, a aquisição de bem consistente em material escolar por preço superior ao de mercado. O Ministério Público ajuizou ação civil pública por ato de improbidade administrativa em face de João, imputando-lhe a prática de ato omisso e culposo que ensejou superfaturamento em prejuízo ao Município, bem como requereu a condenação do Secretário Municipal a todas as sanções previstas na Lei de Improbidade Administrativa. Após ser citado, João procurou você, como advogado(a), para defendê-lo. Com base na Lei nº 8.429/92 (com as alterações introduzidas pela Lei nº 14.230/21), você redigiu a contestação, alegando que, atualmente, não mais existe ato de improbidade administrativa",
      "alts": [
        "omissivo, pois a nova legislação exige conduta comissiva, livre e consciente do agente, caracterizada por um atuar positivo por parte do sujeito ativo do ato de improbidade, para fins de caracterização de ato ímprobo.",
        "culposo, pois a nova legislação exige conduta dolosa para todos os tipos previstos na Lei de Improbidade e considera dolo a vontade livre e consciente de alcançar o resultado ilícito tipificado na lei, não bastando a voluntariedade do agente.",
        "que cause simplesmente prejuízo ao erário, pois é imprescindível que o sujeito ativo do ato de improbidade tenha se enriquecido ilicitamente com o ato praticado, direta ou indiretamente.",
        "que enseje mero dano ao erário, pois é imprescindível que o sujeito ativo do ato de improbidade tenha também atentado contra os princípios da administração pública, direta ou indiretamente."
      ],
      "certa": 1,
      "porque": "São atos de improbidade apenas as condutas dolosas tipificadas na lei, entendendo-se por dolo a vontade livre e consciente de alcançar o resultado ilícito; não há mais improbidade culposa (Lei 8.429/1992 · Art. 1º).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 32"
    },
    {
      "id": "real-fgv-oab35-q35",
      "leiId": "lgpd",
      "numero": "6",
      "ref": "LGPD · Art. 6º",
      "area": "Civil",
      "q": "Raquel resolve sair para comemorar sua efetivação como advogada no escritório em que estagiava e se encontra com seus amigos em um bar. Logo ao entrar no local, o garçom a convida para realizar um breve cadastro a fim de lhe fornecer um cartão que a habilitaria a consumir no local. Ao realizar o cadastro, Raquel se surpreende com as inúmeras informações requeridas pelo garçom, a saber: nome completo, data de nascimento, CPF, identidade, nome dos pais, endereço, e-mail e estado civil. Inconformada, Raquel se recusa a fornecer os dados, alegando haver clara violação à Lei Geral de Proteção de Dados Pessoais, ao que o garçom responde que, sem o fornecimento de todas as informações, o cartão não seria gerado e, por consequência, ela não poderia consumir no local. Com base nessas informações, assinale a afirmativa correta.",
      "alts": [
        "É válida a coleta de tais dados pelo bar, haja vista que foi requerido o consentimento expresso e destacado da consumidora.",
        "A coleta de tais dados pelo bar é regular, uma vez que não constituem dados pessoais sensíveis, o que inviabilizaria o seu tratamento.",
        "É válida a exigência de tais dados, pois trata-se de política da empresa, no caso do bar, não cabendo à consumidora questionar a forma de utilização dos mesmos.",
        "A exigência de tais dados viola o princípio da necessidade, pois os dados requeridos não são proporcionais às finalidades do tratamento de dados relativos ao funcionamento de um bar."
      ],
      "certa": 3,
      "porque": "O princípio da necessidade limita o tratamento ao mínimo necessário para as finalidades pretendidas; exigir dados desproporcionais para um simples cartão de consumo viola a LGPD (LGPD · Art. 6º).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 35"
    },
    {
      "id": "real-fgv-oab35-q36",
      "leiId": "codigo-civil",
      "numero": "1783-A",
      "ref": "CC · Art. 1.783-A",
      "area": "Civil",
      "q": "Maurício, ator, 23 anos, e Fernanda, atriz, 25 anos, diagnosticados com Síndrome de Down, não curatelados, namoram há 3 anos. Em 2019, enquanto procuravam uma atividade laborativa em sua área, tanto Maurício quanto Fernanda buscaram, em processos diferentes, a fixação de tomada de decisão apoiada para o auxílio nas decisões relativas à celebração de diversas espécies de contratos, a qual se processou seguindo todos os trâmites adequados deferidos pelo Poder Judiciário. Assim, os pais de Maurício tornaram-se seus apoiadores e os pais de Fernanda, os apoiadores dela. Em 2021, Fernanda e Maurício assinaram contratos com uma emissora de TV, também assinados por seus respectivos apoiadores. Como precisarão morar próximo à emissora, o casal terá de mudar-se de sua cidade e, por isso, está buscando alugar um apartamento. Nesta conjuntura, Maurício e Fernanda conheceram Miguel, proprietário do imóvel que o casal pretende locar. Sobre a situação apresentada, conforme a legislação brasileira, assinale a afirmativa correta.",
      "alts": [
        "Maurício e Fernanda são incapazes em razão do diagnóstico de Síndrome de Down.",
        "Maurício e Fernada são capazes por serem pessoas com deficiência apoiadas, ou seja, caso não fossem apoiados, seriam incapazes.",
        "Maurício e Fernanda são capazes, independentemente do apoio, mas Miguel poderá exigir que os apoiadores contra-assinem o contrato de locação, caso ele seja realmente celebrado.",
        "Miguel, em razão da capacidade civil de Maurício e de Fernanda, fica proibido de exigir que os apoiadores de ambos contra-assinem o contrato de locação, caso ele seja realmente celebrado."
      ],
      "certa": 2,
      "porque": "Na tomada de decisão apoiada, a pessoa com deficiência conserva sua capacidade; terceiros com quem ela mantém relação negocial podem exigir que os apoiadores contra-assinem o contrato (CC · Art. 1.783-A).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 36"
    },
    {
      "id": "real-fgv-oab35-q37",
      "leiId": "codigo-civil",
      "numero": "1510-A",
      "ref": "CC · Art. 1.510-A",
      "area": "Civil",
      "q": "João da Silva, buscando acomodar os quatro filhos, conforme cada um ia se casando, construiu casas sucessivas em cima de seu imóvel, localizado no Morro Santa Marta, na cidade do Rio de Janeiro. Cada uma das casas é uma unidade distinta da original, construídas como unidades autônomas. Com o casamento de Carlos, seu filho mais novo, ele já havia erguido quatro unidades imobiliárias autônomas, constituídas em matrícula própria, além do pavimento original, onde João reside com sua esposa, Sirlene. No entanto, pouco tempo depois, João assume que tivera uma filha fora do casamento e resolve construir mais uma casa, em cima do pavimento de Carlos, a fim de que sua filha possa residir com seu marido. Sobre a hipótese apresentada, assinale a afirmativa correta.",
      "alts": [
        "João poderá construir nova laje, desde que tal construção não seja feita no subsolo, pois o direito real de laje só abrange a cessão de superfícies superiores em relação à construção-base.",
        "João poderá construir a casa para sua filha, tendo em vista se tratar de direito real de superfície e por ser ele o proprietário da construção-base.",
        "João não poderá construir a casa para sua filha, uma vez que o direito real de laje se limita a apenas quatro pavimentos adicionais à construção-base.",
        "João só poderá construir a casa para sua filha mediante autorização expressa dos titulares das demais lajes, respeitadas as posturas edilícias e urbanísticas vigentes."
      ],
      "certa": 3,
      "porque": "No direito de laje, a instituição de nova laje sucessiva depende de autorização expressa dos titulares das demais lajes e das posturas edilícias e urbanísticas vigentes (CC · Art. 1.510-A).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 37"
    },
    {
      "id": "real-fgv-oab35-q38",
      "leiId": "codigo-civil",
      "numero": "1831",
      "ref": "CC · Art. 1.831",
      "area": "Civil",
      "q": "Sônia e Theodoro estavam casados há 7 anos, sobre o regime da comunhão parcial de bens, quando o último veio a óbito. Desde o casamento, o casal residia em uma belíssima cobertura na praia de Copacabana, que Theodoro havia comprado há mais de 20 anos, ou seja, muito antes do casamento. Após o falecimento de Theodoro, seus filhos do primeiro casamento procuraram Sônia e pediram a ela que entregasse o imóvel, alegando que, como ele não foi adquirido na constância do casamento, a viúva não teria direito sucessório sobre o bem. Diante do caso narrado, assinale a afirmativa correta.",
      "alts": [
        "Como Sônia era casada com Theodoro pelo regime da comunhão parcial de bens, ela herda apenas os bens adquiridos na constância do casamento.",
        "Como Sônia era casada com Theodoro, ela possui o direito de preferência para alugar o imóvel, em valor de mercado, que será apurado pela média de 3 avaliações diferentes.",
        "Os filhos do Theodoro não têm razão, pois, ao cônjuge sobrevivente, é assegurado o direito real de habitação, desde que casado sobre o regime da comunhão parcial de bens, ou comunhão universal de bens, e inexistindo descendentes.",
        "Os filhos do Theodoro não têm razão, pois, ao cônjuge sobrevivente, qualquer que seja o regime de bens, será assegurado, sem prejuízo da participação que lhe caiba na herança, o direito real de habitação do imóvel destinado à residência da família, desde que seja o único daquela natureza a inventariar."
      ],
      "certa": 3,
      "porque": "Ao cônjuge sobrevivente, qualquer que seja o regime de bens, é assegurado o direito real de habitação do imóvel destinado à residência da família, se for o único dessa natureza a inventariar (CC · Art. 1.831).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 38"
    },
    {
      "id": "real-fgv-oab35-q39",
      "leiId": "codigo-civil",
      "numero": "50",
      "ref": "CC · Art. 50",
      "area": "Civil",
      "q": "Paulo é pai de Olívia, que tem três anos. Paulo é separado de Letícia, mãe de Olívia, e não detém a guarda da criança. Por sentença judicial, ficou fixado o valor de R$3.000,00 a título de pensão alimentícia em favor de Olívia. Paulo deixou de pagar a pensão alimentícia nos últimos cinco meses e, ajuizada uma ação de execução contra ele, não foi possível encontrar patrimônio suficiente para fazer frente às obrigações inadimplidas. Entretanto, Paulo é também sócio da sociedade Paulo Compra e Venda de Joias Ltda., sociedade que tem patrimônio considerável. Diante desse cenário, assinale a afirmativa correta.",
      "alts": [
        "Tendo em vista a absoluta autonomia da pessoa jurídica em relação aos seus sócios, não é possível, em nenhuma hipótese, que, na ação de execução, Olívia atinja o patrimônio da pessoa jurídica Paulo Compra e Venda de Joias Ltda.",
        "É possível a desconsideração inversa da personalidade jurídica, a fim de se atingir o patrimônio da sociedade Paulo Compra e Venda de Joias Ltda., independentemente de restar configurada a situação de abuso da personalidade jurídica.",
        "Ainda que se comprove o abuso da personalidade jurídica, a legislação apenas reconhece a hipótese de desconsideração direta da personalidade jurídica, não se admitindo a desconsideração inversa, razão pela qual não é possível que Olívia atinja o patrimônio da sociedade Paulo Compra e Venda de Joias Ltda.",
        "É possível a desconsideração inversa da personalidade jurídica, a fim de que Olívia atinja o patrimônio da sociedade Paulo Compra e Venda de Joias Ltda., caso se considere que Paulo praticou desvio de finalidade ou confusão patrimonial."
      ],
      "certa": 3,
      "porque": "Havendo desvio de finalidade ou confusão patrimonial, cabe a desconsideração inversa da personalidade jurídica para atingir o patrimônio da sociedade pelas obrigações do sócio (CC · Art. 50).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 39"
    },
    {
      "id": "real-fgv-oab35-q40",
      "leiId": "inquilinato",
      "numero": "8",
      "ref": "Lei 8.245/1991 · Art. 8º",
      "area": "Civil",
      "q": "Carlos alugou um imóvel de sua propriedade a Amanda para fins residenciais pelo prazo de 30 meses. Dez meses após a celebração do contrato de locação, Carlos vendeu o imóvel locado para Patrícia, que denunciou o contrato, concedendo a Amanda o prazo de 90 dias para a desocupação do imóvel. Diante desse cenário, assinale a afirmativa correta.",
      "alts": [
        "Carlos não poderia alienar o imóvel a Patrícia, pois ainda estava vigente o prazo de locação.",
        "A alienação é possível, mas, se o contrato contiver cláusula de vigência em caso de alienação e estiver averbado junto à matrícula do imóvel, Patrícia deve respeitar o prazo da locação.",
        "Não há nenhum óbice à alienação do imóvel por Carlos a Patrícia e, uma vez realizada, o contrato de locação com Amanda é automaticamente desfeito.",
        "Carlos tem o direito de vender o imóvel durante o prazo de locação, mas, nessa hipótese, a compradora Patrícia estará necessariamente vinculada ao contrato de locação celebrado anteriormente, devendo cumprir o prazo inicialmente pactuado por Carlos com Amanda."
      ],
      "certa": 1,
      "porque": "Se o imóvel locado for alienado, o adquirente pode denunciar o contrato com 90 dias para desocupação, salvo se houver cláusula de vigência em caso de alienação averbada na matrícula, que o obriga a respeitar o prazo (Lei 8.245/1991 · Art. 8º).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 40"
    },
    {
      "id": "real-fgv-oab35-q41",
      "leiId": "codigo-civil",
      "numero": "1860",
      "ref": "CC · Art. 1.860",
      "area": "Civil",
      "q": "Renatinho, conhecido influencer digital, conquistou, ao longo dos anos, muitos seguidores e amealhou vultoso patrimônio. Renatinho é o único filho de Carla e Júlio, que se divorciaram quando Renatinho tinha três anos de idade. Carla nunca concordou com as atividades de influencer digital desenvolvidas pelo filho, pois achava que ele deveria se dedicar aos estudos. Júlio, por outro lado, sempre incentivou bastante o filho e, inclusive, sempre atuou como gestor da carreira e do patrimônio de Renatinho. Aos 15 de março de 2022, Renatinho completou 16 anos e, na semana seguinte, realizou seu testamento sob a forma pública, sem mencionar tal fato para nenhum dos seus pais. Em maio de 2022, Carla e Júlio, em comum acordo e atendendo ao pedido de Renatinho, emancipam seu único filho. E, para tristeza de todos, em julho de 2022, Renatinho vem a óbito em acidente de carro, que também levou o motorista à morte. Com a abertura da sucessão, seus pais foram surpreendidos com a existência do testamento e, mais ainda, com o fato de Renatinho ter destinado toda a parte disponível para a constituição de uma fundação. Diante da situação hipoteticamente narrada, assinale a afirmativa correta.",
      "alts": [
        "O testamento de Renatinho é válido, pois em que pese a incapacidade civil relativa no momento da sua feitura, a emancipação concedida por seus pais retroage e tem o efeito de convalidar o ato.",
        "O testamento de Renatinho é válido em razão dos efeitos da emancipação concedida por seus pais, no entanto, a destinação patrimonial é ineficaz, visto que só podem ser chamadas a suceder na sucessão testamentária pessoas jurídicas já previamente constituídas.",
        "O testamento de Renatinho é válido, pois a lei civil assegura aos maiores de 16 anos a possibilidade de testar, bem como a possibilidade de serem chamados a suceder, na sucessão testamentária, as pessoas jurídicas cuja organização for determinada pelo testador sob a forma de fundação.",
        "A deixa testamentária para a constituição de uma fundação seria válida, no entanto, em razão de o testamento ter sido realizado quando Renatinho tinha apenas 16 anos e não emancipado, o testamento todo será invalidado."
      ],
      "certa": 2,
      "porque": "Podem testar os maiores de 16 anos, mesmo relativamente incapazes, e a fundação cuja constituição o testador determinar pode ser chamada a suceder na parte disponível (CC · Art. 1.860).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 41"
    },
    {
      "id": "real-fgv-oab35-q42",
      "leiId": "eca",
      "numero": "13",
      "ref": "ECA · Art. 13",
      "area": "Infância",
      "q": "Maria perdeu a mãe com 2 anos de idade, ficando sob a guarda de seu pai, Rodrigo, desde então. Quando Maria estava com 5 anos, Rodrigo se casou novamente, com Paula. Paula, contudo, nunca desejou ter filhos e sempre demonstrou não ter qualquer afeto por Maria, chegando, até mesmo, a praticar verdadeiras violências psicológicas contra a criança, frequentemente chamando-a de estúpida, idiota e inúmeras outras palavras aviltantes. Como exercia forte influência sobre Rodrigo, esse nada fez para cessar as agressões. A mãe de Rodrigo, Joana, e a irmã de Rodrigo, Fernanda, após alguns anos percebendo tais atitudes, decidiram intervir em defesa da criança. Porém, as conversas com Rodrigo e Paula foram de mal a pior, não trazendo qualquer solução ou melhora à vida de Maria. Percebendo que não teriam como, sozinhas, evitar mais danos psicológicos à criança, Fernanda e Joana procuram você, como advogado(a), para saber o que poderiam fazer, legalmente, em face de Rodrigo e Paula. Com base no enunciado acima, assinale a opção que apresenta a resposta juridicamente correta que você, como advogado(a), ofereceu.",
      "alts": [
        "Informaria que, por ser Rodrigo o pai da criança e detentor da guarda e do poder familiar, a ele incumbe a educação de Maria, não cabendo à avó ou à tia qualquer intervenção nessa relação.",
        "Orientaria que procurassem o Ministério Público da localidade em que Maria reside, porque apenas esse órgão tem competência constitucional e legal para intervir em situação de tal natureza.",
        "Orientaria que buscassem o Conselho Tutelar da localidade em que Maria reside, a fim de relatar a situação e solicitar a averiguação e as providências voltadas a cessar a violação dos direitos da criança.",
        "Informaria que poderá ser ajuizado processo de anulação do casamento de Rodrigo e Paula, dado que a sua omissão perante as agressões de sua esposa contra Maria permite tal providência, em razão da prevalência do interesse da criança."
      ],
      "certa": 2,
      "porque": "Casos de suspeita ou confirmação de castigo físico, tratamento cruel ou degradante e maus-tratos contra criança devem ser comunicados ao Conselho Tutelar da localidade, para as providências cabíveis (ECA · Art. 13).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 42"
    },
    {
      "id": "real-fgv-oab35-q43",
      "leiId": "eca",
      "numero": "48",
      "ref": "ECA · Art. 48",
      "area": "Infância",
      "q": "Eduardo foi adotado quando criança, vivendo em excelentes condições afetiva, material e social junto a seus pais adotivos. Mesmo assim, Eduardo demonstrou ser um adolescente rebelde, insurgente, de difícil trato e convívio – o que em nada abalou o amor e os cuidados de seus pais adotivos em nenhum momento. Hoje, com 19 anos completos, Eduardo manifesta interesse em conhecer seus pais biológicos, com o claro intuito de rebelar-se – repita-se, injustificadamente – contra seus adotantes. Sobre o caso acima, assinale a afirmativa correta.",
      "alts": [
        "Eduardo tem direito de conhecer sua origem biológica, seja qual for o motivo íntimo que o leve a tanto.",
        "A motivação para a busca do conhecimento da origem biológica é inválida, pelo que não deve ser facultado o direito ao acesso a tal informação a Eduardo.",
        "A informação da origem biológica somente pode ser revelada em caso imperativo de saúde, para a pesquisa do histórico genético.",
        "O conhecimento da origem biológica somente se revela necessário caso o processo de adoção tenha alguma causa de nulidade."
      ],
      "certa": 0,
      "porque": "O adotado maior de 18 anos tem direito de conhecer sua origem biológica e de acessar irrestritamente o processo de adoção, qualquer que seja o motivo da busca (ECA · Art. 48).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 43"
    },
    {
      "id": "real-fgv-oab35-q44",
      "leiId": "cdc",
      "numero": "26",
      "ref": "CDC · Art. 26",
      "area": "Consumidor",
      "q": "José havia comprado um notebook para sua filha, mas ficou desempregado, não tendo como arcar com o pagamento das parcelas do financiamento. Foi então que vendeu para a amiga Margarida o notebook ainda na caixa lacrada, acompanhado de nota fiscal e contrato de venda, que indicavam a compra realizada cinco dias antes. Cerca de dez meses depois, o produto apresentou problemas de funcionamento. Ao receber o bem da assistência técnica que havia sido procurada imediatamente, Margarida foi informada do conserto referente à “placa-mãe”. Na semana seguinte, houve recorrência de mau funcionamento da máquina. Indignada, Margarida ajuizou ação em face da fabricante, buscando a devolução do produto e a restituição do valor desembolsado para a compra, além de reparação por danos extrapatrimoniais. A então ré, por sua vez, alegou, em juízo, a ilegitimidade passiva, a prescrição e, subsidiariamente, a decadência. A respeito disso, assinale a afirmativa correta.",
      "alts": [
        "O fabricante é parte ilegítima, uma vez que o defeito relativo ao vício do produto afasta a responsabilidade do fabricante, sendo do comerciante a responsabilidade para melhor garantir os direitos dos consumidores adquirentes.",
        "Ocorreu a prescrição, uma vez que o produto havia sido adquirido há mais de noventa dias e a contagem do prazo se iniciou partir da entrega efetiva do produto, não sendo possível reclamar a devolução do produto e a restituição do valor.",
        "Somente José possui relação de consumo com a fornecedora, por ter sido o adquirente do produto, conforme consta na nota fiscal e no contrato de venda, implicando ilegitimidade ativa de Margarida para invocar a proteção da norma consumerista.",
        "A decadência alegada deve ser afastada, uma vez que o prazo correspondente se iniciou quando se evidenciou o defeito e, posteriormente, a partir do prazo decadencial de garantia pelo serviço da assistência técnica, e não na data da compra do produto."
      ],
      "certa": 3,
      "porque": "Tratando-se de vício oculto, o prazo decadencial de 90 dias do produto durável só começa quando o defeito fica evidenciado, e a reclamação ao fornecedor obsta a decadência (CDC · Art. 26).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 44"
    },
    {
      "id": "real-fgv-oab35-q45",
      "leiId": "cdc",
      "numero": "7",
      "ref": "CDC · Art. 7º",
      "area": "Consumidor",
      "q": "Pratice Ltda. configura-se como um clube de pontos que se realiza mediante a aquisição de título. Os pontos são convertidos em bônus para uso nas redes de restaurantes, hotéis e diversos outros segmentos de consumo regularmente conveniados. Nas redes sociais, a empresa destaca que os convênios são precedidos de rigoroso controle e aferição do padrão de atendimento e de qualidade dos serviços prestados. Tomás havia aderido à Pratice Ltda. e, nas férias, viajou com sua família para uma pousada da rede conveniada. Ao chegar ao local, ele verificou que as acomodações cheiravam a mofo e a limpeza era precária. Sem poder sair do local em razão do horário avançado, viu-se obrigado a pernoitar naquele ambiente insalubre e sair somente no dia seguinte. Aborrecido com a desagradável situação vivenciada e com o prejuízo financeiro por ter que arcar com outro serviço de hotelaria na cidade, Tomás procurou você, como advogado(a), para ingressar com a medida judicial cabível. Diante disso, assinale a única opção correta.",
      "alts": [
        "Pratice Ltda. funciona como mera intermediadora entre os hotéis e os adquirentes do título do clube de pontos, não respondendo pelo evento danoso.",
        "Há legitimidade passiva da Pratice Ltda. para responder pela inadequada prestação de serviço do hotel conveniado que gerou dano ao consumidor, por integrar a cadeia de consumo referente ao serviço que introduziu no mercado.",
        "Trata-se de culpa exclusiva de terceiro, não podendo a intermediária Pratice Ltda. responder pelos danos suportados pelo portador título do clube de pontos.",
        "Cuida-se de hipótese de responsabilidade subjetiva e subsidiária da Pratice Ltda. em relação ao hotel conveniado."
      ],
      "certa": 1,
      "porque": "Quem integra a cadeia de fornecimento do serviço responde solidariamente pelos danos ao consumidor; o clube de pontos que introduziu o hotel conveniado no mercado tem legitimidade passiva (CDC · Art. 7º).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 45"
    },
    {
      "id": "real-fgv-oab35-q46",
      "leiId": "falencias",
      "numero": "56",
      "ref": "Lei 11.101/2005 · Art. 56",
      "area": "Empresarial",
      "q": "Júlio de Castilhos, credor com garantia real da Companhia Cruz Alta, em recuperação judicial, após instalada a assembleia de credores em segunda convocação, propôs a suspensão da deliberação sobre a votação do plano para que três cláusulas do documento fossem ajustadas. A proposta obteve aceitação dos credores presentes e o apoio da recuperanda. Considerando os fatos narrados, deve-se considerar a deliberação sobre a suspensão da assembleia",
      "alts": [
        "válida, eis que é permitido aos credores decidir pela suspensão da assembleia-geral, que deverá ser encerrada no prazo de até 15 (quinze) dias, contados da data da deliberação.",
        "inválida, eis que a assembleia não pode ser suspensa diante de ter sido instalada em segunda convocação e deverá o juiz convocar nova assembleia no prazo de até 5 (cinco) dias.",
        "válida, eis que é permitido aos credores decidir pela suspensão da assembleia-geral, que deverá ser encerrada no prazo de até 90 (noventa) dias, contados da data de sua instalação.",
        "inválida, eis que a suspensão de assembleia é uma característica do procedimento de aprovação do plano especial para micro e pequenas empresas, e a recuperanda não pode utilizá-lo por ser companhia."
      ],
      "certa": 2,
      "porque": "Suspensa a assembleia-geral de credores convocada para votar o plano de recuperação judicial, ela deve ser encerrada no prazo de até 90 dias contado da data de sua instalação (Lei 11.101/2005 · Art. 56).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 46"
    },
    {
      "id": "real-fgv-oab35-q48",
      "leiId": "falencias",
      "numero": "49",
      "ref": "Lei 11.101/2005 · Art. 49",
      "area": "Empresarial",
      "q": "A empresa de viagens Balneário Gaivota Ltda. teve sua falência decretada com fundamento na impontualidade no pagamento de crédito no valor de R$ 610.000,00 (seiscentos e dez mil reais). Na relação de credores apresentada pela falida para efeito de publicação consta o crédito em favor do Banco Princesa S/A. no valor, atualizado até a data da falência, de R$ 90.002,50 (noventa mil e dois reais e cinquenta centavos), garantido por constituição de propriedade fiduciária. Ao ler a relação de credores e constatar tal crédito, é correto afirmar que",
      "alts": [
        "o crédito do Banco Princesa S/A. não se submeterá aos efeitos da falência, e prevalecerão as condições contratuais originais assumidas pela devedora antes da falência perante o fiduciário.",
        "o crédito do Banco Princesa S/A. submeter-se-á aos efeitos da falência, porém o bem garantido pela propriedade fiduciária será alienado de imediato para pagamento aos credores extraconcursais.",
        "o crédito do Banco Princesa S/A. não se submeterá aos efeitos da falência, permitindo ao falido permanecer na posse do imóvel até o encerramento da falência.",
        "o crédito do Banco Princesa S/A. submeter-se-á aos efeitos da falência e será pago na ordem dos créditos concursais, ressalvado o direito de o credor pleitear a restituição do bem."
      ],
      "certa": 3,
      "porque": "O credor titular da posição de proprietário fiduciário não se submete aos efeitos do processo de insolvência, prevalecendo as condições contratuais originais assumidas pela devedora (Lei 11.101/2005 · Art. 49).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 48"
    },
    {
      "id": "real-fgv-oab35-q49",
      "leiId": "codigo-civil",
      "numero": "966",
      "ref": "CC · Art. 966",
      "area": "Empresarial",
      "q": "A fisioterapeuta Alhandra Mogeiro tem um consultório em que realiza seus atendimentos mas atende, também, em domicílio. Doutora Alhandra não conta com auxiliares ou colaboradores, mas tem uma página na Internet exclusivamente para marcação de consultas e comunicação com seus clientes. Com base nessas informações, assinale a afirmativa correta.",
      "alts": [
        "Não se trata de empresária individual em razão do exercício de profissão intelectual de natureza científica, haja ou não a atuação de colaboradores.",
        "Trata-se de empresária individual em razão do exercício de profissão liberal e prestação de serviços com finalidade lucrativa.",
        "Não se trata de empresária individual em razão de o exercício de profissão intelectual só configurar empresa com o concurso de colaboradores.",
        "Trata-se de empresária individual em razão do exercício de profissão intelectual com emprego de elemento de empresa pela manutenção da página na Internet."
      ],
      "certa": 0,
      "porque": "Não se considera empresário quem exerce profissão intelectual de natureza científica, ainda com o concurso de auxiliares ou colaboradores, salvo se o exercício constituir elemento de empresa (CC · Art. 966).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 49"
    },
    {
      "id": "real-fgv-oab35-q51",
      "leiId": "cpc",
      "numero": "302",
      "ref": "CPC · Art. 302",
      "area": "Processo",
      "q": "Com o objetivo de obter tratamento médico adequado e internação em hospital particular, Pedro propõe uma demanda judicial em face do Plano de Saúde X, com pedido de tutela provisória de urgência incidental. Concedida a tutela provisória, devidamente cumprida pelo réu, é proferida sentença pela improcedência do pedido apresentado por Pedro, a qual transita em julgado diante da ausência de interposição de qualquer recurso. O réu, então, apresenta, em juízo, requerimento para que Pedro repare os prejuízos decorrentes da efetivação da tutela provisória anteriormente deferida, com o pagamento de indenização referente a todo o tratamento médico dispensado. Diante de tal situação, é correto afirmar que, de acordo com o Código de Processo Civil,",
      "alts": [
        "o autor responde pelo prejuízo que a efetivação da tutela provisória de urgência causar ao réu, dentre outras hipóteses, se a sentença lhe for desfavorável.",
        "por se contrapor aos princípios do acesso à justiça e da inafastabilidade do controle jurisdicional, não há previsão legal de indenização pelos prejuízos eventualmente causados pelo autor com a efetivação da tutela provisória.",
        "a liquidação e a cobrança da indenização referentes ao prejuízo sofrido pelo réu pela efetivação da tutela de urgência, seguindo a regra geral, devem ser objeto de ação própria, descabendo a apresentação do requerimento nos próprios autos em que a medida foi concedida.",
        "a indenização pretendida pelo réu afasta a possibilidade de reparação por eventual dano processual, sendo inacumuláveis os potenciais prejuízos alegados pelas partes."
      ],
      "certa": 0,
      "porque": "O autor responde pelo prejuízo que a efetivação da tutela provisória de urgência causar ao réu se a sentença lhe for desfavorável, com liquidação nos próprios autos sempre que possível (CPC · Art. 302).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 51"
    },
    {
      "id": "real-fgv-oab35-q52",
      "leiId": "cpc",
      "numero": "113",
      "ref": "CPC · Art. 113",
      "area": "Processo",
      "q": "Proposta uma demanda judicial com a presença de 150 autores no polo ativo, a parte ré, regularmente citada, peticiona nos autos apenas e exclusivamente no sentido de que seja limitado o número de litigantes, informando, ainda, que sua contestação será apresentada no momento oportuno. A parte autora, então, se antecipando à conclusão dos autos ao magistrado competente, requer que o réu seja considerado revel, por não ter apresentado sua contestação no momento oportuno. Com base no Código de Processo Civil, é correto afirmar que",
      "alts": [
        "o juiz pode limitar o litisconsórcio facultativo quanto ao número de litigantes nas fases de conhecimento ou de liquidação de sentença, sendo vedada tal limitação na execução, por esta pressupor a formação de litisconsórcio necessário.",
        "o requerimento de limitação do litisconsórcio facultativo quanto ao número de litigantes interrompe o prazo para manifestação ou resposta, que recomeçará da intimação da decisão que solucionar a questão.",
        "o fato de o réu não ter apresentado sua contestação no prazo regular tem como consequência a incidência de pleno direito da revelia material, que pode ser revertida caso acolhido o requerimento de limitação do litisconsórcio.",
        "apresentado requerimento de limitação do número de litigantes com base apenas no potencial prejuízo ao direito de defesa do réu, deve o magistrado limitar sua análise a tal argumento, sendo vedado decidir com base em fundamento diverso, ainda que oportunizada a manifestação prévia das partes."
      ],
      "certa": 1,
      "porque": "O requerimento de limitação do litisconsórcio facultativo quanto ao número de litigantes interrompe o prazo para manifestação ou resposta, que recomeça da intimação da decisão que o solucionar (CPC · Art. 113).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 52"
    },
    {
      "id": "real-fgv-oab35-q53",
      "leiId": "cpc",
      "numero": "332",
      "ref": "CPC · Art. 332",
      "area": "Processo",
      "q": "João ajuizou ação de indenização por danos materiais e morais contra Carla. Ao examinar a petição inicial, o juiz competente entendeu que a causa dispensava fase instrutória e, independentemente da citação de Carla, julgou liminarmente improcedente o pedido de João, visto que contrário a enunciado de súmula do Superior Tribunal de Justiça. Nessa situação hipotética, assinale a opção que indica o recurso que João deverá interpor.",
      "alts": [
        "Agravo de instrumento, uma vez que o julgamento de improcedência liminar do pedido ocorre por meio da prolação de decisão interlocutória agravável.",
        "Agravo de instrumento, tendo em vista há urgência decorrente da inutilidade do julgamento da questão em recurso de apelação.",
        "Apelação, sendo facultado ao juiz retratar-se, no prazo de cinco dias, do julgamento liminar de improcedente do pedido.",
        "Apelação, sendo o recurso distribuído diretamente a um relator do tribunal, que será responsável por intimar a parte contrária a apresentar resposta à apelação em quinze dias."
      ],
      "certa": 2,
      "porque": "Da improcedência liminar do pedido cabe apelação, podendo o juiz retratar-se em 5 dias; sem retratação, cita-se o réu para contrarrazões (CPC · Art. 332).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 53"
    },
    {
      "id": "real-fgv-oab35-q55",
      "leiId": "cpc",
      "numero": "73",
      "ref": "CPC · Art. 73",
      "area": "Processo",
      "q": "Paolo e Ana Sávia, casados há mais de 10 anos, sob o regime de comunhão parcial de bens, constituíram, ao longo do casamento, um enorme patrimônio que contava com carros de luxo, mansões, fazendas, dentre outros bens. Certo dia, por conta de uma compra e venda realizada 5 anos após o casamento, Paolo é citado em uma ação que versa sobre direito real imobiliário. Ana Sávia, ao saber do fato, vai até seu advogado e questiona se ela deveria ser citada, pois envolve patrimônio familiar. Sobre o assunto, o advogado responde corretamente que, no caso em apreço,",
      "alts": [
        "Ana Sávia deve ser citada, pois existe litisconsórcio passivo necessário entre os cônjuges em ação que verse sobre direito real imobiliário, mesmo que casados sob o regime de separação absoluta de bens.",
        "Ana Sávia não deve ser citada, pois existe litisconsórcio passivo facultativo entre os cônjuges em ação que verse sobre direito real imobiliário, salvo quando casados sob o regime de separação absoluta de bens.",
        "Ana Sávia não deve ser citada, pois não existe litisconsórcio passivo necessário entre os cônjuges em ação que verse sobre direito real imobiliário.",
        "Ana Sávia deve ser citada, pois existe litisconsórcio passivo necessário entre os cônjuges em ação que verse sobre direito real imobiliário, salvo quando casados sob o regime de separação absoluta de bens."
      ],
      "certa": 3,
      "porque": "Ambos os cônjuges serão necessariamente citados para a ação que verse sobre direito real imobiliário, salvo quando casados sob o regime de separação absoluta de bens (CPC · Art. 73).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 55"
    },
    {
      "id": "real-fgv-oab35-q56",
      "leiId": "cpc",
      "numero": "516",
      "ref": "CPC · Art. 516",
      "area": "Processo",
      "q": "Pedro, representado por sua genitora, propõe ação de alimentos em face de João, seu genitor, que residia em Recife. Após desconstituir o advogado que atuou na fase de conhecimento, em Belo Horizonte, onde o autor morava quando do início da demanda, a genitora de Pedro procura você, na qualidade de advogado(a), indagando sobre a possibilidade de que o cumprimento de sentença tramite no município de São Paulo, onde, atualmente, ela e o filho residem, ressalvado que o genitor não mudou de endereço. Diante de tal quadro, é correto afirmar que",
      "alts": [
        "o cumprimento de sentença pode ser realizado em São Paulo, embora também pudesse ocorrer em Belo Horizonte, perante o juízo que decidiu a causa no primeiro grau de jurisdição.",
        "o cumprimento não pode ser realizado em São Paulo, tendo em vista que a competência é determinada no momento do registro ou da distribuição da petição inicial, razão pela qual são irrelevantes as modificações do estado de fato ou de direito ocorridas posteriormente.",
        "o cumprimento de sentença somente pode ser realizado São Paulo, uma vez que a mudança de endereço altera critério de natureza absoluta, de forma que não há opção.",
        "o cumprimento de sentença somente pode ocorrer em Recife, onde o genitor reside."
      ],
      "certa": 0,
      "porque": "O cumprimento de sentença pode tramitar no juízo do atual domicílio do exequente, além do juízo que decidiu a causa no primeiro grau, por opção do credor (CPC · Art. 516).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 56"
    },
    {
      "id": "real-fgv-oab35-q57",
      "leiId": "cpc",
      "numero": "311",
      "ref": "CPC · Art. 311",
      "area": "Processo",
      "q": "Paulo Filho pretende ajuizar uma ação de cobrança em face de Arnaldo José, tendo em vista um contrato de compra e venda firmado entre ambos. As alegações de fato propostas por Paulo podem ser comprovadas apenas documentalmente, e existe uma tese firmada em julgamento de casos repetitivos. Ao questionar seu advogado sobre sua pretensão, Paulo Filho buscou saber se existia a possibilidade de que lhe fosse concedida uma tutela de evidência, com o intuito de sanar o problema da forma mais célere. Como advogado(a) de Paulo, assinale a afirmativa correta.",
      "alts": [
        "A tutela da evidência será concedida, caso seja demonstrado o perigo de dano ou o risco ao resultado útil do processo, quando as alegações de fato puderem ser comprovadas apenas documentalmente e houver tese firmada em julgamento de casos repetitivos ou em súmula vinculante.",
        "A tutela da evidência será concedida, independentemente da demonstração de perigo de dano ou de risco ao resultado útil do processo, somente quando ficar caracterizado o abuso do direito de defesa ou o manifesto propósito protelatório da parte.",
        "A tutela da evidência será concedida, independentemente da demonstração de perigo de dano ou de risco ao resultado útil do processo, quando as alegações de fato puderem ser comprovadas apenas documentalmente e houver tese firmada em julgamento de casos repetitivos ou em súmula vinculante.",
        "A tutela da evidência será concedida, independentemente da demonstração de perigo de dano ou de risco ao resultado útil do processo, somente quando a petição inicial for instruída com prova documental suficiente dos fatos constitutivos do direito do autor, a que o réu não oponha prova capaz de gerar dúvida razoável."
      ],
      "certa": 2,
      "porque": "A tutela da evidência é concedida independentemente de perigo de dano quando as alegações de fato puderem ser comprovadas apenas documentalmente e houver tese firmada em julgamento de casos repetitivos ou em súmula vinculante (CPC · Art. 311).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 57"
    },
    {
      "id": "real-fgv-oab35-q58",
      "leiId": "codigo-penal",
      "numero": "319",
      "ref": "CP · Art. 319",
      "area": "Penal",
      "q": "Para satisfazer sentimento pessoal, já que tinha grande relação de amizade com Joana, Alan, na condição de funcionário público, deixou de praticar ato de ofício em benefício da amiga. O supervisor de Alan, todavia, identificou o ocorrido e praticou o ato que Alan havia omitido, informando os fatos em procedimento administrativo próprio. Após a conclusão do procedimento administrativo, o Ministério Público denunciou Alan pelo crime de corrupção passiva consumado, destacando que a vantagem obtida poderia ser de qualquer natureza para tipificação do delito. Confirmados os fatos durante a instrução, caberá à defesa técnica de Alan pleitear sob o ponto de vista técnico, no momento das alegações finais,",
      "alts": [
        "o reconhecimento da tentativa em relação ao crime de corrupção passiva.",
        "a desclassificação para o crime de prevaricação, na forma tentada.",
        "a desclassificação para o crime de prevaricação, na forma consumada.",
        "o reconhecimento da prática do crime de condescendência criminosa, na forma consumada."
      ],
      "certa": 2,
      "porque": "Deixar de praticar ato de ofício para satisfazer sentimento pessoal, como a amizade, é prevaricação consumada, e não corrupção passiva, que exige vantagem indevida (CP · Art. 319).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 58"
    },
    {
      "id": "real-fgv-oab35-q61",
      "leiId": "codigo-penal",
      "numero": "116",
      "ref": "CP · Art. 116",
      "area": "Penal",
      "q": "Natan, com 21 anos de idade, praticou, no dia 03 de fevereiro de 2020, crime de apropriação indébita simples. Considerando a pena do delito e a primariedade técnica, já que apenas respondia outra ação penal pela suposta prática de injúria racial, foi oferecida pelo Ministério Público proposta de acordo de não persecução penal, que foi aceita pelo agente e por sua defesa técnica. Natan, 15 dias após o acordo, procura seu(sua) advogado(a) e demonstra intenção de não cumprir as condições acordadas, indagando sobre aspectos relacionadas ao prazo prescricional aplicável ao Ministério Público para oferecimento da denúncia. O(A) advogado(a) de Natan deverá esclarecer, sobre o tema, que",
      "alts": [
        "enquanto não cumprido o acordo de não persecução penal, não correrá o prazo da prescrição da pretensão punitiva.",
        "será o prazo prescricional da pretensão punitiva pela pena em abstrato reduzido pela metade, em razão da idade de Natan.",
        "poderá, ultrapassado o prazo de 03 anos, haver reconhecimento da prescrição da pretensão punitiva com base na pena ideal ou hipotética.",
        "poderá, ultrapassado o prazo legal, haver reconhecimento da prescrição da pretensão punitiva entre a data dos fatos e do recebimento da denúncia, considerando pena em concreto aplicada em eventual sentença."
      ],
      "certa": 0,
      "porque": "Enquanto não cumprido ou não rescindido o acordo de não persecução penal, não corre o prazo da prescrição da pretensão punitiva (CP · Art. 116).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 61"
    },
    {
      "id": "real-fgv-oab35-q62",
      "leiId": "codigo-penal",
      "numero": "217-A",
      "ref": "CP · Art. 217-A",
      "area": "Penal",
      "q": "No dia 31/12/2020, na casa da genitora da vítima, Fausto, com 39 anos, enquanto conversava com Ana Vitória, de 12 anos de idade, sem violência ou grave ameaça à pessoa, passava as mãos nos seios e nádegas da adolescente, conduta flagrada pela mãe da menor, que imediatamente acionou a polícia, sendo Fausto preso em flagrante. Preocupada com eventual represália e tendo interesse em ver o autor do fato punido, em especial porque sabe que Fausto cumpre pena em livramento condicional por condenação com trânsito em julgado pelo crime de latrocínio, a família de Ana Vitória procura você, na condição de advogado(a), para esclarecimento sobre a conduta praticada. Por ocasião da consulta jurídica, deverá ser esclarecido que o crime em tese praticado por Fausto é o de",
      "alts": [
        "estupro de vulnerável (Art. 217-A do CP), não fazendo jus Fausto, em caso de eventual condenação, a novo livramento condicional.",
        "importunação sexual (Art. 215-A do CP), não fazendo jus Fausto, em caso de eventual condenação, a novo livramento condicional.",
        "estupro de vulnerável (Art. 217-A do CP), podendo Fausto, em caso de condenação, após cumprimento de determinado tempo de pena e observados os requisitos subjetivos, obter novo livramento condicional.",
        "importunação sexual (Art. 215-A do CP), podendo Fausto, em caso de condenação, após cumprimento de determinado tempo de pena e observados os requisitos subjetivos, obter novo livramento condicional."
      ],
      "certa": 0,
      "porque": "Praticar ato libidinoso com menor de 14 anos é estupro de vulnerável, mesmo sem violência ou grave ameaça; em nova condenação, o livramento condicional pode ser obtido cumpridos os requisitos legais (CP · Art. 217-A).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 62"
    },
    {
      "id": "real-fgv-oab35-q63",
      "leiId": "codigo-penal",
      "numero": "64",
      "ref": "CP · Art. 64",
      "area": "Penal",
      "q": "Paulo foi condenado, com trânsito em julgado pela prática do crime de lesão corporal grave, à pena de 1 ano e oito meses de reclusão, tendo o trânsito ocorrido em 14 de abril de 2016. Uma vez que preenchia os requisitos legais, o magistrado houve, por bem, conceder a ele o benefício da suspensão condicional da pena pelo período de 2 anos. Por ter cumprido todas as condições impostas, teve sua pena extinta em 18 de abril de 2018. No dia 15 de maio de 2021, Paulo foi preso pela prática do crime de roubo. Diante do caso narrado, caso Paulo venha a ser condenado pela prática do crime de roubo, deverá ser considerado",
      "alts": [
        "reincidente, na medida em que, uma vez condenado com trânsito em julgado, o agente não recupera a primariedade.",
        "reincidente, em razão de não ter passado o prazo desde a extinção da pena pelo crime anterior.",
        "primário, em razão de ter cumprido o prazo para a recuperação de primariedade.",
        "primário, em razão de a reincidência exigir a prática do mesmo tipo penal, o que não ocorreu no caso de Paulo."
      ],
      "certa": 2,
      "porque": "Não decorridos mais de 5 anos entre a extinção da pena anterior e a nova infração, computado o período de prova da suspensão condicional, o agente é reincidente (CP · Art. 64).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 63"
    },
    {
      "id": "real-fgv-oab35-q64",
      "leiId": "drogas",
      "numero": "28",
      "ref": "Lei 11.343/2006 · Art. 28",
      "area": "Penal",
      "q": "Caio, primário e de bons antecedentes, sem envolvimento pretérito com o aparato policial ou judicial, foi denunciado pela suposta prática do crime de tráfico de drogas. Em sua entrevista particular com seu advogado, esclareceu que, de fato, estaria com as drogas, mas que as mesmas seriam destinadas ao seu próprio uso. Indagou, então, à sua defesa técnica sobre as consequências que poderiam advir do acolhimento pelo magistrado de sua versão a ser apresentada em interrogatório. Considerando apenas as informações expostas, o(a) advogado(a) deverá esclarecer ao seu cliente que, caso o magistrado entenda que as drogas seriam destinadas apenas ao uso de Caio, deverá o julgador",
      "alts": [
        "condenar o réu, de imediato, pelo crime de porte de drogas para consumo próprio, aplicando o instituto da mutatio libelli.",
        "condenar o réu, de imediato, pelo crime de porte de drogas para consumo próprio, aplicando o instituto da emendatio libelli.",
        "reconhecer que não foi praticado o crime de tráfico de drogas e encaminhar os autos ao Ministério Público para analisar eventual proposta de transação penal.",
        "reconhecer que não foi praticado o crime de tráfico de drogas e encaminhar os autos ao Ministério Público para analisar proposta de suspensão condicional do processo, mas não transação penal, diante do procedimento especial previsto na Lei de Drogas."
      ],
      "certa": 2,
      "porque": "Reconhecido que a droga era para consumo próprio, não há tráfico: os autos vão ao Ministério Público para analisar proposta de transação penal quanto às medidas do porte para uso (Lei 11.343/2006 · Art. 28).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 64"
    },
    {
      "id": "real-fgv-oab35-q65",
      "leiId": "cpp",
      "numero": "318",
      "ref": "CPP · Art. 318",
      "area": "Processo",
      "q": "Rodrigo responde ação penal pela suposta prática do crime de venda irregular de arma de fogo de uso restrito, na condição de preso. O magistrado veio a tomar conhecimento de que Rodrigo seria pai de uma criança de 11 anos de idade e que seria o único responsável pelo menor, que, inclusive, foi encaminhado ao abrigo por não ter outros familiares ou pessoas amigas capazes de garantir seus cuidados. Com esse fundamento, substituiu, de ofício, a prisão preventiva por prisão domiciliar. Rodrigo, intimado da decisão, entrou em contato com seu(sua) advogado(a) em busca de esclarecimentos sobre o cabimento da medida e suas consequências. A defesa técnica de Rodrigo deverá esclarecer que a concessão da prisão domiciliar foi",
      "alts": [
        "adequada, e o tempo recolhido em casa justifica o reconhecimento de detração do período de cumprimento, que deverá ser observado na execução da pena, mas não no momento da fixação do regime inicial do cumprimento de pena.",
        "adequada, e o tempo recolhido em casa justifica o reconhecimento de detração do período de cumprimento, que poderá ser observado no momento da fixação do regime inicial de cumprimento de pena.",
        "inadequada, pois somente admitida para as mulheres que sejam mães de crianças menores de 12 anos.",
        "adequada, mas não justifica o reconhecimento de detração."
      ],
      "certa": 1,
      "porque": "Cabe prisão domiciliar ao homem que é o único responsável pelos cuidados de filho de até 12 anos incompletos, e o tempo recolhido em casa conta para detração, inclusive na fixação do regime inicial (CPP · Art. 318).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 65"
    },
    {
      "id": "real-fgv-oab35-q66",
      "leiId": "cpp",
      "numero": "222",
      "ref": "CPP · Art. 222",
      "area": "Processo",
      "q": "Joel está sendo processado por crime de estelionato na Vara Criminal da Comarca de Estoril. Na peça de resposta à acusação, o Dr. Roberto, advogado de Joel, arrolou 03 (três) testemunhas. Dentre elas, estava Olinto Silva, residente na Comarca de Vieiras. O juízo da Vara Criminal da Comarca de Estoril determinou a expedição de carta precatória ao juízo da Vara Criminal da Comarca de Vieiras com a finalidade de ser ouvido Olinto Silva, notificando o Promotor de Justiça e o Defensor Público. Na Vara Criminal da Comarca de Vieiras, o juiz designou a audiência para oitiva de Olinto Silva, notificando somente o Ministério Público, não obstante haver Defensor Público na comarca. Realizada a oitiva de Olinto Silva, a deprecata foi devolvida ao Juízo da Vara Criminal da Comarca de Estoril. Recebida a carta precatória, o Dr. Roberto tomou ciência do seu cumprimento. Assinale a opção que apresenta a providência que o advogado de Joel deve tomar em sua defesa.",
      "alts": [
        "Requerer ao Juízo da Vara Criminal da Comarca de Estoril a declaração de nulidade da audiência de oitiva de Olinto Silva, que se deu na Vara Criminal da Comarca de Vieiras, por ter sido realizado aquele ato processual sem a intimação do Defensor Público.",
        "Requerer ao Juízo da Vara Criminal da Comarca de Vieiras a declaração de nulidade da audiência de oitiva de Olinto Silva, em razão de ter ocorrido aquele ato processual sem que tenha sido intimado como advogado de Joel.",
        "Requerer ao Juízo da Vara Criminal da Comarca de Vieiras a declaração de nulidade da audiência de oitiva de Olinto Silva, em razão de ter ocorrido aquele ato processual sem que tenha sido intimado o Defensor Público.",
        "Requerer ao Juízo da Vara Criminal da Comarca de Estoril a declaração de nulidade do processo a partir da expedição da carta precatória ao Juízo da Vara Criminal da Comarca de Vieiras, como também a dos atos que dela diretamente dependessem ou fossem consequência, haja vista que, como advogado de Joel, não foi intimado da remessa da referida carta ao juízo deprecado."
      ],
      "certa": 3,
      "porque": "Expedida carta precatória para ouvir testemunha, as partes devem ser intimadas da expedição; sem intimação do advogado, é nulo o processo a partir da expedição e os atos que dela dependam (CPP · Art. 222).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 66"
    },
    {
      "id": "real-fgv-oab35-q67",
      "leiId": "cpp",
      "numero": "108",
      "ref": "CPP · Art. 108",
      "area": "Processo",
      "q": "Tendo sido admitido a cursar uma universidade nos Estados Unidos da América (EUA), cuja apresentação deveria ocorrer em 05 (cinco) dias, Lucas verificou que o seu passaporte brasileiro estava vencido e entrou em contato com Bento, na cidade de Algarve, no Estado do Paraná, o qual lhe entregaria um passaporte feito pelo mesmo, idêntico ao expedido pelas autoridades brasileiras. Lucas fez a transferência da quantia de R$ 5.000,00 (cinco mil reais) para a conta corrente de Bento numa agência bancária situada na cidade de Vigo (PR). Confirmado o depósito, Lucas se encontrou com Bento no interior de um hospital federal, onde o primeiro aguardava uma consulta, na cidade de Antonésia (PR). Já no aeroporto de São Paulo, Lucas apresentou às autoridades brasileiras o passaporte feito por Bento, oportunidade em que a polícia federal constatou que o mesmo era falso. Lucas foi preso em flagrante delito. O Ministério Público do Estado de São Paulo ofereceu denúncia contra Lucas pelo crime de uso de documento falso, a qual foi recebida pelo juízo da 48ª Vara Criminal da Comarca da Capital (SP), oportunidade em que foi posto em liberdade, sendo-lhe impostas duas medidas cautelares diversas da prisão. O advogado de Lucas foi intimado para apresentar resposta à acusação, oportunidade em que se insurgiu contra a incompetência absoluta do juízo da 48ª Vara Criminal da Comarca da Capital (SP). Assinale a opção que indica a peça processual em que o advogado de Lucas deverá arguir a relatada incompetência.",
      "alts": [
        "Exceção de incompetência, por entender que o juízo natural seria uma das Varas Criminais da Comarca de Vigo (PR), onde se consumou o crime imputado, haja vista que a compra do passaporte se aperfeiçoou na cidade em que Bento possuía conta bancária e recebeu a quantia de R$ 5.000,00 (cinco mil reais).",
        "Na própria resposta à acusação, sustentando que o juízo natural seria uma das Varas Criminais da Comarca de Algarve (PR), onde o passaporte falso foi confeccionado.",
        "Na própria resposta à acusação, por entender que o juízo natural seria uma das Varas Criminais Federais da Seção Judiciária do Estado do Paraná, em razão de Bento ter entregue o passaporte falsificado no interior de um hospital federal na cidade de Antonésia (PR), onde Lucas aguardava uma consulta.",
        "Exceção de incompetência, por entender que o juízo natural seria uma das Varas Criminais Federais da Seção Judiciária do Estado de São Paulo, em razão de Lucas ter tentado embarcar para os EUA manuseando o passaporte falso confeccionado por Bento."
      ],
      "certa": 3,
      "porque": "A incompetência do juízo é arguida por exceção de incompetência, no prazo de defesa; o uso de passaporte falso perante a Polícia Federal no aeroporto atrai a competência da Justiça Federal de São Paulo (CPP · Art. 108).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 67"
    },
    {
      "id": "real-fgv-oab35-q68",
      "leiId": "cpp",
      "numero": "302",
      "ref": "CPP · Art. 302",
      "area": "Processo",
      "q": "Policiais militares, ao avistarem Jairo roubar um carro no município de Toledo (PB), passaram a persegui-lo logo após a subtração, o que se deu ininterruptamente durante 28 (vinte e oito) horas. Por terem perdido de vista Jairo quando estavam prestes a ingressar no município de Córdoba (PB), os policiais militares se dirigiram à Delegacia de Polícia de Toledo para confecção do Boletim de Ocorrência. Antes que fosse finalizado o Boletim de Ocorrência, a Delegacia Policial de Toledo recebeu uma ligação telefônica do lesado (Luiz), informando que Jairo, na posse do seu carro (roubado), estava sentado numa mesa de bar naquele município tomando cerveja. Os policiais militares e os policiais da Distrital se deslocaram até o referido bar, encontrando Jairo como descrito no telefonema do lesado, apenas de chinelo e bermuda, portando uma carteira de identidade e a quantia de R$ 50,00 (cinquenta) reais. Nada mais foi encontrado com Jairo, que negou a autoria do crime. Jairo foi preso em flagrante delito e lavrado o respectivo auto pelo Delegado de Polícia, cujo despacho que determinou o recolhimento à prisão do indiciado teve como fundamento a situação de quase-flagrante, já que a diligência não havia sido encerrada e nem encerrado o Boletim de Ocorrência. Os policiais militares que efetuaram a perseguição reconheceram Jairo como o motorista que dirigia o carro roubado. O lesado (Luiz) também foi ouvido e reconheceu Jairo pessoalmente. A família de Jairo contratou você, como advogado(a), para participar da audiência de custódia na Comarca de Toledo e requerer a sua liberdade. Assinale a opção que indica o fundamento da sua manifestação nessa audiência para colocar Jairo em liberdade.",
      "alts": [
        "A prisão de Jairo era ilegal, pois a perseguição, ainda que não cessada como constou do despacho da autoridade policial, exigia que o carro fosse apreendido para comprovar a materialidade do crime.",
        "A prisão de Jairo era ilegal, pois, ainda que fosse, inicialmente, uma situação de quase-flagrante (ou flagrante imprópio), a perseguição foi encerrada em Toledo, tanto que os policiais militares se dirigiram à Delegacia de Polícia do município para confecção do Boletim de Ocorrência. Restava cessada a situação a caracterizar um flagrante delito. Posterior prisão cautelar somente caberia por ordem judicial.",
        "A prisão de Jairo era ilegal, pois o Código de Processo Penal somente autoriza a prisão em flagrante delito quando o agente está cometendo o crime, acaba de cometê-lo (flagrante real) ou é encontrado, logo depois, com instrumentos, armas, objetos ou papéis que façam presumir ser ele o autor da infração penal (flagrante presumido).",
        "A prisão de Jairo era ilegal, pois o Código de Processo Penal autoriza a prisão em flagrante delito quando o agente é perseguido, logo após, pela autoridade em situação que faça presumir ser autor da infração (quase-flagrante), não podendo passar a perseguição de 24 (vinte e quatro) horas."
      ],
      "certa": 1,
      "porque": "O quase-flagrante exige perseguição logo após o crime, sem interrupção; encerrada a perseguição e lavrado o boletim de ocorrência, cessa o flagrante e nova prisão só cabe por ordem judicial (CPP · Art. 302).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 68"
    },
    {
      "id": "real-fgv-oab35-q69",
      "leiId": "codigo-penal",
      "numero": "145",
      "ref": "CP · Art. 145",
      "area": "Penal",
      "q": "Magda é servidora pública federal, trabalhando como professora em instituição de Ensino Superior mantida pela União no Estado do Rio de Janeiro. Magda vem a ser vítima de ofensa à sua honra subjetiva em sala de aula, sendo chamada de “piranha” e “vagabunda” por Márcio, aluno que ficara revoltado com sua reprovação em disciplina ministrada por Magda. Nessa situação, assinale a afirmativa correta.",
      "alts": [
        "Magda só pode ajuizar queixa-crime contra Márcio, imputando-lhe crime de injúria.",
        "Magda só pode oferecer representação contra Márcio, imputando-lhe crime de injúria.",
        "Magda não pode ajuizar queixa-crime nem oferecer representação contra Márcio, imputando-lhe crime de injúria.",
        "Magda pode optar entre ajuizar queixa-crime ou oferecer representação contra Márcio, imputando-lhe crime de injúria."
      ],
      "certa": 3,
      "porque": "Na injúria contra funcionário público em razão de suas funções, o ofendido pode optar entre ajuizar queixa-crime ou oferecer representação (CP · Art. 145).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 69"
    },
    {
      "id": "real-fgv-oab35-q70",
      "leiId": "clt",
      "numero": "391-A",
      "ref": "CLT · Art. 391-A",
      "area": "Trabalho",
      "q": "Sheila e Irene foram admitidas em uma empresa de material de construção, sendo Sheila mediante contrato de experiência por 90 dias e Irene, contratada por prazo indeterminado. Ocorre que, 60 dias após o início do trabalho, o empregador resolveu dispensar ambas as empregadas porque elas não mostraram o perfil esperado, dispondo-se a pagar todas as indenizações e multas previstas em Lei para extinguir os contratos. No momento da comunicação do desligamento, ambas as empregadas informaram que estavam grávidas com 1 mês de gestação, mostrando os respectivos laudos de ultrassonografia. Considerando a situação de fato, a previsão legal e o entendimento consolidado do TST, assinale a afirmativa correta.",
      "alts": [
        "As duas empregadas poderão ser dispensadas.",
        "Somente Sheila poderá ser desligada porque o seu contrato é a termo.",
        "Sheila e Irene não poderão ser desligadas em virtude da gravidez.",
        "Apenas Irene poderá ser desligada, desde que haja autorização judicial."
      ],
      "certa": 2,
      "porque": "A confirmação da gravidez no curso do contrato, inclusive no contrato de experiência, garante à empregada a estabilidade provisória da gestante, impedindo o desligamento (CLT · Art. 391-A).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 70"
    },
    {
      "id": "real-fgv-oab35-q71",
      "leiId": "clt",
      "numero": "168",
      "ref": "CLT · Art. 168",
      "area": "Trabalho",
      "q": "A sociedade empresária Transportes Canela Ltda., que realiza transporte rodoviário de passageiros, abriu processo seletivo para a contratação de motoristas profissionais e despachantes. Interessados nos cargos ofertados, Sérgio se apresentou como candidato ao cargo de motorista e Bárbara, ao cargo de despachante. A sociedade exigiu de ambos a realização de exame toxicológico para detecção de drogas ilícitas como condição para a admissão. Considerando a situação de fato e a previsão legal, assinale a afirmativa correta.",
      "alts": [
        "Em hipótese alguma, o exame poderia ser feito, uma vez que viola a intimidade dos trabalhadores.",
        "O exame pode ser feito em ambos os empregados, desde que haja prévia autorização judicial.",
        "O exame seria válido para Sérgio por expressa previsão legal, mas seria ilegal para Bárbara.",
        "É possível o exame em Bárbara se houver fundada desconfiança da empresa, mas, para Sérgio, não pode ser realizado."
      ],
      "certa": 2,
      "porque": "O exame toxicológico admissional é expressamente previsto para o motorista profissional, mas não há previsão legal que o autorize para o despachante (CLT · Art. 168).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 71"
    },
    {
      "id": "real-fgv-oab35-q72",
      "leiId": "clt",
      "numero": "244",
      "ref": "CLT · Art. 244",
      "area": "Trabalho",
      "q": "Rogéria trabalha como eletricista na companhia de energia elétrica da sua cidade, cumprindo jornada diária de 6 horas, de 2ª a 6ª feira, com intervalo de 1 hora para refeição. Em um sábado por mês, Rogéria precisa permanecer na sede da companhia por 12 horas para atender imediatamente a eventuais emergências (queda de energia, estouro de transformador ou outras urgências). Para isso, a empresa mantém um local reservado com cama, armário e espaço de lazer, até porque não se sabe se haverá, de fato, algum chamado. De acordo com a CLT, assinale a opção que indica a denominação desse período no qual Rogéria permanecerá na empresa aguardando eventual convocação para o trabalho e como esse tempo será remunerado.",
      "alts": [
        "Sobreaviso; será pago na razão de 1/3 do salário normal.",
        "Prontidão; será pago na razão de 2/3 do salário-hora normal.",
        "Hora extra; será pago com adicional de 50%.",
        "Etapa; será pago com adicional de 100%."
      ],
      "certa": 1,
      "porque": "O empregado que permanece na sede da empresa aguardando eventual chamado está de prontidão, remunerada à razão de 2/3 do salário-hora normal (CLT · Art. 244).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 72"
    },
    {
      "id": "real-fgv-oab35-q74",
      "leiId": "clt",
      "numero": "454",
      "ref": "CLT · Art. 454",
      "area": "Trabalho",
      "q": "Paulo Sampaio foi chamado para uma entrevista de emprego em uma empresa de tecnologia. Sabendo que, se contratado, desenvolverá projetos de aplicativos para smartphones, dentre outras invenções, resolveu consultar você, como advogado (a), para saber sobre a propriedade intelectual sobre tais invenções, sendo certo que não foi tratada nenhuma condição contratual até agora. Diante disso, de acordo com a redação da CLT em vigor, assinale a afirmativa correta.",
      "alts": [
        "Na qualidade de empregado, toda a propriedade sobre as invenções será do empregador.",
        "No curso do contrato de trabalho, as invenções realizadas pessoalmente pelo empregado, mas com utilização de equipamentos fornecidos pelo empregador, serão de propriedade comum, em partes iguais, salvo se o contrato de trabalho tiver por objeto pesquisa científica.",
        "O empregador poderá explorar a invenção a qualquer tempo sem limitação de prazo após a concessão da patente, uma vez que se trata de contrato de trabalho.",
        "A propriedade do invento deverá ser dividida proporcionalmente após a apuração da contribuição do empregado e o investimento em equipamentos feito pelo empregador."
      ],
      "certa": 1,
      "porque": "As invenções do empregado decorrentes de sua contribuição pessoal e de equipamentos fornecidos pelo empregador são de propriedade comum, em partes iguais, salvo contrato que tenha por objeto pesquisa científica (CLT · Art. 454).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 74"
    },
    {
      "id": "real-fgv-oab35-q75",
      "leiId": "clt",
      "numero": "452-A",
      "ref": "CLT · Art. 452-A",
      "area": "Trabalho",
      "q": "A churrascaria Boi Gordo tem movimento variado ao longo dos diversos meses do ano. A variação também ocorre em algumas semanas, razão pela qual decidiu contratar alguns empregados por meio do chamado contrato intermitente. Diante disso, esses pretensos empregados ficaram com dúvidas e consultaram você, como advogado(a), para esclarecer algumas questões. Assinale a opção que indica, corretamente, o esclarecimento prestado.",
      "alts": [
        "O tempo de resposta do empregado em relação à convocação para algum trabalho é de um dia útil para responder ao chamado, e o silêncio gera presunção de recusa.",
        "O empregador poderá convocar o empregado de um dia para o outro, sendo a antecedência de um dia útil, portanto.",
        "Para o empregado existe um limite de recusas por mês. Extrapolado o número de três recusas no mês, considerar-se-á rompido o contrato.",
        "O contrato intermitente pode ser tácito ou expresso, verbal ou escrito."
      ],
      "certa": 0,
      "porque": "No contrato intermitente, o empregado tem um dia útil para responder à convocação, e o silêncio faz presumir a recusa, que não descaracteriza a subordinação (CLT · Art. 452-A).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 75"
    },
    {
      "id": "real-fgv-oab35-q76",
      "leiId": "clt",
      "numero": "855-A",
      "ref": "CLT · Art. 855-A",
      "area": "Trabalho",
      "q": "Em determinada reclamação trabalhista, que se encontra na fase de execução, não foram localizados bens da sociedade empresária executada, motivando o credor a instaurar o incidente de desconsideração de personalidade jurídica (IDPJ), para direcionar a execução contra os sócios atuais da empresa. Os sócios foram, então, citados para manifestação. Diante da situação retratada e da previsão da CLT, assinale a afirmativa correta.",
      "alts": [
        "É desnecessária a garantia do juízo para que a manifestação do sócio seja apreciada.",
        "A CLT determina que haja a garantia do juízo, mas com fiança bancária ou seguro garantia judicial.",
        "A Lei determina que haja garantia do juízo em 50% para que a manifestação do sócio seja analisada.",
        "Será necessário garantir o juízo com bens ou dinheiro para o sócio ter a sua manifestação apreciada."
      ],
      "certa": 0,
      "porque": "No incidente de desconsideração da personalidade jurídica na Justiça do Trabalho, a manifestação do sócio citado não depende de garantia do juízo (CLT · Art. 855-A).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 76"
    },
    {
      "id": "real-fgv-oab35-q77",
      "leiId": "clt",
      "numero": "11",
      "ref": "CLT · Art. 11",
      "area": "Trabalho",
      "q": "Rosimeri trabalhou em uma sociedade empresária de produtos químicos de 1990 a 1992. Em 2022, ajuizou reclamação trabalhista contra o ex-empregador, requerendo a entrega do Perfil Profissiográfico Previdenciário (PPP) para que pudesse requerer aposentadoria especial junto ao INSS. Devidamente citada, sociedade empresária suscitou em defesa prescrição total (extintiva). Diante da situação retratada e da previsão da CLT, assinale a afirmativa correta.",
      "alts": [
        "Não há prescrição a declarar, porque a ação tem por objeto anotação para fins de prova junto à Previdência Social.",
        "Houve prescrição, porque o pedido foi formulado muito após o prazo de 2 anos contados do término do contrato.",
        "A prescrição para entrega do PPP é trintenária, tal qual a do FGTS, motivo pelo qual não há prescrição na hipótese.",
        "A CLT é omissa acerca da imprescritibilidade de ações, cabendo ao juiz, em cada caso, por equidade, aplicá-la ou não."
      ],
      "certa": 0,
      "porque": "Não há prescrição para a ação que tem por objeto anotação para fins de prova junto à Previdência Social, como a entrega do Perfil Profissiográfico Previdenciário (CLT · Art. 11).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 77"
    },
    {
      "id": "real-fgv-oab35-q78",
      "leiId": "clt",
      "numero": "884",
      "ref": "CLT · Art. 884",
      "area": "Trabalho",
      "q": "As entidades, mesmo as filantrópicas, podem ser empregadoras e, portanto, reclamadas na Justiça do Trabalho. A entidade filantrópica Beta foi condenada em uma reclamação trabalhista movida por uma ex-empregada e, após transitado em julgado e apurado o valor em liquidação, que seguiu todos os trâmites de regência, o juiz homologou o crédito da exequente no valor de R$ 25.000,00 (vinte e cinco mil reais). A ex-empregadora entende que o valor está em desacordo com a coisa julgada, pois, nas suas contas, o valor devido é bem menor, algo em torno de 50% do que foi homologado e cobrado. Sobre o caso, diante do que dispõe a CLT, assinale a afirmativa correta.",
      "alts": [
        "Para ajuizar embargos à execução, a entidade, por ser filantrópica, não precisará garantir o juízo.",
        "Por ser entidade filantrópica, a Lei expressamente proíbe o ajuizamento de embargos à execução.",
        "É possível o ajuizamento dos embargos, desde que a entidade filantrópica deposite nos autos os R$ 25.000,00 (vinte e cinco mil reais).",
        "Os embargos somente poderão ser apreciados se a entidade depositar o valor que reconhece ser devido."
      ],
      "certa": 0,
      "porque": "A exigência de garantia ou penhora para embargar a execução não se aplica às entidades filantrópicas, que podem opor embargos sem garantir o juízo (CLT · Art. 884).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 78"
    },
    {
      "id": "real-fgv-oab35-q79",
      "leiId": "constituicao-federal",
      "numero": "114",
      "ref": "CF/88 · Art. 114",
      "area": "Trabalho",
      "q": "Seu escritório atua exclusivamente na área trabalhista e participará de uma licitação a ser realizada por uma grande empresa pública para escolha de escritórios de advocacia das mais diversas áreas de atuação. Assim sendo, a fim de elaborar a proposta a ser enviada para licitação, você foi incumbido de indicar quais processos seriam da competência da Justiça do Trabalho. Diante disso, considerando o entendimento jurisprudencial consolidado do TST, bem como a Constituição da República Federativa do Brasil, são da competência da Justiça do Trabalho",
      "alts": [
        "as ações relativas às penalidades administrativas impostas aos empregadores pelos órgãos de fiscalização das relações de trabalho.",
        "as causas que envolvam servidores públicos estatutários e os entes de direito público interno.",
        "os conflitos de competência instaurados entre juízes do trabalho e juízes de direito da justiça comum estadual.",
        "as ações que visem a determinar o recolhimento de todas as contribuições previdenciárias oriundas da relação de emprego."
      ],
      "certa": 0,
      "porque": "Compete à Justiça do Trabalho processar e julgar as ações relativas às penalidades administrativas impostas aos empregadores pelos órgãos de fiscalização das relações de trabalho (CF/88 · Art. 114).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 79"
    },
    {
      "id": "real-fgv-oab35-q80",
      "leiId": "clt",
      "numero": "836",
      "ref": "CLT · Art. 836",
      "area": "Trabalho",
      "q": "Jeane era cuidadora de Dulce, uma senhora de idade que veio a falecer. A família de Dulce providenciou o pagamento das verbas devidas pelo extinção do contrato, mas, logo após, Jeane ajuizou ação contra o espólio, postulando o pagamento, em dobro, de 3 (três) períodos de férias alegadamente não quitadas. Designada audiência, a inventariante do espólio informou que não tinha qualquer documento de pagamento de Jeane, pois era a falecida quem guardava e organizava toda a documentação. Por não ter provas, a inventariante concordou em realizar um acordo no valor de R$ 6.000,00 (seis mil reais), pagos no ato, por transferência PIX, e homologado de imediato pelo juiz. Passados 7 (sete) dias da audiência, quando fazia a arrumação das coisas deixadas por Dulce para destinar à doação, a inventariante encontrou, no fundo de uma gaveta, os recibos de pagamento das 3 (três) férias que Jeane reclamava, devidamente assinadas pela então empregada. Diante da situação retratada, da previsão na CLT e do entendimento consolidado do TST, assinale a afirmativa correta.",
      "alts": [
        "Nada poderá ser feito pela inventariante, porque o acordo homologado faz coisa julgada material.",
        "A parte interessada poderá interpor recurso ordinário contra a decisão homologatória.",
        "A inventariante poderá ajuizar ação rescisória para desconstituir o acordo.",
        "Deverá ser ajuizada ação de cobrança contra Jeane para reaver o valor pago."
      ],
      "certa": 2,
      "porque": "O acordo homologado faz coisa julgada e não admite recurso ordinário, mas pode ser desconstituído por ação rescisória, admitida na Justiça do Trabalho nos casos previstos em lei (CLT · Art. 836).",
      "origem": "real",
      "fonte": "FGV · OAB 35º Exame · Questão 80"
    }
  ];
