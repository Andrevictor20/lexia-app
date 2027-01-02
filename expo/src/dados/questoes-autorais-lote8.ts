// Questões AUTORAIS lote 8 (2027-01-02): 80 criadas para as
// leis mais fracas do banco medido nos arquivos questoes*.ts
// existentes (1.966 questões: Drogas 13, Direitos Autorais 16,
// CTB 17, Estatuto da Pessoa Idosa 17, Juizados 19, Inclusão
// 19, Maria da Penha 20, Sociedades Anônimas 21 e, no empate
// de 22, Propriedade Industrial e Código Eleitoral, sem
// repetir as leis de 22 já cobertas no lote 7) — 16 por grupo:
// Penal e Autoral (Lei de Drogas e Lei de Direitos Autorais,
// 8 por lei), Trânsito e Idoso (CTB e Estatuto da Pessoa
// Idosa, 8 por lei), Juizados e Inclusão (Lei dos Juizados
// Especiais e Lei Brasileira de Inclusão, 8 por lei), Maria da
// Penha e Sociedades (Lei Maria da Penha e Lei das Sociedades
// por Ações, 8 por lei) e Propriedade Industrial e Eleitoral
// (Lei da Propriedade Industrial e Código Eleitoral, 8 por
// lei) — no estilo FGV/Cebraspe (caso curto + 4 alternativas).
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

