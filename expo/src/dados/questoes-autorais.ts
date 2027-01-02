// Questões AUTORAIS novas (2027-01-02, autorização do Andre):
// 120 criadas no padrão aprendido das reais coletadas — caso curto
// + 4 alternativas no estilo FGV, comando direto + 5 no estilo
// Cebraspe — mirando as áreas fracas do banco (Consumidor,
// Infância, Empresarial, Social, Administrativo, Previdenciário).
// Critério: artigo vigente do pacote lido antes da redação, certa
// sustentada literalmente pelo texto, distrator por troca de
// prazo/sujeito/exceção, revisão com trecho do artigo conferida na
// coleta. Rotuladas "Autoral Lexia · no estilo ..." na tela:
// nunca fingir questão real de banca.
import type { Questao } from "./questoes.ts";

export const QUESTOES_AUTORAIS_NOVAS: Questao[] = [
  {
    "id": "autoral-cdc-2-1",
    "leiId": "cdc",
    "numero": "2",
    "ref": "CDC · Art. 2º",
    "area": "Consumidor",
    "q": "Moradores de um condomínio, ainda não identificados individualmente, intervieram em relação de consumo com uma empresa de fornecimento de água. A empresa sustenta que só pode ser consumidor quem comprou diretamente o serviço e está identificado. Segundo o CDC, a coletividade de moradores:",
    "alts": [
      "Não pode ser equiparada a consumidor, porque pessoa jurídica e coletividade estão fora do conceito legal.",
      "Equipara-se a consumidor, ainda que indeterminável, se tiver intervindo na relação de consumo.",
      "Só é consumidora se todos os moradores forem identificados e tiverem assinado o contrato.",
      "Só é consumidora se adquirir o serviço para revendê-lo a terceiros."
    ],
    "certa": 1,
    "porque": "O CDC equipara a consumidor a coletividade de pessoas, ainda que indetermináveis, que haja intervindo nas relações de consumo.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-3-2",
    "leiId": "cdc",
    "numero": "3",
    "ref": "CDC · Art. 3º",
    "area": "Consumidor",
    "q": "Assinale a opção correta acerca dos conceitos de fornecedor, produto e serviço no CDC.",
    "alts": [
      "Serviço é qualquer atividade gratuita prestada fora do mercado de consumo.",
      "As atividades decorrentes de relações de caráter trabalhista são serviço para fins do CDC.",
      "Serviço é atividade fornecida no mercado de consumo, mediante remuneração, inclusive a de natureza bancária, financeira, de crédito e securitária, salvo as decorrentes de relações trabalhistas.",
      "Produto é apenas bem móvel material.",
      "Fornecedor é somente pessoa jurídica privada nacional."
    ],
    "certa": 2,
    "porque": "O art. 3º, § 2º, exige remuneração e inclui atividades bancárias, financeiras, de crédito e securitárias, excluindo as de caráter trabalhista.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-cdc-6-3",
    "leiId": "cdc",
    "numero": "6",
    "ref": "CDC · Art. 6º",
    "area": "Consumidor",
    "q": "Consumidora hipossuficiente ajuíza ação contra grande fornecedor, com alegação verossímil, mas sem acesso aos documentos técnicos que estão com a empresa. Ela pede a inversão do ônus da prova. Segundo o CDC, o juiz:",
    "alts": [
      "Deve negar, porque a inversão do ônus da prova é vedada no processo civil de consumo.",
      "Só pode inverter se o fornecedor concordar expressamente.",
      "Deve inverter automaticamente em toda relação de consumo, sem analisar o caso.",
      "Pode facilitar a defesa da consumidora, inclusive com a inversão do ônus da prova a seu favor, quando for verossímil a alegação ou hipossuficiente a consumidora, a critério do juiz."
    ],
    "certa": 3,
    "porque": "A inversão é instrumento de facilitação da defesa, a critério do juiz, diante de alegação verossímil ou de hipossuficiência do consumidor.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-7-4",
    "leiId": "cdc",
    "numero": "7",
    "ref": "CDC · Art. 7º",
    "area": "Consumidor",
    "q": "Assinale a opção correta sobre os direitos previstos no CDC e a reparação de danos nas normas de consumo.",
    "alts": [
      "Tendo mais de um autor a ofensa, todos responderão solidariamente pela reparação dos danos previstos nas normas de consumo.",
      "Se houver mais de um autor da ofensa, responde apenas o autor principal.",
      "Cada autor responde somente por fração igual, excluída a solidariedade.",
      "Os direitos do CDC excluem os decorrentes de tratados internacionais de que o Brasil seja signatário.",
      "A responsabilidade dos coautores é sempre subsidiária em relação ao fornecedor direto."
    ],
    "certa": 0,
    "porque": "O parágrafo único do art. 7º impõe responsabilidade solidária quando a ofensa tem mais de um autor.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-cdc-8-5",
    "leiId": "cdc",
    "numero": "8",
    "ref": "CDC · Art. 8º",
    "area": "Consumidor",
    "q": "Fabricante coloca no mercado produto industrial cujo uso normal envolve risco previsível decorrente de sua natureza, mas não fornece instruções impressas sobre esse risco. Segundo o CDC:",
    "alts": [
      "O risco normal e previsível dispensa qualquer informação ao consumidor.",
      "Cabe apenas ao comerciante prestar as informações, por impressos que acompanham o produto.",
      "Os fornecedores devem dar as informações necessárias e adequadas e, tratando-se de produto industrial, cabe ao fabricante prestá-las por impressos apropriados que acompanhem o produto.",
      "Todo produto com qualquer risco deve ser retirado do mercado, ainda que o risco seja normal e previsível."
    ],
    "certa": 2,
    "porque": "Riscos normais e previsíveis são exceção à regra de segurança, mas não dispensam informação; no produto industrial, ela cabe ao fabricante, por impressos apropriados.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-10-6",
    "leiId": "cdc",
    "numero": "10",
    "ref": "CDC · Art. 10",
    "area": "Consumidor",
    "q": "Assinale a opção correta sobre produto que, depois de introduzido no mercado, revela periculosidade à saúde ou à segurança dos consumidores.",
    "alts": [
      "O fornecedor deve comunicar o fato apenas às autoridades, no prazo de trinta dias.",
      "Os anúncios sobre a periculosidade são custeados pelos consumidores alcançados.",
      "A comunicação só é devida depois de comprovado dano concreto a algum consumidor.",
      "Basta informar os compradores já identificados, sem anúncios publicitários.",
      "O fornecedor deve comunicar imediatamente às autoridades competentes e aos consumidores, mediante anúncios publicitários veiculados na imprensa, no rádio e na televisão, às suas expensas."
    ],
    "certa": 4,
    "porque": "Conhecida a periculosidade após a introdução no mercado, a comunicação é imediata, às autoridades e aos consumidores, por anúncios às expensas do fornecedor.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-cdc-12-7",
    "leiId": "cdc",
    "numero": "12",
    "ref": "CDC · Art. 12",
    "area": "Consumidor",
    "q": "Consumidor comprou eletrodoméstico seguro e adequado ao uso esperado. Meses depois, o fabricante lançou modelo de melhor qualidade e o consumidor passou a sustentar que o produto antigo se tornou defeituoso só por isso. Segundo o CDC:",
    "alts": [
      "O produto não é considerado defeituoso pelo fato de outro de melhor qualidade ter sido colocado no mercado.",
      "O produto antigo passa a ser defeituoso automaticamente com o lançamento do modelo melhor.",
      "O fabricante deve substituir gratuitamente o produto antigo pelo modelo novo.",
      "O fabricante só responde por defeito se o consumidor provar culpa na fabricação."
    ],
    "certa": 0,
    "porque": "O art. 12, § 2º, afasta a ideia de defeito pela simples existência posterior de produto de melhor qualidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-13-8",
    "leiId": "cdc",
    "numero": "13",
    "ref": "CDC · Art. 13",
    "area": "Consumidor",
    "q": "Assinale a opção correta sobre a responsabilidade do comerciante pelo fato do produto.",
    "alts": [
      "O comerciante nunca responde pelo fato do produto.",
      "O comerciante é igualmente responsável quando o fabricante, o construtor, o produtor ou o importador não puderem ser identificados.",
      "O comerciante responde apenas se tiver conservado adequadamente os produtos perecíveis.",
      "O comerciante só responde se ele próprio tiver fabricado o produto.",
      "Quem paga ao prejudicado não pode exercer direito de regresso contra os demais responsáveis."
    ],
    "certa": 1,
    "porque": "O comerciante responde, entre outras hipóteses, quando os demais responsáveis não puderem ser identificados ou o produto não tiver identificação clara.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-cdc-14-9",
    "leiId": "cdc",
    "numero": "14",
    "ref": "CDC · Art. 14",
    "area": "Consumidor",
    "q": "Profissional liberal contratado diretamente pelo consumidor presta serviço defeituoso e causa dano. Discute-se a sua responsabilidade pessoal. Segundo o CDC, ela:",
    "alts": [
      "É objetiva, independentemente de culpa, em qualquer hipótese.",
      "Não existe, porque só o fornecedor pessoa jurídica responde por serviço.",
      "Só existe se houver cláusula contratual expressa nesse sentido.",
      "Será apurada mediante a verificação de culpa."
    ],
    "certa": 3,
    "porque": "Embora a regra do fornecedor de serviços seja a responsabilidade independentemente de culpa, a responsabilidade pessoal do profissional liberal depende de culpa.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-18-10",
    "leiId": "cdc",
    "numero": "18",
    "ref": "CDC · Art. 18",
    "area": "Consumidor",
    "q": "Assinale a opção correta sobre vício de produto não sanado pelo fornecedor.",
    "alts": [
      "Não sanado o vício em trinta dias, o consumidor só pode pedir abatimento proporcional do preço.",
      "O prazo máximo para sanar o vício é de noventa dias, e a escolha da solução é do fornecedor.",
      "Não sendo o vício sanado no prazo máximo de trinta dias, o consumidor pode exigir, à sua escolha, substituição por produto da mesma espécie em perfeitas condições, restituição imediata da quantia paga monetariamente atualizada, sem prejuízo de perdas e danos, ou abatimento proporcional do preço.",
      "A restituição da quantia paga não é monetariamente atualizada e exclui perdas e danos.",
      "A substituição só pode ser por produto de espécie, marca ou modelo diversos."
    ],
    "certa": 2,
    "porque": "Vencido o prazo máximo de trinta dias sem saneamento, as três alternativas do art. 18, § 1º, são exercidas à escolha do consumidor.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-cdc-18-11",
    "leiId": "cdc",
    "numero": "18",
    "ref": "CDC · Art. 18",
    "area": "Consumidor",
    "q": "Geladeira, produto essencial para a família, apresenta vício extenso cuja substituição das partes viciadas comprometeria a qualidade do bem. A loja exige que o consumidor aguarde trinta dias antes de pedir troca, restituição ou abatimento. Segundo o CDC, o consumidor:",
    "alts": [
      "Deve aguardar sempre o prazo de trinta dias, sem exceção.",
      "Pode fazer uso imediato das alternativas de substituição, restituição ou abatimento, por se tratar de produto essencial e de vício cuja extensão compromete a qualidade do produto.",
      "Pode pedir imediatamente apenas o abatimento proporcional do preço.",
      "Só pode agir de imediato se o produto for não durável."
    ],
    "certa": 1,
    "porque": "O art. 18, § 3º, permite o uso imediato das alternativas quando a extensão do vício compromete qualidade ou características, diminui o valor ou se trata de produto essencial.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-20-12",
    "leiId": "cdc",
    "numero": "20",
    "ref": "CDC · Art. 20",
    "area": "Consumidor",
    "q": "Assinale a opção correta sobre vício de qualidade em serviço que o torna impróprio ao consumo ou lhe diminui o valor.",
    "alts": [
      "O consumidor só pode exigir a reexecução, e apenas pelo mesmo prestador, pessoalmente.",
      "A restituição da quantia paga não admite atualização monetária.",
      "O abatimento proporcional do preço é vedado em vício de serviço.",
      "O consumidor pode exigir, à sua escolha, a reexecução dos serviços sem custo adicional e quando cabível, a restituição imediata da quantia paga monetariamente atualizada, sem prejuízo de perdas e danos, ou o abatimento proporcional do preço.",
      "A reexecução dos serviços é sempre custeada pelo consumidor."
    ],
    "certa": 3,
    "porque": "O art. 20 dá ao consumidor, alternativamente e à sua escolha, reexecução sem custo adicional quando cabível, restituição atualizada ou abatimento proporcional.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-cdc-21-13",
    "leiId": "cdc",
    "numero": "21",
    "ref": "CDC · Art. 21",
    "area": "Consumidor",
    "q": "Oficina contratada para reparar equipamento substitui componente por peça usada e fora das especificações do fabricante, sem autorização do consumidor. Segundo o CDC, no serviço de reparação:",
    "alts": [
      "Considera-se implícita a obrigação de empregar componentes de reposição originais adequados e novos, ou que mantenham as especificações técnicas do fabricante, salvo, quanto a estes últimos, autorização em contrário do consumidor.",
      "O fornecedor pode empregar qualquer peça usada, desde que o equipamento volte a funcionar.",
      "Componentes originais só são exigidos durante o prazo de garantia contratual.",
      "Basta a autorização do próprio fornecedor para usar peça fora das especificações."
    ],
    "certa": 0,
    "porque": "A obrigação de usar componentes originais adequados e novos, ou que mantenham as especificações do fabricante, é implícita no serviço de reparação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-26-14",
    "leiId": "cdc",
    "numero": "26",
    "ref": "CDC · Art. 26",
    "area": "Consumidor",
    "q": "Assinale a opção correta sobre o prazo para reclamar por vícios no CDC.",
    "alts": [
      "O prazo para reclamar de vício aparente em produto durável é de trinta dias.",
      "O prazo para reclamar de vício aparente em produto não durável é de noventa dias.",
      "Em vício oculto, o prazo decadencial começa sempre na entrega do produto.",
      "O direito de reclamar por vício aparente caduca em cinco anos.",
      "Tratando-se de vício oculto, o prazo decadencial inicia-se no momento em que ficar evidenciado o defeito."
    ],
    "certa": 4,
    "porque": "No vício oculto, o prazo decadencial só começa quando o defeito fica evidenciado, e não na entrega.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-cdc-27-15",
    "leiId": "cdc",
    "numero": "27",
    "ref": "CDC · Art. 27",
    "area": "Consumidor",
    "q": "Consumidor sofre dano por fato do produto, mas só anos depois conhece o dano em sua extensão e quem foi o seu autor. Segundo o CDC, a pretensão à reparação:",
    "alts": [
      "Prescreve em noventa dias da entrega do produto.",
      "Prescreve em dois anos da ocorrência do fato, ainda que desconhecida a autoria.",
      "Prescreve em cinco anos, contados do conhecimento do dano e de sua autoria.",
      "É imprescritível, por se tratar de fato do produto."
    ],
    "certa": 2,
    "porque": "O art. 27 fixa prescrição de cinco anos para a reparação por fato do produto ou do serviço, a partir do conhecimento do dano e de sua autoria.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-30-16",
    "leiId": "cdc",
    "numero": "30",
    "ref": "CDC · Art. 30",
    "area": "Consumidor",
    "q": "Assinale a opção correta sobre informação ou publicidade suficientemente precisa de produto ou serviço.",
    "alts": [
      "Ela obriga o fornecedor que a fizer veicular ou dela se utilizar e integra o contrato que vier a ser celebrado.",
      "Ela só vincula o fornecedor se for repetida expressamente no contrato escrito.",
      "Publicidade nunca integra o contrato de consumo.",
      "Só a oferta feita dentro do estabelecimento comercial obriga o fornecedor.",
      "O fornecedor pode descumprir a publicidade precisa sem qualquer consequência antes da assinatura."
    ],
    "certa": 0,
    "porque": "Informação ou publicidade suficientemente precisa obriga o fornecedor que a veicula ou dela se utiliza e integra o contrato.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-cdc-31-17",
    "leiId": "cdc",
    "numero": "31",
    "ref": "CDC · Art. 31",
    "area": "Consumidor",
    "q": "Loja anuncia produto refrigerado importado apenas em língua estrangeira, sem preço, prazo de validade, origem e riscos à saúde. Segundo o CDC, a oferta e a apresentação devem assegurar informações:",
    "alts": [
      "Apenas em língua estrangeira, quando o produto for importado.",
      "Corretas, claras, precisas, ostensivas e em língua portuguesa sobre características, qualidades, quantidade, composição, preço, garantia, prazos de validade e origem, entre outros dados, bem como sobre os riscos à saúde e à segurança.",
      "Sem preço, desde que o consumidor possa perguntar ao vendedor.",
      "Sobre riscos apenas no manual entregue depois da compra."
    ],
    "certa": 1,
    "porque": "O art. 31 exige informações corretas, claras, precisas, ostensivas e em língua portuguesa, inclusive preço, validade, origem e riscos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-35-18",
    "leiId": "cdc",
    "numero": "35",
    "ref": "CDC · Art. 35",
    "area": "Consumidor",
    "q": "Assinale a opção correta quando o fornecedor recusa cumprimento à oferta, à apresentação ou à publicidade.",
    "alts": [
      "O consumidor só pode rescindir o contrato, sem direito a perdas e danos.",
      "O consumidor é obrigado a aceitar outro produto ou serviço equivalente.",
      "O cumprimento forçado da obrigação nos termos da oferta é vedado.",
      "O consumidor pode, à sua livre escolha, exigir o cumprimento forçado nos termos da oferta, aceitar outro produto ou serviço equivalente ou rescindir o contrato, com restituição da quantia antecipada monetariamente atualizada e perdas e danos.",
      "A restituição da quantia antecipada não é monetariamente atualizada."
    ],
    "certa": 3,
    "porque": "Diante da recusa do fornecedor, as três alternativas do art. 35 são de livre escolha do consumidor.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-cdc-37-19",
    "leiId": "cdc",
    "numero": "37",
    "ref": "CDC · Art. 37",
    "area": "Consumidor",
    "q": "Anúncio de aparelho omite dado essencial sobre incompatibilidade que impede o uso pretendido pelo consumidor, induzindo-o a erro. Segundo o CDC, essa publicidade:",
    "alts": [
      "É enganosa por omissão, porque deixa de informar sobre dado essencial do produto ou serviço.",
      "Só é enganosa se contiver afirmação expressa e totalmente falsa.",
      "Nunca é enganosa por omissão, pois o consumidor deve pesquisar antes de comprar.",
      "Só é abusiva se explorar a deficiência de julgamento de criança."
    ],
    "certa": 0,
    "porque": "A publicidade é enganosa por omissão quando deixa de informar sobre dado essencial do produto ou serviço.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-39-20",
    "leiId": "cdc",
    "numero": "39",
    "ref": "CDC · Art. 39",
    "area": "Consumidor",
    "q": "Assinale a opção correta sobre produto enviado ao consumidor sem solicitação prévia, com cobrança posterior.",
    "alts": [
      "O consumidor deve pagar se não devolver o produto em sete dias.",
      "A prática é permitida se o preço cobrado for baixo.",
      "O produto remetido sem solicitação prévia equipara-se a amostra grátis, inexistindo obrigação de pagamento.",
      "A vedação alcança apenas serviços, não produtos enviados sem solicitação.",
      "O consumidor deve pagar metade do preço se ficar com o produto."
    ],
    "certa": 2,
    "porque": "Enviar produto sem solicitação prévia é prática abusiva e o produto equipara-se a amostra grátis, sem obrigação de pagamento.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-cdc-42-21",
    "leiId": "cdc",
    "numero": "42",
    "ref": "CDC · Art. 42",
    "area": "Consumidor",
    "q": "Cobrador expõe consumidor inadimplente ao ridículo perante vizinhos e o ameaça para forçar o pagamento de dívida verdadeira. Segundo o CDC, na cobrança de débitos o consumidor inadimplente:",
    "alts": [
      "Pode ser exposto ao ridículo, desde que a dívida seja verdadeira.",
      "Não pode ser exposto ao ridículo, mas pode ser submetido a ameaça.",
      "Só é protegido contra constrangimento se for idoso ou hipossuficiente.",
      "Não será exposto a ridículo, nem submetido a qualquer tipo de constrangimento ou ameaça."
    ],
    "certa": 3,
    "porque": "O art. 42 veda expor o inadimplente a ridículo e submetê-lo a constrangimento ou ameaça na cobrança, ainda que a dívida exista.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-43-22",
    "leiId": "cdc",
    "numero": "43",
    "ref": "CDC · Art. 43",
    "area": "Consumidor",
    "q": "Assinale a opção correta sobre cadastros de consumidores e correção de dados inexatos.",
    "alts": [
      "Encontrada inexatidão, o arquivista tem trinta dias corridos para comunicar a alteração aos destinatários.",
      "O consumidor pode exigir a imediata correção dos dados inexatos, devendo o arquivista, em cinco dias úteis, comunicar a alteração aos eventuais destinatários das informações incorretas.",
      "Os cadastros podem conter informações negativas referentes a período superior a dez anos.",
      "A abertura de cadastro não solicitada pelo consumidor dispensa comunicação escrita.",
      "O consumidor não tem acesso às fontes das informações arquivadas sobre ele."
    ],
    "certa": 1,
    "porque": "Diante de inexatidão, o consumidor exige correção imediata e o arquivista comunica a alteração aos destinatários em cinco dias úteis.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-cdc-46-23",
    "leiId": "cdc",
    "numero": "46",
    "ref": "CDC · Art. 46",
    "area": "Consumidor",
    "q": "Consumidor assina contrato de consumo sem oportunidade de conhecer previamente seu conteúdo, redigido de modo a dificultar a compreensão de seu sentido e alcance. Segundo o CDC, esse contrato:",
    "alts": [
      "Obriga o consumidor em todos os termos, porque houve assinatura.",
      "Só deixa de obrigar se o preço for manifestamente abusivo.",
      "Não obrigará o consumidor, se não lhe foi dada oportunidade de conhecimento prévio ou se o instrumento foi redigido de modo a dificultar a compreensão de seu sentido e alcance.",
      "Só não obriga em contrato de adesão, nunca nos demais contratos de consumo."
    ],
    "certa": 2,
    "porque": "Contrato de consumo não obriga sem oportunidade de conhecimento prévio ou quando redigido de modo a dificultar a compreensão do sentido e alcance.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-cdc-49-24",
    "leiId": "cdc",
    "numero": "49",
    "ref": "CDC · Art. 49",
    "area": "Consumidor",
    "q": "Assinale a opção correta sobre o direito de arrependimento no CDC.",
    "alts": [
      "O consumidor só pode desistir em sete dias se o produto apresentar defeito.",
      "O prazo de desistência fora do estabelecimento comercial é de trinta dias.",
      "Os valores pagos são devolvidos sem atualização monetária e apenas após a revenda do produto.",
      "O prazo de sete dias conta-se somente da assinatura, nunca do recebimento do produto ou serviço.",
      "Na contratação fora do estabelecimento comercial, o consumidor pode desistir em sete dias da assinatura ou do recebimento do produto ou serviço, com devolução imediata dos valores pagos, monetariamente atualizados."
    ],
    "certa": 4,
    "porque": "Fora do estabelecimento comercial, a desistência cabe em sete dias da assinatura ou do recebimento, com devolução imediata e atualizada dos valores pagos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-cdc-51-25",
    "leiId": "cdc",
    "numero": "51",
    "ref": "CDC · Art. 51",
    "area": "Consumidor",
    "q": "Contrato de consumo impõe ao consumidor a utilização compulsória de arbitragem e a inversão do ônus da prova em seu prejuízo. Segundo o CDC, essas cláusulas:",
    "alts": [
      "São nulas de pleno direito.",
      "São válidas se estiverem destacadas no contrato.",
      "Invalidam sempre todo o contrato, sem exceção.",
      "Só são anuláveis se o consumidor provar prejuízo concreto já ocorrido."
    ],
    "certa": 0,
    "porque": "São nulas de pleno direito as cláusulas que determinam arbitragem compulsória ou estabelecem inversão do ônus da prova em prejuízo do consumidor.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-2-1",
    "leiId": "eca",
    "numero": "2",
    "ref": "ECA · Art. 2º",
    "area": "Infância",
    "q": "Ana tem 11 anos, Bruno completou 12 anos e Carla tem 19 anos. Segundo o ECA:",
    "alts": [
      "Ana é adolescente, Bruno ainda é criança e Carla está sempre abrangida pelo Estatuto até os 21 anos.",
      "Ana é criança, Bruno é adolescente e o Estatuto só se aplica a Carla excepcionalmente, nos casos expressos em lei, por estar entre 18 e 21 anos.",
      "Ana e Bruno são crianças até completarem 14 anos.",
      "Carla é adolescente até completar 21 anos, para todos os efeitos do Estatuto."
    ],
    "certa": 1,
    "porque": "Criança é a pessoa até 12 anos incompletos; adolescente, entre 12 e 18 anos; entre 18 e 21 anos, o Estatuto só se aplica excepcionalmente, nos casos expressos em lei.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-4-2",
    "leiId": "eca",
    "numero": "4",
    "ref": "ECA · Art. 4º",
    "area": "Infância",
    "q": "Assinale a opção correta sobre a garantia de prioridade prevista no ECA.",
    "alts": [
      "A prioridade compreende apenas a primazia de receber proteção e socorro, sem reflexo em recursos públicos.",
      "A precedência de atendimento vale somente em serviços privados de saúde.",
      "Há preferência nas políticas sociais públicas, mas é vedada a destinação privilegiada de recursos à infância e à juventude.",
      "A prioridade compreende primazia de proteção e socorro, precedência de atendimento nos serviços públicos ou de relevância pública, preferência na formulação e execução das políticas sociais públicas e destinação privilegiada de recursos públicos nas áreas de proteção à infância e à juventude.",
      "Assegurar direitos com absoluta prioridade é dever apenas do poder público."
    ],
    "certa": 3,
    "porque": "A garantia de prioridade abrange socorro, precedência de atendimento, preferência nas políticas sociais e destinação privilegiada de recursos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-eca-6-3",
    "leiId": "eca",
    "numero": "6",
    "ref": "ECA · Art. 6º",
    "area": "Infância",
    "q": "Ao interpretar norma do ECA em caso concreto, o julgador deve levar em conta:",
    "alts": [
      "Os fins sociais a que a lei se dirige, as exigências do bem comum, os direitos e deveres individuais e coletivos e a condição peculiar da criança e do adolescente como pessoas em desenvolvimento.",
      "Apenas a literalidade do texto, sem considerar fins sociais ou bem comum.",
      "Somente os direitos coletivos, excluídos os individuais.",
      "A condição de pessoa em desenvolvimento apenas para adolescentes autores de ato infracional."
    ],
    "certa": 0,
    "porque": "O art. 6º orienta a interpretação pelos fins sociais, pelo bem comum, pelos direitos e deveres individuais e coletivos e pela condição peculiar de pessoa em desenvolvimento.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-15-4",
    "leiId": "eca",
    "numero": "15",
    "ref": "ECA · Art. 15",
    "area": "Infância",
    "q": "Assinale a opção correta sobre liberdade, respeito e dignidade no ECA.",
    "alts": [
      "Os direitos à liberdade, ao respeito e à dignidade só surgem aos 18 anos.",
      "Criança e adolescente têm liberdade e dignidade, mas não são sujeitos de direitos sociais.",
      "A criança e o adolescente têm direito à liberdade, ao respeito e à dignidade como pessoas humanas em processo de desenvolvimento e como sujeitos de direitos civis, humanos e sociais garantidos na Constituição e nas leis.",
      "A dignidade da criança deve ser assegurada apenas pela família.",
      "O respeito previsto no ECA exclui o direito à liberdade."
    ],
    "certa": 2,
    "porque": "O art. 15 reconhece liberdade, respeito e dignidade a quem está em desenvolvimento e é sujeito de direitos civis, humanos e sociais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-eca-16-5",
    "leiId": "eca",
    "numero": "16",
    "ref": "ECA · Art. 16",
    "area": "Infância",
    "q": "Adolescente quer expressar opinião, professar sua crença, praticar esporte, participar da vida familiar e comunitária sem discriminação e buscar orientação. Segundo o ECA, o direito à liberdade:",
    "alts": [
      "Compreende apenas ir, vir e estar em logradouros públicos.",
      "Não compreende opinião e expressão antes dos 16 anos.",
      "Não compreende crença e culto religioso, que dependem só dos pais.",
      "Compreende, entre outros aspectos, opinião e expressão, crença e culto religioso, brincar, praticar esportes e divertir-se, participar da vida familiar e comunitária sem discriminação e buscar refúgio, auxílio e orientação."
    ],
    "certa": 3,
    "porque": "O art. 16 lista os aspectos da liberdade, incluindo opinião, crença, brincar e esporte, participação familiar e comunitária e busca de refúgio, auxílio e orientação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-18-6",
    "leiId": "eca",
    "numero": "18",
    "ref": "ECA · Art. 18",
    "area": "Infância",
    "q": "Assinale a opção correta sobre o dever de velar pela dignidade da criança e do adolescente.",
    "alts": [
      "Esse dever é apenas dos pais ou responsáveis.",
      "Esse dever é apenas do Estado.",
      "Tratamento vexatório é permitido como forma de disciplina.",
      "Tratamento constrangedor é permitido se não houver violência física.",
      "É dever de todos velar pela dignidade da criança e do adolescente, pondo-os a salvo de qualquer tratamento desumano, violento, aterrorizante, vexatório ou constrangedor."
    ],
    "certa": 4,
    "porque": "O dever de velar pela dignidade é de todos e abrange proteção contra tratamento desumano, violento, aterrorizante, vexatório ou constrangedor.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-eca-19-7",
    "leiId": "eca",
    "numero": "19",
    "ref": "ECA · Art. 19",
    "area": "Infância",
    "q": "Criança em acolhimento institucional está há quatro meses sem reavaliação de sua situação, e a entidade afirma que a permanência pode durar por tempo ilimitado. Segundo o ECA:",
    "alts": [
      "A situação deve ser reavaliada no máximo a cada três meses, com decisão fundamentada da autoridade judiciária sobre reintegração familiar ou colocação em família substituta, e a permanência em acolhimento institucional não se prolonga por mais de dezoito meses, salvo comprovada necessidade que atenda ao superior interesse, devidamente fundamentada.",
      "A reavaliação é anual e a permanência institucional é ilimitada.",
      "A permanência máxima é de seis meses, sem qualquer exceção.",
      "A reavaliação só ocorre a pedido dos pais."
    ],
    "certa": 0,
    "porque": "O acolhimento é reavaliado no máximo a cada três meses e o acolhimento institucional tem limite de dezoito meses, salvo necessidade comprovada e fundamentada no superior interesse.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-22-8",
    "leiId": "eca",
    "numero": "22",
    "ref": "ECA · Art. 22",
    "area": "Infância",
    "q": "Assinale a opção correta sobre os deveres dos pais no ECA.",
    "alts": [
      "Aos pais incumbe apenas o sustento material dos filhos menores.",
      "Aos pais incumbe o dever de sustento, guarda, convivência, assistência material e afetiva e educação dos filhos menores, cabendo-lhes ainda cumprir e fazer cumprir as determinações judiciais no interesse deles.",
      "A educação dos filhos é dever exclusivo do Estado, sem dever dos pais.",
      "Mãe e pai têm, por regra do ECA, direitos e deveres desiguais no cuidado e na educação da criança.",
      "A transmissão familiar de crenças e culturas prevalece mesmo contra os direitos da criança assegurados no ECA."
    ],
    "certa": 1,
    "porque": "O art. 22 reúne sustento, guarda, convivência, assistência material e afetiva e educação, além do cumprimento das determinações judiciais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-eca-33-9",
    "leiId": "eca",
    "numero": "33",
    "ref": "ECA · Art. 33",
    "area": "Infância",
    "q": "Tia detém a guarda judicial do sobrinho adolescente e é questionada sobre seus deveres e direitos. Segundo o ECA, a guarda:",
    "alts": [
      "Obriga apenas à assistência material.",
      "Não confere direito de opor-se aos pais em nenhuma hipótese.",
      "Obriga à prestação de assistência material, moral e educacional, confere direito de opor-se a terceiros, inclusive aos pais.",
      "Impede sempre o exercício do direito de visitas pelos pais e o dever de prestar alimentos."
    ],
    "certa": 2,
    "porque": "A guarda obriga à assistência material, moral e educacional, pode ser oposta a terceiros, inclusive aos pais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-36-10",
    "leiId": "eca",
    "numero": "36",
    "ref": "ECA · Art. 36",
    "area": "Infância",
    "q": "Assinale a opção correta sobre a tutela no ECA.",
    "alts": [
      "A tutela pode ser deferida a pessoa de qualquer idade, sem prévia perda ou suspensão do poder familiar.",
      "O deferimento da tutela não implica dever de guarda.",
      "A tutela é deferida a pessoa de até 21 anos incompletos.",
      "A tutela será deferida, nos termos da lei civil, a pessoa de até 18 anos incompletos, pressupõe a prévia decretação da perda ou suspensão do poder familiar e implica necessariamente o dever de guarda.",
      "A tutela só existe em adoção por estrangeiros."
    ],
    "certa": 3,
    "porque": "A tutela alcança pessoa de até 18 anos incompletos, pressupõe perda ou suspensão do poder familiar e implica necessariamente o dever de guarda.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-eca-39-11",
    "leiId": "eca",
    "numero": "39",
    "ref": "ECA · Art. 39",
    "area": "Infância",
    "q": "Pretendentes querem adotar criança ainda com recursos de manutenção na família extensa não esgotados e pedem que a adoção seja feita por procuração. Segundo o ECA:",
    "alts": [
      "A adoção é medida excepcional e irrevogável, à qual só se recorre quando esgotados os recursos de manutenção na família natural ou extensa, e é vedada a adoção por procuração.",
      "A adoção é preferencial à manutenção na família natural ou extensa.",
      "A adoção pode ser revogada por acordo entre adotantes e pais biológicos.",
      "A adoção por procuração é permitida se lavrada por instrumento público."
    ],
    "certa": 0,
    "porque": "Adoção é excepcional e irrevogável, só após esgotados os recursos de manutenção na família natural ou extensa, e não pode ser feita por procuração.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-42-12",
    "leiId": "eca",
    "numero": "42",
    "ref": "ECA · Art. 42",
    "area": "Infância",
    "q": "Assinale a opção correta sobre quem pode adotar segundo o ECA.",
    "alts": [
      "Menor de 18 anos pode adotar se for casado.",
      "Ascendentes e irmãos do adotando podem adotá-lo.",
      "Basta que o adotante seja dez anos mais velho que o adotando.",
      "Na adoção conjunta, é dispensável casamento civil ou união estável.",
      "Podem adotar os maiores de 18 anos, independentemente do estado civil, devendo o adotante ser pelo menos dezesseis anos mais velho que o adotando, e não podem adotar os ascendentes e os irmãos do adotando."
    ],
    "certa": 4,
    "porque": "Adotante deve ser maior de 18 anos, independentemente do estado civil, pelo menos dezesseis anos mais velho que o adotando; ascendentes e irmãos não podem adotar.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-eca-53-13",
    "leiId": "eca",
    "numero": "53",
    "ref": "ECA · Art. 53",
    "area": "Infância",
    "q": "Aluna quer contestar critério de avaliação da escola e participar de entidade estudantil; os pais querem ciência do processo pedagógico. Segundo o ECA, a criança e o adolescente têm assegurados, entre outros:",
    "alts": [
      "Apenas o acesso à escola, sem direito de contestar critérios avaliativos.",
      "Igualdade de condições para acesso e permanência na escola, direito de contestar critérios avaliativos recorrendo às instâncias escolares superiores e direito de organização e participação em entidades estudantis, sendo direito dos pais ou responsáveis ter ciência do processo pedagógico e participar da definição das propostas educacionais.",
      "O direito de contestar avaliação apenas depois de concluída a educação básica.",
      "Acesso à escola, mas os pais não têm direito de participar da definição das propostas educacionais."
    ],
    "certa": 1,
    "porque": "O art. 53 assegura igualdade de acesso e permanência, contestação de critérios avaliativos com recurso às instâncias superiores e participação em entidades estudantis.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-54-14",
    "leiId": "eca",
    "numero": "54",
    "ref": "ECA · Art. 54",
    "area": "Infância",
    "q": "Assinale a opção correta sobre o dever do Estado quanto à educação no ECA.",
    "alts": [
      "A educação básica obrigatória e gratuita vai apenas dos 6 aos 14 anos.",
      "O atendimento em creche e pré-escola é apenas para crianças de 4 e 5 anos.",
      "É dever do Estado assegurar educação básica obrigatória e gratuita dos 4 aos 17 anos, inclusive oferta gratuita a quem não teve acesso na idade própria, atendimento educacional especializado aos portadores de deficiência preferencialmente na rede regular de ensino e atendimento em creche e pré-escola às crianças de zero a cinco anos.",
      "O atendimento educacional especializado deve ocorrer sempre fora da rede regular de ensino.",
      "O acesso ao ensino obrigatório e gratuito não é direito público subjetivo."
    ],
    "certa": 2,
    "porque": "O art. 54 impõe ao Estado educação básica obrigatória e gratuita dos 4 aos 17 anos, atendimento especializado preferencialmente na rede regular e creche e pré-escola de zero a cinco anos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-eca-60-15",
    "leiId": "eca",
    "numero": "60",
    "ref": "ECA · Art. 60",
    "area": "Infância",
    "q": "Comerciante emprega adolescente de 13 anos em atividade comum de loja e alega autorização escrita dos pais. Segundo o ECA:",
    "alts": [
      "O trabalho é permitido com autorização dos pais.",
      "Só o trabalho noturno é proibido a menores de 14 anos.",
      "A proibição alcança apenas trabalho perigoso ou insalubre.",
      "É proibido qualquer trabalho a menores de quatorze anos de idade, salvo na condição de aprendiz."
    ],
    "certa": 3,
    "porque": "O art. 60 proíbe qualquer trabalho a menores de quatorze anos, salvo na condição de aprendiz; autorização dos pais não afasta a proibição.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-103-16",
    "leiId": "eca",
    "numero": "103",
    "ref": "ECA · Art. 103",
    "area": "Infância",
    "q": "Assinale a opção correta sobre ato infracional no ECA.",
    "alts": [
      "Considera-se ato infracional a conduta descrita como crime ou contravenção penal.",
      "Só é ato infracional a conduta descrita como crime doloso.",
      "Conduta descrita como contravenção penal não é ato infracional.",
      "Qualquer conduta imoral é ato infracional.",
      "Só há ato infracional se houver dano patrimonial."
    ],
    "certa": 0,
    "porque": "Ato infracional é a conduta descrita como crime ou contravenção penal.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-eca-106-17",
    "leiId": "eca",
    "numero": "106",
    "ref": "ECA · Art. 106",
    "area": "Infância",
    "q": "Adolescente é privado de liberdade por suspeita genérica, sem flagrante e sem ordem judicial, e não lhe informam quem o apreendeu nem seus direitos. Segundo o ECA:",
    "alts": [
      "A privação de liberdade é válida por suspeita, desde que comunicada depois ao juiz.",
      "Nenhum adolescente será privado de sua liberdade senão em flagrante de ato infracional ou por ordem escrita e fundamentada da autoridade judiciária competente, tendo direito à identificação dos responsáveis pela apreensão e a ser informado acerca de seus direitos.",
      "Ordem oral da autoridade judiciária basta para privar o adolescente de liberdade.",
      "O adolescente não tem direito de saber quem são os responsáveis por sua apreensão."
    ],
    "certa": 1,
    "porque": "A privação de liberdade do adolescente exige flagrante de ato infracional ou ordem escrita e fundamentada, com identificação dos responsáveis e informação sobre direitos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-112-18",
    "leiId": "eca",
    "numero": "112",
    "ref": "ECA · Art. 112",
    "area": "Infância",
    "q": "Assinale a opção correta sobre as medidas aplicáveis ao adolescente pela prática de ato infracional.",
    "alts": [
      "É admitida a prestação de trabalho forçado como forma de reparar o dano.",
      "Verificada a prática de ato infracional, a única medida cabível é a internação.",
      "Podem ser aplicadas, entre outras, advertência, obrigação de reparar o dano, prestação de serviços à comunidade, liberdade assistida, semiliberdade e internação, levando-se em conta a capacidade de cumpri-la, as circunstâncias e a gravidade da infração, e nunca é admitido trabalho forçado.",
      "A medida deve ignorar a capacidade do adolescente de cumpri-la e a gravidade da infração.",
      "Adolescente com doença ou deficiência mental não recebe tratamento individual e especializado."
    ],
    "certa": 2,
    "porque": "O art. 112 lista as medidas socioeducativas, manda considerar capacidade, circunstâncias e gravidade e veda trabalho forçado em qualquer hipótese.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-eca-121-19",
    "leiId": "eca",
    "numero": "121",
    "ref": "ECA · Art. 121",
    "area": "Infância",
    "q": "Adolescente cumpre internação há dois anos e onze meses, sem reavaliação há oito meses, e a entidade sustenta que a medida pode durar até cinco anos. Segundo o ECA, a internação:",
    "alts": [
      "Não comporta reavaliação, porque não tem prazo determinado.",
      "Pode durar no máximo cinco anos, com reavaliação anual.",
      "Gera liberação compulsória sempre aos 18 anos, sem autorização judicial.",
      "É medida privativa de liberdade sujeita a brevidade, excepcionalidade e respeito à condição peculiar de pessoa em desenvolvimento, deve ser reavaliada por decisão fundamentada no máximo a cada seis meses e em nenhuma hipótese excederá três anos."
    ],
    "certa": 3,
    "porque": "A internação é breve e excepcional, reavaliada no máximo a cada seis meses e nunca pode exceder três anos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-eca-136-20",
    "leiId": "eca",
    "numero": "136",
    "ref": "ECA · Art. 136",
    "area": "Infância",
    "q": "Assinale a opção correta sobre atribuições do Conselho Tutelar.",
    "alts": [
      "Aplicar diretamente a internação ao adolescente autor de ato infracional.",
      "Decretar a perda do poder familiar.",
      "Julgar a prática de ato infracional e impor medida socioeducativa.",
      "Executar diretamente o orçamento municipal de atendimento à criança e ao adolescente.",
      "Requisitar serviços públicos nas áreas de saúde, educação, assistência social, previdência, trabalho e segurança, encaminhar ao Ministério Público notícia de infração contra direitos da criança ou do adolescente, expedir notificações e requisitar certidões de nascimento e de óbito quando necessário."
    ],
    "certa": 4,
    "porque": "Entre as atribuições do Conselho Tutelar estão requisitar serviços públicos, encaminhar notícia de infração ao Ministério Público, expedir notificações e requisitar certidões.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-falencias-47-1",
    "leiId": "falencias",
    "numero": "47",
    "ref": "LRF · Art. 47",
    "area": "Empresarial",
    "q": "Empresa em crise econômico-financeira pede recuperação judicial afirmando que o instituto serve apenas para suspender pagamentos e proteger os sócios. Segundo a Lei de Recuperação Judicial e Falências, a recuperação judicial tem por objetivo:",
    "alts": [
      "Viabilizar a superação da crise econômico-financeira do devedor, permitindo a manutenção da fonte produtora, do emprego dos trabalhadores e dos interesses dos credores, promovendo a preservação da empresa, sua função social e o estímulo à atividade econômica.",
      "Liquidar os ativos da empresa da forma mais rápida possível.",
      "Proteger apenas os sócios, ainda que com encerramento da fonte produtora.",
      "Suspender definitivamente o emprego dos trabalhadores e os interesses dos credores."
    ],
    "certa": 0,
    "porque": "O art. 47 liga a recuperação à superação da crise, à manutenção da fonte produtora, do emprego e dos interesses dos credores e à preservação da empresa.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-falencias-48-2",
    "leiId": "falencias",
    "numero": "48",
    "ref": "LRF · Art. 48",
    "area": "Empresarial",
    "q": "Assinale a opção correta sobre requisitos para requerer recuperação judicial.",
    "alts": [
      "Basta exercer regularmente as atividades há mais de um ano no momento do pedido.",
      "Pode requerer o devedor que exerça regularmente suas atividades há mais de dois anos e, cumulativamente, não seja falido ou tenha responsabilidades extintas por sentença transitada em julgado, não tenha obtido concessão de recuperação judicial há menos de cinco anos e não tenha sido condenado, nem tenha administrador ou sócio controlador condenado, por crime previsto na lei.",
      "Ter obtido recuperação judicial há três anos não impede novo pedido.",
      "Condenação por crime previsto na lei é irrelevante para o pedido.",
      "Falido sem extinção das responsabilidades pode requerer recuperação judicial."
    ],
    "certa": 1,
    "porque": "O art. 48 exige mais de dois anos de exercício regular e requisitos cumulativos, incluindo não ter obtido recuperação há menos de cinco anos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-falencias-58-3",
    "leiId": "falencias",
    "numero": "58",
    "ref": "LRF · Art. 58",
    "area": "Empresarial",
    "q": "Plano de recuperação não obtém a aprovação ordinária da assembleia-geral de credores porque uma classe o rejeitou, embora haja votos favoráveis expressivos. Segundo a lei, o juiz:",
    "alts": [
      "Nunca pode conceder a recuperação se qualquer classe rejeitar o plano.",
      "Pode conceder apenas com maioria simples de credores presentes, contados por cabeça, independentemente do valor dos créditos.",
      "Pode conceder com base em plano não aprovado na forma ordinária se, cumulativamente, houver voto favorável de credores com mais da metade do valor de todos os créditos presentes, aprovação das classes nos termos legais e, na classe que rejeitou, voto favorável de mais de um terço dos credores, sem tratamento diferenciado entre os credores dessa classe.",
      "Pode conceder ainda que o plano imponha tratamento diferenciado aos credores da classe que o rejeitou."
    ],
    "certa": 2,
    "porque": "A concessão excepcional do art. 58, § 1º, exige requisitos cumulativos de valor, classes e voto na classe rejeitante, e o § 2º veda tratamento diferenciado nessa classe.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-falencias-83-4",
    "leiId": "falencias",
    "numero": "83",
    "ref": "LRF · Art. 83",
    "area": "Empresarial",
    "q": "Assinale a opção correta sobre a classificação dos créditos na falência.",
    "alts": [
      "Os créditos tributários vêm antes dos créditos trabalhistas.",
      "Os créditos com direito real de garantia são pagos sem limite do valor do bem gravado.",
      "Os créditos trabalhistas são pagos integralmente na primeira classe, sem limite por credor.",
      "A ordem começa pelos créditos trabalhistas limitados a 150 salários-mínimos por credor e pelos decorrentes de acidentes de trabalho, seguidos dos créditos com direito real de garantia até o limite do valor do bem gravado e, depois, dos créditos tributários, exceto extraconcursais e multas tributárias.",
      "As multas tributárias são pagas na mesma posição dos créditos tributários principais."
    ],
    "certa": 3,
    "porque": "O art. 83 coloca primeiro trabalhistas até 150 salários-mínimos e acidentes de trabalho, depois garantia real até o valor do bem e em seguida tributários, sem multas tributárias nessa posição.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-falencias-94-5",
    "leiId": "falencias",
    "numero": "94",
    "ref": "LRF · Art. 94",
    "area": "Empresarial",
    "q": "Credores pretendem pedir a falência de devedor que, sem relevante razão de direito, não pagou no vencimento obrigações líquidas em títulos executivos protestados que somam valor superior a quarenta salários-mínimos. Segundo a lei:",
    "alts": [
      "Basta qualquer dívida vencida de um salário-mínimo, sem protesto.",
      "Será decretada a falência nessa hipótese de impontualidade, podendo os credores reunir-se em litisconsórcio para perfazer o limite mínimo do pedido.",
      "Credores não podem reunir-se em litisconsórcio para atingir o limite mínimo.",
      "Os títulos não precisam ser executivos nem protestados."
    ],
    "certa": 1,
    "porque": "A impontualidade do art. 94, I, exige obrigação líquida em título executivo protestado cuja soma ultrapasse quarenta salários-mínimos, e credores podem litisconsorciar-se para o limite.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-sociedades-anonimas-4-1",
    "leiId": "sociedades-anonimas",
    "numero": "4",
    "ref": "LSA · Art. 4º",
    "area": "Empresarial",
    "q": "Assinale a opção correta sobre companhia aberta e fechada na Lei das Sociedades por Ações.",
    "alts": [
      "A companhia é aberta ou fechada conforme os valores mobiliários de sua emissão estejam ou não admitidos à negociação no mercado de valores mobiliários, e somente valores mobiliários de companhia registrada na Comissão de Valores Mobiliários podem ser negociados nesse mercado.",
      "Companhia aberta é aquela cujo capital pode ser adquirido por qualquer pessoa, sem registro na Comissão de Valores Mobiliários.",
      "Companhia fechada pode ter valores mobiliários negociados no mercado desde que registrada.",
      "Distribuição pública de valores mobiliários dispensa prévio registro na Comissão de Valores Mobiliários.",
      "A Comissão de Valores Mobiliários não pode classificar companhias abertas em categorias."
    ],
    "certa": 0,
    "porque": "Aberta ou fechada depende de os valores mobiliários estarem admitidos à negociação no mercado, e só companhia registrada na CVM pode negociá-los ali.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-sociedades-anonimas-15-2",
    "leiId": "sociedades-anonimas",
    "numero": "15",
    "ref": "LSA · Art. 15",
    "area": "Empresarial",
    "q": "Companhia pretende emitir ações preferenciais sem direito a voto em número correspondente a dois terços do total das ações emitidas. Segundo a Lei das Sociedades por Ações:",
    "alts": [
      "A emissão é permitida até dois terços do total das ações emitidas.",
      "Não existem ações de fruição, apenas ordinárias e preferenciais.",
      "O número de ações preferenciais sem direito a voto, ou sujeitas a restrição no exercício desse direito, não pode ultrapassar 50% do total das ações emitidas.",
      "O limite de 50% vale apenas para companhias fechadas."
    ],
    "certa": 2,
    "porque": "As ações são ordinárias, preferenciais ou de fruição, e as preferenciais sem voto ou com restrição de voto não podem passar de 50% do total emitido.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-sociedades-anonimas-132-3",
    "leiId": "sociedades-anonimas",
    "numero": "132",
    "ref": "LSA · Art. 132",
    "area": "Empresarial",
    "q": "Assinale a opção correta sobre a assembleia-geral ordinária na Lei das Sociedades por Ações.",
    "alts": [
      "Ela deve ocorrer a cada dois anos.",
      "Ela deve ocorrer nos seis primeiros meses seguintes ao término do exercício social.",
      "Ela serve apenas para eleger administradores, sem tomar contas nem votar demonstrações financeiras.",
      "Anualmente, nos quatro primeiros meses seguintes ao término do exercício social, deve haver assembleia-geral para tomar as contas dos administradores e votar as demonstrações financeiras, deliberar sobre destinação do lucro líquido e distribuição de dividendos, eleger administradores e membros do conselho fiscal quando for o caso e aprovar a correção da expressão monetária do capital social.",
      "Ela não pode deliberar sobre distribuição de dividendos."
    ],
    "certa": 3,
    "porque": "A assembleia-geral ordinária é anual, nos quatro primeiros meses após o exercício, com as matérias listadas no art. 132.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-sociedades-anonimas-202-4",
    "leiId": "sociedades-anonimas",
    "numero": "202",
    "ref": "LSA · Art. 202",
    "area": "Empresarial",
    "q": "Estatuto de companhia é omisso sobre dividendo obrigatório e a assembleia-geral delibera alterá-lo para introduzir dividendo obrigatório de 10% do lucro líquido ajustado. Segundo a Lei das Sociedades por Ações, nessa alteração o dividendo obrigatório:",
    "alts": [
      "Não poderá ser inferior a 25% do lucro líquido ajustado nos termos legais.",
      "Pode ser fixado em qualquer percentual, inclusive 10%.",
      "Deve ser sempre de metade do lucro líquido ajustado, também nessa hipótese de alteração.",
      "Não pode ser introduzido se o estatuto era omisso."
    ],
    "certa": 0,
    "porque": "Quando o estatuto omisso é alterado para introduzir a norma, o dividendo obrigatório não pode ser inferior a 25% do lucro líquido ajustado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-propriedade-industrial-8-1",
    "leiId": "propriedade-industrial",
    "numero": "8",
    "ref": "LPI · Art. 8º",
    "area": "Empresarial",
    "q": "Assinale a opção correta sobre patenteabilidade de invenção.",
    "alts": [
      "Basta o requisito da novidade para a invenção ser patenteável.",
      "É patenteável a invenção que atenda aos requisitos de novidade, atividade inventiva e aplicação industrial.",
      "A aplicação industrial é dispensável para patente de invenção.",
      "Atividade inventiva é requisito apenas do modelo de utilidade.",
      "O registro de marca confere patente de invenção ao titular."
    ],
    "certa": 1,
    "porque": "A invenção patenteável precisa reunir novidade, atividade inventiva e aplicação industrial.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-propriedade-industrial-40-2",
    "leiId": "propriedade-industrial",
    "numero": "40",
    "ref": "LPI · Art. 40",
    "area": "Empresarial",
    "q": "Inventor obtém patente de invenção e, separadamente, patente de modelo de utilidade, ambas depositadas na mesma data. Segundo a Lei da Propriedade Industrial, os prazos de vigência são:",
    "alts": [
      "Invenção por quinze anos e modelo de utilidade por vinte anos, contados da concessão.",
      "Ambas por dez anos, contados da concessão e prorrogáveis por períodos iguais.",
      "Patente de invenção por vinte anos e de modelo de utilidade por quinze anos, contados da data de depósito.",
      "Invenção por vinte anos e modelo de utilidade por quinze anos, contados da data de concessão."
    ],
    "certa": 2,
    "porque": "A patente de invenção vigora por vinte anos e a de modelo de utilidade por quinze anos, contados do depósito.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-propriedade-industrial-174-3",
    "leiId": "propriedade-industrial",
    "numero": "174",
    "ref": "LPI · Art. 174",
    "area": "Empresarial",
    "q": "Assinale a opção correta sobre a ação para declarar a nulidade do registro de marca.",
    "alts": [
      "Prescreve em dez anos, contados do depósito do pedido.",
      "Prescreve em três anos, contados da concessão do registro.",
      "É imprescritível.",
      "Prescreve em cinco anos, contados da data da concessão do registro.",
      "Prescreve em cinco anos, contados do primeiro uso da marca."
    ],
    "certa": 3,
    "porque": "A ação de nulidade do registro de marca prescreve em cinco anos contados da concessão.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-direitos-autorais-8-1",
    "leiId": "direitos-autorais",
    "numero": "8",
    "ref": "LDA · Art. 8º",
    "area": "Empresarial",
    "q": "Empresa quer exclusividade, como direito autoral, sobre a ideia de um método de gestão e sobre nome isolado de produto. Segundo a Lei de Direitos Autorais:",
    "alts": [
      "Ideias e nomes isolados são protegidos como obra autoral desde que tenham valor comercial.",
      "Não são objeto de proteção como direitos autorais as ideias, procedimentos normativos, sistemas, métodos, projetos ou conceitos matemáticos como tais, nem os nomes e títulos isolados.",
      "A ideia de método só é protegida se registrada como obra literária.",
      "Método de gestão é protegido se gerar lucro a quem o concebeu."
    ],
    "certa": 1,
    "porque": "A lei exclui da proteção autoral ideias, métodos e conceitos como tais, bem como nomes e títulos isolados.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-direitos-autorais-24-2",
    "leiId": "direitos-autorais",
    "numero": "24",
    "ref": "LDA · Art. 24",
    "area": "Empresarial",
    "q": "Assinale a opção correta sobre direitos morais do autor.",
    "alts": [
      "O autor só pode reivindicar a autoria da obra até setenta anos após sua morte.",
      "O autor não pode opor-se a modificação que prejudique a obra ou o atinja em reputação ou honra.",
      "São direitos morais do autor, entre outros, reivindicar a qualquer tempo a autoria da obra, ter nome, pseudônimo ou sinal convencional indicado na utilização, conservar a obra inédita e assegurar sua integridade, opondo-se a modificações ou atos que possam prejudicá-la ou atingi-lo em reputação ou honra.",
      "O autor nunca pode retirar de circulação obra cuja utilização afronte sua reputação e imagem.",
      "Com a morte do autor, nenhum direito moral se transmite aos sucessores."
    ],
    "certa": 2,
    "porque": "Os direitos morais incluem reivindicar autoria a qualquer tempo, indicação do nome, conservar a obra inédita e assegurar sua integridade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-direitos-autorais-41-3",
    "leiId": "direitos-autorais",
    "numero": "41",
    "ref": "LDA · Art. 41",
    "area": "Empresarial",
    "q": "Autor falece deixando obra literária e também obra póstuma. Segundo a Lei de Direitos Autorais, os direitos patrimoniais do autor:",
    "alts": [
      "Perduram por setenta anos contados da publicação de cada obra.",
      "Perduram por cinquenta anos contados do falecimento.",
      "Perduram por setenta anos contados da data exata do falecimento.",
      "Perduram por setenta anos contados de 1º de janeiro do ano subsequente ao falecimento, aplicando-se o mesmo prazo às obras póstumas."
    ],
    "certa": 3,
    "porque": "Os direitos patrimoniais duram setenta anos contados de 1º de janeiro do ano seguinte ao falecimento, inclusive para obras póstumas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-maria-da-penha-5-1",
    "leiId": "maria-da-penha",
    "numero": "5",
    "ref": "Lei Maria da Penha · Art. 5º",
    "area": "Social",
    "q": "Marina rompeu o namoro há meses e nunca morou com o ex-companheiro, que passou a persegui-la e ameaçá-la por mensagens. À luz da Lei Maria da Penha, a conduta:",
    "alts": [
      "Pode configurar violência doméstica e familiar, pois a lei alcança qualquer relação íntima de afeto em que o agressor conviva ou tenha convivido com a ofendida, independentemente de coabitação.",
      "Não se enquadra na lei, pois nunca houve coabitação entre eles.",
      "Só se enquadra se houver lesão corporal comprovada por exame.",
      "Só se enquadra se o fato ocorrer dentro da residência da vítima."
    ],
    "certa": 0,
    "porque": "O art. 5º, III, inclui a relação íntima de afeto atual ou pretérita, independentemente de coabitação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-maria-da-penha-7-1",
    "leiId": "maria-da-penha",
    "numero": "7",
    "ref": "Lei Maria da Penha · Art. 7º",
    "area": "Social",
    "q": "Assinale a opção correta acerca das formas de violência doméstica e familiar contra a mulher previstas na Lei n.º 11.340/2006.",
    "alts": [
      "Impedir a mulher de usar método contraceptivo é conduta estranha às formas de violência previstas na lei.",
      "A violência psicológica exige, necessariamente, agressão física concomitante.",
      "Calúnia, difamação e injúria contra a mulher configuram violência patrimonial.",
      "A retenção dos documentos pessoais e dos instrumentos de trabalho da mulher configura violência patrimonial.",
      "O rol do art. 7º é taxativo, não admitindo outras formas de violência."
    ],
    "certa": 3,
    "porque": "Retenção de documentos e instrumentos de trabalho é violência patrimonial (art. 7º, IV); calúnia/difamação/injúria é violência moral (V) e o rol é exemplificativo ('entre outras').",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-maria-da-penha-18-1",
    "leiId": "maria-da-penha",
    "numero": "18",
    "ref": "Lei Maria da Penha · Art. 18",
    "area": "Social",
    "q": "Recebido pelo juiz o expediente com o pedido de medidas protetivas de urgência formulado por Paula, o prazo legal para que ele conheça do pedido e decida sobre as medidas é de:",
    "alts": [
      "24 horas.",
      "5 dias.",
      "48 horas.",
      "10 dias."
    ],
    "certa": 2,
    "porque": "O art. 18 fixa 48 horas para o juiz decidir sobre as medidas protetivas, comunicar o Ministério Público e, se for o caso, determinar a apreensão de arma de fogo.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-maria-da-penha-22-1",
    "leiId": "maria-da-penha",
    "numero": "22",
    "ref": "Lei Maria da Penha · Art. 22",
    "area": "Social",
    "q": "Constatada a prática de violência doméstica e familiar contra a mulher, assinale a opção correta quanto às medidas protetivas de urgência que o juiz pode aplicar ao agressor.",
    "alts": [
      "O afastamento do lar só pode ser imposto após o trânsito em julgado da condenação penal.",
      "A proibição de contato com a ofendida não pode alcançar familiares e testemunhas.",
      "A prestação de alimentos provisionais ou provisórios não figura entre as medidas cabíveis.",
      "As medidas só podem ser aplicadas isoladamente, nunca em conjunto.",
      "O juiz pode, de imediato, determinar o afastamento do agressor do lar e proibir sua aproximação da ofendida, fixando limite mínimo de distância."
    ],
    "certa": 4,
    "porque": "O art. 22 permite aplicar de imediato, em conjunto ou separadamente, afastamento do lar (II) e proibição de aproximação com distância mínima (III, a).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-estatuto-idoso-1-1",
    "leiId": "estatuto-idoso",
    "numero": "1",
    "ref": "Estatuto da Pessoa Idosa · Art. 1º",
    "area": "Social",
    "q": "Seu Antônio completou 60 anos e procura saber se já é alcançado pelo Estatuto da Pessoa Idosa. Segundo a lei, o Estatuto regula os direitos assegurados às pessoas com idade:",
    "alts": [
      "Igual ou superior a 60 anos.",
      "Igual ou superior a 65 anos.",
      "Superior a 60 anos, a partir dos 61.",
      "Igual ou superior a 55 anos, se aposentadas."
    ],
    "certa": 0,
    "porque": "O art. 1º destina o Estatuto às pessoas com idade igual ou superior a 60 anos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-estatuto-idoso-3-1",
    "leiId": "estatuto-idoso",
    "numero": "3",
    "ref": "Estatuto da Pessoa Idosa · Art. 3º",
    "area": "Social",
    "q": "Acerca da prioridade assegurada à pessoa idosa, assinale a opção correta.",
    "alts": [
      "A garantia de prioridade é dever exclusivo do poder público, sem participação da família ou da sociedade.",
      "O atendimento preferencial imediato e individualizado restringe-se aos órgãos públicos, não alcançando prestadores privados de serviços à população.",
      "A priorização do atendimento pela própria família é vedada, devendo prevalecer o atendimento asilar.",
      "É obrigação da família, da comunidade, da sociedade e do poder público assegurar à pessoa idosa, com absoluta prioridade, direitos como vida, saúde, dignidade e convivência familiar e comunitária.",
      "A prioridade compreende apenas o atendimento preferencial, sem preferência na formulação de políticas sociais públicas."
    ],
    "certa": 3,
    "porque": "O art. 3º impõe a obrigação compartilhada com absoluta prioridade, e o § 1º inclui atendimento preferencial em órgãos públicos e privados e preferência em políticas sociais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-estatuto-idoso-15-1",
    "leiId": "estatuto-idoso",
    "numero": "15",
    "ref": "Estatuto da Pessoa Idosa · Art. 15",
    "area": "Social",
    "q": "Dona Rita, 72 anos, busca atendimento no SUS e é informada de que, por ser idosa, só teria direito a consultas, sem atenção às doenças que afetam preferencialmente pessoas idosas. A informação está:",
    "alts": [
      "Incorreta, pois é assegurada atenção integral à saúde da pessoa idosa pelo SUS, com acesso universal e igualitário, incluindo atenção especial às doenças que afetam preferencialmente os idosos.",
      "Correta, pois a atenção integral depende de plano de saúde privado.",
      "Incorreta apenas quanto ao local, pois o atendimento deve ser domiciliar em todos os casos.",
      "Correta, pois o SUS garante apenas atendimento ambulatorial básico ao idoso."
    ],
    "certa": 0,
    "porque": "O art. 15 assegura atenção integral pelo SUS, acesso universal e igualitário e atenção especial às doenças prevalentes nos idosos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-estatuto-idoso-39-1",
    "leiId": "estatuto-idoso",
    "numero": "39",
    "ref": "Estatuto da Pessoa Idosa · Art. 39",
    "area": "Social",
    "q": "Sobre a gratuidade no transporte coletivo prevista no Estatuto da Pessoa Idosa, assinale a opção correta.",
    "alts": [
      "A gratuidade alcança os serviços seletivos e especiais prestados paralelamente aos regulares.",
      "O acesso à gratuidade exige carteira específica emitida pelo município.",
      "A gratuidade é assegurada a partir dos 60 anos em todo o país, sem margem para legislação local.",
      "Nos veículos, devem ser reservados 5% dos assentos para pessoas idosas.",
      "Para ter acesso à gratuidade, basta à pessoa idosa apresentar qualquer documento pessoal que faça prova de sua idade, assegurada aos maiores de 65 anos nos transportes coletivos públicos urbanos e semi-urbanos."
    ],
    "certa": 4,
    "porque": "Maiores de 65 anos têm gratuidade urbana/semi-urbana (exceto seletivos/especiais), bastando documento que prove a idade; assentos reservados são 10% e, entre 60 e 65, decide a legislação local.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-inclusao-2-1",
    "leiId": "inclusao",
    "numero": "2",
    "ref": "Lei Brasileira de Inclusão · Art. 2º",
    "area": "Social",
    "q": "Lucas tem impedimento de longo prazo de natureza sensorial que, em interação com barreiras do ambiente, obstrui sua participação plena na sociedade em igualdade de condições. Pela Lei Brasileira de Inclusão, Lucas:",
    "alts": [
      "Só é pessoa com deficiência se o impedimento for exclusivamente físico.",
      "É considerado pessoa com deficiência, pois a lei adota impedimento de longo prazo em interação com barreiras.",
      "Só é pessoa com deficiência após avaliação exclusivamente médica, sem considerar barreiras.",
      "Não é pessoa com deficiência, pois a lei exige incapacidade total para o trabalho."
    ],
    "certa": 1,
    "porque": "O art. 2º define pessoa com deficiência pelo impedimento de longo prazo (físico, mental, intelectual ou sensorial) em interação com barreiras.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inclusao-6-1",
    "leiId": "inclusao",
    "numero": "6",
    "ref": "Lei Brasileira de Inclusão · Art. 6º",
    "area": "Social",
    "q": "Assinale a opção correta acerca da capacidade civil da pessoa com deficiência.",
    "alts": [
      "A deficiência afeta a plena capacidade civil, impedindo o casamento sem autorização judicial.",
      "É permitida a esterilização compulsória da pessoa com deficiência, mediante decisão médica.",
      "A deficiência não afeta a plena capacidade civil, inclusive para casar-se, constituir união estável e conservar sua fertilidade, sendo vedada a esterilização compulsória.",
      "A pessoa com deficiência não pode exercer guarda, tutela, curatela ou adoção.",
      "O exercício de direitos sexuais e reprodutivos depende de curador."
    ],
    "certa": 2,
    "porque": "O art. 6º afirma que a deficiência não afeta a plena capacidade civil, incluindo casamento, direitos reprodutivos e vedação da esterilização compulsória.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-inclusao-28-1",
    "leiId": "inclusao",
    "numero": "28",
    "ref": "Lei Brasileira de Inclusão · Art. 28",
    "area": "Social",
    "q": "Uma rede pública recusa matrícula de aluno com deficiência alegando não ter estrutura, e orienta a família a procurar escola especial. Diante da Lei Brasileira de Inclusão, incumbe ao poder público:",
    "alts": [
      "Manter escolas segregadas como regra para alunos com deficiência.",
      "Condicionar a matrícula ao pagamento, pela família, de profissional de apoio.",
      "Oferecer educação apenas no ensino fundamental aos alunos com deficiência.",
      "Assegurar sistema educacional inclusivo em todos os níveis e modalidades, com serviços e recursos de acessibilidade que eliminem barreiras."
    ],
    "certa": 3,
    "porque": "O art. 28, I e II, impõe ao poder público sistema educacional inclusivo em todos os níveis, com acessibilidade e eliminação de barreiras.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-inclusao-84-1",
    "leiId": "inclusao",
    "numero": "84",
    "ref": "Lei Brasileira de Inclusão · Art. 84",
    "area": "Social",
    "q": "Acerca da curatela da pessoa com deficiência, assinale a opção correta.",
    "alts": [
      "A curatela é a regra e deve durar o maior tempo possível.",
      "É vedada a adoção de processo de tomada de decisão apoiada.",
      "A pessoa com deficiência não tem direito ao exercício de sua capacidade legal em igualdade de condições.",
      "Os curadores estão dispensados de prestar contas ao juiz.",
      "A definição de curatela constitui medida protetiva extraordinária, proporcional às necessidades e circunstâncias de cada caso, e durará o menor tempo possível."
    ],
    "certa": 4,
    "porque": "O art. 84 assegura capacidade legal em igualdade; a curatela é extraordinária, proporcional e pelo menor tempo possível, com contas anuais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-ldb-4-1",
    "leiId": "ldb",
    "numero": "4",
    "ref": "LDB · Art. 4º",
    "area": "Social",
    "q": "Pais de uma criança de 5 anos procuram vaga gratuita em pré-escola pública. Segundo a LDB, o dever do Estado com educação escolar pública garante:",
    "alts": [
      "Educação básica obrigatória e gratuita dos 4 aos 17 anos, organizada em pré-escola, ensino fundamental e ensino médio.",
      "Educação básica gratuita apenas dos 6 aos 14 anos.",
      "Pré-escola gratuita somente para famílias de baixa renda comprovada.",
      "Ensino médio gratuito apenas mediante exame de seleção."
    ],
    "certa": 0,
    "porque": "O art. 4º, I, garante educação básica obrigatória e gratuita dos 4 aos 17 anos (pré-escola, fundamental e médio).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-ldb-24-1",
    "leiId": "ldb",
    "numero": "24",
    "ref": "LDB · Art. 24",
    "area": "Social",
    "q": "Assinale a opção correta quanto à organização da educação básica nos níveis fundamental e médio, conforme a LDB.",
    "alts": [
      "A carga horária mínima anual é de 600 horas para o ensino fundamental e de 800 para o médio.",
      "A carga horária mínima anual será de 800 horas para o ensino fundamental e de 1.000 horas para o ensino médio, distribuídas por, no mínimo, 200 dias de efetivo trabalho escolar.",
      "O mínimo de dias de efetivo trabalho escolar é de 180, incluído o tempo dos exames finais.",
      "A classificação na primeira série do ensino fundamental pode ser feita por promoção.",
      "É vedada a progressão parcial nos estabelecimentos que adotam progressão regular por série."
    ],
    "certa": 1,
    "porque": "O art. 24, I, fixa 800h (fundamental) e 1.000h (médio), em no mínimo 200 dias, excluídos os exames finais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-ldb-32-1",
    "leiId": "ldb",
    "numero": "32",
    "ref": "LDB · Art. 32",
    "area": "Social",
    "q": "Uma escola pública informa que o ensino fundamental dura 8 anos e começa aos 7. A informação contraria a LDB, segundo a qual o ensino fundamental obrigatório:",
    "alts": [
      "Dura 8 anos e inicia-se aos 6 anos.",
      "Dura 9 anos, mas é pago na escola pública a partir do 6º ano.",
      "Dura 9 anos, é gratuito na escola pública e inicia-se aos 6 anos de idade.",
      "Dura 10 anos e inicia-se aos 5 anos."
    ],
    "certa": 2,
    "porque": "O art. 32 fixa ensino fundamental obrigatório de 9 anos, gratuito na escola pública, iniciando-se aos 6 anos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-ldb-59-1",
    "leiId": "ldb",
    "numero": "59",
    "ref": "LDB · Art. 59",
    "area": "Social",
    "q": "Quanto aos educandos com deficiência, transtornos globais do desenvolvimento e altas habilidades ou superdotação, os sistemas de ensino assegurarão, segundo a LDB:",
    "alts": [
      "Currículos idênticos aos demais, sem adaptações, em nome da igualdade formal.",
      "Terminalidade específica apenas aos superdotados e aceleração apenas aos educandos com deficiência.",
      "Professores sem especialização, pois o atendimento especializado é dispensável.",
      "Currículos, métodos, técnicas, recursos educativos e organização específicos para atender às suas necessidades, além de terminalidade específica e aceleração conforme o caso.",
      "Educação especial para o trabalho apenas para quem revelar capacidade de inserção no trabalho competitivo."
    ],
    "certa": 3,
    "porque": "O art. 59 assegura currículos e recursos específicos (I), terminalidade específica/aceleração (II) e professores especializados (III).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-sus-4-1",
    "leiId": "sus",
    "numero": "4",
    "ref": "Lei do SUS · Art. 4º",
    "area": "Social",
    "q": "Um hospital privado conveniado afirma que, por ser privado, jamais pode integrar o SUS. À luz da Lei n.º 8.080/1990, a afirmação é:",
    "alts": [
      "Incorreta, pois a iniciativa privada poderá participar do SUS em caráter complementar.",
      "Correta, pois o SUS é composto exclusivamente por órgãos públicos.",
      "Correta, salvo se o hospital for fundação mantida pelo Poder Público.",
      "Incorreta, pois a iniciativa privada participa do SUS em caráter principal e substitutivo."
    ],
    "certa": 0,
    "porque": "O SUS é o conjunto de ações e serviços públicos, mas a iniciativa privada pode participar em caráter complementar (art. 4º, § 2º).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-sus-7-1",
    "leiId": "sus",
    "numero": "7",
    "ref": "Lei do SUS · Art. 7º",
    "area": "Social",
    "q": "Assinale a opção que apresenta princípio que rege as ações e serviços públicos de saúde e os serviços privados contratados ou conveniados que integram o SUS.",
    "alts": [
      "Seletividade de acesso conforme a renda do usuário.",
      "Fragmentação da assistência, com separação entre ações preventivas e curativas.",
      "Exclusão da comunidade das decisões sobre os serviços de saúde.",
      "Sigilo das informações sobre a saúde perante a própria pessoa assistida.",
      "Universalidade de acesso aos serviços de saúde em todos os níveis de assistência e integralidade de assistência."
    ],
    "certa": 4,
    "porque": "O art. 7º, I, II, V e VIII, consagra universalidade, integralidade, direito à informação e participação da comunidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-sus-19-1",
    "leiId": "sus",
    "numero": "19",
    "ref": "Lei do SUS · Art. 19",
    "area": "Social",
    "q": "No Distrito Federal, discute-se se suas competências em saúde são apenas as dos Municípios, cabendo à União as de Estado. Pela Lei do SUS, ao Distrito Federal competem:",
    "alts": [
      "Apenas as atribuições reservadas aos Municípios.",
      "As atribuições reservadas aos Estados e aos Municípios.",
      "Apenas as atribuições reservadas aos Estados.",
      "Nenhuma atribuição, por não ser ente federativo para fins de saúde."
    ],
    "certa": 1,
    "porque": "O art. 19 atribui ao Distrito Federal as competências reservadas aos Estados e aos Municípios.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-sus-33-1",
    "leiId": "sus",
    "numero": "33",
    "ref": "Lei do SUS · Art. 33",
    "area": "Social",
    "q": "Acerca dos recursos financeiros do SUS, assinale a opção correta.",
    "alts": [
      "É vedada a fiscalização dos Conselhos de Saúde sobre a movimentação dos recursos.",
      "Na esfera federal, os recursos são administrados diretamente pelos Municípios, sem participação do Ministério da Saúde.",
      "Os recursos serão depositados em conta especial, em cada esfera de atuação, e movimentados sob fiscalização dos respectivos Conselhos de Saúde.",
      "Constatada malversação de recursos repassados, nada pode fazer o Ministério da Saúde.",
      "Os recursos do SUS não podem ter origem no Orçamento da Seguridade Social."
    ],
    "certa": 2,
    "porque": "O art. 33 exige conta especial por esfera, fiscalização dos Conselhos de Saúde e administração federal pelo Ministério da Saúde via Fundo Nacional de Saúde.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-licitacoes-5-1",
    "leiId": "licitacoes",
    "numero": "5",
    "ref": "Lei 14.133/2021 · Art. 5º",
    "area": "Administrativo",
    "q": "Na aplicação da Lei n.º 14.133/2021, serão observados, entre outros, os princípios:",
    "alts": [
      "Da pessoalidade na escolha do contratado, em nome da confiança.",
      "Da discricionariedade plena, afastada a vinculação ao edital.",
      "Do sigilo das propostas mesmo após o julgamento, vedada a publicidade.",
      "Da legalidade, da impessoalidade, da moralidade, da publicidade e da eficiência, bem como os da segregação de funções, da vinculação ao edital e do julgamento objetivo.",
      "Apenas os princípios expressos na Constituição, sem princípios próprios da lei de licitações."
    ],
    "certa": 3,
    "porque": "O art. 5º lista, além do LIMPE, princípios como segregação de funções, vinculação ao edital, julgamento objetivo e desenvolvimento nacional sustentável.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-licitacoes-11-1",
    "leiId": "licitacoes",
    "numero": "11",
    "ref": "Lei 14.133/2021 · Art. 11",
    "area": "Administrativo",
    "q": "Uma prefeitura licita a compra de equipamentos buscando apenas o menor preço imediato, sem considerar o ciclo de vida do objeto, e tolera preço manifestamente inexequível. Segundo a Lei n.º 14.133/2021, o processo licitatório tem por objetivos, entre outros:",
    "alts": [
      "Assegurar a seleção da proposta apta a gerar o resultado de contratação mais vantajoso, inclusive quanto ao ciclo de vida do objeto, e evitar contratações com sobrepreço ou preços manifestamente inexequíveis.",
      "Selecionar a proposta mais barata no ato, ainda que inexequível.",
      "Favorecer licitante local, ainda que sem isonomia.",
      "Desestimular a inovação para preservar fornecedores tradicionais."
    ],
    "certa": 0,
    "porque": "O art. 11, I e III, busca a proposta mais vantajosa inclusive no ciclo de vida e evitar sobrepreço, preços inexequíveis e superfaturamento.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-licitacoes-28-1",
    "leiId": "licitacoes",
    "numero": "28",
    "ref": "Lei 14.133/2021 · Art. 28",
    "area": "Administrativo",
    "q": "Assinale a opção correta acerca das modalidades de licitação previstas na Lei n.º 14.133/2021.",
    "alts": [
      "O concurso é procedimento auxiliar, e não modalidade de licitação.",
      "A tomada de preços e o convite permanecem modalidades autônomas na nova lei.",
      "A Administração pode criar modalidade própria por decreto, combinando pregão e leilão.",
      "O diálogo competitivo foi extinto pela Lei n.º 14.133/2021.",
      "São modalidades o pregão, a concorrência, o concurso, o leilão e o diálogo competitivo, sendo vedada a criação de outras ou a combinação entre elas."
    ],
    "certa": 4,
    "porque": "O art. 28 lista pregão, concorrência, concurso, leilão e diálogo competitivo e veda criar ou combinar modalidades (§ 2º).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-licitacoes-74-1",
    "leiId": "licitacoes",
    "numero": "74",
    "ref": "Lei 14.133/2021 · Art. 74",
    "area": "Administrativo",
    "q": "Um município quer contratar, sem licitação, cantor consagrado pela opinião pública, por meio de empresário exclusivo, para festa oficial. À luz da Lei n.º 14.133/2021, a contratação direta:",
    "alts": [
      "É vedada, pois artista só pode ser contratado por pregão.",
      "Pode ocorrer por inexigibilidade, pois é inexigível a licitação quando inviável a competição, como na contratação de profissional do setor artístico consagrado, diretamente ou por empresário exclusivo.",
      "Só cabe por dispensa em razão do valor, qualquer que seja o preço.",
      "Exige concurso prévio entre artistas consagrados."
    ],
    "certa": 1,
    "porque": "O art. 74, II, prevê inexigibilidade para profissional do setor artístico consagrado pela crítica ou opinião pública, direto ou via empresário exclusivo.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-licitacoes-75-1",
    "leiId": "licitacoes",
    "numero": "75",
    "ref": "Lei 14.133/2021 · Art. 75",
    "area": "Administrativo",
    "q": "É dispensável a licitação, segundo a Lei n.º 14.133/2021:",
    "alts": [
      "Para qualquer contratação de serviços de publicidade, sem limite de valor.",
      "Sempre que a Administração julgar inconveniente competir, sem hipótese legal específica.",
      "Para contratação que envolva valores inferiores a R$ 50.000,00, no caso de outros serviços e compras, e inferiores a R$ 100.000,00 em obras e serviços de engenharia ou manutenção de veículos automotores.",
      "Para obras de engenharia de qualquer valor, desde que haja urgência alegada.",
      "Apenas para compras internacionais."
    ],
    "certa": 2,
    "porque": "O art. 75, I e II, dispensa licitação abaixo de R$ 100 mil (engenharia/manutenção de veículos) e de R$ 50 mil (outros serviços e compras), nos valores do texto legal.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-licitacoes-141-1",
    "leiId": "licitacoes",
    "numero": "141",
    "ref": "Lei 14.133/2021 · Art. 141",
    "area": "Administrativo",
    "q": "Um órgão decide pagar fornecedor mais recente antes dos demais, sem justificativa, alegando conveniência interna. Segundo a Lei n.º 14.133/2021, no dever de pagamento a Administração deve:",
    "alts": [
      "Pagar na ordem que preferir, sem critério legal.",
      "Observar ordem cronológica única, sem subdivisão por categoria de contrato.",
      "Priorizar sempre o maior contrato, independentemente da cronologia.",
      "Observar a ordem cronológica para cada fonte diferenciada de recursos, subdividida por categorias como fornecimento de bens, locações, prestação de serviços e obras, só alterável nas hipóteses legais, com prévia justificativa e comunicação ao controle interno e ao tribunal de contas."
    ],
    "certa": 3,
    "porque": "O art. 141 impõe ordem cronológica por fonte e categoria; a alteração exige justificativa prévia e comunicação ao controle interno e ao tribunal de contas, nas hipóteses do § 1º.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-processo-adm-2-1",
    "leiId": "processo-adm",
    "numero": "2",
    "ref": "Lei 9.784/1999 · Art. 2º",
    "area": "Administrativo",
    "q": "Assinale a opção correta acerca dos princípios e critérios do processo administrativo federal.",
    "alts": [
      "A Administração pode renunciar livremente a poderes e competências, mesmo sem autorização em lei.",
      "É permitida a promoção pessoal de agentes ou autoridades nos atos administrativos.",
      "Sanções podem ser impostas em medida superior à estritamente necessária ao interesse público.",
      "A divulgação oficial dos atos é vedada como regra, prevalecendo o sigilo.",
      "A Administração obedecerá, dentre outros, aos princípios da legalidade, finalidade, motivação, razoabilidade, proporcionalidade, moralidade, ampla defesa, contraditório, segurança jurídica, interesse público e eficiência."
    ],
    "certa": 4,
    "porque": "O art. 2º lista os princípios e, no parágrafo único, veda renúncia sem lei, promoção pessoal e sanção além do necessário.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-processo-adm-3-1",
    "leiId": "processo-adm",
    "numero": "3",
    "ref": "Lei 9.784/1999 · Art. 3º",
    "area": "Administrativo",
    "q": "Beatriz é interessada em processo administrativo federal e quer acompanhar a tramitação, ver os autos e apresentar documentos antes da decisão. Segundo a Lei n.º 9.784/1999, Beatriz:",
    "alts": [
      "Tem direito a ter ciência da tramitação, vista dos autos, cópias de documentos, conhecer as decisões e formular alegações e apresentar documentos antes da decisão.",
      "Não tem direito a vista dos autos antes da decisão final.",
      "Só pode se manifestar por advogado, sendo obrigatória a representação em todos os casos.",
      "Pode apresentar documentos apenas depois de proferida a decisão."
    ],
    "certa": 0,
    "porque": "O art. 3º, II a IV, garante ciência, vista, cópias, alegações e documentos antes da decisão, e assistência facultativa por advogado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-processo-adm-53-1",
    "leiId": "processo-adm",
    "numero": "53",
    "ref": "Lei 9.784/1999 · Art. 53",
    "area": "Administrativo",
    "q": "Acerca da anulação e da revogação de atos administrativos, assinale a opção correta.",
    "alts": [
      "A Administração pode anular atos válidos por mera conveniência, sem respeitar direitos adquiridos.",
      "A Administração deve anular seus próprios atos quando eivados de vício de legalidade e pode revogá-los por motivo de conveniência ou oportunidade, respeitados os direitos adquiridos.",
      "Atos ilegais só podem ser anulados pelo Poder Judiciário.",
      "Revogação e anulação têm o mesmo fundamento: vício de legalidade.",
      "Direitos adquiridos não limitam a revogação."
    ],
    "certa": 1,
    "porque": "O art. 53 distingue: anulação obrigatória por vício de legalidade; revogação discricionária por conveniência/oportunidade, respeitados direitos adquiridos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-processo-adm-54-1",
    "leiId": "processo-adm",
    "numero": "54",
    "ref": "Lei 9.784/1999 · Art. 54",
    "area": "Administrativo",
    "q": "Há seis anos, um órgão concedeu benefício favorável a Carlos, sem má-fé dele. Agora pretende anular o ato por vício de legalidade. Segundo a Lei n.º 9.784/1999:",
    "alts": [
      "A anulação é possível a qualquer tempo, sem prazo.",
      "O prazo é de dez anos, ainda em curso.",
      "O direito de anular decaiu, pois é de cinco anos o prazo para anular atos de que decorram efeitos favoráveis aos destinatários, salvo comprovada má-fé.",
      "O prazo é de dois anos, mas só conta da descoberta do vício."
    ],
    "certa": 2,
    "porque": "O art. 54 fixa decadência de cinco anos, da data do ato, salvo má-fé comprovada.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-processo-adm-59-1",
    "leiId": "processo-adm",
    "numero": "59",
    "ref": "Lei 9.784/1999 · Art. 59",
    "area": "Administrativo",
    "q": "Salvo disposição legal específica, o prazo para interposição de recurso administrativo, contado da ciência ou divulgação oficial da decisão recorrida, é de:",
    "alts": [
      "Cinco dias.",
      "Dez dias.",
      "Quinze dias.",
      "Trinta dias.",
      "Sessenta dias."
    ],
    "certa": 1,
    "porque": "O art. 59 fixa dez dias para recorrer; a decisão do recurso, em regra, em até trinta dias, prorrogáveis por igual período com justificativa.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-improbidade-1-1",
    "leiId": "improbidade",
    "numero": "1",
    "ref": "Lei de Improbidade · Art. 1º",
    "area": "Administrativo",
    "q": "Um servidor, por descuido e sem vontade de alcançar resultado ilícito, comete erro no exercício da função. Para a Lei de Improbidade Administrativa, na redação vigente:",
    "alts": [
      "Basta a voluntariedade da conduta para configurar improbidade, ainda que culposa.",
      "A improbidade culposa continua punível nos mesmos termos da conduta dolosa.",
      "O mero exercício da função, mesmo sem ato doloso com fim ilícito, gera responsabilidade por improbidade.",
      "Consideram-se atos de improbidade as condutas dolosas tipificadas nos arts. 9º, 10 e 11, sendo dolo a vontade livre e consciente de alcançar o resultado ilícito, não bastando a voluntariedade."
    ],
    "certa": 3,
    "porque": "O art. 1º, §§ 1º a 3º, exige conduta dolosa tipificada; dolo é vontade livre e consciente do resultado ilícito e o mero exercício da função afasta a responsabilidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-improbidade-9-1",
    "leiId": "improbidade",
    "numero": "9",
    "ref": "Lei de Improbidade · Art. 9º",
    "area": "Administrativo",
    "q": "Constitui ato de improbidade administrativa importando enriquecimento ilícito:",
    "alts": [
      "Frustrar o caráter concorrencial de concurso público, sem vantagem patrimonial indevida.",
      "Cometer erro culposo de cálculo sem auferir vantagem patrimonial.",
      "Negar publicidade a ato oficial, sem qualquer vantagem patrimonial.",
      "Deixar de prestar contas, ainda que sem enriquecimento.",
      "Receber, para si ou para outrem, dinheiro ou qualquer vantagem econômica a título de comissão ou presente de quem tenha interesse que possa ser atingido por ação ou omissão decorrente das atribuições do agente público, mediante ato doloso."
    ],
    "certa": 4,
    "porque": "O art. 9º, I, tipifica como enriquecimento ilícito receber vantagem de interessado atingido pelas atribuições do agente; as demais hipóteses são do art. 11 ou sem dolo/vantagem.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-improbidade-11-1",
    "leiId": "improbidade",
    "numero": "11",
    "ref": "Lei de Improbidade · Art. 11",
    "area": "Administrativo",
    "q": "Um agente, dolosamente e para beneficiar terceiro, frustra o caráter concorrencial de procedimento licitatório, em ofensa à imparcialidade. A conduta, pela Lei de Improbidade:",
    "alts": [
      "Constitui ato de improbidade que atenta contra os princípios da administração pública, por violar deveres de honestidade, imparcialidade e legalidade.",
      "Não é improbidade, pois licitação frustrada só gera sanção contratual.",
      "Configura, necessariamente, enriquecimento ilícito do art. 9º, ainda sem vantagem patrimonial.",
      "Só é improbidade se houver dano ao erário comprovado em valor certo."
    ],
    "certa": 0,
    "porque": "O art. 11, V, tipifica frustrar, em ofensa à imparcialidade, o caráter concorrencial de concurso, chamamento ou licitação para benefício próprio ou de terceiros.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-improbidade-12-1",
    "leiId": "improbidade",
    "numero": "12",
    "ref": "Lei de Improbidade · Art. 12",
    "area": "Administrativo",
    "q": "Na hipótese de ato de improbidade do art. 9º (enriquecimento ilícito), o responsável está sujeito, entre outras cominações aplicáveis isolada ou cumulativamente conforme a gravidade, a:",
    "alts": [
      "Suspensão dos direitos políticos até 4 anos e multa de até duas vezes o dano.",
      "Suspensão dos direitos políticos até 14 anos, perda da função pública, multa civil equivalente ao valor do acréscimo patrimonial e proibição de contratar com o poder público por prazo não superior a 14 anos.",
      "Apenas advertência, se ressarcir o dano.",
      "Perda da função pública, vedada qualquer multa civil.",
      "Proibição de contratar por prazo indeterminado."
    ],
    "certa": 1,
    "porque": "O art. 12, I, prevê para o art. 9º suspensão de direitos políticos até 14 anos, multa igual ao acréscimo e proibição de contratar até 14 anos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-improbidade-17-1",
    "leiId": "improbidade",
    "numero": "17",
    "ref": "Lei de Improbidade · Art. 17",
    "area": "Administrativo",
    "q": "Constatado ato de improbidade, discute-se quem propõe a ação para aplicação das sanções e qual o foro. Segundo a Lei n.º 8.429/1992, a ação:",
    "alts": [
      "É proposta por qualquer cidadão, no foro do domicílio do réu.",
      "É proposta exclusivamente pela pessoa jurídica prejudicada, em rito sumário.",
      "Será proposta pelo Ministério Público, seguindo o procedimento comum do CPC, perante o foro do local onde ocorrer o dano ou da pessoa jurídica prejudicada.",
      "Dispensa processo judicial, bastando decisão administrativa sancionadora."
    ],
    "certa": 2,
    "porque": "O art. 17 atribui a ação ao Ministério Público, pelo procedimento comum do CPC, no foro do dano ou da pessoa jurídica prejudicada (§ 4º-A).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-ctb-29-1",
    "leiId": "ctb",
    "numero": "29",
    "ref": "CTB · Art. 29",
    "area": "Administrativo",
    "q": "Assinale a opção correta acerca das normas de circulação previstas no Código de Trânsito Brasileiro.",
    "alts": [
      "A circulação far-se-á, em regra, pelo lado esquerdo da via.",
      "O condutor não precisa guardar distância de segurança lateral e frontal.",
      "As faixas da esquerda destinam-se aos veículos mais lentos e de maior porte.",
      "Em rotatória não sinalizada, tem preferência quem nela já estiver circulando; nos demais cruzamentos não sinalizados, quem vier pela direita do condutor.",
      "Em cruzamento com rodovia, a preferência é sempre do fluxo que não vem da rodovia."
    ],
    "certa": 3,
    "porque": "O art. 29, I a IV, manda circular pela direita, guardar distância, dar preferência a quem circula na rotatória/rodovia ou vem pela direita, e reserva a esquerda à ultrapassagem e maior velocidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-ctb-165-1",
    "leiId": "ctb",
    "numero": "165",
    "ref": "CTB · Art. 165",
    "area": "Administrativo",
    "q": "Rafael dirige sob influência de álcool e é abordado em fiscalização. Pelo CTB, a conduta configura infração:",
    "alts": [
      "Gravíssima, com multa de dez vezes e suspensão do direito de dirigir por 12 meses, além de recolhimento da habilitação e retenção do veículo.",
      "Grave, com multa e retenção do veículo, sem suspensão.",
      "Média, punida só com multa simples.",
      "Leve, se não houver acidente."
    ],
    "certa": 0,
    "porque": "O art. 165 prevê infração gravíssima, multa (dez vezes), suspensão por 12 meses e medidas administrativas; na reincidência em 12 meses, a multa dobra.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-ctb-218-1",
    "leiId": "ctb",
    "numero": "218",
    "ref": "CTB · Art. 218",
    "area": "Administrativo",
    "q": "Transitar em velocidade superior à máxima permitida para o local, medida por equipamento hábil, em mais de 50% configura:",
    "alts": [
      "Infração média, punida apenas com multa.",
      "Infração grave, punida apenas com multa.",
      "Conduta atípica, pois o CTB só pune excesso até 50%.",
      "Infração leve, se em rodovia.",
      "Infração gravíssima, com multa de três vezes e suspensão do direito de dirigir."
    ],
    "certa": 4,
    "porque": "O art. 218, III, pune excesso acima de 50% como gravíssima, multa (três vezes) e suspensão; até 20% é média e de 20% a 50%, grave.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-ctb-261-1",
    "leiId": "ctb",
    "numero": "261",
    "ref": "CTB · Art. 261",
    "area": "Administrativo",
    "q": "Em 12 meses, Camila somou 40 pontos sem nenhuma infração gravíssima. Pelo CTB, quanto à suspensão do direito de dirigir por pontuação:",
    "alts": [
      "Só há suspensão com 20 pontos, qualquer que seja a gravidade das infrações.",
      "A suspensão é imposta ao atingir 40 pontos sem nenhuma gravíssima; com 1 gravíssima, o limite é 30, e com 2 ou mais, 20 pontos.",
      "Pontos só geram suspensão acima de 50, em qualquer caso.",
      "A pontuação não gera suspensão, apenas multa."
    ],
    "certa": 1,
    "porque": "O art. 261, I, fixa 20 pontos (2+ gravíssimas), 30 (1 gravíssima) e 40 (nenhuma gravíssima) em 12 meses.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-16-1",
    "leiId": "previdencia",
    "numero": "16",
    "ref": "Lei 8.213/1991 · Art. 16",
    "area": "Previdenciário",
    "q": "Falecido o segurado, pleiteiam pensão a companheira, os pais e um irmão menor de 21 anos. Segundo a Lei n.º 8.213/1991, são dependentes, nesta ordem de classes:",
    "alts": [
      "Os pais primeiro; só na falta deles, cônjuge/companheiro e filhos.",
      "Todos concorrem em igualdade, sem exclusão entre classes.",
      "Cônjuge, companheira/companheiro e filho não emancipado menor de 21 anos ou inválido/com deficiência; depois os pais; depois o irmão nas mesmas condições do filho, e a existência de dependente de uma classe exclui os das seguintes.",
      "O irmão maior de 21 anos, capaz, é dependente em qualquer caso."
    ],
    "certa": 2,
    "porque": "O art. 16 ordena as classes (I cônjuge/companheiro/filho, II pais, III irmão) e o § 1º exclui as classes seguintes se houver dependente da anterior.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-18-1",
    "leiId": "previdencia",
    "numero": "18",
    "ref": "Lei 8.213/1991 · Art. 18",
    "area": "Previdenciário",
    "q": "Assinale a opção correta quanto às prestações do Regime Geral de Previdência Social.",
    "alts": [
      "O aposentado que retorna à atividade faz jus a nova aposentadoria pelo mesmo regime em razão dessa atividade.",
      "O salário-família e o salário-maternidade são prestações devidas ao dependente.",
      "O auxílio-acidente é devido a todos os segurados, sem restrição de categoria.",
      "Quanto ao dependente, são prestações a pensão por morte e o auxílio-reclusão.",
      "Serviço social e reabilitação profissional não integram as prestações do RGPS."
    ],
    "certa": 3,
    "porque": "O art. 18, II, lista pensão por morte e auxílio-reclusão para dependentes; salário-família/maternidade são do segurado (I) e serviço social/reabilitação são de ambos (III).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-previdencia-25-1",
    "leiId": "previdencia",
    "numero": "25",
    "ref": "Lei 8.213/1991 · Art. 25",
    "area": "Previdenciário",
    "q": "João, segurado, pede auxílio-doença tendo apenas 6 contribuições mensais, sem acidente nem doença da lista especial. Pela regra geral de carência da Lei n.º 8.213/1991:",
    "alts": [
      "Faltam contribuições: auxílio-doença e aposentadoria por invalidez exigem, em regra, 12 contribuições mensais.",
      "O benefício é devido, pois auxílio-doença independe de carência em qualquer caso.",
      "A carência é de 180 contribuições, como na aposentadoria por idade.",
      "A carência é de 24 contribuições, como no auxílio-reclusão."
    ],
    "certa": 0,
    "porque": "O art. 25, I, exige 12 contribuições para auxílio-doença e aposentadoria por invalidez, ressalvadas as hipóteses do art. 26.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-26-1",
    "leiId": "previdencia",
    "numero": "26",
    "ref": "Lei 8.213/1991 · Art. 26",
    "area": "Previdenciário",
    "q": "Independe de carência a concessão de:",
    "alts": [
      "Aposentadoria por idade, em qualquer caso.",
      "Auxílio-reclusão, que dispensa as 24 contribuições.",
      "Aposentadoria especial, bastando a exposição a agente nocivo.",
      "Salário-maternidade da contribuinte individual, sem contribuições.",
      "Pensão por morte, salário-família e auxílio-acidente."
    ],
    "certa": 4,
    "porque": "O art. 26, I, dispensa carência para pensão por morte, salário-família e auxílio-acidente; auxílio-reclusão exige 24 contribuições (art. 25, IV).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-previdencia-29-1",
    "leiId": "previdencia",
    "numero": "29",
    "ref": "Lei 8.213/1991 · Art. 29",
    "area": "Previdenciário",
    "q": "Ao calcular o salário-de-benefício de uma segurada, o INSS apura valor inferior a um salário mínimo e cogita pagá-lo assim. Segundo a Lei n.º 8.213/1991, o salário-de-benefício:",
    "alts": [
      "Pode ficar abaixo do salário mínimo se a média contributiva for baixa.",
      "Não será inferior ao de um salário mínimo, nem superior ao limite máximo do salário-de-contribuição na data de início do benefício.",
      "Não tem teto, podendo superar o limite máximo do salário-de-contribuição.",
      "Inclui o décimo-terceiro salário no cálculo, como ganho habitual."
    ],
    "certa": 1,
    "porque": "O art. 29, § 2º, fixa piso de um salário mínimo e teto do limite máximo; o § 3º exclui o décimo-terceiro.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-33-1",
    "leiId": "previdencia",
    "numero": "33",
    "ref": "Lei 8.213/1991 · Art. 33",
    "area": "Previdenciário",
    "q": "A renda mensal do benefício de prestação continuada que substituir o salário-de-contribuição ou o rendimento do trabalho do segurado:",
    "alts": [
      "Pode ser inferior ao salário mínimo, conforme a média contributiva.",
      "Não está sujeita a teto algum.",
      "Não terá valor inferior ao do salário-mínimo, nem superior ao do limite máximo do salário-de-contribuição, ressalvado o disposto no art. 45.",
      "É sempre igual ao último salário do segurado.",
      "Só tem piso para aposentadorias, não para outros benefícios substitutivos."
    ],
    "certa": 2,
    "porque": "É o piso e o teto do art. 33 para benefício substitutivo da renda do trabalho, ressalvado o art. 45.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-previdencia-42-1",
    "leiId": "previdencia",
    "numero": "42",
    "ref": "Lei 8.213/1991 · Art. 42",
    "area": "Previdenciário",
    "q": "Segurado, cumprida a carência, é considerado incapaz e insusceptível de reabilitação para atividade que lhe garanta a subsistência, após exame médico-pericial. Nesse caso, é devida:",
    "alts": [
      "Apenas auxílio-doença por prazo indeterminado, nunca aposentadoria.",
      "Auxílio-acidente de 50%, como indenização.",
      "Aposentadoria por idade antecipada, independentemente da idade.",
      "Aposentadoria por invalidez, paga enquanto permanecer nessa condição."
    ],
    "certa": 3,
    "porque": "O art. 42 concede aposentadoria por invalidez ao incapaz insusceptível de reabilitação, verificada por exame médico-pericial (§ 1º), enquanto durar a condição.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-48-1",
    "leiId": "previdencia",
    "numero": "48",
    "ref": "Lei 8.213/1991 · Art. 48",
    "area": "Previdenciário",
    "q": "Assinale a opção correta acerca da aposentadoria por idade na Lei n.º 8.213/1991.",
    "alts": [
      "A idade da mulher urbana é de 62 anos no texto deste artigo.",
      "É devida aos 60 anos para ambos os sexos, sem redução rural.",
      "Dispensa carência em qualquer hipótese.",
      "O trabalhador rural não precisa comprovar efetivo exercício de atividade rural.",
      "É devida, cumprida a carência, aos 65 anos para o homem e 60 para a mulher, reduzidos para 60 e 55 anos, respectivamente, no caso dos trabalhadores rurais indicados na lei."
    ],
    "certa": 4,
    "porque": "O art. 48 fixa 65/60 anos, com redução rural para 60/55 (§ 1º) e comprovação de atividade rural (§ 2º), cumprida a carência.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-previdencia-57-1",
    "leiId": "previdencia",
    "numero": "57",
    "ref": "Lei 8.213/1991 · Art. 57",
    "area": "Previdenciário",
    "q": "Trabalhadora exposta, de forma permanente e comprovada, a condições especiais que prejudicam a saúde pelo período legal exigido pede aposentadoria especial. Segundo a lei, ela será devida, cumprida a carência, a quem trabalhou nessas condições durante:",
    "alts": [
      "15, 20 ou 25 anos, conforme dispuser a lei, com renda mensal de 100% do salário-de-benefício.",
      "10, 15 ou 20 anos, conforme dispuser a lei.",
      "Sempre 30 anos, sem variação.",
      "25 anos apenas, vedada qualquer outra duração."
    ],
    "certa": 0,
    "porque": "O art. 57 prevê 15, 20 ou 25 anos conforme a lei e renda de 100% do salário-de-benefício (§ 1º), com comprovação de exposição permanente.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-59-1",
    "leiId": "previdencia",
    "numero": "59",
    "ref": "Lei 8.213/1991 · Art. 59",
    "area": "Previdenciário",
    "q": "O auxílio-doença será devido ao segurado que, cumprida quando for o caso a carência, ficar incapacitado para o trabalho ou atividade habitual por:",
    "alts": [
      "Mais de 7 dias consecutivos.",
      "Mais de 15 dias consecutivos.",
      "Mais de 30 dias consecutivos.",
      "Qualquer período, ainda que de 1 dia.",
      "Mais de 90 dias consecutivos."
    ],
    "certa": 1,
    "porque": "O art. 59 exige incapacidade por mais de 15 dias consecutivos; não é devido a recluso em regime fechado (§ 2º).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-previdencia-71-1",
    "leiId": "previdencia",
    "numero": "71",
    "ref": "Lei 8.213/1991 · Art. 71",
    "area": "Previdenciário",
    "q": "Segurada gestante pergunta por quanto tempo receberá salário-maternidade e quando ele pode começar. Pela Lei n.º 8.213/1991, o benefício é devido:",
    "alts": [
      "Por 90 dias, só a partir do parto.",
      "Durante 120 dias, com início entre 28 dias antes do parto e a data de sua ocorrência.",
      "Durante 180 dias para todas as seguradas, sem exceção.",
      "Por 120 dias, mas só após 28 dias do parto."
    ],
    "certa": 1,
    "porque": "O art. 71 fixa 120 dias, com início entre 28 dias antes do parto e a data dele, observadas as prorrogações legais específicas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-74-1",
    "leiId": "previdencia",
    "numero": "74",
    "ref": "Lei 8.213/1991 · Art. 74",
    "area": "Previdenciário",
    "q": "Acerca da pensão por morte, assinale a opção correta.",
    "alts": [
      "É devida apenas se o segurado falecido já era aposentado.",
      "Requerida a qualquer tempo, retroage sempre à data do óbito.",
      "É devida ao conjunto dos dependentes do segurado que falecer, aposentado ou não, a contar do óbito quando requerida em até 90 dias para os demais dependentes (180 dias para filhos menores de 16 anos), ou do requerimento se após esse prazo.",
      "O condenado por homicídio doloso contra o segurado mantém o direito à pensão.",
      "Na morte presumida, conta-se da data do desaparecimento, sem decisão judicial."
    ],
    "certa": 2,
    "porque": "O art. 74 fixa início no óbito se requerida em 180 dias (filhos menores de 16) ou 90 dias (demais), senão do requerimento; morte presumida, da decisão judicial.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-previdencia-80-1",
    "leiId": "previdencia",
    "numero": "80",
    "ref": "Lei 8.213/1991 · Art. 80",
    "area": "Previdenciário",
    "q": "Dependentes de segurado de baixa renda recolhido à prisão em regime fechado, cumprida a carência, sem que ele receba remuneração ou outro benefício incompatível, têm direito a:",
    "alts": [
      "Pensão por morte presumida.",
      "Salário-família em dobro.",
      "Auxílio-doença em nome do segurado preso.",
      "Auxílio-reclusão, nas condições da pensão por morte."
    ],
    "certa": 3,
    "porque": "O art. 80 concede auxílio-reclusão aos dependentes do segurado de baixa renda preso em regime fechado, cumprida a carência e sem remuneração/benefício incompatível.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-previdencia-86-1",
    "leiId": "previdencia",
    "numero": "86",
    "ref": "Lei 8.213/1991 · Art. 86",
    "area": "Previdenciário",
    "q": "Assinale a opção correta acerca do auxílio-acidente.",
    "alts": [
      "Corresponde a 100% do salário-de-benefício.",
      "Exige incapacidade total e permanente para qualquer trabalho.",
      "Pode ser acumulado com qualquer aposentadoria.",
      "Cessa se o segurado voltar a receber salário.",
      "É concedido como indenização quando, após consolidação das lesões de acidente de qualquer natureza, resultarem sequelas que impliquem redução da capacidade para o trabalho habitual, correspondendo a 50% do salário-de-benefício."
    ],
    "certa": 4,
    "porque": "O art. 86 concede auxílio-acidente indenizatório de 50% por redução da capacidade, vedada acumulação com aposentadoria (§ 2º).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-previdencia-93-1",
    "leiId": "previdencia",
    "numero": "93",
    "ref": "Lei 8.213/1991 · Art. 93",
    "area": "Previdenciário",
    "q": "Uma empresa com 600 empregados pergunta quantos cargos deve preencher com beneficiários reabilitados ou pessoas com deficiência habilitadas. Pela Lei n.º 8.213/1991, empresas com 100 ou mais empregados devem preencher de 2% a 5% dos cargos, cabendo à faixa de 501 a 1.000 empregados:",
    "alts": [
      "2%.",
      "3%.",
      "4%.",
      "5%."
    ],
    "certa": 2,
    "porque": "O art. 93 fixa 2% até 200, 3% de 201 a 500, 4% de 501 a 1.000 e 5% a partir de 1.001 empregados.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-falencias-47-2",
    "leiId": "falencias",
    "numero": "47",
    "ref": "Lei 11.101/2005 · Art. 47",
    "area": "Empresarial",
    "q": "Uma empresa em crise econômico-financeira pede recuperação judicial alegando querer apenas adiar pagamentos, ainda que fechando e demitindo todos. Segundo a Lei n.º 11.101/2005, a recuperação judicial tem por objetivo:",
    "alts": [
      "Viabilizar a superação da crise para permitir a manutenção da fonte produtora, do emprego dos trabalhadores e dos interesses dos credores, preservando a empresa, sua função social e o estímulo à atividade econômica.",
      "Liquidar imediatamente a empresa e afastar o devedor.",
      "Perdoar automaticamente todas as dívidas do devedor.",
      "Transferir a empresa ao Estado sem indenização."
    ],
    "certa": 0,
    "porque": "É o objetivo do art. 47: superar a crise mantendo fonte produtora, empregos e interesses dos credores, com preservação e função social da empresa.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-falencias-75-1",
    "leiId": "falencias",
    "numero": "75",
    "ref": "Lei 11.101/2005 · Art. 75",
    "area": "Empresarial",
    "q": "Assinale a opção correta acerca da finalidade da falência na Lei n.º 11.101/2005.",
    "alts": [
      "A falência visa apenas punir o devedor, sem preocupação com ativos ou empreendedorismo.",
      "Ao afastar o devedor, a falência visa preservar e otimizar a utilização produtiva de bens e ativos, permitir a liquidação célere de empresas inviáveis e fomentar o empreendedorismo, inclusive pelo retorno célere do falido à atividade econômica.",
      "O processo de falência dispensa contraditório e ampla defesa em nome da celeridade.",
      "Empresas inviáveis devem ser mantidas indefinidamente para preservar empregos.",
      "É vedado ao falido retornar à atividade econômica."
    ],
    "certa": 1,
    "porque": "O art. 75, I a III, reúne otimização de ativos, liquidação célere de inviáveis e fomento ao empreendedorismo/retorno do falido, com celeridade sem prejuízo do contraditório.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-falencias-94-1",
    "leiId": "falencias",
    "numero": "94",
    "ref": "Lei 11.101/2005 · Art. 94",
    "area": "Empresarial",
    "q": "Um devedor, sem relevante razão de direito, não paga no vencimento obrigação líquida em títulos executivos protestados que somam valor superior a 40 salários-mínimos na data do pedido. Nesse caso, pela Lei n.º 11.101/2005:",
    "alts": [
      "Nada ocorre, pois falência exige dívida superior a 100 salários-mínimos.",
      "Cabe apenas execução individual, vedado pedido de falência.",
      "Será decretada a falência do devedor, configurada a hipótese legal de impontualidade.",
      "A falência só cabe se o devedor confessar insolvência."
    ],
    "certa": 2,
    "porque": "O art. 94, I, decreta falência por impontualidade em obrigação líquida protestada acima de 40 salários-mínimos, sem relevante razão de direito.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  },
  {
    "id": "autoral-sociedades-anonimas-1-1",
    "leiId": "sociedades-anonimas",
    "numero": "1",
    "ref": "Lei 6.404/1976 · Art. 1º",
    "area": "Empresarial",
    "q": "Acerca da companhia ou sociedade anônima, assinale a opção correta.",
    "alts": [
      "O capital é dividido em quotas e a responsabilidade dos sócios é ilimitada.",
      "A responsabilidade do acionista alcança o valor de mercado das ações, ainda que superior ao preço de emissão.",
      "Os acionistas respondem solidariamente por todas as dívidas sociais.",
      "O capital é dividido em ações e a responsabilidade dos sócios ou acionistas é limitada ao preço de emissão das ações subscritas ou adquiridas.",
      "A companhia não pode ter capital dividido em ações."
    ],
    "certa": 3,
    "porque": "O art. 1º define capital dividido em ações e responsabilidade limitada ao preço de emissão das ações subscritas ou adquiridas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo Cebraspe"
  },
  {
    "id": "autoral-sociedades-anonimas-15-1",
    "leiId": "sociedades-anonimas",
    "numero": "15",
    "ref": "Lei 6.404/1976 · Art. 15",
    "area": "Empresarial",
    "q": "Uma companhia emite ações preferenciais sem direito a voto em quantidade equivalente a 70% do total de ações emitidas. Segundo a Lei n.º 6.404/1976:",
    "alts": [
      "É vedado: o número de ações preferenciais sem direito a voto, ou com restrição a esse direito, não pode ultrapassar 50% do total das ações emitidas.",
      "É permitido, pois não há limite para preferenciais sem voto.",
      "É permitido até 75% do total emitido.",
      "Ações preferenciais sem voto são proibidas em qualquer quantidade."
    ],
    "certa": 0,
    "porque": "As ações são ordinárias, preferenciais ou de fruição; preferenciais sem voto ou restritas limitam-se a 50% do total emitido (art. 15, § 2º).",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV"
  }
];
