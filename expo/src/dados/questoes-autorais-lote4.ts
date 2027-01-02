// Questões AUTORAIS lote 4 (2027-01-02): 80 criadas para as áreas
// fracas do banco — 16 por grupo: Consumidor (CDC), Infância
// (ECA), Empresarial (Falências, Sociedades Anônimas, Propriedade
// Industrial e Direitos Autorais, 4 por lei), Social (Maria da
// Penha 4, Estatuto da Pessoa Idosa, Inclusão, LDB e SUS, 3 por
// lei) e Previdenciário (Lei de Benefícios) — no estilo FGV (caso
// curto + 4 alternativas). Critério: artigo vigente do pacote
// (data/leis/*.json) lido antes da redação, gabarito sustentado
// literalmente pelo texto do artigo, distrator por troca de
// prazo/sujeito/exceção, certa distribuída entre as 4 posições
// (4 por posição em cada grupo de 16). Rotuladas "Autoral Lexia ·
// no estilo FGV": nunca fingir questão de banca. Coordenador
// integra em questoes.ts (este arquivo não é importado ainda de
// propósito).
import type { Questao } from "./questoes.ts";

export const QUESTOES_AUTORAIS_LOTE4: Questao[] = [
  {
    "id": "autoral-cdc-9-l41",
    "leiId": "cdc",
    "numero": "9",
    "ref": "CDC · Art. 9º",
    "area": "Consumidor",
    "q": "Fabricante vende produto potencialmente perigoso à saúde sem qualquer aviso ao consumidor. Segundo o CDC, o fornecedor de produto potencialmente nocivo ou perigoso deve:",
    "alts": [
      "Informar, de maneira ostensiva e adequada, a respeito da nocividade ou periculosidade, sem prejuízo de outras medidas cabíveis.",
      "Informar apenas se o consumidor perguntar antes da compra.",
      "Limitar-se a registrar o risco em órgão público, sem avisar o consumidor.",
      "Informar somente no manual técnico destinado a profissionais."
    ],
    "certa": 0,
    "porque": "O art. 9º impõe informação ostensiva e adequada sobre nocividade ou periculosidade, sem prejuízo de outras medidas cabíveis.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-17-l42",
    "leiId": "cdc",
    "numero": "17",
    "ref": "CDC · Art. 17",
    "area": "Consumidor",
    "q": "Explosão de botijão fere um vizinho que nunca comprou o produto. Para os efeitos da seção de responsabilidade pelo fato do produto e do serviço, o CDC dispõe que:",
    "alts": [
      "Só é consumidor quem adquiriu o produto como destinatário final.",
      "Equiparam-se aos consumidores todas as vítimas do evento.",
      "O vizinho só é equiparado se morar no mesmo imóvel do comprador.",
      "A equiparação vale apenas para vítimas com nota fiscal."
    ],
    "certa": 1,
    "porque": "O art. 17 equipara aos consumidores todas as vítimas do evento, ainda que não tenham adquirido o produto.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-22-l43",
    "leiId": "cdc",
    "numero": "22",
    "ref": "CDC · Art. 22",
    "area": "Consumidor",
    "q": "Concessionária de energia interrompe o fornecimento de forma injustificada e se recusa a reparar os prejuízos. Segundo o CDC, os órgãos públicos e suas concessionárias são obrigados a fornecer serviços:",
    "alts": [
      "Adequados apenas quando houver lucro na operação.",
      "Contínuos somente para consumidores adimplentes de qualquer serviço.",
      "Adequados, eficientes, seguros e, quanto aos essenciais, contínuos, podendo ser compelidos a cumpri-los e a reparar os danos causados.",
      "Seguros, mas sem dever de reparar danos em caso de descumprimento."
    ],
    "certa": 2,
    "porque": "O art. 22 exige serviços adequados, eficientes, seguros e contínuos quanto aos essenciais, com reparação dos danos no descumprimento.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-24-l44",
    "leiId": "cdc",
    "numero": "24",
    "ref": "CDC · Art. 24",
    "area": "Consumidor",
    "q": "Loja insere no contrato cláusula que exonera o fornecedor de qualquer garantia, alegando que não foi dado termo expresso de garantia. Segundo o CDC:",
    "alts": [
      "Sem termo expresso, não existe garantia alguma.",
      "A exoneração contratual é válida se assinada pelo consumidor.",
      "A garantia legal só vale para produtos duráveis.",
      "A garantia legal de adequação do produto ou serviço independe de termo expresso, vedada a exoneração contratual do fornecedor."
    ],
    "certa": 3,
    "porque": "O art. 24 declara que a garantia legal independe de termo expresso e veda a exoneração contratual do fornecedor.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-28-l45",
    "leiId": "cdc",
    "numero": "28",
    "ref": "CDC · Art. 28",
    "area": "Consumidor",
    "q": "Sociedade é usada com abuso de direito em detrimento de consumidores, e sua personalidade vira obstáculo ao ressarcimento. Segundo o CDC, o juiz:",
    "alts": [
      "Poderá desconsiderar a personalidade jurídica, também quando ela for obstáculo ao ressarcimento de prejuízos causados aos consumidores.",
      "Nunca pode desconsiderar a personalidade jurídica em relação de consumo.",
      "Só pode desconsiderar após condenação penal dos sócios.",
      "Deve responsabilizar solidariamente as sociedades coligadas, que respondem independentemente de culpa."
    ],
    "certa": 0,
    "porque": "O art. 28 admite a desconsideração por abuso de direito e quando a personalidade for obstáculo ao ressarcimento; coligadas só respondem por culpa (§ 4º).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-32-l46",
    "leiId": "cdc",
    "numero": "32",
    "ref": "CDC · Art. 32",
    "area": "Consumidor",
    "q": "Fabricante encerra a produção de um eletrodoméstico e deixa de oferecer peças de reposição no dia seguinte. Segundo o CDC, fabricantes e importadores devem assegurar a oferta de componentes e peças:",
    "alts": [
      "Somente durante o prazo da garantia contratual.",
      "Enquanto não cessar a fabricação ou importação e, cessadas estas, por período razoável de tempo, na forma da lei.",
      "Por até trinta dias após o fim da produção.",
      "Apenas os fabricantes nacionais, nunca os importadores."
    ],
    "certa": 1,
    "porque": "O art. 32 assegura peças enquanto durar fabricação ou importação e, depois, por período razoável de tempo.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-34-l47",
    "leiId": "cdc",
    "numero": "34",
    "ref": "CDC · Art. 34",
    "area": "Consumidor",
    "q": "Representante autônomo de uma empresa engana consumidores ao vender seus produtos. Segundo o CDC, o fornecedor:",
    "alts": [
      "Só responde por atos de empregados com carteira assinada.",
      "Responde apenas subsidiariamente, após esgotados os bens do representante.",
      "É solidariamente responsável pelos atos de seus prepostos ou representantes autônomos.",
      "Não responde se não autorizou expressamente o ato do representante."
    ],
    "certa": 2,
    "porque": "O art. 34 torna o fornecedor solidariamente responsável pelos atos de prepostos ou representantes autônomos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-36-l48",
    "leiId": "cdc",
    "numero": "36",
    "ref": "CDC · Art. 36",
    "area": "Consumidor",
    "q": "Empresa veicula anúncio disfarçado de notícia, sem que o leitor perceba tratar-se de publicidade. Segundo o CDC, a publicidade deve ser veiculada de forma que o consumidor:",
    "alts": [
      "Só a identifique se ler as letras miúdas ao final.",
      "Não precise identificá-la, desde que o conteúdo seja verdadeiro.",
      "A identifique apenas em veículos de televisão.",
      "Fácil e imediatamente a identifique como tal, mantendo o fornecedor os dados fáticos, técnicos e científicos que sustentam a mensagem."
    ],
    "certa": 3,
    "porque": "O art. 36 exige identificação fácil e imediata da publicidade e a guarda dos dados que sustentam a mensagem.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-38-l49",
    "leiId": "cdc",
    "numero": "38",
    "ref": "CDC · Art. 38",
    "area": "Consumidor",
    "q": "Anunciante divulga que seu produto 'elimina 99% das bactérias' e o consumidor contesta a veracidade. Segundo o CDC, o ônus da prova da veracidade e correção da informação publicitária cabe:",
    "alts": [
      "A quem patrocina a informação ou comunicação publicitária.",
      "Ao consumidor que a contestou.",
      "Ao veículo que divulgou o anúncio.",
      "Sempre ao juiz, por inversão automática do ônus."
    ],
    "certa": 0,
    "porque": "O art. 38 atribui a quem patrocina o ônus da prova da veracidade e correção da publicidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-44-l410",
    "leiId": "cdc",
    "numero": "44",
    "ref": "CDC · Art. 44",
    "area": "Consumidor",
    "q": "Consumidor quer saber se determinada empresa acumula reclamações fundamentadas no órgão de defesa do consumidor. Segundo o CDC, esses órgãos manterão cadastros de reclamações fundamentadas:",
    "alts": [
      "Sigilosos, acessíveis apenas ao fornecedor reclamado.",
      "Atualizados, com divulgação pública e anual, indicando se a reclamação foi atendida ou não pelo fornecedor.",
      "Divulgados mensalmente, mas só com as reclamações atendidas.",
      "Apenas para consulta de outros órgãos públicos."
    ],
    "certa": 1,
    "porque": "O art. 44 manda manter cadastros atualizados de reclamações fundamentadas, divulgados pública e anualmente, com indicação de atendimento.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-52-l411",
    "leiId": "cdc",
    "numero": "52",
    "ref": "CDC · Art. 52",
    "area": "Consumidor",
    "q": "Financiamento ao consumidor prevê multa de mora de 10% sobre a prestação em atraso. Segundo o CDC, as multas de mora por inadimplemento no termo:",
    "alts": [
      "Podem chegar a dez por cento, se pactuadas.",
      "São limitadas a dois por cento do valor total do contrato.",
      "Não poderão ser superiores a dois por cento do valor da prestação.",
      "Não têm limite legal no crédito ao consumidor."
    ],
    "certa": 2,
    "porque": "O art. 52, § 1º, limita a multa de mora a dois por cento do valor da prestação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-54-l412",
    "leiId": "cdc",
    "numero": "54",
    "ref": "CDC · Art. 54",
    "area": "Consumidor",
    "q": "Contrato de adesão escrito é impresso em letras minúsculas, de difícil leitura. Segundo o CDC, os contratos de adesão escritos serão redigidos:",
    "alts": [
      "Em fonte de corpo oito, desde que o consumidor assine.",
      "Sem exigência de legibilidade, por serem padronizados.",
      "Em termos claros apenas na cláusula de preço.",
      "Em termos claros e com caracteres ostensivos e legíveis, com fonte não inferior ao corpo doze."
    ],
    "certa": 3,
    "porque": "O art. 54, § 3º, exige termos claros e caracteres ostensivos e legíveis, com fonte não inferior ao corpo doze.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-56-l413",
    "leiId": "cdc",
    "numero": "56",
    "ref": "CDC · Art. 56",
    "area": "Consumidor",
    "q": "Empresa infringe normas de defesa do consumidor e alega que só pode sofrer multa administrativa. Segundo o CDC, as infrações ficam sujeitas a sanções administrativas como:",
    "alts": [
      "Multa, apreensão e inutilização do produto, proibição de fabricação e interdição do estabelecimento, sem prejuízo das sanções civis e penais.",
      "Apenas multa, excluídas sanções civis e penais.",
      "Prisão administrativa do sócio-gerente.",
      "Somente advertência na primeira infração."
    ],
    "certa": 0,
    "porque": "O art. 56 lista sanções administrativas variadas, sem prejuízo das de natureza civil, penal e de normas específicas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-71-l414",
    "leiId": "cdc",
    "numero": "71",
    "ref": "CDC · Art. 71",
    "area": "Consumidor",
    "q": "Cobrador ameaça e constrange moralmente o consumidor, expondo-o injustificadamente ao ridículo no trabalho. Segundo o CDC, essa conduta na cobrança de dívidas:",
    "alts": [
      "É apenas ilícito civil, sem consequência penal.",
      "É crime punido com detenção de três meses a um ano e multa.",
      "É crime punido com reclusão de um a três anos.",
      "Só é crime se a dívida for inexistente."
    ],
    "certa": 1,
    "porque": "O art. 71 tipifica como crime, com detenção de três meses a um ano e multa, usar ameaça, coação ou constrangimento na cobrança.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-81-l415",
    "leiId": "cdc",
    "numero": "81",
    "ref": "CDC · Art. 81",
    "area": "Consumidor",
    "q": "Publicidade enganosa atinge número indeterminado de pessoas ligadas apenas por circunstâncias de fato. Na defesa coletiva do CDC, trata-se de interesses ou direitos:",
    "alts": [
      "Coletivos, por haver grupo ligado por relação jurídica base.",
      "Individuais homogêneos, por decorrerem de origem comum.",
      "Difusos, transindividuais e de natureza indivisível, de titulares indeterminados ligados por circunstâncias de fato.",
      "Exclusivamente individuais, sem defesa coletiva possível."
    ],
    "certa": 2,
    "porque": "O art. 81, parágrafo único, I, define os direitos difusos; coletivos exigem relação jurídica base e homogêneos, origem comum.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-103-l416",
    "leiId": "cdc",
    "numero": "103",
    "ref": "CDC · Art. 103",
    "area": "Consumidor",
    "q": "Ação coletiva sobre direitos difusos é julgada improcedente por insuficiência de provas. Segundo o CDC, a sentença fará coisa julgada erga omnes:",
    "alts": [
      "Sem exceção, impedindo qualquer nova ação sobre o tema.",
      "Apenas entre as partes do processo.",
      "Ultra partes, limitadamente ao grupo, categoria ou classe.",
      "Exceto nessa hipótese de improcedência por insuficiência de provas, em que qualquer legitimado pode intentar outra ação com nova prova."
    ],
    "certa": 3,
    "porque": "O art. 103, I, prevê coisa julgada erga omnes nos difusos, exceto improcedência por insuficiência de provas, admitida nova ação com nova prova.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-1-l41",
    "leiId": "eca",
    "numero": "1",
    "ref": "ECA · Art. 1º",
    "area": "Infância",
    "q": "O Estatuto da Criança e do Adolescente dispõe, em seu artigo inicial, sobre:",
    "alts": [
      "A proteção integral à criança e ao adolescente.",
      "Apenas a punição de adolescentes autores de ato infracional.",
      "A proteção parcial, limitada a crianças órfãs.",
      "Somente o direito à educação básica."
    ],
    "certa": 0,
    "porque": "O art. 1º do ECA declara que a lei dispõe sobre a proteção integral à criança e ao adolescente.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-5-l42",
    "leiId": "eca",
    "numero": "5",
    "ref": "ECA · Art. 5º",
    "area": "Infância",
    "q": "Criança sofre negligência e discriminação reiteradas, e os responsáveis alegam que só violência física é punida. Segundo o ECA:",
    "alts": [
      "Só a violência física configura atentado punível.",
      "Nenhuma criança ou adolescente será objeto de negligência, discriminação, exploração, violência, crueldade e opressão, punido qualquer atentado, por ação ou omissão, aos direitos fundamentais.",
      "A omissão nunca é punida, apenas a ação.",
      "A proteção vale só contra os pais, não contra terceiros."
    ],
    "certa": 1,
    "porque": "O art. 5º veda negligência, discriminação, exploração, violência, crueldade e opressão, punindo atentado por ação ou omissão.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-9-l43",
    "leiId": "eca",
    "numero": "9",
    "ref": "ECA · Art. 9º",
    "area": "Infância",
    "q": "Mãe submetida a medida privativa de liberdade quer amamentar o filho, e a instituição nega condições para isso. Segundo o ECA:",
    "alts": [
      "Filhos de mães presas estão excluídos do aleitamento.",
      "A obrigação é só dos empregadores privados.",
      "O poder público, as instituições e os empregadores propiciarão condições adequadas ao aleitamento materno, inclusive aos filhos de mães submetidas a medida privativa de liberdade.",
      "A condição adequada é exigida apenas em hospitais."
    ],
    "certa": 2,
    "porque": "O art. 9º impõe condições adequadas ao aleitamento materno, inclusive para filhos de mães privadas de liberdade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-13-l44",
    "leiId": "eca",
    "numero": "13",
    "ref": "ECA · Art. 13",
    "area": "Infância",
    "q": "Professor suspeita de maus-tratos contra um aluno, mas ainda não tem confirmação. Segundo o ECA, os casos de suspeita ou confirmação de castigo físico, tratamento cruel ou degradante e maus-tratos:",
    "alts": [
      "Só serão comunicados após confirmação por laudo.",
      "Serão comunicados apenas à polícia, nunca ao Conselho Tutelar.",
      "A comunicação é facultativa para profissionais da educação.",
      "Serão obrigatoriamente comunicados ao Conselho Tutelar da respectiva localidade, sem prejuízo de outras providências legais."
    ],
    "certa": 3,
    "porque": "O art. 13 torna obrigatória a comunicação ao Conselho Tutelar mesmo na suspeita de maus-tratos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-23-l45",
    "leiId": "eca",
    "numero": "23",
    "ref": "ECA · Art. 23",
    "area": "Infância",
    "q": "Família pobre, sem outro motivo, corre risco de perder o poder familiar só pela carência de recursos. Segundo o ECA:",
    "alts": [
      "A falta ou carência de recursos materiais não constitui motivo suficiente para perda ou suspensão do poder familiar, devendo a criança ser mantida na família de origem incluída em programas oficiais de proteção e apoio.",
      "A pobreza autoriza, por si só, a destituição do poder familiar.",
      "A suspensão é automática até a família melhorar de renda.",
      "A criança deve ser acolhida sem inclusão da família em programas."
    ],
    "certa": 0,
    "porque": "O art. 23 nega que a carência material baste para perda ou suspensão do poder familiar e manda incluir a família em programas oficiais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-28-l46",
    "leiId": "eca",
    "numero": "28",
    "ref": "ECA · Art. 28",
    "area": "Infância",
    "q": "Adolescente de 13 anos será colocado em família substituta e não quer ser ouvido. Segundo o ECA, a colocação far-se-á mediante guarda, tutela ou adoção e, tratando-se de maior de 12 anos:",
    "alts": [
      "O consentimento só é exigido a partir dos 16 anos.",
      "Será necessário seu consentimento, colhido em audiência.",
      "A opinião do adolescente é irrelevante para a medida.",
      "A colocação só pode ocorrer por adoção."
    ],
    "certa": 1,
    "porque": "O art. 28 prevê guarda, tutela ou adoção e exige consentimento, em audiência, do maior de 12 anos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-47-l47",
    "leiId": "eca",
    "numero": "47",
    "ref": "ECA · Art. 47",
    "area": "Infância",
    "q": "Após a adoção, cartório pretende anotar a origem do ato na certidão de nascimento do adotado. Segundo o ECA:",
    "alts": [
      "A adoção constitui-se por escritura pública em cartório.",
      "A certidão deve mencionar expressamente a adoção.",
      "O vínculo da adoção constitui-se por sentença judicial inscrita no registro civil, cancelado o registro original, e nenhuma observação sobre a origem do ato pode constar nas certidões.",
      "O registro original é mantido e juntado à nova certidão."
    ],
    "certa": 2,
    "porque": "O art. 47 constitui o vínculo por sentença, cancela o registro original e veda observação sobre a origem nas certidões.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-63-l48",
    "leiId": "eca",
    "numero": "63",
    "ref": "ECA · Art. 63",
    "area": "Infância",
    "q": "Programa de formação técnico-profissional exige que o adolescente abandone a escola e trabalhe em horário comum de adulto. Segundo o ECA, essa formação obedecerá aos princípios de:",
    "alts": [
      "Prioridade do trabalho sobre o ensino regular.",
      "Atividade qualquer, desde que remunerada.",
      "Horário idêntico ao dos trabalhadores adultos.",
      "Garantia de acesso e frequência obrigatória ao ensino regular, atividade compatível com o desenvolvimento do adolescente e horário especial."
    ],
    "certa": 3,
    "porque": "O art. 63 fixa acesso e frequência ao ensino regular, atividade compatível com o desenvolvimento e horário especial.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-81-l49",
    "leiId": "eca",
    "numero": "81",
    "ref": "ECA · Art. 81",
    "area": "Infância",
    "q": "Comerciante vende bebida alcoólica e bilhete lotérico a um adolescente de 15 anos, alegando que só armas são proibidas. Segundo o ECA, é proibida a venda à criança ou ao adolescente de:",
    "alts": [
      "Armas, munições e explosivos, bebidas alcoólicas, produtos que possam causar dependência, fogos de estampido e artifício (exceto os de reduzido potencial) e bilhetes lotéricos e equivalentes.",
      "Apenas armas e munições.",
      "Bebidas alcoólicas somente se destiladas.",
      "Bilhetes lotéricos apenas para menores de 12 anos."
    ],
    "certa": 0,
    "porque": "O art. 81 lista as proibições de venda, incluindo bebidas alcoólicas e bilhetes lotéricos, com exceção só para fogos de reduzido potencial.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-84-l410",
    "leiId": "eca",
    "numero": "84",
    "ref": "ECA · Art. 84",
    "area": "Infância",
    "q": "Criança viajará ao exterior acompanhada só da mãe, sem documento do pai. Segundo o ECA, a autorização para viagem ao exterior é dispensável se a criança ou adolescente:",
    "alts": [
      "Viajar com qualquer parente maior de idade.",
      "Estiver acompanhado de ambos os pais ou responsável, ou viajar com um dos pais autorizado expressamente pelo outro em documento com firma reconhecida.",
      "Viajar com um dos pais, sem necessidade de autorização do outro.",
      "Tiver passaporte válido, independentemente de acompanhante."
    ],
    "certa": 1,
    "porque": "O art. 84 dispensa autorização com ambos os pais ou responsável, ou com um deles autorizado pelo outro com firma reconhecida.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-88-l411",
    "leiId": "eca",
    "numero": "88",
    "ref": "ECA · Art. 88",
    "area": "Infância",
    "q": "Sobre a política de atendimento à criança e ao adolescente, são diretrizes previstas no ECA:",
    "alts": [
      "Centralização de todo o atendimento na União.",
      "Conselhos apenas consultivos, sem participação popular.",
      "Municipalização do atendimento, conselhos de direitos deliberativos e controladores com participação popular paritária e fundos vinculados a esses conselhos.",
      "Atendimento sem fundos específicos vinculados."
    ],
    "certa": 2,
    "porque": "O art. 88 elenca municipalização, conselhos deliberativos e controladores com participação paritária e fundos vinculados.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-98-l412",
    "leiId": "eca",
    "numero": "98",
    "ref": "ECA · Art. 98",
    "area": "Infância",
    "q": "Direitos de uma criança são apenas ameaçados por omissão do Estado, sem violação consumada. Segundo o ECA, as medidas de proteção são aplicáveis sempre que os direitos forem ameaçados ou violados:",
    "alts": [
      "Somente após violação consumada, nunca na ameaça.",
      "Apenas por abuso dos pais ou responsável.",
      "Apenas por ação do Estado, nunca por omissão.",
      "Por ação ou omissão da sociedade ou do Estado, por falta, omissão ou abuso dos pais ou responsável, ou em razão da conduta da própria criança ou adolescente."
    ],
    "certa": 3,
    "porque": "O art. 98 aplica medidas de proteção na ameaça ou violação, pelas três vias: sociedade/Estado, pais ou responsável e conduta própria.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-108-l413",
    "leiId": "eca",
    "numero": "108",
    "ref": "ECA · Art. 108",
    "area": "Infância",
    "q": "Juiz determina internação de adolescente antes da sentença, sem prazo e sem fundamentar. Segundo o ECA, a internação antes da sentença:",
    "alts": [
      "Pode ser determinada pelo prazo máximo de quarenta e cinco dias, com decisão fundamentada em indícios suficientes de autoria e materialidade e demonstrada a necessidade imperiosa.",
      "Pode durar até noventa dias, prorrogáveis.",
      "Dispensa fundamentação, por ser provisória.",
      "Pode durar até a sentença, sem limite de prazo."
    ],
    "certa": 0,
    "porque": "O art. 108 limita a internação provisória a quarenta e cinco dias, exigindo fundamentação e necessidade imperiosa.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-123-l414",
    "leiId": "eca",
    "numero": "123",
    "ref": "ECA · Art. 123",
    "area": "Infância",
    "q": "Adolescente internado é colocado na mesma entidade de abrigo, sem separação dos demais e sem atividades pedagógicas. Segundo o ECA, a internação deverá ser cumprida:",
    "alts": [
      "Junto a adultos, se não houver vaga própria.",
      "Em entidade exclusiva para adolescentes, em local distinto do abrigo, com separação por idade, compleição física e gravidade da infração, e atividades pedagógicas obrigatórias, inclusive na provisória.",
      "No mesmo local do abrigo, sem separação alguma.",
      "Com atividades pedagógicas facultativas na internação provisória."
    ],
    "certa": 1,
    "porque": "O art. 123 exige entidade exclusiva, local distinto do abrigo, separação por critérios legais e atividades pedagógicas obrigatórias.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-132-l415",
    "leiId": "eca",
    "numero": "132",
    "ref": "ECA · Art. 132",
    "area": "Infância",
    "q": "Município pequeno alega não precisar de Conselho Tutelar por ter poucos habitantes. Segundo o ECA:",
    "alts": [
      "Só capitais e municípios com mais de cem mil habitantes têm Conselho Tutelar.",
      "O Conselho Tutelar tem três membros com mandato de dois anos.",
      "Em cada Município e em cada Região Administrativa do Distrito Federal haverá, no mínimo, um Conselho Tutelar, composto de cinco membros escolhidos pela população local para mandato de quatro anos, permitida recondução por novos processos de escolha.",
      "Os conselheiros são nomeados pelo prefeito, sem escolha popular."
    ],
    "certa": 2,
    "porque": "O art. 132 garante ao menos um Conselho Tutelar por Município e Região Administrativa do DF, com cinco membros e mandato de quatro anos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-172-l416",
    "leiId": "eca",
    "numero": "172",
    "ref": "ECA · Art. 172",
    "area": "Infância",
    "q": "Adolescente é apreendido em flagrante de ato infracional praticado com um adulto, em cidade com repartição policial especializada. Segundo o ECA:",
    "alts": [
      "Ele será levado diretamente à entidade de internação.",
      "Ele será liberado de imediato em qualquer hipótese.",
      "Prevalece a repartição comum, por haver coautoria com maior.",
      "Ele será desde logo encaminhado à autoridade policial competente, prevalecendo a atribuição da repartição especializada, que encaminhará o adulto à repartição própria."
    ],
    "certa": 3,
    "porque": "O art. 172 manda encaminhar desde logo à autoridade policial e faz prevalecer a repartição especializada na coautoria com maior.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-falencias-2-l41",
    "leiId": "falencias",
    "numero": "2",
    "ref": "LRF · Art. 2º",
    "area": "Empresarial",
    "q": "Seguradora e empresa pública pretendem pedir recuperação judicial com base na Lei de Recuperação e Falência. Segundo essa lei, ela não se aplica a:",
    "alts": [
      "Empresa pública e sociedade de economia mista, instituição financeira, cooperativa de crédito, consórcio, entidade de previdência complementar, operadora de plano de saúde, seguradora e sociedade de capitalização, entre outras equiparadas.",
      "Microempresas e empresas de pequeno porte.",
      "Sociedades limitadas em geral.",
      "Seguradoras, que estão expressamente incluídas."
    ],
    "certa": 0,
    "porque": "O art. 2º da LRF exclui empresa pública, sociedade de economia mista, instituições financeiras, seguradoras e entidades equiparadas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-falencias-5-l42",
    "leiId": "falencias",
    "numero": "5",
    "ref": "LRF · Art. 5º",
    "area": "Empresarial",
    "q": "Na falência, credor cobra obrigação assumida a título gratuito pelo devedor e as despesas que teve para participar do processo. Segundo a LRF, não são exigíveis do devedor:",
    "alts": [
      "Apenas as obrigações onerosas vencidas.",
      "As obrigações a título gratuito e as despesas dos credores para tomar parte na recuperação ou falência, salvo custas judiciais de litígio com o devedor.",
      "As custas judiciais de litígio com o devedor, em qualquer caso.",
      "Nenhuma obrigação, gratuita ou onerosa."
    ],
    "certa": 1,
    "porque": "O art. 5º declara inexigíveis obrigações gratuitas e despesas de participação dos credores, salvo custas de litígio com o devedor.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-falencias-53-l43",
    "leiId": "falencias",
    "numero": "53",
    "ref": "LRF · Art. 53",
    "area": "Empresarial",
    "q": "Deferido o processamento da recuperação judicial, a empresa demora noventa dias para apresentar o plano. Segundo a LRF, o plano será apresentado:",
    "alts": [
      "Em trinta dias, prorrogáveis por igual período.",
      "Em sessenta dias da petição inicial, sem pena prevista.",
      "No prazo improrrogável de sessenta dias da publicação da decisão que deferir o processamento, sob pena de convolação em falência.",
      "A qualquer tempo antes da assembleia de credores."
    ],
    "certa": 2,
    "porque": "O art. 53 fixa sessenta dias improrrogáveis da publicação do deferimento, sob pena de convolação em falência.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-falencias-85-l44",
    "leiId": "falencias",
    "numero": "85",
    "ref": "LRF · Art. 85",
    "area": "Empresarial",
    "q": "Bem de terceiro é arrecadado na falência, e outra mercadoria vendida a crédito foi entregue ao devedor dez dias antes do requerimento, sem ter sido alienada. Segundo a LRF:",
    "alts": [
      "A restituição da coisa vendida a crédito só cabe se entregue nos trinta dias anteriores.",
      "Só bens imóveis podem ser restituídos.",
      "A restituição cabe mesmo se a coisa já tiver sido alienada a terceiro.",
      "O proprietário pode pedir a restituição do bem arrecadado e também a da coisa vendida a crédito entregue nos quinze dias anteriores ao requerimento, se ainda não alienada."
    ],
    "certa": 3,
    "porque": "O art. 85 permite restituição ao proprietário e, no parágrafo único, da coisa vendida a crédito entregue nos quinze dias anteriores, se não alienada.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-sociedades-anonimas-109-l41",
    "leiId": "sociedades-anonimas",
    "numero": "109",
    "ref": "LSA · Art. 109",
    "area": "Empresarial",
    "q": "Estatuto de companhia aberta tenta retirar dos acionistas o direito de fiscalizar a gestão e de participar dos lucros. Segundo a Lei das Sociedades Anônimas:",
    "alts": [
      "Nem o estatuto social nem a assembleia-geral poderão privar o acionista de participar dos lucros e do acervo em liquidação, fiscalizar a gestão, ter preferência na subscrição e retirar-se nos casos previstos em lei.",
      "O estatuto pode suprimir a participação nos lucros.",
      "A assembleia-geral pode eliminar o direito de fiscalização.",
      "A preferência na subscrição não é direito essencial do acionista."
    ],
    "certa": 0,
    "porque": "O art. 109 lista direitos essenciais dos quais nem estatuto nem assembleia-geral podem privar o acionista.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-sociedades-anonimas-122-l42",
    "leiId": "sociedades-anonimas",
    "numero": "122",
    "ref": "LSA · Art. 122",
    "area": "Empresarial",
    "q": "Diretoria de companhia decide reformar o estatuto social e tomar as próprias contas sem passar pela assembleia. Segundo a LSA, compete privativamente à assembleia geral:",
    "alts": [
      "Apenas eleger o conselho de administração.",
      "Reformar o estatuto social, eleger ou destituir administradores e fiscais, tomar anualmente as contas dos administradores e deliberar sobre as demonstrações financeiras, entre outras matérias.",
      "Reformar o estatuto somente em companhias fechadas.",
      "Tomar contas dos administradores apenas a cada cinco anos."
    ],
    "certa": 1,
    "porque": "O art. 122 reserva privativamente à assembleia geral reforma do estatuto, eleição/destituição e tomada anual de contas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-sociedades-anonimas-153-l43",
    "leiId": "sociedades-anonimas",
    "numero": "153",
    "ref": "LSA · Art. 153",
    "area": "Empresarial",
    "q": "Administrador alega que, por não ser dono da companhia, pode geri-la com menos cuidado que seus próprios negócios. Segundo a LSA, o administrador deve empregar:",
    "alts": [
      "Diligência apenas quando houver remuneração variável.",
      "Cuidado menor que o dos próprios negócios, por ser gestor alheio.",
      "O cuidado e a diligência que todo homem ativo e probo costuma empregar na administração dos seus próprios negócios.",
      "Diligência somente nas decisões de assembleia."
    ],
    "certa": 2,
    "porque": "O art. 153 impõe ao administrador o dever de diligência do homem ativo e probo nos próprios negócios.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-sociedades-anonimas-161-l44",
    "leiId": "sociedades-anonimas",
    "numero": "161",
    "ref": "LSA · Art. 161",
    "area": "Empresarial",
    "q": "Companhia instala conselho fiscal com apenas dois membros, todos necessariamente acionistas, nomeados pela diretoria. Segundo a LSA:",
    "alts": [
      "O conselho fiscal é proibido em companhias fechadas.",
      "Os membros são nomeados pela diretoria, sem eleição.",
      "O conselho fiscal tem de um a três membros, só acionistas.",
      "A companhia terá conselho fiscal, com funcionamento permanente ou nos exercícios em que for instalado a pedido de acionistas, composto de três a cinco membros e suplentes em igual número, acionistas ou não, eleitos pela assembleia-geral."
    ],
    "certa": 3,
    "porque": "O art. 161 prevê conselho fiscal de três a cinco membros e suplentes em igual número, acionistas ou não, eleitos pela assembleia-geral.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-propriedade-industrial-18-l41",
    "leiId": "propriedade-industrial",
    "numero": "18",
    "ref": "LPI · Art. 18",
    "area": "Empresarial",
    "q": "Inventor pede patente do todo de um ser vivo e de microorganismo transgênico que é mera descoberta. Segundo a Lei da Propriedade Industrial, não são patenteáveis:",
    "alts": [
      "O contrário à moral, bons costumes, segurança, ordem e saúde públicas, o resultante de transformação do núcleo atômico e o todo ou parte dos seres vivos, exceto microorganismos transgênicos que atendam a novidade, atividade inventiva e aplicação industrial e não sejam mera descoberta.",
      "Todos os microorganismos transgênicos, sem exceção.",
      "Seres vivos em geral, que são sempre patenteáveis.",
      "Invenções contrárias à saúde pública, se forem novas."
    ],
    "certa": 0,
    "porque": "O art. 18 lista o não patenteável e só excetua microorganismos transgênicos com os três requisitos e que não sejam mera descoberta.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-propriedade-industrial-61-l42",
    "leiId": "propriedade-industrial",
    "numero": "61",
    "ref": "LPI · Art. 61",
    "area": "Empresarial",
    "q": "Depositante de pedido de patente quer licenciar sua exploração antes da concessão, e o licenciado quer defender a patente. Segundo a LPI:",
    "alts": [
      "Só o titular, após a concessão, pode licenciar.",
      "O titular de patente ou o depositante poderá celebrar contrato de licença para exploração, podendo o licenciado ser investido de todos os poderes para agir em defesa da patente.",
      "O licenciado nunca pode agir em defesa da patente.",
      "A licença transfere automaticamente a titularidade da patente."
    ],
    "certa": 1,
    "porque": "O art. 61 permite licença pelo titular ou depositante e investidura do licenciado nos poderes de defesa da patente.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-propriedade-industrial-133-l43",
    "leiId": "propriedade-industrial",
    "numero": "133",
    "ref": "LPI · Art. 133",
    "area": "Empresarial",
    "q": "Titular de marca quer saber por quanto tempo vale o registro e se pode renová-lo depois do vencimento. Segundo a LPI, o registro da marca vigorará:",
    "alts": [
      "Por cinco anos do depósito, sem prorrogação.",
      "Por dez anos, prorrogável uma única vez.",
      "Por dez anos da concessão, prorrogável por períodos iguais e sucessivos, com pedido no último ano de vigência ou nos seis meses subsequentes mediante retribuição adicional.",
      "Por vinte anos da concessão, improrrogável."
    ],
    "certa": 2,
    "porque": "O art. 133 fixa dez anos da concessão, prorrogação por períodos iguais e sucessivos e janela de seis meses com retribuição adicional.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-propriedade-industrial-143-l44",
    "leiId": "propriedade-industrial",
    "numero": "143",
    "ref": "LPI · Art. 143",
    "area": "Empresarial",
    "q": "Marca registrada há seis anos nunca foi usada no Brasil, sem justificativa do titular. Segundo a LPI, caducará o registro, a requerimento de pessoa com legítimo interesse, se decorridos cinco anos da concessão:",
    "alts": [
      "Automaticamente, sem requerimento nem defesa do titular.",
      "Se o uso for interrompido por mais de três anos.",
      "A requerimento de qualquer pessoa, mesmo sem legítimo interesse.",
      "O uso da marca não tiver sido iniciado no Brasil ou tiver sido interrompido por mais de cinco anos consecutivos, não ocorrendo caducidade se o titular justificar o desuso por razões legítimas."
    ],
    "certa": 3,
    "porque": "O art. 143 prevê caducidade por não uso ou interrupção superior a cinco anos, afastada por justificativa legítima do desuso.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-direitos-autorais-27-l41",
    "leiId": "direitos-autorais",
    "numero": "27",
    "ref": "LDA · Art. 27",
    "area": "Empresarial",
    "q": "Autor cede todos os direitos sobre sua obra e o cessionário alega ter adquirido também os direitos morais, que o autor teria renunciado. Segundo a Lei de Direitos Autorais:",
    "alts": [
      "Os direitos morais do autor são inalienáveis e irrenunciáveis.",
      "Os direitos morais podem ser cedidos por contrato escrito.",
      "A renúncia aos direitos morais é válida se onerosa.",
      "Só o direito de paternidade é irrenunciável."
    ],
    "certa": 0,
    "porque": "O art. 27 declara os direitos morais do autor inalienáveis e irrenunciáveis.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-direitos-autorais-29-l42",
    "leiId": "direitos-autorais",
    "numero": "29",
    "ref": "LDA · Art. 29",
    "area": "Empresarial",
    "q": "Editora traduz e adapta um romance sem falar com o autor, alegando autorização tácita pela publicação anterior. Segundo a LDA, depende de autorização prévia e expressa do autor a utilização da obra por modalidades como:",
    "alts": [
      "Apenas a reprodução integral.",
      "Reprodução parcial ou integral, edição, adaptação e outras transformações, tradução para qualquer idioma e inclusão em fonograma ou produção audiovisual.",
      "Tradução, que é livre após a primeira publicação.",
      "Adaptação, desde que sem fins comerciais."
    ],
    "certa": 1,
    "porque": "O art. 29 exige autorização prévia e expressa para reprodução, edição, adaptação, tradução e demais modalidades listadas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-direitos-autorais-46-l43",
    "leiId": "direitos-autorais",
    "numero": "46",
    "ref": "LDA · Art. 46",
    "area": "Empresarial",
    "q": "Jornal reproduz notícia assinada publicada em outro periódico, mencionando o nome do autor e a publicação de origem. Segundo a LDA, não constitui ofensa aos direitos autorais:",
    "alts": [
      "Qualquer reprodução em jornal, mesmo sem mencionar autor e origem.",
      "A reprodução de discursos pronunciados em reuniões privadas.",
      "A reprodução, na imprensa diária ou periódica, de notícia ou artigo informativo publicado em diários ou periódicos, com menção do nome do autor, se assinado, e da publicação de onde foi transcrito.",
      "A cópia integral de livro para venda em bancas."
    ],
    "certa": 2,
    "porque": "O art. 46, I, a, exclui da ofensa a reprodução de notícia ou artigo informativo com menção de autor e publicação de origem.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-direitos-autorais-49-l44",
    "leiId": "direitos-autorais",
    "numero": "49",
    "ref": "LDA · Art. 49",
    "area": "Empresarial",
    "q": "Autor transfere verbalmente, de forma total e definitiva e sem prazo, todos os direitos sobre sua obra. Segundo a LDA, a transferência de direitos de autor observa que:",
    "alts": [
      "A transmissão total inclui os direitos morais.",
      "Contrato verbal pode transmitir total e definitivamente sem prazo.",
      "Sem estipulação escrita, o prazo máximo é de dez anos.",
      "A transmissão total compreende todos os direitos, salvo os morais e os expressamente excluídos por lei, só se admite transmissão total e definitiva por estipulação contratual escrita e, sem ela, o prazo máximo é de cinco anos."
    ],
    "certa": 3,
    "porque": "O art. 49 exclui direitos morais da transmissão total, exige escrita para a definitiva e limita a cinco anos sem estipulação escrita.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-maria-da-penha-6-l41",
    "leiId": "maria-da-penha",
    "numero": "6",
    "ref": "LMP · Art. 6º",
    "area": "Social",
    "q": "Agressor sustenta que a violência doméstica é mero conflito privado, sem dimensão de direitos humanos. Segundo a Lei Maria da Penha:",
    "alts": [
      "A violência doméstica e familiar contra a mulher constitui uma das formas de violação dos direitos humanos.",
      "Só a violência física é violação de direitos humanos.",
      "A violência doméstica é infração apenas administrativa.",
      "A lei só alcança violência praticada por cônjuge atual."
    ],
    "certa": 0,
    "porque": "O art. 6º declara a violência doméstica e familiar contra a mulher uma das formas de violação dos direitos humanos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-maria-da-penha-9-l42",
    "leiId": "maria-da-penha",
    "numero": "9",
    "ref": "LMP · Art. 9º",
    "area": "Social",
    "q": "Mulher em situação de violência doméstica busca atendimento de saúde e segurança e inclusão em programa assistencial. Segundo a Lei Maria da Penha, a assistência será prestada:",
    "alts": [
      "Apenas após a condenação do agressor.",
      "Em caráter prioritário no SUS e no Sistema Único de Segurança Pública, de forma articulada e emergencialmente quando for o caso, podendo o juiz determinar, por prazo certo, sua inclusão em programas assistenciais.",
      "Somente no SUS, sem prioridade alguma.",
      "Sem possibilidade de inclusão em programas assistenciais."
    ],
    "certa": 1,
    "porque": "O art. 9º prevê assistência prioritária e articulada no SUS e no Susp e inclusão judicial em programas assistenciais por prazo certo.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-maria-da-penha-12-c-l43",
    "leiId": "maria-da-penha",
    "numero": "12-C",
    "ref": "LMP · Art. 12-C",
    "area": "Social",
    "q": "Em município que não é sede de comarca e sem delegado disponível no momento da denúncia, há risco iminente à integridade da mulher. Segundo a Lei Maria da Penha, o agressor será imediatamente afastado do lar:",
    "alts": [
      "Somente pela autoridade judicial, em qualquer município.",
      "Pelo policial em qualquer município, mesmo sede de comarca com delegado presente.",
      "Pela autoridade judicial, pelo delegado de polícia quando o Município não for sede de comarca, ou pelo policial quando não for sede de comarca e não houver delegado disponível.",
      "Apenas após audiência com o agressor."
    ],
    "certa": 2,
    "porque": "O art. 12-C prevê afastamento imediato pelo juiz, pelo delegado ou, sem comarca e sem delegado, pelo policial.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-maria-da-penha-17-l44",
    "leiId": "maria-da-penha",
    "numero": "17",
    "ref": "LMP · Art. 17",
    "area": "Social",
    "q": "Juiz pretende aplicar ao agressor, em caso de violência doméstica, pena de cesta básica e, alternativamente, só multa. Segundo a Lei Maria da Penha:",
    "alts": [
      "A cesta básica é permitida para réu primário.",
      "O pagamento isolado de multa é a substituição preferencial.",
      "Só a cesta básica é vedada, não a multa isolada.",
      "É vedada a aplicação de penas de cesta básica ou outras de prestação pecuniária, bem como a substituição de pena que implique pagamento isolado de multa."
    ],
    "certa": 3,
    "porque": "O art. 17 veda cesta básica, prestação pecuniária e substituição por pagamento isolado de multa.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-estatuto-idoso-8-l41",
    "leiId": "estatuto-idoso",
    "numero": "8",
    "ref": "EI · Art. 8º",
    "area": "Social",
    "q": "Sobre o envelhecimento, o Estatuto da Pessoa Idosa dispõe que:",
    "alts": [
      "O envelhecimento é um direito personalíssimo e a sua proteção um direito social, nos termos da lei e da legislação vigente.",
      "O envelhecimento é apenas um fato biológico sem proteção jurídica.",
      "A proteção ao envelhecimento é favor discricionário do Estado.",
      "Trata-se de direito exclusivamente patrimonial."
    ],
    "certa": 0,
    "porque": "O art. 8º define o envelhecimento como direito personalíssimo e sua proteção como direito social.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-estatuto-idoso-16-l42",
    "leiId": "estatuto-idoso",
    "numero": "16",
    "ref": "EI · Art. 16",
    "area": "Social",
    "q": "Hospital impede acompanhante de pessoa idosa internada, sem qualquer justificativa. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "O acompanhante só pode ficar no horário de visitas.",
      "À pessoa idosa internada ou em observação é assegurado o direito a acompanhante em tempo integral, segundo o critério médico, cabendo ao profissional responsável autorizar ou justificar por escrito a impossibilidade.",
      "A família decide sobre o acompanhante, sem critério médico.",
      "A negativa de acompanhante dispensa justificativa."
    ],
    "certa": 1,
    "porque": "O art. 16 assegura acompanhante em tempo integral segundo critério médico, com justificativa escrita se impossível.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-estatuto-idoso-34-l43",
    "leiId": "estatuto-idoso",
    "numero": "34",
    "ref": "EI · Art. 34",
    "area": "Social",
    "q": "Pessoa de 66 anos, sem meios de subsistência nem de tê-la provida pela família, pede benefício assistencial; outro membro da família já recebe o mesmo benefício. Segundo o Estatuto da Pessoa Idosa:",
    "alts": [
      "O benefício exige idade mínima de sessenta anos e vale dois salários mínimos.",
      "O benefício do outro membro é sempre computado na renda per capita.",
      "É assegurado benefício mensal de um salário mínimo, nos termos da Loas, e o benefício já concedido a outro membro da família não será computado no cálculo da renda familiar per capita.",
      "O benefício só cabe se a família puder prover a subsistência."
    ],
    "certa": 2,
    "porque": "O art. 34 assegura um salário mínimo a partir dos 65 anos sem meios de subsistência e exclui benefício de outro membro do cálculo per capita.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inclusao-9-l41",
    "leiId": "inclusao",
    "numero": "9",
    "ref": "LBI · Art. 9º",
    "area": "Social",
    "q": "Pessoa com deficiência é preterida em serviço público e na restituição do imposto de renda. Segundo a Lei Brasileira de Inclusão, ela tem direito a atendimento prioritário, sobretudo para:",
    "alts": [
      "Apenas atendimento em serviços de saúde.",
      "Somente filas preferenciais em bancos.",
      "Prioridade que exclui a restituição de imposto de renda.",
      "Proteção e socorro, atendimento em instituições e serviços de atendimento ao público, recursos de acessibilidade e recebimento de restituição de imposto de renda, entre outras finalidades."
    ],
    "certa": 3,
    "porque": "O art. 9º garante atendimento prioritário com finalidades que incluem serviços públicos, acessibilidade e restituição de imposto de renda.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inclusao-11-l42",
    "leiId": "inclusao",
    "numero": "11",
    "ref": "LBI · Art. 11",
    "area": "Social",
    "q": "Família quer obrigar pessoa com deficiência a cirurgia e institucionalização contra sua vontade. Segundo a Lei Brasileira de Inclusão:",
    "alts": [
      "A pessoa com deficiência não poderá ser obrigada a se submeter a intervenção clínica ou cirúrgica, a tratamento ou a institucionalização forçada, podendo o consentimento em situação de curatela ser suprido na forma da lei.",
      "A família pode impor tratamento se for para o bem dela.",
      "A curatela autoriza, por si só, institucionalização forçada.",
      "Só a cirurgia é protegida, não o tratamento."
    ],
    "certa": 0,
    "porque": "O art. 11 veda obrigar a intervenção, tratamento ou institucionalização forçada, ressalvado suprimento do consentimento na curatela.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inclusao-85-l43",
    "leiId": "inclusao",
    "numero": "85",
    "ref": "LBI · Art. 85",
    "area": "Social",
    "q": "Sentença de curatela pretende alcançar o voto, o matrimônio e a sexualidade da pessoa curatelada. Segundo a Lei Brasileira de Inclusão:",
    "alts": [
      "A curatela alcança todos os atos da vida civil.",
      "A curatela afetará tão somente atos de natureza patrimonial e negocial, não alcançando corpo, sexualidade, matrimônio, privacidade, educação, saúde, trabalho e voto, e constitui medida extraordinária com razões na sentença.",
      "É medida ordinária, dispensadas razões na sentença.",
      "Alcança o voto, mas não o matrimônio."
    ],
    "certa": 1,
    "porque": "O art. 85 limita a curatela ao patrimonial e negocial, exclui direitos existenciais e a define como medida extraordinária fundamentada.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-ldb-3-l41",
    "leiId": "ldb",
    "numero": "3",
    "ref": "LDB · Art. 3º",
    "area": "Social",
    "q": "Escola pública oficial pretende cobrar mensalidade e impedir a coexistência com instituições privadas. Segundo a LDB, o ensino será ministrado com base em princípios como:",
    "alts": [
      "Exclusividade de instituições públicas de ensino.",
      "Cobrança no ensino público em estabelecimentos oficiais.",
      "Igualdade de condições para acesso e permanência, liberdade de aprender e ensinar, pluralismo de ideias, coexistência de instituições públicas e privadas, gratuidade do ensino público em estabelecimentos oficiais e gestão democrática do ensino público.",
      "Vedação à gestão democrática do ensino público."
    ],
    "certa": 2,
    "porque": "O art. 3º lista princípios como igualdade de acesso, pluralismo, coexistência público-privada, gratuidade oficial e gestão democrática.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-ldb-28-l42",
    "leiId": "ldb",
    "numero": "28",
    "ref": "LDB · Art. 28",
    "area": "Social",
    "q": "Sistema de ensino impõe à escola do campo o mesmo calendário urbano, sem considerar a colheita. Segundo a LDB, na educação básica para a população rural serão promovidas adaptações como:",
    "alts": [
      "Calendário idêntico ao urbano, sem exceções.",
      "Apenas mudança de conteúdos, sem tocar no calendário.",
      "Fechamento das escolas do campo como regra.",
      "Conteúdos e metodologias apropriados, organização escolar própria com adequação do calendário às fases do ciclo agrícola e às condições climáticas e adequação à natureza do trabalho rural."
    ],
    "certa": 3,
    "porque": "O art. 28 exige adaptações de conteúdos, calendário ao ciclo agrícola e clima e adequação ao trabalho rural.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-ldb-80-l43",
    "leiId": "ldb",
    "numero": "80",
    "ref": "LDB · Art. 80",
    "area": "Social",
    "q": "Instituição sem credenciamento oferece curso a distância alegando que a modalidade é livre em qualquer nível. Segundo a LDB:",
    "alts": [
      "O Poder Público incentivará programas de ensino a distância em todos os níveis e modalidades e de educação continuada, oferecidos por instituições especificamente credenciadas pela União.",
      "O ensino a distância só é admitido na educação superior.",
      "Qualquer instituição pode oferecê-lo, sem credenciamento.",
      "A educação a distância é vedada na educação básica."
    ],
    "certa": 0,
    "porque": "O art. 80 incentiva o ensino a distância em todos os níveis e modalidades, por instituições especificamente credenciadas pela União.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-sus-2-l41",
    "leiId": "sus",
    "numero": "2",
    "ref": "SUS · Art. 2º",
    "area": "Social",
    "q": "Município sustenta que saúde é dever só do Estado e que o acesso pode ser limitado a contribuintes. Segundo a Lei do SUS:",
    "alts": [
      "O acesso é restrito a quem contribui para a previdência.",
      "A saúde é direito fundamental do ser humano, devendo o Estado prover condições ao seu pleno exercício com acesso universal e igualitário, sem que esse dever exclua o das pessoas, da família, das empresas e da sociedade.",
      "O dever do Estado exclui o da família e da sociedade.",
      "A saúde abrange só a recuperação, não a promoção e a prevenção."
    ],
    "certa": 1,
    "porque": "O art. 2º declara a saúde direito fundamental, com acesso universal e igualitário e dever compartilhado com família, empresas e sociedade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-sus-24-l42",
    "leiId": "sus",
    "numero": "24",
    "ref": "SUS · Art. 24",
    "area": "Social",
    "q": "Rede pública de uma área não consegue garantir cobertura assistencial à população. Segundo a Lei do SUS:",
    "alts": [
      "A iniciativa privada substitui o SUS livremente, sem contrato.",
      "É vedado recorrer a serviços privados em qualquer hipótese.",
      "Quando as disponibilidades forem insuficientes para garantir a cobertura assistencial, o SUS poderá recorrer aos serviços da iniciativa privada, com participação complementar formalizada por contrato ou convênio sob normas de direito público.",
      "A participação privada dispensa contrato ou convênio."
    ],
    "certa": 2,
    "porque": "O art. 24 permite recorrer à iniciativa privada de forma complementar, mediante contrato ou convênio e normas de direito público.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-sus-43-l43",
    "leiId": "sus",
    "numero": "43",
    "ref": "SUS · Art. 43",
    "area": "Social",
    "q": "Serviço público contratado pelo SUS cobra do usuário pelo atendimento prestado. Segundo a Lei do SUS:",
    "alts": [
      "O serviço contratado pode cobrar livremente do usuário.",
      "A gratuidade vale só para hospitais próprios, sem ressalva contratual.",
      "A gratuidade alcança apenas atendimentos de urgência.",
      "A gratuidade das ações e serviços de saúde fica preservada nos serviços públicos contratados, ressalvadas as cláusulas dos contratos ou convênios com entidades privadas."
    ],
    "certa": 3,
    "porque": "O art. 43 preserva a gratuidade nos serviços públicos contratados, ressalvadas cláusulas de contratos ou convênios privados.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-2-l41",
    "leiId": "previdencia",
    "numero": "2",
    "ref": "LBPS · Art. 2º",
    "area": "Previdenciário",
    "q": "São princípios e objetivos da Previdência Social previstos na Lei de Benefícios:",
    "alts": [
      "Universalidade de participação, uniformidade e equivalência dos benefícios entre populações urbanas e rurais, seletividade e distributividade, irredutibilidade do valor dos benefícios e previdência complementar facultativa.",
      "Benefícios rurais inferiores aos urbanos como regra.",
      "Previdência complementar obrigatória para todos.",
      "Redutibilidade livre do valor dos benefícios."
    ],
    "certa": 0,
    "porque": "O art. 2º lista universalidade, uniformidade urbano-rural, seletividade, irredutibilidade e complementar facultativa.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-13-l42",
    "leiId": "previdencia",
    "numero": "13",
    "ref": "LBPS · Art. 13",
    "area": "Previdenciário",
    "q": "Jovem de 15 anos, sem atividade remunerada, quer contribuir para o Regime Geral. Segundo a Lei de Benefícios, é segurado facultativo:",
    "alts": [
      "Apenas o maior de dezesseis anos, sem contribuição.",
      "O maior de quatorze anos que se filiar ao Regime Geral mediante contribuição, desde que não incluído entre os segurados obrigatórios.",
      "Quem já é segurado obrigatório e quer acumular a condição de facultativo.",
      "Somente o desempregado que já contribuiu antes."
    ],
    "certa": 1,
    "porque": "O art. 13 define o facultativo como maior de quatorze anos filiado mediante contribuição e não segurado obrigatório.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-15-l43",
    "leiId": "previdencia",
    "numero": "15",
    "ref": "LBPS · Art. 15",
    "area": "Previdenciário",
    "q": "Segurado deixa de exercer atividade remunerada e para de contribuir, temendo perder de imediato a qualidade de segurado. Segundo a Lei de Benefícios, mantém a qualidade, independentemente de contribuições:",
    "alts": [
      "Por apenas seis meses após parar de contribuir.",
      "Sem limite de prazo também para quem está em gozo de auxílio-acidente.",
      "Até doze meses após a cessação das contribuições, o segurado que deixar atividade remunerada ou estiver suspenso ou licenciado sem remuneração; e sem limite de prazo quem está em gozo de benefício, exceto auxílio-acidente.",
      "A qualidade se perde no dia seguinte à cessação."
    ],
    "certa": 2,
    "porque": "O art. 15 mantém a qualidade por doze meses após a cessação e sem limite em gozo de benefício, exceto auxílio-acidente.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-19-l44",
    "leiId": "previdencia",
    "numero": "19",
    "ref": "LBPS · Art. 19",
    "area": "Previdenciário",
    "q": "Trabalhador sofre lesão no exercício do trabalho a serviço da empresa, com redução temporária da capacidade. Segundo a Lei de Benefícios, acidente do trabalho é o que ocorre pelo exercício do trabalho:",
    "alts": [
      "Apenas a serviço de empresa, nunca de empregador doméstico.",
      "Somente se houver perda permanente da capacidade.",
      "Mesmo sem relação com o exercício do trabalho.",
      "A serviço de empresa ou empregador doméstico, ou dos segurados especiais, provocando lesão ou perturbação funcional que cause morte ou perda ou redução, permanente ou temporária, da capacidade para o trabalho."
    ],
    "certa": 3,
    "porque": "O art. 19 abrange trabalho para empresa, empregador doméstico e segurado especial, com perda ou redução permanente ou temporária.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-22-l45",
    "leiId": "previdencia",
    "numero": "22",
    "ref": "LBPS · Art. 22",
    "area": "Previdenciário",
    "q": "Empresa só comunica acidente do trabalho com morte uma semana depois, e em outro caso se recusa a comunicar acidente sem morte. Segundo a Lei de Benefícios:",
    "alts": [
      "A empresa ou empregador doméstico comunicará o acidente até o primeiro dia útil seguinte e, em caso de morte, de imediato à autoridade competente; na falta da empresa, podem formalizar o acidentado, dependentes, sindicato ou médico, entre outros.",
      "O prazo é de trinta dias, mesmo em caso de morte.",
      "Só a empresa pode formalizar a comunicação.",
      "Em caso de morte, basta comunicar no primeiro dia útil seguinte."
    ],
    "certa": 0,
    "porque": "O art. 22 fixa primeiro dia útil seguinte, comunicação imediata na morte e formalização substitutiva na falta da empresa.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-40-l46",
    "leiId": "previdencia",
    "numero": "40",
    "ref": "LBPS · Art. 40",
    "area": "Previdenciário",
    "q": "Aposentado e pensionista perguntam se têm direito a abono anual semelhante à gratificação natalina. Segundo a Lei de Benefícios:",
    "alts": [
      "O abono anual é devido apenas a aposentados.",
      "É devido abono anual ao segurado e ao dependente que, durante o ano, recebeu auxílio-doença, auxílio-acidente, aposentadoria, pensão por morte ou auxílio-reclusão, calculado como a Gratificação de Natal com base na renda mensal.",
      "Quem recebeu pensão por morte não tem abono anual.",
      "O abono é sempre de um salário mínimo fixo."
    ],
    "certa": 1,
    "porque": "O art. 40 concede abono anual a quem recebeu os benefícios listados, calculado como a Gratificação de Natal.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-49-l47",
    "leiId": "previdencia",
    "numero": "49",
    "ref": "LBPS · Art. 49",
    "area": "Previdenciário",
    "q": "Segurada empregada se desliga do emprego e requer aposentadoria por idade sessenta dias depois do desligamento. Segundo a Lei de Benefícios, a aposentadoria por idade será devida ao segurado empregado, inclusive doméstico:",
    "alts": [
      "Sempre da data do requerimento, qualquer que seja o prazo.",
      "Do desligamento apenas se requerida em até trinta dias.",
      "A partir da data do desligamento, quando requerida até essa data ou até noventa dias depois dela; requerida após esse prazo ou sem desligamento, da data do requerimento.",
      "Para os demais segurados, também da data do desligamento."
    ],
    "certa": 2,
    "porque": "O art. 49 fixa o termo inicial no desligamento se requerida em até noventa dias, e no requerimento nas demais hipóteses.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-60-l48",
    "leiId": "previdencia",
    "numero": "60",
    "ref": "LBPS · Art. 60",
    "area": "Previdenciário",
    "q": "Segurado empregado adoece e se afasta; contribuinte individual também fica incapaz. Segundo a Lei de Benefícios, o auxílio-doença será devido:",
    "alts": [
      "Ao empregado desde o primeiro dia, pago pela Previdência.",
      "À empresa pagar os primeiros trinta dias do empregado.",
      "Aos demais segurados apenas do décimo sexto dia.",
      "Ao segurado empregado a contar do décimo sexto dia do afastamento, cabendo à empresa pagar o salário integral nos primeiros quinze dias, e aos demais segurados da data do início da incapacidade, enquanto permanecer incapaz."
    ],
    "certa": 3,
    "porque": "O art. 60 põe o auxílio do empregado no décimo sexto dia, com quinze dias pela empresa, e o dos demais do início da incapacidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-61-l49",
    "leiId": "previdencia",
    "numero": "61",
    "ref": "LBPS · Art. 61",
    "area": "Previdenciário",
    "q": "Segurado em auxílio-doença decorrente de acidente do trabalho quer saber o percentual da renda mensal. Segundo a Lei de Benefícios, o auxílio-doença, inclusive o acidentário, consistirá em renda mensal de:",
    "alts": [
      "Noventa e um por cento do salário-de-benefício, observado o disposto na seção correspondente.",
      "Cem por cento do salário-de-benefício.",
      "Setenta por cento do salário-de-benefício.",
      "Cinquenta por cento do salário-de-benefício."
    ],
    "certa": 0,
    "porque": "O art. 61 fixa o auxílio-doença, inclusive acidentário, em noventa e um por cento do salário-de-benefício.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-67-l410",
    "leiId": "previdencia",
    "numero": "67",
    "ref": "LBPS · Art. 67",
    "area": "Previdenciário",
    "q": "Empregado pede salário-família sem apresentar documentos; empregada doméstica apresenta só a certidão de nascimento. Segundo a Lei de Benefícios, o pagamento do salário-família é condicionado:",
    "alts": [
      "A nenhum documento, bastando a declaração do empregado.",
      "À certidão de nascimento ou documentação do equiparado ou inválido e à apresentação anual de atestado de vacinação obrigatória e comprovação de frequência à escola, devendo o empregado doméstico apresentar apenas a certidão de nascimento.",
      "À vacinação comprovada mensalmente.",
      "O empregado doméstico deve apresentar todos os documentos, sem exceção."
    ],
    "certa": 1,
    "porque": "O art. 67 condiciona o salário-família a certidão, vacinação anual e frequência escolar, com exceção documental do doméstico.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-72-l411",
    "leiId": "previdencia",
    "numero": "72",
    "ref": "LBPS · Art. 72",
    "area": "Previdenciário",
    "q": "Segurada empregada e trabalhadora avulsa entram em salário-maternidade. Segundo a Lei de Benefícios, para ambas o benefício consistirá em renda mensal:",
    "alts": [
      "De noventa e um por cento do salário-de-benefício.",
      "De metade da remuneração para a trabalhadora avulsa.",
      "Igual à remuneração integral, cabendo à empresa pagar o salário-maternidade da empregada gestante e compensar no recolhimento das contribuições.",
      "Paga diretamente pela Previdência à empregada em todos os casos."
    ],
    "certa": 2,
    "porque": "O art. 72 garante remuneração integral à empregada e à avulsa, com pagamento pela empresa e compensação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-78-l412",
    "leiId": "previdencia",
    "numero": "78",
    "ref": "LBPS · Art. 78",
    "area": "Previdenciário",
    "q": "Segurado desaparece em desastre e, em outro caso, está ausente há sete meses com morte presumida declarada judicialmente. Segundo a Lei de Benefícios:",
    "alts": [
      "A pensão provisória exige doze meses de ausência em qualquer caso.",
      "No desastre, é preciso aguardar seis meses e declaração judicial.",
      "Reaparecendo o segurado, os dependentes sempre repõem os valores.",
      "Por morte presumida declarada judicialmente depois de seis meses de ausência, concede-se pensão provisória; provado desaparecimento em acidente, desastre ou catástrofe, os dependentes têm direito independentemente da declaração e do prazo, cessando o pagamento se o segurado reaparecer, sem reposição salvo má-fé."
    ],
    "certa": 3,
    "porque": "O art. 78 prevê pensão provisória após seis meses com declaração judicial, dispensa no desastre e cessação sem reposição salvo má-fé.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-88-l413",
    "leiId": "previdencia",
    "numero": "88",
    "ref": "LBPS · Art. 88",
    "area": "Previdenciário",
    "q": "Beneficiário em auxílio por incapacidade não sabe quais são seus direitos nem como exercê-los. Segundo a Lei de Benefícios, compete ao Serviço Social:",
    "alts": [
      "Esclarecer aos beneficiários seus direitos sociais e os meios de exercê-los e estabelecer com eles a solução dos problemas na relação com a Previdência, com prioridade aos segurados em benefício por incapacidade temporária e atenção especial a aposentados e pensionistas.",
      "Apenas conceder e cancelar benefícios.",
      "Atender prioritariamente os empregadores.",
      "Atuar sem assistência de natureza jurídica aos usuários."
    ],
    "certa": 0,
    "porque": "O art. 88 atribui ao Serviço Social esclarecer direitos e meios de exercê-los, com prioridade à incapacidade temporária.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-102-l414",
    "leiId": "previdencia",
    "numero": "102",
    "ref": "LBPS · Art. 102",
    "area": "Previdenciário",
    "q": "Segurado perde a qualidade de segurado, mas já tinha preenchido todos os requisitos da aposentadoria; seus dependentes pretendem pensão por morte após a perda. Segundo a Lei de Benefícios:",
    "alts": [
      "A perda elimina também a aposentadoria já com requisitos preenchidos.",
      "A perda da qualidade importa caducidade dos direitos inerentes, mas não prejudica a aposentadoria cujos requisitos foram preenchidos à época, e não se concede pensão por morte após a perda, salvo se preenchidos os requisitos da aposentadoria.",
      "A pensão por morte é sempre devida, mesmo após a perda.",
      "Os direitos inerentes à qualidade se mantêm integralmente."
    ],
    "certa": 1,
    "porque": "O art. 102 prevê caducidade com a perda, preserva aposentadoria com requisitos preenchidos e limita a pensão por morte posterior.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-103-l415",
    "leiId": "previdencia",
    "numero": "103",
    "ref": "LBPS · Art. 103",
    "area": "Previdenciário",
    "q": "Segurado quer revisar o ato de concessão do benefício muitos anos depois de receber a primeira prestação. Segundo a Lei de Benefícios, o prazo de decadência para revisão é de:",
    "alts": [
      "Cinco anos, contados da data do fato gerador.",
      "Imprescritível, podendo ser revisto a qualquer tempo.",
      "Dez anos, contado do dia primeiro do mês subsequente ao recebimento da primeira prestação ou da data em que deveria ter sido paga com valor revisto, ou do conhecimento da decisão de indeferimento, cancelamento ou cessação.",
      "Dez anos sempre contados da data da concessão."
    ],
    "certa": 2,
    "porque": "O art. 103 fixa decadência de dez anos com os marcos da primeira prestação ou do conhecimento da decisão.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-124-l416",
    "leiId": "previdencia",
    "numero": "124",
    "ref": "LBPS · Art. 124",
    "area": "Previdenciário",
    "q": "Segurado quer acumular aposentadoria com auxílio-doença, duas aposentadorias e seguro-desemprego com aposentadoria. Segundo a Lei de Benefícios, salvo direito adquirido:",
    "alts": [
      "Duas aposentadorias podem ser acumuladas livremente.",
      "Seguro-desemprego acumula com aposentadoria sem restrição.",
      "Mais de uma pensão de cônjuge pode ser recebida integralmente.",
      "Não é permitido receber conjuntamente aposentadoria e auxílio-doença, mais de uma aposentadoria, salário-maternidade e auxílio-doença ou mais de uma pensão de cônjuge ou companheiro, ressalvada a opção pela mais vantajosa, e é vedado seguro-desemprego com benefício de prestação continuada, exceto pensão por morte ou auxílio-acidente."
    ],
    "certa": 3,
    "porque": "O art. 124 veda as acumulações listadas, com opção pela pensão mais vantajosa e exceção do seguro-desemprego só com pensão por morte ou auxílio-acidente.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  }
];
