// Questões REAIS de prova oficial pública — LOTE 4 (2027-01-02):
// FGV, Exame de Ordem Unificado OAB 37º (26/02/2023), 38º
// (09/07/2023) e 39º (19/11/2023), 1ª fase, Tipo 1 (Branca).
// Cadernos e gabaritos definitivos oficiais (s.oab.org.br):
// 37 caderno  https://s.oab.org.br/arquivos/2023/02/20ac00a0-9a53-482a-89d2-b1cee39f6a08.pdf
// 37 gabarito https://s.oab.org.br/arquivos/2023/03/31073a05-1e9f-4f56-8b1a-bf537f62f9a3.pdf
// 38 caderno  https://s.oab.org.br/arquivos/2023/07/1bf68b8c-a8da-4bbe-a1ec-2134353ad2e6.pdf
// 38 gabarito https://s.oab.org.br/arquivos/2023/07/899aa8b1-ad89-4f8a-8eae-6fa62154c0da.pdf
// 39 caderno  https://s.oab.org.br/arquivos/2023/11/8340b3e9-4337-4351-929c-3dcfd772e54a.pdf
// 39 gabarito https://s.oab.org.br/arquivos/2023/12/a664be30-2748-463b-b7a8-f4911a0ca0b8.pdf
// Hashes SHA-256 conferidos na coleta:
// 37 caderno  59f5d7f6f90c9efc1e1e9a33065b9fd0be06cb2d24cdb9a345c77aa729b279f8
// 37 gabarito 4d638d4a31cd5c3cd796e2668e5319508318f29e013903b8719a0256b34a1eca
// 38 caderno  f8dd9d365f057c1e8f75748ce80b555b93958fdf8f31a6222ef68ce30e9d333f
// 38 gabarito 0f523053c2d2b2878fb90da0f9e6d0924ce213f7b00e71f207751cc7ad311b77
// 39 caderno  15e84147f9a00e2a97eba7d72b252aeb0846190b2d6371658a2b013d920193e8
// 39 gabarito 6a730564fbad529eee715e87a5d6f310c5ac4d0df7a19200ec45cd80b1761b71
// Examinadas 240 (80/exame); entraram 192 ligadas a artigo
// existente do pacote (31 leis): 37º 63, 38º 62, 39º 67.
// Fora: 8 anuladas (37º questões 7 e 69; 38º questões 45, 60 e
// 62; 39º questões 18, 49 e 63), 6 de Filosofia (questões 9 e 10
// de cada exame) e 34 sem artigo claro no pacote (37º 13, 38º 13,
// 39º 8: só Código de Ética e Disciplina/Regulamento Geral sem
// âncora no EAOAB, tratados e convenções internacionais, Lei
// 9.504/1997, Lei 9.433/1997, Lei 9.605/1998, Lei 11.079/2004,
// Lei 12.846/2013, Lei 13.869/2019, Lei 6.830/1980, Lei
// 6.015/1973, Lei 8.036/1990, Lei 9.492/1997, Lei 9.613/1998,
// Lei 10.257/2001, Lei 12.305/2010, Lei 13.460/2017, Lei
// 9.307/1996, Lei 6.858/1980, Lei Uniforme de Genebra e congêneres
// fora do pacote).
// Licença/uso: questão de exame público com fonte citada, tese do
// ato oficial (Lei 9.610/1998, art. 8º, IV); nenhuma licença da
// FGV/OAB foi concedida nem é alegada — uso comercial em app pago
// pede confirmação de advogado (ver ATRIBUICOES.md). Enunciado e
// alternativas são os da prova; o "porque" é da Lexia, ligado ao
// artigo do pacote. Alternativas são embaralhadas na exibição.
// Integração em questoes.ts é do coordenador (este arquivo ainda
// não é importado).
import type { Questao } from "./questoes.ts";