export const QUESTOES_AUTORAIS_LOTE8: Questao[] = [
  {
    "id": "autoral-drogas-2-l81",
    "leiId": "drogas",
    "numero": "2",
    "ref": "Lei 11.343/2006 · Art. 2º",
    "area": "Penal",
    "q": "Universidade quer cultivar vegetal do qual pode ser extraída droga, para fins medicinais, sem qualquer autorização. Segundo a Lei de Drogas:",
    "alts": [
      "O plantio, a cultura, a colheita e a exploração de vegetais e substratos dos quais possam ser extraídas ou produzidas drogas são proibidos em todo o território nacional, ressalvada autorização legal ou regulamentar e a hipótese da Convenção de Viena sobre plantas de uso estritamente ritualístico-religioso; a União pode autorizar plantio, cultura e colheita exclusivamente para fins medicinais ou científicos, em local e prazo predeterminados, mediante fiscalização.",
      "O cultivo para fins medicinais é livre, dispensada autorização, desde que feito por universidade.",
      "A União pode autorizar o plantio para fins medicinais ou científicos em local e prazo indeterminados, sem fiscalização.",
      "A proibição alcança apenas o plantio, mas não a cultura, a colheita nem a exploração de substratos."
    ],
    "certa": 0,
    "porque": "O art. 2º proíbe plantio, cultura, colheita e exploração, com ressalvas, e permite autorização da União só para fins medicinais ou científicos, em local e prazo predeterminados, mediante fiscalização.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-drogas-31-l82",
    "leiId": "drogas",
    "numero": "31",
    "ref": "Lei 11.343/2006 · Art. 31",
    "area": "Penal",
    "q": "Empresa pretende importar e manter em depósito matéria-prima destinada à preparação de drogas, alegando finalidade industrial lícita, mas sem licença. Segundo a Lei de Drogas:",
    "alts": [
      "A licença prévia só é exigida para vender drogas, não para importar ou manter em depósito matéria-prima.",
      "É indispensável a licença prévia da autoridade competente para produzir, importar, manter em depósito ou praticar os demais atos previstos com drogas ou matéria-prima destinada à sua preparação, para qualquer fim, observadas as demais exigências legais.",
      "A finalidade industrial lícita dispensa a licença prévia da autoridade competente.",
      "A licença pode ser obtida depois do início da atividade, com efeito retroativo."
    ],
    "certa": 1,
    "porque": "O art. 31 exige licença prévia da autoridade competente para os atos listados, para qualquer fim, inclusive com matéria-prima.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-drogas-32-l83",
    "leiId": "drogas",
    "numero": "32",
    "ref": "Lei 11.343/2006 · Art. 32",
    "area": "Penal",
    "q": "Delegado de polícia localiza plantação ilícita e discute destruição, exame pericial e destino da gleba. Segundo a Lei de Drogas:",
    "alts": [
      "A destruição depende de prévia autorização judicial e de autorização do órgão do Sisnama em qualquer hipótese.",
      "É vedado recolher material para exame pericial antes da destruição da plantação.",
      "As plantações ilícitas serão imediatamente destruídas pelo delegado de polícia, que recolherá quantidade suficiente para exame pericial, lavrando auto de levantamento das condições encontradas, com delimitação do local e preservação da prova; se usada queimada, observam-se as cautelas ambientais, dispensada autorização prévia do órgão do Sisnama, e as glebas cultivadas serão expropriadas conforme o art. 243 da Constituição.",
      "As glebas cultivadas com plantações ilícitas nunca podem ser expropriadas."
    ],
    "certa": 2,
    "porque": "O art. 32 prevê destruição imediata pelo delegado, recolhimento para perícia, queimada com cautelas ambientais sem autorização prévia do Sisnama e expropriação das glebas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-drogas-34-l84",
    "leiId": "drogas",
    "numero": "34",
    "ref": "Lei 11.343/2006 · Art. 34",
    "area": "Penal",
    "q": "Pessoa vende e guarda, sem autorização, maquinário destinado à fabricação de drogas. Segundo a Lei de Drogas, essa conduta é punida com:",
    "alts": [
      "Reclusão de cinco a quinze anos e pagamento de quinhentos a mil e quinhentos dias-multa.",
      "Detenção de seis meses a dois anos e pagamento de cinquenta a duzentos dias-multa.",
      "Reclusão de três a dez anos e pagamento de setecentos a mil e duzentos dias-multa.",
      "Reclusão de três a dez anos e pagamento de mil e duzentos a dois mil dias-multa."
    ],
    "certa": 3,
    "porque": "O art. 34 comina reclusão de 3 a 10 anos e 1.200 a 2.000 dias-multa para maquinário, aparelho, instrumento ou objeto destinado à fabricação de drogas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-drogas-38-l85",
    "leiId": "drogas",
    "numero": "38",
    "ref": "Lei 11.343/2006 · Art. 38",
    "area": "Penal",
    "q": "Profissional prescreve culposamente droga de que o paciente não necessitava, em dose excessiva, e é condenado. Segundo a Lei de Drogas:",
    "alts": [
      "A pena é de detenção de seis meses a dois anos e pagamento de cinquenta a duzentos dias-multa, e o juiz comunicará a condenação ao Conselho Federal da categoria profissional a que pertença o agente.",
      "A pena é de reclusão de três a dez anos, sem comunicação ao conselho profissional.",
      "A conduta culposa é atípica, pois o tipo exige dolo.",
      "O juiz comunicará a condenação apenas ao conselho regional da categoria, vedada a comunicação ao Conselho Federal."
    ],
    "certa": 0,
    "porque": "O art. 38 pune prescrever ou ministrar culposamente com detenção de 6 meses a 2 anos e 50 a 200 dias-multa, com comunicação ao Conselho Federal da categoria.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-drogas-39-l86",
    "leiId": "drogas",
    "numero": "39",
    "ref": "Lei 11.343/2006 · Art. 39",
    "area": "Penal",
    "q": "Piloto conduz aeronave de transporte coletivo de passageiros após consumir drogas, expondo a dano potencial a incolumidade de outrem. Segundo a Lei de Drogas:",
    "alts": [
      "O tipo alcança apenas embarcação, não aeronave.",
      "Conduzir embarcação ou aeronave após o consumo de drogas, expondo a dano potencial a incolumidade de outrem, é punido com detenção de seis meses a três anos, apreensão do veículo, cassação da habilitação ou proibição de obtê-la pelo mesmo prazo da pena privativa aplicada e multa de duzentos a quatrocentos dias-multa; sendo o veículo de transporte coletivo de passageiros, as penas de prisão e multa são de quatro a seis anos e de quatrocentos a seiscentos dias-multa.",
      "No transporte coletivo de passageiros, as penas permanecem de seis meses a três anos e duzentos a quatrocentos dias-multa.",
      "Exige-se dano efetivo à incolumidade de outrem, não bastando o dano potencial."
    ],
    "certa": 1,
    "porque": "O art. 39 pune conduzir embarcação ou aeronave após consumo de drogas expondo outrem a dano potencial, com penas majoradas no transporte coletivo.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-drogas-42-l87",
    "leiId": "drogas",
    "numero": "42",
    "ref": "Lei 11.343/2006 · Art. 42",
    "area": "Penal",
    "q": "Na fixação da pena por crime da Lei de Drogas, o juiz pondera natureza e quantidade da substância, personalidade e conduta social do agente. Segundo a Lei de Drogas:",
    "alts": [
      "Esses fatores são considerados apenas subsidiariamente, sem preponderância sobre o art. 59 do Código Penal.",
      "A quantidade da substância é irrelevante para a fixação da pena.",
      "O juiz considerará, com preponderância sobre o previsto no art. 59 do Código Penal, a natureza e a quantidade da substância ou do produto, a personalidade e a conduta social do agente.",
      "Preponderam apenas os antecedentes, vedada a consideração da personalidade e da conduta social."
    ],
    "certa": 2,
    "porque": "O art. 42 manda considerar, com preponderância sobre o art. 59 do Código Penal, natureza e quantidade da substância, personalidade e conduta social.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-drogas-46-l88",
    "leiId": "drogas",
    "numero": "46",
    "ref": "Lei 11.343/2006 · Art. 46",
    "area": "Penal",
    "q": "Agente, por força das circunstâncias do art. 45, não possuía ao tempo do fato plena capacidade de entender o caráter ilícito ou de determinar-se conforme esse entendimento. Segundo a Lei de Drogas:",
    "alts": [
      "As penas podem ser reduzidas de um sexto a um terço.",
      "O agente é sempre isento de pena nessa hipótese.",
      "A redução é de metade, em qualquer caso.",
      "As penas podem ser reduzidas de um terço a dois terços."
    ],
    "certa": 3,
    "porque": "O art. 46 permite redução de 1/3 a 2/3 quando o agente não possuía plena capacidade de entender o caráter ilícito ou de determinar-se.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-direitos-autorais-33-l89",
    "leiId": "direitos-autorais",
    "numero": "33",
    "ref": "Lei 9.610/1998 · Art. 33",
    "area": "Empresarial",
    "q": "Editor quer reproduzir obra que não pertence ao domínio público, a pretexto de comentá-la e melhorá-la, sem permissão do autor. Segundo a Lei de Direitos Autorais:",
    "alts": [
      "Ninguém pode reproduzir obra que não pertença ao domínio público, a pretexto de anotá-la, comentá-la ou melhorá-la, sem permissão do autor, podendo os comentários ou anotações ser publicados separadamente.",
      "A reprodução para comentário é livre, dispensada a permissão do autor.",
      "Os comentários só podem ser publicados junto com a obra reproduzida.",
      "A vedação alcança também obra pertencente ao domínio público."
    ],
    "certa": 0,
    "porque": "O art. 33 veda reproduzir obra fora do domínio público sem permissão, ainda que para anotar, comentar ou melhorar, admitindo comentários separados.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-direitos-autorais-37-l810",
    "leiId": "direitos-autorais",
    "numero": "37",
    "ref": "Lei 9.610/1998 · Art. 37",
    "area": "Empresarial",
    "q": "Colecionador compra o original de uma obra e passa a explorá-la economicamente, alegando ter adquirido também os direitos patrimoniais. Segundo a Lei de Direitos Autorais:",
    "alts": [
      "A compra do original transfere automaticamente todos os direitos patrimoniais do autor.",
      "A aquisição do original de uma obra, ou de exemplar, não confere ao adquirente qualquer dos direitos patrimoniais do autor, salvo convenção em contrário entre as partes e os casos previstos na lei.",
      "A aquisição de exemplar confere os direitos patrimoniais, mas não a do original.",
      "Convenção em contrário entre as partes é vedada."
    ],
    "certa": 1,
    "porque": "O art. 37 dispõe que adquirir original ou exemplar não confere direitos patrimoniais, salvo convenção em contrário e casos legais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-direitos-autorais-44-l811",
    "leiId": "direitos-autorais",
    "numero": "44",
    "ref": "Lei 9.610/1998 · Art. 44",
    "area": "Empresarial",
    "q": "Obra fotográfica é divulgada em determinado ano e discute-se até quando duram os direitos patrimoniais. Segundo a Lei de Direitos Autorais:",
    "alts": [
      "O prazo é de cinquenta anos, a contar da data exata da divulgação.",
      "O prazo é de setenta anos, a contar de 1º de janeiro do ano da divulgação.",
      "O prazo de proteção aos direitos patrimoniais sobre obras audiovisuais e fotográficas é de setenta anos, a contar de 1º de janeiro do ano subsequente ao de sua divulgação.",
      "O prazo é de setenta anos, a contar da morte do autor, para obras fotográficas."
    ],
    "certa": 2,
    "porque": "O art. 44 fixa 70 anos para obras audiovisuais e fotográficas, desde 1º de janeiro do ano subsequente ao da divulgação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-direitos-autorais-50-l812",
    "leiId": "direitos-autorais",
    "numero": "50",
    "ref": "Lei 9.610/1998 · Art. 50",
    "area": "Empresarial",
    "q": "Autor cede parcialmente seus direitos por instrumento escrito que omite objeto, tempo, lugar e preço, alegando cessão gratuita presumida. Segundo a Lei de Direitos Autorais:",
    "alts": [
      "A cessão pode ser verbal e presume-se gratuita.",
      "Objeto, tempo, lugar e preço são elementos facultativos do instrumento de cessão.",
      "Só a cessão total exige forma escrita; a parcial é livre.",
      "A cessão total ou parcial dos direitos de autor se fará sempre por escrito e presume-se onerosa, devendo constar do instrumento, como elementos essenciais, seu objeto e as condições de exercício do direito quanto a tempo, lugar e preço."
    ],
    "certa": 3,
    "porque": "O art. 50 exige cessão sempre por escrito, presumida onerosa, com objeto e condições de tempo, lugar e preço como elementos essenciais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-direitos-autorais-53-l813",
    "leiId": "direitos-autorais",
    "numero": "53",
    "ref": "Lei 9.610/1998 · Art. 53",
    "area": "Empresarial",
    "q": "Editor celebra contrato de edição e publica exemplares sem mencionar ano de publicação nem seu nome ou marca. Segundo a Lei de Direitos Autorais:",
    "alts": [
      "Pelo contrato de edição, o editor, obrigando-se a reproduzir e divulgar a obra, fica autorizado, em caráter de exclusividade, a publicá-la e explorá-la pelo prazo e nas condições pactuadas, devendo mencionar em cada exemplar o título e o autor, na tradução o título original e o tradutor, o ano de publicação e seu nome ou marca que o identifique.",
      "O contrato de edição autoriza o editor sem exclusividade, em qualquer hipótese.",
      "O editor não precisa mencionar ano de publicação nem seu nome ou marca nos exemplares.",
      "Na tradução, é vedado mencionar o título original e o nome do tradutor."
    ],
    "certa": 0,
    "porque": "O art. 53 define o contrato de edição com exclusividade pelo prazo pactuado e impõe menções obrigatórias em cada exemplar.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-direitos-autorais-66-l814",
    "leiId": "direitos-autorais",
    "numero": "66",
    "ref": "Lei 9.610/1998 · Art. 66",
    "area": "Empresarial",
    "q": "Autor quer fazer emendas e alterações na edição sucessiva de sua obra; o editor alega prejuízo aos seus interesses. Segundo a Lei de Direitos Autorais:",
    "alts": [
      "O autor não pode alterar a obra em edições sucessivas sem autorização do editor em qualquer caso.",
      "O autor tem o direito de fazer, nas edições sucessivas de suas obras, as emendas e alterações que bem lhe aprouver, podendo o editor opor-se às alterações que lhe prejudiquem os interesses, ofendam sua reputação ou aumentem sua responsabilidade.",
      "O editor pode opor-se a qualquer alteração, ainda que não lhe prejudique os interesses nem a reputação.",
      "As emendas só são admitidas na primeira edição."
    ],
    "certa": 1,
    "porque": "O art. 66 assegura ao autor emendar edições sucessivas, com oposição do editor apenas nas hipóteses de prejuízo, ofensa à reputação ou aumento de responsabilidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-direitos-autorais-82-l815",
    "leiId": "direitos-autorais",
    "numero": "82",
    "ref": "Lei 9.610/1998 · Art. 82",
    "area": "Empresarial",
    "q": "Produtor celebra contrato de produção audiovisual sem prever remuneração dos coautores nem prazo de conclusão. Segundo a Lei de Direitos Autorais, o contrato deve estabelecer:",
    "alts": [
      "Apenas o prazo de conclusão, dispensada a remuneração dos coautores e artistas.",
      "A remuneração dos coautores, mas não tempo, lugar e forma de pagamento.",
      "A remuneração devida pelo produtor aos coautores da obra e aos artistas intérpretes e executantes, bem como tempo, lugar e forma de pagamento, o prazo de conclusão da obra e a responsabilidade do produtor para com coautores, artistas intérpretes ou executantes no caso de coprodução.",
      "A responsabilidade do produtor em coprodução é matéria vedada no contrato."
    ],
    "certa": 2,
    "porque": "O art. 82 exige no contrato de produção audiovisual remuneração com tempo, lugar e forma de pagamento, prazo de conclusão e responsabilidade em coprodução.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-direitos-autorais-102-l816",
    "leiId": "direitos-autorais",
    "numero": "102",
    "ref": "Lei 9.610/1998 · Art. 102",
    "area": "Empresarial",
    "q": "Obra é fraudulentamente reproduzida e divulgada por terceiros. Segundo a Lei de Direitos Autorais, o titular:",
    "alts": [
      "Só poderá pedir indenização, vedadas apreensão e suspensão da divulgação.",
      "Poderá requerer a apreensão, mas isso exclui qualquer indenização.",
      "Nada poderá requerer se a utilização fraudulenta não for reprodução, mas divulgação.",
      "Poderá requerer a apreensão dos exemplares reproduzidos ou a suspensão da divulgação, sem prejuízo da indenização cabível."
    ],
    "certa": 3,
    "porque": "O art. 102 permite ao titular requerer apreensão dos exemplares ou suspensão da divulgação, sem prejuízo da indenização.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ctb-162-l81",
    "leiId": "ctb",
    "numero": "162",
    "ref": "CTB · Art. 162",
    "area": "Administrativo",
    "q": "Condutor dirige sem possuir Carteira Nacional de Habilitação; outro dirige com habilitação de categoria diferente da do veículo. Segundo o Código de Trânsito Brasileiro:",
    "alts": [
      "Ambas são infrações gravíssimas: dirigir sem CNH, Permissão para Dirigir ou Autorização para Conduzir Ciclomotor tem multa de três vezes e retenção do veículo até apresentação de condutor habilitado; dirigir com categoria diferente tem multa de duas vezes e a mesma retenção.",
      "Dirigir sem habilitação é infração grave, com multa simples.",
      "Dirigir com categoria diferente é infração gravíssima com multa de três vezes.",
      "Não há retenção do veículo em nenhuma das hipóteses."
    ],
    "certa": 0,
    "porque": "O art. 162, I e III, classifica ambas como gravíssimas, com multa de três e de duas vezes, respectivamente, e retenção até condutor habilitado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ctb-163-l82",
    "leiId": "ctb",
    "numero": "163",
    "ref": "CTB · Art. 163",
    "area": "Administrativo",
    "q": "Proprietário entrega a direção do veículo a pessoa sem habilitação. Segundo o Código de Trânsito Brasileiro:",
    "alts": [
      "Quem entrega a direção comete apenas infração média, diversa da do condutor.",
      "Entregar a direção a pessoa nas condições do art. 162 constitui infração com as mesmas penalidades previstas naquele artigo e a medida administrativa do seu inciso III.",
      "Não há infração de quem entrega, apenas de quem dirige.",
      "A penalidade é apenas advertência, sem multa."
    ],
    "certa": 1,
    "porque": "O art. 163 equipara entregar a direção a pessoa nas condições do art. 162 às infrações, penalidades e medida ali previstas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ctb-166-l83",
    "leiId": "ctb",
    "numero": "166",
    "ref": "CTB · Art. 166",
    "area": "Administrativo",
    "q": "Condutor habilitado, mas em estado físico que não lhe permite dirigir com segurança, recebe a direção do veículo de terceiro que conhecia a situação. Segundo o Código de Trânsito Brasileiro:",
    "alts": [
      "É infração grave, punida com multa e retenção do veículo.",
      "Se a pessoa é habilitada, não há infração, qualquer que seja seu estado físico ou psíquico.",
      "Confiar ou entregar a direção a pessoa que, mesmo habilitada, por seu estado físico ou psíquico não estiver em condições de dirigi-lo com segurança é infração gravíssima, punida com multa.",
      "É infração gravíssima com multa de dez vezes e suspensão do direito de dirigir."
    ],
    "certa": 2,
    "porque": "O art. 166 classifica confiar ou entregar a direção a habilitado sem condições físicas ou psíquicas de dirigir com segurança como infração gravíssima, com multa.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ctb-167-l84",
    "leiId": "ctb",
    "numero": "167",
    "ref": "CTB · Art. 167",
    "area": "Administrativo",
    "q": "Passageiro deixa de usar o cinto de segurança. Segundo o Código de Trânsito Brasileiro, essa conduta constitui:",
    "alts": [
      "Infração gravíssima, punida com multa de três vezes.",
      "Infração média, punida apenas com multa, sem retenção.",
      "Infração grave, com remoção do veículo.",
      "Infração grave, punida com multa, com retenção do veículo até a colocação do cinto pelo infrator."
    ],
    "certa": 3,
    "porque": "O art. 167 classifica deixar de usar o cinto como infração grave, com multa e retenção até a colocação do cinto.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ctb-181-l85",
    "leiId": "ctb",
    "numero": "181",
    "ref": "CTB · Art. 181",
    "area": "Administrativo",
    "q": "Condutor estaciona a menos de cinco metros da esquina, sobre a calçada e na pista de rolamento de rodovia. Segundo o Código de Trânsito Brasileiro:",
    "alts": [
      "Estacionar nas esquinas e a menos de cinco metros do bordo do alinhamento da via transversal é infração média; no passeio ou sobre faixa de pedestre, grave; na pista de rolamento das estradas, rodovias, vias de trânsito rápido e vias com acostamento, gravíssima, todas com multa e remoção do veículo.",
      "As três condutas são infrações médias, com multa e retenção.",
      "Estacionar sobre a calçada é infração gravíssima e na pista de rodovia é infração grave.",
      "Nenhuma das hipóteses admite remoção do veículo."
    ],
    "certa": 0,
    "porque": "O art. 181, I, V e VIII, gradua esquina como média, passeio como grave e pista de rodovia como gravíssima, com multa e remoção.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ctb-191-l86",
    "leiId": "ctb",
    "numero": "191",
    "ref": "CTB · Art. 191",
    "area": "Administrativo",
    "q": "Condutor força passagem entre veículos em sentidos opostos na iminência de passar um pelo outro em ultrapassagem, reincidindo dez meses depois. Segundo o Código de Trânsito Brasileiro:",
    "alts": [
      "É infração gravíssima com multa de cinco vezes, sem suspensão.",
      "É infração gravíssima, com multa de dez vezes e suspensão do direito de dirigir, aplicando-se a multa em dobro na reincidência no período de até doze meses da infração anterior.",
      "A multa em dobro só se aplica na reincidência após vinte e quatro meses.",
      "É infração grave, punida apenas com multa."
    ],
    "certa": 1,
    "porque": "O art. 191 prevê infração gravíssima, multa de dez vezes, suspensão e multa em dobro na reincidência em até 12 meses.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ctb-193-l87",
    "leiId": "ctb",
    "numero": "193",
    "ref": "CTB · Art. 193",
    "area": "Administrativo",
    "q": "Condutor transita com o veículo em calçada, ciclovia e canteiro central. Segundo o Código de Trânsito Brasileiro, essa conduta constitui:",
    "alts": [
      "Infração grave, punida com multa e remoção do veículo.",
      "Infração gravíssima, punida com multa de dez vezes e suspensão do direito de dirigir.",
      "Infração gravíssima, punida com multa de três vezes.",
      "Infração média, punida apenas com multa."
    ],
    "certa": 2,
    "porque": "O art. 193 classifica transitar em calçadas, ciclovias, canteiros e locais semelhantes como infração gravíssima, com multa de três vezes.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-ctb-203-l88",
    "leiId": "ctb",
    "numero": "203",
    "ref": "CTB · Art. 203",
    "area": "Administrativo",
    "q": "Condutor ultrapassa pela contramão em curva sem visibilidade suficiente e onde há linha dupla contínua amarela, reincidindo oito meses depois. Segundo o Código de Trânsito Brasileiro:",
    "alts": [
      "É infração gravíssima com multa de três vezes, sem dobra na reincidência.",
      "Ultrapassar pela contramão em faixa de pedestre é infração grave.",
      "A multa em dobro exige reincidência no período de vinte e quatro meses.",
      "Ultrapassar pela contramão nas curvas, aclives e declives sem visibilidade suficiente, nas faixas de pedestre, em pontes, viadutos ou túneis, veículo parado em fila ou onde houver marcação longitudinal de linha dupla contínua ou simples contínua amarela é infração gravíssima, com multa de cinco vezes, aplicada em dobro na reincidência em até doze meses."
    ],
    "certa": 3,
    "porque": "O art. 203 classifica a ultrapassagem pela contramão nas hipóteses listadas como gravíssima, multa de cinco vezes e dobra na reincidência em 12 meses.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-estatuto-idoso-10-l89",
    "leiId": "estatuto-idoso",
    "numero": "10",
    "ref": "Estatuto da Pessoa Idosa · Art. 10",
    "area": "Social",
    "q": "Pessoa idosa é impedida de participar da vida familiar e comunitária e sofre tratamento vexatório. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "É obrigação do Estado e da sociedade assegurar à pessoa idosa liberdade, respeito e dignidade; a liberdade compreende, entre outros, ir e vir, opinião e expressão, crença, esportes e diversões, participação na vida familiar, comunitária e política e buscar refúgio, auxílio e orientação, o respeito consiste na inviolabilidade da integridade física, psíquica e moral e é dever de todos zelar por sua dignidade, colocando-a a salvo de tratamento desumano, violento, aterrorizante, vexatório ou constrangedor.",
      "Liberdade, respeito e dignidade são dever apenas da família, não do Estado e da sociedade.",
      "A participação na vida política está fora do direito à liberdade da pessoa idosa.",
      "O respeito protege apenas a integridade física, não a psíquica e a moral."
    ],
    "certa": 0,
    "porque": "O art. 10 impõe ao Estado e à sociedade assegurar liberdade, respeito e dignidade, detalhando seus aspectos e o dever de todos contra tratamento vexatório.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-estatuto-idoso-14-l810",
    "leiId": "estatuto-idoso",
    "numero": "14",
    "ref": "Estatuto da Pessoa Idosa · Art. 14",
    "area": "Social",
    "q": "Pessoa idosa e seus familiares não possuem condições econômicas de prover o sustento dela. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "O provimento cabe exclusivamente aos familiares, ainda que sem condições econômicas.",
      "Impõe-se ao poder público esse provimento, no âmbito da assistência social.",
      "O poder público só provê o sustento no âmbito da previdência contributiva.",
      "Não há dever de provimento quando os familiares também não têm condições."
    ],
    "certa": 1,
    "porque": "O art. 14 impõe ao poder público prover o sustento, no âmbito da assistência social, quando idoso e familiares não têm condições econômicas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-estatuto-idoso-17-l811",
    "leiId": "estatuto-idoso",
    "numero": "17",
    "ref": "Estatuto da Pessoa Idosa · Art. 17",
    "area": "Social",
    "q": "Pessoa idosa no domínio de suas faculdades mentais quer optar pelo tratamento de saúde mais favorável; outra, interditada, não pode optar. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "A opção pelo tratamento cabe sempre ao médico, ainda que a pessoa idosa esteja no domínio de suas faculdades mentais.",
      "Se a pessoa idosa é interditada, a opção é dos familiares, nunca do curador.",
      "À pessoa idosa no domínio de suas faculdades mentais é assegurado optar pelo tratamento de saúde que lhe for reputado mais favorável; não podendo optar, a escolha será do curador se interditada, dos familiares se não houver curador ou ele não puder ser contactado em tempo hábil, do médico em iminente risco de vida sem tempo para consulta, ou do próprio médico sem curador ou familiar conhecido, comunicando ao Ministério Público.",
      "Sem curador ou familiar conhecido, o médico decide sem comunicar o Ministério Público."
    ],
    "certa": 2,
    "porque": "O art. 17 assegura a opção à pessoa idosa capaz e ordena curador, familiares e médico nas hipóteses de impossibilidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-estatuto-idoso-20-l812",
    "leiId": "estatuto-idoso",
    "numero": "20",
    "ref": "Estatuto da Pessoa Idosa · Art. 20",
    "area": "Social",
    "q": "Município nega à pessoa idosa acesso a atividades de esporte e lazer adequadas à sua idade. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "O direito alcança apenas educação e cultura, não esporte e lazer.",
      "Produtos e serviços não precisam respeitar a peculiar condição de idade.",
      "O direito a espetáculos é excluído expressamente.",
      "A pessoa idosa tem direito a educação, cultura, esporte, lazer, diversões, espetáculos, produtos e serviços que respeitem sua peculiar condição de idade."
    ],
    "certa": 3,
    "porque": "O art. 20 assegura educação, cultura, esporte, lazer, diversões, espetáculos, produtos e serviços que respeitem a condição de idade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-estatuto-idoso-23-l813",
    "leiId": "estatuto-idoso",
    "numero": "23",
    "ref": "Estatuto da Pessoa Idosa · Art. 23",
    "area": "Social",
    "q": "Teatro oferece apenas vinte por cento de desconto à pessoa idosa e nega acesso preferencial. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "A participação em atividades culturais e de lazer será proporcionada mediante descontos de pelo menos cinquenta por cento nos ingressos para eventos artísticos, culturais, esportivos e de lazer, bem como acesso preferencial aos respectivos locais.",
      "O desconto mínimo é de vinte e cinco por cento, sem acesso preferencial.",
      "O desconto de pelo menos cinquenta por cento vale só para eventos artísticos, não esportivos.",
      "O acesso preferencial substitui o desconto no ingresso."
    ],
    "certa": 0,
    "porque": "O art. 23 garante desconto de pelo menos 50% em eventos artísticos, culturais, esportivos e de lazer e acesso preferencial.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-estatuto-idoso-27-l814",
    "leiId": "estatuto-idoso",
    "numero": "27",
    "ref": "Estatuto da Pessoa Idosa · Art. 27",
    "area": "Social",
    "q": "Edital de concurso fixa limite máximo de idade sem relação com a natureza do cargo e empata candidatos de idades diferentes. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "O limite máximo de idade em concurso é sempre permitido.",
      "Na admissão da pessoa idosa em qualquer trabalho ou emprego são vedadas a discriminação e a fixação de limite máximo de idade, inclusive para concursos, ressalvados os casos em que a natureza do cargo o exigir, e o primeiro critério de desempate em concurso público será a idade, com preferência ao de idade mais elevada.",
      "O primeiro critério de desempate é a menor idade.",
      "A vedação de discriminação não alcança concursos públicos."
    ],
    "certa": 1,
    "porque": "O art. 27 veda discriminação e limite máximo de idade, inclusive em concursos, salvo natureza do cargo, e dá preferência ao mais velho no desempate.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-estatuto-idoso-33-l815",
    "leiId": "estatuto-idoso",
    "numero": "33",
    "ref": "Estatuto da Pessoa Idosa · Art. 33",
    "area": "Social",
    "q": "Gestor organiza a assistência social às pessoas idosas de forma isolada, sem articulação com outras políticas. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "A assistência social à pessoa idosa segue apenas a Lei Orgânica da Assistência Social, sem articulação com o SUS.",
      "A forma articulada é facultativa e dispensa a Política Nacional da Pessoa Idosa.",
      "A assistência social às pessoas idosas será prestada de forma articulada, conforme os princípios e diretrizes da Lei Orgânica da Assistência Social, da Política Nacional da Pessoa Idosa, do SUS e das demais normas pertinentes.",
      "A assistência social é prestada exclusivamente pelos Municípios, sem normas nacionais."
    ],
    "certa": 2,
    "porque": "O art. 33 exige assistência social articulada conforme Loas, Política Nacional da Pessoa Idosa, SUS e demais normas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-estatuto-idoso-40-l816",
    "leiId": "estatuto-idoso",
    "numero": "40",
    "ref": "Estatuto da Pessoa Idosa · Art. 40",
    "area": "Social",
    "q": "Pessoa idosa com renda de um salário mínimo busca passagem gratuita em transporte coletivo interestadual já com duas vagas gratuitas ocupadas. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "São reservadas quatro vagas gratuitas por veículo, sem limite de renda.",
      "Excedidas as vagas gratuitas, o desconto é de vinte e cinco por cento.",
      "O benefício vale para renda igual ou inferior a três salários mínimos.",
      "No transporte coletivo interestadual observam-se a reserva de duas vagas gratuitas por veículo para pessoas idosas com renda igual ou inferior a dois salários mínimos e desconto de pelo menos cinquenta por cento nas passagens para as que excederem as vagas gratuitas, com a mesma renda, cabendo aos órgãos competentes definir mecanismos e critérios."
    ],
    "certa": 3,
    "porque": "O art. 40 reserva 2 vagas gratuitas por veículo e desconto mínimo de 50% aos excedentes, para renda até 2 salários mínimos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-juizados-2-l81",
    "leiId": "juizados",
    "numero": "2",
    "ref": "Lei 9.099/1995 · Art. 2º",
    "area": "Processo",
    "q": "Juiz do Juizado Especial conduz o processo com formalismo rígido e sem buscar conciliação. Segundo a Lei dos Juizados Especiais:",
    "alts": [
      "O processo orientar-se-á pelos critérios da oralidade, simplicidade, informalidade, economia processual e celeridade, buscando, sempre que possível, a conciliação ou a transação.",
      "Os critérios são escrita, formalidade e solenidade, vedada a transação.",
      "A conciliação deve ser buscada apenas depois da sentença.",
      "Economia processual e celeridade não orientam o processo nos Juizados."
    ],
    "certa": 0,
    "porque": "O art. 2º fixa oralidade, simplicidade, informalidade, economia processual e celeridade, buscando conciliação ou transação sempre que possível.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-juizados-6-l82",
    "leiId": "juizados",
    "numero": "6",
    "ref": "Lei 9.099/1995 · Art. 6º",
    "area": "Processo",
    "q": "Em caso concreto no Juizado, o juiz precisa decidir atendendo aos fins sociais da lei. Segundo a Lei dos Juizados Especiais:",
    "alts": [
      "O juiz deve adotar sempre a decisão mais favorável ao autor.",
      "O juiz adotará em cada caso a decisão que reputar mais justa e equânime, atendendo aos fins sociais da lei e às exigências do bem comum.",
      "Os fins sociais da lei e o bem comum são irrelevantes na decisão do Juizado.",
      "A equidade é vedada no processo dos Juizados Especiais."
    ],
    "certa": 1,
    "porque": "O art. 6º manda o juiz adotar a decisão mais justa e equânime, atendendo aos fins sociais da lei e ao bem comum.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-juizados-8-l83",
    "leiId": "juizados",
    "numero": "8",
    "ref": "Lei 9.099/1995 · Art. 8º",
    "area": "Processo",
    "q": "Preso e massa falida pretendem ser partes em processo do Juizado Especial; microempresa quer propor ação. Segundo a Lei dos Juizados Especiais:",
    "alts": [
      "O preso e a massa falida podem ser partes, vedado apenas o incapaz.",
      "Microempresas não podem propor ação perante o Juizado Especial.",
      "Não podem ser partes o incapaz, o preso, as pessoas jurídicas de direito público, as empresas públicas da União, a massa falida e o insolvente civil; somente podem propor ação pessoas físicas capazes, excluídos cessionários de direito de pessoas jurídicas, microempreendedores individuais, microempresas e empresas de pequeno porte, organizações da sociedade civil de interesse público e sociedades de crédito ao microempreendedor, podendo o maior de dezoito anos ser autor independentemente de assistência, inclusive para conciliação.",
      "O maior de dezoito anos precisa de assistência para conciliar."
    ],
    "certa": 2,
    "porque": "O art. 8º lista quem não pode ser parte e quem pode propor ação, admitindo maior de 18 anos sem assistência inclusive para conciliação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-juizados-14-l84",
    "leiId": "juizados",
    "numero": "14",
    "ref": "Lei 9.099/1995 · Art. 14",
    "area": "Processo",
    "q": "Parte apresenta pedido oral à Secretaria do Juizado, sem determinar desde logo a extensão da obrigação. Segundo a Lei dos Juizados Especiais:",
    "alts": [
      "O pedido só pode ser escrito, vedado o oral.",
      "Pedido genérico é sempre vedado, ainda que impossível determinar a extensão da obrigação.",
      "O pedido oral não é reduzido a escrito pela Secretaria.",
      "O processo instaura-se com a apresentação do pedido, escrito ou oral, à Secretaria do Juizado, constando de forma simples e em linguagem acessível nome, qualificação e endereço das partes, fatos e fundamentos sucintos e objeto e seu valor; é lícito pedido genérico quando não for possível determinar desde logo a extensão da obrigação, e o pedido oral será reduzido a escrito pela Secretaria, podendo usar fichas ou formulários impressos."
    ],
    "certa": 3,
    "porque": "O art. 14 admite pedido escrito ou oral, com conteúdo simples, pedido genérico na hipótese prevista e redução do oral a escrito.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-juizados-17-l85",
    "leiId": "juizados",
    "numero": "17",
    "ref": "Lei 9.099/1995 · Art. 17",
    "area": "Processo",
    "q": "Ambas as partes comparecem inicialmente ao Juizado e apresentam pedidos contrapostos. Segundo a Lei dos Juizados Especiais:",
    "alts": [
      "Comparecendo inicialmente ambas as partes, instaura-se desde logo a sessão de conciliação, dispensados o registro prévio de pedido e a citação; havendo pedidos contrapostos, pode ser dispensada a contestação formal e ambos serão apreciados na mesma sentença.",
      "Mesmo com ambas presentes, são obrigatórios registro prévio e citação antes da conciliação.",
      "Pedidos contrapostos exigem sentenças separadas em qualquer caso.",
      "A contestação formal é indispensável havendo pedidos contrapostos."
    ],
    "certa": 0,
    "porque": "O art. 17 instaura de imediato a conciliação com ambas as partes, dispensando registro e citação, e admite dispensar contestação formal nos pedidos contrapostos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-juizados-24-l86",
    "leiId": "juizados",
    "numero": "24",
    "ref": "Lei 9.099/1995 · Art. 24",
    "area": "Processo",
    "q": "Não obtida a conciliação, as partes querem optar pelo juízo arbitral no Juizado Especial. Segundo a Lei dos Juizados Especiais:",
    "alts": [
      "A opção pelo juízo arbitral pode ser imposta por uma só das partes.",
      "Não obtida a conciliação, as partes podem optar, de comum acordo, pelo juízo arbitral, que se considera instaurado, independentemente de termo de compromisso, com a escolha do árbitro pelas partes, escolhido dentre os juízes leigos; ausente o árbitro, o juiz o convocará e designará de imediato a audiência de instrução.",
      "O juízo arbitral exige termo de compromisso para se considerar instaurado.",
      "O árbitro é escolhido dentre os juízes togados da turma recursal."
    ],
    "certa": 1,
    "porque": "O art. 24 admite arbitragem por comum acordo após frustrada a conciliação, sem termo de compromisso, com árbitro dentre juízes leigos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-juizados-42-l87",
    "leiId": "juizados",
    "numero": "42",
    "ref": "Lei 9.099/1995 · Art. 42",
    "area": "Processo",
    "q": "Parte quer recorrer de sentença do Juizado Especial e discute prazo, preparo e resposta do recorrido. Segundo a Lei dos Juizados Especiais:",
    "alts": [
      "O prazo do recurso é de quinze dias e o preparo depende de intimação.",
      "O preparo pode ser feito em cinco dias, sem pena de deserção.",
      "O recurso será interposto no prazo de dez dias, contados da ciência da sentença, por petição escrita com razões e pedido; o preparo será feito, independentemente de intimação, nas quarenta e oito horas seguintes à interposição, sob pena de deserção, e após o preparo a Secretaria intimará o recorrido para resposta escrita em dez dias.",
      "O recorrido responde oralmente em audiência, no prazo de cinco dias."
    ],
    "certa": 2,
    "porque": "O art. 42 fixa recurso em 10 dias, preparo em 48 horas independentemente de intimação sob pena de deserção e resposta em 10 dias.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-juizados-51-l88",
    "leiId": "juizados",
    "numero": "51",
    "ref": "Lei 9.099/1995 · Art. 51",
    "area": "Processo",
    "q": "Autor deixa de comparecer a audiência do Juizado alegando força maior; réu falece e o autor não promove a citação dos sucessores. Segundo a Lei dos Juizados Especiais:",
    "alts": [
      "A extinção depende sempre de prévia intimação pessoal das partes.",
      "Falecido o réu, o prazo para citar sucessores é de sessenta dias.",
      "A ausência do autor por força maior nunca isenta das custas.",
      "Extingue-se o processo, além dos casos previstos em lei, quando o autor deixar de comparecer a qualquer audiência, for inadmissível o procedimento ou seu prosseguimento após a conciliação, for reconhecida incompetência territorial, sobrevier impedimento do art. 8º, falecido o autor a habilitação depender de sentença ou não se der em trinta dias, ou falecido o réu o autor não promover a citação dos sucessores em trinta dias da ciência; a extinção independe de prévia intimação pessoal e, comprovada força maior na ausência do autor, ele pode ser isentado das custas."
    ],
    "certa": 3,
    "porque": "O art. 51 lista hipóteses de extinção, com prazos de 30 dias, dispensa intimação pessoal prévia e admite isenção de custas por força maior.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-inclusao-8-l89",
    "leiId": "inclusao",
    "numero": "8",
    "ref": "Lei 13.146/2015 · Art. 8º",
    "area": "Social",
    "q": "Estado, sociedade e família discutem quem deve assegurar, com prioridade, direitos da pessoa com deficiência. Segundo a Lei Brasileira de Inclusão:",
    "alts": [
      "É dever do Estado, da sociedade e da família assegurar à pessoa com deficiência, com prioridade, a efetivação dos direitos referentes a vida, saúde, sexualidade, paternidade e maternidade, alimentação, habitação, educação, profissionalização, trabalho, previdência social, habilitação e reabilitação, transporte, acessibilidade, cultura, desporto, turismo, lazer, informação, comunicação, avanços científicos e tecnológicos, dignidade, respeito, liberdade e convivência familiar e comunitária, entre outros.",
      "O dever é exclusivo do Estado, sem participação da sociedade e da família.",
      "A prioridade alcança apenas saúde e educação.",
      "Sexualidade, paternidade e maternidade estão fora dos direitos assegurados com prioridade."
    ],
    "certa": 0,
    "porque": "O art. 8º atribui a Estado, sociedade e família assegurar com prioridade o rol amplo de direitos da pessoa com deficiência.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-inclusao-14-l810",
    "leiId": "inclusao",
    "numero": "14",
    "ref": "Lei 13.146/2015 · Art. 14",
    "area": "Social",
    "q": "Pessoa com deficiência busca habilitação e reabilitação para desenvolver talentos e autonomia. Segundo a Lei Brasileira de Inclusão:",
    "alts": [
      "Habilitação e reabilitação são favores facultativos, não direito.",
      "O processo de habilitação e de reabilitação é direito da pessoa com deficiência e tem por objetivo o desenvolvimento de potencialidades, talentos, habilidades e aptidões físicas, cognitivas, sensoriais, psicossociais, atitudinais, profissionais e artísticas que contribuam para sua autonomia e participação social em igualdade de condições e oportunidades.",
      "O objetivo limita-se a aptidões profissionais, excluídas as artísticas e psicossociais.",
      "A participação social em igualdade de oportunidades está fora do objetivo do processo."
    ],
    "certa": 1,
    "porque": "O art. 14 reconhece habilitação e reabilitação como direito voltado a potencialidades e autonomia em igualdade de oportunidades.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-inclusao-18-l811",
    "leiId": "inclusao",
    "numero": "18",
    "ref": "Lei 13.146/2015 · Art. 18",
    "area": "Social",
    "q": "Pessoa com deficiência precisa de atenção integral à saúde pelo SUS e quer participar das políticas a ela destinadas. Segundo a Lei Brasileira de Inclusão:",
    "alts": [
      "A atenção integral limita-se à baixa complexidade.",
      "A participação da pessoa com deficiência nas políticas de saúde é vedada.",
      "É assegurada atenção integral à saúde da pessoa com deficiência em todos os níveis de complexidade, por intermédio do SUS, com acesso universal e igualitário, assegurada sua participação na elaboração das políticas de saúde a ela destinadas e garantida capacitação inicial e continuada aos profissionais que lhe prestam assistência, especialmente em habilitação e reabilitação.",
      "O acesso pelo SUS é restrito e desigual, conforme a deficiência."
    ],
    "certa": 2,
    "porque": "O art. 18 assegura atenção integral em todos os níveis pelo SUS, acesso universal e igualitário, participação nas políticas e capacitação profissional.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-inclusao-25-l812",
    "leiId": "inclusao",
    "numero": "25",
    "ref": "Lei 13.146/2015 · Art. 25",
    "area": "Social",
    "q": "Clínica privada de saúde não remove barreiras de acesso para pessoas com deficiência. Segundo a Lei Brasileira de Inclusão:",
    "alts": [
      "A obrigação alcança apenas serviços públicos de saúde.",
      "Basta projeto arquitetônico, dispensados ambientação e comunicação.",
      "As especificidades atendidas são só as da deficiência física.",
      "Os espaços dos serviços de saúde, tanto públicos quanto privados, devem assegurar o acesso da pessoa com deficiência, mediante remoção de barreiras, por projetos arquitetônico, de ambientação de interior e de comunicação que atendam às especificidades das pessoas com deficiência física, sensorial, intelectual e mental."
    ],
    "certa": 3,
    "porque": "O art. 25 impõe a serviços de saúde públicos e privados assegurar acesso com remoção de barreiras arquitetônicas, de ambientação e de comunicação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-inclusao-34-l813",
    "leiId": "inclusao",
    "numero": "34",
    "ref": "Lei 13.146/2015 · Art. 34",
    "area": "Social",
    "q": "Empresa exige aptidão plena em seleção e paga remuneração menor à pessoa com deficiência por trabalho de igual valor. Segundo a Lei Brasileira de Inclusão:",
    "alts": [
      "A pessoa com deficiência tem direito ao trabalho de sua livre escolha e aceitação, em ambiente acessível e inclusivo, em igualdade de oportunidades, com condições justas e favoráveis e igual remuneração por trabalho de igual valor; é vedada restrição ao trabalho e qualquer discriminação em razão de sua condição, inclusive em recrutamento, seleção, contratação, permanência, ascensão e reabilitação profissional, bem como exigência de aptidão plena.",
      "A exigência de aptidão plena é permitida em qualquer seleção.",
      "Igual remuneração por trabalho de igual valor não é garantida.",
      "Ambientes de trabalho acessíveis e inclusivos são facultativos para pessoas jurídicas privadas."
    ],
    "certa": 0,
    "porque": "O art. 34 garante trabalho livremente escolhido em ambiente acessível, igual remuneração e veda discriminação e exigência de aptidão plena.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-inclusao-37-l814",
    "leiId": "inclusao",
    "numero": "37",
    "ref": "Lei 13.146/2015 · Art. 37",
    "area": "Social",
    "q": "Programa de colocação competitiva com trabalho com apoio atende pessoa com maior dificuldade de inserção. Segundo a Lei Brasileira de Inclusão:",
    "alts": [
      "Na colocação competitiva, dispensa-se adaptação razoável no ambiente de trabalho.",
      "Constitui modo de inclusão no trabalho a colocação competitiva, em igualdade de oportunidades, atendidas acessibilidade, tecnologia assistiva e adaptação razoável; o trabalho com apoio observa prioridade a quem tem maior dificuldade de inserção, suportes individualizados, respeito ao perfil vocacional e ao interesse da pessoa apoiada, aconselhamento a empregadores, avaliações periódicas, articulação intersetorial e possibilidade de participação de organizações da sociedade civil.",
      "O trabalho com apoio prioriza quem tem menor dificuldade de inserção.",
      "Avaliações periódicas são vedadas no trabalho com apoio."
    ],
    "certa": 1,
    "porque": "O art. 37 define colocação competitiva com acessibilidade, tecnologia assistiva e adaptação razoável e lista diretrizes do trabalho com apoio.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-inclusao-44-l815",
    "leiId": "inclusao",
    "numero": "44",
    "ref": "Lei 13.146/2015 · Art. 44",
    "area": "Social",
    "q": "Cinema reserva assentos segregados para pessoa com deficiência, sem acompanhante próximo nem rota de fuga acessível. Segundo a Lei Brasileira de Inclusão:",
    "alts": [
      "Os assentos reservados devem ficar em área segregada única.",
      "Não é preciso garantir acomodação de acompanhante próximo.",
      "Em teatros, cinemas, auditórios, estádios, ginásios, locais de espetáculos e conferências e similares serão reservados espaços livres e assentos para a pessoa com deficiência conforme a lotação e o regulamento, distribuídos em locais diversos, de boa visibilidade, em todos os setores, próximos aos corredores e sinalizados, evitando áreas segregadas e obstrução das saídas, garantindo acomodação de pelo menos um acompanhante e rotas de fuga e saídas de emergência acessíveis; sem comprovada procura, os assentos podem excepcionalmente ser ocupados por pessoas sem deficiência ou mobilidade reduzida, conforme regulamento.",
      "Assentos reservados nunca podem ser ocupados por pessoas sem deficiência, ainda que sem procura comprovada."
    ],
    "certa": 2,
    "porque": "O art. 44 exige espaços e assentos distribuídos, sem segregação, com acompanhante, rotas acessíveis e ocupação excepcional sem procura.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-inclusao-47-l816",
    "leiId": "inclusao",
    "numero": "47",
    "ref": "Lei 13.146/2015 · Art. 47",
    "area": "Social",
    "q": "Estacionamento aberto ao público reserva vagas para veículos que transportam pessoa com deficiência com comprometimento de mobilidade. Segundo a Lei Brasileira de Inclusão:",
    "alts": [
      "As vagas reservadas equivalem a cinco por cento do total, sem mínimo garantido.",
      "A credencial é vinculada ao veículo e válida apenas no município de emissão.",
      "As vagas podem ficar distantes dos acessos de circulação de pedestres, sem sinalização.",
      "Em todas as áreas de estacionamento aberto ao público, de uso público ou privado de uso coletivo e em vias públicas devem ser reservadas vagas próximas aos acessos de circulação de pedestres, sinalizadas, para veículos que transportem pessoa com deficiência com comprometimento de mobilidade devidamente identificada, equivalentes a dois por cento do total, garantida no mínimo uma vaga; os veículos devem exibir credencial de beneficiário em local de ampla visibilidade, vinculada à pessoa e válida em todo o território nacional."
    ],
    "certa": 3,
    "porque": "O art. 47 reserva 2% das vagas, mínimo de uma, próximas e sinalizadas, com credencial vinculada à pessoa e validade nacional.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-maria-da-penha-13-l81",
    "leiId": "maria-da-penha",
    "numero": "13",
    "ref": "Lei 11.340/2006 · Art. 13",
    "area": "Social",
    "q": "Causa cível e criminal de violência doméstica contra a mulher discute normas processuais aplicáveis. Segundo a Lei Maria da Penha:",
    "alts": [
      "Ao processo, ao julgamento e à execução das causas cíveis e criminais decorrentes da violência doméstica e familiar contra a mulher aplicam-se as normas dos Códigos de Processo Penal e de Processo Civil e da legislação específica relativa à criança, ao adolescente e ao idoso que não conflitarem com a lei.",
      "Aplicam-se apenas as normas do Código de Processo Penal, nunca as do Processo Civil.",
      "A legislação sobre criança, adolescente e idoso é sempre afastada, ainda que não conflite.",
      "Normas conflitantes com a Lei Maria da Penha prevalecem sobre ela."
    ],
    "certa": 0,
    "porque": "O art. 13 manda aplicar CPP, CPC e legislação específica de criança, adolescente e idoso no que não conflitarem com a lei.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-maria-da-penha-14-l82",
    "leiId": "maria-da-penha",
    "numero": "14",
    "ref": "Lei 11.340/2006 · Art. 14",
    "area": "Social",
    "q": "Estado pretende criar Juizado de Violência Doméstica e Familiar contra a Mulher com atos em horário noturno. Segundo a Lei Maria da Penha:",
    "alts": [
      "Os Juizados têm competência apenas criminal.",
      "Os Juizados de Violência Doméstica e Familiar contra a Mulher, órgãos da Justiça Ordinária com competência cível e criminal, podem ser criados pela União, no Distrito Federal e nos Territórios, e pelos Estados, podendo os atos processuais realizar-se em horário noturno conforme as normas de organização judiciária.",
      "Os Estados não podem criar esses Juizados, apenas a União.",
      "Atos processuais em horário noturno são vedados em qualquer hipótese."
    ],
    "certa": 1,
    "porque": "O art. 14 prevê Juizados com competência cível e criminal criáveis por União e Estados, com atos noturnos conforme organização judiciária.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-maria-da-penha-19-l83",
    "leiId": "maria-da-penha",
    "numero": "19",
    "ref": "Lei 11.340/2006 · Art. 19",
    "area": "Social",
    "q": "Ofendida pede medida protetiva de urgência sem inquérito nem boletim de ocorrência, alegando risco à integridade. Segundo a Lei Maria da Penha:",
    "alts": [
      "A concessão exige audiência prévia das partes e manifestação do Ministério Público.",
      "Sem boletim de ocorrência ou inquérito, a medida não pode ser concedida.",
      "As medidas protetivas de urgência podem ser concedidas pelo juiz, a requerimento do Ministério Público ou a pedido da ofendida, de imediato, independentemente de audiência das partes e de manifestação do Ministério Público, que será prontamente comunicado; serão aplicadas isolada ou cumulativamente e substituíveis a qualquer tempo por outras de maior eficácia, concedidas em cognição sumária a partir do depoimento da ofendida ou de suas alegações escritas e independentemente de tipificação penal, ação penal ou cível, inquérito ou boletim de ocorrência.",
      "As medidas só podem ser aplicadas cumulativamente, nunca isoladamente."
    ],
    "certa": 2,
    "porque": "O art. 19 admite concessão imediata a pedido da ofendida ou do Ministério Público, sem audiência prévia e independentemente de inquérito ou boletim.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-maria-da-penha-20-l84",
    "leiId": "maria-da-penha",
    "numero": "20",
    "ref": "Lei 11.340/2006 · Art. 20",
    "area": "Social",
    "q": "Durante o inquérito, discute-se prisão preventiva do agressor e sua posterior revogação. Segundo a Lei Maria da Penha:",
    "alts": [
      "A prisão preventiva só cabe após o recebimento da denúncia.",
      "O juiz não pode decretar a prisão preventiva de ofício.",
      "Revogada a prisão preventiva, ela nunca pode ser novamente decretada.",
      "Em qualquer fase do inquérito policial ou da instrução criminal cabe a prisão preventiva do agressor, decretada pelo juiz, de ofício, a requerimento do Ministério Público ou mediante representação da autoridade policial, podendo o juiz revogá-la se verificar falta de motivo para subsistir e de novo decretá-la se sobrevierem razões que a justifiquem."
    ],
    "certa": 3,
    "porque": "O art. 20 admite prisão preventiva em qualquer fase do inquérito ou da instrução, de ofício ou a requerimento, com revogação e nova decretação possíveis.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-maria-da-penha-23-l85",
    "leiId": "maria-da-penha",
    "numero": "23",
    "ref": "Lei 11.340/2006 · Art. 23",
    "area": "Social",
    "q": "Juiz avalia encaminhar ofendida a programa de proteção, matricular dependentes perto do domicílio e conceder auxílio-aluguel. Segundo a Lei Maria da Penha:",
    "alts": [
      "O juiz pode, quando necessário e sem prejuízo de outras medidas, encaminhar a ofendida e dependentes a programa oficial ou comunitário de proteção ou atendimento, determinar recondução ao domicílio após afastamento do agressor, afastamento da ofendida do lar sem prejuízo de bens, guarda e alimentos, separação de corpos, matrícula ou transferência de dependentes para instituição de educação básica mais próxima do domicílio independentemente de vaga e concessão de auxílio-aluguel conforme vulnerabilidade social e econômica, por período não superior a seis meses.",
      "O auxílio-aluguel pode durar até doze meses, sem relação com vulnerabilidade.",
      "A matrícula dos dependentes depende de existência de vaga na instituição mais próxima.",
      "O afastamento da ofendida do lar prejudica necessariamente seus direitos a bens, guarda e alimentos."
    ],
    "certa": 0,
    "porque": "O art. 23 lista medidas como programa de proteção, matrícula independentemente de vaga e auxílio-aluguel por até 6 meses conforme vulnerabilidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-maria-da-penha-24-l86",
    "leiId": "maria-da-penha",
    "numero": "24",
    "ref": "Lei 11.340/2006 · Art. 24",
    "area": "Social",
    "q": "Agressor subtrai bens da ofendida e tenta vender imóvel comum usando procuração dela. Segundo a Lei Maria da Penha:",
    "alts": [
      "A proibição de vender propriedade comum dispensa autorização judicial para ser afastada pelo agressor.",
      "Para proteção patrimonial dos bens da sociedade conjugal ou de propriedade particular da mulher, o juiz pode determinar liminarmente, entre outras medidas, restituição de bens indevidamente subtraídos, proibição temporária de atos e contratos de compra, venda e locação de propriedade comum salvo autorização judicial, suspensão das procurações conferidas pela ofendida ao agressor e prestação de caução provisória por perdas e danos materiais, oficiando ao cartório competente quanto à proibição e à suspensão.",
      "As procurações conferidas pela ofendida ao agressor não podem ser suspensas.",
      "As medidas patrimoniais só podem ser determinadas após sentença definitiva, nunca liminarmente."
    ],
    "certa": 1,
    "porque": "O art. 24 admite liminarmente restituição de bens, proibição temporária de atos sobre propriedade comum, suspensão de procurações e caução provisória.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-maria-da-penha-25-l87",
    "leiId": "maria-da-penha",
    "numero": "25",
    "ref": "Lei 11.340/2006 · Art. 25",
    "area": "Social",
    "q": "Ministério Público não é parte em causa cível decorrente de violência doméstica contra a mulher. Segundo a Lei Maria da Penha:",
    "alts": [
      "O Ministério Público só intervém nas causas criminais, não nas cíveis.",
      "Se não for parte, o Ministério Público é proibido de intervir.",
      "O Ministério Público intervirá, quando não for parte, nas causas cíveis e criminais decorrentes da violência doméstica e familiar contra a mulher.",
      "A intervenção é facultativa e depende de pedido do agressor."
    ],
    "certa": 2,
    "porque": "O art. 25 impõe a intervenção do Ministério Público, quando não for parte, nas causas cíveis e criminais de violência doméstica.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-maria-da-penha-26-l88",
    "leiId": "maria-da-penha",
    "numero": "26",
    "ref": "Lei 11.340/2006 · Art. 26",
    "area": "Social",
    "q": "Ministério Público precisa requisitar serviços públicos e fiscalizar estabelecimento de atendimento à mulher. Segundo a Lei Maria da Penha, cabe-lhe, sem prejuízo de outras atribuições e quando necessário:",
    "alts": [
      "Fiscalizar apenas estabelecimentos públicos, vedada a fiscalização de particulares.",
      "Requisitar força policial é vedado ao Ministério Público nesses casos.",
      "O cadastro dos casos é atribuição exclusiva da autoridade policial.",
      "Requisitar força policial e serviços públicos de saúde, educação, assistência social e segurança, entre outros, fiscalizar estabelecimentos públicos e particulares de atendimento à mulher em situação de violência doméstica e familiar adotando de imediato medidas administrativas ou judiciais cabíveis quanto a irregularidades, e cadastrar os casos de violência doméstica e familiar contra a mulher."
    ],
    "certa": 3,
    "porque": "O art. 26 atribui ao Ministério Público requisitar força e serviços, fiscalizar estabelecimentos públicos e particulares e cadastrar os casos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sociedades-anonimas-11-l89",
    "leiId": "sociedades-anonimas",
    "numero": "11",
    "ref": "Lei 6.404/1976 · Art. 11",
    "area": "Empresarial",
    "q": "Estatuto de companhia aberta fixa ações com valores nominais diferentes entre si. Segundo a Lei das Sociedades por Ações:",
    "alts": [
      "O estatuto fixará o número de ações em que se divide o capital social e estabelecerá se terão ou não valor nominal; na companhia com ações sem valor nominal, o estatuto pode criar uma ou mais classes de preferenciais com valor nominal, o valor nominal será o mesmo para todas as ações e o das ações de companhia aberta não poderá ser inferior ao mínimo fixado pela Comissão de Valores Mobiliários.",
      "Cada ação pode ter valor nominal distinto, conforme a classe.",
      "O valor nominal de companhia aberta pode ficar abaixo do mínimo da Comissão de Valores Mobiliários.",
      "O estatuto não precisa fixar o número de ações do capital social."
    ],
    "certa": 0,
    "porque": "O art. 11 manda o estatuto fixar número de ações e valor nominal, igual para todas, com mínimo da CVM na companhia aberta.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sociedades-anonimas-14-l810",
    "leiId": "sociedades-anonimas",
    "numero": "14",
    "ref": "Lei 6.404/1976 · Art. 14",
    "area": "Empresarial",
    "q": "Companhia emite ações sem valor nominal na constituição e depois em aumento de capital. Segundo a Lei das Sociedades por Ações:",
    "alts": [
      "Na constituição, o preço de emissão é fixado pela Comissão de Valores Mobiliários.",
      "O preço de emissão das ações sem valor nominal será fixado, na constituição, pelos fundadores e, no aumento de capital, pela assembleia-geral ou pelo conselho de administração, podendo ser fixado com parte destinada à formação de reserva de capital; nas preferenciais com prioridade no reembolso, somente a parcela que ultrapassar o valor de reembolso pode ter essa destinação.",
      "No aumento de capital, só os fundadores podem fixar o preço de emissão.",
      "Toda a parcela do preço das preferenciais com prioridade no reembolso pode ir para reserva de capital, inclusive a que não ultrapassa o reembolso."
    ],
    "certa": 1,
    "porque": "O art. 14 atribui o preço de emissão aos fundadores na constituição e à assembleia ou conselho no aumento, com regra da reserva de capital.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sociedades-anonimas-17-l811",
    "leiId": "sociedades-anonimas",
    "numero": "17",
    "ref": "Lei 6.404/1976 · Art. 17",
    "area": "Empresarial",
    "q": "Companhia cria ações preferenciais sem direito de voto para negociação no mercado de valores mobiliários. Segundo a Lei das Sociedades por Ações:",
    "alts": [
      "Preferenciais sem voto podem ser negociadas no mercado sem qualquer preferência ou vantagem.",
      "Prioridade no reembolso do capital não pode ser preferência de ação preferencial.",
      "As preferências ou vantagens das preferenciais podem consistir em prioridade na distribuição de dividendo fixo ou mínimo, prioridade no reembolso do capital com prêmio ou sem ele, ou acumulação de ambas; as preferenciais sem voto ou com restrição só serão admitidas à negociação no mercado se lhes for atribuída pelo menos uma das preferências ou vantagens legais, como participar do dividendo correspondente a pelo menos vinte e cinco por cento do lucro líquido do exercício, nos critérios da lei.",
      "A acumulação de prioridade em dividendo e em reembolso é vedada."
    ],
    "certa": 2,
    "porque": "O art. 17 lista preferências das preferenciais e exige ao menos uma vantagem legal para negociação das sem voto ou com restrição.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sociedades-anonimas-29-l812",
    "leiId": "sociedades-anonimas",
    "numero": "29",
    "ref": "Lei 6.404/1976 · Art. 29",
    "area": "Empresarial",
    "q": "Acionista negocia ações de companhia aberta antes de realizar qualquer parcela do preço de emissão. Segundo a Lei das Sociedades por Ações:",
    "alts": [
      "As ações podem ser negociadas após realizados dez por cento do preço de emissão, sem nulidade.",
      "A negociação é livre desde a subscrição, ainda que nada realizado.",
      "A infração gera apenas multa, mantida a validade do ato.",
      "As ações da companhia aberta somente poderão ser negociadas depois de realizados trinta por cento do preço de emissão, importando a infração na nulidade do ato."
    ],
    "certa": 3,
    "porque": "O art. 29 só permite negociar ações de companhia aberta após realizados 30% do preço de emissão, sob pena de nulidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sociedades-anonimas-39-l813",
    "leiId": "sociedades-anonimas",
    "numero": "39",
    "ref": "Lei 6.404/1976 · Art. 39",
    "area": "Empresarial",
    "q": "Acionista dá ações nominativas e escriturais em penhor. Segundo a Lei das Sociedades por Ações:",
    "alts": [
      "O penhor ou caução de ações se constitui pela averbação do respectivo instrumento no livro de Registro de Ações Nominativas; o penhor da ação escritural se constitui pela averbação nos livros da instituição financeira, anotada no extrato da conta de depósito do acionista, podendo a companhia ou a instituição exigir exemplar do instrumento para seu arquivo.",
      "O penhor de ações se constitui pela simples entrega física de certificado ao credor.",
      "O penhor da ação escritural dispensa averbação nos livros da instituição financeira.",
      "A companhia nunca pode exigir exemplar do instrumento de penhor."
    ],
    "certa": 0,
    "porque": "O art. 39 constitui o penhor pela averbação no livro de Registro ou nos livros da instituição financeira, com anotação no extrato.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sociedades-anonimas-80-l814",
    "leiId": "sociedades-anonimas",
    "numero": "80",
    "ref": "Lei 6.404/1976 · Art. 80",
    "area": "Empresarial",
    "q": "Fundadores querem constituir companhia com subscrição por uma só pessoa e entrada de cinco por cento. Segundo a Lei das Sociedades por Ações:",
    "alts": [
      "Basta a subscrição por uma pessoa de parte das ações.",
      "A constituição depende de subscrição, pelo menos por duas pessoas, de todas as ações do capital social fixado no estatuto, realização como entrada de pelo menos dez por cento do preço de emissão das ações subscritas em dinheiro e depósito da parte do capital realizado em dinheiro no Banco do Brasil ou em outro estabelecimento bancário autorizado pela Comissão de Valores Mobiliários, não se aplicando o percentual às companhias para as quais a lei exige realização inicial maior.",
      "A entrada mínima é de cinco por cento do preço de emissão em dinheiro.",
      "O depósito da parte realizada em dinheiro é facultativo."
    ],
    "certa": 1,
    "porque": "O art. 80 exige subscrição por pelo menos 2 pessoas de todas as ações, entrada mínima de 10% e depósito bancário autorizado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sociedades-anonimas-87-l815",
    "leiId": "sociedades-anonimas",
    "numero": "87",
    "ref": "Lei 6.404/1976 · Art. 87",
    "area": "Empresarial",
    "q": "Assembleia de constituição é convocada e subscritores discutem o projeto de estatuto. Segundo a Lei das Sociedades por Ações:",
    "alts": [
      "Em primeira convocação, basta qualquer número de subscritores.",
      "Cada subscritor tem um voto, independentemente do número de ações.",
      "A assembleia de constituição instala-se, em primeira convocação, com subscritores que representem no mínimo metade do capital social e, em segunda, com qualquer número, presidida por um dos fundadores e secretariada por subscritor, com leitura do recibo de depósito e discussão e votação do projeto de estatuto; cada ação, qualquer que seja espécie ou classe, dá direito a um voto e a maioria não tem poder para alterar o projeto de estatuto.",
      "A maioria pode alterar livremente o projeto de estatuto na assembleia de constituição."
    ],
    "certa": 2,
    "porque": "O art. 87 exige metade do capital em primeira convocação, um voto por ação e veda à maioria alterar o projeto de estatuto.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-sociedades-anonimas-105-l816",
    "leiId": "sociedades-anonimas",
    "numero": "105",
    "ref": "Lei 6.404/1976 · Art. 105",
    "area": "Empresarial",
    "q": "Acionistas com quatro por cento do capital pedem exibição integral dos livros alegando graves irregularidades. Segundo a Lei das Sociedades por Ações:",
    "alts": [
      "Bastam acionistas com um por cento do capital, sem apontar violação nem suspeita fundada.",
      "A exibição integral dos livros nunca pode ser ordenada judicialmente.",
      "O percentual mínimo é de dez por cento do capital social.",
      "A exibição por inteiro dos livros pode ser ordenada judicialmente quando, a requerimento de acionistas que representem pelo menos cinco por cento do capital social, sejam apontados atos violadores da lei ou do estatuto ou haja fundada suspeita de graves irregularidades praticadas por qualquer dos órgãos da companhia."
    ],
    "certa": 3,
    "porque": "O art. 105 admite exibição judicial integral dos livros a pedido de acionistas com pelo menos 5% do capital, nas hipóteses legais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-propriedade-industrial-11-l81",
    "leiId": "propriedade-industrial",
    "numero": "11",
    "ref": "Lei 9.279/1996 · Art. 11",
    "area": "Empresarial",
    "q": "Inventor deposita pedido de patente de invenção já tornada acessível ao público no exterior antes do depósito. Segundo a Lei da Propriedade Industrial:",
    "alts": [
      "A invenção e o modelo de utilidade são novos quando não compreendidos no estado da técnica, constituído por tudo tornado acessível ao público antes da data de depósito do pedido, por descrição escrita ou oral, uso ou qualquer outro meio, no Brasil ou no exterior, ressalvadas as hipóteses legais; o conteúdo completo de pedido depositado no Brasil e ainda não publicado é considerado estado da técnica desde o depósito ou a prioridade, se vier a ser publicado.",
      "O estado da técnica compreende apenas o tornado acessível ao público no Brasil.",
      "Descrição oral anterior ao depósito não integra o estado da técnica.",
      "Pedido ainda não publicado nunca é considerado estado da técnica, ainda que depois publicado."
    ],
    "certa": 0,
    "porque": "O art. 11 define novidade pelo estado da técnica acessível ao público antes do depósito, no Brasil ou no exterior, com a regra do pedido não publicado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-propriedade-industrial-13-l82",
    "leiId": "propriedade-industrial",
    "numero": "13",
    "ref": "Lei 9.279/1996 · Art. 13",
    "area": "Empresarial",
    "q": "Invenção decorre de maneira óbvia do estado da técnica para um técnico no assunto. Segundo a Lei da Propriedade Industrial:",
    "alts": [
      "Há atividade inventiva ainda que a invenção decorra de maneira óbvia do estado da técnica.",
      "A invenção é dotada de atividade inventiva sempre que, para um técnico no assunto, não decorra de maneira evidente ou óbvia do estado da técnica.",
      "A atividade inventiva é aferida pelo leigo, não pelo técnico no assunto.",
      "Atividade inventiva confunde-se com novidade, dispensado o exame de obviedade."
    ],
    "certa": 1,
    "porque": "O art. 13 exige que a invenção não decorra de maneira evidente ou óbvia do estado da técnica para um técnico no assunto.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-propriedade-industrial-19-l83",
    "leiId": "propriedade-industrial",
    "numero": "19",
    "ref": "Lei 9.279/1996 · Art. 19",
    "area": "Empresarial",
    "q": "Requerente monta pedido de patente sem reivindicações nem resumo. Segundo a Lei da Propriedade Industrial, o pedido, nas condições do INPI, conterá:",
    "alts": [
      "Apenas requerimento e relatório descritivo, dispensadas reivindicações e resumo.",
      "Requerimento, reivindicações e carta-patente já expedida.",
      "Requerimento, relatório descritivo, reivindicações, desenhos se for o caso, resumo e comprovante do pagamento da retribuição relativa ao depósito.",
      "Desenhos em qualquer caso, ainda que não sejam necessários, e dispensa do comprovante de pagamento."
    ],
    "certa": 2,
    "porque": "O art. 19 lista requerimento, relatório, reivindicações, desenhos se for o caso, resumo e comprovante de pagamento.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-propriedade-industrial-22-l84",
    "leiId": "propriedade-industrial",
    "numero": "22",
    "ref": "Lei 9.279/1996 · Art. 22",
    "area": "Empresarial",
    "q": "Pedido de patente de invenção reúne invenções sem relação entre si. Segundo a Lei da Propriedade Industrial:",
    "alts": [
      "O pedido pode reunir invenções sem qualquer relação, em conceitos inventivos distintos.",
      "Cada pedido deve conter necessariamente pelo menos duas invenções.",
      "Grupo de invenções inter-relacionadas é vedado, ainda que sob único conceito inventivo.",
      "O pedido de patente de invenção terá de se referir a uma única invenção ou a um grupo de invenções inter-relacionadas de maneira a compreenderem um único conceito inventivo."
    ],
    "certa": 3,
    "porque": "O art. 22 exige única invenção ou grupo inter-relacionado sob um único conceito inventivo.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-propriedade-industrial-24-l85",
    "leiId": "propriedade-industrial",
    "numero": "24",
    "ref": "Lei 9.279/1996 · Art. 24",
    "area": "Empresarial",
    "q": "Relatório de patente não permite a técnico no assunto realizar o objeto e envolve material biológico essencial inacessível ao público. Segundo a Lei da Propriedade Industrial:",
    "alts": [
      "O relatório deverá descrever clara e suficientemente o objeto, de modo a possibilitar sua realização por técnico no assunto e indicar, quando for o caso, a melhor forma de execução; material biológico essencial à realização prática, que não possa ser descrito nem esteja acessível ao público, será suplementado por depósito em instituição autorizada pelo INPI ou indicada em acordo internacional.",
      "Basta descrição genérica, ainda que o técnico não consiga realizar o objeto.",
      "A melhor forma de execução nunca deve ser indicada.",
      "Material biológico essencial inacessível dispensa depósito suplementar."
    ],
    "certa": 0,
    "porque": "O art. 24 exige descrição clara e suficiente para realização pelo técnico, melhor forma quando cabível e depósito de material biológico essencial.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-propriedade-industrial-38-l86",
    "leiId": "propriedade-industrial",
    "numero": "38",
    "ref": "Lei 9.279/1996 · Art. 38",
    "area": "Empresarial",
    "q": "Pedido de patente é deferido e o requerente discute prazo para pagar a retribuição e expedição da carta-patente. Segundo a Lei da Propriedade Industrial:",
    "alts": [
      "O prazo inicial de pagamento é de trinta dias, sem prorrogação possível.",
      "A patente será concedida depois de deferido o pedido e comprovado o pagamento da retribuição correspondente, expedindo-se a carta-patente; pagamento e comprovação devem ocorrer em sessenta dias do deferimento, podendo ainda ser feitos em trinta dias após esse prazo, independentemente de notificação, mediante retribuição específica, sob pena de arquivamento definitivo, reputando-se concedida a patente na data de publicação do ato.",
      "A carta-patente é expedida antes do deferimento do pedido.",
      "A patente reputa-se concedida na data do depósito do pedido."
    ],
    "certa": 1,
    "porque": "O art. 38 concede a patente após deferimento e pagamento em 60 dias, prorrogáveis por 30 com retribuição específica, valendo a publicação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-propriedade-industrial-42-l87",
    "leiId": "propriedade-industrial",
    "numero": "42",
    "ref": "Lei 9.279/1996 · Art. 42",
    "area": "Empresarial",
    "q": "Terceiro, sem consentimento do titular, vende produto objeto de patente e contribui para que outros o produzam. Segundo a Lei da Propriedade Industrial:",
    "alts": [
      "O titular só pode impedir a venda, não a produção, o uso ou a importação.",
      "Contribuir para que outros pratiquem os atos não pode ser impedido pelo titular.",
      "A patente confere ao titular o direito de impedir terceiro, sem seu consentimento, de produzir, usar, colocar à venda, vender ou importar com esses propósitos produto objeto de patente ou processo ou produto obtido diretamente por processo patenteado, assegurado ainda impedir que terceiros contribuam para que outros pratiquem esses atos.",
      "Produto obtido diretamente por processo patenteado está fora do direito de impedir."
    ],
    "certa": 2,
    "porque": "O art. 42 confere direito de impedir produção, uso, oferta, venda e importação sem consentimento, inclusive a contribuição de terceiros.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-propriedade-industrial-51-l88",
    "leiId": "propriedade-industrial",
    "numero": "51",
    "ref": "Lei 9.279/1996 · Art. 51",
    "area": "Empresarial",
    "q": "Pessoa com legítimo interesse quer instaurar processo de nulidade sete meses após a concessão da patente já extinta. Segundo a Lei da Propriedade Industrial:",
    "alts": [
      "O prazo é de doze meses contados do depósito do pedido.",
      "Extinta a patente, o processo de nulidade é automaticamente encerrado.",
      "Só o titular pode requerer o processo de nulidade.",
      "O processo de nulidade poderá ser instaurado de ofício ou mediante requerimento de qualquer pessoa com legítimo interesse, no prazo de seis meses contados da concessão da patente, prosseguindo ainda que extinta a patente."
    ],
    "certa": 3,
    "porque": "O art. 51 admite nulidade de ofício ou a requerimento de interessado em 6 meses da concessão, prosseguindo mesmo extinta a patente.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-codigo-eleitoral-6-l89",
    "leiId": "codigo-eleitoral",
    "numero": "6",
    "ref": "Código Eleitoral · Art. 6º",
    "area": "Constitucional",
    "q": "Brasileiro maior de setenta anos e enfermo no dia da eleição discute obrigatoriedade de alistamento e voto. Segundo o Código Eleitoral:",
    "alts": [
      "O alistamento e o voto são obrigatórios para os brasileiros de um e outro sexo, salvo, quanto ao alistamento, os inválidos, os maiores de setenta anos e os que se encontrem fora do país e, quanto ao voto, os enfermos, os que se encontrem fora de seu domicílio e os funcionários civis e militares em serviço que os impossibilite de votar.",
      "Maiores de sessenta anos estão dispensados do alistamento.",
      "Enfermos são obrigados a votar em qualquer hipótese.",
      "Quem se encontra fora do país é obrigado ao alistamento, sem exceção."
    ],
    "certa": 0,
    "porque": "O art. 6º torna alistamento e voto obrigatórios, com exceções para inválidos, maiores de 70 anos, fora do país, enfermos e demais hipóteses.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-codigo-eleitoral-23-l810",
    "leiId": "codigo-eleitoral",
    "numero": "23",
    "ref": "Código Eleitoral · Art. 23",
    "area": "Constitucional",
    "q": "Tribunal Superior Eleitoral quer elaborar regimento interno, expedir instruções e responder consulta em tese de partido político. Segundo o Código Eleitoral, compete privativamente ao Tribunal Superior:",
    "alts": [
      "Responder consultas em tese de qualquer eleitor, sem exigência de autoridade ou órgão nacional de partido.",
      "Elaborar seu regimento interno, organizar sua Secretaria e a Corregedoria Geral, conceder licença, férias e afastamento a seus membros, aprovar afastamento de juízes dos Tribunais Regionais, propor criação de Tribunal Regional em Território e aumento do número de juízes, fixar datas de eleições federais quando não fixadas por lei, aprovar divisão de Estados em zonas eleitorais, expedir instruções convenientes à execução do Código e responder, sobre matéria eleitoral, às consultas em tese de autoridade com jurisdição federal ou órgão nacional de partido político.",
      "Elaborar o regimento interno dos Tribunais Regionais Eleitorais.",
      "Fixar a data das eleições municipais quando não determinada por lei."
    ],
    "certa": 1,
    "porque": "O art. 23 lista competências privativas do TSE, incluídos regimento, instruções e consultas em tese de autoridade federal ou órgão nacional de partido.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-codigo-eleitoral-30-l811",
    "leiId": "codigo-eleitoral",
    "numero": "30",
    "ref": "Código Eleitoral · Art. 30",
    "area": "Constitucional",
    "q": "Tribunal Regional Eleitoral quer fixar data de eleição de governador não determinada constitucional ou legalmente e responder consulta de partido político. Segundo o Código Eleitoral, compete privativamente aos Tribunais Regionais:",
    "alts": [
      "Fixar a data das eleições de presidente e vice-presidente da República.",
      "Dividir a circunscrição em zonas eleitorais sem aprovação do Tribunal Superior.",
      "Elaborar seu regimento interno, organizar Secretaria e Corregedoria Regional, conceder licença e férias a seus membros e juízes eleitorais submetendo as dos membros à aprovação do Tribunal Superior, fixar data das eleições de governador e vice, deputados estaduais, prefeitos, vice-prefeitos, vereadores e juízes de paz quando não determinada constitucional ou legalmente, constituir juntas eleitorais, indicar zonas para contagem pelas mesas, apurar resultados finais estaduais e municipais e expedir diplomas remetendo cópia das atas ao Tribunal Superior em dez dias, responder consultas em tese de autoridade pública ou partido político e dividir a circunscrição em zonas submetendo a divisão à aprovação do Tribunal Superior.",
      "Remeter cópia das atas ao Tribunal Superior em trinta dias após a diplomação."
    ],
    "certa": 2,
    "porque": "O art. 30 lista competências privativas dos TREs, incluídas datas de eleições estaduais e municipais, consultas e divisão em zonas com aprovação do TSE.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-codigo-eleitoral-47-l812",
    "leiId": "codigo-eleitoral",
    "numero": "47",
    "ref": "Código Eleitoral · Art. 47",
    "area": "Constitucional",
    "q": "Alistando carente pede certidão de nascimento gratuita para alistamento eleitoral. Segundo o Código Eleitoral:",
    "alts": [
      "As certidões para alistamento são pagas, com desconto de cinquenta por cento.",
      "O escrivão tem trinta dias para conceder a certidão ou justificar a recusa.",
      "O registro de nascimento gratuito independe de prova de carência de recursos do alistando.",
      "As certidões de nascimento ou casamento destinadas ao alistamento eleitoral serão fornecidas gratuitamente, segundo a ordem dos pedidos em cartório pelos alistandos ou delegados de partido; os cartórios de Registro Civil farão gratuitamente o registro de nascimento visando à certidão aos alistandos que provem carência de recursos, ou aos delegados de partido para fins eleitorais, devendo o escrivão, em quinze dias do pedido, conceder a certidão ou justificar por que deixa de fazê-lo perante o juiz eleitoral."
    ],
    "certa": 3,
    "porque": "O art. 47 garante certidões gratuitas para alistamento, registro gratuito ao carente e prazo de 15 dias ao escrivão.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-codigo-eleitoral-48-l813",
    "leiId": "codigo-eleitoral",
    "numero": "48",
    "ref": "Código Eleitoral · Art. 48",
    "area": "Constitucional",
    "q": "Empregado precisa faltar ao serviço para se alistar eleitor. Segundo o Código Eleitoral:",
    "alts": [
      "O empregado, mediante comunicação com quarenta e oito horas de antecedência, poderá deixar de comparecer ao serviço, sem prejuízo do salário e por tempo não excedente a dois dias, para se alistar eleitor ou requerer transferência.",
      "A comunicação deve ser feita com vinte e quatro horas de antecedência, com desconto do salário.",
      "O afastamento pode durar até cinco dias, sem comunicação prévia.",
      "O direito vale apenas para requerer transferência, não para alistamento."
    ],
    "certa": 0,
    "porque": "O art. 48 permite faltar até 2 dias sem prejuízo do salário, com comunicação de 48 horas, para alistamento ou transferência.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-codigo-eleitoral-52-l814",
    "leiId": "codigo-eleitoral",
    "numero": "52",
    "ref": "Código Eleitoral · Art. 52",
    "area": "Constitucional",
    "q": "Eleitor perde o título e pede segunda via cinco dias antes da eleição. Segundo o Código Eleitoral:",
    "alts": [
      "A segunda via pode ser requerida até a véspera da eleição, sem publicação.",
      "No caso de perda ou extravio do título, o eleitor requererá ao juiz de seu domicílio eleitoral, até dez dias antes da eleição, que lhe expeça segunda via, apresentando o pedido em cartório pessoalmente, instruído com a primeira via se inutilização ou dilaceração; na perda ou extravio, o juiz fará publicar por cinco dias, pela imprensa onde houver ou por editais, a notícia e o requerimento, deferindo findo o prazo se não houver impugnação.",
      "O pedido pode ser feito por procurador, dispensado o comparecimento pessoal em cartório.",
      "A publicação da perda dura dez dias e o deferimento independe de impugnação."
    ],
    "certa": 1,
    "porque": "O art. 52 exige requerimento pessoal até 10 dias antes da eleição e publicação por 5 dias na perda ou extravio.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-codigo-eleitoral-55-l815",
    "leiId": "codigo-eleitoral",
    "numero": "55",
    "ref": "Código Eleitoral · Art. 55",
    "area": "Constitucional",
    "q": "Eleitor muda de domicílio e pede transferência noventa dias antes da eleição, com inscrição primitiva de oito meses. Segundo o Código Eleitoral:",
    "alts": [
      "Basta requerer até sessenta dias antes da eleição, sem tempo mínimo de inscrição.",
      "A residência mínima no novo domicílio é de seis meses.",
      "Em caso de mudança de domicílio, cabe ao eleitor requerer ao juiz do novo domicílio sua transferência, juntando o título anterior, só admitida com entrada do requerimento até cem dias antes da eleição, transcorrência de pelo menos um ano da inscrição primitiva e residência mínima de três meses no novo domicílio atestada pela autoridade policial ou provada por outros meios convincentes, não se aplicando os requisitos de um ano e três meses à transferência de servidor público civil, militar, autárquico ou membro de sua família por remoção ou transferência.",
      "Os requisitos de um ano e três meses aplicam-se também ao servidor removido e sua família."
    ],
    "certa": 2,
    "porque": "O art. 55 exige requerimento até 100 dias antes, 1 ano de inscrição e 3 meses de residência, com exceção do servidor removido e família.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-codigo-eleitoral-67-l816",
    "leiId": "codigo-eleitoral",
    "numero": "67",
    "ref": "Código Eleitoral · Art. 67",
    "area": "Constitucional",
    "q": "Cidadão apresenta requerimento de inscrição eleitoral cinquenta dias antes da eleição. Segundo o Código Eleitoral:",
    "alts": [
      "Requerimentos podem ser recebidos até trinta dias antes da eleição.",
      "A vedação alcança apenas transferência, não inscrição eleitoral.",
      "O prazo é de cento e cinquenta dias anteriores à eleição.",
      "Nenhum requerimento de inscrição eleitoral ou de transferência será recebido dentro dos cem dias anteriores à data da eleição."
    ],
    "certa": 3,
    "porque": "O art. 67 veda receber requerimento de inscrição ou transferência dentro dos 100 dias anteriores à eleição.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
];