export const QUESTOES_REAIS_LOTE4: Questao[] = [
  {
    "id": "real-fgv-oab37-q2",
    "leiId": "estatuto-advocacia",
    "numero": "5",
    "ref": "EAOAB · Art. 5º",
    "area": "Processo",
    "q": "Teresa, advogada contratada por Carina para representar seus interesses em ação judicial, decide renunciar ao mandato. Em 16/02/2023, Teresa redige notificação de renúncia e a envia por meio de correspondência com aviso de recebimento a Carina, que a recebe em 28/02/2023. No dia seguinte, Carina ajusta com a advogada Fernanda que ela passará a representar seus interesses na ação judicial a partir de então, mas ainda não assina nova procuração. Considerando esse cenário, sobre o cumprimento de prazo processual com vencimento no dia 02/03/2023, assinale a afirmativa correta.",
    "alts": [
      "Teresa deve cumprir o prazo porque continuará obrigada, durante os dez dias seguintes à notificação de renúncia, a representar Carina, mesmo que tenha sido substituída antes do término desse prazo.",
      "Teresa estará desobrigada do cumprimento do prazo, porque Carina foi notificada da renúncia ao mandato em data anterior ao seu vencimento.",
      "Fernanda não poderá cumprir o prazo, já que somente poderá postular em juízo fazendo prova do mandato.",
      "Fernanda poderá cumprir o prazo, já que, afirmando urgência, poderá atuar sem procuração, obrigando-se a apresentá-la no prazo de quinze dias, prorrogável por igual período."
    ],
    "certa": 3,
    "porque": "Afirmando urgência, o advogado pode atuar sem procuração e apresentá-la em 15 dias, prorrogáveis por igual período (EAOAB · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 2"
  },
  {
    "id": "real-fgv-oab37-q3",
    "leiId": "estatuto-advocacia",
    "numero": "36",
    "ref": "EAOAB · Art. 36",
    "area": "Processo",
    "q": "Laura, advogada inscrita na OAB, atua na defesa de Amanda em processo criminal. Pessoalmente convicta da inocência de Amanda, Laura elaborou recurso em que transcreveu seletivamente partes de julgados de tribunais superiores, deturpando o seu teor com o objetivo de iludir o juiz da causa. Verificada tal infração disciplinar, instaura-se o processo administrativo para apurá-la. Laura não é reincidente nem recebeu punição disciplinar anterior. Também não está presente qualquer circunstância agravante. Dadas essas circunstâncias, Laura estará sujeita",
    "alts": [
      "à interdição do exercício profissional, em todo o território nacional, pelo prazo de trinta dias a doze meses.",
      "à censura, que poderá ser convertida em advertência, em ofício reservado, sem registro em seus assentamentos.",
      "à multa, variável entre o mínimo correspondente ao valor de uma anuidade e o máximo de seu sêxtuplo.",
      "ao impedimento de exercer o mandato profissional."
    ],
    "certa": 1,
    "porque": "Deturpar o teor de julgados para iludir o juiz é infração punida com censura, conversível em advertência reservada sem registro (EAOAB · Art. 36).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 3"
  },
  {
    "id": "real-fgv-oab37-q5",
    "leiId": "estatuto-advocacia",
    "numero": "12",
    "ref": "EAOAB · Art. 12",
    "area": "Processo",
    "q": "Lucas e Leandro são os únicos sócios da sociedade de advogados Lucas & Leandro Advogados. Ocorre que Leandro, que já exerce mandato de vereador, passará a integrar a mesa diretora da Câmara Municipal no próximo biênio. Durante tal período, a sociedade de advogados",
    "alts": [
      "deverá transformar-se em sociedade unipessoal de advocacia, com a concentração em Lucas das cotas que pertencem a Leandro.",
      "deverá averbar, no registro da sociedade, o licenciamento de Leandro para exercer atividade incompatível com a advocacia em caráter temporário, não alterando sua constituição.",
      "não poderá funcionar, porque Leandro, um de seus integrantes, estará totalmente proibido de advogar.",
      "não poderá ter sede ou filial na mesma área territorial do Conselho Seccional em que Leandro exerce o mandato na mesa diretora da Câmara Municipal."
    ],
    "certa": 1,
    "porque": "Quem passa a exercer atividade incompatível em caráter temporário é licenciado, com averbação no registro da sociedade, sem alterar sua constituição (EAOAB · Art. 12).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 5"
  },
  {
    "id": "real-fgv-oab37-q6",
    "leiId": "estatuto-advocacia",
    "numero": "17-A",
    "ref": "EAOAB · Art. 17-A",
    "area": "Processo",
    "q": "O advogado Jefferson pretende associar-se a uma sociedade de advogados, para a prestação de serviços advocatícios e participação nos resultados. Sobre tal possibilidade, assinale a afirmativa correta.",
    "alts": [
      "É admitido que Jefferson se associe, em tais moldes, a apenas uma sociedade de advogados.",
      "A associação de Jefferson a uma sociedade unipessoal de advocacia, com participação nos resultados, não é permitida, pois configuraria a presença de requisitos legais de vínculos empregatícios.",
      "É admitido que Jefferson se associe, simultaneamente, a uma sociedade de advogados e a uma sociedade unipessoal de advocacia.",
      "A associação de Jefferson a uma sociedade de advogados deve ser em caráter geral, não sendo admitida a restrição à determinada causa."
    ],
    "certa": 2,
    "porque": "O advogado pode associar-se simultaneamente a uma sociedade de advogados e a uma sociedade unipessoal de advocacia (EAOAB · Art. 17-A).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 6"
  },
  {
    "id": "real-fgv-oab37-q11",
    "leiId": "constituicao-federal",
    "numero": "102",
    "ref": "CF/88 · Art. 102",
    "area": "Constitucional",
    "q": "Determinada lei federal de 2020 gerou intensa controvérsia em vários órgãos do Poder Judiciário, bem como suscitou severas críticas de importantes juristas que questionaram a constitucionalidade de diversos dos seus dispositivos. Afinal, cerca de metade dos juízes e tribunais do País inclinou-se por sua inconstitucionalidade. A existência de pronunciamentos judiciais antagônicos vem gerando grande insegurança jurídica no País, daí a preocupação de um legitimado à deflagração do controle concentrado de constitucionalidade em estabelecer uma orientação homogênea na matéria regulada pela lei federal em tela, sem, entretanto, retirá-la do mundo jurídico. Sem saber como proceder para afastar a incerteza jurídica a partir da mitigação de decisões judiciais conflitantes, esse legitimado solicitou que você, como advogado(a), se manifestasse. Assinale a opção que indica a ação cabível para atingir esse objetivo.",
    "alts": [
      "Ação Direta de Inconstitucionalidade (ADI).",
      "Representação de Inconstitucionalidade (RI).",
      "Arguição de Descumprimento de Preceito Fundamental (ADPF).",
      "Ação Declaratória de Constitucionalidade (ADC)."
    ],
    "certa": 3,
    "porque": "Para afastar a incerteza gerada por decisões conflitantes sem retirar a lei do ordenamento, cabe ação declaratória de constitucionalidade perante o STF (CF/88 · Art. 102).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 11"
  },
  {
    "id": "real-fgv-oab37-q12",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "O poder constituinte derivado reformador promulgou emenda à Constituição, inserindo um novo direito fundamental na CRFB/88. No caso, trata-se de norma de eficácia limitada, necessitando, portanto, de lei regulamentadora a ser produzida pelo Congresso Nacional. Em razão da total inércia do Poder Legislativo, tendo decorrido quatro anos desde a referida emenda, uma associação de classe legalmente constituída e em funcionamento há mais de 10 anos, cujo estatuto prevê a possibilidade de atuar judicial e extrajudicialmente no interesse de seus associados, que não estariam sendo contemplados em razão da referida inércia, procura você, como advogado(a). Com base no sistema jurídico-constitucional brasileiro, você, como advogado(a), informa, corretamente, que a fruição dos direitos pelos associados",
    "alts": [
      "somente poderá ser alcançada com a impetração de Mandado de Injunção por iniciativa individual de cada um dos associados, em seus próprios nomes, junto ao Supremo Tribunal Federal.",
      "poderá ser alcançada com a impetração de Mandado de Injunção Coletivo pela referida Associação, em seu próprio nome, junto ao Supremo Tribunal Federal.",
      "somente será alcançada após o Congresso Nacional produzir a lei regulamentadora referente à norma constitucional de eficácia limitada.",
      "será possível com o ajuizamento de uma Ação Civil Pública, que tenha como pedido a exigência de que o Congresso Nacional produza, imediatamente, a lei regulamentadora."
    ],
    "certa": 1,
    "porque": "A falta de norma regulamentadora que inviabiliza direito constitucional pode ser suprida por mandado de injunção, inclusive coletivo, impetrado pela associação (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 12"
  },
  {
    "id": "real-fgv-oab37-q13",
    "leiId": "constituicao-federal",
    "numero": "29",
    "ref": "CF/88 · Art. 29",
    "area": "Constitucional",
    "q": "Em projeto de lei apresentado pelos próprios Vereadores, a Câmara de Vereadores do Município Alfa votou e aprovou a fixação dos subsídios dos referidos agentes, daí resultando a Lei municipal nº XX. O padrão remuneratório assim fixado gerou muitos debates em relação à higidez do processo legislativo e à necessidade de serem observados certos parâmetros em sua fixação, sendo sustentada uma necessária correspondência percentual em relação ao subsídio dos Deputados Estaduais. Sobre o caso narrado, com base no texto constitucional, assinale a afirmativa correta.",
    "alts": [
      "A fixação dos subsídios dos Vereadores é de competência da Câmara Municipal, não podendo ultrapassar determinado percentual do subsídio dos Deputados Estaduais, percentual este que varia conforme a população do Município;",
      "A referida lei padece de vício de iniciativa, eis que compete privativamente ao Prefeito do Município Alfa dispor sobre os subsídios dos membros dos Poderes Executivo e Legislativo.",
      "Diante do princípio da separação dos poderes, inexiste vedação para que os subsídios dos integrantes do Poder Legislativo local superem aqueles recebidos pelo Deputados Estaduais, desde que respeitado o teto constitucional.",
      "É de competência comum da Câmara Municipal e do Prefeito Municipal a fixação dos subsídios dos Vereadores, os quais não podem ultrapassar o subsídio mensal, em espécie, dos Ministros do Supremo Tribunal Federal, excetuadas vantagens pessoais, não tendo vinculação com os Deputados Estaduais."
    ],
    "certa": 0,
    "porque": "A Câmara Municipal fixa os subsídios dos vereadores, limitados a percentual do subsídio dos deputados estaduais conforme a população do município (CF/88 · Art. 29).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 13"
  },
  {
    "id": "real-fgv-oab37-q14",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Carlos, praticante de religião politeísta, é internado em hospital de orientação cristã e solicita assistência espiritual a ser conduzida por um líder religioso de sua crença. Os parentes de Carlos, mesmo cientes de que a assistência solicitada se resumiria a uma discreta conversa, estão temerosos de que a presença do referido líder coloque em risco a permanência de Carlos no hospital, em virtude de representar uma vertente religiosa não aderente à fé adotada pela instituição hospitalar. Os parentes de Carlos o procuram, como advogado(a), para conhecer os procedimentos adequados à situação narrada. Você os informou que, segundo o sistema jurídico-constitucional brasileiro, o hospital",
    "alts": [
      "pode negar a autorização para a assistência espiritual em religião diversa daquela preconizada pela instituição, embora não fosse o caso de Carlos perder a vaga.",
      "não pode negar o apoio espiritual solicitado, mesmo que a assistência seja prestada em bases religiosas diversas daquela oficialmente preconizada pelo hospital.",
      "somente está obrigado a autorizar a assistência religiosa caso já tivesse permitido que sacerdote de outra religião exercesse atividades religiosas em suas instalações.",
      "tem, como instituição privada, total autonomia para estabelecer regras para situações como esta, podendo permitir ou negar o pedido, de acordo com seu regulamento interno."
    ],
    "certa": 1,
    "porque": "É assegurada a prestação de assistência religiosa nas entidades civis e militares de internação coletiva, mesmo em crença diversa da da instituição (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 14"
  },
  {
    "id": "real-fgv-oab37-q15",
    "leiId": "constituicao-federal",
    "numero": "47",
    "ref": "CF/88 · Art. 47",
    "area": "Constitucional",
    "q": "Márcio, deputado estadual do Estado-membro Alfa e líder do governo na Assembleia, vem demonstrando grande preocupação com o excessivo número de projetos de lei que chegam à Casa Legislativa do Estado e que, segundo ele, se aprovados, trarão muitas inovações e, em consequência, elevado grau de insegurança jurídica aos cidadãos. Por isso, ele sugere que o governador proponha uma emenda à Constituição do Estado (PEC estadual), no sentido de tornar mais dificultoso o processo legislativo para aprovação de lei ordinária. Sua ideia é a de que, ao invés de maioria relativa, a aprovação de lei ordinária apenas se configure caso atingido o quórum de maioria absoluta dos membros da Assembleia legislativa de Alfa. Avaliada pelos Procuradores do Estado Alfa, estes informam, acertadamente, que, segundo o sistema jurídico constitucional brasileiro, a sugestão de Márcio, acerca da alteração no processo legislativo de Alfa,",
    "alts": [
      "pode ser levada adiante, já que, no caso, com base no princípio federativo, há total autonomia do Estado-membro para a elaboração de suas próprias regras quanto ao processo legislativo.",
      "pode ser levada adiante, já que apenas não seria possível a proposta de emenda que viesse a facilitar o processo legislativo para a alteração de leis ordinárias.",
      "é inconstitucional, pois, com base no princípio da simetria, o tema objeto da suposta emenda tem de ser disciplinado com observância das regras estabelecidas pela Constituição Federal de 1988.",
      "é inválida, pois a Constituição Federal de 1988 veda aos detentores do cargo de Chefe do Poder Executivo o poder de iniciativa para propor a alteração no texto constitucional estadual."
    ],
    "certa": 2,
    "porque": "Pelo princípio da simetria, o processo legislativo estadual deve observar as regras da Constituição Federal, que prevê maioria simples para lei ordinária (CF/88 · Art. 47).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 15"
  },
  {
    "id": "real-fgv-oab37-q16",
    "leiId": "constituicao-federal",
    "numero": "64",
    "ref": "CF/88 · Art. 64",
    "area": "Constitucional",
    "q": "O Presidente da República, ao finalizar projeto de lei de sua iniciativa privativa, é aconselhado por um assessor que encaminhe o texto ao Senado Federal, de forma a ali dar início à discussão e à votação do referido projeto. A justificativa para que o Senado Federal fosse definido como a casa iniciadora do projeto de lei era a de que a matéria teria recebido grande apoio no âmbito do Senado Federal. O Presidente da República, então, solicita que sua assessoria analise a possibilidade ventilada. Estes, após cuidadosa avaliação, informam ao Presidente da República que, segundo a ordem jurídico-constitucional brasileira, a discussão e a votação dos projetos de lei de iniciativa do Presidente da República terão início",
    "alts": [
      "na Câmara dos Deputados ou no Senado Federal, conforme escolha discricionária de sua parte.",
      "na Câmara dos Deputados, necessariamente, sendo que ao Senado Federal restará o papel de casa revisora.",
      "por vezes na Câmara dos Deputados, por vezes no Senado Federal, devendo apenas ser respeitada a regra de alternância entre elas.",
      "por regra, no Senado Federal, salvo exceções estabelecidas na Constituição Federal de 1988."
    ],
    "certa": 1,
    "porque": "A discussão e votação dos projetos de lei de iniciativa do Presidente da República têm início na Câmara dos Deputados (CF/88 · Art. 64).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 16"
  },
  {
    "id": "real-fgv-oab37-q17",
    "leiId": "constituicao-federal",
    "numero": "60",
    "ref": "CF/88 · Art. 60",
    "area": "Constitucional",
    "q": "Um terço dos membros do Senado Federal apresentou proposta de emenda à Constituição da República (PEC), propondo o acréscimo de um inciso ao Art. 5º. Segundo a PEC, o novo inciso teria a seguinte redação: “LXXX – é garantida a inclusão digital e o acesso amplo e irrestrito à Internet, nos termos da lei.” A proposta foi aprovada pelo plenário da Câmara dos Deputados e do Senado Federal por mais de três quintos dos membros em um único turno de votação. Ato contínuo, a PEC foi promulgada pelas Mesas da Câmara dos Deputados e do Senado Federal. Sobre a PEC descrita na narrativa, segundo o sistema jurídico-constitucional brasileiro, assinale a afirmativa correta.",
    "alts": [
      "Apresenta uma inconstitucionalidade material, que vem a ser a violação de cláusula pétrea, haja vista a impossibilidade de qualquer alteração no Art. 5º da Constituição da República.",
      "É formalmente inconstitucional, pois o procedimento a ser seguido pelas casas do Congresso Nacional, que funcionam como poder constituinte derivado reformador, não foi corretamente observado.",
      "Ostenta um vício de iniciativa, visto que é da competência exclusiva do chefe do Poder Executivo a apresentação do projeto de emenda à Constituição.",
      "Apresenta vício formal, pois, em qualquer ato de produção normativa, especialmente no caso de emenda à constituição, a competência para o ato de promulgação é do Presidente da República."
    ],
    "certa": 1,
    "porque": "A proposta de emenda constitucional deve ser discutida e votada em dois turnos em cada Casa, aprovada por três quintos dos membros (CF/88 · Art. 60).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 17"
  },
  {
    "id": "real-fgv-oab37-q19",
    "leiId": "constituicao-federal",
    "numero": "210",
    "ref": "CF/88 · Art. 210",
    "area": "Constitucional",
    "q": "Você, como advogado(a), foi procurada(o) por uma família indígena que relatou ter interesse em manter sua cultura e suas tradições. Contudo, na escola pública mais próxima da comunidade indígena, escola em que estudam algumas crianças dessa comunidade, o ensino ocorre apenas em Língua Portuguesa. Em relação a isso, você deve esclarecer para a família que",
    "alts": [
      "o paradigma adotado pelo ordenamento jurídico brasileiro é o da integração, por isso o ensino feito exclusivamente Em Língua Portuguesa é, na verdade, uma forma de assegurar o direito dos índios de se integrarem à cultura mais abrangente.",
      "no ensino regular fundamental cabe apenas a Língua Portuguesa. Para que seja assegurada às comunidades indígenas a utilização da sua língua materna isso deve acontecer fora do ensino regular fundamental, em escolas mantidas pelas próprias comunidades indígenas.",
      "no ensino fundamental de competência dos municípios, cada municipalidade, de acordo com sua legislação local, é que vai decidir sobre a utilização ou não de línguas maternas indígenas no sistema oficial de ensino.",
      "não obstante o ensino fundamental regular ser ministrado em Língua Portuguesa, deve ser assegurada às comunidades indígenas também a utilização de suas línguas maternas e processos próprios de aprendizagem."
    ],
    "certa": 3,
    "porque": "O ensino fundamental regular é ministrado em língua portuguesa, asseguradas às comunidades indígenas suas línguas maternas e processos próprios de aprendizagem (CF/88 · Art. 210).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 19"
  },
  {
    "id": "real-fgv-oab37-q20",
    "leiId": "constituicao-federal",
    "numero": "102",
    "ref": "CF/88 · Art. 102",
    "area": "Constitucional",
    "q": "O veículo de serviço do Consulado de um Estado estrangeiro transgrediu as leis de trânsito brasileiras e causou avarias em uma viatura da Polícia Militar de Estado da Federação brasileira. A competência para processar e julgar uma eventual ação indenizatória é, originariamente,",
    "alts": [
      "do Supremo Tribunal Federal.",
      "do Superior Tribunal de Justiça.",
      "da Justiça Federal de 1ª Instância.",
      "da Justiça Estadual de 1ª Instância."
    ],
    "certa": 0,
    "porque": "Compete ao STF processar e julgar, originariamente, litígio entre Estado estrangeiro ou organismo internacional e ente da Federação (CF/88 · Art. 102).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 20"
  },
  {
    "id": "real-fgv-oab37-q21",
    "leiId": "cpc",
    "numero": "21",
    "ref": "CPC · Art. 21",
    "area": "Processo",
    "q": "Em Londres, uma sociedade empresária chinesa contratou, com uma sociedade empresária alemã, a entrega de 20.000 toneladas de minério de ferro no Porto de Santos, São Paulo. Por problemas relacionados ao desembarque da mercadoria, a sociedade empresária chinesa resolveu demandar em face da alemã. De acordo com as normas de Direito Internacional Privado brasileiro, assinale a afirmativa correta.",
    "alts": [
      "A competência para processar e julgar a demada é exclusivamente da autoridade judiciária inglesa.",
      "A competência para processar e julgar a demanda é concorrentemente das autoridades judiciárias alemã e chinesa.",
      "A Justiça brasileira é concorrentemente competente para processar e julgar a demanda.",
      "A Justiça alemã é exclusivamente competente para processar e julgar a demanda."
    ],
    "certa": 2,
    "porque": "A autoridade judiciária brasileira é concorrentemente competente quando a obrigação deve ser cumprida no Brasil, como a entrega da mercadoria em Santos (CPC · Art. 21).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 21"
  },
  {
    "id": "real-fgv-oab37-q22",
    "leiId": "ctn",
    "numero": "126",
    "ref": "CTN · Art. 126",
    "area": "Tributário",
    "q": "Lucas, menor de oito anos de idade, é proprietário de um imóvel (recebido por herança de seu avô), o qual foi alugado por seus pais, João e Maria, representando-o. Contudo, o Imposto sobre a Propriedade Territorial Urbana (IPTU) referente a este imóvel não está sendo pago pelo locatário, conforme havia sido pactuado no contrato de locação. Em razão do inadimplemento, foi enviada notificação de lançamento do crédito tributário em nome de Lucas como devedor do tributo, para seu domicílio tributário, a fim de que pagasse o débito. A notificação foi recebida via Correios por seus pais, que residem junto com seu filho. Os pais, por entenderem que esta obrigação era do locatário, recusam-se a pagar. O Fisco Municipal está agora a cobrar judicialmente o valor da dívida de IPTU. Diante desse cenário e à luz do Código Tributário Nacional, assinale a afirmativa correta.",
    "alts": [
      "Lucas, embora absolutamente incapaz, pode figurar como contribuinte devedor do IPTU, inclusive podendo constar seu nome na notificação de lançamento do crédito tributário.",
      "Em razão da menoridade de Lucas, apenas seus pais serão considerados contribuintes deste IPTU.",
      "Lucas e seus pais são contribuintes do IPTU, mas os bens dos pais devem ser executados antes dos bens de Lucas.",
      "Lucas é o contribuinte do IPTU, sendo o locatário o responsável tributário pelo pagamento do mesmo."
    ],
    "certa": 0,
    "porque": "A capacidade tributária passiva independe da capacidade civil, de modo que o menor proprietário pode ser contribuinte do IPTU (CTN · Art. 126).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 22"
  },
  {
    "id": "real-fgv-oab37-q23",
    "leiId": "ctn",
    "numero": "77",
    "ref": "CTN · Art. 77",
    "area": "Tributário",
    "q": "João e José constituíram uma sociedade empresária por quotas de responsabilidade limitada com capital social de R$ 50.000,00, sem optarem pelo regime tributário do Simples Nacional, para formalmente exercerem a atividade de comércio varejista de fogos de artifício (considerada atividade de alto risco e periculosidade), sendo ambos residentes e domiciliados no Distrito Federal, mesmo local onde será instalado seu estabelecimento. Surpreendidos com a exigência do pagamento de uma Taxa de Licenciamento e Alvará calculada em função do capital social da sociedade empresária, indagam a você, como advogado(a), se a referida taxa é realmente devida. Diante deste cenário, a referida taxa, tal como prevista,",
    "alts": [
      "não é devida, pois o Distrito Federal não possui competência tributária para a sua cobrança.",
      "não é devida, pois não poderia ser calculada em função do capital social da empresa.",
      "é devida, por ter como fato gerador o exercício regular do poder de polícia distrital sobre atividades econômicas exercidas em seu território, especialmente as de alto risco e periculosidade.",
      "é devida, por ter como fato gerador a utilização efetiva de serviço público, específico e divisível, prestado ao contribuinte."
    ],
    "certa": 1,
    "porque": "A taxa de polícia não pode ter base de cálculo própria de imposto, como o capital social da empresa (CTN · Art. 77).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 23"
  },
  {
    "id": "real-fgv-oab37-q25",
    "leiId": "ctn",
    "numero": "206",
    "ref": "CTN · Art. 206",
    "area": "Tributário",
    "q": "A sociedade empresária ABCJ Ltda., surpreendida com a notificação de um auto de infração da Secretaria da Fazenda do Município Alfa cobrando o Imposto sobre Serviços (ISS) dos anos de 2020 a 2022, e diante da urgência em obter certidões para participar de uma concorrência para a contratação de serviços de limpeza no hospital municipal, ajuizou uma ação anulatória e requereu uma tutela antecipada para suspender a exigibilidade do crédito tributário, que foi deferida pelo juiz. Como não possuia qualquer outro débito perante a Fazenda Municipal, requereu àquela repartição administrativa uma certidão fiscal. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "A obtenção da decisão judicial suspendendo a exigibilidade do crédito tributário em cobrança não tem efeito na esfera administrativa tributária e por isso a sociedade empresária não terá direito à certidão pretendida.",
      "Com a decisão que suspendeu a exigibilidade do crédito tributário, a sociedade empresária terá direito a obter uma Certidão Negativa (CN).",
      "Não possuindo qualquer outro débito perante a Fazenda Municipal e graças à decisão que suspendeu a exigibilidade do crédito tributário, a sociedade empresária terá direito a uma Certidão Positiva com Efeitos de Negativa (CEPEN).",
      "Para obter a certidão fiscal pretendida, a sociedade empresária terá que depositar judicialmente o montante em cobrança, independentemente da referida decisão obtida."
    ],
    "certa": 2,
    "porque": "Suspensa a exigibilidade do crédito por decisão judicial, o contribuinte tem direito a certidão positiva com efeitos de negativa (CTN · Art. 206).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 25"
  },
  {
    "id": "real-fgv-oab37-q27",
    "leiId": "licitacoes",
    "numero": "46",
    "ref": "Lei 14.133/2021 · Art. 46",
    "area": "Administrativo",
    "q": "A União pretende realizar uma obra de grande vulto, com serviços de engenharia, mediante licitação na modalidade concorrência e no regime de contratação semi-integrada, na forma da Lei nº 14.133/2021, em relação à qual será necessária a realização de desapropriação. Para tanto, fez publicar um edital que previu a responsabilidade do contratado pela realização da desapropriação, estabelecendo o responsável por cada fase do procedimento expropriatório e a estimativa do valor da respectiva indenização, a ser paga pelo contratado. Além disso, o instrumento convocatório previu a distribuição objetiva dos riscos entre as partes, incluído o risco pela diferença entre o custo da desapropriação e a estimativa do valor a ser pago e pelos eventuais danos e prejuízos ocasionados por atraso na disponibilização dos bens expropriados. A sociedade XPTO está muito interessada em participar da licitação, mas tem fundadas dúvidas acerca da validade das cláusulas editalícias relacionadas à desapropriação, razão pela qual consulta sua assessoria jurídica a respeito do tema. Acerca dessa situação hipotética, assinale a afirmativa correta.",
    "alts": [
      "O edital em questão não poderia prever que o contratado promovesse nenhuma das fases de procedimento de desapropriação autorizada pelo Poder Público.",
      "Quanto às fases do procedimento expropriatório, poderia ser conferida ao contratado, até mesmo, a possibilidade de editar o Decreto expropriatório.",
      "A cláusula que estabelece que o contratado será responsável pelo pagamento da indenização é nula, na medida em que tal montante deve ser necessariamente arcado pelo contratante.",
      "A repartição objetiva dos riscos deve ser respeitada, ainda que ocorra o atraso na conclusão da desapropriação por fato imprevisível."
    ],
    "certa": 3,
    "porque": "Na contratação semi-integrada, o edital prevê as fases e o pagamento da desapropriação pelo contratado, e a matriz de riscos deve ser respeitada mesmo em atraso imprevisível (Lei 14.133/2021 · Art. 46).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 27"
  },
  {
    "id": "real-fgv-oab37-q28",
    "leiId": "improbidade",
    "numero": "13",
    "ref": "Lei 8.429/1992 · Art. 13",
    "area": "Administrativo",
    "q": "Fernanda foi aprovada em primeiro lugar em concurso público para o cargo de Auditor Fiscal da Secretaria de Fazenda do Estado Alfa. Ao ser convocada para investidura no cargo público, o departamento de recursos humanos da secretaria solicitou a Fernanda, entre outros documentos, cópia da sua última declaração de imposto sobre a renda e proventos de qualquer natureza apresentada à Secretaria Especial da Receita Federal do Brasil. Com receio de ver violada sua privacidade e informações resguardadas pelo sigilo fiscal, Fernanda procurou você, como advogado(a), indagando sobre a obrigatoriedade da entrega da mencionada declaração. Com base na atual redação da Lei de Improbidade Administrativa, assinale a opção que apresenta seu esclarecimento.",
    "alts": [
      "A posse e o exercício do cargo ficam condicionados à apresentação da citada declaração de imposto sobre a renda, a fim de ser arquivada no serviço de pessoal competente.",
      "A nomeação e a posse não ficam condicionadas à apresentação da citada declaração de imposto sobre a renda, mas seus vencimentos apenas serão pagos com a entrega do documento.",
      "A nomeação, a posse e o exercício do cargo ficam condicionados à apresentação da citada declaração de imposto sobre a renda, mediante prévia quebra de sigilo fiscal por ordem judicial.",
      "A nomeação, a posse e o exercício do cargo não ficam condicionados à apresentação da citada declaração de imposto sobre a renda, mas Fernanda responderá por ato de improbidade administrativa se não entregar o documento em 30 (trinta) dias após a posse."
    ],
    "certa": 0,
    "porque": "A posse e o exercício de cargo público ficam condicionados à apresentação da declaração de imposto de renda, arquivada no serviço de pessoal (Lei 8.429/1992 · Art. 13).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 28"
  },
  {
    "id": "real-fgv-oab37-q31",
    "leiId": "constituicao-federal",
    "numero": "37",
    "ref": "CF/88 · Art. 37",
    "area": "Administrativo",
    "q": "Mateus e Geraldo foram presos em decorrência de sentença penal com trânsito em julgado, pelo crime de latrocínio. Ambos ficaram, inicialmente, na mesma cela prisional, em condições absolutamente precárias e insalubres, sendo certo que Geraldo evadiu-se da cadeia. Seis meses após a fuga, Geraldo praticou novo latrocínio, que levou Tânia a óbito. Mateus, que ficou muito deprimido pelas condições degradantes do cárcere, cometeu suicídio, cortando seus pulsos com faca adquirida irregularmente de Rodrigo, agente penitenciário, fato que poderia ter sido evitado, portanto, se o Estado tivesse adotado precauções mínimas. Diante das circunstâncias narradas, assinale a afirmativa correta.",
    "alts": [
      "O Estado poderia ser civilmente responsabilizado pela morte de Tânia, pois tinha o dever de evitar a fuga de Geraldo, mas não pelo óbito de Mateus, em razão de fato exclusivo da vítima, tendo em conta a adoção da teoria do risco administrativo.",
      "Ambas as mortes acima descritas seriam passíveis de configurar a responsabilização civil do Estado, nos termos da Constituição, que adota expressamente a teoria do risco integral, nas situações relacionadas à segurança pública.",
      "Nenhum dos óbitos narrados pode caracterizar a responsabilização civil do Estado, na medida em que nas hipóteses de omissão do Estado deve ficar caracterizado o elemento culpa, imprescindível no âmbito da teoria do risco administrativo.",
      "O Estado poderia ser civilmente responsabilizado pela morte de Mateus, pois tinha o dever de proteger a incolumidade física de pessoa sob sua custódia, mas não pelo óbito de Tânia, na medida em que não há nexo de causalidade entre a fuga de Geraldo e o evento danoso."
    ],
    "certa": 3,
    "porque": "O Estado responde pela morte de preso sob sua custódia, mas não por crime de foragido sem nexo causal com a fuga (CF/88 · Art. 37).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 31"
  },
  {
    "id": "real-fgv-oab37-q32",
    "leiId": "processo-adm",
    "numero": "49-A",
    "ref": "Lei 9.784/1999 · Art. 49-A",
    "area": "Administrativo",
    "q": "Com o intuito de tomar providências em relação à determinada política pública, no âmbito da Administração Pública Federal, foi determinado que os Ministérios Alfa, Beta e Gama, promovessem uma decisão coordenada, diante da justificável relevância da matéria. A Associação Dabliu, que atua na área de interesse coletivo, almeja habilitar-se como ouvinte do processo decisório, bem como ter direito de voz durante a reunião concernente aos respectivos trabalhos, designada para a próxima quarta-feira. Diante dessa situação hipotética e das normas relativas à decisão coordenada na Lei nº 9.784/99, assinale a afirmativa correta.",
    "alts": [
      "A Associação Dabliu não poderá habilitar-se a participar da decisão coordenada, ainda que na qualidade de ouvinte.",
      "A participação dos Ministérios Alfa, Beta e Gama na decisão coordenada em questão independe de intimação.",
      "O eventual dissenso do Ministério Alfa quanto à solução do objeto da decisão coordenada não precisa ser manifestado durante a reunião.",
      "A decisão prolatada por autoridade competente, que defira a participação da Associação Dabliu na reunião, com direito a voz, é irrecorrível."
    ],
    "certa": 3,
    "porque": "Na decisão coordenada, a decisão que defere a participação de ouvinte com direito a voz é irrecorrível (Lei 9.784/1999 · Art. 49-A).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 32"
  },
  {
    "id": "real-fgv-oab37-q35",
    "leiId": "codigo-civil",
    "numero": "541",
    "ref": "CC · Art. 541",
    "area": "Civil",
    "q": "Waldo é titular de vultoso patrimônio e amigo de infância de Tadeu, que passa por sérias dificuldades econômicas. Frente às adversidades vividas pelo amigo, Waldo entrega as chaves de um imóvel de sua propriedade para Tadeu e diz a ele: “a partir de agora essa casa é de sua propriedade.” Sobre a hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "A declaração verbal de Waldo, junto da tradição do imóvel, é suficiente para considerar-se celebrado e realizado um contrato de doação válido e eficaz.",
      "Para que a doação de imóvel de Waldo a Tadeu se aperfeiçoe será imprescíndivel celebrar o contrato por meio de escritura pública, seja qual for o valor do imóvel.",
      "Para que Waldo realize a pretendida doação de imóvel a Tadeu de modo válido, será imprescíndivel celebrar o contrato de forma escrita, seja por meio de escritura pública ou de instrumento particular, a depender do valor do imóvel.",
      "Caso Waldo optasse por doar dinheiro para Tadeu adquirir um imóvel, a doação seria válida sem que se fizesse por escritura pública ou instrumento particular, independentemente do valor transferido ao donatário."
    ],
    "certa": 2,
    "porque": "A doação de imóvel exige forma escrita, por escritura pública ou instrumento particular conforme o valor do bem (CC · Art. 541).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 35"
  },
  {
    "id": "real-fgv-oab37-q36",
    "leiId": "codigo-civil",
    "numero": "950",
    "ref": "CC · Art. 950",
    "area": "Civil",
    "q": "Henrique, 50 anos, médico dermatologista, recebe em seu consultório Nicola, 70 anos, dentista, para a realização de um procedimento ambulatorial em sua mão. Durante o procedimento, Henrique ministra erroneamente ácido na mão de Nicola, que era alérgico, fato conhecido por Henrique antes do início do procedimento. Henrique imediatamente adota as medidas preventivas necessárias à mitigação do dano, mas Nicola fica com sequelas permanentes na mão, inabilitando-o parcialmente para o exercício da profissão, porque impede que ele realize procedimentos ortodônticos que necessitam do uso de ambas as mãos. A respeito da indenização a que Nicola faz jus, assinale a afirmativa correta.",
    "alts": [
      "Deve abranger os danos emergentes correspondentes às despesas do tratamento e não abrangerá indenização por lucros cessantes considerando que Nicola ainda pode auferir renda, excluindo o nexo de causalidade entre possíveis danos decorrentes de lucros cessantes e a conduta ilícita de Henrique.",
      "Deve abranger as despesas do tratamento, os lucros cessantes até o fim da convalescença e a pensão correspondente à importância do trabalho para que se inabilitou, ou da depreciação que ele sofreu.",
      "Caso a hipótese enseje a reparação por danos estéticos, não se poderá cumular a indenização por danos morais, à luz do princípio da reparação integral, considerando que o dano estético já indeniza a violação da integridade física, tutelada pela cláusula geral de tutela da dignidade da pessoa humana.",
      "Henrique não pode ser condenado ao pagamento da indenização de lucros cessantes e danos materiais diretos de uma só vez, devendo o pensionamento ser fixado em pagamentos periódicos, tais quais seriam os lucros decorrentes do trabalho de Nicola, sob pena de enriquecimento ilícito."
    ],
    "certa": 1,
    "porque": "A lesão que incapacita para o trabalho gera despesas de tratamento, lucros cessantes até a convalescença e pensão pela inabilitação ou depreciação (CC · Art. 950).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 36"
  },
  {
    "id": "real-fgv-oab37-q37",
    "leiId": "codigo-civil",
    "numero": "1658",
    "ref": "CC · Art. 1.658",
    "area": "Civil",
    "q": "Pedro e Joana casaram-se pelo regime da comunhão parcial de bens. Na constância do casamento, Pedro herdou ações e comprou um carro, enquanto Joana recebeu de doação um apartamento e ganhou um prêmio de loteria. Com base nessas informações, assinale a opção que indica, em caso de divórcio, os bens que devem ser partilhados.",
    "alts": [
      "As ações e o apartamento.",
      "O carro e o prêmio de loteria.",
      "O carro e o apartamento.",
      "As ações e o prêmio de loteria."
    ],
    "certa": 1,
    "porque": "Na comunhão parcial, comunicam-se os bens adquiridos onerosamente na constância do casamento e os adquiridos por fato eventual, como o prêmio de loteria (CC · Art. 1.658).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 37"
  },
  {
    "id": "real-fgv-oab37-q38",
    "leiId": "codigo-civil",
    "numero": "418",
    "ref": "CC · Art. 418",
    "area": "Civil",
    "q": "Joana contratou Maria para fotografar a festa infantil de sua filha, Laura. No momento do contrato, Maria exigiu um sinal equivalente a 20% do preço pactuado para o serviço. O restante do preço seria pago após a festa, quando entregues as fotografias do evento. Acontece que Maria não compareceu à festa de Laura, deixando de tirar as fotografias contratadas. Joana contratou, às pressas, outro fotógrafo e conseguiu registrar o evento a seu gosto. Entretanto, teve de pagar valores mais altos ao novo fotógrafo, o que lhe gerou prejuízos de ordem material. Diante desse cenário, considerando-se que os danos de Joana se limitaram aos prejuízos materiais, assinale a afirmativa correta.",
    "alts": [
      "Joana pode pedir a devolução dos 20% adiantados mais o equivalente, com atualização monetária, juros e honorários de advogado, mas não pode pedir indenização suplementar em nenhuma hipótese.",
      "Joana pode pedir apenas a devolução dos 20% adiantados e indenização suplementar, independentemente da prova do prejuízo.",
      "Joana pode pedir a devolução dos 20% adiantados mais o equivalente, com atualização monetária, juros e honorários de advogado, e, se provar maior prejuízo, pode pedir indenização suplementar.",
      "Joana pode pedir a devolução dos 20%, acrescidos de atualização monetária, juros e honorários de advogado, sendo esse o máximo de indenização possível."
    ],
    "certa": 2,
    "porque": "Quem deu arras pode pedir sua devolução mais o equivalente e, provando maior prejuízo, indenização suplementar (CC · Art. 418).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 38"
  },
  {
    "id": "real-fgv-oab37-q39",
    "leiId": "codigo-civil",
    "numero": "497",
    "ref": "CC · Art. 497",
    "area": "Civil",
    "q": "Nicolas, servidor do Tribunal de Justiça do Estado de São Paulo, lotado na 3ª Vara Cível da Comarca da Capital, toma conhecimento de hasta pública a ser realizada sobre valioso bem na vara em que labora. No intuito de colaborar com a rápida solução do processo, visando ao bom andamento da justiça e para saldar a dívida do devedor, decide comprar o bem objeto do litígio, pagando preço compatível com o mercado no âmbito da hasta pública realizada em sua vara. A referida compra e venda, se efetivada, será",
    "alts": [
      "nula, considerando que Nicolas é servidor na mesma vara em que foi realizada a hasta pública.",
      "válida, considerando ter sido realizada por hasta pública, procedimento que, dada a publicidade, convalida eventuais vícios porventura existentes.",
      "anulável, podendo ser realizada mas sujeita à anulação posterior se os interessados se manifestarem.",
      "nula, considerando que a hasta pública não poderá recair sobre bem litigioso."
    ],
    "certa": 0,
    "porque": "Sob pena de nulidade, serventuários da justiça não podem comprar, ainda que em hasta pública, bens sobre que se litiga no juízo onde servem (CC · Art. 497).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 39"
  },
  {
    "id": "real-fgv-oab37-q40",
    "leiId": "codigo-civil",
    "numero": "48-A",
    "ref": "CC · Art. 48-A",
    "area": "Civil",
    "q": "A Associação Atlética de uma renomada instituição de ensino jurídico brasileira, que possui mais de seiscentos associados, publica edital em seu site e, também, nas redes sociais, de convocação para uma Assembleia Geral, a ser realizada por meio eletrônico, trinta dias após a publicação, tendo como pauta a aprovação das contas dos diretores relativas ao exercício financeiro anterior e a alteração do estatuto. Diante da situação narrada, assinale a afirmativa correta.",
    "alts": [
      "A convocação de Assembleia Geral feita pela Associação Atlética apresenta um vício formal que conduz à nulidade absoluta, haja vista a impossibilidade da realização de Assembleia Geral por meio eletrônico.",
      "A realização de Assembleia Geral por meio eletrônico é possível juridicamente, desde que respeitada a participação e a manifestação dos associados, salvo para alteração estatutária, que deverá ser feita por reunião presencial, de modo que o edital da Associação Atlética é nulo, admitindo-se a conversão.",
      "A realização de Assembleia Geral por meio eletrônico é válida, desde que garantida a participação e a manifestação dos associados, além do respeito às normas estatutárias, inclusive, para a finalidade de alteração dos estatutos.",
      "A realização de Assembleia Geral por meio eletrônico é anulável, por falta de previsão legal, admitindo-se, por conseguinte, a convalidação."
    ],
    "certa": 2,
    "porque": "A assembleia geral de associação pode ser realizada por meio eletrônico, garantidas participação e manifestação dos associados (CC · Art. 48-A).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 40"
  },
  {
    "id": "real-fgv-oab37-q41",
    "leiId": "codigo-civil",
    "numero": "236",
    "ref": "CC · Art. 236",
    "area": "Civil",
    "q": "Rodrigo e Juliana celebraram contrato de compra e venda com Márcia, visando à aquisição de 20 (vinte) cavalos da raça manga-larga, de propriedade desta última. O contrato possui cláusula prevendo a solidariedade ativa de Rodrigo e Juliana, e que a entrega será feita de uma única vez. Dez dias antes da data pactuada para entrega dos animais, Márcia, culposamente, esqueceu aberta a porta do curral os animais estavam, o que ocasionou a fuga dos equinos. No dia combinado, Márcia dispunha de apenas cinco cavalos, os quais foram oferecidos a Rodrigo e Juliana como parte do pagamento. Acerca do caso apresentado, assinale a afirmativa correta.",
    "alts": [
      "Por se tratar de obrigação de entrega de coisa a dois credores, a previsão de solidariedade ativa contratual é desnecessária, eis que decorrente de disposição expressa do Código Civil.",
      "Rodrigo e Juliana poderão optar por receber os cinco cavalos, com abatimento do preço, ou considerar resolvida a obrigação e, tanto num como noutro caso, exigir indenização das perdas e danos.",
      "Caso Rodrigo e Juliana optem pela conversão da obrigação em perdas e danos, a solidariedade não subsistirá.",
      "Márcia poderá compelir Rodrigo e Juliana a receberem cinco cavalos, posto se tratar de obrigação divisível."
    ],
    "certa": 1,
    "porque": "Deteriorada ou parcialmente perdida a coisa certa por culpa do devedor, o credor pode aceitar o restante com abatimento ou resolver a obrigação, com perdas e danos (CC · Art. 236).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 41"
  },
  {
    "id": "real-fgv-oab37-q42",
    "leiId": "eca",
    "numero": "97",
    "ref": "ECA · Art. 97",
    "area": "Infância",
    "q": "A entidade governamental Casa dos Anjos, destinada a programa de internação de adolescentes em conflito com a lei, recebeu inspeção de fiscalização por parte do Ministério Público. Nesta visita, restou constatado que a instituição não dispunha de diversos elementos essenciais para a manutenção condigna dos adolescentes sujeitos à medida socioeducativa, inexistindo, por exemplo, cuidados médicos, psicológicos, odontológicos e farmacêuticos adequados. Com base nos fatos acima, assinale a afirmativa correta.",
    "alts": [
      "Poderá ser interrompido o repasse de verbas públicas para a entidade, enquanto ela não sanar as irregularidades.",
      "Poderá ser determinado o afastamento temporário dos dirigentes da Casa dos Anjos.",
      "Poderá haver a cassação do registro da instituição em questão.",
      "Tratando-se de entidade governamental, não há medidas sancionatórias específicas cabíveis."
    ],
    "certa": 1,
    "porque": "Entre as medidas aplicáveis às entidades governamentais de atendimento está o afastamento temporário de seus dirigentes (ECA · Art. 97).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 42"
  },
  {
    "id": "real-fgv-oab37-q43",
    "leiId": "eca",
    "numero": "112",
    "ref": "ECA · Art. 112",
    "area": "Infância",
    "q": "Wilson, 13 anos, foi apreendido por Manoel quando estava em fuga, após praticar ato de subtração de uma caixa de mil unidades de doces em sua vendinha. No curso da perseguição, os doces se perderam porque Wilson os jogou em um bueiro para, desembaraçado, correr melhor. Esgotados todos os procedimentos legais para apuração do ato infracional e constatada sua prática, a autoridade competente fixou, além das medidas socioeducativas pertinentes a Wilson, a obrigatoriedade de reparar o dano, ou seja, restituir o valor correspondente aos doces perdidos por Manoel. Acerca dos fatos acima, assinale a opção que apresenta a medida compensatória adequada para o caso concreto.",
    "alts": [
      "A compensação do dano não poderá ser exigida dos pais de Wilson.",
      "Wilson deverá prestar duas horas diárias de serviços de empacotamento de compras na vendinha, até que se compense o dano, caso ele ou seus pais não possam custear financeiramente o valor.",
      "Havendo manifesta impossibilidade de Wilson ou seus pais custearem a perda patrimonial de Manoel, não há como substituir a compensação por outra medida adequada.",
      "A autoridade poderá determinar que Wilson compense o prejuízo de Manoel, desde que não configure trabalho forçado."
    ],
    "certa": 3,
    "porque": "A obrigação de reparar o dano pode ser imposta ao adolescente, sem configurar trabalho forçado (ECA · Art. 112).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 43"
  },
  {
    "id": "real-fgv-oab37-q44",
    "leiId": "cdc",
    "numero": "54-B",
    "ref": "CDC · Art. 54-B",
    "area": "Consumidor",
    "q": "No instrumento de oferta de crédito pessoal em favor do microempreendedor individual Eugênio Barros, dentre outras informações, constou o montante dos juros de mora e a taxa efetiva anual dos juros. Ao indagar o intermediário sobre a omissão da taxa efetiva mensal de juros, do Custo Efetivo Total da operação (CET) e do prazo de validade da oferta, o microempreendedor recebeu as seguintes explicações: i) a taxa efetiva mensal de juros estava indicada em documento apartado, apresentado ao interessado no ato; ii) o CET deveria ser consultado no aplicativo da instituição financeira ofertante, através do uso da fórmula fornecida no próprio aplicativo; iii) a oferta era válida apenas no dia de hoje, sem qualquer documento comprobatório que amparasse a informação. Considerando as explicações do intermediário em cotejo com as normas do Código de Defesa do Consumidor (CDC) quanto às informações prévias no fornecimento de serviços que envolva outorga de crédito, assinale a afirmativa correta.",
    "alts": [
      "Todas as explicações prestadas estão corretas e em conformidade com as prescrições do CDC, não havendo necessidade de comprovação do prazo de oferta caso o beneficiário seja pessoa jurídica, como o microempreendedor individual.",
      "A única explicação equivocada prestada é em relação à taxa efetiva mensal de juros, que deve ser necessariamente indicada no instrumento da oferta, e não em documento apartado.",
      "Todas as explicações prestadas são equivocados e violam as prescrições do CDC, eis que a taxa efetiva mensal de juros e o CET devem ser indicados no instrumento da oferta e essa deve ser de, no mínimo, 7 (sete) dias.",
      "São equivocados os esclarecimentos prestados quanto ao CET, pois ele deve constar do instrumento da oferta ou em documento apartado e ser de fácil acesso ao consumidor; quanto ao prazo de validade da oferta, ele deve ser de, no mínimo, 2 (dois) dias."
    ],
    "certa": 3,
    "porque": "Na oferta de crédito, o custo efetivo total deve constar do instrumento ou de documento apartado de fácil acesso, e a oferta vale por no mínimo dois dias (CDC · Art. 54-B).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 44"
  },
  {
    "id": "real-fgv-oab37-q45",
    "leiId": "cdc",
    "numero": "39",
    "ref": "CDC · Art. 39",
    "area": "Consumidor",
    "q": "Mota solicitou orçamento para a instalação de persianas na sua casa e, ao receber o documento, leu que a compra das persianas escolhidas somente poderia ser realizada com a compra dos tapetes da mesma coleção. Além disso, juntamente com o orçamento, Mota recebeu proposta para aquisição de seguro residencial. O consumidor ficou em dúvida a respeito da conduta da loja de decoração e procurou você, como advogado(a), para receber orientação jurídica. A esse respeito, você informou, corretamente, ao cliente que se trata de",
    "alts": [
      "prática abusiva em relação às persianas e ao tapete, por condicionar o fornecimento de um produto à aquisição do outro; igualmente abusiva a prática de enviar oferta de serviço mediante proposta do seguro residencial ao consumidor, sem prévia solicitação.",
      "prática lícita em relação às persianas e ao tapete, uma vez que se trata de produtos da mesma coleção; o seguro residencial foi meramente sugerido, não importando em venda casada.",
      "prática abusiva em relação às persianas e ao tapete, por condicionar o fornecimento de um produto à aquisição do outro; o seguro residencial foi oferecido sem condicionamento, sendo lícita a prática.",
      "prática lícita em relação às persianas e ao tapete, uma vez que são produtos da mesma coleção; a proposta do seguro residencial foi enviada ao consumidor sem solicitação prévia, o que torna a prática abusiva."
    ],
    "certa": 2,
    "porque": "Condicionar o fornecimento de um produto à aquisição de outro é prática abusiva; oferecer seguro sem condicionamento é lícito (CDC · Art. 39).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 45"
  },
  {
    "id": "real-fgv-oab37-q46",
    "leiId": "codigo-civil",
    "numero": "990",
    "ref": "CC · Art. 990",
    "area": "Empresarial",
    "q": "Lauro e Moysés constituem, por contrato escrito, uma sociedade para prestação de serviços de informática, mas não levam o contrato a arquivamento na Junta Comercial e iniciam a atividade econômica em comum. Lauro, em seu nome, mas agindo no interesse dele e de Moysés, celebra contrato com Agnes para instalação e manutenção de rede sem fio. Agnes desconhecia a existência da sociedade. Inadimplido o contrato, Agnes tomou conhecimento da existência de sociedade por confissão de Lauro na ação de cobrança que ela intentou em face dele. Com base nessas informações, Agnes poderá ter seu crédito satisfeito com o produto da alienação judicial dos",
    "alts": [
      "bens sociais de titularidade comum dos sócios Lauro e Moysés e de seus bens particulares, devendo exaurir primeiro os bens sociais para, posteriormente e se necessário, atingir os bens dos sócios, sendo que Lauro está excluído do benefício de ordem por ter contratado no interesse da sociedade.",
      "bens particulares de Lauro, por desconhecer a existência da sociedade, sem possibilidade de excussão dos bens sociais ou os de Moysés, por esse não ter contratado no interesse da sociedade.",
      "bens sociais de titularidade comum dos sócios Lauro e Moysés e dos bens particulares de Lauro, mas não há possibilidade de atingir os bens particulares de Moysés, já que este não contratou no interesse da sociedade.",
      "bens sociais de titularidade comum dos sócios Lauro e Moysés, considerando a existência de autonomia patrimonial da sociedade, sem possibilidade de excussão dos bens particulares dos sócios Lauro e Moysés."
    ],
    "certa": 0,
    "porque": "Na sociedade em comum, os sócios respondem solidária e ilimitadamente, excluído do benefício de ordem quem contratou pela sociedade (CC · Art. 990).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 46"
  },
  {
    "id": "real-fgv-oab37-q47",
    "leiId": "falencias",
    "numero": "117",
    "ref": "Lei 11.101/2005 · Art. 117",
    "area": "Empresarial",
    "q": "Aral adquiriu bens de consumo de uma sociedade empresária, ficando esta de lhe entregar as mercadorias em até 10 (dez) dias úteis. Entretanto, a entrega não se realizou em razão da decretação de falência da vendedora e o consequente encerramento das atividades com o lacre dos estabelecimentos. O administrador judicial recebeu interpelação de Aral sobre a posição da massa falida quanto a entrega das mercadorias que comprou ou a devolução das parcelas já pagas. O administrador judicial se manifestou no sentido de não entregar a mercadoria ao comprador justificando a ausência de redução do passivo da massa falida e a extinção do contrato. Não há comitê de credores em funcionamento no processo falimentar. Considerando os fatos narrados e as disposições da Lei nº 11.101/2005, assinale a afirmativa que indica a atitude a ser tomada por Aral.",
    "alts": [
      "Pedir ao juiz da falência a indisponibilidade de bens da massa até o valor de seu crédito para fins de futuro pagamento.",
      "Pedir a restituição em dinheiro das parcelas pagas pela aquisição dos bens.",
      "Habilitar o crédito relativo ao valor pago na classe dos credores quirografários.",
      "Ajuizar ação de execução por quantia certa em face da massa falida para recebimento das parcelas pagas."
    ],
    "certa": 2,
    "porque": "Se o administrador judicial não cumpre o contrato bilateral, o contratante habilita o crédito das parcelas pagas como quirografário (Lei 11.101/2005 · Art. 117).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 47"
  },
  {
    "id": "real-fgv-oab37-q48",
    "leiId": "codigo-civil",
    "numero": "1174",
    "ref": "CC · Art. 1.174",
    "area": "Empresarial",
    "q": "A empresária individual Marília da Rocha, inscrita há mais de dez anos na Junta Comercial do Estado de São Paulo, sempre exerceu empresa sem designação de prepostos. Todavia, em razão do aumento de trabalho e necessidades de múltiplas viagens, tornou-se necessário nomear Jandira Franco como gerente na sede de sua empresa. Antes de efetuar a nomeação, Marília da Rocha consulta seu advogado para que este lhe esclareça sobre as prerrogativas do gerente e sua atuação como preposto. Assinale a opção que está de acordo com a disposição legal e pode ser dada como orientação a Marília da Rocha.",
    "alts": [
      "O gerente não está autorizado a praticar os atos necessários ao exercício dos poderes que lhe foram outorgados, pois tais atos sempre exigem poderes especiais.",
      "Se o empresário nomear dois ou mais gerentes, na falta de estipulação diversa, os poderes conferidos a eles presumem-se para atuação individual, sem solidariedade.",
      "O gerente nunca poderá estar em juízo em nome do preponente pelas obrigações resultantes do exercício da sua função porque tal prerrogativa é exclusiva do administrador.",
      "A alteração ou revogação do mandato conferido pelo empresário ao gerente, para ser oposta a terceiros, deve ser arquivada e averbada no Registro Público de Empresas Mercantis."
    ],
    "certa": 3,
    "porque": "A modificação ou revogação do mandato do gerente, para ser oposta a terceiros, deve ser arquivada e averbada no Registro Público de Empresas Mercantis (CC · Art. 1.174).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 48"
  },
  {
    "id": "real-fgv-oab37-q49",
    "leiId": "propriedade-industrial",
    "numero": "2",
    "ref": "Lei 9.279/1996 · Art. 2º",
    "area": "Empresarial",
    "q": "A proteção dos direitos relativos à propriedade industrial, por meio da concessão do direito de exclusividade para exploração da criação pelo seu titular, considerado seu interesse social e o desenvolvimento tecnológico e econômico do país, efetua-se mediante concessão de registro",
    "alts": [
      "de marca.",
      "para o nome empresarial.",
      "para o título de estabelecimento.",
      "de obras literárias, arquitetônicas, artísticas."
    ],
    "certa": 0,
    "porque": "A proteção da propriedade industrial se efetua, entre outros meios, pela concessão de registro de marca (Lei 9.279/1996 · Art. 2º).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 49"
  },
  {
    "id": "real-fgv-oab37-q50",
    "leiId": "codigo-civil",
    "numero": "1155",
    "ref": "CC · Art. 1.155",
    "area": "Empresarial",
    "q": "Três médicos decidiram constituir uma sociedade do tipo limitada cujo objeto é simples, consoante a classificação das sociedades no Código Civil. Acerca da designação a ser adotada pela sociedade e sua qualificação jurídica, assinale a afirmativa correta.",
    "alts": [
      "Por não ter a futura sociedade natureza empresária, não poderá adotar nome empresarial, sendo livre a formação de sua designação, sem incidência das regras de formação do nome da sociedade limitada.",
      "A futura sociedade terá nome empresarial, pois tanto as regras de formação quanto de proteção ao nome empresarial se aplicam indistintamente às sociedades simples e empresárias.",
      "Embora a futura sociedade não tenha nome empresarial, por não exercer empresa, a formação de sua designação obedecerá às regras para a formação do nome empresarial do tipo limitada.",
      "Independentemente da natureza da futura sociedade, ela terá nome empresarial, pois exercerá atividade econômica, devendo adotar denominação, mas é facultativo a palavra “limitada” ou sua abreviatura ao final."
    ],
    "certa": 2,
    "porque": "A sociedade simples não tem nome empresarial, mas sua designação obedece às regras de formação do nome do tipo societário adotado (CC · Art. 1.155).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 50"
  },
  {
    "id": "real-fgv-oab37-q51",
    "leiId": "cpc",
    "numero": "835",
    "ref": "CPC · Art. 835",
    "area": "Processo",
    "q": "A sociedade empresária Olímpia Limitada (“Olímpia”) fabrica equipamentos de musculação para redes de academias, como a Vida Fitness Limitada (“Vida Fitness”). Em 2021, a Vida Fitness passou por problemas financeiros, motivo pelo qual não realizou o pagamento de R$ 500.000,00 (quinhentos mil reais) por 50 (cinquentas) esteiras adquiridas em 2020. Em virtude desse inadimplemento, a Olímpia ajuizou execução de título extrajudicial perante o MM. Juízo da Vara Cível de São Paulo. No curso dessa demanda, a exequente obteve a penhora online de R$ 500.000,00 existentes nas contas bancárias da Vida Fitness. Assim que tomou conhecimento da penhora, a Vida Fitness procurou você, como advogado(a), para informar que não pretendia questionar a decisão que determinou a penhora online, mas que gostaria de buscar a substituição do bem penhorado, de forma que os R$ 500.000,00 pudessem melhorar a situação do fluxo de caixa da sociedade empresária. Diante dessa situação, assinale a afirmativa que apresenta a orientação correta prestada à Vida Fitness.",
    "alts": [
      "Não será possível requerer a substituição da penhora, uma vez que a penhora em dinheiro é prioritária.",
      "Será possível requerer a substituição da penhora por meio de fiança bancária ou seguro garantia judicial, desde que o valor dessas garantias não seja inferior ao valor do débito constante na petição inicial da execução de título extrajudicial movida pela Olímpia.",
      "Será possível requerer a substituição da penhora por meio de fiança bancária ou seguro garantia judicial, desde que o valor dessas garantias não seja inferior ao valor do débito constante na petição inicial da execução de título extrajudicial movida pela Olímpia, acrescido de 30% (trinta por cento).",
      "Será possível requerer a substituição da penhora somente por imóvel de valor superior ao montante exequendo."
    ],
    "certa": 2,
    "porque": "A penhora em dinheiro pode ser substituída por fiança bancária ou seguro garantia judicial de valor não inferior ao débito acrescido de 30% (CPC · Art. 835).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 51"
  },
  {
    "id": "real-fgv-oab37-q52",
    "leiId": "cpc",
    "numero": "1026",
    "ref": "CPC · Art. 1.026",
    "area": "Processo",
    "q": "Devidamente intimado do acórdão proferido pela Câmara Cível do Tribunal de Justiça do Estado de Minas Gerais que desproveu seu recurso de apelação, Diego opõe embargos de declaração alegando que o acórdão teria deixado de se manifestar sobre tese firmada em julgamento em incidente de assunção de competência aplicável ao caso. Nos embargos de declaração, Diego também alegou, para fins de prequestionamento, que o acórdão teria se omitido a respeito de determinado dispositivo de lei federal. Em paralelo, antes do julgamento dos embargos de declaração, José, então apelado, interpõe recurso especial alegando violação ao Art. 85, §11, do Código de Processo Civil, visto que a Câmara Cível do Tribunal de Justiça do Estado de Minas Gerais não fixou honorários de sucumbência recursais no acórdão que julgou a apelação de Diego. Diante da situação hipotética descrita, assinale a afirmativa correta.",
    "alts": [
      "Diego não poderia ter fundamentado seus embargos de declaração na ausência de manifestação, pelo acórdão que julgou a apelação, acerca de tese firmada em sede de incidente de assunção de competência aplicável ao caso, pois os embargos de declaração constituem recurso de fundamentação vinculada, cabível apenas nas hipóteses de omissão, contradição, obscuridade ou erro material.",
      "Ainda que os embargos de declaração opostos por Diego venham a ser rejeitados ou não alteram a conclusão do julgamento anterior da Câmara Cível do Tribunal de Justiça do Estado de Minas Gerais, o recurso especial interposto por José somente será processado ser for por ele ratificado após a apreciação dos embargos de declaração.",
      "Os embargos de declaração não possuem efeito suspensivo, mas interrompem o prazo para a interposição de outros recursos, de modo que Diego ainda poderá interpor recurso especial contra o acórdão após o julgamento dos embargos de declaração, se for o caso.",
      "Caso sejam desprovidos os embargos de declaração opostos por Diego, não será considerado como incluído no acórdão o dispositivo legal por ele invocado nos embargos de declaração, para fins de pré-questionamento, ainda que tribunal superior posteriormente considere existente a omissão."
    ],
    "certa": 2,
    "porque": "Os embargos de declaração não têm efeito suspensivo, mas interrompem o prazo para outros recursos (CPC · Art. 1.026).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 52"
  },
  {
    "id": "real-fgv-oab37-q53",
    "leiId": "cpc",
    "numero": "329",
    "ref": "CPC · Art. 329",
    "area": "Processo",
    "q": "Marcela ajuizou ação de cobrança em face de Gabriel, seu vizinho, a fim de obter o pagamento de aluguéis vencidos no período de fevereiro a junho de determinado ano, relativos à locação da sua vaga de garagem. Uma vez citado, Gabriel apresentou contestação tempestivamente, invocando uma questão preliminar de falta de interesse processual. Instada a se manifestar em réplica, Marcela alegou que teria cometido um erro material na digitação da sua petição inicial, uma vez que nela deveria ter constado, como termo final da dívida, o mês de “julho” - e não de “junho”. Sem a oitiva de Gabriel, constatando não haver mais provas a serem produzidas, o juiz proferiu sentença, condenando o réu ao pagamento dos aluguéis relativos aos meses de fevereiro a julho. Surpreso com a sentença, Gabriel questionou o seu advogado sobre os termos da condenação. Considerando o caso narrado, assinale a afirmativa correta.",
    "alts": [
      "Por não se tratar de modificação, mas de simples retificação de erro material, Marcela poderia ter requerido a alteração do pedido a qualquer tempo, sendo dispensável a manifestação de Gabriel.",
      "Em se tratando de alteração do pedido posterior à citação, Marcela não poderia tê-lo feito sem o consentimento de Gabriel e sem que ele fosse ouvido.",
      "Marcela poderia ter alterado o pedido, independentemente do consentimento de Gabriel, desde que ele fosse ouvido.",
      "Por se tratar de alteração do pedido antes do saneamento do processo, o consentimento de Gabriel era desnecessário."
    ],
    "certa": 1,
    "porque": "Depois da citação, o autor só pode alterar o pedido com o consentimento do réu, assegurada sua manifestação (CPC · Art. 329).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 53"
  },
  {
    "id": "real-fgv-oab37-q54",
    "leiId": "cpc",
    "numero": "547",
    "ref": "CPC · Art. 547",
    "area": "Processo",
    "q": "Vitor, residente em Salvador/BA, precisou se mudar para Fortaleza/CE, por motivos profissionais. Para realizar sua mudança, propôs pagar uma quantia de R$ 10.000,00 (dez mil reais) para Danilo e Juarez, além de arcar com todos os custos da viagem. Por não ter acompanhado o serviço, Vitor não sabe quem efetivamente o fez. Após o término da mudança, Vitor tentou quitar a dívida, mas não sabia a quem pagar, pois ambos afirmaram ser titulares do crédito. Sendo assim, procurou você, como advogado(a), pois queria fazer o pagamento de forma consignada para extinguir a obrigação. Na qualidade de advogado de Vitor, assinale a opção que indica a posição acertada no tocante ao procedimento especial de ação de consignação em pagamento.",
    "alts": [
      "Vitor requererá o depósito e a citação de Danilo, e, caso posteriormente se entenda não ser ele o titular, fará a citação de Juarez.",
      "Vitor não deve requerer o depósito, devendo no primeiro momento requerer a citação de todos os possíveis titulares do crédito, para que, após essa decisão, discuta-se o crédito devido.",
      "Vitor requererá o depósito e a citação dos possíveis titulares do crédito para provarem o seu direito.",
      "Vitor requererá o depósito e a citação de Juarez, e, caso posteriormente se entenda não ser ele o titular, fará o chamamento ao processo de Danilo."
    ],
    "certa": 2,
    "porque": "Havendo dúvida sobre quem deva receber, o devedor requer o depósito e a citação dos possíveis titulares do crédito para provarem seu direito (CPC · Art. 547).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 54"
  },
  {
    "id": "real-fgv-oab37-q55",
    "leiId": "cpc",
    "numero": "702",
    "ref": "CPC · Art. 702",
    "area": "Processo",
    "q": "Albieri, com base em prova escrita e sem eficácia de título executivo, afirma ter direito de exigir de Juliana o pagamento de R$ 10.000,00 (dez mil reais). Nesse sentido, Albieri procura você, como advogado(a), para ajuizar Ação Monitória em face de Juliana, exigindo o pagamento de R$ 10.000,00 (dez mil reais). O juiz da causa observou que o direito do autor era evidente e deferiu a expedição de mandado de pagamento, concedendo ao réu prazo de 15 (quinze) dias para o cumprimento. Juliana alega que Albieri pleiteia quantia superior à devida, razão pela qual pretende, por meio de seu advogado, opor embargos à ação monitória. Na qualidade de patrono de Juliana, assinale a opção que apresenta a medida adequada a ser providenciada.",
    "alts": [
      "Juliana poderá opor, nos próprios autos, embargos à ação monitória caso garanta o valor em juízo previamente, bem como, quando alegar que Albieri pleiteia quantia superior à devida, deverá declarar de imediato o valor que entende correto, sem necessidade de apresentar o demonstrativo discriminado e atualizado da dívida.",
      "Se Juliana alegar que Albieri pleiteia quantia superior à devida, não precisa indicar o valor correto da dívida. Além disso, independentemente de prévia segurança do juízo, Juliana pode opor embargos à ação monitória.",
      "Juliana poderá opor, nos próprios autos, embargos à ação monitória caso garanta o valor em juízo previamente, bem como, quando alegar que Albieri pleiteia quantia superior à devida, não precisa indicar o valor correto da dívida.",
      "Juliana poderá opor embargos à ação monitória, independentemente de prévia segurança do juízo, bem como, quando alegar que Albieri pleiteia quantia superior à devida, deverá declarar de imediato o valor que entende correto, apresentando demonstrativo discriminado e atualizado da dívida."
    ],
    "certa": 3,
    "porque": "Os embargos à monitória independem de garantia do juízo e, alegado excesso, o réu deve declarar o valor correto com demonstrativo discriminado e atualizado (CPC · Art. 702).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 55"
  },
  {
    "id": "real-fgv-oab37-q56",
    "leiId": "cpc",
    "numero": "85",
    "ref": "CPC · Art. 85",
    "area": "Processo",
    "q": "Marco Aurélio atuou como advogado em uma ação indenizatória movida em face de uma operadora de plano de saúde que foi condenada a pagar indenização por danos morais de R$ 100.000,00 (cem mil reais) ao seu cliente. Apesar de o processo ter corrido perante juízo cível, a sentença condenatória deixou de fixar honorários de sucumbência em favor de Marco Aurélio, tendo transitado em julgado sem que ele percebesse a omissão. Considerando o caso narrado, assinale a afirmativa correta.",
    "alts": [
      "Após o trânsito em julgado da sentença, Marco Aurélio não poderá pleitear mais a condenação em honorários de sucumbência.",
      "Marco Aurélio poderá ajuizar ação autônoma para definir o valor dos honorários de sucumbência.",
      "Após o trânsito em julgado da sentença, apesar de omissa quanto à condenação em honorários de sucumbência, Marco Aurélio poderá executar somente o valor mínimo de dez por cento sobre o valor da condenação.",
      "Marco Aurélio poderá opor embargos de declaração em face da sentença omissa, pois a matéria de honorários de sucumbência não transita em julgado."
    ],
    "certa": 1,
    "porque": "Omitida a condenação em honorários na sentença transitada em julgado, cabe ação autônoma para sua definição e cobrança (CPC · Art. 85).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 56"
  },
  {
    "id": "real-fgv-oab37-q58",
    "leiId": "codigo-penal",
    "numero": "217-A",
    "ref": "CP · Art. 217-A",
    "area": "Penal",
    "q": "Antônio, de 49 anos, manteve numerosas relações sexuais consensuais com Miriam, à época com 13 anos, que tinha experiência sexual anterior, durante o namoro entre eles. Antônio tinha conhecimento da idade de Miriam. Sobre o caso, assinale a afirmativa correta.",
    "alts": [
      "Antônio cometeu conduta típica, ilícita e culpável.",
      "Antônio cometeu conduta ilícita e culpável, mas não típica.",
      "Antônio cometeu conduta típica e culpável, mas não ilícita.",
      "Antônio cometeu conduta típica e ilícita, mas não culpável."
    ],
    "certa": 0,
    "porque": "Ter conjunção carnal ou praticar ato libidinoso com menor de 14 anos é estupro de vulnerável, ainda que haja consentimento ou experiência sexual anterior (CP · Art. 217-A).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 58"
  },
  {
    "id": "real-fgv-oab37-q59",
    "leiId": "drogas",
    "numero": "40",
    "ref": "Lei 11.343/2006 · Art. 40",
    "area": "Penal",
    "q": "Quinho foi preso em flagrante delito portando 1 quilo de cocaína, ao tentar embarcar em ônibus na rodoviária Novo Rio (no Rio de Janeiro/RJ) que seguiria em direção a São Paulo/SP, onde Quinho pretendia vender tal substância para um comprador local. Ao ser denunciado por tráfico de drogas interestadual (Art. 33 c/c. Art. 40, inciso V, ambos da Lei nº. 11.343/2006), a defesa técnica de Quinho alegou que a hipótese seria de tráfico de drogas simples, pois, em razão da prisão em flagrante delito, o acusado jamais conseguiu efetivamente transpor a fronteira entre os Estados do Rio de Janeiro/RJ e São Paulo/SP. Sobre a incidência da majorante prevista no Art. 40, inciso V, da Lei nº 11.343/2006, assinale a afirmativa correta.",
    "alts": [
      "São imprescindíveis a inequívoca intenção de realizar o tráfico interestadual e a efetiva transposição de fronteiras.",
      "São desnecessárias a inequívoca intenção de realizar o tráfico interestadual e a efetiva transposição de fronteiras.",
      "Basta a inequívoca intenção de realizar o tráfico interestadual, sendo desnecessária a efetiva transposição de fronteiras.",
      "Basta a efetiva transposição de fronteiras, sendo desnecessária a inequívoca intenção de realizar o tráfico interestadual."
    ],
    "certa": 2,
    "porque": "A majorante do tráfico entre Estados exige a inequívoca intenção de realizar o tráfico interestadual, não a efetiva transposição de fronteiras (Lei 11.343/2006 · Art. 40).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 59"
  },
  {
    "id": "real-fgv-oab37-q60",
    "leiId": "codigo-penal",
    "numero": "157",
    "ref": "CP · Art. 157",
    "area": "Penal",
    "q": "Silvio, mediante emprego da ameaça de “esquartejá-la com sua espada”, arrancou o cordão de ouro do pescoço de Ana. Após tal subtração, Silvio foi perseguido por policiais militares, que lograram prendê-lo em flagrante delito e recuperar o bem subtraído da vítima. É correto afirmar que Silvio cometeu crime de",
    "alts": [
      "extorsão tentada.",
      "roubo tentado.",
      "roubo impróprio.",
      "roubo consumado."
    ],
    "certa": 3,
    "porque": "Subtrair bem mediante grave ameaça consuma o roubo, ainda que o agente seja preso em flagrante e o bem recuperado (CP · Art. 157).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 60"
  },
  {
    "id": "real-fgv-oab37-q61",
    "leiId": "codigo-penal",
    "numero": "155",
    "ref": "CP · Art. 155",
    "area": "Penal",
    "q": "Eduardo trabalha como porteiro do condomínio, e possui um primo, de nome Ygor, envolvido em vários crimes. A semelhança entre ambos sempre foi notória. Certa noite, após Eduardo se ausentar da portaria para colocar as lixeiras do prédio na rua, Ygor, aproveitando-se dos traços físicos muito parecidos com os do seu primo, também vestido com um uniforme idêntico, ingressa no edifício e subtrai vários pacotes endereçados aos moradores. Alguns moradores viram a movimentação, mas pensaram que se tratava de Eduardo arrumando e conferindo os pacotes. Baseando-se no caso hipotético, Ygor cometeu",
    "alts": [
      "furto qualificado mediante fraude.",
      "estelionato.",
      "falsa identidade.",
      "furto qualificado por abuso de confiança."
    ],
    "certa": 0,
    "porque": "Subtrair coisa alheia valendo-se de fraude, como se passar pelo porteiro, configura furto qualificado mediante fraude (CP · Art. 155).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 61"
  },
  {
    "id": "real-fgv-oab37-q62",
    "leiId": "codigo-penal",
    "numero": "18",
    "ref": "CP · Art. 18",
    "area": "Penal",
    "q": "Fernanda trabalha como cuidadora de idosos e foi contratada para assistir ao idoso Luís Fernando, de 89 anos, que, não obstante a idade, seguia ativo, caminhando com algum apoio e realizando suas atividades de forma habitual, com relativa independência. Certo dia, Luís Fernando descia as escadas rolantes de um shopping-center, quando a barra de sua calça se prendeu nos degraus, o que levou Luís Fernando a se desequilibrar, e o suporte dado por Fernanda não foi suficiente para impedir a sua queda. O idoso fraturou o fêmur. Preocupada com eventual responsabilização criminal, Fernanda procura aconselhamento. Como advogado(a) de Fernanda, assinale a opção que apresenta sua orientação sobre os fatos e as possíveis consequências.",
    "alts": [
      "Fernanda ocupa a posição de garantidora, devendo ser responsabilizada por delito comissivo por omissão por ter se operado o resultado danoso.",
      "A responsabilização de Fernanda dependeria de comprovação de efetiva negligência, imprudência ou imperícia, sem o que, não será responsabilizada pelo resultado danoso.",
      "Fernanda pode ser responsabilizada por crime omissivo próprio, diante do resultado danoso.",
      "Fernanda incidiu em conduta tipificada no Estatuto do Idoso."
    ],
    "certa": 1,
    "porque": "A responsabilização por resultado culposo depende de prova de negligência, imprudência ou imperícia do agente (CP · Art. 18).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 62"
  },
  {
    "id": "real-fgv-oab37-q64",
    "leiId": "cpp",
    "numero": "310",
    "ref": "CPP · Art. 310",
    "area": "Processo",
    "q": "No dia 10 de julho de 2020, Pedro, primário, é preso em flagrante delito comercializando ecstasy em uma rua do bairro onde mora. Com ele, são apreendidos 50 comprimidos e dinheiro em espécie. Assim, é imediatamente conduzido à delegacia, onde, no mesmo dia, é lavrado auto de prisão em flagrante pela prática do crime descrito no Art. 33, caput, da Lei nº 11.343/06, punido com pena de reclusão de 5 a 15 anos e multa. O laudo toxicológico provisório atesta que a substância consta da lista de substâncias proscritas. Feitas as comunicações devidas, o auto de prisão é remetido ao juízo competente e, desse modo, no dia 11 de julho, passadas 23 horas da prisão, Pedro é apresentado à autoridade judicial. A audiência é realizada sem a presença de órgão do Ministério Público e após entrevistar o preso e ouvir os requerimentos da defesa técnica, o Magistrado homologa a prisão em flagrante, que é convertida em preventiva, sob o fundamento de que existe risco à ordem pública na liberdade do agente, nos termos do Art. 312 do Código de Processo Penal. Assinale a opção que indica a tese de Direito Processual Penal adequada para se questionar a prisão preventiva de Pedro.",
    "alts": [
      "A prisão deve ser relaxada em razão da inobservância do prazo para a realização da audiência de custódia.",
      "A prisão deve ser substituída por medidas cautelares diversas da prisão, já que suficientes para garantia da ordem pública e conveniência da instrução criminal.",
      "A prisão deve ser relaxada, ante a ausência de pedido do Ministério Público, e concedida prisão domiciliar ao acusado para garantia da ordem pública.",
      "A prisão deve ser relaxada, pois o magistrado não poderia, diante da ausência de pedido do Parquet, ter convertido a prisão em flagrante em preventiva de ofício."
    ],
    "certa": 3,
    "porque": "O juiz não pode converter a prisão em flagrante em preventiva de ofício, sem requerimento do Ministério Público ou representação da autoridade policial (CPP · Art. 310).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 64"
  },
  {
    "id": "real-fgv-oab37-q65",
    "leiId": "cpp",
    "numero": "581",
    "ref": "CPP · Art. 581",
    "area": "Processo",
    "q": "Leonardo praticou um crime que, objetivamente, admitia o acordo de não persecução penal (ANPP). Concluída a investigação criminal, e estando presente a justa causa, o Promotor de Justiça se recusou a fazer a proposta de ANPP, por entender que estava demonstrado que a conduta de Leonardo era habitual. Diante da recusa do Promotor de Justiça em propor o ANPP, o Juiz da Comarca de Cascais, acolhendo o requerimento do advogado de Leonardo, remeteu o investigatório ao Ministério Público para se manifestar sobre o tema. O MP apresentou ao Juiz da Vara Criminal da Comarca de Cascais uma proposta de ANPP para ser homologada. O juiz considerou insuficiente a condição de Leonardo pagar como prestação pecuniária a quantia correspondente a 02 (dois) salários-mínimos a uma entidade pública, a ser indicada pelo juízo da execução, devolvendo os autos ao MP para reformular a proposta nesta parte. O MP manteve a proposta nos termos acordados com Leonardo, razão pela qual o Juiz da Vara Criminal de Cascais recusou-se a homologá-la. Sobre a decisão de não homologação da proposta de ANPP, assinale a opção que indica qual o recurso cabível e quem poderá interpô-lo.",
    "alts": [
      "Recurso de agravo previsto na Lei de Execução Penal, haja vista que a prestação pecuniária era destinada a uma entidade pública a ser indicada pelo juízo da execução. O legitimado para interpor esse recurso é Leonardo, haja vista que contra o mesmo seria cobrada a prestação pecuniária junto ao juízo da execução.",
      "Recurso em sentido estrito, considerando se tratar de um ato judicial de natureza declaratória. Estavam legitimados a recorrer o Ministério Público e Leonardo, por terem, ambos, interesse recursal.",
      "Recurso de apelação (residual), por se tratar de uma decisão definitiva. Somente estava legitimado a recorrer o Ministério Público, por ser o autor da proposta, ainda que a ela tenha aderido Leonardo.",
      "Recurso de apelação (residual), por se tratar de uma decisão com força de definitiva, e dela poderia recorrer o Promotor de Justiça com atribuição e Leonardo, por terem, ambos, interesse recursal."
    ],
    "certa": 1,
    "porque": "Da decisão que não homologa a proposta de acordo de não persecução penal cabe recurso em sentido estrito, pelo Ministério Público e pelo investigado (CPP · Art. 581).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 65"
  },
  {
    "id": "real-fgv-oab37-q66",
    "leiId": "cpp",
    "numero": "60",
    "ref": "CPP · Art. 60",
    "area": "Processo",
    "q": "Sérgio propôs uma ação penal privada contra Ana e Letícia por crime de dano (impossibilidade de qualquer medida penal consensual), isto porque as quereladas, dolosamente, quebraram o para-brisa traseiro do seu carro. Finda a instrução criminal restaram comprovadas autoria e materialidade, até mesmo porque, além da prova testemunhal confirmar a imputação contida na queixa-crime, as acusadas confessaram o delito. Em alegações finais orais, Dr. Lúcio, advogado constituído por Sérgio, sem se referir à inicial acusatória, finalizou a sua sustentação apenas pedindo que “fosse feita a melhor justiça.” Você, como advogado(a) das quereladas, alegaria como prejudicial de mérito a extinção da punibilidade",
    "alts": [
      "pelo perdão de Sérgio, pois não se manifestou em alegações finais juntamente com o seu patrono para pedir a condenação.",
      "pela renúncia do querelante, haja vista que o seu advogado não ratificou em alegações finais os termos da acusação articulada na queixa-crime.",
      "pela perempção, porque o advogado constituído por Sérgio, somente pediu em alegações finais que “fosse feita a melhor justiça”, deixando de ratificar a pretensão de que as quereladas fossem condenadas, sequer tendo renovado o pedido de condenação apresentado na queixa-crime.",
      "pela retratação do querelante, pois não se manifestou em alegações finais juntamente com o seu patrono para pedir a condenação das quereladas, ou mesmo ratificar o pedido de condenação apresentado na queixa-crime."
    ],
    "certa": 2,
    "porque": "Deixar de pedir a condenação nas alegações finais da ação penal privada gera perempção e extinção da punibilidade (CPP · Art. 60).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 66"
  },
  {
    "id": "real-fgv-oab37-q67",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Gregório é defensor público no Estado do Rio de Janeiro, cuja Constituição lhe assegura foro por prerrogativa de função no Tribunal de Justiça local. Durante o carnaval, na cidade de Salvador/BA, Gregório por acaso se encontra com seu irmão e inimigo capital Sandro em uma rua erma, durante a dispersão de bloco carnavalesco. Gregório então se aproveita da oportunidade para matar Sandro com golpes de espada. Assinale a opção que indica o foro competente para conhecer e julgar esse crime.",
    "alts": [
      "O Tribunal do Júri da Comarca de Salvador/BA.",
      "O Tribunal de Justiça do Estado da Bahia.",
      "O Tribunal do Júri da Comarca do Rio de Janeiro/RJ.",
      "O Tribunal de Justiça do Estado do Rio de Janeiro."
    ],
    "certa": 0,
    "porque": "Crime doloso contra a vida é julgado pelo Tribunal do Júri do local do fato, ainda que o réu tenha foro por prerrogativa em Constituição estadual (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 67"
  },
  {
    "id": "real-fgv-oab37-q68",
    "leiId": "cpp",
    "numero": "588",
    "ref": "CPP · Art. 588",
    "area": "Processo",
    "q": "Antônio Silva foi denunciado pelo Ministério Público do Estado do Rio de Janeiro pelo crime de tráfico de drogas. Essa denúncia foi rejeitada pelo juízo da 50ª Vara Criminal da Comarca do Rio de Janeiro, por falta de prova mínima da autoria e materialidade (justa causa). O órgão ministerial então interpôs recurso em sentido estrito dessa decisão, já arrazoado. Para evitar a caracterização de uma nulidade processual, é correto afirmar que o juízo deve, em seguida,",
    "alts": [
      "nomear defensor público para apresentar contrarrazões recursais em favor de Antônio.",
      "nomear defensor dativo para apresentar contrarrazões recursais em favor de Antônio.",
      "notificar Antônio para apresentar contrarrazões recursais.",
      "remeter os autos ao Tribunal competente."
    ],
    "certa": 2,
    "porque": "Interposto recurso em sentido estrito contra a rejeição da denúncia, o recorrido deve ser notificado para apresentar contrarrazões (CPP · Art. 588).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 68"
  },
  {
    "id": "real-fgv-oab37-q70",
    "leiId": "clt",
    "numero": "611-A",
    "ref": "CLT · Art. 611-A",
    "area": "Trabalho",
    "q": "Um sindicato de categoria profissional, após ser procurado por uma sociedade empresária e seguir os trâmites legais, pretende assinar com ela um acordo coletivo que, entre outras cláusulas, fixa redução em 20% da jornada e 20% do salário durante 1 ano para todos os empregados. Em relação a esse acordo coletivo, considerando a previsão da CLT, assinale a afirmativa correta.",
    "alts": [
      "O acordo coletivo deverá prever a proteção dos empregados contra dispensa imotivada durante o prazo de vigência do instrumento coletivo.",
      "O acordo coletivo será nulo porque deveria ser pactuado por, no mínimo, 2 anos.",
      "O acordo coletivo será inconstitucional, porque não pode haver redução do salário, haja vista o prejuízo direto que isso causa ao trabalhador.",
      "A redução da jornada e do salário somente seria válida se fosse prevista em convenção coletiva, pois essa previsão é vedada pela CLT no acordo coletivo."
    ],
    "certa": 0,
    "porque": "A convenção ou acordo que reduz jornada e salário deve prever proteção dos empregados contra dispensa imotivada durante sua vigência (CLT · Art. 611-A).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 70"
  },
  {
    "id": "real-fgv-oab37-q72",
    "leiId": "clt",
    "numero": "473",
    "ref": "CLT · Art. 473",
    "area": "Trabalho",
    "q": "Pedro é empregado em uma indústria farmacêutica, atuando como propagandista. Desejoso de lutar por melhores condições para os brasileiros, Pedro se filiou a um partido político e lançou sua candidatura a deputado federal. Em razão disso, Pedro requereu ao empregador uma licença remunerada por 30 dias para poder se dedicar à campanha eleitoral e aumentar suas chances de ser eleito, já informando que, no caso de indeferimento, irá judicializar a questão. Sobre o caso apresentado, sabendo-se que a norma coletiva da categoria de Pedro nada diz a respeito dessa situação, assinale a afirmativa correta.",
    "alts": [
      "Pedro não poderá exigir a interrupção do seu contrato porque não há tal previsão na CLT.",
      "A pretensão de Pedro somente teria cabimento se a campanha fosse para cargo político estadual ou municipal, não prevalecendo se for federal.",
      "O contrato de trabalho de Pedro ficará automaticamente suspenso a partir do lançamento da candidatura.",
      "Pedro poderá ser dispensado por justa causa, pelo fato de concorrer às eleições sem comunicar previamente o empregador."
    ],
    "certa": 0,
    "porque": "As faltas justificadas são as previstas em lei, e a candidatura a cargo eletivo não autoriza licença remunerada para campanha (CLT · Art. 473).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 72"
  },
  {
    "id": "real-fgv-oab37-q73",
    "leiId": "clt",
    "numero": "4",
    "ref": "CLT · Art. 4º",
    "area": "Trabalho",
    "q": "Sabrina era empregada de um grande escritório de contabilidade desde 2021, e sempre chegava ao local de trabalho com 5 minutos de antecedência em relação ao horário contratual para trocar a roupa e colocar o uniforme da sociedade empresária. O empregador permitia que o empregado chegasse uniformizado, mas Sabrina achava melhor trocar a roupa na empresa por questão de segurança. Da mesma forma, após terminar o horário contratual, Sabrina permanecia mais 5 minutos no emprego para tirar o uniforme e colocar a sua roupa pessoal. Sabrina foi dispensada em fevereiro de 2023 e ajuizou reclamação trabalhista postulando 10 minutos diários de horas extras relativas às trocas de roupa. Sobre a hipótese apresentada, diante do que dispõe a CLT, assinale a afirmativa correta.",
    "alts": [
      "Sabrina está correta na postulação e, caso comprovada, ensejará o pagamento de horas extras.",
      "A sociedade empresária deverá pagar metade do período como hora extra, uma vez que o excesso era de 10 minutos diários e o objetivo era a troca de uniforme.",
      "Sabrina terá direito ao pagamento dos 10 minutos diários, mas não do adicional de 50%.",
      "Sabrina está errada, pois esse período não será descontado nem computado como jornada extraordinária."
    ],
    "certa": 3,
    "porque": "A troca de uniforme por escolha do empregado, sem obrigatoriedade de fazê-la na empresa, não é computada na jornada nem como hora extra (CLT · Art. 4º).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 73"
  },
  {
    "id": "real-fgv-oab37-q74",
    "leiId": "clt",
    "numero": "58",
    "ref": "CLT · Art. 58",
    "area": "Trabalho",
    "q": "Rachel foi contratada como empregada em 2019 por uma sociedade empresária fabricante de automóveis. Ocorre que a fábrica fica em um lugar longínquo, não servido por transporte público regular, e por isso a sociedade empresária disponibiliza um ônibus para buscar os empregados pela manhã e deixá-los em casa, ao final da jornada. Raquel gasta diariamente, em média, 50 minutos para chegar ao emprego e outros 50 minutos para retorno. Considerando esses fatos e o que dispõe a CLT, assinale a afirmativa correta.",
    "alts": [
      "Os 50 minutos gastos na ida e os 50 minutos gastos na volta devem ser pagos como horas extras, na condição de hora in itinere.",
      "O tempo despendido pelo empregado desde sua residência até o posto de trabalho e para seu retorno não será computado na jornada de trabalho.",
      "O tempo gasto no transporte deverá ser pago porque será computado na jornada de trabalho, mas sem adicional.",
      "O juiz, no caso concreto, após a análise da geografia do local, deverá decidir se o tempo gasto no transporte deverá, ou não, ser quitado como hora extra."
    ],
    "certa": 1,
    "porque": "O tempo de deslocamento entre residência e trabalho, ainda que em transporte fornecido pelo empregador, não é computado na jornada (CLT · Art. 58).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 74"
  },
  {
    "id": "real-fgv-oab37-q75",
    "leiId": "clt",
    "numero": "59",
    "ref": "CLT · Art. 59",
    "area": "Trabalho",
    "q": "A sociedade empresária Soluções Perfeitas Ltda. pretende implantar banco de horas com compensação das eventuais horas extras cumpridas em até 2 meses e, caso não compensadas, com pagamento ao empregado com adicional legal. Considerando esses fatos e o que dispõe a CLT, assinale a afirmativa correta.",
    "alts": [
      "A instituição do banco de horas depende de norma coletiva para sua validade, porque a compensação será superior a 30 dias.",
      "O banco de horas poderá ser pactuado por acordo individual escrito, porque a compensação será feita em menos de 6 meses.",
      "O banco de horas é proibido por Lei, independentemente do tempo previsto para compensação das horas.",
      "O banco de horas pode ser feito por acordo individual ou coletivo independentemente do tempo para compensação, desde que seja pago o adicional legal para as horas não compensadas."
    ],
    "certa": 1,
    "porque": "O banco de horas com compensação em até seis meses pode ser pactuado por acordo individual escrito (CLT · Art. 59).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 75"
  },
  {
    "id": "real-fgv-oab37-q76",
    "leiId": "clt",
    "numero": "652",
    "ref": "CLT · Art. 652",
    "area": "Trabalho",
    "q": "Pedro, Luzia e Rogério são empregados da sociedade empresária ABC e ajuizaram reclamação trabalhista individual contra ela. Pedro tem 55 anos de idade e postula na sua ação horas extras; Luzia tem 42 anos de idade e em sua ação requer o pagamento de 2 períodos de férias vencidas; Rogério tem 34 anos de idade e, na sua demanda, postula o pagamento dos salários retidos dos últimos 2 meses de trabalho. Em razão do alto salário que os três empregados recebiam, todas as ações tramitam pelo rito ordinário. A respeito dessas reclamações trabalhistas, assinale a opção que indica, de acordo com a CLT, a(as) que terá(ão) preferência na tramitação processual.",
    "alts": [
      "A de Rogério.",
      "A de Luzia.",
      "A de Pedro.",
      "A de Luzia e a de Pedro."
    ],
    "certa": 0,
    "porque": "As reclamações que tenham por objeto pagamento de salário têm preferência de tramitação na Justiça do Trabalho (CLT · Art. 652).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 76"
  },
  {
    "id": "real-fgv-oab37-q77",
    "leiId": "clt",
    "numero": "855-A",
    "ref": "CLT · Art. 855-A",
    "area": "Trabalho",
    "q": "Arthur ajuizou reclamação trabalhista em face de seu ex-empregador - a sociedade empresária Alfa -, e dos 3 sócios dela, valendo-se do incidente de desconsideração da personalidade jurídica (IDPJ) na fase de cognição. Argumentou na petição inicial que assim procedeu para que, em havendo sucesso na pretensão, os sócios já constem do título executivo judicial, o que abreviaria a futura execução. Diante da situação retratada e da previsão contida na CLT, assinale a afirmativa correta.",
    "alts": [
      "O incidente de desconsideração da personalidade jurídica (IDPJ), na Justiça do Trabalho, somente pode ser feito na fase de execução.",
      "O incidente de desconsideração da personalidade jurídica (IDPJ), na seara trabalhista, pode ser feito na fase de conhecimento ou de execução.",
      "O incidente de desconsideração da personalidade jurídica (IDPJ) na fase de conhecimento dependerá da concordância dos sócios.",
      "A opção pelo incidente de desconsideração da personalidade jurídica (IDPJ), por exigência expressa da CLT, deve ter, na fase de conhecimento, sua necessidade provada por documentos."
    ],
    "certa": 1,
    "porque": "O incidente de desconsideração da personalidade jurídica na Justiça do Trabalho pode ser instaurado na fase de conhecimento ou de execução (CLT · Art. 855-A).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 77"
  },
  {
    "id": "real-fgv-oab37-q78",
    "leiId": "clt",
    "numero": "896",
    "ref": "CLT · Art. 896",
    "area": "Trabalho",
    "q": "Natália ajuizou reclamação trabalhista contra o ex-empregador e a ação adotou o rito sumaríssimo. Natália teve procedência parcial do seu pedido, tendo havido recurso do ex-empregador. O TRT local manteve a sentença, mas, na ótica da sociedade empresária, a decisão violou frontalmente uma orientação jurisprudencial (OJ) do TST, daí porque interpôs recurso de revista para tentar revertê-la sob esse fundamento. Diante do fato apresentado e das normas previstas na CLT, assinale a afirmativa correta.",
    "alts": [
      "O recurso de revista não será admitido, porque não houve violação de Súmula do TST, de Súmula vinculante do STF e nem violação direta da Constituição Federal.",
      "O recurso em exame será admitido, porque cabe ao TST manter a autoridade da sua jurisprudência contra decisões que a violem.",
      "O recurso de revista não será admitido, porque ele só tem cabimento para as causas que tramitam pelo procedimento ordinário, o que não é a hipótese.",
      "O recurso de revista, no caso apresentado, sempre será admitido se houver alegação de violação às Súmulas e às orientações jurisprudenciais do TST, bem como violação de Lei Federal."
    ],
    "certa": 0,
    "porque": "No rito sumaríssimo, o recurso de revista só é admitido por contrariedade a súmula do TST ou súmula vinculante do STF, ou violação direta da Constituição (CLT · Art. 896).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 78"
  },
  {
    "id": "real-fgv-oab37-q79",
    "leiId": "clt",
    "numero": "872",
    "ref": "CLT · Art. 872",
    "area": "Trabalho",
    "q": "Foi proferida uma sentença normativa em dissídio coletivo envolvendo os sindicatos de determinada categoria. Na decisão transitada em julgado foi determinada a entrega mensal de ticket refeição e ticket alimentação no valor de R$ 150,00 cada. Ocorre que uma das sociedades empresárias vinculadas ao sindicato da categoria econômica não está cumprindo a sentença normativa, que se encontra em vigor. De acordo com a CLT, para que a cláusula normativa seja observada, o sindicato deve se valer de uma ação",
    "alts": [
      "monitória.",
      "de execução de título extrajudicial.",
      "civil coletiva.",
      "de cumprimento."
    ],
    "certa": 3,
    "porque": "Descumprida sentença normativa, o sindicato ajuíza ação de cumprimento para exigir a observância da cláusula (CLT · Art. 872).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 79"
  },
  {
    "id": "real-fgv-oab37-q80",
    "leiId": "clt",
    "numero": "836",
    "ref": "CLT · Art. 836",
    "area": "Trabalho",
    "q": "Uma sociedade empresária de grande porte, condenada na Justiça do Trabalho, verificando a nulidade de sua citação em uma reclamação trabalhista que se encontra na fase executória, pretende ajuizar ação rescisória. Seus advogados se dedicaram à peça e agora chegou o momento do ajuizamento da ação. Em relação a custas e depósito prévio, de acordo com a CLT, assinale a afirmativa correta.",
    "alts": [
      "Nas ações rescisórias, não há custas no depósito prévio.",
      "A sociedade empresária sujeita-se ao depósito prévio de 20% (vinte por cento) do valor da causa.",
      "Não haverá necessidade de qualquer preparo porque, estando a causa na fase de execução, não cabe ação rescisória.",
      "Devem ser recolhidas custas no importe de 2% sobre o valor da condenação."
    ],
    "certa": 1,
    "porque": "Na ação rescisória trabalhista, exige-se depósito prévio de 20% do valor da causa (CLT · Art. 836).",
    "origem": "real",
    "fonte": "FGV · OAB 37º Exame · Questão 80"
  },
  {
    "id": "real-fgv-oab38-q2",
    "leiId": "estatuto-advocacia",
    "numero": "7",
    "ref": "EAOAB · Art. 7º",
    "area": "Processo",
    "q": "A medida cautelar de busca e apreensão a ser cumprida no escritório do advogado José foi regularmente deferida, por Juízo competente. Considerou o magistrado que havia nos autos indícios de autoria e materialidade da prática de crime por José, juntamente com um cliente seu, de nome Oswaldo. Quanto à situação hipotética narrada, assinale a afirmativa correta.",
    "alts": [
      "É dever do representante da OAB presente ao ato, durante o cumprimento do mandado de busca e apreensão, impedir que documentos referentes a outros processos em face de Oswaldo, não relacionados ao objeto da investigação que ensejou a cautelar, sejam retirados do escritório, exceto se o volume ou natureza dos objetos impedirem o resguardo do sigilo através da cadeia de custódia.",
      "A análise dos documentos apreendidos deve ser feita mediante comunicação prévia ao Conselho Federal da OAB, com antecedência mínima e impreterível de 48 horas.",
      "Caso seja essencial à sua defesa no processo criminal, é admitido que José efetue colaboração premiada em face de Oswaldo, desde que haja confirmação das imputações por outros meios de prova.",
      "É direito de José estar presente na ocasião designada para análise do conteúdo dos documentos apreendidos, quando do cumprimento do mandado de busca e apreensão."
    ],
    "certa": 3,
    "porque": "O advogado investigado tem direito de estar presente na análise do conteúdo dos documentos apreendidos em seu escritório (EAOAB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 2"
  },
  {
    "id": "real-fgv-oab38-q4",
    "leiId": "estatuto-advocacia",
    "numero": "7-A",
    "ref": "EAOAB · Art. 7º-A",
    "area": "Processo",
    "q": "Maria, advogada regularmente inscrita na OAB, encontra-se gestante. Em razão de sua condição, Maria tem direitos específicos previstos no Estatuto da Advocacia e da OAB. Assinale a opção que apresenta, corretamente um desses direitos.",
    "alts": [
      "Durante a gravidez, ela terá direito a uma vaga garantida nas garagens dos fóruns de todos os tribunais.",
      "Durante a gravidez ela terá preferência na realização das audiências a serem realizadas no dia, independentemente de comprovação de sua condição.",
      "Após dar à luz, ela terá direito à suspensão dos prazos processuais por 60 (sessenta) dias, contados a partir da data do parto, se for a única patrona da causa.",
      "Após dar à luz, ela terá preferência na ordem das sustentações orais, mediante comprovação de sua condição, pelo período de 90 (noventa) dias, contados a partir da data do parto."
    ],
    "certa": 0,
    "porque": "A advogada gestante tem direito a vaga reservada nas garagens dos fóruns dos tribunais (EAOAB · Art. 7º-A).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 4"
  },
  {
    "id": "real-fgv-oab38-q5",
    "leiId": "estatuto-advocacia",
    "numero": "11",
    "ref": "EAOAB · Art. 11",
    "area": "Processo",
    "q": "Lucas, estagiário de Direito, descobre que Patrícia, advogada que o supervisiona, teve sua inscrição na OAB cancelada. Na intenção de auxiliar Patrícia a restabelecer o exercício da advocacia, Lucas passa a estudar a legislação que disciplina o tema. Sobre o cancelamento da inscrição, Lucas concluiu, corretamente, que",
    "alts": [
      "deve ter motivo justificado, caso seja solicitada pelo profissional.",
      "a aplicação de penalidade de exclusão impossibilita um novo pedido de inscrição.",
      "deve ser promovido, de ofício, pelo conselho competente, caso decorra do exercício de atividade incompatível com a advocacia.",
      "será restaurado o número cancelado, caso seja feito um novo pedido de inscrição."
    ],
    "certa": 2,
    "porque": "O cancelamento da inscrição é promovido de ofício pelo conselho competente quando decorre de atividade incompatível com a advocacia (EAOAB · Art. 11).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 5"
  },
  {
    "id": "real-fgv-oab38-q7",
    "leiId": "estatuto-advocacia",
    "numero": "12",
    "ref": "EAOAB · Art. 12",
    "area": "Processo",
    "q": "O advogado Alex encontra-se licenciado junto à OAB. Assinale a opção que, corretamente, apresenta uma causa para o licenciamento de Alex.",
    "alts": [
      "O requerimento de licenciamento, independentemente de motivação, formulado por Alex.",
      "O fato de Alex passar a sofrer de doença física incurável.",
      "O exercício por Alex, de forma definitiva, de atividade incompatível com a advocacia.",
      "O fato de Alex passar a sofrer de doença mental curável."
    ],
    "certa": 3,
    "porque": "O licenciamento do advogado ocorre, entre outras hipóteses, por doença mental considerada curável (EAOAB · Art. 12).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 7"
  },
  {
    "id": "real-fgv-oab38-q8",
    "leiId": "estatuto-advocacia",
    "numero": "70",
    "ref": "EAOAB · Art. 70",
    "area": "Processo",
    "q": "Marcelo, advogado, é acusado de usar atestado médico falso para libertar seu cliente da prisão. O fato alcança grande repercussão, a ponto de um jornal local publicar matéria em que afirma que Marcelo deve ser suspenso preventivamente pela OAB, até que se conclua a apuração disciplinar da conduta. Sobre esse tema, assinale a afirmativa correta.",
    "alts": [
      "Cabe ao Tribunal de Ética e Disciplina do Conselho Seccional perante o qual a infração tenha ocorrido, suspendê-lo preventivamente.",
      "A suspensão preventiva pressupõe a demonstração de que o fato tenha gerado repercussão prejudicial à dignidade da advocacia.",
      "Antes de aplicada a suspensão preventiva, o acusado deve ser ouvido em sessão especial, salvo se não for possível notificá-lo para comparecer.",
      "Caso aplicada a suspensão preventiva, o processo disciplinar deve ser concluído no prazo máximo de sessenta dias."
    ],
    "certa": 1,
    "porque": "A suspensão preventiva do advogado pressupõe repercussão prejudicial à dignidade da advocacia (EAOAB · Art. 70).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 8"
  },
  {
    "id": "real-fgv-oab38-q11",
    "leiId": "constituicao-federal",
    "numero": "136",
    "ref": "CF/88 · Art. 136",
    "area": "Constitucional",
    "q": "O Presidente da República Federativa do Brasil, após ouvir os Conselhos da República e de Defesa Nacional, decretou estado de defesa em parte da Região Centro-Oeste do país, que fora atingida por calamidade natural de grandes proporções. O Congresso Nacional, 12 horas após a veiculação do decreto presidencial, tomou ciência da justificativa que levou o Presidente a decretar o estado de defesa. Sobre a hipótese, segundo o sistema jurídico-constitucional brasileiro, assinale a afirmativa correta.",
    "alts": [
      "O procedimento apresenta uma inconstitucionalidade formal, pois a decretação do estado de defesa exige aprovação prévia das razões do ato pelo Congresso Nacional.",
      "O decreto presidencial encontra-se formalmente correto, pois, diferentemente do estado de sítio, o estado de defesa dispensa qualquer manifestação, prévia ou a posteriori, do Congresso Nacional.",
      "O ato de decretação somente poderia passar a vigorar na região apontada após prévia normatização por meio de decreto legislativo elaborado exclusivamente pelo Congresso Nacional.",
      "O procedimento utilizado pelo Presidente da República converge com aquele que é constitucionalmente exigido, já que a decretação do estado de defesa não exige aprovação prévia do Congresso Nacional."
    ],
    "certa": 3,
    "porque": "O estado de defesa é decretado pelo Presidente da República, ouvidos os Conselhos da República e de Defesa Nacional, sem aprovação prévia do Congresso (CF/88 · Art. 136).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 11"
  },
  {
    "id": "real-fgv-oab38-q12",
    "leiId": "constituicao-federal",
    "numero": "34",
    "ref": "CF/88 · Art. 34",
    "area": "Constitucional",
    "q": "Com grande adesão da população, o prefeito do Município Delta, situado no Estado-membro Alfa, declarou a independência do território municipal, criando um novo país. Assustado com a rapidez do processo, o Presidente da República, após ouvir o Conselho de Defesa Nacional, sem perda de tempo, decidiu decretar a intervenção federal no Município. Ato contínuo, submeteu o decreto ao Congresso Nacional, que o aprovou, também de forma célere, por unanimidade. Sobre o decreto interventivo federal, segundo o sistema jurídico-constitucional brasileiro, assinale a afirmativa correta.",
    "alts": [
      "A Constituição da República de 1988 veda, de forma cabal, o direito de secessão, sendo o decreto constitucional.",
      "O ato de insurreição traz consigo grave comprometimento à ordem pública, o que aponta para a constitucionalidade do decreto.",
      "Como Delta está situado em um Estado-membro, não há previsão constitucional para a decretação de intervenção federal.",
      "O fato de a decisão presidencial não ter sido antecedida de requisição pelo Supremo Tribunal Federal indica a invalidade do decreto."
    ],
    "certa": 2,
    "porque": "A intervenção federal só cabe em Estado ou no Distrito Federal, não havendo previsão para intervir em município (CF/88 · Art. 34).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 12"
  },
  {
    "id": "real-fgv-oab38-q13",
    "leiId": "constituicao-federal",
    "numero": "208",
    "ref": "CF/88 · Art. 208",
    "area": "Constitucional",
    "q": "Preocupado com a qualidade da educação básica ofertada pela rede de ensino municipal do Município Teta, o prefeito da cidade pretende apresentar projeto de lei à Câmara Municipal, no qual uma série de melhorias está prevista. No entanto, ciente da ausência de recursos orçamentários e financeiros para efetivar o que está previsto no projeto, o Prefeito levantou a hipótese de criar uma taxa de serviço, que seria paga por aqueles que viessem a se utilizar dos serviços municipais de educação básica (ensinos fundamental e médio) em seus estabelecimentos oficiais. Antes de enviar o projeto de lei, o Prefeito consultou sua assessoria sobre a conformidade constitucional do projeto, sendo-lhe corretamente informado que a cobrança da referida taxa",
    "alts": [
      "caracterizaria efetiva violação à ordem constitucional, posto ser o acesso gratuito à educação básica um direito subjetivo de todos.",
      "poderia ser exigida, contanto que o valor cobrado como contraprestação pelo serviço de educação não afrontasse o princípio da proporcionalidade.",
      "apenas poderia ser exigida daqueles que não conseguissem comprovar, nos termos legalmente estabelecidos, a hipossuficiência econômica.",
      "poderia ser exigida dos estudantes do ensino médio, mas não dos estudantes do ensino fundamental, aos quais a ordem constitucional assegura a gratuidade."
    ],
    "certa": 0,
    "porque": "A educação básica obrigatória e gratuita é direito público subjetivo, não podendo ser cobrada taxa pelo ensino em escola pública (CF/88 · Art. 208).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 13"
  },
  {
    "id": "real-fgv-oab38-q14",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "A Lei nº YYY do Município Alfa revogou o adicional por tempo de serviços (ATS), abolindo-o por inteiro com efeitos retroativos absolutos. Além disso, estabeleceu as regras para que os servidores não só deixassem de receber o referido adicional, como também para que devolvessem todas as quantias por eles recebidas a título de ATS. A medida foi justificada sob o argumento de que haveria significativa economia das despesas públicas e, por isso, seria possível o aumento nos investimentos em saúde e em educação. Os servidores, por sua vez, alegaram clara violação ao direito adquirido e ao ato jurídico perfeito em relação à determinação de devolução dos valores já recebidos. Sobre a questão em discussão, segundo o sistema jurídico-constitucional, assinale a afirmativa correta.",
    "alts": [
      "A Lei nº YYY apresenta indiscutível interesse público, portanto, a retroatividade absoluta é válida, encontrando-se de acordo com o que determina o sistema jurídico-constitucional.",
      "A garantia ao direito adquirido não se aplica às normas municipais, que podem, por razões econômicas, produzir efeitos retroativos.",
      "A retroatividade absoluta da Lei nº YYY fere o texto constitucional, pois afeta situações já constituídas e exauridas em momento pretérito.",
      "O direito adquirido, por determinação constitucional expressa, pode ser desconsiderado nas situações em que o seu reconhecimento inviabilize políticas públicas nas áreas de educação e saúde."
    ],
    "certa": 2,
    "porque": "A lei não prejudicará o direito adquirido, o ato jurídico perfeito e a coisa julgada, vedada a retroatividade absoluta (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 14"
  },
  {
    "id": "real-fgv-oab38-q15",
    "leiId": "constituicao-federal",
    "numero": "102",
    "ref": "CF/88 · Art. 102",
    "area": "Constitucional",
    "q": "O Procurador-Geral da República, preocupado com o grande número de decisões judiciais divergentes, em âmbito nacional, referentes à possível inconstitucionalidade da Lei Federal nº XX/2021, ajuizou, perante o Supremo Tribunal Federal (STF), uma Ação Declaratória de Constitucionalidade (ADC) visando a elidir a controvérsia judicial. Em março de 2022, no julgamento do mérito, o STF decidiu pela improcedência da ADC referente à Lei Federal nº XX/2021. No entanto, você, na qualidade de advogado(a) de uma determinada causa, deparou-se com a seguinte situação: em desfavor do seu cliente, o Tribunal Regional Federal (TRF) competente, mantendo decisão proferida pelo Juiz Federal responsável pelo caso, deu aplicação à Lei Federal nº XX/21 que já fora objeto de ADC, apreciada pelo STF em março de 2022. Diante de tal contexto, assinale a opção que apresenta a medida judicial a ser utilizada para preservar, de forma eficiente e célere, o interesse do seu cliente na causa.",
    "alts": [
      "Formular representação ao Procurador-Geral da República, para que seja deflagrado um novo processo objetivo perante o STF para retirar a Lei Federal nº XX/21 do mundo jurídico.",
      "Interpor recurso especial perante o STF, com fundamento em violação de dispositivo constitucional.",
      "Ajuizar reclamação perante o STF em relação à decisão proferida pelo TRF.",
      "Formular representação ao Conselho Nacional de Justiça (CNJ), para que seja deflagrado um processo administrativo disciplinar contra os magistrados do TRF."
    ],
    "certa": 2,
    "porque": "Descumprida decisão do STF em controle concentrado, cabe reclamação perante o próprio STF para preservar sua autoridade (CF/88 · Art. 102).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 15"
  },
  {
    "id": "real-fgv-oab38-q16",
    "leiId": "constituicao-federal",
    "numero": "27",
    "ref": "CF/88 · Art. 27",
    "area": "Constitucional",
    "q": "José foi eleito deputado estadual por determinado Estado da Federação. Uma semana após a sua posse e fora do recinto da Assembleia Legislativa do seu respectivo Estado, o deputado encontra João, candidato não eleito e seu principal opositor durante a campanha eleitoral, vindo a agredi-lo, causando-lhe lesões corporais gravíssimas, cuja persecução em juízo é iniciada mediante denúncia oferecida pelo Ministério Público. Diante de tal contexto, levando em consideração as imunidades do parlamentar estadual, de acordo com o Direito Constitucional brasileiro, assinale a opção correta.",
    "alts": [
      "Em relação à imunidade formal de processo, recebida a denúncia oferecida contra o deputado estadual José, por crime cometido após a posse, a Casa legislativa a que pertence o parlamentar denunciado poderá apenas sustar a tramitação da ação penal.",
      "Por gozar da mesma imunidade material (inviolabilidade parlamentar) de deputados federais e senadores, o deputado estadual José não poderá ser responsabilizado por qualquer tipo de crime praticado durante o seu mandato eletivo.",
      "Em relação à imunidade formal de processo, o deputado estadual José está sujeito a julgamento judicial pelo crime comum cometido, desde que a análise da denúncia oferecida contra ele seja autorizada pela respectiva casa legislativa.",
      "Por não possuir as mesmas imunidades formais de deputados federais e senadores, mas apenas a imunidade material relativa aos atos praticados em razão do seu mandato, o deputado estadual José será julgado pelo crime comum cometido, não sendo possível que seja sustada a tramitação da ação penal."
    ],
    "certa": 0,
    "porque": "Aos deputados estaduais aplicam-se as regras de imunidade dos congressistas, podendo a Casa sustar a tramitação da ação penal por crime posterior à posse (CF/88 · Art. 27).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 16"
  },
  {
    "id": "real-fgv-oab38-q19",
    "leiId": "constituicao-federal",
    "numero": "17",
    "ref": "CF/88 · Art. 17",
    "area": "Constitucional",
    "q": "No ano anterior à realização de eleições para cargos eletivos federais e estaduais, os dirigentes dos partidos políticos Alfa e Gama iniciaram tratativas para se aliançarem, tanto nas eleições majoritárias como nas proporcionais, mas havia dúvida em relação ao modelo a ser utilizado. Após consultarem a legislação de regência, concluíram corretamente que deveriam formar",
    "alts": [
      "coligação, que se extinguirá ao fim do prazo para o ajuizamento da ação de impugnação de mandato eletivo.",
      "gestão colegiada, somente utilizada nas eleições proporcionais, que deve perdurar até o fim do prazo do mandato eletivo obtido.",
      "ajuntamento partidário, que se extinguirá após a diplomação dos eleitos.",
      "federação, sendo que os partidos devem permanecer filiados por no mínimo quatro anos, contados da data do respectivo ingresso."
    ],
    "certa": 3,
    "porque": "Os partidos podem formar federação, devendo permanecer filiados por no mínimo quatro anos do ingresso (CF/88 · Art. 17).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 19"
  },
  {
    "id": "real-fgv-oab38-q21",
    "leiId": "lindb",
    "numero": "10",
    "ref": "LINDB · Art. 10",
    "area": "Civil",
    "q": "O cidadão francês Pierre Renoir, residente e domiciliado em Portugal, foi casado com uma espanhola, com quem teve dois filhos nascidos na Alemanha. Pierre faleceu em 2022 e deixou como herança um apartamento no Brasil, onde viveu durante a fase universitária. Nesta hipótese, à sucessão do bem será aplicada a lei",
    "alts": [
      "francesa.",
      "portuguesa.",
      "brasileira.",
      "alemã."
    ],
    "certa": 1,
    "porque": "A sucessão por morte obedece à lei do país em que domiciliado o defunto, qualquer que seja a natureza e a situação dos bens (LINDB · Art. 10).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 21"
  },
  {
    "id": "real-fgv-oab38-q23",
    "leiId": "constituicao-federal",
    "numero": "165",
    "ref": "CF/88 · Art. 165",
    "area": "Constitucional",
    "q": "O Presidente da República está elaborando projeto de lei que estabelece, de forma regionalizada, as diretrizes, objetivos e metas da Administração Pública federal para as despesas de capital e outras delas decorrentes e para as relativas aos programas de duração continuada. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "A matéria tratada em tal projeto de lei objetiva instituir a Lei de Diretrizes Orçamentárias, a qual deve ser aprovada por quórum de maioria simples no Congresso Nacional.",
      "Tal projeto versa sobre a Lei de Diretrizes Orçamentárias e se submete à reserva de lei complementar.",
      "Embora institua o Plano Plurianual, tal projeto de lei necessita ser aprovado por quórum de maioria absoluta no Congresso Nacional.",
      "Trata-se de projeto de lei que institui o Plano Plurianual, a ser veiculado por meio de lei ordinária."
    ],
    "certa": 3,
    "porque": "O plano plurianual, que estabelece diretrizes, objetivos e metas da administração federal, é instituído por lei ordinária de iniciativa do Executivo (CF/88 · Art. 165).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 23"
  },
  {
    "id": "real-fgv-oab38-q24",
    "leiId": "constituicao-federal",
    "numero": "100",
    "ref": "CF/88 · Art. 100",
    "area": "Constitucional",
    "q": "João ganhou uma ação movida em face do Estado Gama, na qual este foi condenado a pagar o equivalente a 30 salários mínimos a título de danos morais pelo uso indevido de sua imagem em uma publicidade institucional do governo estadual. A ação transitou em julgado em 15 de julho de 2022. Seu advogado verifica que não há legislação específica estadual acerca de prazos e limites de valores sobre pagamentos pela Fazenda Pública em caso de condenação judicial. Diante desse cenário, e à luz da Constituição Federal de 1988, João receberá o valor a que tem direito",
    "alts": [
      "por meio de precatório alimentar, que tem prioridade em relação aos demais, dentro do próprio ano do trânsito em julgado.",
      "por meio de Requisição de Pequeno Valor (RPV).",
      "por meio de precatório comum, a ser pago no ano seguinte ao do trânsito em julgado da condenação judicial.",
      "em dinheiro, no prazo máximo de 15 (quinze) dias contados da intimação da Fazenda Pública do trânsito em julgado da ação, através de transferência bancária entre a instituição financeira que administra o tesouro estadual e o banco em que João tem sua conta."
    ],
    "certa": 1,
    "porque": "Sem lei estadual específica, as obrigações de pequeno valor da Fazenda estadual, até 30 salários mínimos, são pagas por requisição de pequeno valor (CF/88 · Art. 100).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 24"
  },
  {
    "id": "real-fgv-oab38-q25",
    "leiId": "ctn",
    "numero": "161",
    "ref": "CTN · Art. 161",
    "area": "Tributário",
    "q": "A Sociedade Empresária Aguardente 100% Ltda., fabricante de bebidas destiladas, por meio de sua advogada Sophia, protocolou perante a Secretaria Especial da Receita Federal do Brasil, ainda dentro do prazo legal para pagamento, consulta referente à necessidade de recolhimento de Imposto sobre Produtos Industrializados (IPI) acerca de operação específica por ela desempenhada. Escoado o prazo original para pagamento e ainda não decidida a consulta, à luz do Código Tributário Nacional (CTN) assinale a afirmativa correta.",
    "alts": [
      "Aguardente 100% Ltda. poderá ter cobrados contra si juros de mora que correm mesmo na pendência da consulta tributária.",
      "Por ocasião da decisão final da consulta, o Fisco federal poderá impor multa tributária caso a solução de consulta seja contrária aos interesses de Aguardente 100% Ltda.",
      "A obrigação tributária a ser cumprida por Aguardente 100% Ltda., por ter sido objeto de consulta, não poderá ser acrescida de juros de mora e nem poderá ser imposta multa tributária à empresa.",
      "Podem ser aplicadas contra Aguardente 100% Ltda. medidas de garantia previstas no CTN ou em lei tributária na pendência da consulta tributária."
    ],
    "certa": 2,
    "porque": "Formulada consulta dentro do prazo de pagamento, não correm juros de mora nem se impõe multa enquanto pendente a decisão (CTN · Art. 161).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 25"
  },
  {
    "id": "real-fgv-oab38-q26",
    "leiId": "constituicao-federal",
    "numero": "153",
    "ref": "CF/88 · Art. 153",
    "area": "Tributário",
    "q": "A Sociedade Empresária ABC Ltda. adquiriu no exterior um lote de dez mil unidades de um determinado perfume francês. Antes da chegada das mercadorias ao porto, foi publicado no Diário Oficial da União, em 20/04/2023, um decreto editado pelo Poder Executivo Federal majorando imediatamente a alíquota do Imposto sobre a Importação de perfumes de 20% para 30%, prevendo expressamente sua vigência e produção de efeitos a partir da data de sua publicação. Em 30/04/2023, as mercadorias finalmente chegam ao porto no Brasil, devendo agora a empresa realizar o desembaraço aduaneiro. Preocupada com possível prejuízo decorrente do aumento inesperado do custo da mercadoria devido à elevação do imposto de importação, a sociedade empresária procura você, como advogado(a), indagando sobre a validade daquele decreto. Diante deste cenário, assinale a afirmativa correta.",
    "alts": [
      "A elevação desta alíquota por decreto violou o princípio da legalidade tributária.",
      "O prazo previsto para produção de efeitos da elevação de alíquota violou o princípio da anterioridade tributária nonagesimal.",
      "Embora tal imposto seja classificado como extrafiscal, deve obediência ao princípio da anterioridade tributária anual.",
      "A majoração dessa alíquota e a sua produção de efeitos imediata são válidas."
    ],
    "certa": 3,
    "porque": "A alíquota do imposto de importação pode ser alterada por decreto do Executivo, com efeitos imediatos, sem anterioridade (CF/88 · Art. 153).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 26"
  },
  {
    "id": "real-fgv-oab38-q27",
    "leiId": "ctn",
    "numero": "97",
    "ref": "CTN · Art. 97",
    "area": "Tributário",
    "q": "Em dezembro de 2022, um decreto do prefeito do Município Alfa atualizou o valor do Imposto Predial e Territorial Urbano (IPTU), a contar de 1º de janeiro de 2023, atendo-se à aplicação de índice oficial de atualização monetária. Além disso, neste mesmo decreto, acompanhado da estimativa de impacto orçamentário e financeiro, estabeleceu-se, também a contar de 1º de janeiro de 2023, a isenção do IPTU para os imóveis localizados no Centro da cidade que fossem destinados exclusivamente para moradia, visando a diversificar a ocupação naquele local e dar efetividade ao princípio da função social da propriedade. Diante deste cenário, assinale a afirmativa correta.",
    "alts": [
      "Tal decreto poderia ser usado apenas para atualizar o valor do IPTU.",
      "A concessão de tal isenção, por ter base na função social da propriedade, poderia ser feita por meio de decreto.",
      "Embora possa ser usado tanto para a atualização deste valor do IPTU como para a concessão deste tipo de isenção, tal decreto violou o princípio da anterioridade tributária nonagesimal.",
      "Este decreto não é instrumento normativo hábil seja para a atualização deste valor do IPTU, seja para a concessão deste tipo de isenção."
    ],
    "certa": 0,
    "porque": "Decreto pode apenas atualizar monetariamente o IPTU; a concessão de isenção exige lei (CTN · Art. 97).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 27"
  },
  {
    "id": "real-fgv-oab38-q28",
    "leiId": "constituicao-federal",
    "numero": "149",
    "ref": "CF/88 · Art. 149",
    "area": "Tributário",
    "q": "O Estado Alfa alterou, por meio de lei, a contribuição social para custeio do regime próprio de previdência social, cobrada dos seus servidores ativos, dos aposentados e dos pensionistas. José e Márcio são servidores públicos do mesmo órgão estadual, ganhando cada um, respectivamente, a remuneração mensal de 15 mil reais e 10 mil reais. José, ao notar que a alíquota incidente sobre sua remuneração era de 16,5%, ao passo que para Márcio a alíquota era de 14,5%, ficou indignado e, em relação a essa situação diferenciada, resolve contratar você, como advogado(a), para um eventual questionamento judicial. A respeito da posição de José, assinale a afirmativa correta.",
    "alts": [
      "Nenhum tributo incidente sobre a renda ou proventos poderá ter alíquotas progressivas, sob pena de violar a capacidade contributiva.",
      "É vedada a adoção de alíquotas progressivas para esta espécie de contribuição social, em respeito ao princípio da capacidade contributiva.",
      "A progressividade tributária deve ser obrigatoriamente adotada para todos os tributos estaduais, nos termos da CRFB/88, garantindo-se efetividade ao princípio da capacidade contributiva.",
      "Esta espécie de contribuição social poderá ter alíquotas progressivas de acordo com o valor da base de contribuição."
    ],
    "certa": 3,
    "porque": "As contribuições dos servidores para o regime próprio de previdência podem ter alíquotas progressivas conforme a base de contribuição (CF/88 · Art. 149).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 28"
  },
  {
    "id": "real-fgv-oab38-q29",
    "leiId": "ctn",
    "numero": "108",
    "ref": "CTN · Art. 108",
    "area": "Tributário",
    "q": "O Governador do Estado Alfa, diante da grande quantidade de bicicletas elétricas circulando em seu território, e visando aumentar a arrecadação, oficiou à sua Secretaria da Fazenda para adotar alguma forma de cobrança quanto a tais veículos. Esta, por sua vez, orientou seus fiscais a cobrar o Imposto sobre Propriedade de Veículos Automotores (IPVA), aplicando a incidência deste imposto, por analogia, às bicicletas elétricas, ainda que não classificadas como veículos automotores propriamente ditos pela legislação de trânsito pertinente. O sindicato dos lojistas do setor o(a) consulta, como advogado(a), a respeito desta incidência. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "É válida a exigência deste imposto, uma vez que as bicicletas elétricas se enquadram no conceito de veículo automotor por analogia.",
      "Está dentro da competência estadual a tributação sobre a propriedade de bicicletas elétricas.",
      "Tal tributação por analogia envolvendo bicicletas elétricas é vedada no ordenamento jurídico nacional.",
      "A exigência deste imposto sobre bicicletas elétricas dependeria da edição de um decreto, cuja competência é privativa do Governador."
    ],
    "certa": 2,
    "porque": "O emprego da analogia não pode resultar na exigência de tributo não previsto em lei, como IPVA sobre bicicleta elétrica (CTN · Art. 108).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 29"
  },
  {
    "id": "real-fgv-oab38-q30",
    "leiId": "licitacoes",
    "numero": "32",
    "ref": "Lei 14.133/2021 · Art. 32",
    "area": "Administrativo",
    "q": "O pequeno Município Alfa, situado no interior do Estado Beta, enfrenta grave problema de abastecimento de água potável, pois não há fornecimento de água encanada para determinada região da cidade, por dificuldades técnicas. Visando à resolução para a questão juntamente com a iniciativa privada, o Município Alfa pretende, mediante licitação, contratar objeto que envolva inovação tecnológica ou técnica, sendo imprescindível a adaptação de soluções disponíveis no mercado. Atualmente, verifica-se a impossibilidade de as especificações técnicas serem definidas com precisão suficiente pela Administração, razão pela qual é preciso o prévio debate com o setor privado, para se definirem e se identificarem os meios e as alternativas que possam satisfazer as necessidades da administração municipal. Ao tomar conhecimento de que o Município Alfa pretende realizar licitação nas condições narradas, com o intuito de desenvolver uma ou mais alternativas capazes de atender às suas necessidades da forma mais adequada, dada a complexidade da questão local de abastecimento de água, a sociedade empresária Delta se interessou em participar do certame. Como advogado(a) da sociedade empresária, você informou à diretoria que, de acordo com a nova Lei de Licitações (Lei nº 14.133/21), a modalidade de licitação mais adequada diante da realidade fática descrita, é o(a)",
    "alts": [
      "concorrência, que é mais abrangente, seja do ponto de vista do valor do contrato, seja por contemplar variados objetos.",
      "leilão, em que serão admitidos como licitantes todos os interessados que preencherem os requisitos objetivos estabelecidos.",
      "concurso, no qual o poder público municipal não poderá revelar a outros licitantes as soluções técnicas propostas por um concorrente.",
      "diálogo competitivo, em que os licitantes devem apresentar proposta final após o encerramento dos diálogos."
    ],
    "certa": 3,
    "porque": "Quando a Administração precisa dialogar com licitantes para definir a solução técnica, a modalidade adequada é o diálogo competitivo (Lei 14.133/2021 · Art. 32).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 30"
  },
  {
    "id": "real-fgv-oab38-q32",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Administrativo",
    "q": "Ariquemes é servidor público federal e vem cumprindo diligentemente com as obrigações estabelecidas em lei para obter sua progressão funcional e assim aumentar sua remuneração. Os critérios para tanto estão estabelecidos em lei, são de caráter objetivo, mediante pontuação a ser adquirida pelo servidor, sendo certo que o provimento derivado em questão é ato vinculado. O mencionado servidor acredita ter cumprido todos os requisitos estabelecidos na aludida lei, mas foi surpreendido com o indeferimento de sua progressão, sob o fundamento de que não alcançou a pontuação necessária. Em razão disso, com fulcro na Lei nº 12.527/11, Ariquemes pleiteou acesso às informações que levaram a tal conclusão da Administração, que considera flagrantemente equivocada. Contudo, o fornecimento dos dados foi negado sob o fundamento de que não há interesse público na respectiva divulgação. Diante dessa situação hipotética, assinale a afirmativa correta.",
    "alts": [
      "O preenchimento dos requisitos previstos em lei não confere a Ariquemes o direito subjetivo à progressão almejada.",
      "As informações pleiteadas constituem atos internos da Administração e, portanto, são informação reservada, protegida por sigilo.",
      "O fornecimento dos dados pessoais pretendido por Ariquemes submete-se à discricionariedade da Administração, que atuou nos limites da lei.",
      "Ariquemes tem direito ao acesso a tais dados, considerando que este direito compreende as atividades exercidas pelos órgãos, inclusive as relativas a sua organização e serviços."
    ],
    "certa": 3,
    "porque": "Todos têm direito a receber dos órgãos públicos informações de seu interesse particular, como os dados que embasaram o indeferimento de sua progressão (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 32"
  },
  {
    "id": "real-fgv-oab38-q33",
    "leiId": "improbidade",
    "numero": "11",
    "ref": "Lei 8.429/1992 · Art. 11",
    "area": "Administrativo",
    "q": "No ano corrente, o Ministério Público ajuizou duas ações por improbidade administrativa distintas, uma em desfavor de Carlos, prefeito do Município Alfa, e, outra, em desfavor de Bruno, servidor do Município Beta. Ambas as ações buscavam a aplicação de penalidade pela prática de atos de improbidade que violam princípios da Administração Pública, com a descrição objetiva dos fatos exigida em lei e apontando a lesividade relevante ao bem jurídico tutelado. A primeira tem fundamento na negativa, pelo próprio prefeito, de publicidade aos atos oficiais, que não estavam protegidos por sigilo. A segunda ação foi proposta porque Bruno nomeou sua esposa para cargo administrativo em comissão a ele subordinado, no qual ela vinha laborando com afinco. Diante dessa situação hipotética, considerando a atual redação da Lei nº 8.429/92, assinale a afirmativa correta.",
    "alts": [
      "Revela-se pertinente o ajuizamento de ambas as ações, sendo imprescindível, em cada caso, a demonstração de dolo, bem como de que a conduta funcional de cada agente público tinha o fim de obter proveito ou benefício indevido para si ou para outra pessoa ou entidade.",
      "A ação ajuizada em desfavor de Carlos é pertinente, mas aquela em desfavor de Bruno não, considerando que, apesar de o nepotismo ser vedado pelo ordenamento, não há previsão no sentido de que sua prática caracteriza ato de improbidade administrativa.",
      "Apenas é pertinente a ação ajuizada em desfavor de Bruno, na medida em que a negativa de publicidade aos atos oficiais por Carlos não constitui uma ilegalidade passível de caracterizar ato de improbidade administrativa.",
      "Ambas as ações são despropositadas, pois, além da lesividade relevante ao bem jurídico tutelado, é imprescindível o reconhecimento de danos ao erário para a caracterização da improbidade administrativa, o que não ocorreu em nenhum dos casos."
    ],
    "certa": 0,
    "porque": "Negar publicidade a atos oficiais e nomear parente para cargo em comissão subordinado são atos de improbidade contra princípios, exigidos dolo e fim de proveito indevido (Lei 8.429/1992 · Art. 11).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 33"
  },
  {
    "id": "real-fgv-oab38-q34",
    "leiId": "processo-adm",
    "numero": "15",
    "ref": "Lei 9.784/1999 · Art. 15",
    "area": "Administrativo",
    "q": "Josias e Januário são servidores públicos federais de alta hierarquia e estavam conversando sobre os problemas inerentes ao exercício de suas atribuições. Enquanto Josias está extremamente exacerbado de trabalho e precisa delegar algumas de suas atribuições, para não comprometer o funcionamento da atividade administrativa, Januário entende ser necessário avocar competência atribuída a órgão hierarquicamente inferior, por questões excepcionais que são de extrema relevância para o interesse público. Considerando as circunstâncias narradas, em consonância com a Lei nº 9.784/99, assinale a afirmativa correta.",
    "alts": [
      "Josias poderá delegar verbalmente parcela de sua competência, considerando que esta é renunciável por servidor de alta hierarquia.",
      "Eventual delegação de competência por parte de Josias não poderá ser revogada após a sua formalização.",
      "A delegação de competência por Josias só pode ser realizada para órgão que lhe seja hierarquicamente inferior.",
      "A avocação temporária de competência por Januário será permitida em caráter excepcional e por motivos relevantes devidamente justificados."
    ],
    "certa": 3,
    "porque": "A avocação temporária de competência de órgão hierarquicamente inferior só é permitida excepcionalmente, por motivos relevantes devidamente justificados (Lei 9.784/1999 · Art. 15).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 34"
  },
  {
    "id": "real-fgv-oab38-q36",
    "leiId": "constituicao-federal",
    "numero": "30",
    "ref": "CF/88 · Art. 30",
    "area": "Constitucional",
    "q": "Tramita na Câmara do Município Alfa projeto de lei que dispõe sobre proteção ao meio ambiente no âmbito de seu território, observado o interesse local. Sabe-se que o projeto de lei está harmônico com a disciplina legislativa estadual e federal atualmente vigente. No caso em tela, em matéria de competência legislativa ambiental, de acordo com a CRFB/88, é correto afirmar que o projeto de lei, em tese,",
    "alts": [
      "ofende a Carta Magna, porque compete à União legislar privativamente sobre proteção ao meio ambiente, observadas as premissas constitucionais.",
      "é incompatível com a Carta Magna, porque compete à União, aos Estados e ao Distrito Federal legislar privativamente sobre proteção ao meio ambiente.",
      "não viola a Carta Magna, porque o Município possui competência suplementar à da União e à dos Estados para legislar sobre proteção ao meio ambiente, no limite do seu interesse local e desde que tal regramento seja harmônico com a disciplina estabelecida pelos demais entes federados.",
      "não afronta a Carta Magna, porque o Município possui competência concorrente e não suplementar com a União e os Estados para legislar sobre proteção ao meio ambiente, de maneira que pode dispor de forma diversa e menos protetiva ao ambiente do que a disciplina estadual."
    ],
    "certa": 2,
    "porque": "O município pode suplementar a legislação federal e estadual sobre meio ambiente, no limite do interesse local e em harmonia com os demais entes (CF/88 · Art. 30).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 36"
  },
  {
    "id": "real-fgv-oab38-q37",
    "leiId": "codigo-civil",
    "numero": "1694",
    "ref": "CC · Art. 1.694",
    "area": "Civil",
    "q": "Robson, advogado de sucesso e bem-sucedido profissionalmente, foi preso e condenado, com sentença transitada em julgado, pelo crime de homicídio, iniciando o cumprimento de sua pena no regime fechado. Ele é pai de Raquel, 17 anos, fruto de sua união com Rose e ambos compartilham a guarda da filha. Rose e Robson divorciaram-se e, em ação própria, foi fixado o dever de Robson prover alimentos para Raquel. A respeito dos efeitos da prisão de Robson sobre o dever de alimentos, assinale a afirmativa correta.",
    "alts": [
      "Afasta-se a obrigação de prestar alimentos de Robson considerando que a mãe de Raquel, Rose, ainda está viva.",
      "A prisão de Robson suspende o dever de prestar alimentos, que volta a produzir seus efeitos imediatamente após o cumprimento integral da pena.",
      "Robson poderá cessar a prestação de alimentos, independente de interpelação judicial, assim que Raquel alcançar a maioridade, o que acontecerá muito em breve.",
      "O fato de Robson estar preso não afasta sua obrigação alimentar."
    ],
    "certa": 3,
    "porque": "A prisão do alimentante não afasta sua obrigação de prestar alimentos aos filhos (CC · Art. 1.694).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 37"
  },
  {
    "id": "real-fgv-oab38-q38",
    "leiId": "codigo-civil",
    "numero": "1831",
    "ref": "CC · Art. 1.831",
    "area": "Civil",
    "q": "Maria Cristina era casada com Roberto, falecido no início de 2022, sem deixar testamento, sob o regime de separação convencional de bens. O casal sempre viveu em um imóvel de propriedade de Roberto com seus dois filhos, Alcino e Valério, que não moram mais com os pais. Roberto deixou, além do referido imóvel residencial, alguns investimentos e outro imóvel, de natureza comercial. Sobre o direito real de habitação do cônjuge sobrevivente, assinale a afirmativa correta.",
    "alts": [
      "Maria Cristina é titular do direito real de habitação, sem prejuízo de sua participação na herança de Roberto.",
      "Maria Cristina não é titular do direito real de habitação, uma vez que existe mais de um imóvel a inventariar dentre os bens que compõem a herança de Roberto.",
      "Maria Cristina receberá seu quinhão da herança, mas só tem o direito de permanecer morando no imóvel em que vivia com Roberto, caso Alcino e Valério autorizem.",
      "Maria não é titular do direito real de habitação, pois esse não se aplica aos casamentos sob a vigência do regime de separação convencional de bens."
    ],
    "certa": 0,
    "porque": "O cônjuge sobrevivente tem direito real de habitação sobre o imóvel de residência da família, qualquer que seja o regime de bens (CC · Art. 1.831).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 38"
  },
  {
    "id": "real-fgv-oab38-q40",
    "leiId": "codigo-civil",
    "numero": "1285",
    "ref": "CC · Art. 1.285",
    "area": "Civil",
    "q": "Antônio é proprietário de um prédio que não tem acesso à via pública. De um lado, Antônio tem Ricardo como vizinho, cuja propriedade alcança a via pública. Do outro lado, Antônio tem Luíza como vizinha, cuja propriedade também alcança a via pública. Todavia, no caso do imóvel de Luíza, o caminho até a via pública é menos natural e mais difícil. Ricardo e Luíza recusaram-se a oferecer voluntariamente a passagem. Diante disso, Antônio pode exigir",
    "alts": [
      "tanto a passagem de Ricardo quanto a de Luiza, a seu critério, mas só precisará pagar indenização cabal se escolher Luiza.",
      "tanto a passagem de Ricardo quanto a de Luiza, a seu critério, e deverá pagar indenização cabal a quem escolher.",
      "que Ricardo lhe dê a passagem, sem que seja obrigado a pagar qualquer indenização a ele.",
      "que Ricardo lhe dê a passagem, mediante pagamento de indenização cabal."
    ],
    "certa": 3,
    "porque": "O dono de prédio encravado pode exigir passagem do vizinho pelo caminho mais natural e menos oneroso, mediante indenização cabal (CC · Art. 1.285).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 40"
  },
  {
    "id": "real-fgv-oab38-q41",
    "leiId": "codigo-civil",
    "numero": "257",
    "ref": "CC · Art. 257",
    "area": "Civil",
    "q": "Os irmãos Eduardo e Letícia herdaram um apartamento de sua mãe. Concluído o inventário, decidiram vender o apartamento ao casal Pedro e Mariana. Para tanto, as partes celebraram contrato de compra e venda. Pedro e Mariana se obrigaram, solidariamente, a pagar o preço pactuado (R$ 600.000,00) no prazo de trinta dias. Não foi avençada cláusula de solidariedade ativa. Alcançado o prazo contratual, Pedro e Mariana não pagaram o preço. Tendo em vista a situação hipotética apresentada, assinale a afirmativa correta.",
    "alts": [
      "Eduardo, sozinho, tem direito de cobrar a integralidade do preço pactuado, R$ 600.000,00, de Mariana, sozinha.",
      "Letícia, sozinha, tem direito de cobrar apenas a metade do preço pactuado, R$ 300.000,00, de Pedro, sozinho.",
      "Letícia, sozinha, tem direito de cobrar apenas um quarto do preço pactuado, R$ 150.000,00, de Mariana, sozinha.",
      "Eduardo e Letícia não podem pleitear sozinhos o pagamento do preço, ainda que parcial."
    ],
    "certa": 1,
    "porque": "Sendo divisível a obrigação e não havendo solidariedade ativa, cada credor só pode cobrar sua parte, ainda que dos devedores solidários (CC · Art. 257).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 41"
  },
  {
    "id": "real-fgv-oab38-q42",
    "leiId": "codigo-civil",
    "numero": "822",
    "ref": "CC · Art. 822",
    "area": "Civil",
    "q": "Renata alugou um imóvel a Tadeu. Como garantia das obrigações de Tadeu, Luzia e Humberto prestaram fiança a Renata. Tadeu descumpriu suas obrigações contratuais, deixando de pagar as contraprestações ajustadas. Diante desse quadro hipotético, assinale a afirmativa correta.",
    "alts": [
      "Não havendo limitação contratual, Renata poderá cobrar de Luzia, sozinha, todos os acessórios da dívida principal, inclusive as despesas judiciais, desde a citação dos fiadores.",
      "Caso sejam demandados, Luzia e Humberto não têm direito de exigir que sejam primeiro executados os bens de Tadeu, pois, salvo disposição expressa em sentido contrário, não há benefício de ordem na fiança.",
      "Luzia e Humberto não respondem solidariamente pelas obrigações decorrentes do contrato de fiança, a não ser que haja disposição expressa.",
      "A fiança constitui contrato informal, entre Renata e os fiadores (Luzia e Humberto), e poderia ter sido celebrada ainda que contrariamente à vontade de Tadeu. Ademais, não admite interpretação extensiva."
    ],
    "certa": 0,
    "porque": "Não havendo limitação, a fiança abrange todos os acessórios da dívida principal, inclusive despesas judiciais desde a citação do fiador (CC · Art. 822).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 42"
  },
  {
    "id": "real-fgv-oab38-q43",
    "leiId": "eca",
    "numero": "185",
    "ref": "ECA · Art. 185",
    "area": "Infância",
    "q": "Pedro, adolescente de quinze anos, foi apreendido pela prática de ato infracional análogo ao crime de roubo. Realizados todos os procedimentos legais cabíveis, o juízo determinou cautelarmente que fosse recolhido à internação em instituição dedicada ao cumprimento de medida socioeducativa dessa natureza. Ocorre que não havia vaga na entidade de internação da comarca, pelo que Pedro foi recolhido a uma repartição policial, em seção isolada dos adultos e com instalações apropriadas, lá restando internado cautelarmente há vinte dias, aguardando o surgimento de vaga no estabelecimento dedicado. Com base nos fatos acima, assinale a afirmativa correta.",
    "alts": [
      "A internação jamais poderá ser realizada em repartição policial, nem mesmo cautelarmente, mesmo que seja impossível a transferência imediata.",
      "É admissível a intenação cautelar em estabelecimento policial ou prisional quando da situação exposta no enunciado, por prazo indeterminado, até que seja encontrada vaga em entidade apropriada.",
      "A manutenção de Pedro na repartição policial, por mais de cinco dias, é ilegal, comportando habeas corpus para fazer cessar tal estado de ilicitude.",
      "A internação em estabelecimento prisional é admisível quando neste local puderem ser desenvolvidas as atividades pedagógicas próprias dessa medida socioeducativa."
    ],
    "certa": 2,
    "porque": "A internação provisória em repartição policial, por falta de vaga, não pode exceder cinco dias (ECA · Art. 185).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 43"
  },
  {
    "id": "real-fgv-oab38-q44",
    "leiId": "eca",
    "numero": "54",
    "ref": "ECA · Art. 54",
    "area": "Infância",
    "q": "A mãe de Joaquim, criança com necessidades especiais, requereu acompanhamento por professor especializado em atendimento de pessoas com deficiência à escola-creche pública municipal em que o filho estuda. A escola-creche, no entanto, alegou carência de tais profissionais, porque o custo muito alto impedia que a municipalidade os contratasse. Ao consultar você, como advogado(a), a genitora recebeu a seguinte orientação.",
    "alts": [
      "A criança tem direito à educação, não se inserindo nesse plexo, porém, o direito individual e específico de acompanhamento especializado.",
      "Joaquim deve ter acesso à educação com metodologia especial, não significando, porém, que seja mandatória a presença de profissional especial.",
      "A atenção especial por profissional especializado é devida a Joaquim, não sendo oponível a dificuldade orçamentária declarada pela municipalidade.",
      "O ensino especializado é devido nas condições em que a entidade for capaz, não sendo obrigatória a presença de profissional especificamente capacitado, em razão da aplicabilidade da reserva do possível."
    ],
    "certa": 2,
    "porque": "É dever do Estado assegurar atendimento educacional especializado aos educandos com deficiência, sem que a escassez orçamentária afaste o direito (ECA · Art. 54).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 44"
  },
  {
    "id": "real-fgv-oab38-q46",
    "leiId": "cdc",
    "numero": "51",
    "ref": "CDC · Art. 51",
    "area": "Consumidor",
    "q": "Carlos foi internado para tratamento de saúde. Apresentava estado grave, sendo seus familiares informados sobre a limitação do tempo de internação. Junto à assinatura dos documentos de internação, o hospital exigiu dos familiares um depósito caução para assegurar a internação do paciente, caso extrapolado o dia-limite custeado pelo plano de saúde, o que fizeram prontamente. Os familiares de Carlos procuraram você, como advogado(a), informando o ocorrido e que, de fato, o contrato do seguro-saúde apresentava essa cláusula limitadora. Assinale a opção que apresenta a orientação correta dada para o caso.",
    "alts": [
      "A cláusula contratual que limita, no tempo, a internação hospitalar do segurado, é abusiva.",
      "O fato de o hospital ter exigido a prestação da caução não configura conduta abusiva, apesar da evidente vulnerabilidade, por força do princípio do equilíbrio contratual.",
      "A cláusula contratual que limita o tempo de internação não se mostra abusiva, por ter sido redigida de forma clara e compreensível.",
      "A cláusula contratual que limita o tempo de internação, embora abusiva, não é nula e, sim, anulável, por se tratar de contrato de adesão celebrado em situação de lesão ao consumidor."
    ],
    "certa": 0,
    "porque": "É abusiva e nula a cláusula de plano de saúde que limita no tempo a internação hospitalar do segurado (CDC · Art. 51).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 46"
  },
  {
    "id": "real-fgv-oab38-q47",
    "leiId": "codigo-civil",
    "numero": "1156",
    "ref": "CC · Art. 1.156",
    "area": "Empresarial",
    "q": "Marco Araripe pretende iniciar uma empresa em nome próprio e mediante responsabilidade ilimitada pelas obrigações. Antes de realizar sua inscrição na Junta Comercial, Marco Araripe precisa indicar o nome que adotará para o exercício de empresa. Consoante a determinação contida no Código Civil quanto à formação de firma individual, ela deve ser constituída",
    "alts": [
      "pelo nome do empresário, completo ou abreviado, aditando-lhe, se quiser, designação mais precisa da sua pessoa ou do gênero de atividade.",
      "pelo nome de fantasia livremente escolhido, aditando-lhe, se quiser, designação do gênero de atividade.",
      "pelo nome abreviado do empresário ou pelo nome de fantasia, aditando-lhe, se quiser, designação mais precisa da sua pessoa.",
      "em duas partes: a primeira, o nome completo do empresário e, a segunda, o nome de fantasia, sendo vedada a indicação do gênero de atividade."
    ],
    "certa": 0,
    "porque": "A firma individual é constituída pelo nome do empresário, completo ou abreviado, podendo aditar designação de sua pessoa ou do gênero de atividade (CC · Art. 1.156).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 47"
  },
  {
    "id": "real-fgv-oab38-q49",
    "leiId": "codigo-civil",
    "numero": "1056",
    "ref": "CC · Art. 1.056",
    "area": "Empresarial",
    "q": "Cambira e Mallet adquiriram 1 (uma) quota da sociedade limitada Imbaú Ensino Superior Ltda. no valor de R$ 250.000,00 (duzentos e cinquenta mil reais), sendo, portanto, condôminos desta quota. Considerando a situação de copropriedade da quota, assinale a afirmativa correta.",
    "alts": [
      "Cambira não poderá ceder sua parte ideal no condomínio a outro sócio ou a terceiro em razão da indivisibilidade da quota em relação à sociedade.",
      "Cambira e Mallet respondem solidariamente perante a sociedade pelas prestações necessárias à integralização da quota.",
      "Os direitos inerentes à quota poderão ser exercidos separadamente por cada condômino, não se aplicando a indivisilidade da quota neste caso.",
      "Cambira poderá ceder sua parte ideal tanto para outro sócio quanto para terceiro independente de audiência dos demais sócios, ainda que omisso o contrato."
    ],
    "certa": 1,
    "porque": "No condomínio de quota de sociedade limitada, os condôminos respondem solidariamente pelas prestações necessárias à sua integralização (CC · Art. 1.056).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 49"
  },
  {
    "id": "real-fgv-oab38-q50",
    "leiId": "codigo-civil",
    "numero": "1163",
    "ref": "CC · Art. 1.163",
    "area": "Empresarial",
    "q": "Ainda que o Registro Público de Empresas Mercantis, a cargo das Juntas Comerciais, não possa examinar o mérito dos atos dos empresários, sociedades empresárias e cooperativas, limitando-se sua análise aos requisitos formais, existe proibição de arquivamento de documentos em razão de expressa disposição legal. Assinale a opção que indica o documento que incorre na proibição legal de arquivamento.",
    "alts": [
      "Os atos de empresas mercantis com nome idêntico a outro já existente.",
      "A prorrogação do contrato social depois de findo o prazo nele fixado.",
      "A alteração contratual, por deliberação majoritária do capital social, quando não houver cláusula restritiva.",
      "Os atos constitutivos de empresas mercantis que não designarem o nome do liquidante e a forma de liquidação."
    ],
    "certa": 0,
    "porque": "Não pode ser inscrito nome empresarial idêntico ao de outro já inscrito no mesmo registro (CC · Art. 1.163).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 50"
  },
  {
    "id": "real-fgv-oab38-q51",
    "leiId": "cpc",
    "numero": "809",
    "ref": "CPC · Art. 809",
    "area": "Processo",
    "q": "Joaquim celebrou com a concessionária Fast Car Ltda. contrato de compra e venda de veículo, com força de título executivo, em que restou prevista a entrega do automóvel, com indicação de seu valor (R$ 50.000,00), trinta dias após a avença. Não cumprido o contrato, Joaquim ajuizou execução para a entrega de coisa certa em face da referida loja. Citada, a ré não satisfez a obrigação, tendo a ordem de busca e apreensão restado infrutífera, uma vez que o bem não foi encontrado. Na qualidade de advogado(a) de Joaquim indique a providência a ser adotada para que Joaquim seja ressarcido dos danos sofridos.",
    "alts": [
      "Propor ação de conhecimento para que a ré seja condenada ao pagamento da indenização pelos danos sofridos, na medida em que a ação proposta foi unicamente de execução para entrega de coisa certa.",
      "Pleitear, no mesmo processo, o recebimento tanto do valor da coisa como de perdas e danos, apurando-se em liquidação os prejuízos.",
      "Pleitear, no mesmo processo, o recebimento apenas do valor da coisa, sujeitando-se ao arbitramento judicial.",
      "Ajuizar outra execução, agora por quantia certa, uma vez que possui título executivo extrajudicial."
    ],
    "certa": 1,
    "porque": "Não encontrada a coisa na execução para entrega de coisa certa, o credor pode pleitear no mesmo processo o valor da coisa e perdas e danos, apurados em liquidação (CPC · Art. 809).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 51"
  },
  {
    "id": "real-fgv-oab38-q52",
    "leiId": "cpc",
    "numero": "1030",
    "ref": "CPC · Art. 1.030",
    "area": "Processo",
    "q": "Rafael ajuizou ação de despejo em face de Luiz, sob o fundamento de que Luiz não teria pago o aluguel do imóvel de sua propriedade nos últimos meses. Em primeira instância, foi proferida sentença que julgou improcedentes os pedidos formulados na petição inicial. Rafael, então, interpôs apelação, a qual foi desprovida pelo tribunal. Posteriormente, Rafael interpôs recurso extraordinário contra o acórdão, alegando violação a uma série de dispositivos constitucionais. Examinando o recurso extraordinário, a vice-presidência do tribunal negou-lhe seguimento, sob o fundamento de que o Supremo Tribunal Federal já havia reconhecido a inexistência de repercussão geral da questão constitucional discutida no referido recurso. Diante do caso narrado, assinale a opção que indica a medida judicial a ser adotada por Rafael.",
    "alts": [
      "interposição de agravo em recurso extraordinário, para que o Supremo Tribunal Federal examine se o recurso extraordinário preenche ou não seus requisitos de admissibilidade.",
      "interposição de recurso extraordinário, para que o Supremo Tribunal Federal reexamine a existência de repercussão geral da questão constitucional discutida no recurso.",
      "interposição de agravo interno, no intuito de demonstrar a distinção entre a questão constitucional discutida no recurso extraordinário e a discutida no recurso no qual o Supremo Tribunal Federal não reconheceu a existência de repercussão geral.",
      "ajuizamento de reclamação constitucional, tendo em vista que apenas a presidência do tribunal de segunda instância tem competência para examinar o preenchimento dos requisitos de admissibilidade do recurso extraordinário."
    ],
    "certa": 2,
    "porque": "Negado seguimento ao recurso extraordinário por ausência de repercussão geral, cabe agravo interno para demonstrar a distinção do caso (CPC · Art. 1.030).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 52"
  },
  {
    "id": "real-fgv-oab38-q53",
    "leiId": "cpc",
    "numero": "334",
    "ref": "CPC · Art. 334",
    "area": "Processo",
    "q": "Luíza ajuizou ação de cobrança contra Ricardo. Em sua petição inicial, informou que não possui interesse na realização de audiência de conciliação ou mediação. Ricardo, por sua vez, apresentou manifestação informando que possui interesse na realização da audiência de conciliação ou mediação. Diante do interesse formalizado pelo réu, o juiz competente da causa designou data e local para a realização da audiência. Considerando o caso narrado, Luiza",
    "alts": [
      "não precisa comparecer à audiência de conciliação ou mediação, tendo em vista que já manifestou desinteresse em sua realização na petição inicial.",
      "não deve comparecer à audiência de conciliação ou mediação, sob pena de o seu comparecimento representar anuência tácita em compor, obrigando-a a firmar acordo com Ricardo.",
      "deve comparecer à audiência de conciliação ou mediação, sob pena de ter seu processo extinto sem resolução do mérito, por falta de interesse processual.",
      "deve comparecer à audiência de conciliação ou mediação, e, caso de forma injustificada não compareça, será sancionada com multa, tendo em vista que sua ausência será considerada ato atentatório à dignidade da justiça."
    ],
    "certa": 3,
    "porque": "Designada audiência de conciliação, o comparecimento é obrigatório e a ausência injustificada é ato atentatório à dignidade da justiça, punido com multa (CPC · Art. 334).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 53"
  },
  {
    "id": "real-fgv-oab38-q54",
    "leiId": "cpc",
    "numero": "385",
    "ref": "CPC · Art. 385",
    "area": "Processo",
    "q": "Arthur e Felipe trabalham juntos na Transportadora Esporte S/A, que realiza campeonatos mensais de futebol entre suas diversas equipes. No último torneio, houve um grande desentendimento, durante o qual Felipe dirigiu numerosas ofensas contra Arthur. Indignado, Arthur ajuizou ação indenizatória em face de Felipe, por meio da qual busca a compensação pelos danos morais decorrentes das ofensas proferidas na presença dos demais colegas de trabalho. Para comprovar a sua versão dos fatos, Arthur requereu o depoimento pessoal de Felipe, que foi deferido pelo juízo de primeiro grau, que o intimou pessoalmente, advertindo-o das consequências legais. Comparecendo à audiência de instrução e julgamento, o réu se recusou a depor, embora intimado pessoalmente e advertido das eventuais consequências legais. Nesse contexto, considerando as normas processuais em vigor, o advogado de Arthur deve requerer",
    "alts": [
      "a aplicação de multa de até 2% (dois por cento) da vantagem econômica pretendida ou do valor da causa ao réu, uma vez que a recusa caracteriza prática de ato atentatório à dignidade da justiça.",
      "o regular prosseguimento do feito, sem a imposição de penalidade específica ao réu, que só poderia ser penalizado caso não tivesse comparecido à audiência de instrução e julgamento.",
      "a condenação do réu por litigância de má-fé, com o pagamento de multa de até 10% (dez por cento) do valor corrigido da causa.",
      "a aplicação da pena de confesso ao réu, diante de sua recusa a depor."
    ],
    "certa": 3,
    "porque": "A parte intimada pessoalmente que se recusa a depor em depoimento pessoal sofre pena de confesso (CPC · Art. 385).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 54"
  },
  {
    "id": "real-fgv-oab38-q55",
    "leiId": "cpc",
    "numero": "98",
    "ref": "CPC · Art. 98",
    "area": "Processo",
    "q": "Tatiana ingressou com ação de alimentos em face do seu ex-marido José, pleiteando pensão alimentícia no valor mensal de R$ 5.000,00 (cinco mil reais), e gratuidade de justiça que lhe foi concedida. No processo restou comprovado que José estava desempregado e com grave enfermidade, não tendo a possibilidade de prestar alimentos. Dessa forma, o pedido de alimentos foi julgado improcedente, sendo Tatiana condenada em honorários de sucumbência equivalentes a 10% sobre o valor da causa. Contudo, por ser beneficiária da gratuidade de justiça, a exigibilidade dos honorários de sucumbência ficou suspensa. Dois anos após o trânsito em julgado da sentença, Tatiana ganhou sorteio lotérico e recebeu um prêmio milionário. Sabendo da atual situação de Tatiana, o advogado de José a procurou para cobrar os honorários de sucumbência fixados na ação de alimentos. Considerando o caso narrado, assinale a afirmativa correta.",
    "alts": [
      "O advogado de José poderá cobrar os honorários de sucumbência se, no prazo de 5 anos após o trânsito em julgado da sentença, demonstrar que deixou de existir a situação de insuficiência de recursos que justificou a concessão de gratuidade de justiça para Tatiana.",
      "Uma vez concedida a gratuidade de justiça, essa não poderá ser revista, razão pela qual o advogado de José não poderá cobrar os honorários de sucumbência.",
      "Após o trânsito em julgado da sentença não é possível cobrar honorários de sucumbência, ficando o advogado de José impedido de cobrar tal verba.",
      "O advogado de José poderá cobrar os honorários de sucumbência se, no prazo de 1 ano após o trânsito em julgado da sentença, demonstrar que deixou de existir a situação de insuficiência de recursos que justificou a concessão de gratuidade de justiça para Tatiana."
    ],
    "certa": 0,
    "porque": "Vencido o beneficiário da gratuidade, os honorários ficam sob condição suspensiva e podem ser cobrados em até cinco anos se cessar a insuficiência de recursos (CPC · Art. 98).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 55"
  },
  {
    "id": "real-fgv-oab38-q56",
    "leiId": "cpc",
    "numero": "603",
    "ref": "CPC · Art. 603",
    "area": "Processo",
    "q": "Humberto, em conjunto com seus amigos Paulo e Maria, eram os únicos sócios da Sociedade Incorporadora Ltda. Com o falecimento de Humberto e considerando que nenhum de seus sucessores integrava o quadro societário da Sociedade Incorporadora Ltda., seu espólio ajuizou ação de dissolução parcial da referida sociedade, requerendo a citação apenas de Paulo e Maria. Devidamente citados, Paulo e Maria concordaram com o pedido formulado na ação, pelo que o juiz proferiu sentença decretando a dissolução parcial da sociedade em relação ao espólio de Humberto e condenando Paulo e Maria ao pagamento de honorários advocatícios de sucumbência. Na sentença, o juiz relegou a apuração de haveres da sociedade para a fase subsequente e imediata de liquidação. Diante da situação hipotética acima descrita, assinale a afirmativa correta.",
    "alts": [
      "A sentença proferida pelo juiz está contaminada por vício de nulidade, tendo em vista que a Sociedade Incorporadora Ltda. não foi citada para integrar a lide, concordando com o pedido ou contestando a ação.",
      "Paulo e Maria poderão interpor recurso de apelação contra a sentença, sob o argumento de que, não tendo eles se oposto ao pedido de dissolução parcial da sociedade, descaberia ao juiz condená-los ao pagamento de honorários advocatícios de sucumbência.",
      "Ainda que não realizada a partilha dos bens de Humberto, seu espólio não possui legitimidade para ajuizar a ação, pois a legitimidade para requerer a dissolução parcial da Sociedade Incorporadora Ltda. é apenas dos sócios resmanescentes, Paulo e Maria.",
      "O juiz não poderia ter determinado a apuração de haveres na fase subsequente e imediata de liquidação, visto ser necessário para a referida a apuração o ajuizamento de ação autônoma, distinta da ação de dissolução parcial de sociedade."
    ],
    "certa": 1,
    "porque": "Na dissolução parcial de sociedade, não havendo resistência dos sócios remanescentes, não cabe condená-los em honorários de sucumbência (CPC · Art. 603).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 56"
  },
  {
    "id": "real-fgv-oab38-q57",
    "leiId": "ctb",
    "numero": "304",
    "ref": "CTB · Art. 304",
    "area": "Penal",
    "q": "Bruno, 20 anos, residente no Rio de Janeiro/RJ, conduzia seu veículo de madrugada com destino à cidade de São Paulo/SP. Bruno dirigia dentro da velocidade permitida, portando sua carteira de habilitação e seu veículo apresentava condições adequadas de tráfego. Em determinado momento, André, 21 anos, que conduzia uma motocicleta alcoolizado, na outra mão, entrou na faixa na qual trafegava Bruno, violando a regra legal de mudança de faixa de rolamento. Bruno não conseguiu frear o veículo e evitar o contato. O veículo e a motocicleta chocaram-se lateralmente. Na sequência, André caiu da moto e esbarrou num fio de alta tensão que estava rompido de um poste na estrada. Bruno, assustado com o ocorrido, acelerou seu veículo, em retirada. Após 1 km, avistou um posto policial, mas acometido por forte emoção, optou por não parar para comunicar o fato. André permaneceu em coma por uma semana e depois veio a óbito. O laudo de necropsia constatou que a causa mortis fora determinada por eletrocussão, em razão do contato com o fio de alta tensão. Pelas razões expostas, analise penalmente as condutas praticadas por Bruno e assinale a afirmativa correta.",
    "alts": [
      "Deverá ser penalmente responsabilizado por omissão de socorro (Art. 304 do CTB), tendo em vista que o resultado morte foi determinado por culpa exclusiva da vítima.",
      "Ele não praticou crime algum, porque a presença de concausa independente afasta a imputação de homicídio culposo, assim como a violenta emoção afasta a tipicidade do crime de omissão de socorro.",
      "Deverá ser penalmente responsabilizado por homicídio culposo na condução de veículo, com a incidência da causa de aumento de omissão de socorro.",
      "Bruno deverá ser penalmente responsabilizado por homicídio culposo na condução de veículo e omissão de socorro, em concurso material."
    ],
    "certa": 0,
    "porque": "Deixar de prestar socorro à vítima de acidente de trânsito, quando possível fazê-lo sem risco pessoal, é crime de omissão de socorro (CTB · Art. 304).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 57"
  },
  {
    "id": "real-fgv-oab38-q58",
    "leiId": "codigo-penal",
    "numero": "77",
    "ref": "CP · Art. 77",
    "area": "Penal",
    "q": "Luís Alberto, primário, foi condenado a uma pena de oito meses de detenção, em regime inicial aberto, por ter agredido sua companheira, causando-lhe lesões corporais. Na qualidade de advogado(a) de Luís Alberto, assinale a opção que apresenta o benefício de natureza penal que pode, neste momento processual, ser pleiteado em favor do seu assistido.",
    "alts": [
      "Aplicação de pena restritiva de direito, consistente em prestação de serviços à comunidade.",
      "Suspensão condicional da pena, pelo período de dois anos.",
      "Suspensão condicional do processo, pelo período de dois anos.",
      "Substituição da pena privativa de liberdade por multa."
    ],
    "certa": 1,
    "porque": "A pena privativa de liberdade não superior a dois anos pode ser suspensa condicionalmente por dois a quatro anos, preenchidos os requisitos (CP · Art. 77).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 58"
  },
  {
    "id": "real-fgv-oab38-q59",
    "leiId": "codigo-penal",
    "numero": "20",
    "ref": "CP · Art. 20",
    "area": "Penal",
    "q": "Alan é bombeiro civil e, atendendo a uma ocorrência, foi retirar um suposto animal selvagem de um condomínio residencial. Lá chegando, deparou-se com um aparente filhote de onça, o qual foi recolhido por Alan, que deveria levar o animal ao Centro de Triagem, distante do local onde encontrado (e que seria o procedimento adequado). Porém, Alan teve a iniciativa de deixar o felino em uma área de mata próxima ao condomínio, onde imaginava ser o habitat natural do animal, e, assim, poupar seu tempo. Carmen, residente no referido condomínio, ao chegar em casa, percebeu que seu gato Bengal (raça caracterizada por ser muito similar a uma onça) está desaparecido. Ao saber do ocorrido, percebeu que seu gato foi confundido com um filhote de onça e, por isso, foi levado por Alan e deixado na área de mata. Assim, Carmen procurou a Delegacia de Polícia e relatou o ocorrido. Neste caso, como advogado de Alan, é correto afirmar, sobre a conduta de seu assistido, que houve erro",
    "alts": [
      "de tipo permissivo, uma vez que Alan pensava agir sob estrito cumprimento de dever legal, e por isso, sua conduta é lícita, abarcada por excludente de ilicitude.",
      "de tipo inescusável, pois Alan efetivamente se confundiu sobre a espécie do animal, mas deixou de adotar as cautelas devidas, excluindo-se apenas o dolo.",
      "de tipo escusável, pois Alan efetivamente não conhecia a espécie do animal apreendido, tendo adotado todas as cautelas que lhe eram exigidas na situação, de forma a excluir o dolo e a culpa.",
      "de proibição, tendo em vista que Alan não conhecia a espécie de animal doméstico, afastando-se a culpabilidade da sua conduta."
    ],
    "certa": 1,
    "porque": "O erro de tipo inescusável exclui o dolo, mas permite a punição por crime culposo, se previsto em lei (CP · Art. 20).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 59"
  },
  {
    "id": "real-fgv-oab38-q61",
    "leiId": "codigo-penal",
    "numero": "312",
    "ref": "CP · Art. 312",
    "area": "Penal",
    "q": "Francisco, funcionário público concursado de uma autarquia federal, recebeu de seu órgão de atuação um notebook funcional, tendo assinado o livro de carga referente ao objeto e assumido o compromisso de zelar pelo bem da administração. Durante suas férias, Francisco viaja para uma pousada no interior do estado de São Paulo e leva o computador na mochila, uma vez que tinha o costume de assistir séries através do aparelho. Durante sua estadia na pousada, Francisco leva o notebook para a piscina e o coloca na mesa onde deixara seus demais pertences. Após se ausentar por cerca de 40 minutos para jogar uma partida de futebol, retorna para a piscina e constata que o notebook fora furtado. Desesperado, procura a administração do local que após analisar as câmeras de segurança não consegue identificar quem teria subtraído o computador. Diante dos fatos, o órgão funcional ao qual Francisco era vinculado instaura procedimento administrativo e, ato contínuo, encaminha pedido de instauração de Inquérito na Polícia Federal que culmina no oferecimento de denúncia por parte do Ministério Público Federal pela prática do crime de peculato culposo. Francisco procura a repartição pública e se oferece para pagar o valor referente ao notebook, o que é aceito, sendo certo que o ressarcimento ao erário se deu antes do julgamento da ação penal. Diante dos fatos narrados, é correto afirmar que Francisco",
    "alts": [
      "terá direito à redução de metade da pena pelo fato de o ressarcimento ter sido feito após o recebimento da denúncia.",
      "terá direito à extinção da punibilidade pelo fato de o ressarcimento ter sido feito antes da sentença irrecorrível.",
      "não terá direito à atenuante referente à reparação do dano, prevista no Art. 65, inciso III, alínea b, do CP, na medida em que esta exige a reparação do dano antes do recebimento da denúncia.",
      "poderá ser beneficiado pelo arrependimento posterior, previsto no Art. 16 do Código Penal em razão de ter reparado o dano antes da sentença."
    ],
    "certa": 1,
    "porque": "No peculato culposo, a reparação do dano antes da sentença irrecorrível extingue a punibilidade (CP · Art. 312).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 61"
  },
  {
    "id": "real-fgv-oab38-q63",
    "leiId": "cpp",
    "numero": "353",
    "ref": "CPP · Art. 353",
    "area": "Processo",
    "q": "Luciane ajuizou na Vara Criminal da Comarca de Romã (ES) uma ação penal privada contra Jorge (guarda municipal daquele município) por crime de injúria (Art. 140, caput, do CP). Antes de oferecer a queixa-crime, Luciane propôs uma ação cível de indenização contra Jorge e não conseguiu citá-lo pessoalmente em sua residência, sita no próprio Município de Romã (ES), tendo em vista que o oficial de justiça certificou que esteve em duas oportunidades na casa de Jorge e não o localizou. Luciane foi informada por vizinhos que Jorge estava temporariamente residindo com sua mãe na cidade vizinha de Oeiras (ES), onde ela já havia passado um final de semana. Em se tratando de infração penal de menor potencial ofensivo, você, como advogado(a) da querelante, deverá, na ação penal privada, requerer a citação de Jorge",
    "alts": [
      "por intermédio do seu chefe de serviço, em razão de Jorge ser guarda municipal, expedindo-se ofício ao comandante da Guarda Municipal.",
      "por hora certa, haja vista que Jorge estava se ocultando para não ser encontrado.",
      "por carta precatória, visto que Jorge está residindo temporariamente fora da jurisdição do juiz processante, considerando que a querelante tinha conhecimento do endereço da mãe do querelado na Comarca de Oeiras (ES).",
      "por correspondência com aviso de recebimento em mão própria, considerando que a querelante tinha conhecimento do endereço da mãe do querelado na Comarca de Oeiras (ES)."
    ],
    "certa": 2,
    "porque": "Estando o réu fora da jurisdição do juiz processante, sua citação é feita por carta precatória (CPP · Art. 353).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 63"
  },
  {
    "id": "real-fgv-oab38-q64",
    "leiId": "cpp",
    "numero": "89",
    "ref": "CPP · Art. 89",
    "area": "Processo",
    "q": "Arthur e sua esposa Aline, residentes no Distrito Federal, decidem viajar em um cruzeiro, partindo de Fortaleza com destino à cidade do Rio de Janeiro e fazendo uma parada em Recife. Durante passagem pela costa pernambucana, em alto-mar, o casal tem uma discussão e Arthur agride Aline, vindo a ser contido por seguranças do navio e retirado logo na primeira parada. Aline sofreu lesão que a incapacitou para suas atividades habituais por mais de trinta dias, mas que não deixou sequela ou debilidade permanente. Assinale a opção que indica a autoridade judiciária competente para processar Arthur.",
    "alts": [
      "O Juizado Especial Federal da cidade do Rio de Janeiro.",
      "O Juizado Especial de Violência Doméstica e Familiar contra a Mulher do Distrito Federal.",
      "O Juízo Federal de Recife.",
      "A Vara Criminal da Comarca de Fortaleza."
    ],
    "certa": 2,
    "porque": "Os crimes cometidos a bordo de navio são processados e julgados pela justiça do primeiro porto em que a embarcação tocar após o fato (CPP · Art. 89).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 64"
  },
  {
    "id": "real-fgv-oab38-q65",
    "leiId": "codigo-penal",
    "numero": "180",
    "ref": "CP · Art. 180",
    "area": "Penal",
    "q": "João dirigia seu veículo, um Porsche Cayenne ano 2015, por uma rodovia quando, em abordagem de rotina, foi parado pela Polícia Militar. João exibiu sua carteira nacional de habilitação e o certificado de registro e licenciamento de veículo (CRLV) do ano corrente. Após consulta ao sistema, o que é feito rotineiramente em abordagens na estrada, a Polícia Militar constatou que o CRLV era falso e o veículo era produto de roubo. João admitiu que pagou cerca de R$ 35.000,00 (trinta e cinco mil reais) pelo veículo, avaliado em R$ 400.000,00, mas que não sabia que o veículo havia sido roubado, exibindo o respectivo recibo. Sabe-se que a pena do crime de receptação é de 1 a 4 anos e multa; e que a pena do crime de uso de documento público falso é de 2 a 6 anos e multa. Considerando a situação hipotética acima, assinale a opção que contém as regras processuais penais corretamente aplicáveis ao caso.",
    "alts": [
      "A circunstância de o acusado ter adquirido o bem por preço muito inferior ao valor de mercado configura indício da prática de receptação.",
      "O delito de receptação, por expressa disposição legal, impõe a inversão do ônus da prova à defesa, cabendo a esta produzir a prova no sentido do desconhecimento da origem ilícita do bem.",
      "A comprovação da materialidade do delito de uso de documento materialmente falso prescinde de produção de prova pericial.",
      "O processo deve ser desmembrado, pois é cabível suspensão condicional do processo à receptação, devendo o feito prosseguir em relação ao uso de documento falso."
    ],
    "certa": 0,
    "porque": "Adquirir bem por preço muito inferior ao de mercado é indício de receptação, por presumir o conhecimento da origem ilícita (CP · Art. 180).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 65"
  },
  {
    "id": "real-fgv-oab38-q66",
    "leiId": "cpp",
    "numero": "130",
    "ref": "CPP · Art. 130",
    "area": "Processo",
    "q": "Margot adquiriu de Cesar, de boa-fé e a título oneroso, um imóvel, mas não levou o instrumento ao Registro de Imóveis competente. Por isso, quando Cesar foi acusado de prática de crimes em uma ação penal, vindo a sofrer sequestro de todos os seus bens imóveis, foi incluído na ordem de sequestro o imóvel adquirido por Margot. Nessa situação hipotética, como advogado de Margot, assinale a opção que, de acordo com as disposições do Código de Processo Penal, melhor defenda os interesses da sua assistida.",
    "alts": [
      "Por não ser parte no processo penal, Margot não pode opor embargos ao sequestro, devendo efetuar pedido de reconsideração.",
      "Margot pode opor embargos ao sequestro, alegando que a aquisição ocorreu a título oneroso e de boa-fé.",
      "Por não ser parte no processo penal originário, Margot deve impetrar mandado de segurança em face da decisão que determinou o sequestro.",
      "Margot pode opor embargos ao sequestro, alegando que os bens não foram adquiridos com os proventos da infração penal."
    ],
    "certa": 1,
    "porque": "O terceiro de boa-fé que adquiriu bem a título oneroso pode opor embargos ao sequestro penal do bem (CPP · Art. 130).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 66"
  },
  {
    "id": "real-fgv-oab38-q67",
    "leiId": "cpp",
    "numero": "157",
    "ref": "CPP · Art. 157",
    "area": "Processo",
    "q": "A Polícia Civil ingressou na residência de Gustavo com o objetivo de cumprir mandado de prisão em desfavor de seu filho, Mariano, o qual era acusado de tráfico de drogas. A ordem de prisão foi expedida pelo Juiz de Direito da Comarca. Durante o cumprimento do mandado de prisão, a Polícia pegou o telefone celular de Gustavo, desbloqueado, que estava sobre uma mesa da residência e, sem sua autorização, passou a verificar seu conteúdo, constatando material de pornografia infantil, armazenado e compartilhado via aplicativo de troca de mensagens instantâneas, acessível pela internet a partir de qualquer país. Diante disso, a Polícia imediatamente realizou a prisão em flagrante de Gustavo. Sobre o meio de obtenção da prova extraída do celular de Gustavo, assinale a afirmativa correta.",
    "alts": [
      "É nula, e a nulidade decorre do fato de ser a pornografia infantil na internet crime de competência federal, de forma que somente a Polícia Federal poderia realizar a prisão em flagrante.",
      "É válida, pois foi um encontro fortuito de provas, uma vez que os policiais tinham autorização legal para ingresso no domicílio de Gustavo e Mariano.",
      "É ilícita, pois o cumprimento de mandado de prisão não compreende a autorização para busca em residência ou para o acesso a dados telemáticos, o que demandaria ordem judicial específica.",
      "É anulável, porque somente com um mandado de busca e apreensão se poderia livremente acessar o conteúdo de comunicações telemáticas, ainda que diversos fossem o objeto ou o destinatário do mandado, podendo a autoridade judiciária, entretanto, ratificar a diligência."
    ],
    "certa": 2,
    "porque": "É ilícita a prova obtida pelo acesso, sem ordem judicial específica, ao conteúdo de celular durante cumprimento de mandado de prisão (CPP · Art. 157).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 67"
  },
  {
    "id": "real-fgv-oab38-q68",
    "leiId": "cpp",
    "numero": "5",
    "ref": "CPP · Art. 5º",
    "area": "Processo",
    "q": "Flávia foi acompanhada por você, na qualidade de advogado(a), à presença da Autoridade Policial, para noticiar a prática dos crimes de apropriação indébita e fraude processual supostamente praticados por seu ex-marido, descrevendo a prática do crime, fornecendo os dados qualificativos completos do suposto autor do fato, apresentando rol de testemunhas e anexando documentação pertinente à materialidade delitiva e de indícios de autoria. O Delegado de Polícia Civil, após cinco dias da confecção do registro da ocorrência, sem que tenha sido praticado nenhum ato para a verificação da procedência das informações, despachou nos autos do Inquérito Policial pelo indeferimento da instauração do Inquérito Policial e determinou a suspensão do procedimento. Nesse caso, você deve",
    "alts": [
      "requerer a remessa dos autos ao Ministério Público para que se manifeste, uma vez que o Delegado de Polícia não possui poderes para arquivar o procedimento.",
      "requerer a remessa dos autos ao Juízo para que se manifeste, uma vez que o Delegado de Polícia não possui poderes para arquivar o procedimento.",
      "apresentar recurso para a Chefia de Polícia para que se manifeste sobre o indeferimento da instauração do Inquérito Policial.",
      "apresentar recurso ao Ministério Público para que se manifeste sobre o indeferimento da instauração do Inquérito Policial."
    ],
    "certa": 2,
    "porque": "Do indeferimento do requerimento de instauração de inquérito policial cabe recurso para o chefe de Polícia (CPP · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 68"
  },
  {
    "id": "real-fgv-oab38-q69",
    "leiId": "previdencia",
    "numero": "26",
    "ref": "Lei 8.213/1991 · Art. 26",
    "area": "Previdenciário",
    "q": "Maria, empregada doméstica, deu à luz um menino. No mês em que seu filho nasceu, foram contabilizadas sete contribuições mensais feitas por ela para o Regime Geral de Previdência Social. Em relação ao salário-maternidade solicitado por Maria, assinale a afirmativa correta.",
    "alts": [
      "Ela tem direito, pois a concessão desse benefício para as empregadas domésticas independe de carência.",
      "Ela terá direito, desde que contribua por mais três meses para o Regime Geral de Previdência Social.",
      "Ela não tem direito, já que não cumpriu o período de carência para a concessão do benefício.",
      "Ela não tem direito, pois as empregadas domésticas não podem gozar desse benefício."
    ],
    "certa": 0,
    "porque": "O salário-maternidade da empregada doméstica independe de carência (Lei 8.213/1991 · Art. 26).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 69"
  },
  {
    "id": "real-fgv-oab38-q70",
    "leiId": "previdencia",
    "numero": "11",
    "ref": "Lei 8.213/1991 · Art. 11",
    "area": "Previdenciário",
    "q": "Manoel, empresário do segmento de alimentação, desempenha suas atividades como sócio administrador de sua sociedade empresária, a qual desenvolve suas atividades em mais de uma cidade, recebendo seu pro-labore regularmente. Além da condição de empresário, Manoel também é engajado em diversas ações voluntárias em prol de pessoas carentes. Diante dessa realidade, sobre os direitos previdenciários de Manoel assinale a afirmativa correta.",
    "alts": [
      "Devido à atividade beneficente de Manoel, ele poderá verter contribuições ao Regime Geral de Previdência Social na condição de facultativo, além de seus aportes como empresário.",
      "Na condição de empresário administrador de sua sociedade empresária, Manoel é segurado obrigatório do Regime Geral de Previdência Social, como contribuinte individual.",
      "Manoel, na condição de administrador de sua sociedade, não poderá aposentar-se por invalidez, tendo em vista a prestação ser restrita a segurados empregados, somente.",
      "Manoel, caso encerre suas atividades profissionais, não poderá manter recolhimentos ao Regime Geral de Previdência Social, haja vista a perda da qualidade de segurado."
    ],
    "certa": 1,
    "porque": "O sócio administrador de sociedade empresária é segurado obrigatório do RGPS como contribuinte individual (Lei 8.213/1991 · Art. 11).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 70"
  },
  {
    "id": "real-fgv-oab38-q71",
    "leiId": "clt",
    "numero": "3",
    "ref": "CLT · Art. 3º",
    "area": "Trabalho",
    "q": "Francisco é caseiro desde 2019 em uma chácara localizada em área urbana, cujo proprietário aluga o imóvel por temporada por meio de um site especializado neste tipo de negociação. Francisco tem a incumbência de manter limpa a casa, receber os locatários e atender às eventuais necessidades deles no tocante ao conforto e à segurança. Além disso, de 2ª feira a sábado, Francisco faz a manutenção geral do local, independentemente de estar locado, para que a aparência esteja sempre impecável e, assim, os hóspedes recomendem a estadia na chácara a outros candidatos. Diante desta situação e das normas de regência, assinale a opção que indica a categoria profissional de Francisco.",
    "alts": [
      "Trabalhador intermitente.",
      "Empregado doméstico.",
      "Empregado rural.",
      "Empregado comum."
    ],
    "certa": 3,
    "porque": "Quem trabalha para empregador que explora atividade econômica, como locação por temporada, é empregado comum, não doméstico (CLT · Art. 3º).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 71"
  },
  {
    "id": "real-fgv-oab38-q72",
    "leiId": "clt",
    "numero": "450",
    "ref": "CLT · Art. 450",
    "area": "Trabalho",
    "q": "Sílvio Luiz foi convidado pelo seu empregador para ocupar interinamente o cargo de supervisor administrativo; sendo certo que, em caso de vacância do cargo, este seria preenchido por Sílvio Luiz. Diante desta situação, você foi consultado, como advogado(a) do empregado, para saber acerca dos seus direitos na hipótese. Sobre o caso apresentado, de acordo com o texto em vigor da CLT e a jurisprudência consolidada do TST, assinale a afirmativa correta.",
    "alts": [
      "Caso não haja a vacância e cessada a interinidade do cargo, Sílvio Luiz terá que ser desligado da empresa por motivo econômico, o que afasta o pagamento da multa de 40%, pois a alteração contratual de reversão será ilícita e autorizada a dispensa na hipótese por justo motivo.",
      "Sílvio Luiz, no caso de vacância definitiva do cargo, passará a ocupá-lo e terá necessariamente direito ao salário do seu antecessor.",
      "Sendo a hipótese de férias do efetivo supervisor administrativo que ensejou o trabalho interino de Sílvio Luiz no cargo, este último não faz jus ao mesmo salário do substituído no período.",
      "Considerando que o exercício do cargo será interino, não havendo a vacância posterior, Sílvio Luiz terá garantido o retorno ao seu cargo anterior e a contagem de tempo de serviço no cargo ocupado temporariamente."
    ],
    "certa": 3,
    "porque": "O empregado chamado a ocupar interinamente cargo vago tem garantidos o retorno ao cargo anterior e a contagem do tempo de serviço no cargo temporário (CLT · Art. 450).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 72"
  },
  {
    "id": "real-fgv-oab38-q75",
    "leiId": "clt",
    "numero": "4",
    "ref": "CLT · Art. 4º",
    "area": "Trabalho",
    "q": "Você advoga para uma rede de farmácias e recebeu uma petição inicial de reclamação trabalhista para elaborar defesa acerca de pedido de tempo despendido com troca de uniforme. No caso, alega o autor que levava cerca de 20 minutos para vestir o uniforme, composto por calça social comum, camisa social simples e sapato comum, só podendo registrar o ponto já uniformizado. Afirma, ainda, que levava o uniforme diariamente para casa para higienizá-lo, podendo chegar às dependências do empregador já uniformizado. Sobre a hipótese apresentada, observadas as normas da CLT, assinale a opção que você apresentaria em defesa de sua cliente.",
    "alts": [
      "O tempo despendido para a troca de uniforme sempre será computado na duração do trabalho, pois o empregado já se encontra nas dependências do empregador. Já o tempo despendido na higienização não deve ser computado.",
      "Inexistindo obrigatoriedade de troca de uniforme nas dependências do empregador, o tempo despendido não é computado na jornada de trabalho. Tampouco deve ser computado o tempo de higienização.",
      "O tempo despendido na troca de uniforme, assim como o gasto na higienização do mesmo, são computados na jornada de trabalho, pois estão relacionados diretamente com a função desempenhada e a obrigatoriedade de trabalhar com o uniforme.",
      "O tempo despendido na higienização do uniforme deverá ser computado na duração do trabalho, pois reduz o intervalo mínimo entre duas jornadas. Já a troca de uniforme comum não deve ser computado, porque não há obrigatoriedade de troca na empresa."
    ],
    "certa": 1,
    "porque": "Sem obrigatoriedade de trocar de uniforme nas dependências do empregador, esse tempo e o de higienização não são computados na jornada (CLT · Art. 4º).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 75"
  },
  {
    "id": "real-fgv-oab38-q76",
    "leiId": "clt",
    "numero": "879",
    "ref": "CLT · Art. 879",
    "area": "Trabalho",
    "q": "Tomás teve o pedido de sua reclamação trabalhista julgado procedente em parte. Com o trânsito em julgado, adveio a fase executória e o juiz lhe conferiu prazo para apresentar os cálculos atualizados, o que foi feito. Desse cálculo, a executada foi intimada a se manifestar, mas quedou-se inerte. Em seguida, após ratificação pelo calculista da Vara, o juiz homologou o cálculo de Tomás e citou o executado para pagamento. O executado apresentou guia de depósito do valor homologado e, 5 dias após, ajuizou embargos à execução, questionando os cálculos homologados, entendendo que estavam majorados. Diante da situação retratada e da previsão da CLT, assinale a afirmativa correta.",
    "alts": [
      "Os embargos não serão apreciados porque intempestivos, já que o prazo é de 3 dias úteis.",
      "Cabíveis embargos à execução no prazo de até 5 dias úteis após a garantia do juízo, daí, o mérito dele será apreciado.",
      "Há preclusão porque a empresa silenciou acerca dos cálculos, logo o mérito dos embargos não será apreciado.",
      "Os embargos são tempestivos, não há preclusão mas faltou realizar o preparo com acréscimo de 30%, daí o mérito não será apreciado."
    ],
    "certa": 2,
    "porque": "Intimada a se manifestar sobre os cálculos de liquidação e silenciando, a executada não pode impugná-los depois nos embargos à execução (CLT · Art. 879).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 76"
  },
  {
    "id": "real-fgv-oab38-q77",
    "leiId": "clt",
    "numero": "844",
    "ref": "CLT · Art. 844",
    "area": "Trabalho",
    "q": "Pedro Arnaldo ajuizou reclamação trabalhista em face da ex-empregadora. No dia da audiência, rejeitada a possibilidade de acordo, o feito foi contestado. A parte ré, porém, requereu o adiamento em razão da ausência de uma testemunha, que estava intimada regularmente. Na audiência seguinte Pedro Arnaldo, sem qualquer justificativa, não compareceu. Diante disso, nos termos da CLT e do entendimento jurisprudencial consolidado do TST, assinale a afirmativa correta.",
    "alts": [
      "A ausência do reclamante, quando adiada a instrução após contestada a ação em audiência, não importa arquivamento do processo.",
      "A ausência do reclamante importará no arquivamento do feito na hipótese.",
      "O feito deverá ser novamente adiado para o comparecimento do reclamante, que não deu causa ao adiamento anterior.",
      "Ausente o interesse de agir, o feito deverá ser extinto sem resolução do mérito."
    ],
    "certa": 0,
    "porque": "Contestada a ação em audiência adiada, a ausência posterior do reclamante não importa arquivamento do processo (CLT · Art. 844).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 77"
  },
  {
    "id": "real-fgv-oab38-q78",
    "leiId": "clt",
    "numero": "855-B",
    "ref": "CLT · Art. 855-B",
    "area": "Trabalho",
    "q": "Leonardo Pereira e Panificação Pão Fresquinho Ltda. decidiram, amigavelmente, encerrar a relação de emprego mantida entre eles. Porém, as verbas rescisórias não eram incontroversas, uma vez que discutiam diferenças de horas extras e reflexos; trabalho em feriados e reflexos; intervalo para alimentação e descanso; além de adicional de insalubridade. Sendo assim, após muito conversarem, chegaram a um bom termo. Contudo, para segurança jurídica de ambos, gostariam que a avença fosse chancelada pela Justiça do Trabalho. Para isso, de acordo com o texto da CLT em vigor, as partes deverão",
    "alts": [
      "fazer uso do jus postulandi e ajuizar uma reclamação trabalhista do empregado em face do empregador com todos os pedidos, e, no dia designado para a audiência, deverão comparecer e celebrar o acordo.",
      "fazer uso do jus postulandi e dar entrada no processo de homologação de transação extrajudicial em petição conjunta e aguardar a homologação do juiz.",
      "estar representadas por advogados independentes que darão entrada em petição conjunta do processo de homologação de transação extrajudicial.",
      "estar representadas por advogado, que poderá ser comum a ambas, e darão entrada em petição conjunta do processo de homologação de transação extrajudicial."
    ],
    "certa": 2,
    "porque": "A homologação de transação extrajudicial exige petição conjunta e advogados independentes para empregado e empregador (CLT · Art. 855-B).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 78"
  },
  {
    "id": "real-fgv-oab38-q79",
    "leiId": "clt",
    "numero": "895",
    "ref": "CLT · Art. 895",
    "area": "Trabalho",
    "q": "Depois de fracassar a tentativa pacífica de negociação para realizar uma convenção coletiva de âmbito municipal, o sindicato dos empregados ajuizou dissídio coletivo que, depois de regularmente processado nos moldes da Lei, recebeu sua sentença normativa. Ocorre que o sindicato dos empregadores não concorda com algumas das cláusulas fixadas, e pretende recorrer da decisão. Diante da situação retratada e dos termos da CLT, assinale a afirmativa correta.",
    "alts": [
      "Caberá recurso ordinário para o TST.",
      "Por se tratar de sentença normativa, é irrecorrível.",
      "Caberá recurso de revista para o TST.",
      "Caberá recurso ordinário para o TRT."
    ],
    "certa": 0,
    "porque": "Da decisão em dissídio coletivo de âmbito municipal cabe recurso ordinário para o Tribunal Superior do Trabalho (CLT · Art. 895).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 79"
  },
  {
    "id": "real-fgv-oab38-q80",
    "leiId": "clt",
    "numero": "793-C",
    "ref": "CLT · Art. 793-C",
    "area": "Trabalho",
    "q": "Você advoga para um ex-empregado, em sede de reclamação trabalhista em face de uma sociedade empresária, e também em face dos sócios desta. O curso processual vem sendo bastante conturbado. A parte ré deduziu fatos manifesta e notoriamente inverídicos em juízo; ela vem utilizando meios e modos de retardar o desfecho processual, arrolando testemunhas que não são localizadas, requerendo a substituição de testemunhas e provocando adiamentos desnecessários de audiências, no intuito de suscitar eventual futura nulidade. Seu cliente perguntou se as condutas poderiam ensejar o requerimento e consequente condenação em litigância de má-fé, em razão de considerar que tais condutas representam procedimento contrário à boa ordem processual. Nesse sentido, de acordo com o texto da CLT, assinale a afirmativa correta.",
    "alts": [
      "Não é vedado a parte promover incidentes processuais sem fundamento, com intuito de retardar o andamento processual, já que o amplo direito de defesa é assegurado constitucionalmente.",
      "Os valores da multa de litigância de má-fé sempre incidem sobre o valor da causa, ainda que irrisório o valor, pois existem as demais reparações previstas na lei.",
      "Não constitui conduta passível de litigância de má-fé a parte formular alegações em sede de contestação contrárias a texto expresso de lei, pois cabe ao juiz rechaçar a alegação.",
      "As condutas ensejam litigância de má-fé e têm previsão legal, sendo passíveis de multa superior a 1% e inferior a 10% sobre o valor corrigido da causa, entre outras penalidades."
    ],
    "certa": 3,
    "porque": "O litigante de má-fé paga multa superior a 1% e inferior a 10% do valor corrigido da causa, além de indenização e honorários (CLT · Art. 793-C).",
    "origem": "real",
    "fonte": "FGV · OAB 38º Exame · Questão 80"
  },
  {
    "id": "real-fgv-oab39-q1",
    "leiId": "estatuto-advocacia",
    "numero": "17-B",
    "ref": "EAOAB · Art. 17-B",
    "area": "Processo",
    "q": "Mariana deseja ingressar no quadro da Sociedade de Advogados XYZ, na qualidade de associada, sem vínculo de emprego. Ao pesquisar a legislação que rege a parceria em questão, Mariana descobriu que constitui cláusula essencial do contrato de associação",
    "alts": [
      "a qualificação das partes, com referência expressa à inscrição no Conselho Seccional da OAB competente.",
      "a identificação da parte que terá a responsabilidade exclusiva pelos riscos e pelas receitas decorrentes da prestação do serviço.",
      "a forma de repartição da responsabilidade pelo fornecimento de condições materiais necessárias à execução dos serviços entre as partes, vedada a atribuição da totalidade das despesas exclusivamente a uma delas.",
      "a estabilidade da parceria, materializada na ausência de prazo determinado para a duração do contrato."
    ],
    "certa": 0,
    "porque": "É cláusula essencial do contrato de associação a qualificação das partes, com referência expressa à inscrição no Conselho Seccional da OAB (EAOAB · Art. 17-B).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 1"
  },
  {
    "id": "real-fgv-oab39-q2",
    "leiId": "estatuto-advocacia",
    "numero": "7",
    "ref": "EAOAB · Art. 7º",
    "area": "Processo",
    "q": "Alice Santos, advogada, está sendo investigada criminalmente por ter, supostamente, cometido fraude contra o sistema previdenciário, em conjunto com Robson Lima, seu cliente, e Leonardo Melo, seu ex-cliente. O órgão competente do Ministério Público consulta a Dra. Alice Santos sobre seu interesse em efetuar colaboração premiada. Com base na legislação aplicável, assinale a afirmativa que apresenta, corretamente, o que ela concluiu.",
    "alts": [
      "Poderá efetuar colaboração premiada contra Leonardo Melo, já que ele não ostenta mais a condição de seu cliente.",
      "Poderá efetuar colaboração premiada contra Robson Lima, por se tratar de cliente que está sendo formalmente investigado como co-autor pela prática do mesmo crime.",
      "Caso efetue colaboração premiada contra Robson Lima, estará sujeita a processo disciplinar, que poderá culminar na aplicação da pena de suspensão.",
      "Caso efetue colaboração premiada contra Leonardo Melo, estará sujeita às penas do crime de violação do segredo profissional."
    ],
    "certa": 3,
    "porque": "É vedado ao advogado celebrar colaboração premiada contra quem seja ou tenha sido seu cliente, sob pena de violar o segredo profissional (EAOAB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 2"
  },
  {
    "id": "real-fgv-oab39-q3",
    "leiId": "estatuto-advocacia",
    "numero": "7",
    "ref": "EAOAB · Art. 7º",
    "area": "Processo",
    "q": "Durante audiência de instrução e julgamento da qual participou na qualidade de advogado, Robson foi comprovadamente ofendido por palavras desferidas pelo juiz que presidia o ato. Abalado em razão desse fato, Robson decide buscar as informações necessárias para obter desagravo público perante o Conselho Seccional competente da OAB. A esse respeito, assinale a afirmativa correta.",
    "alts": [
      "O relator deverá solicitar informações da autoridade ofensora, como condição para a concessão do desagravo.",
      "Não há previsão legal ou regulamentar de prazo máximo para concessão do desagravo, em caso de acolhimento do parecer do relator, aplicando-se o princípio da Duração Razoável do Processo.",
      "O desagravo será concedido em sessão realizada para essa finalidade, amplamente divulgada, sendo vedada, em qualquer caso, a concessão imediata.",
      "A sessão de desagravo deverá ser realizada, preferencialmente, no local onde a ofensa foi sofrida ou onde se encontre a autoridade ofensora."
    ],
    "certa": 3,
    "porque": "O advogado ofendido no exercício da profissão tem direito a desagravo público, em sessão preferencialmente no local da ofensa ou da autoridade ofensora (EAOAB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 3"
  },
  {
    "id": "real-fgv-oab39-q4",
    "leiId": "estatuto-advocacia",
    "numero": "8",
    "ref": "EAOAB · Art. 8º",
    "area": "Processo",
    "q": "Pedro, cidadão brasileiro, graduou-se em Direito em renomada instituição norte-americana. Caso deseje exercer no Brasil a profissão de advogado, Pedro deverá solicitar inscrição na Ordem dos Advogados do Brasil. Sobre a hipótese, assinale a opção que indica o requisito que, em tal ocasião, Pedro estará dispensado de apresentar.",
    "alts": [
      "Revalidação do título de graduação em Direito.",
      "Aprovação em Exame de Ordem.",
      "Ter sido admitido em estágio profissional de advocacia.",
      "Prestação de compromisso perante o conselho."
    ],
    "certa": 2,
    "porque": "Entre os requisitos para inscrição como advogado não está o estágio profissional de advocacia (EAOAB · Art. 8º).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 4"
  },
  {
    "id": "real-fgv-oab39-q5",
    "leiId": "estatuto-advocacia",
    "numero": "5",
    "ref": "EAOAB · Art. 5º",
    "area": "Processo",
    "q": "O advogado Edson foi contratado para prestar a um cliente assessoria jurídica quanto a uma questão imobiliária. Considerando o caso hipotético, assinale a afirmativa correta.",
    "alts": [
      "Edson pode prestar a assessoria de modo verbal. Também não é necessária a outorga de mandato ou formalização por contrato de honorários.",
      "Edson deve prestar a assessoria de modo escrito. Faz-se necessária a outorga de mandato, mesmo que não haja formalização por contrato de honorários.",
      "Edson pode prestar a assessoria de modo verbal. É necessária a outorga de mandato, mesmo que não haja formalização por contrato de honorários.",
      "Edson deve prestar a assessoria de modo escrito, mas não é necessária a outorga de mandato ou formalização por contrato de honorários."
    ],
    "certa": 0,
    "porque": "A consultoria e a assessoria jurídicas podem ser prestadas verbalmente ou por escrito, independentemente de mandato ou contrato de honorários (EAOAB · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 5"
  },
  {
    "id": "real-fgv-oab39-q6",
    "leiId": "estatuto-advocacia",
    "numero": "5",
    "ref": "EAOAB · Art. 5º",
    "area": "Processo",
    "q": "Luana, advogada especialista em Direito Civil, é procurada por Carla, que busca ajuizar demanda para obtenção de indenização por danos morais e materiais em face de seu vizinho. Ao tomar conhecimento dos fatos, Luana percebe que aquele era o último dia possível para o ajuizamento da ação, visto que a prescrição da pretensão de sua cliente se consumaria no dia seguinte. Luana, então, peticionou, perante o juízo competente, sem, contudo, ter tido tempo hábil para anexar aos autos a procuração de sua cliente, em razão da urgência decorrente da iminente prescrição. Nesse contexto, considerando as disposições do Estatuto da Ordem dos Advogados do Brasil, assinale a afirmativa correta.",
    "alts": [
      "A advogada Luana não pode postular em juízo ou fora dele sem procuração, ainda que em situação de alegada urgência.",
      "A urgência, por si só, não é suficiente para justificar a não apresentação da procuração, devendo ser conjugada com iminente risco à integridade física ou à vida do cliente.",
      "Luana não está obrigada a apresentar procuração, visto que o mandato conferido por seus clientes é presumido pelos fatos narrados na inicial e pela documentação que a instrui.",
      "No contexto da iminente prescrição da pretensão de sua cliente, Luana, afirmando urgência, pode atuar sem procuração, obrigando-se a apresentá-la no prazo de quinze dias, prorrogável por igual período."
    ],
    "certa": 3,
    "porque": "Afirmando urgência, a advogada pode atuar sem procuração, obrigando-se a apresentá-la em 15 dias, prorrogáveis por igual período (EAOAB · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 6"
  },
  {
    "id": "real-fgv-oab39-q7",
    "leiId": "estatuto-advocacia",
    "numero": "2",
    "ref": "EAOAB · Art. 2º",
    "area": "Processo",
    "q": "Bruno, advogado, compareceu à audiência de conciliação acompanhado de seu cliente Carlos, tendo-lhe sido conferidos poderes para transacionar em juízo ou fora dele. Na audiência, foi oferecida proposta de acordo pela parte adversa, que não foi aceita por Bruno, visto que conflitava flagrantemente com os interesses de seu cliente. Contrariado, o magistrado cassou a palavra de Bruno, determinando que não se manifestasse mais durante a audiência, visto que a opção de aceitar ou não o acordo seria de decisão única de Carlos, sem possibilidade de influência de seu patrono. Nesse contexto, de acordo com o Estatuto da Advocacia e Ordem dos Advogados do Brasil (OAB), assinale a afirmativa correta.",
    "alts": [
      "O magistrado agiu corretamente, considerando que tem o dever de manter a ordem dos trabalhos e, em sua atuação, deve fomentar a solução pacífica dos conflitos, que estava sendo inviabilizada pela resistência de Bruno ao acordo.",
      "A palavra de Bruno não poderia ter sido cassada sob o fundamento de que aceitar ou não o acordo é de decisão única de Carlos sem possibilidade de influência de seu patrono, vez que o advogado é indispensável à administração da justiça e deve orientar seu cliente.",
      "Em insistindo em falar com seu cliente sobre a aceitação ou não do acordo, a conduta de Bruno acarretará responsabilidade perante a OAB, em razão da violação da ordem hierárquica do magistrado.",
      "Em caso de manutenção da insubordinação de Bruno, o juiz poderá determinar que a seccional competente da Ordem dos Advogados do Brasil aplique a pena de suspensão das atividades de advocacia por ele desempenhadas, por prazo não inferior a dois anos."
    ],
    "certa": 1,
    "porque": "O advogado é indispensável à administração da justiça e deve orientar seu cliente, não podendo ter a palavra cassada por resistir a acordo contrário aos interesses dele (EAOAB · Art. 2º).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 7"
  },
  {
    "id": "real-fgv-oab39-q8",
    "leiId": "estatuto-advocacia",
    "numero": "15",
    "ref": "EAOAB · Art. 15",
    "area": "Processo",
    "q": "O advogado Pedro, regularmente inscrito na OAB, deseja ser sócio de determinada sociedade de advogados. É seu intuito, ainda, ser escolhido sócio administrador da mencionada sociedade de advogados. Não obstante, Pedro atua, e continuará atuando, como servidor da administração pública indireta. À luz do Estatuto da Advocacia e da OAB, assinale a afirmativa correta.",
    "alts": [
      "Pedro poderá ser sócio da sociedade de advogados e ocupar a posição de sócio administrador, exceto se for sujeito a regime de dedicação exclusiva.",
      "Há vedação legal a que Pedro seja sócio da sociedade de advogados.",
      "Pedro poderá ser sócio da sociedade de advogados. Todavia, não é autorizado que ocupe a posição de sócio administrador, independentemente do regime a que sujeito.",
      "Pedro poderá ser sócio da sociedade de advogados. De igual maneira, mesmo que o regime a que submetido seja de dedicação exclusiva, Pedro poderá ser sócio administrador da sociedade de advogados."
    ],
    "certa": 0,
    "porque": "O servidor da administração indireta pode ser sócio e sócio administrador de sociedade de advogados, exceto se sujeito a dedicação exclusiva (EAOAB · Art. 15).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 8"
  },
  {
    "id": "real-fgv-oab39-q11",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Emenda à Constituição inseriu novo direito social na Constituição Federal de 1988. Da análise do dispositivo normativo extraiu-se que a fruição do direito ali previsto somente seria possível com sua devida disciplina legal. Passados sete anos sem que o Congresso Nacional tivesse elaborado a referida regulamentação, mesmo após decisões do Supremo Tribunal Federal que reconheciam a mora e determinavam prazo razoável para a edição da norma regulamentadora, Fernando, que entende fazer jus a tal direito, procurou você, como advogado(a), a fim de saber se há alguma providência judicial a ser tomada para que possa usufruir do direito constitucionalmente previsto. Sobre a hipótese, de acordo com o sistema jurídico-constitucional vigente, assinale a afirmativa que apresenta, corretamente, sua orientação.",
    "alts": [
      "A via judicial não é cabível, posto que, com base no princípio da separação de poderes, somente a produção de lei regulamentadora pelo Congresso Nacional viabilizará a fruição do referido direito social.",
      "Fernando poderá ingressar com mandado de injunção perante o Superior Tribunal de Justiça, o qual, reconhecendo a existência de mora por parte do Congresso Nacional, poderá determinar que este Tribunal edite a lei regulamentadora imediatamente.",
      "O mandado de injunção, a ser impetrado por Fernando perante o Supremo Tribunal Federal, pode ser utilizado para requerer que o Tribunal estabeleça as condições em que se dará o exercício do referido direito social, de modo a permitir a sua fruição.",
      "Fernando tem a possibilidade de ajuizar uma ação direta de inconstitucionalidade por omissão perante o Supremo Tribunal Federal, requerendo que o Tribunal promova sua implementação imediata para todos que façam jus ao direito social."
    ],
    "certa": 2,
    "porque": "No mandado de injunção, o STF pode estabelecer as condições para o exercício do direito constitucional inviabilizado pela falta de norma regulamentadora (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 11"
  },
  {
    "id": "real-fgv-oab39-q12",
    "leiId": "constituicao-federal",
    "numero": "102",
    "ref": "CF/88 · Art. 102",
    "area": "Constitucional",
    "q": "O Presidente da República promulgou a Lei Federal XX/2022, versando sobre certa matéria, que também poderia ser objeto de medida provisória. Tal lei vem sendo aplicada normalmente por diversos órgãos judiciais e administrativos do País. No entanto, convicto da inconstitucionalidade da Lei Federal XX/2022, um legitimado resolveu ajuizar ação direta de inconstitucionalidade (ADI) perante o Supremo Tribunal Federal (STF) contra o referido diploma legal. No julgamento da ADI, o Plenário do STF resolve, por maioria absoluta de seis Ministros, julgar procedente o pedido e declarar a inconstitucionalidade da Lei Federal XX/2022. Com base na situação hipotética apresentada, assinale a opção que está de acordo com o sistema brasileiro de controle de constitucionalidade.",
    "alts": [
      "A decisão final de mérito do STF no julgamento da ADI em tela vincula todo o Poder Judiciário, incluindo o próprio Pleno do Tribunal.",
      "O Presidente da República poderá editar medida provisória sobre a matéria, porque, ao exercer função legislativa, não está vinculado à decisão definitiva de mérito do STF, proferida em sede de ADI.",
      "A decisão definitiva de mérito proferida pelo STF no julgamento da referida ADI produz eficácia erga omnes, porque vincula plenamente todos os três Poderes do Estado (Executivo, Legislativo e Judiciário).",
      "Apenas a Administração Pública direta, nas esferas federal, estadual e municipal, está vinculada à decisão definitiva de mérito proferida pelo STF em sede de ADI."
    ],
    "certa": 1,
    "porque": "As decisões definitivas de mérito do STF em ADI têm eficácia erga omnes e efeito vinculante sobre Judiciário e administração, mas não sobre o Legislativo (CF/88 · Art. 102).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 12"
  },
  {
    "id": "real-fgv-oab39-q13",
    "leiId": "constituicao-federal",
    "numero": "103-A",
    "ref": "CF/88 · Art. 103-A",
    "area": "Constitucional",
    "q": "À luz de um caso concreto, que envolvia um cliente do escritório, dois advogados iniciaram um debate sobre a relevância do instituto da Súmula Vinculante como instrumento de interpretação. O primeiro advogado ressaltou que a importância destas súmulas é justificada por vincularem todas as estruturas estatais de poder, com exceção do Supremo Tribunal Federal (STF), criando, assim, uma estabilidade jurídica dos significados da Constituição. O segundo advogado disse que achava que o colega estava equivocado, pois o STF também estaria vinculado ao seu entendimento. Sobre o impasse surgido, de acordo com o sistema jurídico-constitucional brasileiro, assinale a afirmativa correta.",
    "alts": [
      "Os dois advogados estão equivocados, pois as súmulas vinculantes não vinculam o STF, que as edita e revê, nem tampouco o Poder Legislativo, que possui plena autonomia para legislar, mesmo em sentido contrário ao das súmulas vinculantes.",
      "Os dois advogados estão equivocados, pois as súmulas vinculantes não vinculam o STF, que as edita e revê, nem tampouco o Superior Tribunal de Justiça, por ser o intérprete da legislação federal.",
      "O primeiro advogado está certo e o segundo errado, pois as súmulas vinculantes, de acordo com a Constituição, vinculam todas as estruturas estatais de poder, com exceção apenas do STF, que zela pela adaptabilidade da Constituição à realidade.",
      "O segundo advogado está certo e o primeiro equivocado, pois as súmulas vinculantes, de acordo com a Constituição, vinculam todas as estruturas estatais de poder, sem exceção, em razão da rigidez constitucional."
    ],
    "certa": 0,
    "porque": "A súmula vinculante vincula Judiciário e administração pública, mas não o STF que a edita nem o Poder Legislativo (CF/88 · Art. 103-A).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 13"
  },
  {
    "id": "real-fgv-oab39-q14",
    "leiId": "constituicao-federal",
    "numero": "102",
    "ref": "CF/88 · Art. 102",
    "area": "Constitucional",
    "q": "Vários municípios, pertencentes a diferentes estados-membros da Federação, vêm reproduzindo o teor da Lei XXX/2019, do Município Alfa. Esses diplomas vêm causando grande polêmica no mundo jurídico, já que diversos Tribunais de Justiça têm se dividido quanto à constitucionalidade ou inconstitucionalidade das referidas leis municipais. Os componentes da Mesa do Senado Federal, cientes da insegurança que tal divergência gera ao ambiente jurídico, analisam a possibilidade de, diante da grande disparidade das posições assumidas pelos diversos Tribunais de Justiça, ajuizar uma Ação Declaratória de Constitucionalidade (ADC). Em consonância com o sistema jurídico-constitucional brasileiro, assinale a opção que deve ser apresentada aos componentes da Mesa do Senado Federal.",
    "alts": [
      "A ação prevista não geraria os resultados esperados quanto à segurança jurídica, pois uma decisão nesta espécie de ação não produz efeitos erga omnes.",
      "A Mesa do Senado Federal não possui legitimidade ativa para a proposição de ação de controle concentrado do tipo apresentado.",
      "Embora a decisão proferida na ação produza efeitos erga omnes, as normas municipais não poderiam ser objeto de avaliação por esta ação específica.",
      "A Lei XXX/2019, em razão da natureza do ente federativo que a produziu, somente pode ser objeto de análise pela via do controle difuso de constitucionalidade."
    ],
    "certa": 2,
    "porque": "A ação declaratória de constitucionalidade só pode ter por objeto lei ou ato normativo federal, não lei municipal (CF/88 · Art. 102).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 14"
  },
  {
    "id": "real-fgv-oab39-q15",
    "leiId": "constituicao-federal",
    "numero": "28",
    "ref": "CF/88 · Art. 28",
    "area": "Constitucional",
    "q": "Bento de Souza, governador do Estado Alfa, reconhecido como grande gestor público, foi indicado para assumir a presidência da Petrobras pelo Presidente da República. Honrado com o convite e inclinado a aceitá-lo, busca orientação com seu advogado(a) a respeito da possibilidade de cumular os dois cargos. Com base no ordenamento jurídico-constitucional brasileiro, assinale a opção que indica a orientação dada pelo(a) advogado(a).",
    "alts": [
      "Na eventualidade de Bento aceitar o convite para assumir a presidência da Petrobras, perderá o mandato de governador do Estado Alfa.",
      "Bento pode assumir o cargo na Petrobras, caso peça licença do cargo para o qual foi eleito, a ele podendo retornar, caso se exonere do cargo na sociedade de economia mista.",
      "Bento pode acumular os dois cargos públicos, devendo optar pela remuneração de Governador ou pela remuneração de presidente da Petrobras.",
      "Bento, após sua diplomação, mesmo que renunciasse ao cargo de governador, está proibido de assumir, no período para o qual foi eleito, o cargo de presidente da Petrobras."
    ],
    "certa": 0,
    "porque": "O governador que aceita cargo ou função na administração pública indireta perde o mandato (CF/88 · Art. 28).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 15"
  },
  {
    "id": "real-fgv-oab39-q16",
    "leiId": "constituicao-federal",
    "numero": "24",
    "ref": "CF/88 · Art. 24",
    "area": "Constitucional",
    "q": "O Governador do Estado Alfa, recém-empossado, apresentou projeto de lei à Assembleia Legislativa no qual propôs políticas de proteção específicas, direcionadas às pessoas com deficiência no âmbito do seu Estado, visto ser esta uma de suas pautas durante a campanha eleitoral. Com base na situação hipotética narrada e no sistema jurídico-constitucional brasileiro, em relação ao projeto de lei, assinale a opção correta.",
    "alts": [
      "A competência para legislar sobre a proteção das pessoas com deficiência é matéria de interesse local, de competência dos Municípios.",
      "Os Estados podem legislar concorrentemente com a União sobre a matéria.",
      "À União compete, privativamente, legislar sobre a proteção das pessoas com deficiência.",
      "O projeto de lei está de acordo com a CRFB/88, visto que trata de matéria que o texto constitucional dispõe, expressamente, ser afeta à competência residual dos Estados."
    ],
    "certa": 1,
    "porque": "União, Estados e Distrito Federal legislam concorrentemente sobre proteção e integração social das pessoas com deficiência (CF/88 · Art. 24).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 16"
  },
  {
    "id": "real-fgv-oab39-q17",
    "leiId": "inclusao",
    "numero": "3",
    "ref": "Lei 13.146/2015 · Art. 3º",
    "area": "Social",
    "q": "Você, como advogado(a), recebeu uma família cujo filho mais velho é pessoa com deficiência. Na conversa inicial, os pais relataram algumas situações em que certas barreiras eram verdadeiros obstáculos para que seu filho pudesse exercer seus direitos. Com base no Estatuto da Pessoa com Deficiência, cabe a você, como advogado(a), esclarecer que uma das barreiras mais significativas é a atitudinal. Assinale a afirmativa que a caracteriza.",
    "alts": [
      "Os obstáculos existentes nas vias e nos espaços públicos e privados abertos ao público ou de uso coletivo.",
      "Os comportamentos que impedem a participação social da pessoa com deficiência em igualdade de condições e oportunidades com as demais pessoas.",
      "As barreiras que ocorrem nos edifícios públicos e privados, bem como nos sistemas e meios de transportes de uso coletivo.",
      "Os meios que dificultam a expressão ou o recebimento de mensagens e de informações por intermédio de sistemas de comunicação e de tecnologia da informação."
    ],
    "certa": 1,
    "porque": "Barreiras atitudinais são comportamentos que impedem a participação social da pessoa com deficiência em igualdade de condições e oportunidades (Lei 13.146/2015 · Art. 3º).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 17"
  },
  {
    "id": "real-fgv-oab39-q20",
    "leiId": "constituicao-federal",
    "numero": "17",
    "ref": "CF/88 · Art. 17",
    "area": "Constitucional",
    "q": "Joana, deputada estadual no Estado Alfa, vinha recebendo inúmeras críticas de alguns correligionários do seu partido político. Apesar do amplo apoio popular que recebia, para sua surpresa, não foi escolhida, na convenção partidária, para concorrer à reeleição ao cargo de deputada estadual. A esse respeito, assinale a afirmativa correta.",
    "alts": [
      "Como Joana busca a reeleição, deve ser considerada candidata nata.",
      "A deliberação adotada na convenção partidária é lícita, caso tenha sido adotada por maioria absoluta.",
      "Os partidos políticos têm autonomia para a escolha dos seus candidatos, observados os balizamentos legais.",
      "Joana pode requerer pessoalmente o registro de sua candidatura, ainda que não tenha sido aprovada na convenção partidária."
    ],
    "certa": 2,
    "porque": "Os partidos políticos têm autonomia para definir sua organização e escolher seus candidatos, observados os balizamentos legais (CF/88 · Art. 17).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 20"
  },
  {
    "id": "real-fgv-oab39-q21",
    "leiId": "lindb",
    "numero": "14",
    "ref": "LINDB · Art. 14",
    "area": "Civil",
    "q": "Em uma disputa judicial estabelecida no Brasil referente a um contrato de compra e venda internacional de mercadorias, regido por lei estrangeira, uma sociedade empresária a invocou para fundamentar a sua pretensão perante a outra parte. Você, como advogado(a) especializado(a) em Direito Internacional, foi procurado(a) pela sociedade para avaliar a validade de invocar a lei estrangeira no caso em tela. Sobre a hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "A alegação de lei estrangeira pelos litigantes viola a ordem pública.",
      "A parte que invocar a lei estrangeira provar-lhe-á o texto e a vigência, se assim o juiz determinar diante do seu desconhecimento daquela.",
      "A alegação de lei estrangeira pelos litigantes depende da concordância da parte contrária.",
      "Ao juiz é vedado transferir o encargo de comprovar o teor e a vigência da lei estrangeira à parte."
    ],
    "certa": 1,
    "porque": "Quem invoca lei estrangeira deve provar-lhe o texto e a vigência, se o juiz assim determinar por desconhecê-la (LINDB · Art. 14).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 21"
  },
  {
    "id": "real-fgv-oab39-q22",
    "leiId": "cpc",
    "numero": "21",
    "ref": "CPC · Art. 21",
    "area": "Processo",
    "q": "Um jato privado, de propriedade de empresa inglesa, causou um acidente ao colidir com uma aeronave comercial brasileira em território nacional, provocando várias mortes, entre passageiros e tripulantes. A família de uma das vítimas brasileiras propõe uma ação contra a empresa inglesa no Brasil, formulando pedido de reparação por danos materiais e morais. A empresa ré alega que a competência para julgar o caso é da justiça inglesa. Sobre a hipótese apresentada, segundo o direito brasileiro, assinale a afirmativa correta.",
    "alts": [
      "O acidente ocorreu no Brasil e, assim, a justiça brasileira é competente para julgá-lo.",
      "A ré é uma empresa estrangeira que não opera no Brasil, o que impede a justiça brasileira de julgar o caso.",
      "A justiça brasileira é competente para julgar o caso, porque a vítima é brasileira.",
      "O caso deve ser remetido por carta rogatória à justiça inglesa, a quem cabe julgá-lo."
    ],
    "certa": 0,
    "porque": "A autoridade judiciária brasileira é competente para julgar fato ocorrido no Brasil, ainda que o réu seja empresa estrangeira (CPC · Art. 21).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 22"
  },
  {
    "id": "real-fgv-oab39-q23",
    "leiId": "constituicao-federal",
    "numero": "167",
    "ref": "CF/88 · Art. 167",
    "area": "Constitucional",
    "q": "Em um determinado ano, diante de grave impasse entre o Poder Executivo federal e o Congresso Nacional, o que vem dificultando a aprovação das leis orçamentárias, e em face da relevância e urgência em autorizar a realização de uma série de despesas públicas, o chefe do Poder Executivo avalia a hipótese de adotar Medidas Provisórias para legislar sobre o tema, especialmente sobre o plano plurianual, diretrizes orçamentárias, orçamento anual, abertura de créditos suplementares, especiais e extraordinários. Diante desse cenário, à luz da CRFB/88, assinale a afirmativa correta.",
    "alts": [
      "A Medida Provisória pode ser usada apenas para abrir crédito suplementar ou especial voltado a atender a despesas de saúde e educação.",
      "A instituição da lei de diretrizes orçamentárias e da lei do orçamento anual, em caso de urgência e relevância, pode ser feita por Medida Provisória, mas não a instituição do Plano Plurianual.",
      "A abertura de crédito extraordinário por meio de Medida Provisória somente será admitida para atender a despesas imprevisíveis e urgentes, como as decorrentes de guerra, comoção interna ou calamidade pública.",
      "A Medida Provisória para dispor sobre qualquer matéria orçamentária, pode ser editada, desde que haja relevância e urgência, e que seja aprovada pelo Congresso Nacional no prazo de 60 (sessenta) dias."
    ],
    "certa": 2,
    "porque": "Crédito extraordinário por medida provisória só cabe para despesas imprevisíveis e urgentes, como guerra, comoção interna ou calamidade pública (CF/88 · Art. 167).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 23"
  },
  {
    "id": "real-fgv-oab39-q24",
    "leiId": "constituicao-federal",
    "numero": "166-A",
    "ref": "CF/88 · Art. 166-A",
    "area": "Constitucional",
    "q": "O deputado federal José, por meio das emendas individuais impositivas constitucionalmente previstas que a ele competem, deseja destinar recursos para o Município Alfa. Contudo, deseja fazê-lo por meio de repasses diretos ao referido Município, independentemente de celebração de convênio ou de instrumento congênere. Assinale a opção que indica o instrumento constitucional que ele deve adotar.",
    "alts": [
      "Transferência especial.",
      "Transferência com finalidade definida.",
      "Transferência individual.",
      "Transferência extraordinária."
    ],
    "certa": 0,
    "porque": "As emendas individuais podem destinar recursos a Estados e municípios por transferência especial, sem convênio ou instrumento congênere (CF/88 · Art. 166-A).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 24"
  },
  {
    "id": "real-fgv-oab39-q25",
    "leiId": "ctn",
    "numero": "123",
    "ref": "CTN · Art. 123",
    "area": "Tributário",
    "q": "João e José receberam um imóvel residencial situado no Município Alfa por herança de seus pais. Em janeiro de 2017, com autorização de José (menor de idade), seu irmão e tutor João (maior de idade), assina como único locador um contrato de aluguel do referido imóvel com Joaquim, com prazo determinado de 3 (três) anos, constando cláusula expressa de que o locatário será o único responsável pelo pagamento de todos os impostos e taxas do imóvel locado, exonerando o locador de tal obrigação. Em dezembro de 2021, João e José são surpreendidos com uma ação de execução fiscal movida em face de ambos pelo Município Alfa para cobrança do IPTU do imóvel locado referente a todo o exercício fiscal de 2018. Diante desse cenário e à luz do Código Tributário Nacional, a ação de execução fiscal",
    "alts": [
      "somente poderia ter sido ajuizada em face de Joaquim, único devedor do IPTU, conforme cláusula expressa contratual.",
      "somente poderia ter sido ajuizada em face de João, único que figurou no contrato como locador e dotado de capacidade tributária e processual.",
      "foi corretamente ajuizada, uma vez que João e José respondem pelo tributo devido, ainda que este último seja menor de idade.",
      "não podia ter sido ajuizada por já estar o crédito tributário prescrito."
    ],
    "certa": 2,
    "porque": "Convenções particulares sobre responsabilidade pelo pagamento de tributos não podem ser opostas à Fazenda Pública (CTN · Art. 123).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 25"
  },
  {
    "id": "real-fgv-oab39-q26",
    "leiId": "ctn",
    "numero": "43",
    "ref": "CTN · Art. 43",
    "area": "Tributário",
    "q": "No ano de 2022, os sindicatos de enfermeiros e de médicos do Estado Alfa firmaram convenção coletiva de trabalho (CCT) com os hospitais daquele estado para que a remuneração paga pelo trabalho realizado nos plantões em final de semana passasse a ter a nomenclatura de “indenização de plantões”. Assim, não seria mais necessária a retenção na fonte do respectivo Imposto sobre a Renda de Pessoa Física (IRPF) quanto a esta parcela, aumentando, como consequência, o valor líquido de salário que os médicos e enfermeiros receberiam mensalmente. O médico João, que sempre cumpriu corretamente suas obrigações tributárias, preocupado com o decidido naquela CCT, procura o seu advogado para emitir um parecer sobre aquela situação. Diante desse cenário, à luz do Código Tributário Nacional, assinale a afirmativa correta.",
    "alts": [
      "Em razão da natureza indenizatória que esta verba passou a ter, o IRPF não incide sobre tal parcela.",
      "Embora não tenha caráter indenizatório, sobre tal parcela não haverá incidência de IRPF por se tratar de uma decisão tomada em convenção coletiva de trabalho (CCT).",
      "Uma vez que se trata de classificação de verbas estabelecida por convenção coletiva de trabalho (CCT), que tem força de lei, haverá hipótese de isenção tributária de IRPF, a qual não se confunde com a não incidência.",
      "Deverá ser retido na fonte o IRPF sobre as verbas com a nova denominação “indenização de plantões”, pois a incidência do imposto sobre a renda independe da denominação do rendimento."
    ],
    "certa": 3,
    "porque": "A incidência do imposto de renda independe da denominação do rendimento, ainda que chamado de indenização por convenção coletiva (CTN · Art. 43).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 26"
  },
  {
    "id": "real-fgv-oab39-q27",
    "leiId": "constituicao-federal",
    "numero": "150",
    "ref": "CF/88 · Art. 150",
    "area": "Tributário",
    "q": "Um grupo de empresários da área têxtil decidiu criar um sindicato dos empregadores daquele setor, para fins de representação e defesa dos interesses da categoria econômica. Na assembleia geral ordinária constitutiva da instituição e para elaboração do estatuto social, surgiu a dúvida a respeito da possibilidade de obtenção da imunidade tributária sobre o patrimônio, renda ou serviços das entidades sindicais. Presente uma equipe de advogados, estes são incitados a se manifestarem a respeito. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "Não há previsão constitucional para imunidade tributária de impostos de sindicato de empregadores.",
      "O setor têxtil se trata de categoria econômica que não permite o enquadramento na imunidade tributária de impostos dos sindicatos.",
      "Tal sindicato faz jus à imunidade tributária de impostos, desde que exerça suas atividades sem finalidade lucrativa e atenda ao requisito de não distribuição de qualquer parcela do seu patrimônio ou renda.",
      "Desde que os recursos provenientes das contribuições associativas sejam aplicados exclusivamente na sua área de atuação e vinculados a suas finalidades essenciais, tal sindicato poderá gozar da imunidade tributária de impostos."
    ],
    "certa": 0,
    "porque": "A imunidade de impostos alcança entidades sindicais dos trabalhadores, sem previsão para sindicato de empregadores (CF/88 · Art. 150).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 27"
  },
  {
    "id": "real-fgv-oab39-q28",
    "leiId": "constituicao-federal",
    "numero": "148",
    "ref": "CF/88 · Art. 148",
    "area": "Tributário",
    "q": "Diante da calamidade pública decretada pela União, por força da pandemia da “Gripe-22XY”, foi editada a Lei Ordinária Federal nº XX/2022, de 01/05/2022, estabelecendo sua vigência e eficácia imediata, instituindo empréstimo compulsório para atender a despesas extraordinárias na área sanitária para enfrentamento da pandemia. Diante desse cenário, a instituição e a cobrança do empréstimo compulsório",
    "alts": [
      "podem ser feitas, por cumprir o requisito constitucional de ser voltada a “atender a despesas extraordinárias, decorrentes de calamidade pública”.",
      "são válidas, por atenderem ao princípio da legalidade tributária.",
      "desrespeitam o princípio da anterioridade tributária nonagesimal.",
      "violou a exigência de ser veiculada mediante Lei Complementar."
    ],
    "certa": 3,
    "porque": "O empréstimo compulsório só pode ser instituído por lei complementar, nas hipóteses constitucionais (CF/88 · Art. 148).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 28"
  },
  {
    "id": "real-fgv-oab39-q30",
    "leiId": "processo-adm",
    "numero": "56",
    "ref": "Lei 9.784/1999 · Art. 56",
    "area": "Administrativo",
    "q": "No ano de 2020, o Município Alfa, por meio da Secretaria Municipal de Saúde, realizou concurso público para o cargo de médico. Não obstante a inexistência de previsão legal, no curso do certame, a Secretaria de Saúde incluiu como fase do concurso exame psicotécnico e eliminou diversos candidatos. O candidato Antônio apresentou os requerimentos administrativos cabíveis para tentar reverter a decisão, mas não obteve êxito. Assim sendo, Antônio ajuizou reclamação constitucional junto ao Supremo Tribunal Federal, julgada procedente com base na Súmula Vinculante nº 44, do STF, que dispõe “Só por lei se pode sujeitar a exame psicotécnico a habilitação de candidato a cargo público”, tendo a Suprema Corte dado ciência à autoridade prolatora do ato ilegal e ao órgão competente para o julgamento do recurso. No ano de 2022, a Secretaria Municipal de Saúde publicou edital de novo concurso público, agora para o cargo de enfermeiro. Mantida a inexistência de lei prevendo o exame psicotécnico, mais uma vez, o Município Alfa incluiu o mencionado exame em fase do concurso e o mesmo Secretário Municipal eliminou do certame a candidata Maria. Na qualidade de advogado(a) de Maria, com base na Lei nº 9.784/99, integralmente aplicável ao Município Alfa por força de lei local, você deve",
    "alts": [
      "impetrar mandado de segurança, observado o prazo decadencial de 180 (cento e oitenta dias), pleiteando a anulação de todo concurso, em razão de descumprimento de súmula vinculante do STF.",
      "ajuizar ação popular, requerendo a nomeação de Maria e a condenação do Secretário Municipal de Saúde por crime de responsabilidade, pela inobservância reiterada de súmula vinculante do STF.",
      "propor ação anulatória do ato de eliminação de Maria e de afastamento cautelar do Secretário Municipal de Saúde, pelo prazo de um ano, como medida punitiva pelas ilegalidades praticadas que afrontaram o interesse público.",
      "manejar pedido de reconsideração ao Secretário de Saúde, lhe alertando de que, em razão do julgamento de anterior reclamação pelo STF em caso semelhante, deve adequar sua decisão ao julgado da Suprema Corte, sob pena de responsabilização pessoal nas esferas cível, administrativa e penal."
    ],
    "certa": 3,
    "porque": "Contra decisão administrativa que contraria súmula vinculante, cabe pedido de reconsideração à autoridade prolatora, que deve adequar-se ao julgado do STF (Lei 9.784/1999 · Art. 56).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 30"
  },
  {
    "id": "real-fgv-oab39-q31",
    "leiId": "licitacoes",
    "numero": "76",
    "ref": "Lei 14.133/2021 · Art. 76",
    "area": "Administrativo",
    "q": "A Secretaria de Fazenda do Estado Alfa acabou de adquirir novos computadores, que substituíram os antigos equipamentos que serviam aos agentes públicos lotados no órgão. Sendo assim, os antigos equipamentos, que ainda funcionam, estão sem qualquer utilidade na pasta, razão pela qual o Secretário de Fazenda instaurou processo administrativo, visando à sua alienação. No bojo do citado processo, ficou consignada a existência de interesse público devidamente justificado para a alienação dos equipamentos, assim como já foi realizada sua avaliação. A sociedade empresária Sigma possui interesse em adquirir os computadores e, em consulta a seu advogado, foi informada de que, consoante dispõe a Lei nº 14.133/21, a alienação desses bens da Secretaria de Fazenda do Estado Alfa, em regra,",
    "alts": [
      "dependerá de licitação na modalidade leilão.",
      "exigirá autorização legislativa e dependerá de licitação na modalidade concorrência.",
      "será promovida mediante inexigibilidade de licitação, observados o interesse social e os critérios de oportunidade e conveniência.",
      "deverá ocorrer mediante prévia licitação, em modalidade compatível com o valor da avaliação dos equipamentos."
    ],
    "certa": 0,
    "porque": "A alienação de bens móveis da Administração, justificado o interesse público e feita a avaliação, depende em regra de licitação na modalidade leilão (Lei 14.133/2021 · Art. 76).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 31"
  },
  {
    "id": "real-fgv-oab39-q32",
    "leiId": "licitacoes",
    "numero": "74",
    "ref": "Lei 14.133/2021 · Art. 74",
    "area": "Administrativo",
    "q": "O Município Ômega pretende alugar o imóvel de propriedade de João, pois suas características de instalações e de localização tornam necessária sua escolha, uma vez que se trata de um prédio de três andares situado ao lado do principal hospital municipal, que, após as necessárias adaptações e investimentos, poderá sediar a Secretaria Municipal de Saúde, cuja sede atual não mais comporta todos seus setores. Desta forma, o Município Ômega instaurou processo administrativo, no bojo do qual já houve a certificação da inexistência de imóveis públicos vagos e disponíveis que atendam ao objeto pretendido, bem como foram juntadas informações com as justificativas que demonstram a singularidade do imóvel a ser locado pela Administração e que evidenciam vantagem para ela. João, que tem interesse em alugar seu imóvel, foi procurado por agentes públicos da Secretaria Municipal de Saúde para assinar o contrato administrativo, que será firmado expressamente sob o regime jurídico da nova Lei de Licitações, mediante dispensa de licitação e com valor compatível com o preço de mercado. Na qualidade de advogado(a) contratado por João, você lhe informou que, de acordo com a Lei nº 14.133/21, o contrato administrativo de locação",
    "alts": [
      "pode ser assinado com fundamento na dispensa de licitação, desde que haja prévias avaliação do bem e autorização do Prefeito Municipal.",
      "deve ser assinado com fundamento na inexigibilidade de licitação, desde que haja prévias avaliação do bem e autorização legal da Câmara Municipal.",
      "pode ser assinado com fundamento na dispensa de licitação, com avaliação prévia do bem, do seu estado de conservação e estimativa dos custos de adaptações para atender às necessidades de utilização da Secretaria Municipal de Saúde.",
      "deve ser assinado com fundamento na inexigibilidade de licitação, com avaliação prévia do bem, do seu estado de conservação, dos custos de adaptações, quando imprescindíveis às necessidades de utilização, e do prazo de amortização dos investimentos."
    ],
    "certa": 3,
    "porque": "A locação de imóvel singular pela Administração é hipótese de inexigibilidade de licitação, com avaliação prévia do bem, de sua conservação e dos custos de adaptação (Lei 14.133/2021 · Art. 74).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 32"
  },
  {
    "id": "real-fgv-oab39-q37",
    "leiId": "codigo-civil",
    "numero": "1589",
    "ref": "CC · Art. 1.589",
    "area": "Civil",
    "q": "Júlio Cesar e Thayane foram casados por 8 anos e tiveram 2 filhos. Como a separação foi amigável, o casal achou melhor não realizar qualquer medida judicial, acordando verbalmente o valor da pensão alimentícia que seria paga em benefício dos menores, bem como o esquema de convivência parental. Entretanto, 3 anos após a separação, Thayane resolveu reajustar o valor da pensão alimentícia. O que não foi aceito por Júlio Cesar. Como não conseguiram alcançar um acordo, já que Júlio Cesar não pagou os valores solicitados, Thayane decidiu suspender o contato do pai com os filhos. Sem poder ter contato com os filhos, Júlio Cesar procura você, como advogado(a), a fim de receber sua orientação. Assinale a opção que indica, corretamente, sua orientação.",
    "alts": [
      "A medida adotada por Thayane está correta, pois a mãe tem autonomia para suspender o contato do pai que não cumpre com seus deveres de prestar alimentos, resguardando, dessa forma, a proteção necessária ao desenvolvimento biopsíquico dos menores.",
      "Thayane pode impedir o contato de Júlio Cesar com o filho, já que, após a separação, o exercício da autoridade familiar é exclusivo da mãe, que tem o dever de garantir os direitos das crianças e dos adolescentes.",
      "Thayane não pode impedir a convivência de Júlio Cesar com os filhos em razão do não pagamento da pensão alimentícia nos valores que foram pleiteados, pois independentemente das questões pendentes com relação aos alimentos, a convivência dos filhos com os pais é um direito fundamental.",
      "Thayane não pode impedir o contato de Júlio Cesar com os filhos, já que, tanto os alimentos, quando a guarda e convivência parental jamais foram regularizadas judicialmente, limitando-se o casal a um acordo verbal."
    ],
    "certa": 2,
    "porque": "O pai ou a mãe que não detém a guarda pode visitar os filhos e tê-los em sua companhia, não podendo o outro impedir a convivência por falta de pagamento de alimentos (CC · Art. 1.589).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 37"
  },
  {
    "id": "real-fgv-oab39-q38",
    "leiId": "codigo-civil",
    "numero": "399",
    "ref": "CC · Art. 399",
    "area": "Civil",
    "q": "Marcelo alugou um cavalo do haras Galopante para, com ele, disputar uma corrida no dia 15, comprometendo-se a devolvê-lo no dia seguinte à corrida (dia 16). Entretanto, Marcelo se afeiçoou pelo animal e não o devolveu no prazo estipulado, usando-o para passeios em sua fazenda. O haras, com isso, deixou de alugar o animal para outro jóquei que pretendia correr com ele no dia 18 e já o havia reservado. Para completar, no dia 20, em um dos passeios com Marcelo, o cavalo se assustou com uma cobra e sofreu uma queda. No acidente, fraturou a perna e teve que ser sacrificado. Diante disso, assinale a opção que indica os prejuízos que o haras Galopante pode exigir de Marcelo devido à falta do cavalo.",
    "alts": [
      "Deve ser incluído o aluguel que deixou de receber do outro jóquei, mas não o equivalente do animal, porque Marcelo ficou liberado da responsabilidade pela impossibilidade da prestação a partir do dia 20, eis que decorrente de caso fortuito.",
      "Devem ser excluídos tanto o aluguel que receberia do outro jóquei, por se tratar de dano hipotético, como o equivalente do animal, pois Marcelo ficou liberado da responsabilidade pela impossibilidade da prestação a partir do dia 20, eis que decorrente de caso fortuito.",
      "Deve ser incluído o equivalente pecuniário do cavalo, tendo em vista a responsabilidade de Marcelo pela impossibilidade da prestação enquanto estava em mora, mas excluído o aluguel que receberia do outro jóquei, por se tratar de dano hipotético.",
      "Devem ser incluídos tanto o aluguel que deixou de receber do outro jóquei como o equivalente pecuniário do cavalo, tendo em vista a responsabilidade de Marcelo pela impossibilidade da prestação, enquanto estava em mora."
    ],
    "certa": 3,
    "porque": "O devedor em mora responde pela impossibilidade da prestação ainda que por caso fortuito, além dos lucros cessantes do credor (CC · Art. 399).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 38"
  },
  {
    "id": "real-fgv-oab39-q39",
    "leiId": "codigo-civil",
    "numero": "198",
    "ref": "CC · Art. 198",
    "area": "Civil",
    "q": "Luan, conduzindo seu automóvel em velocidade acima da permitida, colidiu violentamente contra o veículo em que estavam Felipe, com 10 anos de idade, e seus pais, Paulo, com 45 anos de idade, e Juliana, com 38 anos. Em razão do acidente, Felipe sofreu ferimentos graves, só recebendo alta hospitalar após seis meses. Paulo e Juliana faleceram no acidente. Pedro, tio de Felipe, foi nomeado seu tutor, função que exerceu até a maioridade de Felipe. Ao completar 18 anos de idade, Felipe ajuizou ação indenizatória em face de Luan, buscando reparação pelos danos morais sofridos em razão do acidente, bem como o ressarcimento de despesas médicas. A respeito do caso acima narrado, assinale a afirmativa correta.",
    "alts": [
      "A pretensão ressarcitória de Felipe não está prescrita, eis que exercida no prazo quinquenal, cujo termo inicial é a data em que Felipe alcançou a maioridade civil.",
      "A pretensão de Felipe não está prescrita, pois o termo inicial do prazo trienal é a data em que Felipe completou 16 anos.",
      "Luan e Felipe poderão convencionar que o prazo prescricional aplicável à pretensão de Luan é de dez anos.",
      "É vedado a Luan renunciar à eventual prescrição que lhe beneficie."
    ],
    "certa": 1,
    "porque": "A prescrição não corre contra os absolutamente incapazes, de modo que o prazo trienal da reparação civil só começa aos 16 anos (CC · Art. 198).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 39"
  },
  {
    "id": "real-fgv-oab39-q40",
    "leiId": "codigo-civil",
    "numero": "876",
    "ref": "CC · Art. 876",
    "area": "Civil",
    "q": "Ana comprou de Miguel um carro usado, por R$ 60.000,00, e combinou de fazer o pagamento à vista, por PIX. Ocorre que, na hora de digitar a chave PIX de Miguel – seu número de celular –, Ana errou um dígito, e acabou enviando o pagamento, por coincidência, para uma pessoa chamada José Miguel. Ao receber o comprovante, Miguel alertou a compradora para o equívoco. Ana, então, entrou imediatamente em contato com José Miguel por telefone, pedindo a restituição do valor transferido. Em seguida, encaminhou notificação extrajudicial, requerendo a restituição do valor. José Miguel, todavia, esquivou-se de fazê-lo, o que levou Ana a procurar você, como advogado, para orientá-la sobre o problema. Sobre a orientação dada, assinale a afirmativa correta.",
    "alts": [
      "O fato narrado configura doação de Ana a José Miguel, que ela somente poderia discutir por meio de ação anulatória, provando algum dos defeitos dos negócios jurídicos.",
      "Em eventual ação de Ana contra José Miguel, provando a autora o erro no pagamento, deve o réu ser condenado a restituir à autora apenas a quantia nominal indevidamente recebida.",
      "Em eventual ação de Ana contra José Miguel, provando a autora o erro no pagamento, deve o réu ser condenado a restituir à autora a quantia indevidamente recebida, com os acréscimos da mora, desde a data do fato, cabendo a ele, todavia, eventuais rendimentos que tenha auferido por ter investido o montante.",
      "Em eventual ação de Ana contra José Miguel, provando a autora o erro no pagamento, deve o réu ser condenado a restituir a quantia indevidamente recebida, com os acréscimos da mora, desde a data do fato, bem como eventuais rendimentos que José Miguel tenha auferido por ter investido o montante, vez que se considera possuidor de má-fé."
    ],
    "certa": 3,
    "porque": "Quem recebeu pagamento indevido deve restituí-lo com os acréscimos da mora e os rendimentos auferidos, como possuidor de má-fé (CC · Art. 876).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 40"
  },
  {
    "id": "real-fgv-oab39-q41",
    "leiId": "codigo-civil",
    "numero": "1781",
    "ref": "CC · Art. 1.781",
    "area": "Civil",
    "q": "Devido às consequências da pandemia, Gabriel Cervantes teve graves problemas financeiros e profissionais, levando ao consumo de álcool de forma excessiva diariamente, sendo considerado pelos médicos como ébrio habitual. Rosa Torres, sua esposa, desesperada com a condição do marido e pela situação financeira da família, procura você, como advogado(a), desejando saber a respeito da possibilidade de curatela. Informa a esposa que o casal tem dois filhos absolutamente incapazes e os pais do marido encontram-se vivos. Comunica ainda que o casal não se encontra separado de fato. Sobre a hipótese, segundo o sistema jurídico brasileiro, assinale a afirmativa correta.",
    "alts": [
      "O alcoolismo por si só não conduz à curatela, devendo a esposa demonstrar a prodigalidade do marido.",
      "Em eventual curatela, os pais terão prioridade no exercício em relação à esposa, que só poderá ser designada curadora na desistência dos pais.",
      "A autoridade do curador estende-se à pessoa e aos bens dos filhos do curatelado, enquanto não houver a maioridade ou a emancipação.",
      "A interdição do ébrio habitual só o privará de, sem curador, emprestar, transigir, dar quitação, alienar ou hipotecar seu patrimônio, podendo praticar livremente os demais atos da vida civil."
    ],
    "certa": 2,
    "porque": "A autoridade do curador estende-se à pessoa e aos bens dos filhos do curatelado, enquanto não houver maioridade ou emancipação (CC · Art. 1.781).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 41"
  },
  {
    "id": "real-fgv-oab39-q42",
    "leiId": "codigo-civil",
    "numero": "1474",
    "ref": "CC · Art. 1.474",
    "area": "Civil",
    "q": "Vítor contraiu empréstimo perante uma instituição bancária e ofereceu, como garantia da dívida, a hipoteca sobre um bem imóvel dele. Considerando essa situação hipotética, assinale a afirmativa correta.",
    "alts": [
      "Vítor poderá alienar o imóvel hipotecado, salvo se o contrato de empréstimo vedar a alienação, cláusula que é considerada válida.",
      "Vítor poderá alienar o imóvel hipotecado, mas a alienação implicará o vencimento automático do empréstimo, independentemente de previsão no contrato.",
      "Vítor não poderá alienar o imóvel hipotecado, porque isso resultaria em conduta contrária à boa-fé objetiva.",
      "Caso Vítor realize melhoramentos no imóvel após a constituição da hipoteca, eles integrarão a garantia real em prol da instituição bancária."
    ],
    "certa": 3,
    "porque": "Os melhoramentos feitos no imóvel após a constituição da hipoteca integram a garantia real (CC · Art. 1.474).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 42"
  },
  {
    "id": "real-fgv-oab39-q43",
    "leiId": "eca",
    "numero": "147",
    "ref": "ECA · Art. 147",
    "area": "Infância",
    "q": "Carlos e Joana, pais da criança Paula, estão dissolvendo sua união estável, ainda sem judicialização, detendo Joana a guarda de fato de Paula enquanto não regularizados os regimes de visitação ou compartilhamento da guarda. Por razões profissionais, Carlos mudou-se para o município contíguo ao da residência de Joana e Paula. Ocorre que Carlos, estando insatisfeito com algumas decisões de Joana sobre a vida da criança, e não mais conseguindo ajustar amistosamente tais questões, precipitou o ajuizamento de processo para regulamentação da guarda e pensionamento, no Juízo da comarca em que está residindo. Joana procura você, como advogado(a), para representá-la, reclamando de ter que se defender em outra cidade. Com base no enunciado acima, sobre a questão da competência, assinale a orientação que você, corretamente, daria à Joana.",
    "alts": [
      "O juízo da residência de Carlos é tão competente quanto o da residência de Joana, eis que apenas quando da definição da guarda – que é o que se está pretendendo – a competência passa a ser do foro do guardião judicialmente definido.",
      "A competência para este processo de regulamentação de guarda e pensão incumbe ao Juízo da comarca de residência de Paula, e não de Carlos, pois a guarda de fato já basta para tal fixação.",
      "A competência será sempre definida em razão daquele que primeiro postular judicialmente a regulamentação da guarda.",
      "A guarda é irrelevante para fins de determinação da competência, devendo ser processado o feito em razão do melhor interesse da criança, seja qual for o foro inicialmente escolhido."
    ],
    "certa": 1,
    "porque": "A competência para regulamentar guarda e pensão é do juízo da residência da criança, bastando a guarda de fato (ECA · Art. 147).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 43"
  },
  {
    "id": "real-fgv-oab39-q44",
    "leiId": "eca",
    "numero": "41",
    "ref": "ECA · Art. 41",
    "area": "Infância",
    "q": "Eduardo adotou Bernardo, criança de dois anos, regularmente e de forma unilateral, tornando-se seu pai. Quando Bernardo completou três anos, Eduardo, infelizmente, faleceu vítima de um infarto. Eduardo não deixou parentes conhecidos. Maria, a mãe biológica de Bernardo, sempre se arrependeu de tê-lo enviado à adoção. Sabendo do ocorrido e ciente de que não há o restabelecimento do vínculo de poder familiar, pelo fato de ter ocorrido a morte do adotante, Maria o procura, como advogado(a), para buscar uma solução que permita que Bernardo volte a ser seu filho. Assinale a opção que apresenta a solução proposta.",
    "alts": [
      "A mãe biológica, infelizmente, não tem ao seu alcance qualquer medida para restabelecer o vínculo de parentalidade com Bernardo.",
      "A mãe biológica deverá se candidatar à adoção de Bernardo, da mesma forma e pelos mesmos procedimentos que qualquer outro candidato.",
      "A mãe biológica não poderá se candidatar à readoção de seu filho biológico, pois a dissolução do vínculo familiar é perene.",
      "A inexistência de parentes do adotante falecido causa a excepcional restauração do vínculo familiar com a mãe biológica, fugindo à regra geral."
    ],
    "certa": 1,
    "porque": "A adoção é irrevogável e rompe os vínculos com a família biológica, que só pode voltar a adotar pelos mesmos procedimentos de qualquer candidato (ECA · Art. 41).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 44"
  },
  {
    "id": "real-fgv-oab39-q45",
    "leiId": "cdc",
    "numero": "43",
    "ref": "CDC · Art. 43",
    "area": "Consumidor",
    "q": "Adônis procurou você, como advogado(a), queixando-se de lhe ter sido negado crédito. Informou que a recusa se baseou em uma pontuação baixa atribuída por meio do uso do método para avaliação do risco de concessão de crédito, conhecido como sistema “escore de crédito”. Disse que o método foi aplicado sem o seu consentimento prévio, bem como explicou que não foram prestados esclarecimentos a respeito das fontes dos dados considerados e nem das informações pessoais valoradas. A respeito desse assunto, à luz das disposições do Código de Defesa do Consumidor sobre banco de dados e cadastro de consumidores, assinale a afirmativa correta.",
    "alts": [
      "A realização de qualquer avaliação de risco para a concessão de crédito, com o objetivo de criar sistema de escore do consumidor, deve ser sempre precedida do consentimento do interessado no prazo de 5 (cinco) dias úteis.",
      "A indicação ao consumidor das fontes dos dados considerados pelo fornecedor para o cálculo do escore de crédito fica dispensada.",
      "O consentimento prévio do consumidor consultado é desnecessário, mas a ele deve ser garantido o acesso às informações pessoais valoradas e às fontes dos dados considerados no cálculo do escore de crédito.",
      "As informações pessoais valoradas são de autonomia do fornecedor e não precisam ser conhecidas pelo consumidor, pois são confidenciais."
    ],
    "certa": 2,
    "porque": "O escore de crédito dispensa consentimento prévio, mas o consumidor tem acesso às informações pessoais valoradas e às fontes dos dados (CDC · Art. 43).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 45"
  },
  {
    "id": "real-fgv-oab39-q47",
    "leiId": "falencias",
    "numero": "161",
    "ref": "Lei 11.101/2005 · Art. 161",
    "area": "Empresarial",
    "q": "Pedreira Anitápolis Ltda. está passando por sérias dificuldades de fluxo de caixa a curto e médio prazo e não está conseguindo crédito no mercado financeiro para honrar seus compromissos urgentes, em especial com credores trabalhistas e por acidentes de trabalho. A sociedade empresária pretende elaborar um plano de recuperação extrajudicial para apresentar a seus credores e negociar com eles sua aprovação. Sobre a pretensão de submeter créditos trabalhistas e por acidentes de trabalho aos efeitos da recuperação extrajudicial, assinale a afirmativa correta.",
    "alts": [
      "Os créditos de natureza trabalhista e por acidentes de trabalho podem ser incluídos no plano de recuperação extrajudicial, mas, para a homologação, é necessária prévia negociação coletiva com o sindicato da respectiva categoria funcional.",
      "Os créditos de natureza trabalhista e por acidentes de trabalho, à semelhança do que ocorre com os créditos de natureza tributária, não podem ser incluídos no plano de recuperação extrajudicial, por não se sujeitarem aos efeitos da recuperação extrajudicial.",
      "Os créditos decorrentes de acidentes de trabalho, no limite máximo de 150 (cento e cinquenta) salários mínimos por empregado, podem ser incluídos no plano de recuperação extrajudicial, mas os créditos de natureza trabalhista não se sujeitam aos efeitos da recuperação extrajudicial.",
      "Os créditos de natureza trabalhista podem ser incluídos no plano de recuperação extrajudicial, mediante negociação coletiva prévia com o sindicato da respectiva categoria funcional, mas os créditos decorrentes de acidentes de trabalho não se sujeitam aos efeitos da recuperação extrajudicial."
    ],
    "certa": 0,
    "porque": "Créditos trabalhistas e por acidente de trabalho podem integrar a recuperação extrajudicial, mediante prévia negociação coletiva com o sindicato da categoria (Lei 11.101/2005 · Art. 161).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 47"
  },
  {
    "id": "real-fgv-oab39-q48",
    "leiId": "codigo-civil",
    "numero": "968",
    "ref": "CC · Art. 968",
    "area": "Empresarial",
    "q": "O empresário individual Valério Pavão deseja alterar a forma de exercício da sociedade empresária, passando a admitir como sócios Jerônimo e Atílio, e mantendo a mesma atividade e localização de seu estabelecimento. Sobre a mudança pretendida, assinale a opção que apresenta as ações que Valério Pavão deverá executar.",
    "alts": [
      "Dissolver sua empresa individual e, após o encerramento da liquidação, constituir uma sociedade com os sócios Jerônimo e Atílio.",
      "Solicitar ao Registro Público de Empresas Mercantis a transformação de seu registro de empresário para registro de sociedade empresária.",
      "Solicitar ao Registro Público de Empresas Mercantis o enquadramento de sua empresa como microempresa para, em seguida, requerer a transformação do registro para sociedade empresária.",
      "Dissolver sua empresa individual e, no curso da liquidação e após o levantamento do balanço patrimonial, constituir uma sociedade com os sócios Jerônimo e Atílio."
    ],
    "certa": 1,
    "porque": "O empresário individual pode transformar seu registro em registro de sociedade empresária ao admitir sócios, sem dissolver a empresa (CC · Art. 968).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 48"
  },
  {
    "id": "real-fgv-oab39-q50",
    "leiId": "codigo-civil",
    "numero": "697",
    "ref": "CC · Art. 697",
    "area": "Empresarial",
    "q": "Pastifício Ponte Serrada S/A celebrou contrato de comissão com Eloi Mendes para aquisição de cereais. O negócio foi efetuado pelo comissário conforme as instruções recebidas, mas a vendedora, Cerealista Campos Novos Ltda., ficou inadimplente na entrega do produto. Considerando-se que o contrato de comissão celebrado entre Pastifício Ponte Serrada S/A e Eloi Mendes não contém cláusula del credere, assinale a afirmativa correta.",
    "alts": [
      "O comissário não responde perante o comitente pelo inadimplemento do vendedor Cerealista Campos Novos Ltda., devendo o segundo suportar os prejuízos advindos.",
      "Tanto o comissário quanto o vendedor Cerealista Campos Novos Ltda. respondem solidariamente perante o comitente pelos prejuízos advindos.",
      "Apenas o comissário responde perante o comitente pelos prejuízos advindos do inadimplemento do vendedor Cerealista Campos Novos Ltda.",
      "O comissário e o vendedor Cerealista Campos Novos Ltda. respondem solidariamente perante o comitente pelos prejuízos advindos, mas o primeiro apenas em caráter subsidiário."
    ],
    "certa": 0,
    "porque": "Sem cláusula del credere, o comissário não responde perante o comitente pelo inadimplemento do terceiro com quem contratou (CC · Art. 697).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 50"
  },
  {
    "id": "real-fgv-oab39-q51",
    "leiId": "cpc",
    "numero": "134",
    "ref": "CPC · Art. 134",
    "area": "Processo",
    "q": "Em determinada demanda judicial cível é proferida sentença de procedência do pedido autoral, com a condenação da sociedade empresária ré ao pagamento de determinado valor a título de reparação por dano material. Com o trânsito em julgado, o autor inicia a fase de cumprimento de sentença e, após alguns meses e diversas tentativas, sem sucesso, de penhora de bens do réu, apresenta requerimento de instauração do incidente de desconsideração da personalidade jurídica. Você, na condição de advogado(a), é procurado(a) pelo réu, buscando saber sobre o incidente em questão. Assinale a opção que apresenta, corretamente, sua orientação.",
    "alts": [
      "O referido incidente não é cabível no procedimento comum, sendo restrito ao âmbito da execução fiscal de débitos tributários.",
      "A instauração do mencionado incidente suspende o processo e sua resolução se dá por decisão interlocutória.",
      "O incidente apontado não é cabível na fase de cumprimento de sentença, por não haver título judicial formado em relação aos sócios cujo patrimônio se busca atingir.",
      "Instaurado o incidente no caso concreto, os sócios da sociedade ré devem ser intimados para exercício de seu direito de defesa."
    ],
    "certa": 1,
    "porque": "A instauração do incidente de desconsideração da personalidade jurídica suspende o processo e é resolvida por decisão interlocutória (CPC · Art. 134).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 51"
  },
  {
    "id": "real-fgv-oab39-q52",
    "leiId": "cpc",
    "numero": "300",
    "ref": "CPC · Art. 300",
    "area": "Processo",
    "q": "Ademir Leone, servidor público aposentado, atualmente obtém sua maior fonte de renda por meio da compra e venda de ações na bolsa de valores brasileira, tendo em vista a perda do poder econômico de sua aposentadoria. Certo dia, ao tentar comprar ações na bolsa de valores, recebe a notificação de que seu nome havia sido inscrito nos órgãos de proteção ao crédito em razão do inadimplemento das parcelas de um empréstimo firmado com o Banco Prata, e por isso a transação não poderia ser completada, bem como soube que suas ações foram bloqueadas. Incrédulo com tal situação, pois nunca contratou com tal banco, além de temer pelo sustento de sua família, Ademir procurou você, como advogado(a), para saber da possibilidade de limpar seu nome o quanto antes, ajuizando ação judicial, mas sem precisar esperar o fim do processo. Assinale a afirmativa que apresenta, corretamente, a orientação que atende à pretensão do seu cliente,",
    "alts": [
      "Não existe essa possibilidade no direito brasileiro, o qual pauta-se no contraditório e na ampla defesa, respeitando o devido processo legal, seguindo todas as fases processuais, para que, somente ao final, seja dada uma decisão justa e equânime.",
      "É possível que seja concedida a tutela de urgência, sendo desnecessário a demonstração de elementos que evidenciem a probabilidade do direito e o perigo de dano ou o risco ao resultado útil do processo.",
      "Existe a possibilidade de que seja concedida a tutela de evidência, desde que demonstrado o perigo de dano ou o risco ao resultado útil do processo.",
      "Há a possibilidade de que seja concedida a tutela de urgência, pois existem elementos que evidenciam a probabilidade do direito e o perigo de dano ou o risco ao resultado útil do processo."
    ],
    "certa": 3,
    "porque": "A tutela de urgência exige elementos que evidenciem a probabilidade do direito e o perigo de dano ou risco ao resultado útil do processo (CPC · Art. 300).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 52"
  },
  {
    "id": "real-fgv-oab39-q53",
    "leiId": "cpc",
    "numero": "335",
    "ref": "CPC · Art. 335",
    "area": "Processo",
    "q": "Martina ajuizou ação pelo procedimento comum contra Marcela visando à indenização milionária, oportunidade na qual informou na petição inicial que não tinha interesse na audiência de conciliação. Após analisar a petição inicial, o MM. Juízo da 100ª Vara Cível da Comarca de Florianópolis/SC determinou a citação de Marcela para comparecer em audiência de conciliação, na forma do Art. 334 do Código de Processo Civil e, eventualmente, apresentar contestação na forma do Art. 335 do mesmo diploma legislativo. Após tomar conhecimento da ação indenizatória de Martina, Marcela apresentou petição concordando com o pedido de cancelamento da audiência de conciliação e se reservando o direito de apresentar contestação no prazo legal. Considerando que foram prestadas todas as informações e apresentados todos os documentos necessários para a elaboração da contestação, a ser apresentada no prazo de 15 dias, assinale a opção que indica o momento em que se inicia a contagem desse prazo.",
    "alts": [
      "Da juntada nos autos do aviso de recebimento positivo do seu mandado de citação por correios.",
      "Da publicação da decisão do MM. Juízo da 100ª Vara Cível da Comarca de Florianópolis/SC que cancelar a audiência de conciliação agendada no despacho citatório.",
      "Do ato de protocolar o pedido de cancelamento da audiência de conciliação formulado por Marcela.",
      "Da audiência de conciliação, uma vez que o Código de Processo Civil obriga a realização desse ato processual, o qual não poderá ser cancelado por despacho do MM. Juízo da 100ª Vara Cível da Comarca de Florianópolis/SC."
    ],
    "certa": 2,
    "porque": "Cancelada a audiência de conciliação a pedido do réu, o prazo de contestação começa do protocolo do pedido de cancelamento (CPC · Art. 335).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 53"
  },
  {
    "id": "real-fgv-oab39-q54",
    "leiId": "cpc",
    "numero": "551",
    "ref": "CPC · Art. 551",
    "area": "Processo",
    "q": "Samuel ajuizou ação de exigir contas contra Maria, requerendo sua citação para que as preste ou ofereça contestação, no prazo de 15 (quinze) dias úteis. Em sua petição inicial, Samuel alegou que, por força de contrato de mandato, teria confiado a administração de recursos próprios a Maria, que, no entanto, não prestou regularmente contas de forma extrajudicial, conforme entre si acordado. Em que pese Maria tenha oferecido contestação à ação, o juiz julgou procedente o pedido, condenando Maria a prestar as contas, no prazo de 15 (quinze) dias úteis. Sobre a situação hipotética descrita, assinale a afirmativa correta.",
    "alts": [
      "Caso Maria deixe de prestar as contas no prazo assinalado de 15 (quinze) dias úteis, Samuel será intimado a apresentá-las, não podendo o juiz determinar a realização de perícia para sua certificação.",
      "Ainda que Maria deixe de prestar as contas no prazo assinalado de 15 (quinze) dias úteis, lhe será lícito impugnar as contas que venham a ser apresentadas por Samuel.",
      "Maria poderá interpor recurso de apelação contra a sentença, ao fundamento de que o prazo previsto em lei para a prestação de contas é de 30 (trinta), e não 15 (quinze) dias úteis, como assinalado pelo juiz.",
      "Caso Maria venha a prestar as contas, deverá fazê-lo no prazo de 15 (quinze) dias úteis assinalado pelo juiz e de forma adequada, especificando-se as receitas, a aplicação das despesas e os investimentos, se houver."
    ],
    "certa": 3,
    "porque": "As contas devem ser prestadas de forma adequada, especificando receitas, aplicação das despesas e investimentos, se houver (CPC · Art. 551).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 54"
  },
  {
    "id": "real-fgv-oab39-q55",
    "leiId": "cpc",
    "numero": "960",
    "ref": "CPC · Art. 960",
    "area": "Processo",
    "q": "A General Food é uma reconhecida sociedade empresária britânica do ramo de alimentos presidida, desde 2018, pelo brasileiro Rodrigo Bottas. Em 2021, o jornal “Folha de Londres” publicou uma série de reportagens apontando irregularidades na gestão de Rodrigo Bottas, que foi imediatamente afastado da sociedade empresária. Ato contínuo, a General Food investigou as irregularidades suscitadas pelo jornal e, após confirmá-las, instaurou arbitragem na Inglaterra para obter indenização pelos prejuízos causados por seu antigo executivo. Após regular participação de Rodrigo Bottas no referido procedimento, o Tribunal Arbitral proferiu sentença julgando procedente o pedido indenizatório da General Food. Como Rodrigo Bottas não tinha bens na Inglaterra, a General Food procurou um(a) advogado(a) para buscar informações sobre a possibilidade de executar a sentença arbitral estrangeira no Brasil. Na qualidade de advogado(a) da General Food, assinale a afirmativa correta.",
    "alts": [
      "A General Food deverá ajuizar ação de execução contra Rodrigo Bottas, uma vez que a sentença arbitral estrangeira é título executivo judicial.",
      "A General Food deverá instaurar arbitragem contra Rodrigo Bottas, uma vez que não são admissíveis a homologação e a execução de sentença arbitral estrangeira no Brasil.",
      "A General Food deverá ajuizar ação indenizatória contra Rodrigo Bottas, uma vez que não são possíveis a homologação e a execução de sentença arbitral estrangeira no Brasil.",
      "A General Food deverá apresentar pedido de homologação da sentença arbitral estrangeira contra Rodrigo Bottas antes de executar a referida decisão no Brasil."
    ],
    "certa": 3,
    "porque": "A sentença arbitral estrangeira precisa ser homologada no Brasil antes de ser executada (CPC · Art. 960).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 55"
  },
  {
    "id": "real-fgv-oab39-q56",
    "leiId": "cpc",
    "numero": "916",
    "ref": "CPC · Art. 916",
    "area": "Processo",
    "q": "Stefano Carneiro, após ganhar indenização de R$ 60.000,00 em processo judicial movido em face de Estevão Braga, inicia o cumprimento definitivo de sentença requerendo ao juízo competente que intime o devedor para o pagamento da condenação. No prazo para pagar, Estevão Braga reconhece o débito e solicita ao seu advogado que realize o depósito de trinta por cento do valor da execução, acrescido de custas e de honorários do advogado, e que o restante seja parcelado em seis parcelas mensais, acrescidas de correção monetária e de juros de um por cento ao mês, pois soube que o Código de Processo Civil permite ao devedor o parcelamento nessas condições. Na condição de advogado(a) de Estevão Braga, assinale a afirmativa correta.",
    "alts": [
      "O parcelamento pretendido por Estevão é possível, independentemente da aceitação do exequente, pois é um direito do executado.",
      "O parcelamento pretendido por Estevão é possível, pois o reconhecimento do débito ocorreu dentro no prazo para pagar.",
      "O parcelamento pretendido por Estevão só é possível antes do início do cumprimento de sentença.",
      "O parcelamento pretendido por Estevão não se aplica ao cumprimento de sentença."
    ],
    "certa": 3,
    "porque": "O parcelamento do débito com depósito de 30% não se aplica ao cumprimento de sentença (CPC · Art. 916).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 56"
  },
  {
    "id": "real-fgv-oab39-q57",
    "leiId": "codigo-penal",
    "numero": "63",
    "ref": "CP · Art. 63",
    "area": "Penal",
    "q": "João completou 20 anos e foi colocado em liberdade, após cumprir 3 anos de internação por medida socioeducativa em razão da prática de atos infracionais análogos a estupro e furto, conforme sentença proferida pelo Juizado da Infância e da Juventude de sua Comarca. Ao ser solto da unidade de internação, foi preso em flagrante pela prática do crime de roubo, sendo que João nunca respondeu por outros crimes. Para os fins deste novo processo, assinale a afirmativa correta.",
    "alts": [
      "João é primário e com bons antecedentes, ante a inaptidão de atos infracionais serem utilizados como circunstâncias judiciais ou induzir reincidência.",
      "João é reincidente e com maus antecedentes, ante a pluralidade de infrações pretéritas, anteriores aos delitos de roubo.",
      "João é tecnicamente primário, porém, com maus antecedentes, sendo este único efeito possível gerado pela aplicação de medidas socioeducativas.",
      "João é reincidente ou com maus antecedentes, pois não é possível que a reincidência seja também considerada circunstância judicial, ainda que se tratem de condenações distintas."
    ],
    "certa": 0,
    "porque": "Atos infracionais não geram reincidência nem maus antecedentes para o processo criminal posterior (CP · Art. 63).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 57"
  },
  {
    "id": "real-fgv-oab39-q59",
    "leiId": "codigo-penal",
    "numero": "122",
    "ref": "CP · Art. 122",
    "area": "Penal",
    "q": "Pablo (13 anos) e Luís (19 anos), amigos de longa data, decidiram cometer suicídio. Durante todo o período em que conversaram sobre o tema, sempre condicionaram a realização do ato à presença de ambos, sendo certo que diariamente um instigava o outro a praticar o ato. No dia combinado, os dois se dirigiram à principal ponte da cidade e se posicionaram no vão central. Afastados um do outro, apenas se olharam para iniciar a contagem até se jogarem. Os dois pularam ao mesmo tempo. Apesar de a altura ser a mesma, Pablo ficou em coma por 90 dias no hospital e ao retornar teve diagnosticada a sua tetraplegia, perdendo completamente os movimentos dos braços e das pernas. Luís, por sua vez, sofreu apenas algumas escoriações. Sobre a participação de Luís no caso narrado, assinale a afirmativa correta, conforme expressa previsão legal.",
    "alts": [
      "Deverá responder pelo crime de instigação ao suicídio qualificado pelo resultado morte.",
      "Será responsabilizado nas penas do crime de lesão corporal gravíssima.",
      "Incidiu na conduta de tentativa de instigação ao suicídio.",
      "Não será responsabilizado, porque será beneficiado pelo instituto do perdão judicial, independentemente de as consequências da infração o terem atingido de forma grave."
    ],
    "certa": 1,
    "porque": "Instigar menor de 14 anos ao suicídio, resultando lesão corporal gravíssima, faz o agente responder nas penas desse crime (CP · Art. 122).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 59"
  },
  {
    "id": "real-fgv-oab39-q60",
    "leiId": "codigo-penal",
    "numero": "15",
    "ref": "CP · Art. 15",
    "area": "Penal",
    "q": "Paulo estava desempregado, precisando de dinheiro, quando, dentro do metrô, avistou uma mulher com a bolsa entreaberta e a carteira à mostra. Paulo decidiu pegar a carteira, sem que ninguém visse. Durante a empreitada criminosa, Paulo inseriu a mão na bolsa da mulher e segurou a carteira. Porém, com crise de consciência, Paulo decidiu por livre e espontânea vontade não prosseguir na empreitada criminosa. Diante dos fatos narrados, é correto afirmar que Paulo deve ser beneficiado pelo instituto do(a):",
    "alts": [
      "arrependimento posterior.",
      "desistência voluntária.",
      "tentativa.",
      "arrependimento eficaz."
    ],
    "certa": 1,
    "porque": "Quem desiste voluntariamente de prosseguir na execução só responde pelos atos já praticados (CP · Art. 15).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 60"
  },
  {
    "id": "real-fgv-oab39-q61",
    "leiId": "codigo-penal",
    "numero": "25",
    "ref": "CP · Art. 25",
    "area": "Penal",
    "q": "Caio, lutador de MMA, estava na praia quando viu uma senhora ser agredida por um terceiro. Caio foi em direção ao agressor e tentou persuadi-lo a parar com as agressões, mas o agressor não deu ouvidos e continuou a agredir a senhora. Dessa forma, Caio não viu outra alternativa a não ser desferir um soco no agressor para afastá-lo da senhora e imobilizá-lo em seguida, até a chegada da polícia. Diante do exposto, a conduta de Caio pode ser beneficiada pela exclusão da:",
    "alts": [
      "tipicidade em razão da coação física irresistível.",
      "culpabilidade em razão da coação moral irresistível.",
      "ilicitude em razão do exercício regular de um direito.",
      "ilicitude por legítima defesa."
    ],
    "certa": 3,
    "porque": "Age em legítima defesa quem, usando moderadamente os meios necessários, repele injusta agressão a direito seu ou de outrem (CP · Art. 25).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 61"
  },
  {
    "id": "real-fgv-oab39-q62",
    "leiId": "codigo-penal",
    "numero": "115",
    "ref": "CP · Art. 115",
    "area": "Penal",
    "q": "Paulo nasceu em outubro de 1990. Em julho de 2011, Paulo cometeu o delito de homicídio simples contra um vizinho. O Ministério Público ofereceu denúncia no ano de 2022. Sobre a hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "Ocorreu a prescrição da pretensão punitiva no ano de 2021, pois, no caso de Paulo, a prescrição é reduzida pela metade.",
      "A prescrição da pretensão punitiva só ocorrerá em 20 anos da data dos fatos, ou seja, no ano de 2031.",
      "Por se tratar de crime hediondo, o prazo prescricional da prescrição da pretensão punitiva é acrescido de 1/3, de forma que a prescrição ocorrerá somente no ano de 2024.",
      "Por se tratar de crime hediondo, o crime cometido por Paulo é imprescritível."
    ],
    "certa": 0,
    "porque": "Os prazos de prescrição são reduzidos de metade quando o agente era menor de 21 anos na data do fato (CP · Art. 115).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 62"
  },
  {
    "id": "real-fgv-oab39-q64",
    "leiId": "execucao-penal",
    "numero": "126",
    "ref": "Lei 7.210/1984 · Art. 126",
    "area": "Penal",
    "q": "Júnior foi condenado pelo delito de latrocínio, na modalidade tentada, a uma pena de 8 (oito) anos e 6 (seis) meses de reclusão, a ser cumprida em regime inicial fechado, já tendo a sentença transitado em julgado, sem nulidade. Júnior inicia a execução das penas e procura você, na qualidade de advogado(a). Assinale a afirmativa que apresenta, corretamente, a orientação jurídica que possibilita reduzir o tempo de encarceramento de Júnior.",
    "alts": [
      "Postular o perdão do ofendido e, assim, reduzir sua pena.",
      "Aguardar o decreto presidencial de comutação de pena.",
      "Requerer a classificação de Júnior para trabalho e estudo no sistema carcerário, a fim de viabilizar a remição de penas.",
      "Pleitear um decreto de anistia no âmbito da Assembleia Legislativa do seu Estado."
    ],
    "certa": 2,
    "porque": "O condenado em regime fechado pode remir parte da pena pelo trabalho ou pelo estudo (Lei 7.210/1984 · Art. 126).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 64"
  },
  {
    "id": "real-fgv-oab39-q65",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Osvaldo foi denunciado pela prática do crime de estelionato em coautoria com Flávio. Durante a instrução processual, o Juízo ouviu três testemunhas da acusação, e, uma delas, Fabiana, apresentou versão conflitante com as apresentadas pelas defesas. Por isso, o Ministério Público requereu a realização de acareação prevista no Art. 229 do CPP, entre Osvaldo, Flávio e Fabiana. A defesa de Osvaldo informou que o acusado não iria participar da acareação, mas o Ministério Público insistiu com o Juízo que determinasse que Osvaldo se submetesse ao ato, sob pena de incidir nas penas do crime de desobediência. Sobre o caso narrado, assinale a afirmativa que indica o princípio que você, como advogado(a) de Osvaldo, deve alegar em defesa do seu cliente.",
    "alts": [
      "O da ampla defesa veda a realização de acareação entre testemunhas de defesa e de acusação, pois cada parte tem o ônus de provar os fatos que alega.",
      "O de fundamentação das decisões exige que, ao determinar a realização de uma prova, o Juízo indique concretamente as razões que a justifiquem, sob pena de nulidade.",
      "O de presunção de inocência impede a participação do réu em procedimento de acareação, ainda que a ele se apresente voluntariamente.",
      "O de não autoincriminação ampara a pretensão de Osvaldo de não se submeter à produção de provas que exigem participação ativa do denunciado, tal como a acareação."
    ],
    "certa": 3,
    "porque": "O direito de não produzir prova contra si mesmo ampara o réu que se recusa a participar ativamente de acareação (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 65"
  },
  {
    "id": "real-fgv-oab39-q66",
    "leiId": "constituicao-federal",
    "numero": "105",
    "ref": "CF/88 · Art. 105",
    "area": "Constitucional",
    "q": "Fabrício foi preso em flagrante pela prática do crime de roubo, tendo havido a regular conversão do flagrante em prisão preventiva. Contudo, passados mais de dois anos, a instrução processual não logrou finalizar a oitiva das testemunhas de acusação, pois o Ministério Público insiste na oitiva de policiais que, constantemente, faltam à audiência por motivos pessoais, alegando férias e licença. Fabrício permanece preso preventivamente, o que ensejou impetração de habeas corpus para o Tribunal de Justiça competente. O Tribunal de Justiça, em decisão colegiada, denegou a ordem de habeas corpus. Identifique, corretamente, a medida judicial a ser proposta para o caso narrado.",
    "alts": [
      "Recurso odinário constitucional, dirigido ao Superior Tribunal de Justiça.",
      "Recurso de apelação, dirigido ao Superior Tribunal de Justiça.",
      "Agravo interno, dirigido para o Tribunal de Justiça.",
      "Recurso extraordinário, dirigido ao Supremo Tribunal Federal."
    ],
    "certa": 0,
    "porque": "Denegado habeas corpus por Tribunal de Justiça, cabe recurso ordinário constitucional ao Superior Tribunal de Justiça (CF/88 · Art. 105).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 66"
  },
  {
    "id": "real-fgv-oab39-q67",
    "leiId": "cpp",
    "numero": "302",
    "ref": "CPP · Art. 302",
    "area": "Processo",
    "q": "André, primário, subtraiu o computador de Gustavo, enquanto este estava distraído em via pública, em uma sexta-feira. Na terça-feira da semana seguinte, após consultar as câmeras de vigilância, Gustavo identificou André como o responsável pela subtração, e acionou a Polícia Civil que, com base nas declarações de Gustavo, abordou André em via pública e com ele encontrou o computador subtraído dias antes. André foi, então, preso em flagrante pelo delito de receptação, na modalidade “conduzir” produto de furto. As penas do furto e da receptação são de 1 a 4 anos. Como advogado(a) de André, assinale a afirmativa correta.",
    "alts": [
      "Deve ser postulado o relaxamento da prisão em flagrante, porque André praticou apenas o delito de furto, crime de natureza instantânea, inexistindo situação flagrancial.",
      "Deve ser postulada a liberdade provisória, pois, não obstante ter praticado dois delitos em concurso material, ainda assim é cabível a suspensão condicional do processo.",
      "André praticou delito de furto em concurso formal com receptação, o que autoriza a prisão em flagrante pelo delito de natureza permanente, mas é cabível a liberdade provisória, mediante fiança.",
      "André praticou apenas o delito de receptação, cuja pena máxima é igual a quatro anos, por isso, não é cabível a prisão preventiva, devendo ser postulada a liberdade provisória."
    ],
    "certa": 0,
    "porque": "O furto é crime instantâneo; encontrado dias depois com o bem, o autor não está em situação de flagrante (CPP · Art. 302).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 67"
  },
  {
    "id": "real-fgv-oab39-q68",
    "leiId": "cpp",
    "numero": "28-A",
    "ref": "CPP · Art. 28-A",
    "area": "Processo",
    "q": "Arthur, Bruno, Fernanda e Camille foram acusados de furto simples praticado em 2020. Arthur foi definitivamente condenado, Bruno foi condenado, porém, recorreu e ainda não houve decisão definitiva. Fernanda aceitou suspensão condicional do processo, já cumprida, e Camille foi absolvida, tendo havido recurso do Ministério Público, ainda não julgado. Em julho de 2023, sobreveio acusação de uso de documento particular falso contra os quatro. Considerando preenchidos os demais requisitos, e considerando apenas os antecedentes criminais mencionados, assinale a opção que indica os que podem celebrar Acordo de Não Persecução Penal.",
    "alts": [
      "Arthur e Bruno.",
      "Arthur e Fernanda.",
      "Bruno e Camille.",
      "Fernanda e Camille."
    ],
    "certa": 2,
    "porque": "Não pode celebrar acordo de não persecução penal quem foi definitivamente condenado ou beneficiado por suspensão condicional do processo nos cinco anos anteriores (CPP · Art. 28-A).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 68"
  },
  {
    "id": "real-fgv-oab39-q69",
    "leiId": "previdencia",
    "numero": "65",
    "ref": "Lei 8.213/1991 · Art. 65",
    "area": "Previdenciário",
    "q": "Marina, empregada doméstica, é casada com Pedro, trabalhador avulso. Ambos são pessoas de baixa renda. O casal possui 2 (dois) filhos, um com 7 (sete) anos e outro com 15 (quinze) anos, sendo este inválido. Marina contribui para a Previdência Social há 2 (dois) anos e Pedro iniciou a contribuição há 4 (quatro) meses. Diante do caso narrado, assinale a afirmativa correta.",
    "alts": [
      "Pedro não possui a carência mínima para receber o benefício do salário-família.",
      "Marina e Pedro não fazem jus ao salário-família por possuírem um filho maior de 14 (quatorze) anos.",
      "Marina e Pedro têm direito ao benefício do salário-família, na proporção do respectivo número de filhos.",
      "Pedro, na qualidade de trabalhador avulso, não possui direito ao benefício do salário-família."
    ],
    "certa": 2,
    "porque": "O salário-família é devido a ambos os pais de baixa renda, na proporção do número de filhos até 14 anos ou inválidos de qualquer idade (Lei 8.213/1991 · Art. 65).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 69"
  },
  {
    "id": "real-fgv-oab39-q70",
    "leiId": "previdencia",
    "numero": "74",
    "ref": "Lei 8.213/1991 · Art. 74",
    "area": "Previdenciário",
    "q": "Henrique e Amanda foram casados por 30 anos. Em 02/03/2022, Amanda, que era segurada obrigatória do Regime Geral de Previdência Social, veio a óbito. Henrique fez o requerimento de pensão por morte ao INSS no dia 02/05/2022. Segundo a Lei nº 8213/91, assinale a afirmativa que indica a data a partir da qual Henrique terá direito ao benefício.",
    "alts": [
      "Do requerimento, já que foi requerido 60 dias após o óbito.",
      "Do óbito, já que foi requerido em até 90 dias após o óbito.",
      "Da decisão judicial, já que Henrique perdeu o prazo para requerer o benefício administrativamente.",
      "Do óbito, independentemente da data em que foi feito o requerimento."
    ],
    "certa": 1,
    "porque": "Requerida em até 90 dias do óbito, a pensão por morte é devida desde a data do falecimento (Lei 8.213/1991 · Art. 74).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 70"
  },
  {
    "id": "real-fgv-oab39-q71",
    "leiId": "clt",
    "numero": "136",
    "ref": "CLT · Art. 136",
    "area": "Trabalho",
    "q": "Uma família, composta de pai, mãe e uma filha, respectivamente Jorge, Paula e Rita, trabalha na mesma sociedade empresária como funcionários do departamento de produção. Rita tem 16 anos de idade, estuda na parte da manhã em uma escola vizinha ao local de trabalho, e está cursando o primeiro ano do ensino médio. Os pais são responsáveis pelo setor de qualidade, que não conta com nenhum outro funcionário. Os três procuraram você, como advogado(a), porque desejam fazer coincidir as férias escolares de Rita, no mês de julho, com as férias de Jorge e Paula, a fim de viabilizar uma viagem familiar. Entretanto, o empregador indeferiu o requerimento das férias de Jorge e Paula, tendo deferido apenas o de Rita. Sobre o direito às férias, assinale a afirmativa correta.",
    "alts": [
      "Cabe o ajuizamento de reclamação trabalhista requerendo que o juiz marque as férias dos 3 membros da mesma família, pois Rita tem direito às férias no período escolar e deverá ser acompanhada pelos pais.",
      "Cabe aos empregados a designação do período de férias, inexistindo direito ao empregador de indeferi-las.",
      "Os três poderão gozar férias juntos, mas Rita não tem direito de requerer férias concomitantemente com o período de férias escolares.",
      "Rita tem direito a fazer coincidir suas férias no emprego com as férias escolares e seus pais terão direito a gozar férias no mesmo período, desde que isso não resulte prejuízo para o serviço, causa do indeferimento pelo empregador."
    ],
    "certa": 3,
    "porque": "O empregado estudante menor de 18 anos pode coincidir as férias com as escolares, e os membros da mesma família podem gozá-las juntos se não houver prejuízo ao serviço (CLT · Art. 136).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 71"
  },
  {
    "id": "real-fgv-oab39-q72",
    "leiId": "clt",
    "numero": "473",
    "ref": "CLT · Art. 473",
    "area": "Trabalho",
    "q": "Você, como advogado, trabalha no setor de recursos humanos de uma grande empresa multinacional. Como o gerente do setor está de férias, e é ele, na condição de gerente, que defere ou indefere as licenças reivindicadas pelos funcionários, a secretária do setor, agora, lhe indagou sobre as solicitações de quatro funcionários: o primeiro está com o contrato suspenso por doença, em gozo de benefício previdenciário de auxílio doença comum e requer pagamento de salário; o segundo requereu o abono de um dia de trabalho, em razão de doação de sangue; o terceiro formulou requerimento de dispensa para ser ouvido como testemunha na Justiça do Trabalho em audiência presencial e, o quarto e último, aduziu que o primo faleceu e requereu a dispensa do dia de trabalho. Sobre as solicitações, considerando o teor da legislação trabalhista em vigor, assinale a afirmativa correta.",
    "alts": [
      "Na hipótese de falecimento do primo, sendo parente do funcionário, a dispensa ao trabalho é devida por um dia.",
      "Em caso de doação de sangue voluntária, devidamente comprovada, o empregado tem direito a um dia de licença remunerada a cada 12 meses.",
      "O empregado em gozo de auxílio doença tem direito a receber a complementação salarial da diferença entre o benefício previdenciário e o salário.",
      "A ausência ao trabalho para comparecimento em juízo refere-se tão somente aos casos de o empregado ser parte na demanda, mas não para servir como testemunha."
    ],
    "certa": 1,
    "porque": "A doação voluntária de sangue, devidamente comprovada, dá direito a um dia de licença remunerada a cada 12 meses (CLT · Art. 473).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 72"
  },
  {
    "id": "real-fgv-oab39-q73",
    "leiId": "clt",
    "numero": "165",
    "ref": "CLT · Art. 165",
    "area": "Trabalho",
    "q": "Determinada sociedade empresária possui cerca de 100 funcionários e, em razão de mudança na direção, decidiu realizar algumas dispensas. Ocorre que alguns dos funcionários indicados para a dispensa são detentores de garantias no emprego, sendo uma em decorrência de gestação; outra por ser dirigente sindical; outro por ser membro da Comissão Interna de Prevenção de Acidentes (CIPA) eleito pelos empregados. Além desses casos existe um quarto funcionário, que informou não poder ser dispensado por também ser membro da CIPA, indicado pelo próprio empregador. Diante disso, a sociedade empresária consultou você, como advogado(a), para saber os períodos e as possibilidades de dispensa. A esse respeito, assinale a afirmativa correta.",
    "alts": [
      "Todas as modalidades de estabilidade ou garantia de emprego possuem a mesma duração.",
      "A estabilidade gestante dá-se da confirmação da gravidez até cinco meses após o parto; a do membro da CIPA eleito pelos empregados, dá-se do registro da candidatura até um ano após o término do mandato, assim como a do dirigente sindical.",
      "Os empregados representantes da CIPA, seja o eleito pelos empregados, seja o indicado como representante do empregador, têm garantia no emprego até um ano após o término do mandato.",
      "O conhecimento por parte do empregador do estado gravídico da empregada gestante é requisito para o reconhecimento da estabilidade."
    ],
    "certa": 1,
    "porque": "O membro da CIPA eleito pelos empregados tem garantia de emprego do registro da candidatura até um ano após o mandato, como o dirigente sindical; a gestante, da confirmação da gravidez a cinco meses após o parto (CLT · Art. 165).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 73"
  },
  {
    "id": "real-fgv-oab39-q74",
    "leiId": "clt",
    "numero": "471",
    "ref": "CLT · Art. 471",
    "area": "Trabalho",
    "q": "Plínio Salgado ficou afastado do trabalho por 8 meses em benefício previdenciário decorrente de doença ocupacional relacionada ao trabalho. Ao retornar após a alta médica, foi informado que não teria direito ao gozo de férias, pois necessitaria cumprir mais um ano de trabalho, bem como seu FGTS deixou de ser depositado, já que não houve trabalho. Além disso, seu salário permaneceu congelado, por não haver trabalho, não lhe sendo devidas as diferenças salariais decorrentes do aumento espontâneo concedido pelo empregador aos empregados que estavam ativos. Na qualidade de advogado(a) de Plínio, assinale a opção que, corretamente, contempla os efetivos direitos de seu cliente.",
    "alts": [
      "Plínio apenas faz jus aos depósitos do FGTS do período de afastamento, bem como ao reajuste salarial concedido pelo empregador.",
      "Plínio faz jus aos depósitos do FGTS do período de afastamento, bem como ao reajuste salarial concedido pelo empregador e ao cômputo do período de afastamento no período aquisitivo de férias.",
      "Plínio não tem direito ao reajuste salarial, pois não houve contraprestação no período do aumento espontâneo, não se tratando de norma coletiva.",
      "Plínio não tem direito aos valores do FGTS do período, pois em gozo do benefício previdenciário não há cômputo do tempo de serviço."
    ],
    "certa": 0,
    "porque": "Ao retornar de afastamento por doença ocupacional, o empregado tem asseguradas as vantagens atribuídas à categoria durante sua ausência, além dos depósitos do FGTS do período (CLT · Art. 471).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 74"
  },
  {
    "id": "real-fgv-oab39-q75",
    "leiId": "clt",
    "numero": "62",
    "ref": "CLT · Art. 62",
    "area": "Trabalho",
    "q": "Em determinada sociedade empresária trabalham, entre outras, as seguintes pessoas: José, que é teletrabalhador e recebe salário por produção; Vanilda, que trabalha externamente sem que o empregador consiga controlar o seu horário, situação que foi anotada em sua CTPS e na ficha de registro de empregados; Regina, que exerce a função de gerente, comanda um grupo de 45 pessoas, é dispensada da marcação de ponto e recebe salário de R$ 8.000,00 acrescido de gratificação de função de R$ 4.000,00. De acordo com a CLT, em relação ao direito a horas extras, assinale a afirmativa correta.",
    "alts": [
      "Somente José terá direito a horas extras, caso ultrapasse a jornada constitucional.",
      "Nenhum dos empregados indicados no enunciado terá direito a horas extras.",
      "Vanilda e Regina terão direito a horas extras, caso ultrapassem a jornada constitucional.",
      "José e Regina terão direito a horas extras, caso ultrapassem a jornada constitucional."
    ],
    "certa": 1,
    "porque": "Teletrabalhador por produção, empregado externo sem controle de jornada e gerente com gratificação de função não têm direito a horas extras (CLT · Art. 62).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 75"
  },
  {
    "id": "real-fgv-oab39-q76",
    "leiId": "cpc",
    "numero": "997",
    "ref": "CPC · Art. 997",
    "area": "Processo",
    "q": "De uma sentença trabalhista, que julgou o pedido procedente em parte, somente o reclamante recorreu. No prazo de 8 dias da intimação acerca do recurso, a sociedade empresária apresentou contrarrazões ao recurso ordinário e recurso ordinário adesivo. Do recurso adesivo, o juiz concedeu vista ao reclamante, que se manifestou desistindo do recurso principal. Diante do caso retratado e dos termos da legislação em vigor, assinale a afirmativa correta.",
    "alts": [
      "Não existe previsão de recurso adesivo na CLT e, por isso, ele não pode ser interposto na Justiça do Trabalho.",
      "O recurso adesivo pode ser manejado na seara trabalhista, e, com a desistência do recurso principal, o adesivo será admitido e apreciado pelo TRT.",
      "O recurso adesivo, com a desistência do recurso principal, não poderá ser conhecido, ocorrendo assim o trânsito em julgado da sentença.",
      "A desistência do recurso principal dependerá de concordância da parte contrária, porque isso pode gerar consequência ao recurso adesivo."
    ],
    "certa": 2,
    "porque": "Desistindo o recorrente principal, o recurso adesivo não pode ser conhecido (CPC · Art. 997).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 76"
  },
  {
    "id": "real-fgv-oab39-q77",
    "leiId": "clt",
    "numero": "884",
    "ref": "CLT · Art. 884",
    "area": "Trabalho",
    "q": "O Município de Sete Lagoas/MG foi condenado de forma subsidiária numa reclamação trabalhista envolvendo terceirização. Sendo infrutífera a execução contra o prestador dos serviços, a execução foi direcionada em desfavor do Município, que pretende ajuizar embargos à execução questionando os cálculos. Sobre o caso, de acordo com a Lei de Regência, assinale a afirmativa correta.",
    "alts": [
      "Será obrigatório garantir o juízo, porque não há privilégios na Justiça do Trabalho.",
      "É desnecessária a garantia do juízo diante da natureza jurídica do executado.",
      "Para serem admitidos os embargos, o Município deverá depositar metade do valor exequendo.",
      "O juízo precisa ser garantido com seguro fiança judicial para não abalar as finanças do ente público."
    ],
    "certa": 1,
    "porque": "A Fazenda Pública pode embargar a execução trabalhista sem garantir o juízo (CLT · Art. 884).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 77"
  },
  {
    "id": "real-fgv-oab39-q78",
    "leiId": "clt",
    "numero": "819",
    "ref": "CLT · Art. 819",
    "area": "Trabalho",
    "q": "John estava empregado em uma sociedade empresária de óleo e gás, mas foi injustamente dispensado por justa causa, com base em uma falsa acusação de consumo de álcool a bordo da plataforma, no dia 20/03/2023. Você, como advogado de John, ajuizou reclamação trabalhista e a única testemunha do seu cliente não fala ou entende português, apenas inglês. Você a arrolou como testemunha, e já requereu e obteve o benefício da gratuidade de justiça. Sobre seu requerimento para a produção da prova, assinale a afirmativa correta.",
    "alts": [
      "Você deverá requerer ao juiz um intérprete, que será custeado pela ré, se sucumbente no objeto da prova, ou pela União, se você for a parte sucumbente.",
      "Deverá ser requerido ao juiz um intérprete, que, independentemente da gratuidade de justiça, deverá ser custeado pela parte a quem o depoimento interessar.",
      "Considerando que seu cliente fala inglês, ele poderá servir de intérprete pelo princípio da economia processual.",
      "A gratuidade de justiça não alcança o intérprete, sendo apenas para custas e perícias judiciais, logo a parte autora deverá custear a despesa processual."
    ],
    "certa": 0,
    "porque": "O depoimento de testemunha que não fala a língua nacional é feito por intérprete nomeado pelo juiz, com despesas pela parte sucumbente, salvo justiça gratuita (CLT · Art. 819).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 78"
  },
  {
    "id": "real-fgv-oab39-q79",
    "leiId": "constituicao-federal",
    "numero": "114",
    "ref": "CF/88 · Art. 114",
    "area": "Trabalho",
    "q": "Determinada sociedade empresária, sua cliente, recebeu a visita de fiscais do trabalho, os quais apontaram haver irregularidades quanto às condições de trabalho de alguns empregados, bem como entenderam irregular, no dia, estarem nas dependências da empresa pessoas prestadoras de serviço por intermédio de MEI – Micro Empreendedor Individual. Diante disso, foram lavrados dois autos de infração aplicando multas severas, sendo concedido prazo de 30 dias para pagamento, sob pena de fechamento do estabelecimento. Não foi facultado à sua cliente nenhum direito à ampla defesa, sendo certo que, de fato, nada foi verificado pelos fiscais. A sociedade empresária tem a documentação de todas as condições de trabalho e alega que os prestadores de serviço são autônomos. Assinale a opção que indica a medida juridicamente cabível que melhor atenda, com urgência, aos interesses da sua cliente de sustar os autos de infração.",
    "alts": [
      "Mandado de Segurança na Justiça do Trabalho.",
      "Agravo de Petição na Justiça do Trabalho.",
      "Mandado de Segurança na Justiça Federal.",
      "Agravo de Instrumento na Justiça do Trabalho."
    ],
    "certa": 0,
    "porque": "Compete à Justiça do Trabalho julgar mandado de segurança contra ato de fiscalização do trabalho (CF/88 · Art. 114).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 79"
  },
  {
    "id": "real-fgv-oab39-q80",
    "leiId": "clt",
    "numero": "765",
    "ref": "CLT · Art. 765",
    "area": "Trabalho",
    "q": "Em uma reclamação trabalhista na qual o reclamante postula apenas o pagamento das verbas devidas pela extinção do contrato, a sociedade empresária alegou em sua defesa que nada seria devido porque o ex-empregado praticou uma falta grave e, por isso, foi dispensado por justa causa. Na audiência de instrução, cada parte conduziu duas testemunhas e, após ouvir os depoimentos pessoais, e considerando a tese da contestação, o juiz decidiu ouvir primeiramente as testemunhas do reclamado e após as do reclamante. Diante dos fatos e da previsão contida na CLT, assinale a afirmativa correta.",
    "alts": [
      "Errou o juiz, pois de acordo com a CLT as testemunhas do reclamante devem ser ouvidas antes daquelas conduzidas pelo reclamado, haja vista o direito de defesa.",
      "Uma vez que a CLT não dispõe sobre a ordem de produção das provas, fica a critério do magistrado a definição, inclusive a ordem de produção da prova oral e a quantidade de testemunhas admitidas.",
      "O juiz tem o poder de alterar a ordem de realização das provas, inclusive a oitiva das testemunhas, tendo em vista as alegações das partes e adequando-as às necessidades do conflito.",
      "A forma realizada pelo magistrado nulificou a produção das provas e a sentença, que poderá ser anulada para que a instrução seja refeita com renovação das provas na ordem correta."
    ],
    "certa": 2,
    "porque": "O juiz do trabalho tem ampla liberdade na direção do processo e pode alterar a ordem de produção das provas, inclusive a oitiva das testemunhas (CLT · Art. 765).",
    "origem": "real",
    "fonte": "FGV · OAB 39º Exame · Questão 80"
  }
];
