// Questões REAIS de prova oficial pública — LOTE 2 (2027-01-02):
// FGV, Exame de Ordem Unificado OAB 45º (21/12/2025), 46º
// (03/05/2026) e 47º (06/09/2026), 1ª fase, Tipo 1 (Branca).
// Cadernos e gabaritos definitivos oficiais (s.oab.org.br):
// 45 caderno  https://s.oab.org.br/arquivos/2025/12/d092ea6d-5bdc-435e-a043-31520b8cdc95.pdf
// 45 gabarito https://s.oab.org.br/arquivos/2026/01/038bd1b7-d255-4323-ac1f-c59351757484.pdf
// 46 caderno  https://s.oab.org.br/arquivos/2026/05/b5f2a4bd-8885-4f42-909f-a2ecac329dab.pdf
// 46 gabarito https://s.oab.org.br/arquivos/2026/05/0662d6ed-01a3-4ee5-905f-a6704d72992b.pdf
// 47 caderno  https://s.oab.org.br/arquivos/2026/09/7d502f11-d906-4378-bd43-27e0c854b981.pdf
// 47 gabarito https://s.oab.org.br/arquivos/2026/09/572dc8e2-78a0-4e37-b6de-20709e2c59ab.pdf
// Hashes SHA-256 conferidos na coleta:
// 45 caderno  491405044d76b11475edb33170ec5d42590b790f856dc774517653f220380518
// 45 gabarito a3c90403f91370714d631063896eac3e96a5cfdd0490e7490e5a4b58b20345a6
// 46 caderno  100b3e057e476afc37a699471d26025758c074e0f8d7c8aa28eaa6ef52b1ecfa
// 46 gabarito c57ac6a6c713f5efa3c3976506cb7f204f734b8ffb34d22cc0d3e23ab6651a5a
// 47 caderno  c93735cf586d20dc38d938e215c568c2478cbd71d06bcc1e2eeff58589cb6b3a
// 47 gabarito 480e9da40f4609a9515c20a9de6a239e8be601069b34e3bc09ac699d3d69d669
// Examinadas 240 (80/exame); entraram 176 ligadas a artigo
// existente do pacote. Fora: 1 anulada (47º, questão 47, "*" no
// gabarito definitivo), 36 de Ética/Filosofia/Eleitoral (leis fora
// do pacote) e 27 sem artigo claro no pacote (LGPD, Lei de
// Migração, LRF fiscal, tratados, leis especiais fora do pacote).
// Licença/uso: questão de exame público com fonte citada, tese do
// ato oficial (Lei 9.610/1998, art. 8º, IV); nenhuma licença da
// FGV/OAB foi concedida nem é alegada — uso comercial em app pago
// pede confirmação de advogado (ver ATRIBUICOES.md). Enunciado e
// alternativas são os da prova; o "porque" é da Lexia, ligado ao
// artigo do pacote. Alternativas são embaralhadas na exibição.
// Integração em questoes.ts é do coordenador (este arquivo ainda
// não é importado).
import type { Questao } from "./questoes.ts";

export const QUESTOES_REAIS_LOTE2: Questao[] = [
  {
    "id": "real-fgv-oab45-q11",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "A Faculdade de Direito da Universidade do Estado Beta, pela primeira vez, publicou edital para o ingresso nos cursos de mestrado e doutorado, contendo sistema de cotas para graduados negros, indígenas, quilombolas e pessoas com deficiência. O edital baseia-se em lei estadual, promulgada no ano passado, que garante, pelo prazo de cinco anos, o acesso diferenciado aos programas de mestrado e doutorado. Indignado com essa regra, um graduado apresentou pedido administrativo visando à modificação do edital, com a exclusão do sistema de cotas. Para tanto, argumentou que ele viola o princípio da isonomia. Diante da polêmica, a Diretora da Faculdade consultou o corpo de advogados da Universidade. Sobre a hipótese apresentada, segundo o sistema jurídico-constitucional brasileiro, assinale a opção que indica o parecer correto que deve ser apresentado.",
    "alts": [
      "O acesso diferenciado, como apresentado no edital, só pode ser admitido para as educações básica e superior, sendo expressamente vedada a sua utilização em cursos de pósgraduação.",
      "A diretoria da Faculdade de Direito tem discricionariedade para, livremente, estabelecer critérios para o acesso aos cursos de graduação e pós-graduação para quaisquer grupos sociais, com base na autonomia didático-científica e administrativa de que gozam as universidades públicas.",
      "A realização da dimensão material do princípio da igualdade coaduna-se com a adoção de ações afirmativas que atinja grupos sociais determinados, atribuindo-lhes certas vantagens, normalmente por tempo definido, com vistas à superação de desigualdades decorrentes de situações históricas.",
      "O edital elaborado pela Faculdade de Direito viola o princípio da isonomia formal, princípio constitucional elementar, que tem por função garantir idênticas condições de acesso ao ensino de pós-graduação a todos, relativizando possíveis diferenças culturais, de raça ou mesmo por deficiência."
    ],
    "certa": 2,
    "porque": "Igualdade material sustenta ações afirmativas e cotas (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 11"
  },
  {
    "id": "real-fgv-oab45-q12",
    "leiId": "constituicao-federal",
    "numero": "170",
    "ref": "CF/88 · Art. 170",
    "area": "Constitucional",
    "q": "Romualdo, empresário do ramo de supermercados, dirige-se à Prefeitura do Município Alfa e solicita licença para instalar uma loja da sua rede em um bairro específico da cidade. O pedido é negado sob a justificativa de que já existia outro estabelecimento do mesmo ramo na região. Segundo a Prefeitura de Alfa, a concessão de licença afrontaria a Lei Complementar Municipal nº X (LC X/2024), que exige distância mínima de mil metros entre estabelecimentos que comercializem produtos semelhantes. Romualdo, então, procura você, como advogado(a), para analisar a situação com base na ordem jurídico-constitucional brasileira. Assinale a opção que apresenta, corretamente, sua análise sobre a hipótese narrada.",
    "alts": [
      "A norma municipal deve ser observada, em respeito à autonomia municipal garantida pela ordem jurídica brasileira.",
      "A LC X é inconstitucional, já que Alfa, por não ser ente federativo, não possui competência legislativa para produzir leis complementares.",
      "A existência de norma legal federal sobre a questão deve ser avaliada, porque, pelo critério hierárquico, esta última prevaleceria sobre a norma municipal.",
      "A abertura do negócio em questão não deve ser restringida, porque a LC X, ao adotar o referido critério geográfico, viola o princípio constitucional da livre concorrência."
    ],
    "certa": 3,
    "porque": "Livre concorrência é princípio da ordem econômica (CF/88 · Art. 170).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 12"
  },
  {
    "id": "real-fgv-oab45-q13",
    "leiId": "constituicao-federal",
    "numero": "100",
    "ref": "CF/88 · Art. 100",
    "area": "Constitucional",
    "q": "Marcos, que tem 56 anos de idade, é amigo de Joana, que já completou 58 anos de idade. Ambos, em disputas judiciais contra o Estado Alfa, tiveram reconhecidos seus respectivos direitos ao recebimento de valores em face do mencionado ente. Após os trâmites executórios, foi autorizada pelo Presidente do Tribunal de Justiça de Alfa a expedição do precatório de Marcos e, dois meses depois, pela mesma autoridade, autorizada a expedição do precatório de Joana. Ciente de que nenhum dos dois casos caracteriza débito de natureza alimentícia, Joana consultou você, como advogado(a), para saber se ela tem prioridade de recebimento por ser mais velha que Marcos. Assinale a opção que indica, corretamente, sua resposta.",
    "alts": [
      "A CRFB/88 não estabelece critérios de prioridade cronológica para o recebimento dos precatórios, quando os créditos não têm natureza alimentícia.",
      "Tanto Joana quanto Marcos, por terem menos de 60 anos, devem receber seus créditos na ordem cronológica de apresentação dos precatórios.",
      "Ambos, em razão da idade, terão direito ao recebimento imediato, sem se submeter à ordem cronológica estabelecida para a sistemática de precatórios pela CRFB/88.",
      "Joana, por ter idade superior à de Marcos, possui prioridade etária sobre ele e, por isso, receberá seus créditos em data anterior à realização do pagamento a Marcos."
    ],
    "certa": 1,
    "porque": "Precatórios seguem ordem cronológica, com preferência aos alimentares (CF/88 · Art. 100).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 13"
  },
  {
    "id": "real-fgv-oab45-q14",
    "leiId": "constituicao-federal",
    "numero": "25",
    "ref": "CF/88 · Art. 25",
    "area": "Constitucional",
    "q": "Carlos Frederico, Deputado Estadual no Estado Alfa, apresentou projeto de lei que versa sobre tema que, embora considerado de grande relevância, não se enquadra no rol de matérias de competência legislativa expressa de qualquer dos entes federativos (União, Estados, Distrito Federal e Municípios). Por essa razão, alguns dos seus colegas deputados suscitaram a possível incompetência da Assembleia Legislativa de Alfa para legislar sobre o tema. Para esclarecer a dúvida, o Procurador-Geral da Assembleia Legislativa foi chamado a se manifestar. Assinale a opção que apresenta, segundo o sistema jurídico-constitucional brasileiro, o esclarecimento prestado.",
    "alts": [
      "A Assembleia Legislativa do Estado Alfa pode legislar sobre a matéria.",
      "O projeto de lei é inconstitucional, porque a competência legislativa sobre a matéria é exclusiva da União.",
      "A omissão constitucional permite concluir que se está diante de matéria de interesse local, de competência municipal.",
      "A constitucionalidade do projeto de lei somente será reconhecida se, aprioristicamente, a Assembleia Legislativa de Alfa solicitar autorização ao Congresso Nacional para a respectiva tramitação."
    ],
    "certa": 0,
    "porque": "Competência residual dos Estados (CF/88 · Art. 25).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 14"
  },
  {
    "id": "real-fgv-oab45-q15",
    "leiId": "constituicao-federal",
    "numero": "102",
    "ref": "CF/88 · Art. 102",
    "area": "Constitucional",
    "q": "A Lei Federal nº 1.079/1950 define os crimes de responsabilidade praticados pelo Presidente da República e traz normas regulando o respectivo processo. Há poucos meses, o Diretório Nacional do Partido Político Alfa consultou você, como advogado(a), sobre a possibilidade de ingressar com Ação Direta de Inconstitucionalidade (ADI) para impugnar alguns dispositivos da Lei nº 1.079/1950 que considerava incompatíveis com a ordem constitucional. Sobre a hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "Como a Lei nº 1.079/1950 foi recepcionada pela ordem constitucional vigente, continuando a produzir efeitos nas últimas décadas, a Ação Direta de Inconstitucionalidade é a via de controle objetivo adequada para impugná-la.",
      "Diante da fungibilidade reconhecida pelo Supremo Tribunal Federal entre a Ação Direta de Inconstitucionalidade e a Arguição de Descumprimento de Preceito Fundamental, admite-se, em qualquer caso, a conversão de uma via impugnativa em outra.",
      "Embora seja cabível o ajuizamento de Ação Declaratória de Constitucionalidade em face da Lei nº 1.079/1950, para reconhecer a compatibilidade de seus dispositivos com a CRFB/88, a Ação Direta de Inconstitucionalidade não se presta a impugnar dispositivos de lei pré-constitucional.",
      "A Ação Direta de Inconstitucionalidade não é a via de controle objetivo adequada para impugnar os dispositivos da Lei nº 1.079/1950, e, por se tratar de erro grosseiro, o Supremo Tribunal Federal não admite sua fungibilidade com a Arguição de Descumprimento de Preceito Fundamental."
    ],
    "certa": 3,
    "porque": "ADI e ADPF têm objetos distintos, sem fungibilidade ampla (CF/88 · Art. 102).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 15"
  },
  {
    "id": "real-fgv-oab45-q16",
    "leiId": "constituicao-federal",
    "numero": "12",
    "ref": "CF/88 · Art. 12",
    "area": "Constitucional",
    "q": "Mariana, que nasceu no Brasil, decidiu adquirir a nacionalidade de um país asiático. Embora este país não tivesse imposto condições para sua permanência no respectivo território ou para o exercício dos direitos civis, ela acreditava que essa decisão facilitaria sua circulação pelo continente asiático, já que tinha o propósito de explorar vários sítios montanhosos. No entanto, ao retornar ao Brasil neste mês, Mariana foi informada de que essa escolha pode resultar na perda de sua nacionalidade brasileira. Preocupada, ela consultou você, como advogado(a), para esclarecer a sua situação, explicando que nunca realizou qualquer pedido expresso para abdicar da nacionalidade brasileira. Sobre a situação de Mariana, de acordo com o sistema jurídico-constitucional brasileiro, assinale a afirmativa correta.",
    "alts": [
      "Ela mantém a nacionalidade brasileira, pois, no caso em análise, apenas o pedido expresso de perda da nacionalidade pode gerar tal consequência.",
      "Ela não perde a nacionalidade brasileira, desde que comunique previamente ao governo brasileiro que não deseja renunciar a ela ao adquirir a nova nacionalidade.",
      "Ela perde a nacionalidade brasileira apenas se deixar de exercer direitos políticos e civis no Brasil, como o voto ou a manutenção de propriedades, após adquirir a nova nacionalidade.",
      "Ela perde a nacionalidade brasileira, pois ao adquirir voluntariamente outra nacionalidade, sem imposição do Estado estrangeiro, ela perde automaticamente a nacionalidade originária."
    ],
    "certa": 0,
    "porque": "Regras de nacionalidade brasileira (CF/88 · Art. 12).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 16"
  },
  {
    "id": "real-fgv-oab45-q17",
    "leiId": "constituicao-federal",
    "numero": "231",
    "ref": "CF/88 · Art. 231",
    "area": "Constitucional",
    "q": "Na condição de advogado(a) especializado(a) na defesa de Direitos Humanos, você é procurado(a) por membros de uma comunidade de povos originários, interessados em regularizar a situação das terras por eles tradicionalmente ocupadas. A referida comunidade pretende obter esclarecimentos acerca do seu eventual direito de propriedade, bem como quanto à forma de sua utilização. Em relação ao tema, de acordo com o sistema regional americano e o ordenamento jurídico nacional, assinale a opção que apresenta, corretamente, o seu esclarecimento.",
    "alts": [
      "De acordo com o ordenamento jurídico interno, aos povos originários é assegurado o usufruto exclusivo das riquezas do solo por eles tradicionamente ocupado. Nesse sentido, pode a comunidade, exercendo o seu direito à autodeterminação, cultivar organismos geneticamente modificados em suas terras.",
      "A Convenção nº 169, da Organização Internacional do Trabalho, reconhece expressamente o direito de propriedade dos povos originários em relação às terras que tradicionalmente ocupam.",
      "Ao reconhecer, em favor das comunidades de povos originários, os direitos originários sobre as terras que tradicionalmente ocupam, o ordenamento jurídico nacional admite que tais áreas possam ser objeto de contrato de arrendamento, desde que celebrado pelos próprios, adequadamente representados e informados.",
      "Embora a Corte Interamericana de Direitos Humanos não reconheça o direito de propriedade coletiva em favor das comunidades de povos originários quanto às terras que tradicionalmente ocupam, a Constituição Federal de 1988 expressamente determinou a outorga do título de propriedade aos povos originários, desde que demonstrada a tradicionalidade da sua ocupação."
    ],
    "certa": 1,
    "porque": "Direitos originários dos povos indígenas sobre suas terras (CF/88 · Art. 231).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 17"
  },
  {
    "id": "real-fgv-oab45-q25",
    "leiId": "lindb",
    "numero": "1",
    "ref": "LINDB · Art. 1º",
    "area": "Tributário",
    "q": "Nova lei federal, ampliando o prazo de pagamento de certo tributo federal, foi publicada em 15/06/2023. Contudo, seu texto foi omisso quanto ao momento em que entraria em vigor. Diante desse cenário de omissão, assinale a opção que indica, corretamente, o momento em que tal lei tributária entrará em vigor, em todo o país.",
    "alts": [
      "30 dias depois de oficialmente publicada.",
      "45 dias depois de oficialmente publicada.",
      "90 dias depois de oficialmente publicada.",
      "no 1º dia do exercício seguinte àquele em que foi oficialmente publicada."
    ],
    "certa": 1,
    "porque": "Vigência da lei após 45 dias da publicação, salvo disposição contrária (LINDB · Art. 1º).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 25"
  },
  {
    "id": "real-fgv-oab45-q26",
    "leiId": "constituicao-federal",
    "numero": "150",
    "ref": "CF/88 · Art. 150",
    "area": "Tributário",
    "q": "O Estado Alfa publicou, em 29/12/2024, uma nova lei ordinária, instituindo a incidência de IPVA sobre a propriedade de veículos automotores aéreos e aquáticos, com fato gerador ocorrendo no dia 1º de janeiro de cada ano. A partir do mês de janeiro de 2025, o Fisco Estadual começou a enviar aos contribuintes carnês de pagamento de IPVA incidente sobre tais veículos aéreos e aquáticos, com data de pagamento até o final de fevereiro de 2025. Acerca deste cenário, assinale a afirmativa correta.",
    "alts": [
      "A cobrança poderia ser feita a partir de 01/01/2025.",
      "As novas hipóteses de incidência de IPVA são inconstitucionais.",
      "A cobrança poderia ser feita apenas decorridos 90 dias da data em que foi publicada a nova lei.",
      "A lei somente poderia instituir a incidência de IPVA sobre a propriedade de veículos automotores aquáticos."
    ],
    "certa": 2,
    "porque": "Noventena e limites constitucionais ao poder de tributar (CF/88 · Art. 150).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 26"
  },
  {
    "id": "real-fgv-oab45-q27",
    "leiId": "ctn",
    "numero": "150",
    "ref": "CTN · Art. 150",
    "area": "Tributário",
    "q": "No Estado Alfa, a lei estadual do Imposto sobre a Transmissão Causa Mortis e Doações (ITCMD) determina que o lançamento deste tributo se faz por homologação via Internet. Por isso, dentro do prazo previsto em lei para comunicar o óbito à Secretaria Estadual de Fazenda, Júlia, filha e única herdeira de Maria, apresentou ao Fisco estadual a declaração correta de todos os bens que recebera a título de transmissão causa mortis de sua mãe, sendo o tributo integralmente devido ao Estado Alfa. O sistema on-line da Secretaria de Fazenda Estadual gerou a guia de pagamento do ITCMD, com vencimento em 07/03/2024. Contudo, o pagamento dessa guia não foi efetuado. Diante deste inadimplemento, assinale a opção que indica a partir de quando é contado o prazo prescricional para cobrança deste tributo.",
    "alts": [
      "Da data do óbito da mãe de Júlia, seu fato gerador.",
      "Do dia seguinte ao vencimento previsto na guia de pagamento.",
      "Do primeiro dia do exercício seguinte àquele do óbito da autora da herança.",
      "Da data em que Júlia entrega a declaração ao Fisco estadual, seu fato gerador."
    ],
    "certa": 1,
    "porque": "Lançamento por homologação e prazo de homologação tácita (CTN · Art. 150).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 27"
  },
  {
    "id": "real-fgv-oab45-q29",
    "leiId": "constituicao-federal",
    "numero": "156",
    "ref": "CF/88 · Art. 156",
    "area": "Tributário",
    "q": "O Município Alfa, desejando aumentar sua arrecadação tributária, instituiu por lei ordinária municipal, publicada em 10/07/2025, um novo imposto sobre a concessão de autorizações para localização e funcionamento de estabelecimentos comerciais. A lei estabelece que produziria efeitos a partir de 01/01/2026. A sociedade empresária ABC Ltda., com estabelecimento comercial no Município Alfa, irresignada com a nova exação, contratou você, como advogado(a), para ajuizar ação declaratória tributária antes do início da vigência da nova lei, visando garantir que não seja cobrada quanto ao novo imposto municipal. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "A ação correta a ser manejada seria a ação anulatória tributária.",
      "O novo imposto só pode ser criado por meio de uma lei complementar municipal, e não por mera lei ordinária.",
      "A anterioridade nonagesimal não foi obedecida, pois a lei apenas entraria em vigor 90 dias após 01/01/2026.",
      "O Município Alfa não pode criar esse novo imposto, por não estar compreendido em sua competência tributária constitucional."
    ],
    "certa": 3,
    "porque": "Competência tributária municipal é taxativa (CF/88 · Art. 156).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 29"
  },
  {
    "id": "real-fgv-oab45-q30",
    "leiId": "lindb",
    "numero": "21",
    "ref": "LINDB · Art. 21",
    "area": "Administrativo",
    "q": "José é servidor público estadual lotado em um cargo que exerce o controle interno de determinado órgão administrativo. No exercício de suas atribuições, ele se deparou com um processo administrativo, no qual foi questionada a validade de certo ato administrativo que beneficia a sociedade empresária Calêndula, o qual apresentou vício na sua constituição, mas que está produzindo seus efeitos. Em razão disso, ele tem fundadas dúvidas acerca da necessidade de invalidar o ato administrativo e sobre as providências necessárias para tanto, dúvidas essas que levaram José a consultar a sua assessoria jurídica. À luz do disposto no Decreto-Lei nº 4.657/1942 (LINDB), com a redação conferida pela Lei nº 13.655/2018, que introduziu as disposições sobre segurança jurídica e eficiência na criação e na aplicação do direito público no ordenamento pátrio, assinale a opção que indica o esclarecimento correto prestado pela assessoria jurídica.",
    "alts": [
      "A existência de vício exige que a Administração decrete a invalidação do ato administrativo, com efeitos retroativos, ainda que tal decisão imponha aos sujeitos atingidos ônus e perdas que, em função das peculiaridades do caso, sejam anormais ou excessivos.",
      "Constatado que o vício é insanável, a decisão na esfera administrativa que venha a decretar a invalidação de tal ato administrativo, que ainda não exauriu os seus efeitos, deverá indicar de modo expresso as suas consequências jurídicas e administrativas.",
      "A verificação de qualquer vício em ato administrativo deve ensejar necessariamente a sua invalidação, independentemente do momento em que for verificado e de possíveis alternativas para melhor atender ao interesse público, ainda que tais alternativas possam justificar a sua convalidação.",
      "No âmbito da esfera controladora, observado o vício, é imperiosa a anulação do ato, a ser prontamente realizada de ofício pela Administração, o que prescinde da observância da ampla defesa e do contraditório, bem como da justificação acerca da necessidade e adequação de tal invalidação."
    ],
    "certa": 1,
    "porque": "Invalidação de ato exige indicar consequências jurídicas e administrativas (LINDB · Art. 21).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 30"
  },
  {
    "id": "real-fgv-oab45-q31",
    "leiId": "licitacoes",
    "numero": "138",
    "ref": "Lei 14.133/2021 · Art. 138",
    "area": "Administrativo",
    "q": "A sociedade empresária XYZ, após o regular processo licitatório, celebrou contrato administrativo com o Estado Alfa, sem previsão de cláusula compromissória ou compromisso arbitral. Contudo, sem qualquer justificativa, a Administração Pública, por meio de uma ordem escrita, suspendeu a execução do contrato, o que já perdura por seis meses. Sendo assim, a entidade privada procurou você, para, na qualidade de advogado(a) auxiliá-la a equacionar a questão posta. Nesse cenário, considerando as disposições da Lei nº 14.133/2021 (Lei de Licitações e Contratos Administrativos), assinale a afirmativa correta.",
    "alts": [
      "A extinção do contrato administrativo não é juridicamente cabível, pois a suspensão da sua execução não ultrapassou o prazo de 12 meses.",
      "A sociedade empresária XYZ não tem direito à extinção do contrato administrativo, pois, como o Estado Alfa suspendeu a sua execução, inexiste inadimplemento contratual.",
      "A extinção do contrato administrativo de forma consensual é vedada por expressa previsão legal, a qual impede o emprego da conciliação e da mediação no âmbito da Administração Pública.",
      "A entidade privada contratada tem direito à extinção do contrato administrativo, que poderá ser consensual, por acordo entre as partes, por conciliação, por mediação ou por comitê de resolução de disputas, desde que haja interesse da Administração ou, ainda, por meio de decisão judicial."
    ],
    "certa": 3,
    "porque": "Hipóteses de extinção do contrato administrativo (Lei 14.133/2021 · Art. 138).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 31"
  },
  {
    "id": "real-fgv-oab45-q32",
    "leiId": "improbidade",
    "numero": "17",
    "ref": "Lei 8.429/1992 · Art. 17",
    "area": "Administrativo",
    "q": "Caio, político em primeira legislatura, responde, em Juízo, por ato doloso de improbidade administrativa que teria causado prejuízo ao erário. Registre-se que os fatos apurados remontam a fevereiro de 2024. No curso da demanda, após apresentar contestação, suscitando questões preliminares, Caio foi informado de que o Ministério Público requereu a decretação de indisponibilidade de todos os seus bens, englobando, inclusive, o imóvel onde reside, tido como bem de família e adquirido licitamente. Nesse contexto, preocupado com as consequências que um potencial resultado desfavorável na ação judicial geraria na sua carreira política, Caio procurou você, como advogado(a), afirmando que estaria disposto a celebrar um acordo de não persecução cível com o Ministério Público e que possui condições financeiras de ressarcir até 80% do dano causado ao erário. Buscou, ainda, a sua orientação jurídica sobre o processo em curso. Nesse cenário, considerando as disposições da Lei nº 8.429/1992 (Lei de Improbidade Administrativa), assinale a opção que apresenta, corretamente, sua orientação.",
    "alts": [
      "A defesa técnica poderá interpor agravo de instrumento, caso o Juiz afaste as questões preliminares suscitadas por Caio em sua contestação.",
      "O Juiz poderá, convencido da probabilidade da ocorrência do ato de improbidade administrativa descrito na petição inicial, decretar a indisponibilidade dos bens de Caio, inclusive o bem de família.",
      "Caio sendo condenado em sentença transitada em julgado, além da perda dos valores acrescidos ilicitamente ao patrimônio, estará sujeito à perda da função pública desempenhada e à cassação dos direitos políticos.",
      "O Ministério Público e Caio poderão celebrar acordo de não persecução cível, desde que, além do ressarcimento de 80% do dano causado ao erário, o acusado confesse, formalmente, a prática do ato ímprobo."
    ],
    "certa": 0,
    "porque": "Rito e recursos na ação de improbidade administrativa (Lei 8.429/1992 · Art. 17).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 32"
  },
  {
    "id": "real-fgv-oab45-q33",
    "leiId": "constituicao-federal",
    "numero": "38",
    "ref": "CF/88 · Art. 38",
    "area": "Administrativo",
    "q": "Matheus, servidor público federal estável, ocupante de cargo público no Ministério do Meio Ambiente, externou o desejo de concorrer, nas próximas eleições, ao cargo de Prefeito do Município Alfa, cidade onde nasceu. Encorajado pelos amigos, Matheus, leigo na seara jurídica, entrou em contato com você para que, na qualidade de advogado(a), o orientasse sobre o exercício do mandato de prefeito e sua condição de servidor público federal. Nesse cenário, considerando as disposições da Lei nº 8.112/1990, que dispõe sobre o regime jurídico dos servidores civis da União, das autarquias e das funções públicas federais, assinale a afirmativa correta.",
    "alts": [
      "Investido no mandato de Prefeito do Município Alfa, Matheus ficará afastado do cargo público ocupado no Ministério do Meio Ambiente, sendo-lhe facultado optar pela sua remuneração.",
      "Como os servidores públicos federais não podem dispor de filiação político-partidária, Matheus deverá exonerar-se do cargo público ocupado no Ministério do Meio Ambiente para que possa concorrer nas eleições municipais.",
      "Havendo compatibilidade de horários e sendo investido no mandato de Prefeito do Município Alfa, Matheus perceberá as vantagens do cargo público ocupado no Ministério do Meio Ambiente, sem prejuízo da remuneração do cargo eletivo.",
      "Matheus, a partir do dia primeiro de janeiro do ano da eleição, terá direito, por se tratar de servidor público federal estável, à licença para o exercício de atividade política, que perdurará até o dia subsequente à data da eleição, assegurados os vencimentos do cargo efetivo."
    ],
    "certa": 0,
    "porque": "Servidor eleito prefeito pode optar pela remuneração (CF/88 · Art. 38).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 33"
  },
  {
    "id": "real-fgv-oab45-q34",
    "leiId": "licitacoes",
    "numero": "75",
    "ref": "Lei 14.133/2021 · Art. 75",
    "area": "Administrativo",
    "q": "Lucas, servidor público estatutário do Município Alfa, procurou Rodrigo, proprietário do estabelecimento comercial XYZ, especializado na manutenção de automóveis, para saber se ele tinha interesse em firmar um contrato administrativo, no valor de R$ 60.000,00 (sessenta mil reais), para a prestação de serviços de manutenção de veículos automotores de propriedade do Município. Antes de prosseguir nas tratativas, Rodrigo entrou em contato com você para, na qualidade de advogado(a), prestar-lhe a adequada consultoria jurídica. Considerando as disposições da Lei nº 14.133/2021 (Lei de Licitações e Contratos Administrativos), assinale a afirmativa que apresenta, corretamente, a sua orientação.",
    "alts": [
      "Em razão da inexigibilidade da licitação, é admissível a contratação direta entre o Município Alfa e o particular Rodrigo, desde que seja apresentada justificativa de preço.",
      "O Município Alfa deverá realizar o processo licitatório para celebrar o contrato administrativo, vedando-se a contratação direta no cenário narrado, por ausência de previsão legal.",
      "Admitir-se-á a contratação direta entre o Município Alfa e o particular Rodrigo, desde que o estabelecimento comercial XYZ esteja situado nos limites territoriais do ente federativo contratante.",
      "É possível a contratação direta entre o Município Alfa e o particular Rodrigo, para a prestação de serviços de manutenção de veículos automotores de propriedade do ente federativo, por ser caso de licitação dispensável."
    ],
    "certa": 3,
    "porque": "Dispensa de licitação por valor nos limites legais (Lei 14.133/2021 · Art. 75).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 34"
  },
  {
    "id": "real-fgv-oab45-q35",
    "leiId": "constituicao-federal",
    "numero": "225",
    "ref": "CF/88 · Art. 225",
    "area": "Administrativo",
    "q": "A sociedade empresária Algoz, ao realizar o tratamento de determinados produtos químicos, causou danos ambientais que comprometeram o solo de sua propriedade, sendo certo que tanto o Estado X quanto o Município Y foram omissos no dever de fiscalização. Após a poluidora mascarar os aludidos danos, a propriedade foi vendida para a sociedade empresária Crédula, que não tinha conhecimento de tais fatos. Diante da situação descrita, o Ministério Público ajuizou ação civil pública com vistas a obter a responsabilização civil em decorrência dos danos ambientais, sendo certo que incluiu no polo passivo da demanda a sociedade empresária Crédula, atual proprietária, a sociedade Algoz, que praticou a conduta lesiva ao meio ambiente, bem como o Estado X e o Município Y, pela omissão deles no dever de fiscalização. Considerando os dados apresentados, assinale a afirmativa correta.",
    "alts": [
      "Os entes federativos têm legitimidade passiva para a demanda, na medida em que sua conduta omissiva não pode ensejar a responsabilização civil.",
      "Apenas a sociedade empresária Algoz tem legitimidade passiva para a demanda, na medida em que foi a única que praticou a conduta comissiva que ensejou o dano ambiental.",
      "A sociedade empresária Crédula não pode ser civilmente responsabilizada pelos danos ambientais em comento, de modo que não poderia constar do polo passivo da demanda.",
      "Tanto as referidas sociedades quanto os entes federativos têm legitimidade passiva para a demanda, pois são passíveis de responsabilização civil todos aqueles que concorrerem para o dano ambiental, comissiva ou omissivamente, sendo certo que a obrigação ambiental é de natureza propter rem."
    ],
    "certa": 3,
    "porque": "Responsabilidade por dano ambiental e dever de reparar (CF/88 · Art. 225).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 35"
  },
  {
    "id": "real-fgv-oab45-q37",
    "leiId": "codigo-civil",
    "numero": "125",
    "ref": "CC · Art. 125",
    "area": "Civil",
    "q": "Dagoberto celebrou contrato por meio do qual se comprometeu a comprar a casa de Marina, se seu investimento em ações atingisse um rendimento acima de 10% no dia 20 daquele mês. No dia indicado por Dagoberto, restou comprovado que suas ações renderam 15%, mas ele se negou a comprar o imóvel. Em razão disso, Marina procurou você, como advogado(a), para saber como proceder frente ao caso narrado. Assinale a opção que indica a correta orientação jurídica que você prestou.",
    "alts": [
      "Ela pode exigir a compra da casa, porque o encargo foi cumprido.",
      "Ela não pode exigir a compra da casa, por se tratar de termo incerto.",
      "Ela pode exigir a compra da casa, já que se implementou a condição suspensiva.",
      "Ela não pode exigir a compra da casa, pois a condição do negócio é puramente potestativa."
    ],
    "certa": 2,
    "porque": "Condição suspensiva impede aquisição do direito até o implemento (CC · Art. 125).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 37"
  },
  {
    "id": "real-fgv-oab45-q38",
    "leiId": "codigo-civil",
    "numero": "276",
    "ref": "CC · Art. 276",
    "area": "Civil",
    "q": "Mateus e Pedro adquiriram um veículo de Joana, figurando ambos como devedores solidários. Foi pactuado que o pagamento seria feito no prazo de 30 dias, contado da data da celebração do contrato. Ocorre que, dez dias após o acordo, Mateus faleceu, deixando dois herdeiros. Sobre as obrigações de cada um dos herdeiros de Mateus, assinale a afirmativa correta.",
    "alts": [
      "Estão obrigados a pagar a dívida como um todo, se a obrigação for divisível, com direito de ação regressiva contra Pedro.",
      "Estão desobrigados de qualquer pagamento, pois a responsabilidade pelo pagamento não é transmitida aos herdeiros.",
      "São obrigados, individualmente, a pagar a dívida que corresponder ao devedor solidário falecido, pois a obrigação é divisível.",
      "São obrigados a pagar apenas a parte que corresponder à sua cota hereditária, pois a obrigação é divisível."
    ],
    "certa": 3,
    "porque": "Devedor solidário e quota dos herdeiros (CC · Art. 276).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 38"
  },
  {
    "id": "real-fgv-oab45-q39",
    "leiId": "codigo-civil",
    "numero": "927",
    "ref": "CC · Art. 927",
    "area": "Civil",
    "q": "No último domingo, após uma partida de futebol, Ariano ofereceu carona em seu carro a João, seu fraterno amigo. Ao transitar por certa avenida em velocidade muito acima da permitida, o veículo conduzido por Ariano colidiu com um poste. João, com a colisão, sofreu graves lesões por todo corpo, tendo inclusive que amputar uma perna. A esposa de João, que está grávida, ficou extremamente abalada, encontrando-se internada em Unidade de Terapia Intensiva em um hospital público. A respeito do tema da responsabilidade civil de indenizar, com base nas súmulas do Superior Tribunal de Justiça, assinale a afirmativa correta.",
    "alts": [
      "É possível a cumulação das indenizações de dano estético e dano moral eventualmente sofridos por João, em razão das graves lesões sofridas no acidente.",
      "A legitimidade para pleitear a indenização por dano moral é exclusiva de João, sendo inadmissível que sua esposa venha a pleitear perdas e danos pelo acidente.",
      "Mesmo que o transporte realizado por Ariano tenha sido desinteressado e de simples cortesia, ele responde objetivamente pelos danos sofridos por João.",
      "Como se trata de responsabilidade civil extracontratual, os eventuais danos sofridos por João geram juros moratórios e correção monetária a partir do trânsito em julgado da sentença."
    ],
    "certa": 0,
    "porque": "Obrigação de reparar o dano, incluídos danos morais e estéticos cumuláveis (CC · Art. 927).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 39"
  },
  {
    "id": "real-fgv-oab45-q40",
    "leiId": "codigo-civil",
    "numero": "2006",
    "ref": "CC · Art. 2006",
    "area": "Civil",
    "q": "Gustavo, viúvo, é pai de Heitor e Gabriela. Gustavo tem uma relação harmoniosa com sua filha e extremamente conturbada com o filho. Por essa razão, Gustavo doou para sua filha uma casa que, ao tempo da liberalidade, correspondia a uma pequena fração de seu patrimônio. No contrato de doação, inexistiu qualquer cláusula especial. Dois anos após o referido contrato, Gustavo elaborou seu testamento, dispensando Gabriela de colacionar o bem. Com a morte de Gustavo e a abertura de seu testamento, Heitor está questionando a validade do contrato de doação e da dispensa de colação. Sobre a situação apresentada, assinale a afirmativa correta.",
    "alts": [
      "O contrato de doação é válido, e Gabriela está dispensada de colacionar o bem por força do testamento.",
      "O contrato de doação é válido, mas a dispensa de colação é nula. Essa dispensa só pode ocorrer no próprio contrato de doação.",
      "O contrato de doação é nulo, uma vez que a doação de ascendente para um descendente exige o consentimento dos demais descendentes.",
      "O contrato de doação é anulável, uma vez que a doação de ascendente para um descendente exige o consentimento dos demais descendentes."
    ],
    "certa": 0,
    "porque": "Doação com dispensa de colação no testamento (CC · Art. 2006).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 40"
  },
  {
    "id": "real-fgv-oab45-q42",
    "leiId": "codigo-civil",
    "numero": "1379",
    "ref": "CC · Art. 1379",
    "area": "Civil",
    "q": "Ruth é proprietária do Sítio Felicidade, localizado na zona rural do município de Ribeirão Corrente (SP). Há 15 anos, ela mantém canos subterrâneos de irrigação que atravessam o Sítio da Lua, de propriedade de Demétrio, para captar água de uma nascente situada dentro desse último. O uso sempre foi contínuo e sem oposição, mas invisível a olho nu, já que o sistema está instalado sob o solo. Nunca houve registro da servidão no Cartório de Registro de Imóveis, tampouco um contrato formal entre os antigos proprietários. Em novembro de 2025, Pedro, novo dono do Sítio da Lua, ao descobrir as tubulações, notificou Ruth para interromper o uso da água, alegando que a servidão não se constituiu validamente por ausência de registro. Considerando o caso concreto e as normas do Código Civil sobre a constituição e aquisição de servidões, assinale a afirmativa correta.",
    "alts": [
      "A usucapião da servidão poderia ser reconhecida após cinco anos de uso contínuo, dada a boa-fé e a posse qualificada de Ruth.",
      "Ruth adquiriu a servidão por usucapião, pois o uso foi contínuo e incontestado por mais de dez anos, ainda que não fosse visível.",
      "O direito de Ruth configura mera detenção tolerada, mas poderia ser convertido em servidão após 20 anos de utilização contínua.",
      "Ruth não adquiriu a servidão, pois, não sendo aparente, exige registro no Cartório de Imóveis para a sua constituição válida, não admitindo usucapião."
    ],
    "certa": 3,
    "porque": "Servidão não aparente só se constitui por registro (CC · Art. 1379).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 42"
  },
  {
    "id": "real-fgv-oab45-q43",
    "leiId": "eca",
    "numero": "83",
    "ref": "ECA · Art. 83",
    "area": "Infância",
    "q": "Maria e José, ambos com 45 anos, possuem um filho em comum, Paulo, que, hoje, tem 17 anos. Quando Paulo tinha 12 anos, Maria e José se divorciaram e foi estipulada judicialmente a guarda unilateral para Maria, sendo certo que José sempre usou o seu direito de convivência com o adolescente em finais de semanas alternados. Após muito esforço, Maria conseguiu angariar recursos para fazer uma viagem dentro do território nacional com Paulo. A viagem será de uma semana e não afetará o direito de visitação de José. Ocorre que o genitor se opõe à viagem, mesmo sem apresentar qualquer justificativa para isso. Preocupada, Maria procura você, como advogado(a), para que lhe preste a solução jurídica adequada. De acordo com o ECA, assinale a opção que, corretamente, indica a sua orientação.",
    "alts": [
      "Maria deverá buscar o Juízo da Infância e Juventude e obter alvará para a autorização de viagem.",
      "José só pode se opor à viagem se tivesse sido estipulada a guarda compartilhada, o que não é a hipótese apresentada.",
      "Maria só pode fazer essa viagem com expressa autorização de José, já que ambos são detentores do poder familiar.",
      "Maria não precisa da anuência do genitor, nem de autorização judicial, uma vez que a viagem é dentro do território nacional."
    ],
    "certa": 3,
    "porque": "Viagem de adolescente dentro do país e autorização (ECA · Art. 83).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 43"
  },
  {
    "id": "real-fgv-oab45-q44",
    "leiId": "eca",
    "numero": "207",
    "ref": "ECA · Art. 207",
    "area": "Infância",
    "q": "Marcos, 17 anos, responde a processo de apuração de ato infracional. Segundo a representação, o adolescente foi apreendido quando estava subtraindo bens de um estabelecimento comercial. Assim, foi-lhe imputada a conduta análoga ao Art. 155 do Código Penal (furto). Mariana, 40 anos, mãe de Marcos, o(a) procura, na condição de advogado(a), para fazer a defesa. Designada audiência de apresentação, estavam presentes Marcos, Mariana e as testemunhas de acusação. Tanto Marcos quanto Mariana confirmaram, perante a autoridade judiciária, que você fará a defesa técnica naquele processo. Entretanto, o Juízo verificou que não há procuração juntada aos autos. Por isso, o excluiu do feito e nomeou a Defensoria Pública para patrocinar os interesses do adolescente, contra a vontade deste e de sua genitora. Considerando o caso acima narrado, assinale a afirmativa correta.",
    "alts": [
      "O Magistrado errou ao nomear a Defensoria Pública, pois deveria ter adiado a audiência e dado um prazo razoável para a juntada da procuração.",
      "Considerando a ausência de procuração, o adolescente estava indefeso, de modo que o Juízo agiu corretamente ao nomear a Defensoria Pública.",
      "O Magistrado errou, uma vez que é dispensada a outorga de mandato quando o advogado(a) constituído(a) tiver sido indicado(a) por ocasião de ato formal com a presença da autoridade judiciária.",
      "O Juízo errou, pois deveria adiar o ato e oficiar à OAB para a apuração de eventual infração disciplinar, já que o advogado(a) não poderia se apresentar na audiência sem a juntada da respectiva procuração."
    ],
    "certa": 2,
    "porque": "Procedimento de apuração de ato infracional e defesa (ECA · Art. 207).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 44"
  },
  {
    "id": "real-fgv-oab45-q45",
    "leiId": "cdc",
    "numero": "47",
    "ref": "CDC · Art. 47",
    "area": "Consumidor",
    "q": "Augusto assinou um contrato de adesão com a sociedade empresária AquaLimpa, fornecedora de água e esgoto em sua cidade, para o fornecimento de água em sua residência. Após meses de uso regular, Augusto foi surpreendido por uma cobrança inesperada no valor de R$ 2.500,00 (dois mil e quinhentos reais), sendo alegado um “ajuste de consumo retroativo”. A sociedade empresária AquaLimpa informou que o valor deveria ser pago imediatamente para evitar o corte no fornecimento de água. No entanto, Augusto verificou que o contrato não mencionava essa possibilidade de ajuste retroativo, nem qualquer explicação prévia sobre o cálculo desse valor. Diante da situação hipotética narrada e com base no Código de Defesa do Consumidor, assinale a afirmativa correta.",
    "alts": [
      "Por ser um contrato escrito, Augusto não tem direito de contestar a cobrança, já que os termos do contrato foram previamente estipulados pela sociedade empresária e aceitos por ele.",
      "Augusto deve questionar judicialmente a cobrança, uma vez que o contrato de adesão deve ser interpretado da forma mais favorável ao consumidor quando houver cláusulas ambíguas, contraditórias ou omissas.",
      "Como o fornecimento de água é um serviço essencial, a sociedade empresária AquaLimpa não pode cortar o fornecimento de água, embora possa realizar a cobrança dos valores retroativos nos termos pactuados.",
      "A sociedade empresária AquaLimpa pode cortar o fornecimento de água imediatamente se Augusto não pagar a dívida, pois a imediata interrupção no fornecimento de serviços em razão de inadimplência, independentemente de notificação, é lícita."
    ],
    "certa": 1,
    "porque": "Contrato de adesão se interpreta de forma mais favorável ao consumidor (CDC · Art. 47).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 45"
  },
  {
    "id": "real-fgv-oab45-q46",
    "leiId": "cdc",
    "numero": "12",
    "ref": "CDC · Art. 12",
    "area": "Consumidor",
    "q": "Maria adquiriu um aquecedor elétrico de uma marca renomada. Após uma semana de uso, o aquecedor apresentou um curtocircuito, causando um incêndio que danificou parte de sua residência. Após investigações, constatou-se que o defeito era decorrente de uma falha de fabricação, já relatada por outros consumidores. Ao buscar uma solução com o fabricante, este alegou que o acidente foi causado pelo uso inadequado do produto e negou responsabilidade. Sobre o fato narrado, com base no Código de Defesa do Consumidor, assinale a afirmativa correta.",
    "alts": [
      "No caso, não há que se falar em responsabilidade do fornecedor, pois o risco de curto-circuito é inerente a todos os produtos elétricos.",
      "O fabricante só será responsabilizado se Maria provar que o acidente não decorreu de uso inadequado, independentemente da constatação do defeito do produto.",
      "O fabricante poderá ser responsabilizado se Maria provar que utilizou o aquecedor conforme as instruções do manual de uso, bem como demonstrar a adequação de suas instalações elétricas.",
      "O fabricante é responsável pelos danos causados pelo aquecedor defeituoso, independentemente de culpa e, comprovado o nexo causal entre o defeito e os danos, responderá de forma objetiva."
    ],
    "certa": 3,
    "porque": "Responsabilidade objetiva do fabricante por defeito do produto (CDC · Art. 12).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 46"
  },
  {
    "id": "real-fgv-oab45-q47",
    "leiId": "falencias",
    "numero": "45",
    "ref": "Lei 11.101/2005 · Art. 45",
    "area": "Empresarial",
    "q": "À Assembleia de Credores, convocada para deliberação sobre o plano de recuperação judicial apresentado por Atacado Têxtil Itapemirim Ltda., compareceram os credores Afonso Fundão e Viana & Cia. Ltda. O primeiro é sócio da recuperanda e credor por empréstimo fornecido a ela; o segundo é credor por duplicatas, cujo valor e condições de pagamento não serão alterados pelo plano. Com base nessas informações e nas disposições sobre a participação e o voto nas Assembleias de Credores (Lei nº 11.101/2005), assinale a afirmativa correta.",
    "alts": [
      "Apenas Afonso Fundão poderá votar, já que se trata de credor subordinado, integrante da classe III; Viana & Cia. Ltda. não poderá votar, porque o plano não alterou o valor ou as condições originais de pagamento.",
      "Nenhum dos credores poderá votar na Assembleia, em razão de o primeiro ser sócio da devedora, e o segundo não ter alterado o valor ou as condições originais de pagamento.",
      "Ambos poderão votar, em razão de o primeiro ser credor subordinado e o segundo credor quirografário, integrando a classe III na composição da Assembleia.",
      "Apenas Viana & Cia. Ltda. poderá votar na Assembleia por ser credor quirografário, integrando a classe III; Afonso Fundão não poderá votar, em razão de ser sócio da devedora."
    ],
    "certa": 1,
    "porque": "Voto na assembleia geral de credores na recuperação (Lei 11.101/2005 · Art. 45).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 47"
  },
  {
    "id": "real-fgv-oab45-q48",
    "leiId": "codigo-civil",
    "numero": "977",
    "ref": "CC · Art. 977",
    "area": "Empresarial",
    "q": "Pedro e Vitória são casados desde 2005 no regime de comunhão parcial de bens e pretendem constituir sociedade simples com seus filhos Carlos e Conceição. De acordo com as regras do Código Civil para a participação de pessoas casadas em sociedade, assinale a afirmativa correta.",
    "alts": [
      "É possível a constituição de sociedade simples simultaneamente entre os cônjuges e seus filhos, tendo em vista não ser a sociedade empresária.",
      "É defeso a constituição de sociedade simples simultaneamente entre os cônjuges e seus filhos, qualquer que seja o regime de bens do casamento.",
      "É possível a constituição de sociedade simples entre os cônjuges e seus filhos simultaneamente, tendo em vista ser o regime de bens do casamento de comunhão parcial.",
      "É defeso a constituição de sociedade simples simultaneamente entre os cônjuges e seus filhos, pois o casamento foi celebrado em regime de bens diferente do da separação absoluta."
    ],
    "certa": 2,
    "porque": "Sociedade entre cônjuges conforme o regime de bens (CC · Art. 977).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 48"
  },
  {
    "id": "real-fgv-oab45-q51",
    "leiId": "cpc",
    "numero": "1015",
    "ref": "CPC · Art. 1015",
    "area": "Processo",
    "q": "José ajuizou ação de indenização por danos materiais e morais contra Ana. Na petição inicial, José formulou requerimento de tutela provisória de urgência para que fosse determinado o bloqueio imediato de bens detidos por Ana, até o valor pleiteado por José no processo judicial, como forma de resguardar uma futura indenização para José, se forem julgados procedentes os seus pedidos de danos materiais e morais. Após realizar a admissibilidade da petição inicial, o magistrado concedeu a tutela provisória de urgência em favor de José. Nessa situação hipotética, assinale a opção que indica o recurso a ser interposto por Ana.",
    "alts": [
      "Não cabe recurso imediato contra a decisão que defere a tutela provisória de urgência.",
      "Agravo de instrumento, uma vez que a decisão que defere a tutela provisória de urgência é decisão interlocutória impugnável por tal recurso.",
      "Apelação, tendo em vista que a decisão que defere a tutela provisória de urgência tem natureza de sentença, passível de impugnação por tal recurso.",
      "Apelação, tendo em vista que a decisão que defere a tutela provisória de urgência é decisão interlocutória passível de impugnação por tal recurso."
    ],
    "certa": 1,
    "porque": "Agravo de instrumento contra decisão sobre tutela de urgência (CPC · Art. 1015).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 51"
  },
  {
    "id": "real-fgv-oab45-q52",
    "leiId": "cpc",
    "numero": "343",
    "ref": "CPC · Art. 343",
    "area": "Processo",
    "q": "Joana ajuizou ação declaratória de nulidade de negócio jurídico em face de João e Regina, alegando ter sido vítima de dolo de ambos na celebração de contrato de compra e venda de imóvel. Em sede de contestação, além de negarem os fatos alegados por Joana, João e Regina procuram você, como advogado(a), para propor reconvenção contra Joana e Marcelo, seu fiador, para cobrar valores alegadamente em atraso, referentes às parcelas do contrato de compra e venda firmado pelas partes. Sobre o caso acima, assinale a opção que apresenta, corretamente, a orientação jurídica prestada.",
    "alts": [
      "Joana poderá desistir da ação para impedir o prosseguimento da reconvenção.",
      "Joana, com a propositura da reconvenção, será citada pessoalmente e deverá apresentar resposta no prazo de 15 dias.",
      "Não há óbice à propositura da reconvenção em face de Joana e de Marcelo, ainda que este não tenha sido o autor do processo originário.",
      "A reconvenção somente poderá ser admitida porque João e Regina contestaram o pedido, não sendo lícita a propositura de reconvenção sem que o réu ofereça contestação."
    ],
    "certa": 2,
    "porque": "Reconvenção pode ser proposta contra autor e terceiro (CPC · Art. 343).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 52"
  },
  {
    "id": "real-fgv-oab45-q53",
    "leiId": "cpc",
    "numero": "529",
    "ref": "CPC · Art. 529",
    "area": "Processo",
    "q": "Lucas requereu o cumprimento de sentença de obrigação de pagar alimentos, decorrente de sentença condenatória proferida em desfavor de Leonardo, seu pai, que é servidor público, condenado ao pagamento de alimentos, no percentual de 20% de seus rendimentos líquidos. Regularmente intimado, Leonardo não pagou o débito cobrado, porém apresentou petição alegando que enfrenta dificuldades financeiras que impossibilitam o cumprimento da obrigação, requerendo ao Juízo a concessão de maior prazo para pagar a dívida. Sobre o caso apresentado, assinale a afirmativa correta.",
    "alts": [
      "A comprovação de que Leonardo poderá cumprir parcialmente a obrigação alimentar justificará o inadimplemento em absoluto.",
      "Não acolhida a defesa de Leonardo, o Juiz decretará a sua prisão pelo prazo de dois a seis meses, que, se cumprida, o eximirá do pagamento das prestações vencidas.",
      "O Juiz poderá ordenar a prisão civil de Leonardo em razão do inadimplemento das obrigações referentes às cinco prestações anteriores ao ajuizamento da execução e as que vencerem no curso do processo.",
      "Lucas poderá requerer o desconto em folha de pagamento da importância da prestação alimentícia, buscando o pagamento dos alimentos vencidos e vincendos devidos por Leonardo, até o limite de 50% dos ganhos líquidos do executado."
    ],
    "certa": 3,
    "porque": "Desconto de alimentos em folha com limite de 50% (CPC · Art. 529).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 53"
  },
  {
    "id": "real-fgv-oab45-q54",
    "leiId": "cpc",
    "numero": "610",
    "ref": "CPC · Art. 610",
    "area": "Processo",
    "q": "Marta faleceu, deixando três filhos, cônjuge e bens a inventariar. Nenhum dos herdeiros é incapaz, há consenso sobre a partilha, e eles desejam realizar o inventário da forma mais rápida possível. Considerando os procedimentos judiciais e extrajudiciais que regem o inventário e a partilha, assinale a afirmativa que apresenta a providência a ser adotada pelos herdeiros.",
    "alts": [
      "Realizar o inventário extrajudicial por meio de escritura pública, sendo necessária a assistência de um(a) advogado(a).",
      "Realizar o inventário extrajudicial por meio de escritura pública, exigindo-se assistência de um(a) advogado(a) e a intervenção do Ministério Público a fim de controlar a legalidade da partilha.",
      "Ajuizar ação pelo procedimento comum de inventário e partilha, os quais necessariamente devem ocorrer pela via judicial, independentemente da existência de consenso entre os herdeiros.",
      "Comparecer perante o Tabelionato e realizar o inventário e a partilha mediante escritura pública, dispensada a assistência de um(a) advogado(a) por haver acordo sobre a partilha."
    ],
    "certa": 0,
    "porque": "Inventário extrajudicial por escritura com advogado (CPC · Art. 610).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 54"
  },
  {
    "id": "real-fgv-oab45-q55",
    "leiId": "cpc",
    "numero": "525",
    "ref": "CPC · Art. 525",
    "area": "Processo",
    "q": "Glauco ingressou com uma ação contra Alex que, após o trânsito em julgado da sentença condenatória, deu início ao cumprimento de sentença. Alex foi devidamente intimado para pagar o débito no prazo legal, mas não realizou o pagamento. Seis dias após o término do prazo para o pagamento, ao ser questionado sobre a apresentação da impugnação ao cumprimento de sentença, Alex afirmou que ainda aguardava uma intimação específica para impugnar, pois acreditava que o prazo para se manifestar só começaria a contar após essa nova intimação. Diante dessa situação, assinale a afirmativa correta.",
    "alts": [
      "Alex está correto, pois o prazo para impugnação ao cumprimento de sentença só se inicia após uma nova intimação específica para esse fim.",
      "O prazo para impugnação ao cumprimento de sentença tem início após o transcurso do prazo para o pagamento voluntário, independentemente de nova intimação.",
      "Alex pode apresentar a impugnação a qualquer momento durante a execução, pois não há prazo específico para essa manifestação, em razão do princípio da ampla defesa, devendo ser apresentada em autos apartados.",
      "O prazo para a impugnação ao cumprimento de sentença tem início antes do prazo para o pagamento voluntário, isto é, primeiro Alex é intimado para impugnar e, caso a impugnação não seja acolhida, ele é intimado para efetuar o pagamento do débito."
    ],
    "certa": 1,
    "porque": "Impugnação ao cumprimento de sentença e seu prazo (CPC · Art. 525).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 55"
  },
  {
    "id": "real-fgv-oab45-q56",
    "leiId": "cpc",
    "numero": "337",
    "ref": "CPC · Art. 337",
    "area": "Processo",
    "q": "Joana ajuizou ação em face de Pietra, cirurgiã plástica, requerendo a sua condenação ao pagamento de danos morais e estéticos, resultantes de procedimento estético malsucedido. Ocorre que, anteriormente, em decisão transitada em julgado, fundada na mesma causa de pedir e contra a mesma profissional, um pedido idêntico de Joana foi julgado improcedente em face de Pietra, sob o fundamento de que não restou comprovada conduta negligente de Pietra, a ensejar a sua condenação. Em tal hipótese, assinale a opção que indica o fenômeno processual cabível para extinguir a ação proposta por Joana.",
    "alts": [
      "Conexão, por ser comum o pedido e a causa de pedir.",
      "Litispendência, por se repetir ação já proposta e em curso.",
      "Perempção, por ter havido extinção de ação anteriormente proposta por Joana.",
      "Coisa julgada, por haver decisão de mérito transitada em julgado com as mesmas partes, causa de pedir e pedido."
    ],
    "certa": 3,
    "porque": "Coisa julgada é preliminar de contestação (CPC · Art. 337).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 56"
  },
  {
    "id": "real-fgv-oab45-q57",
    "leiId": "codigo-penal",
    "numero": "7",
    "ref": "CP · Art. 7º",
    "area": "Penal",
    "q": "Waldir, cidadão brasileiro, depois de anos de poupança, conseguiu realizar o sonho de infância e comprou um pacote de viagem para conhecer a cidade de Orlando, nos EUA. Como nunca havia viajado em avião, Waldir irritou-se com as condições precárias disponibilizadas na classe econômica da aeronave privada registrada sob bandeira brasileira e desistiu da viagem durante o voo, exigindo, aos gritos, o imediato retorno ao aeroporto de origem. Ao ser advertido pela tripulação, Waldir agrediu fisicamente o comissário de bordo, de nacionalidade brasileira, causando-lhe lesão corporal grave, quando o avião já sobrevoava território estrangeiro. Sobre essa situação hipotética, assinale a afirmativa correta.",
    "alts": [
      "O fato está incondicionalmente sujeito à legislação brasileira, tendo em vista a nacionalidade do autor e da vítima do delito.",
      "O fato está sujeito, simultaneamente, à legislação brasileira e à legislação estrangeira, sendo aplicável a teoria da ubiquidade quanto ao tempo do delito.",
      "O fato está sujeito exclusivamente à legislação estrangeira, haja vista que a aeronave privada estava em território estrangeiro quando ocorreu a prática do delito.",
      "O fato estará sujeito à legislação brasileira, caso não seja julgado no país estrangeiro em cujo território se encontrava a aeronave no momento da prática do delito."
    ],
    "certa": 3,
    "porque": "Extraterritorialidade da lei penal brasileira (CP · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 57"
  },
  {
    "id": "real-fgv-oab45-q58",
    "leiId": "ctb",
    "numero": "303",
    "ref": "CTB · Art. 303",
    "area": "Penal",
    "q": "Na noite em que completou 19 anos de idade, Júnior, morador do bairro Leblon, RJ, resolveu testar o Bugatti Chiron de seu pai, que é o carro mais caro do Brasil, avaliado em cerca de 10 milhões de reais. Júnior esqueceu a sua carteira de habilitação em casa e saiu com o veículo, mas, por desconhecer a extraordinária potência do motor, perdeu o controle da direção e abalroou José, morador de rua, que foi socorrido, mas teve as pernas amputadas. Diante de tal situação hipotética, com base nos princípios aplicáveis ao conflito aparente de normas penais, assinale a afirmativa correta.",
    "alts": [
      "Por força do princípio da consunção, Júnior deverá responder pelo delito de tentativa de homicídio culposo.",
      "Por força do princípio da subsidiariedade, Júnior deverá responder pelo delito de lesão corporal de natureza grave.",
      "Por força do princípio da especialidade, Júnior deverá responder pelo delito de lesão corporal culposa na direção de veículo automotor.",
      "Por força do princípio da alternatividade, Júnior deverá responder pelo delito de dirigir veículo automotor, em via pública, sem a devida habilitação, ou pelo delito de lesão corporal culposa."
    ],
    "certa": 2,
    "porque": "Lesão corporal culposa no trânsito é crime especial do CTB (CTB · Art. 303).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 58"
  },
  {
    "id": "real-fgv-oab45-q59",
    "leiId": "codigo-penal",
    "numero": "150",
    "ref": "CP · Art. 150",
    "area": "Penal",
    "q": "João é missionário, e Pedro é pastor, ambos da mesma igreja. O primeiro planejou apropriar-se do dinheiro dos dízimos que Pedro costumava guardar em uma urna em seu quarto, localizado nos fundos da igreja. Quando Pedro se ausentou durante a noite, João pulou o muro e arrombou a fechadura, mas, ao se aproximar da urna, foi tomado por um sentimento sobrenatural, orou para livrar-se dos maus pensamentos e foi embora. Sobre a ação praticada por João, assinale a afirmativa correta.",
    "alts": [
      "João percorreu as fases da cogitação, preparação e execução, que integram o iter criminis, mas não exauriu a conduta, o que era imprescindível para a caracterização da tentativa.",
      "João praticou tentativa de furto e ser-lhe-á aplicada a pena do crime consumado a ser reduzida, dentro das margens legais, segundo o trecho do iter criminis que foi percorrido.",
      "João praticou tentativa imperfeita de furto, pois, apesar de ter praticado todos os atos executórios, o resultado não foi atingido por circunstâncias sobrenaturais avessas à vontade do agente.",
      "João consumou o crime de violação de domicílio, pois, de maneira livre e consciente, ingressou na casa alheia contra a vontade de quem de direito."
    ],
    "certa": 3,
    "porque": "Violação de domicílio (CP · Art. 150).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 59"
  },
  {
    "id": "real-fgv-oab45-q60",
    "leiId": "codigo-penal",
    "numero": "159",
    "ref": "CP · Art. 159",
    "area": "Penal",
    "q": "Abelardo pegou a filha de Geraldo na saída do colégio e a manteve sob seu poder durante cinco dias, liberando-a após ter sido cumprida a exigência de pagamento da quantia de R$ 100.000,00 (cem mil reais). No terceiro dia do encarceramento, entrou em vigor uma nova lei que dobrou a pena aplicável ao crime de extorsão mediante sequestro. Sobre a aplicabilidade da nova lei ao caso narrado, assinale a afirmativa correta.",
    "alts": [
      "É inaplicável, por força do princípio da retroatividade da lei penal.",
      "É aplicável, por força do princípio da alternatividade da lei penal.",
      "É aplicável, por força do princípio da continuidade das leis.",
      "É inaplicável, por força do princípio da ubiquidade da lei penal."
    ],
    "certa": 2,
    "porque": "Extorsão mediante sequestro e lei penal no tempo (CP · Art. 159).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 60"
  },
  {
    "id": "real-fgv-oab45-q61",
    "leiId": "codigo-penal",
    "numero": "20",
    "ref": "CP · Art. 20",
    "area": "Penal",
    "q": "Em 1º de abril, dia da mentira, Maria resolveu “pregar uma peça” em Pedro, coveiro no cemitério Paz Eterna. Maria pediu a José que divulgasse nas redes sociais que ela falecera após ter sofrido um infarto. Como parte da encenação, Maria sedou-se e deitou-se em um caixão, que foi lacrado e encaminhado por José, com documentos sofisticadamente falsificados, para a sede do Paz Eterna. Sem ser avisado ou desconfiar da farsa, Pedro ficou muito triste e, após orar pela alma de Maria, cumpriu seu dever profissional, realizando a cremação e guardando as cinzas num pote de vidro, que se quebrou. Sobre o procedimento de Pedro, assinale a afirmativa correta.",
    "alts": [
      "Ele não praticou crime, pois agiu com base em erro de tipo invencível.",
      "Ele praticou apenas o delito de vilipêndio culposo das cinzas do cadáver de Maria.",
      "Ele praticou o delito de homicídio culposo por descumprir dever de cuidado objetivo.",
      "Ele praticou o delito de homicídio qualificado pela impossibilidade de reação da vítima."
    ],
    "certa": 0,
    "porque": "Erro de tipo invencível exclui dolo e culpa (CP · Art. 20).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 61"
  },
  {
    "id": "real-fgv-oab45-q62",
    "leiId": "codigo-penal",
    "numero": "22",
    "ref": "CP · Art. 22",
    "area": "Penal",
    "q": "Bernardo é gerente bancário e teve seu filho levado por terceiros, que lhe exigiram o pagamento de um milhão de reais para devolvêlo com vida. Bernardo, valendo-se de sua condição de gerente de banco, foi à agência em que trabalhava e subtraiu a quantia, sendo, entretanto, flagrado quando chegava em sua casa portando o dinheiro subtraído. Sobre a situação de Bernardo no fato hipotético, assinale a afirmativa correta.",
    "alts": [
      "Agiu amparado por exercício regular de direito.",
      "Está isento de pena por inexigibilidade de conduta diversa.",
      "Agiu em legítima defesa de terceiro e está excluída a antijuridicidade da conduta.",
      "Deve responder pelo crime de furto consumado, pois chegou a ter posse pacífica do dinheiro."
    ],
    "certa": 1,
    "porque": "Coação moral irresistível e inexigibilidade de conduta diversa (CP · Art. 22).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 62"
  },
  {
    "id": "real-fgv-oab45-q63",
    "leiId": "cpp",
    "numero": "567",
    "ref": "CPP · Art. 567",
    "area": "Penal",
    "q": "Lucas era investigado por estupro de vulnerável, pois, de acordo com as investigações, teria mantido relações sexuais com pessoa menor de 14 anos. A partir de indícios concretos, a 1ª Vara Criminal da Comarca correspondente ao local dos fatos expediu mandado de busca e apreensão de aparelhos eletrônicos de Lucas, após regular requerimento do Ministério Público. Nos dispositivos eletrônicos apreendidos foram localizados diversos arquivos, cujo conteúdo apresentava abuso sexual infantil, armazenados e compartilhados nas redes sociais, acessíveis de qualquer lugar do país e do exterior, sem se confirmar, contudo, a hipótese inicial de estupro de vulnerável. Assim, Lucas foi denunciado como incurso nas penas do Art. 241A e do Art. 241-B, ambos do ECA (divulgação e armazenamento de conteúdo pornográfico envolvendo criança ou adolescente). A sentença foi proferida pelo Juiz de Direito da 1ª Vara Criminal da Comarca, tendo sido confirmada pelo Tribunal de Justiça correspondente, e transitada em julgado, condenando Lucas a 5 anos de reclusão, em regime semiaberto. A respeito dos fatos, assinale a opção que apresenta, corretamente, a providência de Direito Processual Penal que o(a) advogado(a) deve adotar.",
    "alts": [
      "A ocorrência do trânsito em julgado impede que sejam suscitadas questões processuais atinentes à nulidade ou à incompetência absoluta, admitindo-se a rediscussão dos fatos apenas se for baseada em prova nova, mediante revisão criminal.",
      "Pode ser alegada a nulidade da busca e apreensão e de todos os atos dela decorrentes, diante da incompetência absoluta do Juízo que determinou a diligência, impetrando-se habeas corpus.",
      "Pode ser impetrado habeas corpus, alegando a nulidade da sentença e de todos os atos decisórios posteriores à realização da busca e apreensão, diante da incompetência absoluta do Juízo.",
      "Tendo em vista que a busca e apreensão foi deferida apenas para a investigação de estupro de vulnerável, é incabível a utilização das provas na persecução penal relativa a fato diverso, o que pode ser alegado pela impetração de um mandado de segurança."
    ],
    "certa": 2,
    "porque": "Incompetência do juízo anula só os atos decisórios (CPP · Art. 567).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 63"
  },
  {
    "id": "real-fgv-oab45-q64",
    "leiId": "execucao-penal",
    "numero": "197",
    "ref": "Lei 7.210/1984 · Art. 197",
    "area": "Penal",
    "q": "Arthur está cumprindo pena privativa de liberdade pela prática do crime de furto qualificado. Durante o curso da execução penal sofreu uma queda e ficou tetraplégico, atestado em laudo médico oficial. No final do ano, o Presidente da República concedeu indulto natalino via Decreto, abrangendo os casos de tetraplegia superveniente à prática do delito, desde que o crime tivesse sido praticado sem violência ou grave ameaça. Sendo assim, você, como advogado(a) de Arthur, formulou o pedido de declaração da extinção da punibilidade ao Juízo da Execução, que indeferiu o pedido, sem apresentar fundamentação. Diante do caso narrado, na qualidade de advogado(a) de Arthur, você deve interpor",
    "alts": [
      "agravo em execução, no prazo de cinco dias. Sem prejuízo, pode ser impetrado habeas corpus.",
      "recurso de apelação, no prazo de cinco dias. Sem prejuízo, pode ser impetrado habeas corpus.",
      "agravo em execução, no prazo de cinco dias. Apenas em caso de não ser interposto recurso, pode-se optar pela via do habeas corpus.",
      "recurso em sentido estrito, no prazo de cinco dias. Diante da unirecorribilidade das decisões, de forma alternativa, pode-se optar pela via do habeas corpus."
    ],
    "certa": 0,
    "porque": "Agravo em execução no prazo de 5 dias (Lei 7.210/1984 · Art. 197).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 64"
  },
  {
    "id": "real-fgv-oab45-q65",
    "leiId": "codigo-penal",
    "numero": "145",
    "ref": "CP · Art. 145",
    "area": "Penal",
    "q": "Túlio abriu sua geladeira, retirou sua água com gás e, ao beber, sentiu um gosto estranho, posteriormente vindo a descobrir que se tratava de solvente. Em seguida, Túlio entrou no quarto e chamou sua esposa, Felícia, de “assassina”. Após o esclarecimento de que o solvente tinha sido colocado por equívoco na geladeira por seu filho Thor, Túlio pediu desculpas à Felícia. Alguns dias depois, Felícia contou, em uma roda informal, para a sua amiga Promotora de Justiça, que o marido a havia chamado de “assassina”. Diante de tais fatos, o Ministério Público ofereceu a denúncia por crime de injúria em desfavor de Túlio. Sobre o caso narrado, como advogado(a) de Túlio, assinale a afirmativa correta.",
    "alts": [
      "Em razão de envolver violência doméstica, o crime é de ação penal pública incondicionada, cabendo apenas se defender quanto ao mérito da acusação.",
      "O crime é de ação penal privada, devendo ser alegada a ilegitimidade do Ministério Público para a propositura da ação.",
      "O crime é de ação penal pública condicionada à representação, e essa conversa informal já vale como representação, cabendo apenas se defender quanto ao mérito da acusação.",
      "O crime é de ação pública condicionada à representação, mas a conversa informal não pode ser aceita como exercício do direito de representar."
    ],
    "certa": 1,
    "porque": "Injúria é crime de ação penal privada (CP · Art. 145).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 65"
  },
  {
    "id": "real-fgv-oab45-q67",
    "leiId": "cpp",
    "numero": "386",
    "ref": "CPP · Art. 386",
    "area": "Penal",
    "q": "Caim, desejando matar Abel, lhe ofereceu um pastel de camarão durante uma festa, sabendo que esse alimento lhe causaria severa alergia. Abel consumiu o pastel oferecido por Caim, além de diversos outros salgados e, em sequência, teve uma violenta crise alérgica, vindo a falecer. Acionada a polícia, os investigadores recolheram, em um mesmo invólucro, todos os alimentos da festa, os quais foram submetidos à perícia, que concluiu que “todos os alimentos periciados contêm traços de camarão em quantidade suficiente para causar a morte da vítima, da forma como ocorreu, não se podendo precisar se a contaminação de tais alimentos ocorreu durante o preparo, na cozinha, ou durante o recolhimento pela Polícia.” A necropsia revelou que o consumo de substância alergênica causou a morte de Abel. Sabe-se, ainda, que não é mais possível repetir a colheita de vestígios e a perícia dos alimentos. Assim, Caim foi denunciado pelo homicídio doloso de Abel. Como advogado de Caim, é correto afirmar que a quebra da cadeia de custódia enseja",
    "alts": [
      "a ausência de fiabilidade do laudo de necrópsia.",
      "a ausência de prova fiável do nexo de causalidade.",
      "a nulidade absoluta do processo, atingindo todas as provas produzidas.",
      "a nulidade da prova pericial, a qual deve ser desentranhada do processo."
    ],
    "certa": 1,
    "porque": "Absolvição por insuficiência de prova (CPP · Art. 386).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 67"
  },
  {
    "id": "real-fgv-oab45-q68",
    "leiId": "cpp",
    "numero": "427",
    "ref": "CPP · Art. 427",
    "area": "Penal",
    "q": "Flávia foi pronunciada pela suposta prática de crime de aborto. O processo estava tramitando na cidade de Salgados, PA, e teve grande repercussão no local, havendo, inclusive, várias ameaças de populares contra a ré. A sessão de julgamento pelo júri popular já foi designada, tendo a defesa sido intimada da referida designação. Sobre a hipótese, assinale a opção que indica o modo adequado de você, como advogado(a) da ré, requerer que o julgamento ocorra em outra Comarca.",
    "alts": [
      "Suscitar incidente de deslocamento de competência para a Justiça Federal.",
      "Apresentar um pedido de Revisão Criminal.",
      "Oferecer exceção de incompetência territorial.",
      "Pedir o desaforamento do júri."
    ],
    "certa": 3,
    "porque": "Desaforamento do julgamento pelo júri (CPP · Art. 427).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 68"
  },
  {
    "id": "real-fgv-oab45-q69",
    "leiId": "previdencia",
    "numero": "42",
    "ref": "Lei 8.213/1991 · Art. 42",
    "area": "Previdenciário",
    "q": "Joana Silva, empregada doméstica, prestando serviço aos mesmos empregadores por cinco anos consecutivos, é demitida por justa causa, devido à prática de ilícito prontamente comprovado em ambiente laboral. Joana, seis meses após o desligamento, sofreu um acidente de trânsito, restando incapacitada permanentemente para qualquer atividade remunerada. Nesse contexto, assinale a afirmativa correta.",
    "alts": [
      "Joana poderá obter o benefício previdenciário de aposentadoria por incapacidade permanente.",
      "Joana não possui direito a qualquer prestação previdenciária, haja vista o desligamento por justa causa.",
      "Joana, caso comprove ter efetuado recolhimentos como facultativa, pode obter a concessão do benefício previdenciário.",
      "Joana somente pode obter o benefício previdenciário se o acidente tiver ocorrido no prazo de três meses após a demissão."
    ],
    "certa": 0,
    "porque": "Aposentadoria por incapacidade permanente (Lei 8.213/1991 · Art. 42).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 69"
  },
  {
    "id": "real-fgv-oab45-q70",
    "leiId": "previdencia",
    "numero": "118",
    "ref": "Lei 8.213/1991 · Art. 118",
    "area": "Previdenciário",
    "q": "Sílvia Lima, empregada segurada do Regime Geral da Previdência Social (RGPS), desempenha suas funções em atividades externas, mediante entregas de produtos elaborados por seu empregador. Em uma de suas entregas, logo após deixar a mercadoria e já no retorno ao seu posto de trabalho, foi atingida por um veículo em alta velocidade, que transitava em desacordo com os limites da via. Em virtude do ocorrido, Sílvia permaneceu afastada por um ano, em gozo de benefício previdenciário por incapacidade temporária, tendo se recuperado plenamente para as suas atividades. Sobre a situação de Sílvia, segundo o RGPS, assinale a afirmativa correta.",
    "alts": [
      "Ela poderá se aposentar por incapacidade permanente.",
      "Ela tem direito ao auxílio-acidente após o retorno às atividades.",
      "Ela, durante o afastamento, deve continuar a receber salários, normalmente.",
      "Ela, após o retorno à sua atividade, gozará de estabilidade provisória de 12 meses no emprego."
    ],
    "certa": 3,
    "porque": "Estabilidade acidentária de 12 meses após auxílio por acidente (Lei 8.213/1991 · Art. 118).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 70"
  },
  {
    "id": "real-fgv-oab45-q71",
    "leiId": "clt",
    "numero": "75-B",
    "ref": "CLT · Art. 75-B",
    "area": "Trabalho",
    "q": "A sociedade empresária Bons Caminhos Ltda. consultou você, como advogado(a), porque pretendia contratar, em setembro de 2025, alguns aprendizes e estagiários com 18 anos de idade para que realizassem atividades na modalidade de teletrabalho. A sociedade empresária deseja saber se tal pretensão era válida. Em resposta à demanda da sociedade empresária, considerando os termos da CLT, assinale a afirmativa correta.",
    "alts": [
      "É permitido contratar aprendizes e estagiários para realizarem atividades na modalidade de teletrabalho.",
      "É permitido contratar aprendizes na modalidade de teletrabalho, mas não estagiários, por desvirtuar a filosofia do estágio.",
      "É permitido contratar estagiários na modalidade de teletrabalho, mas não aprendizes, porque o contrato de trabalho deles é especial.",
      "Somente é permitido contratar aprendizes e estagiários em regime de teletrabalho se houver autorização dos seus pais ou responsáveis."
    ],
    "certa": 0,
    "porque": "Teletrabalho, inclusive para aprendiz e estagiário (CLT · Art. 75-B).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 71"
  },
  {
    "id": "real-fgv-oab45-q72",
    "leiId": "clt",
    "numero": "477",
    "ref": "CLT · Art. 477",
    "area": "Trabalho",
    "q": "Em outubro de 2023, a sociedade empresária Plantas Ornamentais Ltda. dispensou o empregado Josimar, sem justa causa, após dois anos de contrato de trabalho. A sociedade calculou as verbas resilitórias e depositou-as na conta do trabalhador em cinco dias e, no mesmo dia, fez o recolhimento da indenização de 40% sobre o FGTS. Ocorre que, por equívoco do setor de Recursos Humanos da sociedade empresária, as guias para o saque do FGTS e os formulários para o requerimento do seguro-desemprego somente foram entregues 60 dias após o término do aviso prévio. Sobre a hipótese, considerando os termos da CLT, assinale a afirmativa correta.",
    "alts": [
      "Não se cogitará qualquer multa ou penalidade pela ausência de prejuízo, já que as verbas foram depositadas na conta de Josimar no prazo legal.",
      "A sociedade empresária pagará uma multa de 50% do valor das verbas resilitórias, em razão do atraso na entrega dos documentos do FGTS e do seguro-desemprego.",
      "A situação gerou enorme prejuízo ao trabalhador, daí porque as verbas referentes à saída deverão ser pagas em dobro como forma de punição da sociedade empresária.",
      "A sociedade empresária pagará multa pelo atraso na entrega dos documentos do FGTS e do seguro-desemprego em favor do trabalhador, no valor equivalente ao seu salário."
    ],
    "certa": 3,
    "porque": "Multa por atraso na entrega de documentos rescisórios (CLT · Art. 477).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 72"
  },
  {
    "id": "real-fgv-oab45-q73",
    "leiId": "clt",
    "numero": "394-A",
    "ref": "CLT · Art. 394-A",
    "area": "Trabalho",
    "q": "Jéssica trabalha em um hospital particular de Belo Horizonte, no setor de tratamento de pacientes com doenças infectocontagiosas, recebendo adicional de insalubridade em grau máximo. Em 2024, Jessica engravidou e deu ciência do fato ao seu chefe, que imediatamente a transferiu para o setor de convênios, localizado em um prédio diferente do hospital, ocupando uma confortável e arejada sala comercial na qual cinco funcionários negociam com os planos de saúde conveniados, por telefone, a tabela de valores pelos atendimentos e procedimentos, sem atendimento presencial do público externo. Sobre a situação apresentada e os termos da CLT, assinale a afirmativa correta.",
    "alts": [
      "A empregada, durante a gestação, fez jus ao adicional de insalubridade, que cessará após o nascimento da criança, não se estendendo ao período de lactação.",
      "O direito ao adicional de insalubridade, até o retorno, deverá cessar porque a transferência foi uma necessidade para a qual a sociedade empresária não colaborou.",
      "Jéssica, de acordo com a norma de regência, terá direito à metade do valor do adicional de insalubridade que recebia, enquanto estiver em local sem agente agressor à saúde.",
      "A sociedade empresária deve pagar o adicional de insalubridade à gestante enquanto ela estiver no setor de convênios, fazendo a compensação desse valor na cota-parte do INSS."
    ],
    "certa": 3,
    "porque": "Gestante e trabalho insalubre (CLT · Art. 394-A).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 73"
  },
  {
    "id": "real-fgv-oab45-q74",
    "leiId": "clt",
    "numero": "71",
    "ref": "CLT · Art. 71",
    "area": "Trabalho",
    "q": "Luana Moreira trabalha em uma sociedade empresária do setor de cosméticos das 7h às 13h15min e desfruta de 15 minutos de intervalo que ocorre das 10h às 10h15min, mas está pressionando sua chefia, aduzindo que teria direito a 1 hora, no mínimo, razão pela qual pretende receber 1 hora como extraordinária, com repercussão nas demais parcelas salariais do contrato. A sociedade empresária consultou você, como advogado(a), para saber como agir. Sobre a hipótese apresentada, de acordo com a legislação trabalhista em vigor, assinale a afirmativa que, corretamente, apresenta a sua resposta.",
    "alts": [
      "Luana deverá receber o restante do período do intervalo para inteirar 1 hora de forma indenizatória.",
      "Luana não tem direito ao pagamento do intervalo, considerando que a jornada não excede 6 horas e os 15 minutos são de intervalo.",
      "Luana deverá receber o valor correspondente a uma hora integral, com os devidos reflexos nas parcelas salariais do contrato de trabalho.",
      "Luana deverá receber a diferença de 45 minutos de forma indenizatória, com repercussão nas parcelas salariais do contrato de trabalho."
    ],
    "certa": 1,
    "porque": "Intervalo intrajornada conforme a duração da jornada (CLT · Art. 71).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 74"
  },
  {
    "id": "real-fgv-oab45-q75",
    "leiId": "clt",
    "numero": "482",
    "ref": "CLT · Art. 482",
    "area": "Trabalho",
    "q": "Reginaldo trabalha para a sociedade empresária Móveis Modulados Ltda. desde 2021 como montador, sendo considerado um empregado exemplar. Em agosto de 2024, Reginaldo compareceu ao trabalho com uma tornozeleira eletrônica, fato que se tornou o comentário geral na sociedade empresária, pois todos especulavam o que Reginaldo teria feito de errado. A sociedade empresária, que nunca havia se deparado com tal situação, o(a) consultou, como advogado(a), para obter um parecer sobre o que deverá ocorrer com o contrato de trabalho de Reginaldo. Você verifica pelo sistema processual que a tornozeleira foi colocada de modo cautelar, pois o processo de Reginaldo ainda está no início e refere-se a vias de fato que teve com um torcedor de time adversário quando estava em um estádio, no final de semana, assistindo a uma partida de futebol. Sobre o contrato de trabalho de Reginaldo, considerando os fatos e a legislação em vigor, assinale a opção correta.",
    "alts": [
      "Será interrompido, sendo garantido a Reginaldo 50% do seu salário.",
      "Será suspenso, até que haja decisão final da justiça criminal.",
      "Será rompido por justa causa, em razão do mau procedimento.",
      "Não sofrerá qualquer consequência."
    ],
    "certa": 3,
    "porque": "Justa causa exige falta grave tipificada; tornozeleira, só, não basta (CLT · Art. 482).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 75"
  },
  {
    "id": "real-fgv-oab45-q76",
    "leiId": "clt",
    "numero": "800",
    "ref": "CLT · Art. 800",
    "area": "Trabalho",
    "q": "João Paulo trabalhou como vendedor em uma loja de calçados de 20/02/2022 a 30/01/2023, situada próxima de sua residência, no município de Duque de Caxias, RJ. Pela proximidade, menos de 50 m de distância, João Paulo ia a pé para o serviço e não optou por receber vale-transporte. Ocorre que, ao ser dispensado, ajuizou ação trabalhista reclamando a concessão do benefício, ação que seu advogado distribuiu para o Município do Rio de Janeiro, indo para a 100ª Vara do Trabalho (VT) do Rio de Janeiro, que designou uma audiência presencial. A loja está localizada em Duque de Caxias e você, advogado(a) da loja, tem seu escritório na mesma cidade. Sobre a competência territorial e a medida processual a ser adotada, assinale a afirmativa correta.",
    "alts": [
      "A ação poderá transcorrer no Rio de Janeiro, tendo sido essa a opção do empregado, pelo que se prorrogou a competência.",
      "Deverá ser apresentada exceção de incompetência territorial em preliminar de contestação, podendo também ser suscitada oralmente no momento da audiência, antes da defesa.",
      "Deverá ser apresentada petição de exceção de incompetência territorial até cinco dias após o recebimento da notificação citatória, em peça autônoma e antes da audiência.",
      "Deverá ser apresentada exceção de incompetência territorial no ato da audiência em peça autônoma, mas junto com a apresentação da defesa, de modo a evitar eventual preclusão."
    ],
    "certa": 2,
    "porque": "Exceção de incompetência territorial em 5 dias (CLT · Art. 800).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 76"
  },
  {
    "id": "real-fgv-oab45-q77",
    "leiId": "clt",
    "numero": "790",
    "ref": "CLT · Art. 790",
    "area": "Trabalho",
    "q": "Lorena trabalha como tosadora de animais em um pet-shop desde 2022, recebendo um salário mínimo nacional mensalmente. Ainda com o contrato de trabalho em vigor, Lorena pediu que você, como advogado(a), ajuizasse, em 2024, reclamação trabalhista postulando o pagamento de adicional noturno, pois ela trabalha até 22h30. Na petição inicial, você não requereu gratuidade de justiça, nem juntou declaração de miserabilidade ou necessidade jurídica. O pedido foi julgado totalmente improcedente, mas o Juiz concedeu, de ofício, a gratuidade de justiça. Considerando os fatos narrados, a previsão contida na CLT e o entendimento consolidado do TST, assinale a afirmativa correta.",
    "alts": [
      "A lei é omissa quanto aos critérios para deferir a gratuidade de justiça, podendo o Juiz concedê-la ou não.",
      "O Juiz está correto, porque o nível salarial de Lorena autoriza a concessão da gratuidade de justiça de ofício.",
      "A parte não requereu gratuidade de justiça, caracterizando, assim, julgamento extra petita, vedado na hipótese.",
      "A gratuidade de justiça na Justiça do Trabalho é um pedido implícito, devendo ser automaticamente concedida a qualquer trabalhador."
    ],
    "certa": 1,
    "porque": "Gratuidade de justiça a quem recebe até 40% do teto do RGPS (CLT · Art. 790).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 77"
  },
  {
    "id": "real-fgv-oab45-q78",
    "leiId": "clt",
    "numero": "194",
    "ref": "CLT · Art. 194",
    "area": "Trabalho",
    "q": "Jean ajuizou reclamação trabalhista, em 2024, contra o seu exempregador, requerendo o pagamento do adicional de insalubridade. Após contestada, o Juiz determinou a realização de perícia a cargo de um engenheiro do trabalho. A ré apresentou seu protesto sob a alegação de que, para tal perícia, somente um médico do trabalho poderia realizá-la. Considerando os termos da CLT e da jurisprudência consolidada do TST, assinale a afirmativa correta.",
    "alts": [
      "A sociedade empresária está correta, porque a realização de perícia de insalubridade é ato privativo de médico do trabalho, conforme prevê a CLT.",
      "A sociedade empresária está equivocada, porque a perícia pode ser realizada por médico do trabalho ou engenheiro do trabalho registrados no Ministério do Trabalho.",
      "Sendo da confiança do Juiz, qualquer profissional poderá ser nomeado perito para a realização de perícia de insalubridade, cabendo à empresa antecipar os honorários.",
      "A perícia para fins de insalubridade somente pode ser realizada por engenheiro do trabalho, desde que registrado no Ministério do Trabalho."
    ],
    "certa": 1,
    "porque": "Adicional de insalubridade apurado por perícia de engenheiro ou médico do trabalho (CLT · Art. 194).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 78"
  },
  {
    "id": "real-fgv-oab45-q79",
    "leiId": "clt",
    "numero": "895",
    "ref": "CLT · Art. 895",
    "area": "Trabalho",
    "q": "Um sindicato de classe dos empregados ajuizou, perante o Tribunal Regional do Trabalho competente, dissídio coletivo de natureza econômica com alcance municipal. Após ser devidamente contestado, o processo foi extinto sem a resolução do mérito, não havendo margem para a oposição de embargos de declaração. Considerando esses fatos e que você é o(a) advogado(a) do sindicato autor, assinale a opção que indica o recurso cabível e o respectivo prazo.",
    "alts": [
      "Recurso ordinário, no prazo de 8 dias.",
      "Recurso de revista, no prazo de 8 dias.",
      "Agravo de petição, no prazo de 15 dias.",
      "Recurso extraordinário, no prazo de 15 dias."
    ],
    "certa": 0,
    "porque": "Recurso ordinário e prazo de 8 dias (CLT · Art. 895).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 79"
  },
  {
    "id": "real-fgv-oab45-q80",
    "leiId": "constituicao-federal",
    "numero": "114",
    "ref": "CF/88 · Art. 114",
    "area": "Trabalho",
    "q": "Você foi procurado(a) por um Sindicato de Empregados que deseja ajuizar uma ação em face de outro Sindicato de Empregados, com o objetivo de discutir a legitimidade para receber as contribuições sindicais oriundas de uma determinada sociedade empresária. Sobre a hipótese, assinale a afirmativa correta.",
    "alts": [
      "A ação deverá ser ajuizada na Justiça do Trabalho.",
      "A ação deverá ser ajuizada na Justiça Comum Federal.",
      "A ação deverá ser ajuizada na Justiça Comum Estadual.",
      "Não caberá ajuizamento de ação judicial, mas apenas procedimento administrativo no Ministério do Trabalho e Emprego. Questionário de percepção sobre a prova Este questionário é de preenchimento facultativo pelo examinando. exame. As questões têm como objetivo avaliar a qualidade e a adequação da Assinale suas respostas nos espaços próprios (canto inferior direito) A OAB e a FGV agradecem sua colaboração. 1 Na sua avaliação, o grau de dificuldade dessa prova foi A) muito fácil. B) fácil. C) médio. D) difícil. 2 Quanto à capacidade crítica e interpretativa, em relação ao cenário e ao ordenamento jurídico contemporâneo, essa prova foi A) plenamente satisfatória. B) satisfatória. C) pouco satisfatória. D) insatisfatória. 3 Considerando a extensão da prova em relação ao tempo total, você considera que ela foi A) muito longa. B) longa. C) adequada. D) curta. 4 Os enunciados das questões estavam claros e objetivos? A) Sim, todos. B) Sim, a maioria. C) Poucos. D) Não, nenhum. 5 As diversas áreas do Direito (Civil, Penal, Trabalho, Administrativo etc.) apresentavam questões com o mesmo nível de dificuldade e compreensão? A) Sim, todas. B) Sim, a maioria. C) Não houve esse nivelamento. D) Não tenho como opinar. Como se trata de mera pesquisa, não influi no resultado final do prova que você acabou de realizar. da sua folha de respostas. 6 As informações/instruções para a resolução dessa prova foram suficientes e adequadas? A) Sim, até excessivas. B) Sim, todas elas. C) Sim, somente algumas. D) Não, nenhuma delas. 7 A respeito da dificuldade que você encontrou para responder às questões dessa prova, a preponderante foi A) desconhecimento do conteúdo. B) forma diferente de abordagem do conteúdo. C) falta de motivação para fazer a prova. D) não tive qualquer tipo de dificuldade para responder à prova. 8 Considerando sua preparação para esta prova, você conclui que A) não estudou a maioria dos conteúdos abordados. B) estudou a maioria dos conteúdos abordados, mas não os assimilou. C) estudou e assimilou muitos dos conteúdos abordados. D) estudou e assimilou todos os conteúdos abordados. 9 Qual foi o tempo gasto para concluir a prova? A) Menos de três horas. B) Entre três e quatro horas. C) Entre quatro e cinco horas. D) Não consegui terminar. 10 Para você, o layout (formatação e diagramação) dessa prova é A) muito bom. B) bom. C) regular. D) ruim."
    ],
    "certa": 0,
    "porque": "Competência da Justiça do Trabalho para dissídios entre sindicatos (CF/88 · Art. 114).",
    "origem": "real",
    "fonte": "FGV · OAB 45º Exame · Questão 80"
  },
  {
    "id": "real-fgv-oab46-q11",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Maria descobriu que seu nome constava, erroneamente, em registros públicos estaduais como devedora de impostos, mesmo sem nada dever ao Fisco. Muito correta, procurou imediatamente a Secretaria de Estado da Fazenda do Estado Alfa, solicitando que fosse corrigida a informação. Porém, apesar das reiteradas solicitações, o órgão não realizou a retificação. Em razão disso, seu amigo Pedro sugeriu a impetração de um habeas data, o que seria feito diretamente por Maria, sem a presença de um(a) advogado(a). Insegura, Maria procurou você, como advogado(a), para saber se este seria o caminho adequado para a retificação desejada. Segundo o sistema jurídico-constitucional brasileiro, assinale a opção que apresenta, corretamente, a orientação a ser dada.",
    "alts": [
      "A questão deve ser solucionada pela via do mandado de segurança, único remédio capaz de propiciar a retificação de dados, como no caso de Maria.",
      "O objetivo almejado por Maria deve ser atingido pela via de processo judicial sigiloso, não sendo o remédio sugerido hábil para solucionar o problema ventilado.",
      "Maria pode utilizar esse específico remédio constitucional, embora sua impetração vá depender da contratação de advogado(a), que possua capacidade postulatória.",
      "O remédio constitucional em questão não é o instrumento adequado para o caso, pois é direcionado a situações em que se queira ter acesso a informações de sua própria pessoa."
    ],
    "certa": 2,
    "porque": "Habeas data protege acesso e retificação de dados pessoais (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 11"
  },
  {
    "id": "real-fgv-oab46-q12",
    "leiId": "constituicao-federal",
    "numero": "20",
    "ref": "CF/88 · Art. 20",
    "area": "Constitucional",
    "q": "Carlos é prefeito do Município Beta, localizado no Estado Alfa. Ele tomou conhecimento da descoberta de uma nova reserva de petróleo em Alfa (reserva Mantuã), situada no território de Beta. Interessado em saber se os resultados da exploração de petróleo e gás natural poderiam gerar recursos para Beta, Carlos consultou você, como Procurador(a)-Geral do Município, para esclarecer sua dúvida. Sobre a hipótese narrada, segundo o sistema constitucional brasileiro, assinale a opção que apresenta, corretamente, o esclarecimento dado.",
    "alts": [
      "Somente Beta, região que efetivamente abriga a reserva Mantuã, poderá se beneficiar dos resultados econômicos diretos da exploração.",
      "O Estado Alfa, o Município Beta e a União, nos termos da lei, serão beneficiados pelos resultados econômicos diretos obtidos da exploração.",
      "Apenas a União, a quem pertencem os recursos minerais no país, inclusive os do subsolo, poderá se beneficiar dos resultados econômicos diretos da exploração.",
      "Somente Alfa e Beta, os entes que suportarão diretamente os reveses que a exploração de petróleo ocasiona, poderão se beneficiar dos resultados econômicos diretos da exploração."
    ],
    "certa": 1,
    "porque": "Participação de Estados e Municípios nos resultados da exploração de petróleo (CF/88 · Art. 20).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 12"
  },
  {
    "id": "real-fgv-oab46-q13",
    "leiId": "constituicao-federal",
    "numero": "102",
    "ref": "CF/88 · Art. 102",
    "area": "Constitucional",
    "q": "O Estado Delta publicou lei que criou novos critérios para a concessão de benefícios fiscais no âmbito estadual. Esse diploma normativo, no entanto, foi declarado inconstitucional pelo Supremo Tribunal Federal (STF), em sede de Ação Direta de Inconstitucionalidade (ADI). Apesar disso, meses depois, a Assembleia Legislativa de Delta aprovou a Lei X/2025 com conteúdo idêntico ao da lei anteriormente declarada inconstitucional. O Governador do Estado Delta, inconformado, solicitou que o Procurador-Geral do Estado analisasse a conformidade constitucional da Lei X/2025. Assinale a opção que, do ponto de vista jurídico-constitucional, apresenta a solução correta para o tema.",
    "alts": [
      "O Governador do Estado deve ingressar com uma reclamação perante o STF, pois a Lei X/2025 afrontou o efeito vinculante da decisão anterior.",
      "O efeito vinculante da decisão anterior do STF não alcança a atividade legislativa típica, não havendo óbice a que seja proposta uma nova ADI tendo a Lei X/2025 como objeto.",
      "A Lei X/2025 não pode ser objeto de nova ADI, pois o efeito vinculante da decisão do STF na ADI anterior impede que qualquer legitimado questione a norma de mesmo conteúdo.",
      "Pode ser ajuizada uma nova ADI, tendo a Lei X/2025 como objeto, porque o Poder Legislativo está vinculado à decisão anterior do STF, mesmo em relação à sua função típica de legislar."
    ],
    "certa": 1,
    "porque": "Efeito vinculante do STF não alcança a atividade legislativa típica (CF/88 · Art. 102).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 13"
  },
  {
    "id": "real-fgv-oab46-q14",
    "leiId": "constituicao-federal",
    "numero": "35",
    "ref": "CF/88 · Art. 35",
    "area": "Constitucional",
    "q": "A Câmara Municipal de Alfa constatou que o Prefeito Municipal não prestou as contas anuais de governo, afetas à administração municipal, dentro do prazo estabelecido na legislação, o que se estendeu por três exercícios. Após reiteradas notificações, a omissão permaneceu, impedindo a fiscalização do uso dos recursos públicos. Diante dessa situação, o Governador do Estado Beta decidiu decretar intervenção estadual no Município para garantir a prestação de contas. No entanto, a medida gerou debate entre os agentes políticos locais, que questionaram a sua legalidade e consultaram você, como advogado(a), a esse respeito. Sobre a hipótese narrada, considerando a ordem constitucional vigente, assinale a opção que apresenta, corretamente, a orientação jurídica prestada.",
    "alts": [
      "A Câmara Municipal de Alfa, ao constatar a omissão na prestação de contas, deve requerer diretamente ao Supremo Tribunal Federal que determine a intervenção estadual.",
      "A intervenção estadual, no caso, somente poderia ser decretada se houvesse uma determinação judicial reconhecendo a omissão como grave o suficiente para justificar a medida extrema.",
      "A intervenção estadual depende de autorização prévia do Poder Legislativo estadual, pois qualquer limitação à autonomia municipal exige controle político pelos representantes do povo.",
      "O Governador pode decretar a intervenção sem a necessidade de autorização legislativa ou judicial prévia, pois a situação apresentada no problema constitui hipótese expressa de intervenção estadual."
    ],
    "certa": 3,
    "porque": "Intervenção estadual no Município que não presta contas (CF/88 · Art. 35).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 14"
  },
  {
    "id": "real-fgv-oab46-q15",
    "leiId": "constituicao-federal",
    "numero": "71",
    "ref": "CF/88 · Art. 71",
    "area": "Constitucional",
    "q": "O Tribunal de Contas do Estado Ômega, ao analisar as contas de um gestor público, constatou a existência de irregularidades graves na aplicação de verbas destinadas à educação, gerando prejuízo ao erário. Após garantir o contraditório e a ampla defesa, o Tribunal proferiu decisão definitiva determinando o ressarcimento dos valores desviados. No entanto, o gestor público entendia que não deveria cumprir a decisão, pois, a seu ver, seria necessário o ajuizamento de uma ação judicial para validar a obrigação de pagamento. Por essa razão, consultou você, como advogado(a). Sobre a hipótese, com base no sistema constitucional brasileiro, assinale a afirmativa que apresenta a orientação jurídica correta.",
    "alts": [
      "A obrigação de ressarcimento ao erário dependeria da confirmação por parte da Assembleia Legislativa de Ômega, pois os Tribunais de Contas são órgãos subordinados ao Poder Legislativo.",
      "A decisão do Tribunal de Contas não pode ser executada diretamente pela Fazenda Pública, pois, para que haja exigibilidade do crédito, é imprescindível o ajuizamento de ação judicial declaratória.",
      "A decisão do Tribunal de Contas tem eficácia de título executivo extrajudicial, sem necessidade de homologação pelo Poder Judiciário, e pode ser cobrada pela Fazenda Pública por meio de execução fiscal.",
      "A obrigação de ressarcimento ao erário somente pode ser imposta por decisão do Poder Judiciário, pois os Tribunais de Contas não possuem competência para reconhecer a responsabilidade financeira de gestores públicos."
    ],
    "certa": 2,
    "porque": "Decisão do Tribunal de Contas com eficácia de título executivo (CF/88 · Art. 71).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 15"
  },
  {
    "id": "real-fgv-oab46-q16",
    "leiId": "constituicao-federal",
    "numero": "29",
    "ref": "CF/88 · Art. 29",
    "area": "Constitucional",
    "q": "Ao final de seu segundo mandato consecutivo, o Prefeito do Município Delta, João Carlos, encaminhou à Câmara de Vereadores um projeto de lei de sua própria iniciativa, propondo a majoração dos subsídios dos próximos Prefeito e Vice-Prefeito para a legislatura seguinte. O projeto foi devidamente aprovado pela maioria dos vereadores de Delta e sancionado por João Carlos, antes do término de seu mandato. Um legitimado à deflagração do controle concentrado de constitucionalidade consultou você, como advogado(a), em relação à compatibilidade do respectivo diploma normativo com a Constituição da República. Sobre o caso concreto apresentado, assinale a afirmativa correta.",
    "alts": [
      "A lei municipal aprovada atende aos pressupostos constitucionais da ordem jurídica brasileira, que exige a forma de lei municipal para a fixação do subsídio do Prefeito.",
      "A lei municipal aprovada atende aos pressupostos da ordem jurídica brasileira, desde que as regras estabelecidas para o tema observem o que dispõe a Lei Orgânica do Município.",
      "Não sendo João Carlos beneficiário da majoração dos subsídios, o processo legislativo aprovado pela Câmara Municipal de Delta converge com o que determina o sistema jurídico brasileiro.",
      "A lei aprovada pela Câmara Municipal de Delta não atende ao regime constitucional vigente, pois a matéria em questão exige projeto de iniciativa da Câmara Municipal, não do Chefe do Poder Executivo."
    ],
    "certa": 3,
    "porque": "Subsídio do prefeito é fixado por lei de iniciativa da Câmara (CF/88 · Art. 29).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 16"
  },
  {
    "id": "real-fgv-oab46-q17",
    "leiId": "constituicao-federal",
    "numero": "231",
    "ref": "CF/88 · Art. 231",
    "area": "Constitucional",
    "q": "Na condição de advogado(a), você é procurado(a) por membros de uma comunidade indígena que estão sofrendo reiteradas ofensas aos seus direitos originários sobre as terras que tradicionalmente ocupam, sofrendo renitente esbulho, em conflito possessório que se arrasta desde antes da promulgação da Constituição Federal de 1988. Nesse contexto, de acordo com o entendimento da Corte Interamericana de Direitos Humanos (Corte IDH) e do Supremo Tribunal Federal (STF), assinale a opção que apresenta, corretamente, a sua orientação.",
    "alts": [
      "Diante da natureza jurídica despersonalizada da comunidade indígena, reconhece-se a possibilidade de quaisquer de seus integrantes pleitear individualmente, em substituição à coletividade respectiva, o provimento de tutela jurisdicional adequada à proteção dos seus direitos originários violados.",
      "Em razão da situação narrada protrair-se no tempo, estendendo-se o conflito possessório a período anterior à edição da nova ordem constitucional, não há, no caso, óbice de ordem técnico-jurídica que inviabiliza o reconhecimento da tradicionalidade da ocupação indígena, nos termos da jurisprudência mais recente do STF.",
      "Tanto a Corte IDH quanto o STF reconhecem a possibilidade de a comunidade indígena, por livre disposição, anuir à solução conciliatória em que se estabeleça a alienação das terras indígenas, desde que o produto da venda seja destinado exclusivamente à comunidade, assegurada a sua capacidade de autodeterminação sobre a sua disposição.",
      "Diante das peculiaridades culturais e de organização inerentes aos povos originários, para melhor proteção dos seus direitos, é obrigatório que a sua representação em juízo seja realizada por órgão governamental especialmente instituído para atuar na defesa de seus interesses, como ocorre no contexto brasileiro com a Fundação Nacional do Índio (Funai)."
    ],
    "certa": 1,
    "porque": "Direitos originários indígenas e marco temporal (CF/88 · Art. 231).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 17"
  },
  {
    "id": "real-fgv-oab46-q21",
    "leiId": "lindb",
    "numero": "12",
    "ref": "LINDB · Art. 12",
    "area": "Civil",
    "q": "Um cidadão brasileiro, domiciliado na Espanha, faleceu deixando um testamento particular que dispõe sobre bens situados tanto no exterior quanto no Brasil. Após a sua morte, os herdeiros promoveram, de comum acordo, perante autoridade notarial estrangeira competente, procedimento consensual de confirmação do testamento particular e partilha do patrimônio, incluindo os bens localizados no Brasil. Posteriormente, requereram ao Superior Tribunal de Justiça (STJ) a homologação do ato notarial estrangeiro, alegando a inexistência de litígio entre os herdeiros e a plena validade do procedimento conforme a legislação do país de origem. Sobre o caso apresentado, à luz do sistema jurídico brasileiro, assinale a afirmativa correta.",
    "alts": [
      "A homologação será possível apenas se o ato estrangeiro for convertido em decisão judicial no país de origem, pois somente decisões judiciais estrangeiras são passíveis de homologação pelo STJ.",
      "O ato notarial poderá ser homologado pelo STJ desde que todos os herdeiros sejam capazes e tenham manifestado consentimento expresso quanto à confirmação do testamento e à partilha dos bens, inclusive os situados no Brasil.",
      "A homologação deverá ser deferida parcialmente, produzindo efeitos automáticos sobre os bens situados no Brasil, em respeito ao princípio da autonomia da vontade dos herdeiros e ao reconhecimento internacional dos atos notariais.",
      "O ato notarial estrangeiro não poderá ser homologado na parte relativa aos bens situados no Brasil, pois a confirmação de testamento particular e a partilha desses bens se inserem na competência jurisdicional exclusiva da autoridade judiciária brasileira."
    ],
    "certa": 3,
    "porque": "Competência brasileira para bens situados no Brasil em sucessão (LINDB · Art. 12).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 21"
  },
  {
    "id": "real-fgv-oab46-q22",
    "leiId": "lindb",
    "numero": "7",
    "ref": "LINDB · Art. 7º",
    "area": "Civil",
    "q": "François, cidadão francês, residente e domiciliado na Holanda, e Maria, cidadã brasileira, residente e domiciliada na França, são casados. Conheceram-se na Alemanha, onde concluíram o doutorado em Direito Internacional na Universidade de Frankfurt. Os nubentes eram domiciliados na Alemanha na ocasião do casamento e tiveram em Frankfurt o seu primeiro domicílio conjugal. Posteriormente, mudaram-se para países diferentes por razões profissionais. Após alguns meses, resolveram não dar continuidade ao casamento. Maria pretende ajuizar ação de divórcio no Brasil porque está prestes a retornar ao seu país de origem. Sobre a hipótese, assinale a opção que indica a lei que será aplicada ao regime de bens de acordo com a legislação brasileira, em especial a Lei de Introdução às Normas do Direito Brasileiro.",
    "alts": [
      "Francesa.",
      "Brasileira.",
      "Alemã.",
      "Holandesa."
    ],
    "certa": 2,
    "porque": "Regime de bens obedece à lei do domicílio dos nubentes (LINDB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 22"
  },
  {
    "id": "real-fgv-oab46-q24",
    "leiId": "constituicao-federal",
    "numero": "165",
    "ref": "CF/88 · Art. 165",
    "area": "Tributário",
    "q": "Em determinado ano, na elaboração do projeto de Lei Orçamentária Anual (LOA) da União, o Poder Executivo resolveu inserir as previsões de despesas para os exercícios seguintes, com a especificação dos investimentos plurianuais e daqueles em andamento. Sobre esse projeto de LOA, à luz das regras constitucionais de elaboração das leis orçamentárias, assinale a afirmativa correta.",
    "alts": [
      "Veiculou indevidamente investimentos plurianuais e aqueles em andamento, os quais somente poderiam constar do Plano Plurianual (PPA).",
      "Inseriu, equivocadamente, os investimentos plurianuais em seu conteúdo, pois deveriam estar previstos na Lei de Diretrizes Orçamentárias (LDO).",
      "Adequa-se às disposições constitucionais que permitem tais inserções dos investimentos plurianuais e daqueles em andamento.",
      "Poderia conter, apenas, os investimentos já em andamento, uma vez que os investimentos plurianuais somente poderiam constar do Plano Plurianual (PPA)."
    ],
    "certa": 2,
    "porque": "LOA e investimentos plurianuais previstos no PPA (CF/88 · Art. 165).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 24"
  },
  {
    "id": "real-fgv-oab46-q25",
    "leiId": "constituicao-federal",
    "numero": "195",
    "ref": "CF/88 · Art. 195",
    "area": "Tributário",
    "q": "Com necessidade de ampliar os gastos na área da seguridade social, a União criou uma nova contribuição de seguridade social, por meio da Lei Ordinária nº XXX/2024, publicada em 1º de setembro de 2024, cuja cobrança se iniciou em 1º de novembro de 2024. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "A Lei Ordinária nº XXX/2024 é inconstitucional por violar tanto a reserva de lei complementar como os princípios da anterioridade tributária anual e nonagesimal.",
      "Embora não viole o princípio da anterioridade tributária anual, a Lei Ordinária nº XXX/2024 é inconstitucional por violar tanto a reserva de lei complementar como o princípio da anterioridade tributária nonagesimal.",
      "Não há qualquer inconstitucionalidade na Lei Ordinária nº XXX/2024, uma vez que as novas contribuições de seguridade social são instituídas por meio de lei ordinária e constituem exceção aos princípios da anterioridade tributária anual e nonagesimal.",
      "As novas contribuições de seguridade social constituem exceção aos princípios da anterioridade tributária anual e nonagesimal, de modo que a única inconstitucionalidade formal presente na Lei Ordinária nº XXX/2024 é a de violar a reserva de lei complementar."
    ],
    "certa": 1,
    "porque": "Nova fonte de custeio da seguridade exige lei complementar e noventena (CF/88 · Art. 195).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 25"
  },
  {
    "id": "real-fgv-oab46-q26",
    "leiId": "ctn",
    "numero": "174",
    "ref": "CTN · Art. 174",
    "area": "Tributário",
    "q": "Mateus devia um valor elevado ao Fisco Federal, em dívidas de certo tributo federal devidamente lançadas e inscritas em Dívida Ativa da União ainda não prescritas, o que levou a Procuradoria da Fazenda Nacional (PFN), em fevereiro de 2020, a ajuizar execução fiscal contra ele. Mateus não foi localizado para ser citado nem foram encontrados bens sobre os quais poderia recair a penhora, tendo sido a PFN cientificada desses fatos, em abril de 2020. Assim, foi requerida e realizada a citação de Mateus por edital, ainda em abril de 2020. Em julho de 2025, sem que a situação se alterasse, o Magistrado, ouvida previamente a Fazenda Nacional, decretou a ocorrência da prescrição de tais créditos tributários. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "Ocorreu a prescrição direta de tais créditos, pois foi alcançado o prazo prescricional quinquenal previsto no Código Tributário Nacional.",
      "A ausência de citação pessoal de Mateus impede o curso da prescrição, de modo que esta, nesse caso, não poderia ter se consumado.",
      "A prescrição intercorrente prevista no Código Tributário Nacional, ocorrida na pendência do processo de execução fiscal, fulminou tais créditos tributários.",
      "A prescrição intercorrente prevista na Lei de Execuções Fiscais ainda não havia sido atingida, pois não se computou na contagem geral do prazo o período de 1 ano de suspensão do curso da execução."
    ],
    "certa": 3,
    "porque": "Prescrição do crédito tributário e prescrição intercorrente (CTN · Art. 174).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 26"
  },
  {
    "id": "real-fgv-oab46-q27",
    "leiId": "ctn",
    "numero": "169",
    "ref": "CTN · Art. 169",
    "area": "Tributário",
    "q": "João da Silva recebeu vultosa importância da sociedade empresária em que trabalhava, a título de indenização por danos morais, por ter sido exposto meses antes, em público, diante de seus colegas, a uma situação vexatória. No momento do pagamento do valor da indenização, a sociedade empresária reteve na fonte o Imposto sobre a Renda que entendeu devido, recolhendo-o em DARF no mesmo ato. João, inconformado com a retenção, impugnou administrativamente a cobrança, mas a decisão de primeira instância administrativa denegou a restituição do imposto. João então consultou você, como advogado(a), pretendendo reaver o imposto que entende ser indevido. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "Foi correta a retenção do Imposto de Renda sobre aquela verba indenizatória, por se tratar de fato ocorrido em relação de emprego, equiparando-a a verba salarial.",
      "Caso queira promover ação anulatória contra a decisão administrativa que denegou a restituição do Imposto sobre a Renda, João terá um prazo máximo de dois anos para fazê-lo.",
      "João somente poderá requerer judicialmente a restituição do valor de Imposto sobre a Renda retido indevidamente, por ter natureza indenizatória, após esgotar a via administrativa tributária em todas as instâncias.",
      "Tendo sido negado em primeira instância administrativa o seu pedido de restituição do Imposto sobre a Renda que entende indevidamente retido, João somente poderá recorrer à segunda instância administrativa após realizar depósito prévio."
    ],
    "certa": 1,
    "porque": "Ação anulatória da decisão que nega restituição em 2 anos (CTN · Art. 169).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 27"
  },
  {
    "id": "real-fgv-oab46-q28",
    "leiId": "constituicao-federal",
    "numero": "177",
    "ref": "CF/88 · Art. 177",
    "area": "Tributário",
    "q": "A lei federal que instituiu a Contribuição de Intervenção no Domínio Econômico incidente sobre a importação e a comercialização de petróleo e seus derivados (Cide Combustíveis) fixou a alíquota do álcool etílico combustível em R$ 37,20/m³ para a comercialização no mercado interno. Contudo, o governo federal, querendo estimular o uso do álcool etílico combustível, pelo Decreto do Presidente da República nº XXX, de 1º de agosto de 2024, reduziu esta alíquota para R$ 20,50/m³. Mudada a política governamental sobre a matéria, pelo Decreto nº YYY, datado de 1º de fevereiro de 2025, tal alíquota foi restabelecida em R$ 37,20/m³, com efeitos a serem produzidos a partir de 3 de junho de 2025. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "A produção de efeitos do Decreto nº YYY a partir de 3 de junho de 2025 viola o princípio da anterioridade tributária anual.",
      "A redução da alíquota para R$ 20,50/m³ por decreto é inconstitucional, ainda que seja mais benéfica ao sujeito passivo tributário.",
      "A redução da alíquota para R$ 20,50/m³ e seu restabelecimento para R$ 37,20/m³ podem ser feitas por decreto.",
      "O restabelecimento de tal alíquota da Cide Combustíveis para o patamar de R$ 37,20/m³ por decreto viola o princípio da legalidade tributária."
    ],
    "certa": 2,
    "porque": "Cide-combustíveis pode ter alíquota alterada por decreto (CF/88 · Art. 177).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 28"
  },
  {
    "id": "real-fgv-oab46-q29",
    "leiId": "ctn",
    "numero": "160",
    "ref": "CTN · Art. 160",
    "area": "Tributário",
    "q": "O Município Alfa, por lei ordinária municipal, criou a Taxa de Fiscalização de Cemitérios, relativa ao custeio das atividades de fiscalização das instalações e atividades das concessionárias de cemitérios em território municipal, tendo tais concessionárias como contribuintes. A lei criadora estabeleceu que a data de pagamento dessa taxa seria fixada em decreto do Prefeito Municipal. O Decreto Municipal XX/2023 fixou a data de pagamento em 15 dias após o recebimento da notificação para pagamento. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "Somente lei municipal, e não mero decreto, poderia fixar o prazo de pagamento da referida taxa.",
      "O Decreto Municipal XX/2023 não poderia fixar a data de pagamento dessa taxa em 15 dias, por contrariar o prazo de 30 dias previsto no Código Tributário Nacional (CTN).",
      "Como a fiscalização de cemitérios configura uma taxa de polícia, e não uma taxa de serviço público específico e divisível, tal taxa não poderia ser instituída pelo Município Alfa.",
      "Ainda que não houvesse previsão na lei instituidora do tributo de que seria um decreto a fixar a data de pagamento dessa taxa, o Decreto Municipal XX/2023 seria ato normativo apto a fazê-lo."
    ],
    "certa": 3,
    "porque": "Vencimento do crédito tributário pode ser fixado por ato normativo (CTN · Art. 160).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 29"
  },
  {
    "id": "real-fgv-oab46-q30",
    "leiId": "licitacoes",
    "numero": "165",
    "ref": "Lei 14.133/2021 · Art. 165",
    "area": "Administrativo",
    "q": "A sociedade empresária Begônia deseja participar de um procedimento licitatório, na modalidade concorrência, para a contratação de uma obra, que adotará a sequência adotada como regra na Lei nº 14.133/2021, mas está com receio de ser prejudicada no julgamento das propostas, que antecede à fase de habilitação. Em razão disso, a sociedade empresária consultou você, como advogado(a), a fim de esclarecer a possibilidade de apresentar um recurso administrativo, o momento correto para fazê-lo e os efeitos dele decorrentes, caso tal receio venha a ser concretizado. Sobre essa situação hipotética, assinale a opção que indica, corretamente, o esclarecimento que você prestou.",
    "alts": [
      "Não há a possibilidade de se apresentar um recurso administrativo contra o julgamento das propostas, diante da vedação expressa na aludida norma.",
      "Apenas depois da habilitação é que caberá a apresentação de um recurso administrativo contra o julgamento das propostas, de modo que é necessário aguardar o prosseguimento do certame para a manifestação da intenção de recorrer no momento oportuno.",
      "O pedido de reconsideração em relação ao julgamento das propostas deve ser prontamente apresentado ao fim da respectiva fase e possui efeito suspensivo, de modo que a licitação só seguirá para a fase de habilitação após a apreciação das irresignações apresentadas.",
      "A intenção de recorrer do julgamento das propostas deve ser imediatamente manifestada, mas o prazo para a apresentação das razões recursais será iniciado na data da intimação ou da lavratura da ata de habilitação ou inabilitação, pois sua apreciação dar-se-á em fase única."
    ],
    "certa": 3,
    "porque": "Recurso na licitação: intenção imediata e razões após intimação (Lei 14.133/2021 · Art. 165).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 30"
  },
  {
    "id": "real-fgv-oab46-q31",
    "leiId": "cpc",
    "numero": "47",
    "ref": "CPC · Art. 47",
    "area": "Administrativo",
    "q": "O Estado Alfa, cuja capital é o Município Beta, mediante decreto do Governador, em observância às formalidades legais, declarou de utilidade pública uma grande área localizada no Município Sigma, sede de Comarca, a qual abarca o imóvel pertencente ao particular João. Em razão do grande apego emocional com a localidade, onde vive há 25 anos, João recusou todas as propostas oferecidas pelo Poder Público e tentou impedir que as autoridades administrativas estaduais ingressassem no terreno do seu imóvel para a realização de levantamentos. Por isso, o Estado Alfa pretende ingressar, em juízo, com uma ação visando à desapropriação do bem. Preocupado, João contratou você, como advogado(a), para defendê-lo na futura demanda judicial. Nesse cenário, considerando as disposições do Decreto-Lei nº 3.365/1941, que versa sobre as desapropriações por utilidade pública, assinale a afirmativa correta.",
    "alts": [
      "A ação judicial deverá ser proposta pelo expropriante no foro da situação do bem imóvel, ou seja, na Comarca do Município Sigma.",
      "As autoridades administrativas do Estado Alfa poderão ingressar nas áreas compreendidas pela declaração de utilidade pública após a autorização judicial específica, ouvido o expropriado João.",
      "O Estado Alfa poderá se imitir provisoriamente na posse do imóvel de João, desde que, declarada a situação de urgência, deposite, em juízo, o valor que o expropriado João entender justo a título de indenização.",
      "Incumbirá ao expropriado João, em sede de contestação, expor todas as razões de fato e de direito com que impugna o pedido do expropriante, especificando as provas que pretende produzir para demonstrar que inexiste utilidade pública na desapropriação almejada pelo Estado Alfa."
    ],
    "certa": 0,
    "porque": "Ação sobre imóvel é proposta no foro da situação do bem (CPC · Art. 47).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 31"
  },
  {
    "id": "real-fgv-oab46-q33",
    "leiId": "improbidade",
    "numero": "17",
    "ref": "Lei 8.429/1992 · Art. 17",
    "area": "Administrativo",
    "q": "O Ministério Público ingressou, em Juízo, com ação de improbidade administrativa em face de João, agente público no Município Alfa, sob o fundamento de que ele teria, em outubro de 2025, frustrado, em ofensa à imparcialidade, o caráter concorrencial de procedimento licitatório. Citado, o servidor público ofereceu contestação, por meio da sua atuação, na qualidade de advogado(a). Contudo, as preliminares suscitadas pelo réu, na contestação, foram rejeitadas. Em assim sendo, João procurou você, na condição de advogado(a), para tomar conhecimento das próximas etapas procedimentais. Nesse cenário, considerando as disposições da Lei nº 8.429/1992 (Lei de Improbidade Administrativa), assinale a afirmativa correta.",
    "alts": [
      "A apelação é o recurso cabível para questionar a decisão judicial que rejeitou as questões preliminares suscitadas na contestação.",
      "A defesa de João poderá interpor agravo de instrumento em detrimento da decisão judicial que rejeitou as questões preliminares suscitadas em sede de contestação.",
      "Muito embora não seja cabível recurso em face da decisão judicial que rejeitou as questões preliminares suscitadas por João na contestação, nada impede que a defesa formule pedido de reconsideração.",
      "Por não ter ingressado no mérito da relação processual, a decisão judicial que rejeitou as questões preliminares suscitadas na contestação não é passível de impugnação via recurso ou pedido de reconsideração."
    ],
    "certa": 1,
    "porque": "Agravo contra rejeição de preliminares na improbidade (Lei 8.429/1992 · Art. 17).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 33"
  },
  {
    "id": "real-fgv-oab46-q34",
    "leiId": "processo-adm",
    "numero": "13",
    "ref": "Lei 9.784/1999 · Art. 13",
    "area": "Administrativo",
    "q": "As autoridades competentes de determinado órgão federal, diante do grande acúmulo de trabalho, fizeram editar um ato formal delegando parcela de sua competência para outro órgão que a ele não é hierarquicamente subordinado, mediante a especificação das matérias e dos poderes transferidos, os limites da atuação do delegado, a duração e os objetivos da delegação e o recurso cabível. Ao tomar conhecimento de tal fato, Gyslaine ficou muito preocupada quanto à possibilidade de o órgão delegado vir a decidir determinado recurso administrativo que estava tramitando perante o órgão delegante, razão pela qual buscou a sua assessoria jurídica a fim de esclarecer as peculiaridades e os limites da delegação de competência, à luz do disposto na Lei nº 9.784/1999. Assinale a opção que apresenta a informação correta que você, na qualidade de advogado(a), prestou.",
    "alts": [
      "A competência relativa à decisão de recursos administrativos não pode ser objeto de delegação.",
      "O ato de delegação é irrevogável, razão pela qual o desfazimento da delegação deve ser objeto de avocação.",
      "A competência, inexistindo impedimento legal, apenas poderia ser delegada para o órgão hierarquicamente subordinado.",
      "As decisões adotadas por delegação devem mencionar explicitamente essa qualidade e considerar-se-ão editadas pela autoridade delegante, que detém a competência originária."
    ],
    "certa": 0,
    "porque": "Decisão de recurso administrativo não pode ser delegada (Lei 9.784/1999 · Art. 13).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 34"
  },
  {
    "id": "real-fgv-oab46-q37",
    "leiId": "codigo-civil",
    "numero": "5",
    "ref": "CC · Art. 5º",
    "area": "Civil",
    "q": "Joaquim Cardoso e Celina de Holanda são pais das gêmeas Clarice e Maria, que têm 17 anos de idade. No ano passado, Clarice, com a devida autorização dos pais, casouse com Ariano. Maria, no mês de março deste ano, iniciou o curso de Medicina em uma universidade federal. O casal procurou você, como advogado(a) especializado(a) em Direito Civil, para ser orientado sobre a situação jurídica das filhas. A respeito da capacidade civil das filhas de Joaquim e Celina, assinale a afirmativa correta.",
    "alts": [
      "Como Clarice é casada, ela é civilmente capaz.",
      "Maria do Carmo, pela matrícula no ensino superior, é civilmente capaz.",
      "Todas as filhas são relativamente incapazes, pois são maiores de 16 e menores de 18 anos.",
      "Todas as filhas são absolutamente incapazes, pois são menores de 18 anos, sujeitando-se à autoridade parental."
    ],
    "certa": 0,
    "porque": "Casamento de menor autorizado emancipa e gera capacidade plena (CC · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 37"
  },
  {
    "id": "real-fgv-oab46-q38",
    "leiId": "codigo-civil",
    "numero": "1523",
    "ref": "CC · Art. 1523",
    "area": "Civil",
    "q": "Joaquim, de 71 anos de idade, é viúvo de Marta há cerca de quatro anos, e não finalizou a partilha de bens deixados por sua falecida esposa, porque há um litígio entre o filho comum do ex-casal e a filha do primeiro casamento de Marta. Na semana passada, Joaquim procurou você, como advogado(a), para ser orientado juridicamente acerca da união que pretende estabelecer com Joana, tendo em vista que a partilha anterior não será realizada antes do novo matrimônio. A respeito do regime de bens que deveria adotar na nova união, assinale a opção que apresenta, corretamente, a sua orientação.",
    "alts": [
      "Separação convencional de bens, ante a idade de Joaquim.",
      "Qualquer regime de bens, por força da autonomia que é assegurada a Joaquim.",
      "Comunhão parcial de bens, de forma a resguardar os bens ainda não partilhados.",
      "Separação obrigatória de bens, para evitar a confusão patrimonial entre os vínculos conjugais."
    ],
    "certa": 3,
    "porque": "Separação obrigatória enquanto não partilhados bens do casamento anterior (CC · Art. 1523).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 38"
  },
  {
    "id": "real-fgv-oab46-q39",
    "leiId": "codigo-civil",
    "numero": "1814",
    "ref": "CC · Art. 1814",
    "area": "Civil",
    "q": "Após uma intensa discussão motivada por questões financeiras, Lucas desferiu golpes fatais em seus pais, resultando na morte de ambos, que deixaram uma herança significativa. Mateus, seu irmão mais novo, ainda menor de idade, está sob a tutela de seu tio Ricardo, que se recusa a promover a exclusão de Lucas da sucessão por indignidade. Considerando que Mateus, por ser menor, não tem capacidade legal para agir diretamente, surgem dúvidas sobre quem tem legitimidade para requerer judicialmente a exclusão de Lucas da herança e quais são os procedimentos adequados para isso. Diante da situação hipotética narrada e com base na legislação vigente, assinale a afirmativa correta.",
    "alts": [
      "Apenas Mateus, ao atingir a maioridade, terá o direito de pedir judicialmente a exclusão de Lucas da sucessão, pois ele é o herdeiro direto prejudicado.",
      "O Ministério Público tem legitimidade para requerer a exclusão de Lucas por indignidade, protegendo os direitos de Mateus, menor e incapaz de agir por conta própria.",
      "Apenas Ricardo, na qualidade de tutor de Mateus, pode requerer judicialmente a exclusão de Lucas da sucessão, e a recusa de Ricardo impede que qualquer outra pessoa o faça.",
      "Lucas só poderá ser excluído da sucessão se Ricardo, na qualidade de tutor, concordar, independentemente da legitimidade de outro herdeiro ou do Ministério Público para a propositura da ação."
    ],
    "certa": 1,
    "porque": "Exclusão de herdeiro por indignidade (CC · Art. 1814).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 39"
  },
  {
    "id": "real-fgv-oab46-q40",
    "leiId": "codigo-civil",
    "numero": "108",
    "ref": "CC · Art. 108",
    "area": "Civil",
    "q": "Lorena resolveu alienar um imóvel avaliado em R$ 2.000.000,00 para Marta. Para tanto, elas elaboraram uma minuta de contrato de compra e venda, especificando as partes, o bem, o preço e a forma de pagamento. Considerando a urgência da vendedora, que iria se mudar para o exterior, essa minuta foi impressa na casa de Marta e assinada pelas partes e pelas testemunhas Natália e Oscar. Sobre a situação hipotética narrada, assinale a afirmativa correta.",
    "alts": [
      "O contrato de compra e venda é válido, uma vez que, na presença de duas testemunhas, o instrumento particular poderia ser utilizado.",
      "O contrato de compra e venda é nulo, por desobediência de sua forma, mas poderá ser convertido em promessa de compra e venda.",
      "O contrato de compra e venda é anulável, por vício de sua forma, decaindo as partes do direito de promover a anulação no prazo de dois anos de sua celebração.",
      "O contrato de compra e venda é anulável por vício de forma. A lei permite, entretanto, a sua convalidação caso haja o reconhecimento das firmas de todos os envolvidos no Ofício de Notas."
    ],
    "certa": 1,
    "porque": "Escritura pública é essencial para imóvel acima de 30 salários mínimos (CC · Art. 108).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 40"
  },
  {
    "id": "real-fgv-oab46-q41",
    "leiId": "codigo-civil",
    "numero": "513",
    "ref": "CC · Art. 513",
    "area": "Civil",
    "q": "Eduardo vendeu um imóvel urbano a Clara, estipulando em contrato particular que, caso futuramente ela decidisse vendê-lo, Clara deveria notificá-lo previamente, conferindo-lhe o direito de adquirir o bem nas mesmas condições ofertadas a terceiros. Passados doze meses da compra, Clara recebeu proposta de venda pelo mesmo valor pago e, sem notificar Eduardo, vendeu o imóvel para Flávio. Eduardo, ao saber do negócio já concluído, procurou Flávio para discutir o direito de preferência, mas este afirmou não ter sido informado sobre qualquer cláusula contratual anterior. Eduardo ajuizou ação para haver o imóvel para si, mediante o pagamento do mesmo valor da proposta aceita por Clara. Com base nas disposições legais sobre o direito de preempção, assinale a afirmativa correta.",
    "alts": [
      "Eduardo não pode exigir o imóvel para si, mas poderá pleitear perdas e danos contra Clara, caso comprove que foi privado de exercer seu direito de preferência.",
      "Eduardo poderá reaver o imóvel se provar que notificou Flávio, por escrito, antes da conclusão do negócio, mesmo que Clara tenha omitido a existência da preferência.",
      "Eduardo perdeu o direito à preempção, pois este não pode ser exercido se o novo comprador não tinha ciência da cláusula de preferência existente no contrato anterior.",
      "Eduardo pode exigir o imóvel para si, mediante depósito do valor ajustado com o terceiro, desde que o faça no prazo de até 180 dias da alienação, conforme admite o Código Civil."
    ],
    "certa": 0,
    "porque": "Preferência convencional gera perdas e danos, não retomada do bem (CC · Art. 513).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 41"
  },
  {
    "id": "real-fgv-oab46-q42",
    "leiId": "codigo-civil",
    "numero": "682",
    "ref": "CC · Art. 682",
    "area": "Civil",
    "q": "Sara, em 24 de outubro de 2023, outorgou a Vítor, seu filho, uma procuração por instrumento público para vender seu imóvel até 24 de outubro de 2026. No momento da outorga, Sara gozava de boa saúde mental. A partir de 2024, Sara passou a sofrer um acelerado processo de demência, vindo a perder as suas habilidades cognitivas básicas no início de 2025. Sara foi interditada e Roberto, seu marido, tornouse o seu curador. Em 24 de setembro de 2025, Raul se interessou em comprar o imóvel de Sara, e Vítor se apresentou como procurador da mãe. Na qualidade de advogado de Raul, assinale a opção que apresenta a sua orientação jurídica para o caso.",
    "alts": [
      "Não recomendaria a aquisição do imóvel, figurando Vítor como representante de Sara, pois há possíveis interesses conflitantes entre eles.",
      "Não recomendaria a aquisição do imóvel, figurando Vítor como representante de Sara, pois, diante da interdição, o contrato de mandato é extinto.",
      "Recomendaria a aquisição do imóvel, figurando Vítor como representante de Sara, pois, apesar da incapacidade superveniente, o contrato de mandato é eficaz até o término do prazo, quando este for determinado.",
      "Recomendaria a aquisição do imóvel, figurando Vítor como representante de Sara, pois, tendo a procuração sido outorgada por instrumento público, e estando Sara com boa saúde mental no momento da outorga, o mandato é válido e eficaz."
    ],
    "certa": 1,
    "porque": "Interdição extingue o mandato (CC · Art. 682).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 42"
  },
  {
    "id": "real-fgv-oab46-q43",
    "leiId": "eca",
    "numero": "122",
    "ref": "ECA · Art. 122",
    "area": "Infância",
    "q": "Enzo, de 16 anos de idade, ingressou em um grande supermercado e subtraiu diversas peças de picanha, que totalizaram mais de R$ 2.000,00 (dois mil reais). Um segurança, percebendo a atitude suspeita de Enzo, o apreendeu no estacionamento. Enzo confessou a autoria. O Ministério Público representou contra o adolescente pela prática de ato infracional análogo ao crime de furto (Art. 155, caput, do CP). Durante a instrução processual, ficou constatado que essa foi a primeira passagem de Enzo pela Vara da Infância e Juventude. A família de Enzo procurou você, como advogado(a), para saber qual medida poderá ser aplicada ao caso. Com base na expressa disposição do Estatuto da Criança e do Adolescente (ECA), assinale a afirmativa que apresenta, corretamente, a medida que você indicou.",
    "alts": [
      "Não poderá ser aplicada a medida socioeducativa de advertência, tendo em vista a primariedade e a pouca lesividade do ato.",
      "Ele deve receber a medida socioeducativa de internação, já que isso o afastará do meio criminoso e permitirá sua ressocialização.",
      "A medida cabível é a semiliberdade, já que ele deve receber uma medida socioeducativa, mas não a ponto de mantê-lo totalmente privado de liberdade.",
      "Não cabe a aplicação da medida socioeducativa de internação, porque o ato não foi cometido mediante grave ameaça ou violência à pessoa e não há reiteração em infrações graves."
    ],
    "certa": 3,
    "porque": "Internação só nas hipóteses graves previstas (ECA · Art. 122).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 43"
  },
  {
    "id": "real-fgv-oab46-q44",
    "leiId": "eca",
    "numero": "67",
    "ref": "ECA · Art. 67",
    "area": "Infância",
    "q": "Matheus, 17 anos, insiste em passar longos períodos na rua, deixando de lado os deveres escolares e, também, os compromissos familiares. A rebeldia de Matheus é atribuída à ausência do pai, que abandonou a família logo após o seu nascimento e de quem nunca mais ele teve notícia. Carolina, preocupada com a situação do filho, busca a inserção de Matheus no mercado formal de trabalho e encontra a oportunidade em um grande supermercado da região. O estabelecimento necessita de uma pessoa para carregar as caixas de produtos e abastecer o mercado durante a madrugada, especificamente entre meia-noite e quatro horas da manhã. Entretanto, por ainda não ter atingido a maioridade, Carolina possui dúvidas sobre a possibilidade de Matheus trabalhar. Por isso, procura você, como advogado(a), para ter sua orientação jurídica. Sobre a hipótese apresentada, assinale a afirmativa que, corretamente, apresenta a sua orientação.",
    "alts": [
      "Matheus, por estar no final da adolescência, pode trabalhar sem restrições.",
      "Matheus não pode ingressar no mercado formal de trabalho, por ainda não ter completado 18 anos.",
      "Matheus não pode trabalhar no cargo oferecido, já que o ECA veda o trabalho noturno entre as 22h de um dia e as 5h do dia seguinte.",
      "Por ter 17 anos, Matheus pode trabalhar no mercado durante a madrugada, desde que a atividade não prejudique a sua frequência às aulas."
    ],
    "certa": 2,
    "porque": "Vedado trabalho noturno ao adolescente (ECA · Art. 67).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 44"
  },
  {
    "id": "real-fgv-oab46-q45",
    "leiId": "cdc",
    "numero": "104-A",
    "ref": "CDC · Art. 104-A",
    "area": "Consumidor",
    "q": "Mário, passando por dificuldades financeiras, solicitou, em juízo, a instauração de processo de repactuação de dívidas, que é deferido juntamente com a designação de audiência conciliatória. Na data fixada, a maior parte dos credores compareceu, com exceção do Banco XYZ S.A., que preferiu não se submeter à conciliação por superendividamento, por entender ser infrutífero o procedimento. A respeito da ausência do Banco XYZ S.A. à audiência, assinale a afirmativa correta.",
    "alts": [
      "Acarreta o vencimento antecipado da dívida de Mário.",
      "Interrompe os encargos da mora incidentes em seu crédito.",
      "Permite-lhe ajuizar individualmente ação de cobrança do crédito.",
      "Importa na submissão ao plano de repactuação de dívidas nas mesmas condições que os credores presentes."
    ],
    "certa": 1,
    "porque": "Repactuação de dívidas do superendividado (CDC · Art. 104-A).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 45"
  },
  {
    "id": "real-fgv-oab46-q46",
    "leiId": "cdc",
    "numero": "54-G",
    "ref": "CDC · Art. 54-G",
    "area": "Consumidor",
    "q": "Maria Victoria, em maio de 2023, decidiu aceitar a oferta do cartão de crédito Black, oferecido pelo Banco Y, do qual já era correntista há cerca de três anos. Contudo, em agosto de 2023, deixou de pagar a fatura de julho, no valor de R$ 5.300,00 (cinco mil e trezentos reais). Em razão disso, passado o vencimento, o Banco Y debitou automaticamente da conta-corrente dela o valor de R$ 300,00 (trezentos reais), referente ao denominado “pagamento mínimo” da fatura do cartão de crédito. Sobre a hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "Nas hipóteses em que não há previsão contratual para tanto, é possível ao banco debitar automaticamente o valor integral da fatura do cartão de crédito da conta-corrente do consumidor, quando ultrapassados 60 dias do inadimplemento e notificado o consumidor do débito após 30 dias da data do seu vencimento.",
      "Independentemente de serem contratos distintos, pelo fato de existir uma única relação jurídica entre o consumidor e o banco, pode o banco debitar o valor mínimo da fatura do cartão de crédito automaticamente da conta-corrente do consumidor em caso de inadimplemento.",
      "Havendo saldo em conta, mesmo não havendo previsão contratual para tanto, é possível ao banco debitar automaticamente o valor integral da fatura do cartão de crédito da conta-corrente do consumidor, quando ultrapassados 30 dias do inadimplemento e notificado o consumidor do débito.",
      "Tratando-se de contratos distintos, de cartão de crédito e de conta-corrente, o banco somente pode fazer o débito na conta-corrente do valor mínimo da fatura se essa possibilidade estiver prevista de forma expressa, clara e destacada no contrato celebrado com a instituição financeira."
    ],
    "certa": 3,
    "porque": "Débito de fatura de cartão em conta-corrente exige previsão contratual (CDC · Art. 54-G).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 46"
  },
  {
    "id": "real-fgv-oab46-q47",
    "leiId": "codigo-civil",
    "numero": "202",
    "ref": "CC · Art. 202",
    "area": "Empresarial",
    "q": "Mercado Barra Velha Ltda. emitiu nota promissória no valor de R$ 19.800,00 (dezenove mil e oitocentos reais), com vencimento no dia 19 de dezembro de 2021. Não houve pagamento na data do vencimento e o credor somente levou o título a protesto no dia 2 de dezembro de 2023, sendo o protesto lavrado dois dias após. Sobre o caso, com base na legislação de regência da nota promissória e das condições para sua cobrança em face do emitente, assinale a afirmativa correta.",
    "alts": [
      "O credor ainda poderá promover a execução da nota promissória em face do emitente em razão da interrupção da prescrição pelo protesto cambial.",
      "O credor poderá promover a execução da nota promissória em face do emitente, considerando-se que ainda não expirou o prazo de cinco anos para a propositura da ação cambial.",
      "O credor não pode promover a execução da nota promissória, em razão do protesto para a cobrança do emitente ser facultativo e do decurso do prazo de três anos da data do vencimento.",
      "O título deveria ter sido apresentado até o primeiro dia útil após o vencimento, acarretando a perda do direito de ação em caso de inobservância dessa regra, embora o protesto seja facultativo para a cobrança."
    ],
    "certa": 0,
    "porque": "Protesto cambial interrompe a prescrição (CC · Art. 202).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 47"
  },
  {
    "id": "real-fgv-oab46-q48",
    "leiId": "falencias",
    "numero": "98",
    "ref": "Lei 11.101/2005 · Art. 98",
    "area": "Empresarial",
    "q": "A padaria Jacaré dos Homens Ltda. teve sua falência requerida em razão da impontualidade no pagamento de duplicata de prestação de serviço, no valor de R$ 62.000,00 (sessenta e dois mil reais), aceita e devidamente protestada para este fim. A devedora procurou você, como advogado(a), informando que pretende depositar o valor cobrado. Acerca deste depósito, assinale a afirmativa correta.",
    "alts": [
      "Deverá ser realizado em dinheiro, no prazo de quinze dias, contado da citação da devedora.",
      "Compreenderá o valor total do crédito, acrescido de correção monetária, juros e honorários advocatícios.",
      "Suspenderá o processo pelo prazo de trinta dias ou até que seja apreciado o mérito da cobrança, o que ocorrer por último.",
      "Poderá ser realizado em dinheiro ou mediante prestação de caução real ou fidejussória no prazo de cinco dias, contado da citação."
    ],
    "certa": 1,
    "porque": "Crédito na falência compreende principal, correção, juros e honorários (Lei 11.101/2005 · Art. 98).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 48"
  },
  {
    "id": "real-fgv-oab46-q49",
    "leiId": "propriedade-industrial",
    "numero": "124",
    "ref": "Lei 9.279/1996 · Art. 124",
    "area": "Empresarial",
    "q": "A sociedade empresária Pinheiros & Filhos Ltda., constituída em 2017 e com sede em Pancas, ES, pretende registrar como marca o sinal distintivo nominativo Pancadão, a ser utilizado nos produtos alimentícios que ela fornece a mercados, supermercados e armazéns na região de Pancas, ES, e Resplendor, MG. Na mesma cidade de Pancas, ES, há um estabelecimento explorado pelo empresário individual Domingos Guandu, cujo título é Bar e Mercearia Pancadão, constituído em 2000 e usado desde então, que revende os produtos alimentícios fornecidos por Pinheiros & Filhos Ltda. Considerados estes dados, a respeito do registro de marca, assinale a afirmativa correta.",
    "alts": [
      "Não há impedimento do registro de Pancadão como marca, pois o uso do mesmo sinal distintivo para título de estabelecimento de terceiro, ainda que anterior, é incapaz de retirar a originalidade da marca.",
      "Não há impedimento do registro de Pancadão como marca, haja vista que o sinal distintivo é novo e só há proteção para o título de estabelecimento no âmbito da propriedade industrial com o registro no INPI.",
      "Pancadão não poderá ser registrado como marca por ser a reprodução de sinal distintivo característico de título de estabelecimento de terceiro, quando suscetível de causar confusão ou associação entre a marca e o título de estabelecimento.",
      "Pancadão não poderá ser registrado como marca em razão da prioridade de uso do título de estabelecimento Pancadão pelo empresário Domingos Guandu, em âmbito nacional, decorrente da inscrição do empresário na Junta Comercial."
    ],
    "certa": 2,
    "porque": "Sinais não registráveis como marca (Lei 9.279/1996 · Art. 124).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 49"
  },
  {
    "id": "real-fgv-oab46-q50",
    "leiId": "codigo-civil",
    "numero": "966",
    "ref": "CC · Art. 966",
    "area": "Empresarial",
    "q": "Em relação aos elementos caracterizadores do empresário, assinale a afirmativa correta.",
    "alts": [
      "O empresário caracteriza-se pelo exercício profissional de atos de comércio, dentre os quais não se inclui a prestação de serviços.",
      "O exercício de profissão intelectual, de natureza artística, literária ou científica em nenhuma hipótese poderá servir para caracterizar o empresário.",
      "O empresário caracteriza-se pelo exercício profissional de atividade econômica organizada para produção ou circulação de bens ou de serviços.",
      "A inscrição do empresário na Junta Comercial e o exercício de atividade econômica em caráter habitual são os dois requisitos para sua caracterização."
    ],
    "certa": 2,
    "porque": "Conceito de empresário (CC · Art. 966).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 50"
  },
  {
    "id": "real-fgv-oab46-q51",
    "leiId": "cpc",
    "numero": "509",
    "ref": "CPC · Art. 509",
    "area": "Processo",
    "q": "Machado de Assis ajuizou ação indenizatória em face de Quincas Borba, pugnando pela condenação do réu ao pagamento de indenização por danos morais e materiais, resultantes do inadimplemento de contrato de prestação de serviços. O Juiz condenou o réu ao pagamento de indenização por danos morais no montante de R$ 5.000,00 (cinco mil reais) e danos materiais, a serem apurados em sede de liquidação de sentença, diante da necessidade de comprovação dos prejuízos que vêm sendo experimentados pelo autor, desde a ocorrência do ilícito. Quincas Borba contratou você, como advogado(a), para interpor recurso de apelação, buscando a reforma integral da sentença. Tomando o caso acima como premissa, assinale a opção que, corretamente, apresenta sua orientação.",
    "alts": [
      "Enquanto não houver o julgamento do recurso de apelação, não será possível realizar a liquidação de sentença no capítulo referente aos danos materiais.",
      "Apesar de Quincas Borba ter ofertado apelação, Machado de Assis poderá requerer desde logo a liquidação do capítulo dos danos materiais em autos apartados.",
      "A liquidação de sentença somente poderá ser promovida por requerimento de Machado de Assis, pois o réu não detém legitimidade para requerer a liquidação de sentença.",
      "Quincas Borba, em liquidação de sentença, poderá rediscutir a obrigação de pagamento dos danos materiais, sendo lícito ao Juiz modificar a sentença anteriormente proferida."
    ],
    "certa": 1,
    "porque": "Liquidação de capítulo da sentença em autos apartados (CPC · Art. 509).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 51"
  },
  {
    "id": "real-fgv-oab46-q52",
    "leiId": "cpc",
    "numero": "526",
    "ref": "CPC · Art. 526",
    "area": "Processo",
    "q": "Por conta de danos sofridos em um acidente de trânsito, Juciara ajuizou ação em face de Carla, pleiteando a sua condenação ao pagamento de indenização. Julgado procedente o pedido, a Ré foi condenada ao pagamento de R$ 20.000,00 (vinte mil reais) a título de indenização por danos morais e materiais. Transitada em julgado a sentença, Carla imediatamente peticiona no referido processo, antes de qualquer depósito, oferecendo o pagamento de R$ 15.000,00 (quinze mil reais), com o devido depósito de tal quantia, e pleiteando o reconhecimento do cumprimento de sua obrigação. Sobre tal fato, assinale a afirmativa correta.",
    "alts": [
      "Concluindo o Juiz pela insuficiência do depósito, incidirão a multa e os honorários advocatícios de 10% sobre o valor total devido.",
      "Juciara deverá ser intimada do depósito e, caso impugne o valor, somente poderá levantar o montante total após o Juiz decidir sobre a suficiência do depósito.",
      "Caso Juciara não se oponha ao valor ofertado, ainda que inferior à condenação, será reconhecida como satisfeita a obrigação, com a consequente extinção do processo.",
      "O cumprimento de sentença depende da expressa manifestação de vontade da parte autora, de modo que Carla não poderia realizar o depósito dos valores devidos antes de intimada para tanto."
    ],
    "certa": 2,
    "porque": "Pagamento no cumprimento de sentença e satisfação da obrigação (CPC · Art. 526).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 52"
  },
  {
    "id": "real-fgv-oab46-q53",
    "leiId": "constituicao-federal",
    "numero": "102",
    "ref": "CF/88 · Art. 102",
    "area": "Processo",
    "q": "Paula ajuizou ação indenizatória por atraso de voo contra a companhia aérea Big Ben perante certo Juizado Especial Cível. Em sentença, o Magistrado condenou a companhia aérea ao pagamento de determinada quantia em dinheiro. Interposto recurso inominado pela companhia aérea, a Turma Recursal competente proveu o recurso. No entanto, em sua decisão, cometeu graves erros de aplicação de normas infraconstitucionais federais e normas constitucionais. A decisão colegiada, por outro lado, não incorreu em omissão, contradição, obscuridade ou erro material, e a matéria constitucional está devidamente pré-questionada. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "Não há recurso cabível contra a decisão proferida pela Turma Recursal.",
      "Paula deve opor embargos de declaração a fim de sanar os erros de interpretação de norma cometidos pela Turma Recursal.",
      "Paula deve interpor recurso extraordinário contra a decisão da Turma Recursal, tendo em vista que a decisão incorreu em erros de aplicação de normas constitucionais.",
      "Paula deve interpor recurso especial e recurso extraordinário simultaneamente, tendo em vista que o primeiro é cabível quando há violação à norma infraconstitucional federal, enquanto o segundo é cabível quando há violação à norma constitucional."
    ],
    "certa": 2,
    "porque": "Recurso extraordinário contra decisão de Turma Recursal (CF/88 · Art. 102).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 53"
  },
  {
    "id": "real-fgv-oab46-q54",
    "leiId": "cpc",
    "numero": "997",
    "ref": "CPC · Art. 997",
    "area": "Processo",
    "q": "Aziz ajuizou ação de procedimento comum contra Betina, na qual requer sua condenação ao pagamento de R$ 10.000,00 (dez mil reais) por danos morais, após ter se sentido humilhado por Betina, que o xingou na frente de colegas de trabalho durante certa reunião profissional. Em primeiro grau, o Magistrado proferiu sentença que julgou parcialmente procedente o pedido de Aziz, condenando Betina ao pagamento de R$ 6.000,00 (seis mil reais). Aberto o prazo de 15 dias úteis para a interposição de recurso contra a sentença, apenas Aziz interpôs apelação, tendo requerido a reforma da decisão para que Betina fosse condenada a pagar o valor integral de R$ 10.000,00 (dez mil reais). Após a interposição do recurso de apelação por Aziz, o Magistrado abriu o prazo para que Betina apresentasse contrarrazões no prazo legal. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "Betina poderá apresentar contrarrazões ao recurso unicamente no prazo de 15 dias corridos.",
      "Betina poderá apresentar contrarrazões ao recurso no prazo de 15 dias úteis e, nos 15 dias úteis subsequentes, poderá interpor apelação adesiva.",
      "Betina poderá apresentar, no prazo concedido, contrarrazões ao recurso e interpor apelação adesiva; caso o recurso de apelação de Aziz seja inadmitido, o recurso de Betina também o será.",
      "Betina poderá apresentar apenas contrarrazões ao recurso, não sendo possível a interposição de recurso adesivo no caso concreto, tendo em vista que o recurso adesivo não é admissível em apelação."
    ],
    "certa": 2,
    "porque": "Apelação adesiva segue a sorte do recurso principal (CPC · Art. 997).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 54"
  },
  {
    "id": "real-fgv-oab46-q55",
    "leiId": "cpc",
    "numero": "550",
    "ref": "CPC · Art. 550",
    "area": "Processo",
    "q": "João propõe ação de exigência das contas contra o seu sócio, Vinícius, para verificar a regularidade da administração dos bens da pessoa jurídica Discos de Vinil Ltda, da qual ambos são sócios. Vinícius contesta o pedido, sustentando que já havia prestado as contas extrajudicialmente, bem como efetuado a juntada da prestação de contas em conjunto com a contestação. Nesse caso, continuando o procedimento, o Juiz deverá",
    "alts": [
      "intimar João para se manifestar no prazo de 15 dias.",
      "julgar antecipadamente o mérito, impondo a Vinícius o dever de prestar as contas.",
      "extinguir o processo sem resolução do mérito, ante a falta de interesse de agir de João.",
      "designar, necessariamente, uma audiência de instrução e julgamento para colher o depoimento pessoal das partes, a fim de deslindar a controvérsia."
    ],
    "certa": 0,
    "porque": "Exigência de contas: manifestação do autor em 15 dias (CPC · Art. 550).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 55"
  },
  {
    "id": "real-fgv-oab46-q57",
    "leiId": "codigo-penal",
    "numero": "14",
    "ref": "CP · Art. 14",
    "area": "Penal",
    "q": "Daniel chegou em casa embriagado e exigiu que sua esposa, Bianca, praticasse com ele conjunção carnal. Diante da recusa de Bianca, Daniel passou a empregar a coação física contra a sua esposa, porém, os gritos de Bianca foram ouvidos por vizinhos, que lograram entrar no imóvel e imobilizar Daniel, antes que consumasse o ato. Daniel foi denunciado pelo delito de estupro, mas, alguns meses após os fatos, e antes do recebimento da denúncia, Daniel e Bianca reataram o casamento. A você, na qualidade de advogado(a) de defesa de Daniel, cabe alegar",
    "alts": [
      "a retratação tácita da representação da ofendida.",
      "a causa de diminuição de pena em razão da tentativa.",
      "a excludente de ilicitude ante o exercício regular de um direito.",
      "o perdão tácito em razão da manutenção da sociedade conjugal."
    ],
    "certa": 1,
    "porque": "Tentativa reduz a pena de um a dois terços (CP · Art. 14).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 57"
  },
  {
    "id": "real-fgv-oab46-q58",
    "leiId": "codigo-penal",
    "numero": "15",
    "ref": "CP · Art. 15",
    "area": "Penal",
    "q": "Hermenegildo e Ataulfo são amigos desde a infância, mas, devido a divergências políticas, tornaram-se inimigos. Na véspera da eleição para Presidente do Sindicato da classe a qual pertencem, eles se encontraram em um botequim da cidade de Sucupira e o primeiro sacou sua pistola, que estava carregada com 17 munições, e disparou uma vez, com a intenção de matar, na direção de Ataulfo, atingindo-o no joelho. No clima tenso que surgiu depois do ato, Ataulfo lembrou a Hermegildo que ambos formaram o ataque do time de futebol que se sagrou campeão juvenil na escola primária. Hermenegildo, emocionado com a lembrança do ex-amigo, abandonou a arma de fogo no chão e foi embora. Ataulfo sobreviveu sem sequelas. Diante da situação hipotética narrada, assinale a afirmativa correta.",
    "alts": [
      "Houve arrependimento voluntário, e Hermenegildo deve responder pelo crime que desejou consumar.",
      "Houve crime impossível, pois a conduta de Hermenegildo mostrou-se absolutamente ineficaz.",
      "Houve tentativa imperfeita, pois a hesitação de Hermenegildo impediu o resultado mais gravoso.",
      "Houve desistência voluntária, e Hermenegildo deve responder pelos atos já praticados."
    ],
    "certa": 3,
    "porque": "Desistência voluntária: responde só pelos atos já praticados (CP · Art. 15).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 58"
  },
  {
    "id": "real-fgv-oab46-q59",
    "leiId": "codigo-penal",
    "numero": "29",
    "ref": "CP · Art. 29",
    "area": "Penal",
    "q": "Leandro e Leonardo planejaram matar Sérgio e, para tanto, resolveram simular um assalto durante o qual aqueles efetuariam disparos com armas de fogo na direção deste. Leandro e Leonardo foram conduzidos ao local em dois carros pilotados, respectivamente, por José e Luciano, que estavam cientes do plano, mas se recusaram a pegar nas armas de fogo. Sérgio faleceu em razão dos ferimentos. Diante da situação hipotética, assinale a opção correta.",
    "alts": [
      "José e Luciano são partícipes do crime de homicídio doloso consumado praticado por Leandro e Leonardo.",
      "José e Luciano praticaram tentativa de roubo, enquanto Leandro e Leonardo praticaram o crime de homicídio.",
      "José e Luciano são autores colaterais do crime de roubo, enquanto Leandro e Leonardo são autores mediatos do crime de homicídio.",
      "José e Luciano não integram o concurso de agentes, pois somente Leandro e Leonardo detinham o domínio final da empreitada criminosa."
    ],
    "certa": 0,
    "porque": "Participação em crime de outrem (CP · Art. 29).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 59"
  },
  {
    "id": "real-fgv-oab46-q60",
    "leiId": "codigo-penal",
    "numero": "121",
    "ref": "CP · Art. 121",
    "area": "Penal",
    "q": "Paulo, ao sair irritado da partida em que o seu clube de futebol havia perdido de goleada para o maior rival, sacou sua arma de fogo e, mesmo não desejando diretamente matar alguém, mas assumindo o risco de fazê-lo, disparou diversas vezes na direção de uma estação de trem, pois tinha ciência de que ela estava lotada e servia como ponto de encontro para a torcida do clube rival. Um dos disparos acabou atingindo fatalmente um padre, que se deslocava em direção à igreja para oficiar a missa. Sobre o crime praticado por Paulo, assinale a afirmativa correta.",
    "alts": [
      "Homicídio, mediante dolo eventual.",
      "Homicídio culposo, pois sua intenção não era causar a morte.",
      "Tentativa de homicídio, pois sua intenção não era causar a morte.",
      "Homicídio mediante preterdolo, pois o padre não estava entre os alvos de Paulo."
    ],
    "certa": 0,
    "porque": "Homicídio com dolo eventual (CP · Art. 121).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 60"
  },
  {
    "id": "real-fgv-oab46-q61",
    "leiId": "execucao-penal",
    "numero": "126",
    "ref": "Lei 7.210/1984 · Art. 126",
    "area": "Penal",
    "q": "Josué foi condenado, por sentença transitada em julgado, pela prática do crime de tráfico de drogas, a cumprir a pena de 9 anos de reclusão e 900 dias-multa. Durante a execução da pena, entre as opções de trabalho e estudo que lhe foram ofertadas, Josué optou por aderir aos cursos profissionalizantes a distância, com o objetivo de reduzir o tempo de encarceramento. Diante de tal situação hipotética, assinale a afirmativa correta.",
    "alts": [
      "Josué tem direito à remição na razão de um dia de pena para cada dia de estudo.",
      "O tempo de ensino a distância pode ser computado para fins de remição da pena.",
      "Em caso de falta grave, o Juiz poderá revogar a integralidade do tempo remido do ato praticado.",
      "A detração por trabalho na prisão é mais vantajosa do que a remição do tempo de pena pelo estudo."
    ],
    "certa": 1,
    "porque": "Remição da pena pelo estudo, inclusive a distância (Lei 7.210/1984 · Art. 126).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 61"
  },
  {
    "id": "real-fgv-oab46-q62",
    "leiId": "drogas",
    "numero": "33",
    "ref": "Lei 11.343/2006 · Art. 33",
    "area": "Penal",
    "q": "Pedro costumava consumir maconha. Vislumbrando a perspectiva de lucro, passou a plantá-la e a fabricar artesanalmente cigarros de maconha, mantendo-os parcialmente em depósito e vendendo o restante da produção por meio de aplicativo de mensagens telefônicas. Devido ao aumento da divulgação do serviço prestado, Pedro foi investigado e preso quando possuía, em casa, 500 gramas de maconha, sendo acusado da prática do crime de tráfico de drogas por cinco vezes, haja vista que importou sementes, plantou-as, fabricou cigarros e os manteve em depósito, além de vender parte da produção. Você, como advogado(a), foi constituído(a) por Pedro para atuar no curso da Ação Penal. Sobre o caso narrado, assinale a opção que indica, corretamente, a orientação jurídica que você prestou.",
    "alts": [
      "Pedro praticou apenas o crime de porte de drogas para o consumo pessoal, pois a droga foi produzida e apreendida no interior de sua casa.",
      "Pedro praticou o crime de tráfico de drogas por cinco vezes, sob continuidade delitiva, razão pela qual faz jus à mitigação da pena total.",
      "Pedro praticou crime único de tráfico de drogas, pois o tipo penal aplicável ao caso é misto, o que atrai a incidência do princípio da alternatividade.",
      "Pedro praticou o crime de tráfico de drogas por cinco vezes, sob concurso formal, razão pela qual faz jus à mitigação da pena total."
    ],
    "certa": 2,
    "porque": "Tráfico é tipo misto alternativo: crime único (Lei 11.343/2006 · Art. 33).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 62"
  },
  {
    "id": "real-fgv-oab46-q63",
    "leiId": "cpp",
    "numero": "395",
    "ref": "CPP · Art. 395",
    "area": "Penal",
    "q": "Marivaldo foi denunciado por organização criminosa e peculato. A denúncia foi lastreada, exclusivamente, no depoimento de Sérgio, corréu, que celebrou acordo de colaboração premiada com o Ministério Público. Assim, recebida a denúncia, foram citados ambos os réus, sendo que a citação de Marivaldo ocorreu no dia 10/05, e a de Sérgio, no dia 20/05 do corrente ano. De acordo com o caso narrado, na qualidade de advogado(a) de Marivaldo, assinale a opção que apresenta a conduta adequada a ser adotada.",
    "alts": [
      "O prazo de apresentação da resposta à acusação é de dez dias a contar da citação do último corréu, tratando-se de prazo comum às partes.",
      "O prazo de apresentação da resposta à acusação é de dez dias a contar da citação de Marivaldo, podendo ser encerrado antes do prazo de Sérgio.",
      "Deve ser alegada a violação ao contraditório, pois o corréu delatado deve participar das tratativas de celebração do acordo de colaboração premiada.",
      "Deve ser alegada a ausência de justa causa para o recebimento da denúncia, pois a palavra do colaborador, sem provas de corroboração, é insuficiente para o recebimento da denúncia."
    ],
    "certa": 3,
    "porque": "Denúncia sem justa causa deve ser rejeitada (CPP · Art. 395).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 63"
  },
  {
    "id": "real-fgv-oab46-q64",
    "leiId": "cpp",
    "numero": "384",
    "ref": "CPP · Art. 384",
    "area": "Penal",
    "q": "Vanessa foi denunciada pelo crime de furto por ter subtraído um celular. Na audiência, a prova testemunhal apontou que Vanessa utilizou de grave ameaça, consistente em apontar um revólver para a vítima, como meio de obtenção do celular. A vítima não compareceu à audiência de reconhecimento de pessoas. O Juiz, usando a prova testemunhal, sem qualquer aditamento da denúncia por parte do Ministério Público, condenou Vanessa pelo crime de roubo. Sobre a hipótese, assinale a opção que apresenta, corretamente, o que a defesa deve alegar na apelação.",
    "alts": [
      "A violação ao princípio do ne bis in idem.",
      "A violação ao princípio da correlação entre acusação e sentença.",
      "A impossibilidade de a prova testemunhal servir para condenar a ré, inclusive pelo furto.",
      "A nulidade do processo, porque a condenação dependeria necessariamente do reconhecimento pessoal feito pela vítima."
    ],
    "certa": 1,
    "porque": "Mutatio libelli e princípio da correlação (CPP · Art. 384).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 64"
  },
  {
    "id": "real-fgv-oab46-q66",
    "leiId": "cpp",
    "numero": "49",
    "ref": "CPP · Art. 49",
    "area": "Penal",
    "q": "Nicola injuriou Robson e Carlos, servidores públicos federais, por fatos relacionados a times de futebol, mas sem caráter racial na injúria. Robson ofereceu queixa-crime, ao passo que Carlos deixou passar o prazo de decadência. O Juiz extinguiu a punibilidade, sob o argumento de que a decadência do direito de um dos envolvidos provocava a extinção de punibilidade em relação a todos. Assinale a opção que apresenta o recurso que você, na condição de advogado(a) de Robson, deve apresentar.",
    "alts": [
      "O princípio da eventualidade demonstra o equívoco da decisão do Juiz.",
      "O direito de queixa é autônomo para cada vítima, o que torna impossível, juridicamente, a extensão da decadência nesse caso.",
      "A decadência não extingue a punibilidade, sendo apenas uma causa de diminuição a ser levada em consideração na dosimetria da pena.",
      "A propositura de queixa por parte de Robson interrompeu o prazo de decadência para Carlos, uma vez que não há que se falar em extinção de punibilidade."
    ],
    "certa": 1,
    "porque": "Direito de queixa é autônomo para cada vítima (CPP · Art. 49).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 66"
  },
  {
    "id": "real-fgv-oab46-q67",
    "leiId": "juizados",
    "numero": "82",
    "ref": "Lei 9.099/1995 · Art. 82",
    "area": "Penal",
    "q": "Leandro oferece queixa-crime no Juizado Especial Criminal. O Juiz rejeita a queixa sustentando a existência de decadência. Na condição de advogado(a) de Leandro, assinale a opção que indica, corretamente, o recurso que deve ser interposto contra a decisão que rejeitou a queixa.",
    "alts": [
      "Apelação.",
      "Recurso inominado.",
      "Carta testemunhável.",
      "Recurso em sentido estrito."
    ],
    "certa": 0,
    "porque": "Apelação no Juizado Especial Criminal (Lei 9.099/1995 · Art. 82).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 67"
  },
  {
    "id": "real-fgv-oab46-q68",
    "leiId": "codigo-penal",
    "numero": "334",
    "ref": "CP · Art. 334",
    "area": "Penal",
    "q": "Débora, primária e sem antecedentes, foi presa em flagrante no Aeroporto Internacional de Guarulhos, quando desembarcava no Brasil, em voo vindo do exterior, com um artefato que simulava uma arma de fogo de uso proibido na bagagem, ou seja, um simulacro que pode facilmente ser confundido com uma arma de fogo real. O simulacro é produto de importação proibida no Brasil. Débora foi enquadrada no delito de tráfico internacional de armas, previsto no Art. 18 do Estatuto do Desarmamento, cuja pena cominada é de 8 a 16 anos de reclusão, com a causa de aumento de metade (Art. 19 do Estatuto). A Polícia Federal lavrou o auto de prisão em flagrante e Débora foi submetida à audiência de custódia perante o Juiz Federal de Guarulhos. Como advogado(a) de Débora, assinale a afirmativa que contém as teses defensivas corretas.",
    "alts": [
      "A atipicidade do fato, ante o crime impossível e, ainda que assim não fosse, há incompetência absoluta da Justiça Federal.",
      "A desclassificação para contrabando (pena de 2 a 5 anos) e o cabimento de liberdade provisória, com ou sem medidas cautelares diversas da prisão.",
      "Como Débora é mulher e não tem antecedentes criminais, e o fato não foi cometido mediante violência ou grave ameaça, é cabível a substituição da prisão preventiva por domiciliar.",
      "O fato foi meramente tentado, de forma que a pena mínima cominada com a redução máxima pela tentativa é igual a 4 anos, tornando cabível o acordo de não persecução penal."
    ],
    "certa": 1,
    "porque": "Contrabando e liberdade provisória (CP · Art. 334).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 68"
  },
  {
    "id": "real-fgv-oab46-q69",
    "leiId": "previdencia",
    "numero": "48",
    "ref": "Lei 8.213/1991 · Art. 48",
    "area": "Previdenciário",
    "q": "Antônio José, segurado obrigatório do Regime Geral de Previdência Social, completou 65 anos de idade, após 30 anos ininterruptos de atividade remunerada como segurado empregado. Diante disso, procurou você, como advogado(a), para ser orientado sobre sua aposentadoria. Assinale a opção que apresenta, corretamente, a sua orientação.",
    "alts": [
      "Antônio não possui carência para fins de aposentadoria.",
      "Antônio já possui idade e carência para fins de aposentadoria.",
      "Antônio somente poderia, no caso narrado, se aposentar após 35 anos de contribuição.",
      "Antônio não possui idade mínima, na forma fixada pela Constituição da República de 1988."
    ],
    "certa": 1,
    "porque": "Aposentadoria por idade urbana: 65 anos e carência (Lei 8.213/1991 · Art. 48).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 69"
  },
  {
    "id": "real-fgv-oab46-q70",
    "leiId": "previdencia",
    "numero": "25",
    "ref": "Lei 8.213/1991 · Art. 25",
    "area": "Previdenciário",
    "q": "Manuela Dias, empregada doméstica, procurou você, como advogado(a), para receber orientação jurídica para uma demanda relacionada a acidente de trabalho, que ocorreu durante os seus afazeres diários na residência da empregadora doméstica, que gerou incapacidade temporária. Assinale a opção que indica a orientação correta.",
    "alts": [
      "Manuela poderá usufruir de benefício previdenciário por incapacidade temporária, ainda que possua menos de 12 contribuições mensais.",
      "O acidente de trabalho somente será reconhecido como tal caso haja incapacidade mínima de seis meses para o trabalho, avaliada por perícia médica.",
      "A conexão da incapacidade com o trabalho poderá ser aferida pelo INSS, mas nunca com a aplicação do Nexo Técnico Epidemiológico Previdenciário – NTEP.",
      "A incapacidade de Manuela, na situação narrada, nunca poderia ser decorrente de doenças, pois o acidente de trabalho é sempre súbito, imediato e instantâneo."
    ],
    "certa": 0,
    "porque": "Incapacidade por acidente dispensa carência (Lei 8.213/1991 · Art. 25).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 70"
  },
  {
    "id": "real-fgv-oab46-q71",
    "leiId": "clt",
    "numero": "461",
    "ref": "CLT · Art. 461",
    "area": "Trabalho",
    "q": "Paulo foi contratado pela sociedade empresária Novos Horizontes para exercer a função de técnico em informática. João trabalha no mesmo setor e, por força de readaptação, exerce a mesma função de Paulo há seis meses. Luciana foi contratada um ano depois de Paulo, e ambos exercem a mesma função, não havendo diferença no trabalho realizado pelos três empregados. A sociedade empresária não tinha pessoal organizado em quadro de carreira, e o trabalho era distribuído entre os três indistintamente. Contudo, João recebia R$ 600,00 (seiscentos reais) a mais que Paulo, que, por sua vez recebia R$ 500,00 (quinhentos reais) a mais de salário que Luciana. Diante disso, você, como advogado(a), foi consultado(a) por Luciana acerca da diferença salarial. Assinale a opção que apresenta a resposta correta dada ao questionamento.",
    "alts": [
      "A diferença salarial não se justifica em nenhuma das hipóteses, cabendo a equiparação ao salário de maior valor.",
      "Paulo pode ganhar mais que Luciana pelo fato de ser homem, mas, em relação a João, a diferença salarial é injustificável.",
      "Paulo pode ganhar mais que Luciana em razão do tempo na função, que é a razão de Luciana não fazer jus ao mesmo salário que João.",
      "A diferença salarial de Luciana em relação a Paulo não se justifica, pelo que os dois deveriam receber o mesmo salário, mas no caso de João, por ser readaptado, a diferença salarial é cabível."
    ],
    "certa": 3,
    "porque": "Equiparação salarial e exceção do readaptado (CLT · Art. 461).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 71"
  },
  {
    "id": "real-fgv-oab46-q72",
    "leiId": "clt",
    "numero": "428",
    "ref": "CLT · Art. 428",
    "area": "Trabalho",
    "q": "Uma Organização não Governamental está realizando uma série de parcerias com entidades privadas visando à inserção e ao aprendizado de menores no mercado de trabalho, a fim de estimular o primeiro emprego, bem como evitar os riscos de envolvimento com a criminalidade. Diante disso, consultou você, na qualidade de advogado(a), a respeito do trabalho do menor como empregado. Assinale a opção que apresenta, corretamente, a sua orientação sobre o caso.",
    "alts": [
      "É permitido ao menor de 18 e maior de 16 anos, o trabalho em bilheterias em cinemas e teatros, das 22 às 24 horas, a fim de não gerar prejuízo à frequência escolar.",
      "É permitido ao maior de 16 anos e menor de 18 anos, o trabalho como frentista em postos de gasolina.",
      "É permitido ao menor o trabalho em quiosques da orla das praias destinados à venda de comidas de todo o gênero e bebidas alcoólicas e não alcoólicas.",
      "É permitido ao menor, a partir de 14 anos, trabalhar na condição de aprendiz."
    ],
    "certa": 3,
    "porque": "Aprendiz a partir dos 14 anos (CLT · Art. 428).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 72"
  },
  {
    "id": "real-fgv-oab46-q73",
    "leiId": "clt",
    "numero": "611-A",
    "ref": "CLT · Art. 611-A",
    "area": "Trabalho",
    "q": "Pedro trabalha numa sociedade empresária desde 2022. Na norma coletiva da categoria de Pedro há uma cláusula que fixa o intervalo intrajornada de 20 minutos para a jornada superior a seis horas diárias e, outra cláusula, prevendo que a remuneração do trabalho noturno será igual à do diurno. Considerando o que foi estipulado na norma coletiva, de acordo com a CLT, assinale a afirmativa correta.",
    "alts": [
      "Ambas as cláusulas da norma coletiva são inválidas.",
      "Somente a cláusula relativa ao trabalho noturno é válida.",
      "Somente a cláusula relativa ao intervalo intrajornada é válida.",
      "Ambas as cláusulas são válidas, porque relativas a direitos passíveis de negociação."
    ],
    "certa": 0,
    "porque": "Norma coletiva não pode reduzir intervalo abaixo do mínimo legal (CLT · Art. 611-A).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 73"
  },
  {
    "id": "real-fgv-oab46-q74",
    "leiId": "clt",
    "numero": "457",
    "ref": "CLT · Art. 457",
    "area": "Trabalho",
    "q": "A sociedade empresária Distribuidora de Bebidas Bom Paladar Ltda. pretende instituir uma política de incentivo aos seus empregados. Para tanto, deseja dar benefícios compreendidos em melhorias da condição de trabalho, com o fornecimento de uniformes novos, mais leves e confortáveis, computadores portáteis, transporte coletivo de ida e volta para o trabalho em ônibus da sociedade empresária, além de incentivo à educação, com pagamento de mensalidades e bolsa-livros para todos os empregados. Você foi procurado(a), como advogado(a), para responder à consulta da sociedade empresária acerca da integração dos valores à remuneração dos empregados. Diante disso, observado o texto da CLT, assinale a afirmativa que, corretamente, apresenta a sua resposta.",
    "alts": [
      "Todos os benefícios concedidos não integrarão a remuneração dos empregados.",
      "Apenas a concessão de uniformes novos não integrará a remuneração dos empregados.",
      "Apenas o benefício de incentivo à educação não integrará a remuneração dos empregados.",
      "Apenas o fornecimento de transporte não integrará a remuneração dos empregados, por ser tempo à disposição do empregador."
    ],
    "certa": 0,
    "porque": "Benefícios sem natureza salarial não integram a remuneração (CLT · Art. 457).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 74"
  },
  {
    "id": "real-fgv-oab46-q76",
    "leiId": "clt",
    "numero": "487",
    "ref": "CLT · Art. 487",
    "area": "Trabalho",
    "q": "Jorge Lucas trabalhou por um ano na sociedade empresária Alfa Beta Gama Ltda. Insatisfeito por trabalhar várias horas extras diárias sem recebê-las, apesar de consignar corretamente a sobrejornada nos controles de ponto, Jorge Lucas pediu demissão. Na rescisão do contrato de trabalho, por um equívoco do Departamento de Pessoal, foi pago um valor equivalente ao aviso prévio. Dias depois, Jorge Lucas ajuizou reclamação trabalhista pleiteando horas extras. A sociedade empresária contratou você, como advogado(a), para defendê-la. Acerca do que poderá ser alegado sobre o equívoco do pagamento a mais de aviso prévio, à luz do entendimento consolidado na jurisprudência do Tribunal Superior do Trabalho (TST), assinale a afirmativa correta.",
    "alts": [
      "Tendo sido pago o valor do aviso prévio espontaneamente pela sociedade empresária, está preclusa qualquer argumentação a esse respeito.",
      "Deverá ser alegada a dedução dos valores pagos a título de aviso prévio da condenação ao pagamento dos valores relativos às horas extras.",
      "Deverá ser alegada a compensação do valor pago a título do aviso prévio com eventual condenação em horas extras, o que deverá ser feito em sede de contestação.",
      "Deverá ser alegada a quitação do valor pago a título do aviso prévio com eventual condenação em horas extras, o que poderá ser feito em qualquer momento processual na instância ordinária."
    ],
    "certa": 2,
    "porque": "Compensação de valores pagos a maior na rescisão (CLT · Art. 487).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 76"
  },
  {
    "id": "real-fgv-oab46-q77",
    "leiId": "clt",
    "numero": "818",
    "ref": "CLT · Art. 818",
    "area": "Trabalho",
    "q": "Em determinada reclamação trabalhista que tramita perante a 60ª Vara do Trabalho de Maringá, PR, o autor requereu o pagamento do vale-transporte, que jamais fora pago, e as diferenças do FGTS, afirmando que, em parte do contrato, ele não foi depositado pelo ex-empregador na conta vinculada. Em defesa, a sociedade empresária sustentou que o empregado não necessitava de vale-transporte, porque ele residia próximo à sede da sociedade empresária em que exercia as suas atividades, deslocando-se a pé para ir ao serviço e voltar, e que recolheu de forma escorreita o FGTS. Sobre o ônus da prova, considerando os fatos narrados e o entendimento consolidado do Tribunal Superior do Trabalho (TST), assinale a afirmativa correta.",
    "alts": [
      "Tanto em relação ao vale-transporte quanto ao FGTS, o ônus da prova caberá ao empregado.",
      "Em relação ao vale-transporte caberá à sociedade empresária; quanto ao FGTS, ao trabalhador.",
      "Em relação ao vale-transporte, caberá ao trabalhador; quanto ao FGTS, à sociedade empresária.",
      "Tanto em relação ao vale-transporte quanto ao FGTS, o ônus da prova caberá à sociedade empresária."
    ],
    "certa": 3,
    "porque": "Ônus da prova no processo do trabalho (CLT · Art. 818).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 77"
  },
  {
    "id": "real-fgv-oab46-q78",
    "leiId": "clt",
    "numero": "899",
    "ref": "CLT · Art. 899",
    "area": "Trabalho",
    "q": "Em determinada reclamação trabalhista que tramita perante a 58ª Vara do Trabalho de Cuiabá, MT, o pedido formulado foi julgado procedente em parte. A sociedade empresária reclamada recorreu ordinariamente e o reclamante, de forma adesiva. Distribuídos os apelos pelo Tribunal Regional, o Relator verificou que o recurso ordinário da reclamada se encontrava intempestivo, já que interposto no 16º dia contado da publicação da sentença. Considerando esses fatos e a norma de regência, assinale a afirmativa correta.",
    "alts": [
      "Os dois recursos não serão conhecidos.",
      "O recurso ordinário não será conhecido, e o recurso adesivo será apreciado.",
      "O recurso adesivo não será conhecido, salvo se o reclamante recorrente tiver feito o preparo na forma da lei.",
      "Equivocado o Relator, pois, havendo recurso adesivo, o prazo é contado em dobro, pelo que o recurso ordinário é tempestivo e será conhecido."
    ],
    "certa": 0,
    "porque": "Depósito recursal e conhecimento do recurso (CLT · Art. 899).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 78"
  },
  {
    "id": "real-fgv-oab46-q79",
    "leiId": "clt",
    "numero": "789",
    "ref": "CLT · Art. 789",
    "area": "Trabalho",
    "q": "Daniele, assistida pelo seu sindicato de classe, ajuizou reclamação trabalhista contra o seu ex-empregador. Na audiência, as partes chegaram a um acordo de R$ 200.000,00 (duzentos mil reais), mas o Juiz indeferiu a concessão de gratuidade de justiça à autora, porque a situação financeira dela era, comprovadamente, muito confortável. O Juiz fixou as custas em R$ 4.000,00 (quatro mil reais). Considerando esses fatos e o previsto na CLT, uma vez que nada foi convencionado no acordo, assinale a opção que indica quem pagará as custas.",
    "alts": [
      "O reclamado, pois as custas sempre serão pagas pelo réu.",
      "O sindicato de classe deverá pagar as custas, integralmente.",
      "Daniele, pois além da sua situação financeira, fez um acordo de vultoso valor.",
      "Se de outra forma não for convencionado, o pagamento das custas caberá em partes iguais aos litigantes."
    ],
    "certa": 3,
    "porque": "Custas no acordo trabalhista divididas em partes iguais (CLT · Art. 789).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 79"
  },
  {
    "id": "real-fgv-oab46-q80",
    "leiId": "clt",
    "numero": "770",
    "ref": "CLT · Art. 770",
    "area": "Trabalho",
    "q": "Jonas, executado na Justiça do Trabalho, reclamou com você, na condição de advogado(a), porque um Oficial de Justiça chegou à residência dele, em uma quinta-feira, dia útil, às 5h30, com ordem judicial para penhorar o seu imóvel, sendo certo que o mandado de penhora não continha nenhuma previsão de excepcionalidade. A revolta do executado reside no horário de chegada do Oficial de Justiça à sua residência, o que o obrigou a acordar muito cedo, o mesmo valendo para sua esposa. Sobre os fatos apresentados, considerando o previsto na CLT, assinale a afirmativa correta.",
    "alts": [
      "O procedimento é regular porque a lei não prevê horário para a prática dos atos processuais.",
      "O Oficial de Justiça está equivocado, porque somente poderia realizar o ato processual a partir das 6 horas.",
      "O procedimento é irregular, porque a lei prevê que os atos processuais podem ser feitos a partir das 7 horas.",
      "Se os atos podem ser realizados até mesmo no domingo, mesmo sem a autorização do Juiz, com igual razão pode ser feito durante a semana, às 5h30. Questionário de percepção sobre a prova Este questionário é de preenchimento facultativo pelo examinando. exame. As questões têm como objetivo avaliar a qualidade e a adequação da Assinale suas respostas nos espaços próprios (canto inferior direito) A OAB e a FGV agradecem sua colaboração. 1 Na sua avaliação, o grau de dificuldade dessa prova foi A) muito fácil. B) fácil. C) médio. D) difícil. 2 Quanto à capacidade crítica e interpretativa, em relação ao cenário e ao ordenamento jurídico contemporâneo, essa prova foi A) plenamente satisfatória. B) satisfatória. C) pouco satisfatória. D) insatisfatória. 3 Considerando a extensão da prova em relação ao tempo total, você considera que ela foi A) muito longa. B) longa. C) adequada. D) curta. 4 Os enunciados das questões da prova estavam, em sua maioria, A) claros e de fácil entendimento. B) claros, mas sem objetividade. C) pouco claros e confusos. D) de difícil entendimento. 5 Em relação aos níveis de dificuldade das diferentes áreas (Civil, Penal, Trabalho, Administrativo etc.) você considera que A) todas tinham aproximadamente o mesmo nível. B) algumas estavam mais difíceis do que outras. C) uma ou mais estava(m) bem mais difícil(eis) do que as outras. D) todas apresentavam níveis desiguais. Como se trata de mera pesquisa, não influi no resultado final do prova que você acabou de realizar. da sua folha de respostas. 6 As informações/instruções para a resolução dessa prova foram A) suficientes e adequadas. B) suficientes, mas um tanto excessivas. C) pouco claras e um tanto inadequadas. D) confusas e inadequadas. 7 A dificuldade preponderante que você encontrou para responder às questões dessa prova foi A) o desconhecimento do conteúdo. B) a forma diferente de abordagem do conteúdo. C) a falta de motivação para fazer a prova. D) nenhuma, pois não tive qualquer tipo de dificuldade. 8 Considerando sua preparação para esta prova, você conclui que A) não estudou a maioria dos conteúdos abordados. B) estudou a maioria dos conteúdos abordados, mas não os assimilou suficientemente. C) estudou e assimilou grande parte dos conteúdos abordados. D) estudou e assimilou todos os conteúdos abordados. 9 O tempo gasto para você concluir a prova foi A) menos de três horas. B) entre três e quatro horas. C) entre quatro e cinco horas. D) não consegui terminar. 10 Para você, o layout (formatação e diagramação) dessa prova estava A) muito bom. B) bom. C) regular. D) ruim."
    ],
    "certa": 1,
    "porque": "Atos processuais trabalhistas entre 6h e 20h (CLT · Art. 770).",
    "origem": "real",
    "fonte": "FGV · OAB 46º Exame · Questão 80"
  },
  {
    "id": "real-fgv-oab47-q11",
    "leiId": "constituicao-federal",
    "numero": "96",
    "ref": "CF/88 · Art. 96",
    "area": "Constitucional",
    "q": "O Estado Alfa apresentou um aumento significativo no número de processos judiciais em determinada comarca, o que gerou uma sobrecarga de serviço na única Vara Judiciária existente, com reflexos negativos para os advogados que ali atuavam. Diante dessa situação, o Governador do Estado encaminhou à Assembleia Legislativa um projeto de lei propondo a criação de três novas Varas Judiciárias na referida comarca, sob o argumento de que a ampliação da estrutura do Poder Judiciário é essencial para garantir o acesso à Justiça. O projeto foi aprovado pela Assembleia Legislativa e sancionado pelo Governador, tornandose lei estadual. Um legitimado à deflagração do controle concentrado de constitucionalidade consultou você, como advogado(a), a respeito da conformidade constitucional desse diploma normativo. Em relação à referida lei estadual, assinale a opção que expressa a resposta correta a ser dada.",
    "alts": [
      "Atende aos pressupostos constitucionais, pois o aumento da demanda processual justifica a criação de novas Varas Judiciárias, medida que pode ser proposta pelo chefe do Poder Executivo Estadual.",
      "É válida, desde que o Tribunal de Justiça do Estado Alfa tenha manifestado concordância prévia com o projeto de lei, conditio sine qua non para o seguimento do processo legislativo no âmbito da Assembleia Legislativa de Alfa.",
      "Não observa a disciplina constitucional aplicável ao tema, pois a iniciativa para a criação das novas Varas Judiciárias, nas circunstâncias apresentadas, compete privativamente ao Tribunal de Justiça do Estado Alfa, não ao Governador.",
      "É dissonante do sistema constitucional brasileiro, pois a criação de novas Varas Judiciárias deve ser promovida por iniciativa de parlamentares ou do próprio Poder Judiciário, cabendo ao Poder Legislativo a análise da respectiva proposição."
    ],
    "certa": 2,
    "porque": "Iniciativa privativa do Tribunal de Justiça para criar varas (CF/88 · Art. 96).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 11"
  },
  {
    "id": "real-fgv-oab47-q12",
    "leiId": "constituicao-federal",
    "numero": "35",
    "ref": "CF/88 · Art. 35",
    "area": "Constitucional",
    "q": "A Controladoria-Geral do Estado Beta constatou que o Prefeito do Município Alfa se recusou reiteradamente a aplicar recursos do FUNDEB na manutenção e no desenvolvimento do ensino, desviando-os para outras finalidades, em desacordo com as exigências legais. O Tribunal de Contas Estadual, por sua vez, emitiu parecer reforçando o descumprimento do percentual mínimo constitucionalmente exigido para gastos em educação. Após relatório detalhado, o Governador do Estado Beta decretou a intervenção no Município, determinando a adoção de providências em relação aos atos administrativos irregulares e nomeando um interventor provisório para o setor educacional. O Prefeito do Município Alfa consultou você, como Procurador(a)- Geral desse ente federativo, em relação à compatibilidade da intervenção decretada com a Constituição da República. Quanto à constitucionalidade da medida adotada, considerando o sistema jurídico-constitucional brasileiro, assinale a afirmativa correta.",
    "alts": [
      "A medida é válida, pois o texto constitucional autoriza a decretação espontânea da intervenção pelo Governador de Beta, sem necessidade de autorização judicial ou ação prévia.",
      "A intervenção estadual somente seria possível se, após o ajuizamento de ação civil pública por órgão legitimado, o Poder Judiciário confirmasse o desvio de finalidade na aplicação dos recursos.",
      "A intervenção é constitucional, desde que previamente autorizada pelo Tribunal de Justiça do Estado Beta, pois interfere na autonomia política do ente municipal (Município Alfa) e exige controle jurisdicional.",
      "Trata-se de hipótese de inconstitucionalidade formal, uma vez que qualquer intervenção estadual deve ser previamente submetida ao crivo do Poder Legislativo estadual para assegurar o princípio da separação de Poderes."
    ],
    "certa": 0,
    "porque": "Intervenção estadual por não aplicação de recursos do ensino (CF/88 · Art. 35).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 12"
  },
  {
    "id": "real-fgv-oab47-q13",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Uma sociedade empresária, que atua em setor regulado, procurou seu escritório para esclarecer se normas constantes de determinada lei federal editada em 1985 (Lei nº X/1985), ainda aplicadas por órgãos administrativos, permanecem válidas após a promulgação da Constituição da República de 1988. A sociedade questiona quais critérios devem ser observados para se afirmar que a referida lei foi recepcionada pela nova ordem constitucional. Sobre a recepção das normas da referida lei pré-constitucional, segundo o sistema jurídico-constitucional brasileiro vigente, assinale a afirmativa correta.",
    "alts": [
      "Decorre exclusivamente da compatibilidade formal (inclusive procedimental) das mencionadas normas com a Constituição da República de 1988.",
      "Depende de sua compatibilidade simultânea, tanto formal (inclusive procedimental) quanto material, com as normas da Constituição da República de 1988.",
      "É necessária e automática, já que a compatibilidade formal (inclusive procedimental) e a material somente devem ser aferidas em relação à Constituição anterior.",
      "Deve ser analisada na perspectiva da compatibilidade material, mas não da compatibilidade formal (inclusive procedimental), com a Constituição da República de 1988."
    ],
    "certa": 3,
    "porque": "Recepção de lei anterior exige compatibilidade material com a CF/88 (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 13"
  },
  {
    "id": "real-fgv-oab47-q14",
    "leiId": "constituicao-federal",
    "numero": "62",
    "ref": "CF/88 · Art. 62",
    "area": "Constitucional",
    "q": "O Presidente da República editou medida provisória estabelecendo novas hipóteses de inelegibilidade aplicáveis a candidatos que tenham exercido funções públicas estratégicas nos dois anos anteriores a cada eleição. Parlamentares questionam a validade do ato, alegando vício formal na escolha do instrumento normativo. Na qualidade de advogado(a) consultado sobre o tema, segundo o sistema constitucional brasileiro, assinale a afirmativa correta.",
    "alts": [
      "A validade da providência dependerá exclusivamente do momento da edição do diploma normativo, considerando o calendário eleitoral, sendo irrelevante a natureza do instrumento utilizado.",
      "O ato normativo editado é compatível com a Constituição da República, desde que observados os pressupostos de relevância e urgência, assegurada a sua apreciação pelo Congresso Nacional.",
      "O instrumento adotado revela-se formalmente inadequado, pois a Constituição impede a utilização dessa espécie normativa para disciplinar certas matérias, entre as quais aquela indicada na narrativa.",
      "O diploma mencionado não poderá subsistir no ordenamento jurídico, ainda que seja posteriormente aprovado pelo Poder Legislativo, pois as hipóteses de inelegibilidade estão previstas de maneira exauriente na ordem constitucional."
    ],
    "certa": 2,
    "porque": "Medida provisória não pode tratar de direitos políticos e inelegibilidade (CF/88 · Art. 62).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 14"
  },
  {
    "id": "real-fgv-oab47-q15",
    "leiId": "constituicao-federal",
    "numero": "22",
    "ref": "CF/88 · Art. 22",
    "area": "Constitucional",
    "q": "O Município Alfa editou a Lei nº X, instituindo o Programa Municipal de Proteção dos Direitos Humanos e Promoção da Segurança Urbana. Entre as medidas previstas, foi estabelecido que poderiam ser declarados de utilidade pública, para fins de desapropriação, os imóveis urbanos nos quais fossem praticados atos ilícitos com violência contra a pessoa, acrescentando que a indenização ao proprietário somente seria paga após o trânsito em julgado da respectiva ação judicial. Após ter o seu imóvel declarado de utilidade pública com base na Lei nº X, um proprietário procurou você, como advogado(a), para avaliar a sua validade em face da Constituição da República. Assinale a opção que expressa, corretamente, a orientação jurídica dada.",
    "alts": [
      "A disciplina legal não poderá subsistir, pois a desapropriação exige indenização prévia, embora a matéria possa ser disciplinada pelo Município em razão do interesse predominantemente local na promoção da segurança urbana.",
      "A validade da disciplina legal dependerá da demonstração, no caso concreto, de que o imóvel era utilizado de forma reiterada para a prática dos ilícitos mencionados na lei municipal, justificando a adoção da medida expropriatória.",
      "A Lei nº X não se harmoniza com a Constituição da República, pois a matéria tratada insere-se na competência legislativa privativa da União, e o regime indenizatório previsto é incompatível com as garantias constitucionais da desapropriação.",
      "A Lei nº X está em harmonia com a Constituição da República, pois a proteção dos direitos humanos e o enfrentamento da violência urbana autorizam um tratamento jurídico diferenciado para os imóveis utilizados na prática dos ilícitos descritos no enunciado."
    ],
    "certa": 2,
    "porque": "Competência legislativa privativa da União (CF/88 · Art. 22).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 15"
  },
  {
    "id": "real-fgv-oab47-q16",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Antônio Silva, anos após adquirir a nacionalidade brasileira por naturalização, teve sua extradição requerida por Estado estrangeiro, em razão da suposta prática de crime comum cometido antes da conclusão do processo de naturalização. Ao ser cientificado do pedido, procurou você, como advogado(a), sustentando que, por ostentar a condição de brasileiro, não poderia ser entregue ao Estado requerente. Assinale a opção que expressa, corretamente, a orientação jurídica dada.",
    "alts": [
      "O pedido poderá ser admitido, pois a Constituição da República autoriza a extradição do brasileiro naturalizado na situação concreta apresentada.",
      "O pedido não poderá ser acolhido, pois a aquisição da nacionalidade brasileira impede a extradição por fatos praticados em momento anterior à naturalização.",
      "A extradição somente poderá ser admitida se ficar demonstrado que o fato imputado corresponde ao tráfico ilícito de substâncias entorpecentes ou drogas afins.",
      "A extradição dependerá da demonstração da gravidade da infração penal atribuída ao naturalizado, sendo irrelevante o momento em que ocorreu a sua naturalização."
    ],
    "certa": 0,
    "porque": "Extradição de brasileiro naturalizado por crime anterior à naturalização (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 16"
  },
  {
    "id": "real-fgv-oab47-q22",
    "leiId": "lindb",
    "numero": "7",
    "ref": "LINDB · Art. 7º",
    "area": "Civil",
    "q": "A Lei de Introdução às Normas do Direito Brasileiro é fundamental para o entendimento e a aplicação do Direito Internacional Privado no Brasil. Entre as suas normas estão aquelas que regulam os conflitos de lei no espaço. Sendo assim, com base no direito positivo brasileiro, assinale a afirmativa correta.",
    "alts": [
      "A prova de fatos ocorridos no estrangeiro, em processo que tramita no Brasil, se rege sempre pela lei brasileira, não importa onde ocorram.",
      "No inventário judicial, o Juiz brasileiro deve obedecer à lei de nacionalidade do defunto, sendo desimportante o local de sua residência.",
      "O regime de bens, legal ou convencional, obedece à lei do país em que os nubentes tiverem domicílio, e, se este for diverso, à do primeiro domicílio conjugal.",
      "A autoridade judiciária brasileira é competente para conhecer as ações relativas a imóveis situados no Brasil, salvo se um dos proprietários for estrangeiro."
    ],
    "certa": 2,
    "porque": "Regime de bens obedece à lei do domicílio dos nubentes (LINDB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 22"
  },
  {
    "id": "real-fgv-oab47-q24",
    "leiId": "constituicao-federal",
    "numero": "168",
    "ref": "CF/88 · Art. 168",
    "area": "Tributário",
    "q": "Determinado Tribunal Regional do Trabalho (TRT), ao fim de um determinado exercício financeiro, constatou que, em 31 de dezembro, ainda havia saldo financeiro orçamentário em seu caixa que não chegou a ser utilizado. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "Caso o TRT retenha tal saldo financeiro, tais valores não poderão ser deduzidos das primeiras parcelas duodecimais do exercício seguinte.",
      "Por estar vinculado ao Supremo Tribunal Federal (STF) como órgão de cúpula do Poder Judiciário, esse TRT deverá restituir esse saldo ao caixa único do STF.",
      "O TRT deverá restituir esse saldo ao caixa único do Tesouro da União ou esse valor de saldo será deduzido das primeiras parcelas duodecimais do exercício seguinte.",
      "A existência de saldo financeiro desse TRT ao final do ano configura má gestão do erário, devendo aquele que lhe deu causa ser punido criminal e administrativamente."
    ],
    "certa": 2,
    "porque": "Duodécimos e saldo orçamentário do Judiciário ao fim do exercício (CF/88 · Art. 168).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 24"
  },
  {
    "id": "real-fgv-oab47-q25",
    "leiId": "constituicao-federal",
    "numero": "155",
    "ref": "CF/88 · Art. 155",
    "area": "Tributário",
    "q": "José, residente e domiciliado em Belo Horizonte, MG, pretende doar para Mário, seu único filho maior, residente e domiciliado em Vitória, ES, um imóvel de sua propriedade, situado no Município de Salvador, capital do Estado da Bahia. Sobre a hipótese apresentada, assinale a opção que indica o ente federado ao qual é devido o Imposto sobre a Transmissão Causa Mortis e Doação (ITCMD) incidente nessa transmissão por doação.",
    "alts": [
      "O Estado do Espírito Santo, em que o donatário Mário é residente e domiciliado.",
      "O Estado da Bahia, por competir ao Estado da situação do bem imóvel a ser doado.",
      "O Estado de Minas Gerais, por competir ao Estado em que José, o doador, é residente e domiciliado.",
      "O Município de Salvador, por ser um tributo de competência do Município onde se localiza o imóvel."
    ],
    "certa": 1,
    "porque": "ITCMD de imóvel compete ao Estado da situação do bem (CF/88 · Art. 155).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 25"
  },
  {
    "id": "real-fgv-oab47-q26",
    "leiId": "constituicao-federal",
    "numero": "156",
    "ref": "CF/88 · Art. 156",
    "area": "Tributário",
    "q": "Marcelo foi convidado a integrar os quadros sociais da sociedade empresária XYZ S.A., uma sociedade anônima brasileira de capital fechado, que atua no ramo de comércio de roupas e tem como atuais sócios, Eduardo e Marcos. O capital social foi aumentado, gerando novas ações que serão subscritas por Marcelo, para que assuma a condição de sócio. A título de pagamento para a subscrição de tais ações, Marcelo transferiu um imóvel de sua propriedade em integralização de capital, em troca recebendo uma determinada quantidade de ações da sociedade empresária. Ciente de que o valor de mercado do imóvel corresponde exatamente ao valor das ações subscritas, sobre a tributação dessa operação, assinale a afirmativa correta.",
    "alts": [
      "Incidirá sobre a aquisição das ações o imposto sobre operações de crédito, câmbio e seguro, ou relativas a títulos ou valores mobiliários (IOF).",
      "A transferência de propriedade do imóvel de Marcelo para a sociedade empresária, para fins de integralização de capital social, não é uma operação tributável.",
      "A integralização de capital social por meio de um bem imóvel equipara-se a uma doação e deverá incidir o Imposto sobre Transmissão Causa Mortis e Doações de Bens e Direitos (ITCMD).",
      "O Imposto sobre a Transmissão de Bens Imóveis (ITBI), incidente na transferência de propriedade do imóvel entre Marcelo e a sociedade empresária XYZ S.A., em troca das novas ações, é devido ao município do domicílio de Marcelo."
    ],
    "certa": 1,
    "porque": "Imunidade de ITBI na integralização de capital social (CF/88 · Art. 156).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 26"
  },
  {
    "id": "real-fgv-oab47-q27",
    "leiId": "constituicao-federal",
    "numero": "151",
    "ref": "CF/88 · Art. 151",
    "area": "Tributário",
    "q": "Em razão de grave calamidade pública causada por fortes enchentes no território do Município Alfa no final de 2024, a União transferiu a tal Município, devidamente autorizada por lei específica, vultosos recursos para combater os efeitos da calamidade natural. De modo a também aliviar a pressão tributária sobre os cidadãos dessa municipalidade, lei ordinária federal, publicada em 29/12/2024, previu também a isenção de Imposto sobre a Propriedade Predial e Territorial Urbana (IPTU) nesse Município, durante todo o ano de 2025. Sabendo-se que o fato gerador do IPTU, nesse Município, ocorre em 1º de janeiro de cada ano, assinale a afirmativa correta.",
    "alts": [
      "Tal isenção, ainda que concedida por razões humanitárias, viola a autonomia tributária municipal, por ter sido concedida pela União.",
      "Por configurar lei de isenção mais benéfica ao contribuinte, seu efeito de impedir a cobrança do IPTU poderá ser produzido imediatamente.",
      "Tal lei, embora constitucional, não poderá produzir seus efeitos em 1º de janeiro de 2025, sob pena de violação à anterioridade tributária nonagesimal.",
      "Tratando-se de estado de calamidade pública, existe autorização constitucional para que o Congresso Nacional, com sanção do Presidente da República, conceda esse tipo de isenção."
    ],
    "certa": 0,
    "porque": "Vedada isenção heterônoma de tributo de outro ente (CF/88 · Art. 151).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 27"
  },
  {
    "id": "real-fgv-oab47-q28",
    "leiId": "ctn",
    "numero": "7",
    "ref": "CTN · Art. 7º",
    "area": "Tributário",
    "q": "O Estado Beta promulgou uma lei estadual ordinária que autoriza os seus Municípios a firmarem um convênio para que o próprio Estado Beta exerça as funções de arrecadar e fiscalizar o IPTU em todo o território municipal. A lei estadual também prevê que, nos termos do convênio, seja possível delegar ao Estado Beta a função de cobrança extrajudicial e judicial do IPTU. O Município Alfa aderiu à previsão legislativa por meio de convênio com o Estado Beta, e este passou a notificar os contribuintes e lavrar autos de infração para a cobrança do IPTU no território do Município Alfa. Quando ocorria inadimplemento, o Estado Beta, por meio de sua Procuradoria, promovia a competente Ação de Execução Fiscal. Alguns contribuintes autuados questionam a legalidade da fiscalização e da cobrança feita pelo Estado Beta, alegando que a competência tributária municipal é indelegável. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "Poderia ser delegada ao Estado Beta a atribuição de fiscalização desse tributo municipal, mas não a de sua cobrança judicial por meio da Procuradoria do Estado Beta.",
      "A lei ordinária estadual poderia deferir ao Estado Beta, via convênio, a atribuição de fiscalização do IPTU municipal, bem como a de cobrança extrajudicial ou judicial do tributo.",
      "A fiscalização e cobrança de tal tributo não é legal por ausência de previsão em lei complementar de caráter nacional, que autorize a delegação, não sendo suficiente a mera lei ordinária estadual.",
      "A fiscalização realizada pelo Estado Beta é ilegal, pois a competência tributária para instituir e fiscalizar tal tributo é exclusiva do Município Alfa, não podendo ser delegada a qualquer outro ente federativo."
    ],
    "certa": 1,
    "porque": "Delegação de fiscalização e cobrança por convênio (CTN · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 28"
  },
  {
    "id": "real-fgv-oab47-q29",
    "leiId": "ctn",
    "numero": "206",
    "ref": "CTN · Art. 206",
    "area": "Tributário",
    "q": "A sociedade empresária Equipamentos Ltda. precisa participar de uma licitação pública e, para isso, deve apresentar certidão de regularidade fiscal municipal. Ao solicitar o documento na Prefeitura, o contador da sociedade empresária foi comunicado que existe um débito de IPTU do exercício de 2026 ainda não vencido (vencimento em 30 dias) e outro débito de taxa municipal, que está com a exigibilidade suspensa por força de liminar em mandado de segurança. O servidor público da Prefeitura informou que, por existirem débitos tributários em aberto, só pode emitir uma certidão positiva, o que impedirá a sociedade empresária de participar da licitação. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "A certidão negativa a ser emitida deverá conter apenas os débitos não vencidos, excluindo-se os débitos com exigibilidade suspensa, que devem constar como positivos.",
      "A Prefeitura está correta ao emitir uma certidão positiva, pois se exige a efetiva quitação de todos os tributos para a expedição de certidão negativa ou positiva com efeitos de negativa.",
      "A sociedade empresária poderá obter certidão negativa apenas em relação ao débito com exigibilidade suspensa, mas o débito de IPTU não vencido impede a emissão de certidão negativa.",
      "A sociedade empresária não faz jus a uma certidão negativa, pois existem débitos tributários relacionados a ela, mas poderá obter uma certidão positiva com efeitos de negativa."
    ],
    "certa": 3,
    "porque": "Certidão positiva com efeitos de negativa (CTN · Art. 206).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 29"
  },
  {
    "id": "real-fgv-oab47-q30",
    "leiId": "processo-adm",
    "numero": "49",
    "ref": "Lei 9.784/1999 · Art. 49",
    "area": "Administrativo",
    "q": "A sociedade empresária Esperança formulou dois pedidos perante a Administração Pública. Um deles corresponde ao deferimento de um ato administrativo simples vinculado, para o qual preenche os respectivos requisitos previstos em lei. O outro diz respeito a um ato administrativo simples discricionário, em relação ao qual houve a apresentação da documentação pertinente, para fins de apreciação. Ocorre que a Administração Pública está inerte em relação aos aludidos pleitos há mais de dois anos, razão pela qual você, como advogado(a), foi contratado(a) para adotar as medidas pertinentes em juízo, com o objetivo de defender os interesses da mencionada pessoa jurídica. Assinale a opção que indica a conduta que você, corretamente, deve adotar.",
    "alts": [
      "As ações ajuizadas devem, em ambos os casos, pleitear apenas o reconhecimento da omissão administrativa, com a determinação para que haja o pronunciamento da autoridade competente, considerando que em nenhuma das hipóteses o Judiciário poderá reconhecer o direito subjetivo ao ato pretendido sem violar o princípio da separação de Poderes.",
      "Somente deve ser ajuizada ação com o objetivo de obter reconhecimento da omissão administrativa, com a determinação para que haja o pronunciamento da autoridade competente em relação ao ato vinculado, na medida em que os atos discricionários não podem ser submetidos ao controle jurisdicional, em razão do princípio da separação de Poderes.",
      "Deve ser ajuizada ação para obter o reconhecimento da omissão administrativa, com a determinação para que haja o pronunciamento da autoridade competente, no que concerne ao ato discricionário, e para o reconhecimento do direito subjetivo à obtenção do ato vinculado, providência, nesse último caso, que não viola o princípio da separação de Poderes.",
      "Nas duas situações, deve ser ajuizada ação para obter o deferimento do ato, pois o preenchimento dos requisitos previstos em lei para o ato vinculado e a apresentação da documentação pertinente para o ato discricionário ensejam o direito subjetivo à obtenção de ambas as providências pelo Judiciário, sem que haja a violação ao princípio da separação de Poderes."
    ],
    "certa": 2,
    "porque": "Prazo para decisão em processo administrativo (Lei 9.784/1999 · Art. 49).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 30"
  },
  {
    "id": "real-fgv-oab47-q31",
    "leiId": "processo-adm",
    "numero": "13",
    "ref": "Lei 9.784/1999 · Art. 13",
    "area": "Administrativo",
    "q": "Após obter a manifestação desfavorável em um processo administrativo em âmbito federal, Matheus interpôs, tempestivamente, o recurso cabível em face da decisão. Durante a tramitação do processo em grau recursal, o administrado percebeu que João da Silva, autoridade administrativa competente, delegou a decisão do recurso por ele interposto a Guilherme, agente público sem qualquer relação de hierarquia, com o argumento de que o último teria mais expertise na matéria discutida nos autos. Preocupado com eventuais reflexos da delegação realizada, Matheus procurou você para, na qualidade de advogado(a), prestar-lhe a adequada consultoria jurídica. Considerando a Lei nº 9.784/1999, que versa sobre o processo administrativo em âmbito federal, assinale a afirmativa que apresenta corretamente a sua orientação.",
    "alts": [
      "Caso haja a anuência expressa de Guilherme, a delegação efetivada por João da Silva se compatibilizará com a ordem jurídica.",
      "A decisão de recurso administrativo não pode ser objeto de delegação, de forma que João da Silva agiu em contrariedade à legislação.",
      "Como Guilherme tem mais expertise na matéria discutida nos autos, seria cabível a avocação de competência, e não o ato de delegação.",
      "João da Silva poderia ter delegado a decisão do recurso administrativo a Guilherme, que dispõe de mais expertise na matéria discutida, de forma a prestigiar o princípio da eficiência na Administração Pública."
    ],
    "certa": 1,
    "porque": "Decisão de recurso administrativo não pode ser delegada (Lei 9.784/1999 · Art. 13).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 31"
  },
  {
    "id": "real-fgv-oab47-q33",
    "leiId": "licitacoes",
    "numero": "74",
    "ref": "Lei 14.133/2021 · Art. 74",
    "area": "Administrativo",
    "q": "A autoridade competente do pequeno Município Alfa entrou em contato com o empresário exclusivo da cantora Lúcia, consagrada tanto pela crítica especializada quanto pela opinião pública, com a intenção de contratá-la para realizar uma apresentação no show de celebração do aniversário do referido ente federativo, festa que é bastante famosa na localidade, atraindo muitos turistas. Em razão disso, o empresário de Lúcia buscou sua assessoria jurídica, para obter esclarecimentos acerca da viabilidade da contratação almejada sem a realização de licitação, salientando que o cachê da cantora é de R$ 200.000,00. Sobre o caso narrado, à luz do disposto na Lei nº 14.133/2021, assinale a afirmativa correta.",
    "alts": [
      "A licitação é dispensável para a contratação de Lúcia, considerando o valor do cachê que será por ela cobrado na situação descrita.",
      "A validade da contratação de Lúcia pelo Município Alfa depende da realização de licitação na modalidade diálogo competitivo.",
      "A contratação de Lúcia caracteriza hipótese de inexigibilidade de licitação, em decorrência da inviabilidade de competição em tais circunstâncias.",
      "O Município Alfa apenas poderia realizar a contratação direta de Lúcia, mediante dispensa de licitação, após a apresentação de três orçamentos de artistas de mesma envergadura."
    ],
    "certa": 2,
    "porque": "Inexigibilidade para artista consagrado pela crítica ou opinião pública (Lei 14.133/2021 · Art. 74).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 33"
  },
  {
    "id": "real-fgv-oab47-q35",
    "leiId": "constituicao-federal",
    "numero": "225",
    "ref": "CF/88 · Art. 225",
    "area": "Administrativo",
    "q": "O Estado Ômega editou uma lei para dispensar a realização de estudo prévio de impacto ambiental para determinada atividade empresarial, sendo certo que a Resolução Conama nº 237/1997 considera tal atividade como potencialmente lesiva ao meio ambiente, de modo que seria necessária a realização do mencionado estudo no âmbito dessa última norma. A sociedade empresária Cautelosa, que se dedica ao exercício dessa atividade, consultou você, como advogado(a), acerca da constitucionalidade da dispensa instituída pela lei estadual. Diante dessa situação hipotética, sobre a lei editada pelo Estado Ômega, assinale a afirmativa correta.",
    "alts": [
      "É constitucional, pois compete privativamente aos estados legislar sobre estudo prévio de impacto ambiental.",
      "É inconstitucional, na medida em que as normas editadas pelo Conama são hierarquicamente superiores às leis estaduais.",
      "É inconstitucional, pois os estados não têm competência para dispensar a realização de estudo de impacto ambiental na situação descrita.",
      "É constitucional, considerando que a lei estadual deve prevalecer sobre os atos normativos editados por órgãos administrativos, tais como o Conama."
    ],
    "certa": 2,
    "porque": "Estudo prévio de impacto ambiental não pode ser dispensado por lei estadual (CF/88 · Art. 225).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 35"
  },
  {
    "id": "real-fgv-oab47-q37",
    "leiId": "codigo-civil",
    "numero": "1696",
    "ref": "CC · Art. 1696",
    "area": "Civil",
    "q": "Joana, criança, foi abandonada pelo pai, que nunca prestou qualquer assistência financeira. Sua mãe, apesar de trabalhar, não consegue prover sozinha as necessidades básicas da filha. Diante dessa situação, a mãe de Joana ingressou com uma ação contra os avós paternos, requerendo o pagamento de pensão alimentícia, uma vez que o pai está em local incerto e não sabido. Citados na ação, os avós paternos consultaram você, como advogado(a), alegando que eles não têm qualquer obrigação de prestar alimentos e que cabe à mãe localizar o genitor para que ele arque com as despesas. Diante da situação e da legislação vigente, assinale a opção que indica, corretamente, a orientação jurídica que você prestou.",
    "alts": [
      "Os avós paternos só poderão ser responsabilizados pelo pagamento de alimentos a Joana se houver a suspensão do poder familiar do genitor.",
      "A mãe de Joana deve apresentar sentença declaratória de ausência do genitor, como requisito indispensável para a determinação da obrigação dos avós.",
      "Os avós paternos têm a obrigação de prestar alimentos à Joana, sendo a responsabilidade subsidiária à do pai, que está em local desconhecido e sem possibilidade de ser localizado.",
      "Como a obrigação dos avós é subsidiária e excepcional, eventual dever de prestar alimentos à neta só será devido após sentença judicial transitada em julgado determinando essa obrigação."
    ],
    "certa": 2,
    "porque": "Alimentos dos avós são subsidiários aos dos pais (CC · Art. 1696).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 37"
  },
  {
    "id": "real-fgv-oab47-q38",
    "leiId": "codigo-civil",
    "numero": "932",
    "ref": "CC · Art. 932",
    "area": "Civil",
    "q": "Em um domingo à tarde, o porteiro do Condomínio Residencial Tempo de Verão, localizado no município de João Pessoa, PB, ausentou-se da portaria durante o seu horário de trabalho por aproximadamente 60 minutos, sem qualquer autorização ou justificativa. Durante esse período, um indivíduo teve acesso ao edifício e furtou diversos bens do apartamento da moradora Mary Cassatt. A investigação revelou que o porteiro deixou o posto para tratar de assuntos pessoais nas imediações, em claro descumprimento de suas obrigações contratuais e das normas internas do condomínio. Mary ajuizou ação de indenização por danos materiais contra o condomínio, alegando falha na prestação do serviço de vigilância. Em sua defesa, o condomínio sustentou que não poderia ser responsabilizado, pois o empregado teria agido dolosa e unilateralmente, em desobediência às instruções da administração. Sobre a hipótese narrada, com base no Código Civil brasileiro, assinale a afirmativa correta.",
    "alts": [
      "O condomínio responde objetivamente pelos atos ilícitos praticados por seus empregados no exercício da função, ainda que tenha havido descumprimento de normas internas.",
      "O condomínio responde subjetivamente pelos atos de seus colaboradores, sendo necessário que Mary comprove a culpa da administração para obter êxito.",
      "A responsabilidade do condomínio é excluída diante da culpa exclusiva do porteiro, visto que sua conduta não guarda nexo funcional com a atividade desempenhada.",
      "A responsabilidade recai exclusivamente sobre o porteiro, pois agiu dolosamente, contrariando normas internas expressas e ordens do síndico."
    ],
    "certa": 0,
    "porque": "Responsabilidade objetiva por atos de empregados (CC · Art. 932).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 38"
  },
  {
    "id": "real-fgv-oab47-q39",
    "leiId": "codigo-civil",
    "numero": "1228",
    "ref": "CC · Art. 1228",
    "area": "Civil",
    "q": "A sociedade empresária XYZ Comércio S.A. ajuizou ação reivindicatória em face de uma comunidade formada por cerca de 80 famílias que, há aproximadamente 8 anos, ocupa uma área urbana de grande extensão de sua propriedade, regularmente registrada no cartório de imóveis. No curso do processo, restou comprovado que a ocupação se deu de forma contínua, pacífica e de boa-fé, tendo os possuidores realizado diversas benfeitorias, inclusive a construção de moradias, a instalação de rede informal de abastecimento de água e a organização de atividades econômicas locais. O laudo pericial indicou que a área passou a desempenhar relevante função social, atendendo a interesses econômicos e sociais expressivos. Considerando o disposto no Código Civil brasileiro, assinale a afirmativa correta.",
    "alts": [
      "O pedido reivindicatório da sociedade empresária XYZ deve ser julgado procedente, assegurado o direito de retenção pelas benfeitorias necessárias e úteis.",
      "Comprovada a titularidade da sociedade empresária XYZ, o pedido reivindicatório deve ser julgado procedente, sendo irrelevante a consolidação fática da posse.",
      "A perda da propriedade com fundamento na função social depende de prévia desapropriação pelo Poder Executivo, não podendo ser declarada em ação reivindicatória.",
      "O Juiz poderá privar a sociedade empresária XYZ da propriedade do bem, mediante justa indenização, valendo a sentença, após o pagamento, como título para registro em nome dos possuidores."
    ],
    "certa": 3,
    "porque": "Desapropriação judicial por posse-trabalho de extensa área (CC · Art. 1228).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 39"
  },
  {
    "id": "real-fgv-oab47-q41",
    "leiId": "codigo-civil",
    "numero": "20",
    "ref": "CC · Art. 20",
    "area": "Civil",
    "q": "Carla, atriz iniciante, participou de uma campanha publicitária para determinada marca de roupas, autorizando expressamente o uso de sua imagem em redes sociais da contratante por seis meses. Encerrado o prazo contratual, a imagem de Carla continuou sendo utilizada em novas campanhas publicitárias, inclusive vinculando sua fotografia a produtos que não existiam à época da autorização inicial. Ao tomar conhecimento, Carla procurou assessoria jurídica especializada para orientá-la sobre a possibilidade de exigir a cessação da utilização de sua imagem, bem como a reparação pelos danos suportados. Assinale a opção que apresenta, à luz do Código Civil e da jurisprudência consolidada do Superior Tribunal de Justiça, a orientação jurídica correta.",
    "alts": [
      "A utilização da imagem de Carla após o prazo inicialmente autorizado é lícita, pois a autorização para uso de imagem possui natureza irretratável.",
      "A utilização da imagem após o prazo contratual apenas gera responsabilidade civil se Carla comprovar prejuízo econômico. direto decorrente da divulgação",
      "A utilização da imagem após o prazo autorizado não configura ilícito, pois a empresa possui direito de exploração econômica da campanha publicitária produzida.",
      "A utilização da imagem de Carla após o término da autorização constitui violação a direito da personalidade, sendo cabível a cessação da divulgação e eventual indenização por danos."
    ],
    "certa": 3,
    "porque": "Uso de imagem após o prazo autorizado viola direito da personalidade (CC · Art. 20).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 41"
  },
  {
    "id": "real-fgv-oab47-q42",
    "leiId": "codigo-civil",
    "numero": "1593",
    "ref": "CC · Art. 1593",
    "area": "Civil",
    "q": "Carolina nasceu durante o casamento de Márcia, sua mãe, com Paulo, que a registrou como filha e exerceu, por mais de 20 anos, todas as funções inerentes à paternidade, mantendo com ela sólida relação socioafetiva. Anos depois, Carolina descobriu sua origem biológica e ajuizou ação de investigação de paternidade em face de Roberto, que reconheceu espontaneamente ser seu pai biológico. No curso do processo, ficou demonstrado que Carolina sempre preservou fortes vínculos afetivos com Paulo e manifestou expressamente o desejo de manter o vínculo jurídico já existente, ao mesmo tempo que pretendia ver reconhecida sua ascendência biológica. Após o reconhecimento judicial da paternidade biológica, Roberto sustentou que o vínculo de filiação anteriormente existente com Paulo deveria ser automaticamente desconstituído, afirmando ser juridicamente impossível a coexistência de duas paternidades. Paulo, por sua vez, requereu a manutenção do vínculo socioafetivo já consolidado. Sobre o caso hipotético narrado, à luz da Constituição Federal, do Código Civil e da jurisprudência do Supremo Tribunal Federal, assinale a afirmativa correta.",
    "alts": [
      "O reconhecimento da paternidade biológica não impede a manutenção da paternidade socioafetiva anteriormente constituída, sendo possível a coexistência de ambos os vínculos jurídicos de filiação, com a produção dos respectivos efeitos pessoais e patrimoniais.",
      "O reconhecimento da paternidade biológica impede a desconstituição do vínculo socioafetivo apenas para fins de alimentos e convivência familiar, permanecendo vedada a produção de efeitos sucessórios em relação ao pai socioafetivo.",
      "O reconhecimento da paternidade biológica somente poderá coexistir com a paternidade socioafetiva se houver concordância expressa dos dois pais, por se tratar de situação excepcional que depende da manifestação de vontade de todos os envolvidos.",
      "O reconhecimento da paternidade biológica torna incompatível a manutenção da paternidade socioafetiva anteriormente estabelecida, devendo prevalecer o vínculo biológico, por constituir a verdadeira origem da filiação."
    ],
    "certa": 0,
    "porque": "Parentesco e coexistência de filiação biológica e socioafetiva (CC · Art. 1593).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 42"
  },
  {
    "id": "real-fgv-oab47-q43",
    "leiId": "eca",
    "numero": "19",
    "ref": "ECA · Art. 19",
    "area": "Infância",
    "q": "Herminda, 30 anos, foi presa em flagrante pela prática do crime de homicídio descrito no Art. 121 do Código Penal. De acordo com o inquérito, Herminda planejou e executou a morte de sua vizinha, antiga desafeta, por meros problemas de convivência. No momento da prisão, policiais militares perceberam que o filho de Herminda, Gabriel, de 9 anos, estava em casa sozinho. Foi verificado que Gabriel não tinha com quem ficar, já que o pai é desconhecido e sua única referência é a mãe, agora presa. Os policiais acionaram o Conselho Tutelar que, regularmente, aplicou a medida protetiva de acolhimento institucional à criança, com posterior comunicado ao Juízo da Infância responsável. Em audiência de custódia, a prisão de Herminda foi convertida em preventiva e ela foi levada ao presídio feminino mais próximo de sua residência. Passados dois meses, Gabriel, ainda acolhido, manifestou reiteradamente a vontade de ter contato com sua mãe, mas a entidade responsável pelo acolhimento não sabe como proceder no caso concreto. Assim, Fábio, dirigente da entidade, procurou você, como advogado(a), para que lhe preste assessoria jurídica, especificamente, para esse caso. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "Considerando a gravidade do crime cometido, bem como a prisão preventiva decretada, Gabriel não poderá ter contato com sua genitora.",
      "É preciso ingressar com pedido de alvará judicial ao Juízo Criminal competente para o julgamento de Herminda, para que este autorize a visita de Gabriel à sua mãe.",
      "É preciso ingressar com pedido de alvará judicial ao Juízo da Infância para que a entidade responsável pelo acolhimento institucional promova a visita de Gabriel à sua mãe, que está privada de liberdade.",
      "É garantida a convivência da criança com a mãe privada de liberdade, por meio de visitas periódicas promovidas pela entidade responsável pelo acolhimento institucional, independentemente de autorização judicial."
    ],
    "certa": 3,
    "porque": "Convivência da criança com a mãe privada de liberdade (ECA · Art. 19).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 43"
  },
  {
    "id": "real-fgv-oab47-q44",
    "leiId": "eca",
    "numero": "116",
    "ref": "ECA · Art. 116",
    "area": "Infância",
    "q": "Ricardo, de 14 anos, foi apreendido em flagrante, logo após subtrair três peças de picanha e duas de alcatra bovina de um supermercado. Instaurado o procedimento de apuração de ato infracional, que transcorreu regularmente, as testemunhas confirmaram os fatos e Ricardo confessou a subtração. Em sentença, o Juízo da Infância decidiu que os fatos estavam comprovados e aplicou a medida socioeducativa de obrigação de reparar o dano. Foi estipulada, de acordo com o valor de mercado e o peso dos alimentos, a quantia de R$ 500,00 para o ressarcimento do dano causado. Todavia, como Ricardo não conseguiu honrar com o valor fixado judicialmente, tanto ele quanto seus responsáveis procuraram você, como advogado(a), para ter sua assistência jurídica. Sobre a situação narrada, assinale a afirmativa correta.",
    "alts": [
      "A impossibilidade de pagamento faz com que a medida se converta em internação.",
      "Diante da manifesta impossibilidade de pagamento, a medida de obrigação de reparar o dano pode ser substituída por outra adequada.",
      "A impossibilidade de pagamento, devidamente comprovada, leva à extinção do processo, já que a medida é educativa e não punitiva.",
      "A impossibilidade de pagamento acarreta a suspensão do processo até os 21 anos de Ricardo, mas, caso haja melhora na condição financeira, o valor deve ser honrado."
    ],
    "certa": 1,
    "porque": "Obrigação de reparar o dano pode ser substituída se impossível pagar (ECA · Art. 116).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 44"
  },
  {
    "id": "real-fgv-oab47-q45",
    "leiId": "cdc",
    "numero": "4",
    "ref": "CDC · Art. 4º",
    "area": "Consumidor",
    "q": "A Associação dos Hotéis do Litoral ofereceu um serviço por meio do qual, pagando 24 parcelas mensais de R$ 250,00, após dois anos, o consumidor ganharia sete diárias para aproveitar em quaisquer dos hotéis associados. Marina aderiu ao serviço. Porém, por esquecimento, deixou de pagar a 24ª parcela, apesar de ter realizado, pontualmente, o pagamento de todas as demais. Ao entrar em contato com a associação para oferecer o pagamento da parcela em aberto e solicitar as reservas, foi informada de que havia perdido o direito às diárias, e que o contrato estava considerado resolvido, ante o não pagamento da última parcela. Sobre o caso narrado, segundo os princípios aplicáveis ao Direito do Consumidor, assinale a afirmativa correta.",
    "alts": [
      "Com base no princípio da boa-fé objetiva e na teoria do adimplemento substancial, Marina pode insistir na manutenção do direito às diárias.",
      "Com base no princípio da vulnerabilidade do consumidor e na vedação do enriquecimento sem causa, resta a Marina apenas pedir o reembolso das parcelas pagas.",
      "Com base no princípio da informação e na vedação do enriquecimento sem causa, resta a Marina apenas pedir que a regra passe a ser divulgada com mais clareza.",
      "Com base no princípio da informação e na vedação do enriquecimento sem causa, resta a Marina pedir que a regra passe a ser divulgada com mais clareza, bem como pedir o reembolso das parcelas pagas."
    ],
    "certa": 0,
    "porque": "Boa-fé objetiva e adimplemento substancial nas relações de consumo (CDC · Art. 4º).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 45"
  },
  {
    "id": "real-fgv-oab47-q46",
    "leiId": "cdc",
    "numero": "19",
    "ref": "CDC · Art. 19",
    "area": "Consumidor",
    "q": "Ana encomendou 2 litros de sorvete de cupuaçu para o seu almoço de aniversário diretamente da fábrica de sorvete Gelado Ltda. Ao receber a encomenda, percebeu que o pote estava leve e, ao questionar o entregador, esse lhe disse que o sabor estava sendo muito pedido e, àquela hora, só restava pouco mais de 1 (um) litro no estoque, razão pela qual estava autorizado a abater o preço. Ana informou que o problema não era o preço, mas sim a quantidade de sobremesa para os convidados. Assistindo ao diálogo, Rita, advogada, ofereceu auxílio jurídico para Ana, que insistia nos 2 litros de sorvete. Diante disso, quanto à orientação a ser prestada por Rita, assinale a afirmativa correta.",
    "alts": [
      "Ana deve permitir que o fabricante apresente outra forma de solução para o problema.",
      "Ana deve aceitar o abatimento do preço, ante a opção exercida pelo preposto do fabricante.",
      "Ana deve ficar com o pote entregue e nada pagar, ante a alegação de que não há mais o produto.",
      "Ana deve optar entre abater o preço, pedir a complementação ou a substituição do produto ou, ainda, o desfazimento da compra."
    ],
    "certa": 3,
    "porque": "Vício de quantidade: abatimento, complementação, substituição ou desfazimento (CDC · Art. 19).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 46"
  },
  {
    "id": "real-fgv-oab47-q48",
    "leiId": "codigo-civil",
    "numero": "982",
    "ref": "CC · Art. 982",
    "area": "Empresarial",
    "q": "Inês Cabedelo e mais cinco amigos, todos analistas de investimento, pretendem constituir uma sociedade simples para a prestação de serviços de consultoria financeira, sem que o exercício da profissão intelectual de cada sócio constitua elemento de empresa. Ficou acordado por todos, que o tipo societário a ser adotado para a exploração da atividade econômica é a sociedade anônima, sendo que a administração da sociedade será privativa do sócio Lucena Lastro. Com base na narrativa apresentada, sobre o tipo societário a ser adotado, assinale a afirmativa correta.",
    "alts": [
      "A sociedade será empresária, caso os sócios optem por arquivar o ato constitutivo na Junta Comercial; optando os sócios pelo arquivamento do ato constitutivo no Registro Civil de Pessoas Jurídicas, a sociedade será simples.",
      "A sociedade será simples, em virtude de o objeto social não ser atividade própria de empresário, já o ato constitutivo deve ser arquivado no Registro Civil de Pessoas Jurídicas para que ela venha a adquirir personalidade jurídica.",
      "A sociedade será empresária, ainda que a atividade econômica a ser exercida não seja própria de empresário, devendo o ato constitutivo ser arquivado na Junta Comercial para que a sociedade venha a adquirir personalidade jurídica.",
      "A sociedade será simples, em virtude de o objeto social não ser atividade própria de empresário, já o arquivamento do ato constitutivo deve ser feito no Registro Civil de Pessoas Jurídicas, ressalvada a possibilidade de transformação do tipo anônima para limitada, hipótese em que ela será empresária."
    ],
    "certa": 2,
    "porque": "Sociedade por ações é empresária e se arquiva na Junta Comercial (CC · Art. 982).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 48"
  },
  {
    "id": "real-fgv-oab47-q49",
    "leiId": "codigo-civil",
    "numero": "1061",
    "ref": "CC · Art. 1061",
    "area": "Empresarial",
    "q": "A sociedade Curtume Massapê Ltda. é composta por sete sócios, sendo dois deles pessoas jurídicas e o restante, pessoas naturais. A sócia Maria Caridade, majoritária no capital social e única administradora, pretende aprovar em reunião a alteração do tipo societário para sociedade anônima, sem dissolver e liquidar Curtume Massapê Ltda. Tal medida já tem previsão no contrato social, o qual autoriza a aplicação supletiva da Lei das S.A., e a sócia pretende implementála. Maria Caridade consultou você, como advogado(a), para saber sobre o quórum deliberativo para a aprovação dessa proposta e se haveria direito de retirada para os atuais sócios e a consequente liquidação de suas quotas. Assinale a opção que apresenta, corretamente, a sua resposta.",
    "alts": [
      "É preciso a aprovação da medida pelos votos correspondentes a mais da metade do capital social, podendo os sócios renunciar, no contrato social, ao direito de retirada.",
      "A medida pretendida deve ser aprovada pela unanimidade dos sócios e, por conseguinte, não tem cabimento o direito de retirada pela ausência de sócio dissidente da deliberação.",
      "É preciso a aprovação da medida pela maioria de votos dos presentes, sendo direito dos sócios dissidentes pleitear a liquidação de suas quotas se o contrato social dispuser nesse sentido.",
      "Caso seja atingido o quórum deliberativo de três quartos do capital social, a medida estará aprovada, sendo direito potestativo dos sócios dissidentes pleitear a liquidação de suas quotas."
    ],
    "certa": 0,
    "porque": "Deliberação na limitada por mais da metade do capital social (CC · Art. 1061).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 49"
  },
  {
    "id": "real-fgv-oab47-q50",
    "leiId": "falencias",
    "numero": "124",
    "ref": "Lei 11.101/2005 · Art. 124",
    "area": "Empresarial",
    "q": "A sociedade empresária Antas Comércio de Artigos Esportivos Ltda. é credora quirografária da sociedade Araçás, Camacan & Ibirataia Ltda., cuja falência foi decretada por convolação do processo de recuperação judicial. O crédito foi constituído durante a recuperação judicial e já estava vencido antes da convolação, porém não foi arrolado pela devedora na relação de credores publicada junto com a decisão que decretou a falência. O administrador e representante legal de Antas Comércio de Artigos Esportivos Ltda. irá realizar a habilitação do crédito e você deverá orientá-lo quanto aos juros de mora, de modo que",
    "alts": [
      "não incidirão juros de mora nas cobranças de créditos da massa falida, apenas o valor do crédito será atualizado monetariamente até a data do pagamento.",
      "poderão ser cobrados juros de mora a partir da data da decretação da falência, porém o pagamento fica na dependência de ser o ativo apurado suficiente para o pagamento dos credores subordinados.",
      "os juros de mora incidirão sobre o valor do principal, da data do vencimento até a data do pagamento na falência, pois apenas os credores subordinados ficam na dependência da suficiência do ativo para o pagamento dos juros.",
      "poderão ser cobrados juros de mora da data do vencimento até a data da decretação da falência, pois, após esse evento, o pagamento fica na dependência de ser o ativo apurado suficiente para o pagamento dos credores subordinados."
    ],
    "certa": 3,
    "porque": "Juros na falência só até a decretação, salvo sobra do ativo (Lei 11.101/2005 · Art. 124).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 50"
  },
  {
    "id": "real-fgv-oab47-q51",
    "leiId": "cpc",
    "numero": "561",
    "ref": "CPC · Art. 561",
    "area": "Processo",
    "q": "Você, como advogado(a) de José, ajuizou ação de reintegração de posse, com pedido de liminar, alegando que seu cliente foi esbulhado na posse de imóvel de sua propriedade. Segundo indica, o esbulho foi praticado por Thiago há dois meses, contados da data da propositura da ação. Considerando o procedimento especial que rege as ações possessórias e a espécie de liminar prevista para ele, assinale a opção que indica o que você deve provar para que o Juiz conceda, liminarmente, a reintegração.",
    "alts": [
      "Apenas a prova da posse do imóvel.",
      "A prova da posse anterior, do esbulho e de sua data.",
      "O justo título de propriedade e a prova da posse de má-fé de Thiago.",
      "A prova da posse anterior, do esbulho e do perigo da demora ou do risco de dano irreparável."
    ],
    "certa": 1,
    "porque": "Reintegração de posse exige provar posse, esbulho e data (CPC · Art. 561).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 51"
  },
  {
    "id": "real-fgv-oab47-q52",
    "leiId": "cpc",
    "numero": "916",
    "ref": "CPC · Art. 916",
    "area": "Processo",
    "q": "Fernando ingressou com uma ação de cobrança contra Márcio e, após o trânsito em julgado da sentença condenatória, iniciou o cumprimento de sentença para receber o valor devido de R$ 10.000,00. Ao ser intimado a pagar a dívida, Márcio, por meio do seu(sua) advogado(a), reconheceu o crédito exequendo e solicitou o parcelamento do débito, oportunidade em que depositou R$ 3.000,00 à vista e requereu o pagamento do restante em seis parcelas mensais, acrescidas de correção monetária e de juros de 1% ao mês. Sobre a situação relatada, assinale a afirmativa correta.",
    "alts": [
      "Márcio tem direito ao parcelamento do débito, independentemente de a execução se originar de título judicial ou extrajudicial.",
      "O parcelamento nos moldes propostos por Márcio somente é cabível no prazo para embargos à execução, não se aplicando ao cumprimento de sentença.",
      "O Juiz pode, a seu critério, conceder o parcelamento independentemente da previsão legal, considerando os princípios da razoabilidade e da proporcionalidade.",
      "O pedido de parcelamento formulado por Márcio deve ser deferido, pois a legislação processual permite essa modalidade de pagamento em qualquer fase de execução."
    ],
    "certa": 1,
    "porque": "Parcelamento é da execução, não do cumprimento de sentença (CPC · Art. 916).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 52"
  },
  {
    "id": "real-fgv-oab47-q53",
    "leiId": "cpc",
    "numero": "539",
    "ref": "CPC · Art. 539",
    "area": "Processo",
    "q": "Laura alugou um imóvel residencial com o objetivo de lá morar após seu casamento, marcado para o ano que vem. O contrato vem sendo cumprido regularmente por ambas as partes, até que William, locador, recusou-se a receber o valor mensal devido sem nenhuma justificativa. Laura, então, procurou você, na qualidade de advogado(a), com o intuito de buscar a solução judicial que melhor resguardasse seu direito de permanecer no imóvel em função do cumprimento de todas as obrigações de sua parte, afastando a mora. Com base nesses fatos, assinale a opção que apresenta, corretamente, a sua orientação.",
    "alts": [
      "Propor ação monitória, pois o contrato de locação é prova escrita sem eficácia de título executivo.",
      "Propor ação de execução por título extrajudicial, uma vez que a obrigação é líquida, certa e exigível.",
      "Propor ação de consignação em pagamento, a fim de efetuar o pagamento e se eximir dos efeitos da mora.",
      "Interpor mandado de segurança e, por meio de depósito, eximir-se da obrigação, pois a recusa de William configura ato coator, que viola o seu direito líquido e certo previsto no contrato."
    ],
    "certa": 2,
    "porque": "Consignação em pagamento para se liberar da mora (CPC · Art. 539).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 53"
  },
  {
    "id": "real-fgv-oab47-q54",
    "leiId": "cpc",
    "numero": "98",
    "ref": "CPC · Art. 98",
    "area": "Processo",
    "q": "Juliana moveu ação indenizatória contra Antônio, na qual requereu a condenação dele, no montante de R$ 10.000,00. Na sua petição inicial, Juliana requereu gratuidade de justiça, que, ato contínuo, foi concedida de forma integral. Após o fim da fase instrutória, o Magistrado proferiu sentença julgando procedentes os pedidos de Juliana, embora tenha fixado honorários de sucumbência abaixo dos esperados por Paula, advogada que representa Juliana na ação. Inconformada com a decisão, Paula, que possui recursos suficientes para pagar custas e despesas processuais, pretende recorrer exclusivamente quanto aos honorários de sucumbência fixados em seu favor. Sobre a pretensão de Paula, assinale a afirmativa correta.",
    "alts": [
      "Não é cabível recurso para a reforma de sentença no que tange aos honorários de sucumbência, devendo Paula ajuizar ação própria para requerer a majoração dos honorários fixados.",
      "É admitida a interposição de recurso para a majoração de honorários de sucumbência, e Paula não precisará arcar com o preparo, uma vez que Juliana é beneficiária da gratuidade de justiça.",
      "É admitida a interposição de recurso para a majoração de honorários de sucumbência, embora Paula tenha que arcar com o preparo do recurso e dividir o valor das custas processuais pagas pelas partes ao longo do processo.",
      "É admitida a interposição de recurso para a majoração de honorários de sucumbência e Paula terá de arcar com o preparo do recurso, tendo em vista que possui recursos suficientes para pagá-lo e não faz jus à gratuidade de justiça."
    ],
    "certa": 3,
    "porque": "Gratuidade de justiça e honorários de sucumbência (CPC · Art. 98).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 54"
  },
  {
    "id": "real-fgv-oab47-q55",
    "leiId": "cpc",
    "numero": "20",
    "ref": "CPC · Art. 20",
    "area": "Processo",
    "q": "Paulo, comerciante, descobre que foi citado nominalmente em relatório de Auditoria Interna de um órgão público estadual, elaborado por um servidor, como suposto beneficiário de fraude em licitação, sem nunca ter participado de procedimento de contratação pública nem ter sido formalmente processado ou tido oportunidade de defesa. Embora não tenha ainda ocorrido imputação formal, a divulgação do relatório causou abalo reputacional e Paulo, com medo de que tal medida ainda pudesse prejudicá-lo, ingressou com uma ação declaratória em face do Estado, requerendo judicialmente a declaração de ocorrência de ato ilícito em seu desfavor, praticado por servidor público daquele órgão estadual, tendo em vista que não teve participação nos fatos mencionados, protegendo sua honra e imagem. O Juízo, ao proceder à análise de admissibilidade da petição inicial, indeferiu-a liminarmente, sob o fundamento de que a pretensão deduzida em juízo possuiria natureza exclusivamente declaratória, revelando-se, portanto, incabível a via eleita pela parte autora. Diante do caso narrado, como advogada(o) de Paulo, assinale a afirmativa correta.",
    "alts": [
      "O Juízo não agiu corretamente e Paulo deverá interpor recurso de apelação, momento em que poderá ser exercido o juízo de retratação no prazo de dez dias.",
      "O Juízo não agiu corretamente, e Paulo deverá interpor recurso de apelação, argumentando a ocorrência de vício, pois é admissível a ação meramente declaratória, ainda que tenha havido a violação do direito do autor.",
      "O Juízo agiu corretamente ao indeferir a petição inicial de Paulo, pois de acordo com o Código de Processo Civil, não é admissível ação declaratória quando o direito já tiver sido violado, devendo o autor buscar a tutela condenatória ou constitutiva.",
      "O Juízo agiu corretamente, uma vez que Paulo buscou tão somente a declaração judicial de inexistência de vínculo com os fatos narrados, e a Fazenda Pública não pode ser compelida a litigar em face de pedidos meramente declaratórios, cabendo ao autor, pelo menos, formular um pedido condenatório."
    ],
    "certa": 1,
    "porque": "Ação meramente declaratória é admissível mesmo após violação do direito (CPC · Art. 20).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 55"
  },
  {
    "id": "real-fgv-oab47-q56",
    "leiId": "cpc",
    "numero": "509",
    "ref": "CPC · Art. 509",
    "area": "Processo",
    "q": "Em demanda indenizatória proposta por uma sociedade empresária em face de sua fornecedora, a sentença julgou procedente o pedido do autor para condenar a ré ao pagamento de perdas e danos decorrentes de inadimplemento contratual. Na fundamentação, a sentença estabeleceu de forma detalhada os critérios para a apuração do prejuízo, determinando que o valor da condenação corresponderia às notas fiscais inadimplidas, acrescidas de correção monetária de cada vencimento e juros de mora a partir da citação. Apesar de não ter fixado o montante final devido, a decisão delimitou todos os parâmetros necessários para a sua apuração, não havendo controvérsia quanto aos documentos já juntados aos autos, tampouco necessidade de produção de novas provas ou alegação de fatos supervenientes. Após o trânsito em julgado, a parte credora buscou a adoção das medidas cabíveis para a satisfação de seu crédito. Considerando a situação narrada e atuando como advogado(a) da sociedade empresária, assinale a afirmativa correta.",
    "alts": [
      "É obrigatória a liquidação por arbitramento, em razão da ausência de fixação do valor na sentença.",
      "A prévia liquidação de sentença pelo procedimento comum é indispensável, por se tratar de condenação ilíquida.",
      "A liquidação pelo procedimento comum é obrigatória, pois a apuração do valor da condenação exige dilação probatória.",
      "O credor pode promover desde logo o cumprimento de sentença, mediante apresentação de memória de cálculo, pois a apuração do valor depende apenas de cálculo aritmético."
    ],
    "certa": 3,
    "porque": "Cumprimento direto quando o valor depende só de cálculo aritmético (CPC · Art. 509).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 56"
  },
  {
    "id": "real-fgv-oab47-q57",
    "leiId": "codigo-penal",
    "numero": "181",
    "ref": "CP · Art. 181",
    "area": "Penal",
    "q": "Teobaldo tem 59 anos de idade, está desempregado e usa drogas ilícitas recreativamente. Túlio, o filho dele, tem 20 anos de idade, é jogador de futebol profissional e colecionador de relógios raros. Teobaldo, aproveitando-se da ausência do filho, que disputava um jogo fora da sua cidade, pulou o muro e arrombou a porta da mansão em que Túlio morava, pegando o relógio mais valioso da coleção, avaliado em R$ 100.000,00, com o fim de vendê-lo para adquirir drogas. Diante de tal situação hipotética, assinale a afirmativa correta.",
    "alts": [
      "Teobaldo deve ser punido pelo crime de furto qualificado pelo rompimento de obstáculo.",
      "Teobaldo praticou comportamento típico e ilícito, mas está isento de pena devido à relação de parentesco.",
      "Teobaldo praticou comportamento típico, mas cuja antijuridicidade está excluída em razão da relação de parentesco.",
      "Teobaldo praticou comportamento atípico por incidência do princípio da insignificância, haja vista o valor do bem subtraído em comparação com o patrimônio de Túlio."
    ],
    "certa": 1,
    "porque": "Isenção de pena por furto entre parentes próximos (CP · Art. 181).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 57"
  },
  {
    "id": "real-fgv-oab47-q58",
    "leiId": "codigo-penal",
    "numero": "16",
    "ref": "CP · Art. 16",
    "area": "Penal",
    "q": "Júlia, funcionária pública federal lotada no setor de compras de um órgão do Ministério da Fazenda, desviou dolosamente para sua conta particular a importância de R$ 10.000,00, que deveria ser utilizada na aquisição de material de escritório. A conduta se consumou em 1º de março de 2025. Após a instauração do inquérito policial para investigar a prática do crime de peculato, Júlia foi orientada por sua advogada e reparou integralmente o dano causado à Administração Pública em 1º de agosto de 2025, após o oferecimento da denúncia, mas antes de seu recebimento. Sobre a reparação integral do dano por Júlia, assinale a afirmativa correta.",
    "alts": [
      "A reparação antes do trânsito em julgado gera a extinção da punibilidade.",
      "Configura o instituto do arrependimento posterior, gerando a diminuição da pena.",
      "Configura causa legal de diminuição de pena especificamente aplicável ao crime de peculato, por força do princípio da especialidade.",
      "A reparação antes do recebimento da denúncia configura o instituto do arrependimento eficaz, devendo Júlia responder apenas pelos atos praticados, se constituírem crime autônomo."
    ],
    "certa": 1,
    "porque": "Arrependimento posterior reduz a pena (CP · Art. 16).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 58"
  },
  {
    "id": "real-fgv-oab47-q59",
    "leiId": "codigo-penal",
    "numero": "30",
    "ref": "CP · Art. 30",
    "area": "Penal",
    "q": "José planejou subtrair um valioso equipamento de informática de uma loja no período noturno. Para tanto, convenceu Pierre, primário e de bons antecedentes, a executar a ação. Pierre confiou no planejamento de José, pois tinha ciência de que este era reincidente específico em crimes patrimoniais. O plano consistia em Pierre arrombar a porta lateral da loja com um pé de cabra, subtrair o objeto e se encontrar com José a duas quadras de distância, onde este o aguardaria em um carro ligado para garantir a fuga. Pierre seguiu o plano à risca: arrombou a porta, pegou o equipamento e foi ao encontro de José. Ambos dividiram o produto do crime, mas foram descobertos e presos. A perícia técnica comprovou o rompimento de obstáculo à subtração. Ao final, José e Pierre foram denunciados pela prática do crime de furto qualificado pelo rompimento de obstáculo (Art. 155, § 4º, inciso I, do Código Penal). Diante de tal situação hipotética, assinale a afirmativa correta.",
    "alts": [
      "Pierre é autor e José é partícipe do crime de furto, sendo a reincidência uma circunstância pessoal incomunicável a Pierre.",
      "José deve responder por furto simples, pois o rompimento de obstáculo foi executado pessoalmente por outrem, e não se comunica com ele.",
      "Ambos respondem como coautores do furto qualificado, sendo a reincidência comunicável a Pierre, pois estava ciente dessa circunstância que agrava a pena.",
      "José e Pierre devem responder como coautores do furto qualificado pelo rompimento de obstáculo, sendo a reincidência uma circunstância pessoal incomunicável a Pierre."
    ],
    "certa": 3,
    "porque": "Circunstâncias pessoais não se comunicam aos coautores (CP · Art. 30).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 59"
  },
  {
    "id": "real-fgv-oab47-q60",
    "leiId": "codigo-penal",
    "numero": "44",
    "ref": "CP · Art. 44",
    "area": "Penal",
    "q": "Mariana, primária e com bons antecedentes, foi condenada pela prática do crime de apropriação indébita (Art. 168 do CP), cuja pena mínima é de um ano e, a máxima, de quatro anos de reclusão. Na primeira fase da dosimetria, o Juiz, considerando favoráveis todas as circunstâncias judiciais do Art. 59 do CP, fixou a pena-base no mínimo legal, ou seja, um ano de reclusão. Na segunda e terceira fases da dosimetria, não houve alterações. Ao aplicar a pena, o Juiz determinou o regime inicial aberto e, em seguida, efetuou a substituição da pena privativa de liberdade por duas penas restritivas de direitos: prestação de serviços à comunidade e prestação pecuniária. Sobre a situação hipotética apresentada, assinale a afirmativa correta.",
    "alts": [
      "A substituição da pena privativa de liberdade por duas penas restritivas de direitos é ilegal, pois nas condenações iguais ou inferiores a um ano, a substituição deve ser feita por multa ou uma pena restritiva de direitos.",
      "A substituição da pena privativa de liberdade está equivocada, pois a pena definitiva não pode ser inferior a dois anos para ser substituída por duas penas restritivas de direitos, devendo, no caso, ser substituída apenas por uma multa ou uma pena restritiva de direitos.",
      "A substituição da pena privativa de liberdade pela prestação de serviços e pela prestação pecuniária está correta, mas a modalidade de prestação de serviços à comunidade é obrigatória e deve ser aplicada sozinha, e não em cumulação com a prestação pecuniária.",
      "A substituição da pena privativa de liberdade está correta, pois, sendo a pena inferior a um ano, é possível que a substituição seja feita por multa ou uma pena restritiva de direitos, mas, excepcionalmente, o Juiz pode aplicar duas, se fundamentado na insuficiência de apenas uma."
    ],
    "certa": 0,
    "porque": "Substituição da pena até 1 ano: multa ou uma restritiva de direitos (CP · Art. 44).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 60"
  },
  {
    "id": "real-fgv-oab47-q61",
    "leiId": "codigo-penal",
    "numero": "97",
    "ref": "CP · Art. 97",
    "area": "Penal",
    "q": "Carlos foi processado pela prática do crime de lesão corporal de natureza grave (Art. 129, § 1º, do Código Penal) e punido com pena de reclusão de um a cinco anos. No curso do processo, ficou comprovado que Carlos era inteiramente incapaz de entender o caráter ilícito do fato em razão de doença mental. O Juízo proferiu sentença absolutória, mas impôs a Carlos medida de segurança de internação. Após seis anos de internação ininterrupta, a defesa de Carlos requer a extinção da medida de segurança, sob o argumento de que o prazo de duração já ultrapassou a pena máxima cominada ao crime e que o último exame de periculosidade atestou melhora significativa no quadro, embora ainda não haja cessação total da patologia. Diante de tal situação hipotética, assinale a afirmativa correta.",
    "alts": [
      "A medida de segurança deve ser extinta, uma vez que a sua duração não pode ultrapassar o limite máximo da pena abstrata cominada ao delito.",
      "O Juiz poderá converter a medida de segurança em pena privativa de liberdade, uma vez que foi verificado que a patologia subsiste e o crime foi praticado com violência.",
      "A medida de segurança de internação deve perdurar por prazo ilimitado, enquanto não for verificada, mediante perícia médica, a cessação da patologia do agente.",
      "A desinternação de Carlos será sempre condicional, devendo ser restabelecida caso ele pratique, no prazo de dez anos, fato que revele a persistência de sua periculosidade."
    ],
    "certa": 0,
    "porque": "Medida de segurança não pode superar a pena máxima abstrata (CP · Art. 97).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 61"
  },
  {
    "id": "real-fgv-oab47-q62",
    "leiId": "codigo-penal",
    "numero": "138",
    "ref": "CP · Art. 138",
    "area": "Penal",
    "q": "Durante uma assembleia do condomínio em que reside, Paulo, Juiz de Direito, irritado com a gestão do síndico Roberto, advogado, pediu a palavra e, diante de todos os moradores presentes, afirmou categoricamente, ciente da falsidade da sua afirmação: “O Sr. Roberto desviou criminosamente R$ 10.000,00 do fundo de reserva no mês passado para pagar dívidas pessoais.” Roberto, que sempre agiu com probidade, sentiu-se profundamente ofendido em sua reputação perante a comunidade. No dia seguinte, Paulo enviou uma mensagem telefônica privada para Roberto dizendo: “Além de desonesto, você é um incapaz e um estúpido.” Diante de tal situação hipotética, assinale a afirmativa correta.",
    "alts": [
      "Paulo cometeu o crime de difamação durante a assembleia, ao imputar fato ofensivo à reputação de Roberto, e o crime de injúria, ao enviar a mensagem telefônica privada.",
      "Em relação à afirmação feita na assembleia, Paulo poderia se valer da exceção da verdade apenas se Roberto fosse funcionário público e o crime tivesse sido cometido no exercício de suas funções.",
      "A afirmação feita na assembleia configura o crime de calúnia, pois Paulo imputou falsamente a Roberto um fato definido como crime, enquanto a mensagem telefônica privada configura o crime de injúria.",
      "Por se tratar de uma discussão em assembleia de condomínio, a conduta de Paulo é atípica em relação ao que foi dito publicamente, sendo protegida pela imunidade judiciária, restando apenas o crime de injúria pela mensagem telefônica privada."
    ],
    "certa": 2,
    "porque": "Calúnia é imputar falsamente fato definido como crime (CP · Art. 138).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 62"
  },
  {
    "id": "real-fgv-oab47-q63",
    "leiId": "cpp",
    "numero": "343",
    "ref": "CPP · Art. 343",
    "area": "Penal",
    "q": "Thaís está respondendo à ação penal pelo crime de roubo e teve decretada a quebra da fiança, em virtude de, deliberadamente, praticar ato destinado à obstrução do andamento do processo. O Juiz decretou, então, a perda da totalidade do valor da fiança. Sobre a hipótese apresentada, você, na condição de advogado(a), deve, em recurso, argumentar que",
    "alts": [
      "não é possível decretar a quebra da fiança por ato de obstrução ao andamento do processo.",
      "a consequência legal da quebra da fiança é a perda da metade de seu valor e não a totalidade da fiança.",
      "a quebra da fiança não é matéria passível de discussão perante o Juiz de primeiro grau, porque somente pode ser decretada por decisão de Plenário de Tribunal.",
      "a consequência legal da quebra da fiança é a perda de 1/3 do valor, não sendo possível decretar a quebra da fiança por ato de obstrução ao andamento do processo."
    ],
    "certa": 1,
    "porque": "Quebra da fiança importa perda de metade do valor (CPP · Art. 343).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 63"
  },
  {
    "id": "real-fgv-oab47-q64",
    "leiId": "constituicao-federal",
    "numero": "109",
    "ref": "CF/88 · Art. 109",
    "area": "Penal",
    "q": "Amanda, servidora pública federal, durante suas férias, agrediu Joana, sua vizinha, com socos, em razão de estacionamento indevido na vaga de garagem reservada a Amanda, no condomínio residencial onde ambas residem. Joana, em consequência da agressão, ficou 50 dias impossibilitada de comparecer ao trabalho. O Ministério Público Federal ofereceu denúncia contra Amanda pelo crime de lesão corporal grave. O Juiz Federal recebeu a denúncia. Na defesa de Amanda, além da matéria de mérito, você, como advogado(a), deve alegar, processualmente,",
    "alts": [
      "a incompetência relativa da Justiça Federal.",
      "a exceção da verdade, uma vez que Joana estava estacionando na vaga reservada para Amanda.",
      "a necessidade de enviar o processo para o Superior Tribunal de Justiça, uma vez que a ré é servidora pública federal.",
      "a incompetência absoluta da Justiça Federal, uma vez que o fato não tem relação com a função de servidora pública de Amanda."
    ],
    "certa": 3,
    "porque": "Competência da Justiça Federal exige relação com a função federal (CF/88 · Art. 109).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 64"
  },
  {
    "id": "real-fgv-oab47-q65",
    "leiId": "cpp",
    "numero": "42",
    "ref": "CPP · Art. 42",
    "area": "Penal",
    "q": "Sílvia foi vítima de roubo praticado por Antônio, que subtraiu o relógio dela mediante grave ameaça. Antônio foi preso em flagrante e o relógio devolvido para Sílvia. Após a conclusão do inquérito, no dia da remessa deste para o Ministério Público, Sílvia, na condição de vítima, ofereceu uma queixa-crime. Assinale a opção que indica, corretamente, a alegação que você, como advogado(a) de Antônio, deve apresentar.",
    "alts": [
      "A falta de interesse de agir, uma vez que o relógio foi devolvido para a vítima.",
      "A impossibilidade jurídica do pedido, uma vez que caberia ao Ministério Público formular o pedido.",
      "A falta de justa causa para a ação, em virtude da devolução do bem subtraído ser causa extralegal de extinção de punibilidade.",
      "A ilegitimidade ativa para a deflagração da demanda, porque o crime de roubo é de ação penal pública incondicionada e não existe inércia do Ministério Público."
    ],
    "certa": 3,
    "porque": "Roubo é ação penal pública incondicionada (CPP · Art. 42).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 65"
  },
  {
    "id": "real-fgv-oab47-q66",
    "leiId": "cpp",
    "numero": "609",
    "ref": "CPP · Art. 609",
    "area": "Penal",
    "q": "João, funcionário público, após ser condenado à pena de seis anos de reclusão, pelo crime de peculato, interpôs recurso em face da sentença, requerendo a aplicação da pena mínima de dois anos de reclusão. No julgamento da apelação, a sentença foi mantida em seus termos, tendo como vencido o voto do relator, que foi favorável ao pleito defensivo e determinava a aplicação da pena mínima a João. Diante disso, a defesa deve opor",
    "alts": [
      "revisão criminal.",
      "agravo em execução.",
      "embargos infringentes.",
      "embargos de divergência."
    ],
    "certa": 2,
    "porque": "Embargos infringentes contra acórdão não unânime desfavorável (CPP · Art. 609).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 66"
  },
  {
    "id": "real-fgv-oab47-q67",
    "leiId": "cpp",
    "numero": "28-A",
    "ref": "CPP · Art. 28-A",
    "area": "Penal",
    "q": "Rubens está sendo investigado pelo delito de tráfico internacional de drogas (Art. 33 c/c Art. 40, inciso I, ambos da Lei nº 11.343/2006). No curso da investigação, Rubens foi citado para responder a uma ação penal pela prática do crime de receptação de animais (Art. 180-A), cuja pena cominada para esse crime é de reclusão de 2 a 5 anos. Rubens não possui outras anotações criminais e o(a) procura, como advogado(a), para que você apresente uma resposta à acusação. Você, em preliminares, deve requerer a remessa dos autos ao Ministério Público para uma proposta de",
    "alts": [
      "suspensão condicional da pena.",
      "acordo de não persecução penal.",
      "acordo de colaboração premiada.",
      "suspensão condicional do processo."
    ],
    "certa": 1,
    "porque": "Acordo de não persecução penal (CPP · Art. 28-A).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 67"
  },
  {
    "id": "real-fgv-oab47-q68",
    "leiId": "cpp",
    "numero": "155",
    "ref": "CPP · Art. 155",
    "area": "Penal",
    "q": "O Ministério Público arrolou Júlio como testemunha de acusação em ação penal deflagrada em face de Cesar. Na audiência de instrução e julgamento, Júlio prestou depoimento totalmente favorável à tese defensiva. Por isso, o Ministério Público requereu a dispensa e desconsideração da prova testemunhal, afirmando que, como apenas o Parquet arrolou Júlio, este poderia dispensar a prova quando o seu resultado lhe fosse desfavorável. Na defesa de Cesar, assinale a opção que apresenta o princípio processual penal pertinente a ser alegado, a fim de manter a prova produzida.",
    "alts": [
      "Princípio da oportunidade.",
      "Princípio da comunhão da prova.",
      "Princípio da presunção de inocência.",
      "Princípio da obrigatoriedade da ação penal pública."
    ],
    "certa": 1,
    "porque": "Comunhão da prova: prova produzida serve a ambas as partes (CPP · Art. 155).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 68"
  },
  {
    "id": "real-fgv-oab47-q69",
    "leiId": "previdencia",
    "numero": "25",
    "ref": "Lei 8.213/1991 · Art. 25",
    "area": "Previdenciário",
    "q": "Manuel Luz, profissional autônomo, em situação regular perante a Previdência Social, sofreu um acidente no final de semana, enquanto praticava esportes com os amigos, sem qualquer conexão com a sua atividade remunerada. Em virtude do acidente, Manuel ficará afastado de suas atividades profissionais por, no mínimo, um ano. Sobre a situação hipotética narrada, assinale a afirmativa correta.",
    "alts": [
      "Manuel poderá obter o auxílio-acidente, o qual não possui relação necessária com a atividade remunerada, desde que a incapacidade ultrapasse 30 dias.",
      "O benefício de incapacidade temporária poderá ser concedido a Manuel, independentemente de comprovação de carência, que é dispensada nesse caso hipotético.",
      "Manuel poderá obter aposentadoria por incapacidade permanente, pois o afastamento superior a um ano produz presunção de invalidez, na forma da legislação vigente.",
      "Manuel não terá direito a qualquer prestação da Previdência Social, pois o acidente não possui qualquer conexão com a sua atividade remunerada, sendo decorrência de responsabilidade exclusiva do segurado."
    ],
    "certa": 1,
    "porque": "Incapacidade por acidente de qualquer natureza dispensa carência (Lei 8.213/1991 · Art. 25).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 69"
  },
  {
    "id": "real-fgv-oab47-q70",
    "leiId": "previdencia",
    "numero": "12",
    "ref": "Lei 8.213/1991 · Art. 12",
    "area": "Previdenciário",
    "q": "Jorge Almeida, servidor público federal, está vinculado a Regime Próprio de Previdência Social, para o qual realiza suas contribuições normalmente. Apesar da cobertura previdenciária que possui, Jorge procurou você, como advogado(a), para obter orientações quanto a uma possível nova filiação ao Regime Geral de Previdência Social. Sobre a situação hipotética narrada, assinale a afirmativa correta.",
    "alts": [
      "Jorge, caso manifeste expressamente a vontade, poderá ser segurado facultativo do Regime Geral de Previdência Social.",
      "Jorge, em hipótese alguma, poderá filiar-se ao Regime Geral de Previdência Social de forma simultânea ao Regime Próprio de Previdência Social da União.",
      "Jorge poderá filiar-se ao Regime Geral de Previdência Social na condição de empregador doméstico, situação na qual poderá obter todos os benefícios desse regime.",
      "Jorge, caso desempenhe atividade remunerada lícita, concomitantemente ao seu cargo público federal, poderá ser filiado como segurado obrigatório do Regime Geral de Previdência Social."
    ],
    "certa": 3,
    "porque": "Servidor com atividade remunerada concomitante filia-se ao RGPS (Lei 8.213/1991 · Art. 12).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 70"
  },
  {
    "id": "real-fgv-oab47-q71",
    "leiId": "clt",
    "numero": "59",
    "ref": "CLT · Art. 59",
    "area": "Trabalho",
    "q": "Uma sociedade empresária do setor de varejo implementou um sistema de banco de horas para seus empregados, visando à flexibilização da jornada de trabalho. Por meio de acordo individual escrito, os empregados poderiam compensar as horas extras trabalhadas em até seis meses, limitando a compensação a um máximo de duas horas extras diárias. Após alguns meses de funcionamento, os empregados notaram que, em alguns períodos, a quantidade de horas extras acumuladas era muito alta, e a sociedade empresária não estava conseguindo conceder as folgas compensatórias dentro do prazo estabelecido. Diante dessa situação, os empregados procuraram você, como advogado(a), para saber a validade desse banco de horas e seus direitos. Sobre a hipótese, considerando a legislação de regência, assinale a opção que apresenta a correta orientação a ser dada.",
    "alts": [
      "O banco de horas pode ser instituído por acordo individual escrito, desde que a compensação ocorra no período máximo de seis meses. Ultrapassado esse prazo, as horas não compensadas devem ser pagas como extras, acrescidas do adicional.",
      "O banco de horas implementado por acordo individual é totalmente inválido, pois a Constituição Federal exige uma negociação coletiva para a instituição de qualquer regime de compensação de jornada.",
      "O banco de horas é válido, mesmo por acordo individual, desde que a compensação ocorra no prazo máximo de um ano, sendo o prazo de seis meses estabelecido pela sociedade empresária uma liberalidade.",
      "O banco de horas é válido apenas se a compensação for feita integralmente no mesmo mês, caso contrário, as horas extras devem ser pagas com o adicional legal."
    ],
    "certa": 0,
    "porque": "Banco de horas por acordo individual com compensação em 6 meses (CLT · Art. 59).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 71"
  },
  {
    "id": "real-fgv-oab47-q72",
    "leiId": "clt",
    "numero": "461",
    "ref": "CLT · Art. 461",
    "area": "Trabalho",
    "q": "Joana e Paula foram contratadas para o cargo de Engenheiro Civil Júnior por uma sociedade empresária de engenharia, em 1º de janeiro de 2020, com as mesmas atribuições e responsabilidades. Em 1º de julho de 2021, Joana foi promovida a Engenheira Civil Plena, com aumento salarial e novas responsabilidades, enquanto Paula permaneceu no cargo de Júnior, realizando as mesmas tarefas e com a mesma remuneração. Em 1º de janeiro de 2022, a sociedade empresária contratou uma nova funcionária, Carla, também para o cargo de Engenheiro Civil Júnior, com salário superior, mas com as mesmas funções de Paula, igual produtividade e perfeição técnica. Inconformada com a diferença salarial em relação a Carla, Paula pediu à sociedade empresária que equiparasse o seu salário ao de Carla. A sociedade indeferiu o pedido, com base em quadro de carreira que entrará em vigor em pouco tempo. Em razão disso, Paula buscou a sua orientação jurídica, como advogado(a), para saber se tem direito à equiparação salarial. Sobre a orientação a ser dada, considerando a legislação aplicável, assinale a afirmativa correta.",
    "alts": [
      "Paula tem direito à equiparação do seu salário ao de Joana, pois ambas foram contratadas na mesma data e para o mesmo cargo, e a diferença salarial sem justificativa é discriminatória.",
      "Paula não tem direito à equiparação do seu salário ao de Carla, pois a contratação de uma nova empregada com salário superior não configura equiparação, e sim política salarial da sociedade empresária.",
      "Paula não tem direito à equiparação do seu salário ao de Carla, pois a diferença salarial se justifica pela existência de um quadro de carreira na sociedade empresária que entrará em vigor, o que afasta a presunção de discriminação.",
      "Paula tem direito à equiparação do seu salário ao de Carla, porque ambas exercem as mesmas funções, com a mesma produtividade e perfeição técnica, considerando, ainda, que a diferença de tempo na função não é superior a dois anos."
    ],
    "certa": 3,
    "porque": "Equiparação salarial por mesma função, produtividade e perfeição técnica (CLT · Art. 461).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 72"
  },
  {
    "id": "real-fgv-oab47-q73",
    "leiId": "clt",
    "numero": "391-A",
    "ref": "CLT · Art. 391-A",
    "area": "Trabalho",
    "q": "Mariana, empregada gestante, foi dispensada sem justa causa por seu empregador, uma pequena sociedade empresária de consultoria, quando, sem saber, estava no terceiro mês de gravidez. Após a dispensa, ela procurou saber sobre os seus direitos e descobriu que estava grávida no momento da rescisão. Imediatamente, comunicou o fato ao empregador, que se recusou a reintegrá-la, alegando desconhecimento da gravidez no momento da dispensa e que a gravidez só foi confirmada após o término do contrato. Em razão disso, Mariana buscou a sua orientação jurídica para saber se tem direito à estabilidade provisória da gestante e se o desconhecimento do empregador, a respeito de sua condição, afasta esse direito. Sobre a hipótese, assinale a opção que apresenta a correta orientação jurídica a ser dada.",
    "alts": [
      "Mariana tem direito à estabilidade da gestante, mas não à reintegração; a garantia restringe-se aos salários e demais direitos correspondentes ao período de estabilidade.",
      "Mariana tem direito à estabilidade provisória da gestante desde a confirmação da gravidez, e tem direito à reintegração ou à indenização substitutiva correspondente ao período.",
      "Mariana tem direito à estabilidade da gestante, mas o empregador só seria obrigado a reintegrá-la se a gravidez tivesse sido comunicada por meio de atestado médico antes da dispensa.",
      "Mariana não tem direito à estabilidade da gestante, pois o empregador desconhecia a condição dela no momento da dispensa, e a lei exige a comunicação formal da gravidez antes da rescisão."
    ],
    "certa": 1,
    "porque": "Estabilidade da gestante desde a confirmação da gravidez (CLT · Art. 391-A).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 73"
  },
  {
    "id": "real-fgv-oab47-q74",
    "leiId": "clt",
    "numero": "462",
    "ref": "CLT · Art. 462",
    "area": "Trabalho",
    "q": "Mário, empregado da sociedade empresária Carga Pesada, foi envolvido em um acidente de trânsito enquanto dirigia o caminhão da sociedade empresária, que causou danos significativos ao veículo e a uma carga de alto valor. A sociedade empresária, alegando culpa exclusiva de Mário pela imprudência na direção, descontou o valor correspondente ao prejuízo sofrido com o conserto do caminhão e a reposição da carga de seu salário mensal. Mário, inconformado, procurou você, como advogado(a), para saber se esse desconto era legal, considerando que não havia em seu contrato de trabalho uma cláusula expressa permitindo tais descontos, e ele não agiu com dolo. Sobre a hipótese, considerando a legislação aplicável, assinale a opção que apresenta a correta orientação a ser dada.",
    "alts": [
      "O desconto salarial é ilícito, porque o dano não foi causado por dolo do empregado.",
      "O desconto salarial é ilícito, pois a CLT veda qualquer tipo de desconto salarial, salvo por determinação judicial ou contribuição previdenciária.",
      "O desconto salarial é lícito, caso Mário tivesse agido com dolo, pois a culpa não autoriza o empregador a efetuar descontos sem a prévia autorização judicial.",
      "O desconto salarial é lícito, pois o empregado é responsável pelos danos que causar ao patrimônio do empregador, independentemente de previsão contratual ou culpa."
    ],
    "certa": 0,
    "porque": "Desconto por dano do empregado exige dolo ou previsão contratual (CLT · Art. 462).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 74"
  },
  {
    "id": "real-fgv-oab47-q75",
    "leiId": "clt",
    "numero": "474",
    "ref": "CLT · Art. 474",
    "area": "Trabalho",
    "q": "O proprietário de uma rede de farmácias, irritado com reiterados atrasos de um farmacêutico que já havia recebido advertências verbais e escritas, decide aplicar uma suspensão disciplinar de 45 dias como medida educativa severa, visando evitar a dispensa por justa causa. O empregado recusa-se a assinar a suspensão e informa que ingressará com medida judicial. Diante da situação, o empresário consultou você, responsável pela assessoria jurídica, sobre a validade da penalidade aplicada. Assinale a afirmativa correta quanto à orientação a ser dada.",
    "alts": [
      "A penalidade é válida e está inserida no poder diretivo e regulamentar do empregador, que possui autonomia para fixar o tempo de suspensão conforme a gravidade da falta.",
      "A suspensão é legítima, mas o empregador deve obrigatoriamente pagar os salários do período, sob pena de configurar alteração contratual lesiva.",
      "O empregador agiu corretamente ao evitar a justa causa, podendo suspender o contrato por até 90 dias antes de optar pela rescisão definitiva.",
      "A suspensão do empregado por mais de 30 dias consecutivos importa na rescisão injusta do contrato de trabalho, sendo a penalidade considerada ilegal."
    ],
    "certa": 3,
    "porque": "Suspensão acima de 30 dias importa rescisão injusta (CLT · Art. 474).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 75"
  },
  {
    "id": "real-fgv-oab47-q76",
    "leiId": "clt",
    "numero": "855-B",
    "ref": "CLT · Art. 855-B",
    "area": "Trabalho",
    "q": "Após um longo período de negociação, o empregado Antônio e a sociedade empresária Construção Forte Ltda. chegaram a um acordo extrajudicial para pôr fim à relação de emprego e às controvérsias decorrentes, incluindo verbas rescisórias e indenizações. As partes, assistidas por seus respectivos advogados, desejam que esse acordo seja homologado pela Justiça do Trabalho para que tenha força de título executivo judicial e confira segurança jurídica plena. O advogado da sociedade empresária procurou seu escritório para saber qual a providência judicial que você considera necessária para a homologação. Quanto à sua orientação sobre o procedimento adequado para a homologação de acordo extrajudicial na Justiça do Trabalho, assinale a afirmativa correta.",
    "alts": [
      "As partes devem apresentar, em conjunto, o acordo extrajudicial ao Juízo competente, que designará audiência se entender necessário e proferirá sentença.",
      "A homologação de acordo extrajudicial não é mais possível na Justiça do Trabalho, devendo as partes ajuizar uma reclamação trabalhista e buscar a conciliação em Juízo.",
      "As partes devem requerer a homologação por meio de petição conjunta ao Juízo competente, que analisará a validade e a conformidade do acordo com a lei, sem a previsão legal para a audiência.",
      "As partes podem requerer a homologação, mas o Juiz é obrigado a homologar o acordo, desde que as partes estejam assistidas por advogados distintos, não cabendo a ele analisar o mérito."
    ],
    "certa": 0,
    "porque": "Acordo extrajudicial trabalhista é apresentado em conjunto ao juiz (CLT · Art. 855-B).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 76"
  },
  {
    "id": "real-fgv-oab47-q77",
    "leiId": "clt",
    "numero": "652",
    "ref": "CLT · Art. 652",
    "area": "Trabalho",
    "q": "Joana, ex-empregada da sociedade empresária de tecnologia Inovação Digital Ltda., ajuizou uma reclamação trabalhista pleiteando o pagamento de verbas rescisórias e indenização por danos morais decorrentes de assédio sexual sofrido no ambiente de trabalho. Além disso, Joana também pretende discutir a validade de um contrato de participação nos lucros e resultados (PLR) firmado com a sociedade empresária, alegando que as regras de distribuição foram alteradas unilateralmente e a prejudicaram. Joana consultou você, como advogado(a), para saber da competência da Justiça do Trabalho para julgar todos os pedidos. Quanto à orientação a ser dada, assinale a afirmativa correta.",
    "alts": [
      "É competente apenas para julgar os pedidos de verbas rescisórias, sendo os demais pedidos de competência da Justiça Comum.",
      "É competente para julgar todos os pedidos formulados por Joana, uma vez que decorrem da relação de trabalho, inclusive a questão da PLR.",
      "É competente para julgar os pedidos de verbas rescisórias e danos morais, mas a questão da PLR deve ser discutida na Justiça Comum, pois se trata de direito societário.",
      "É competente para julgar a totalidade dos pedidos, mas a indenização por danos morais deve ser remetida à Justiça Comum, por não ter natureza exclusivamente trabalhista."
    ],
    "certa": 1,
    "porque": "Justiça do Trabalho julga pedidos da relação de trabalho, inclusive PLR (CLT · Art. 652).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 77"
  },
  {
    "id": "real-fgv-oab47-q78",
    "leiId": "clt",
    "numero": "899",
    "ref": "CLT · Art. 899",
    "area": "Trabalho",
    "q": "A sociedade empresária Viação Cruzeiro Ltda. foi condenada em primeira instância ao pagamento de diversas verbas trabalhistas a um ex-empregado, totalizando o valor de R$ 80.000,00. A reclamada, inconformada com a decisão, deseja interpor Recurso Ordinário. A sociedade empresária, que não se encontra em situação de recuperação judicial, nem falência, nem é beneficiária da justiça gratuita, consultou você, como advogado(a), para conhecer as condições necessárias para o regular processamento do Recurso Ordinário, bem como as consequências se as condições não forem observadas. Quanto à orientação a ser dada, assinale a afirmativa correta.",
    "alts": [
      "Ela deverá recolher apenas o valor das custas processuais, pois o depósito recursal só é exigível em fase de execução, após a liquidação da sentença.",
      "Ela está isenta do recolhimento do depósito recursal, pois o valor da condenação é inferior a 100 salários mínimos, devendo recolher apenas as custas processuais.",
      "Ela tem o direito de parcelar o valor do depósito recursal em até seis vezes, mediante comprovação de dificuldade financeira, mas o recolhimento das custas deve ser integral.",
      "Ela deverá efetuar o pagamento das custas processuais e do depósito recursal de forma integral, no prazo e nos valores corretos, sob pena de não conhecimento do recurso por deserção."
    ],
    "certa": 3,
    "porque": "Custas e depósito recursal integrais sob pena de deserção (CLT · Art. 899).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 78"
  },
  {
    "id": "real-fgv-oab47-q79",
    "leiId": "clt",
    "numero": "895",
    "ref": "CLT · Art. 895",
    "area": "Trabalho",
    "q": "Paulo, empregado de uma microempresa, ajuizou reclamação trabalhista pleiteando o pagamento de horas extras e adicional de insalubridade. A sentença de primeira instância julgou parcialmente procedentes os pedidos, condenando a microempresa apenas ao pagamento das horas extras, mas indeferindo o adicional de insalubridade. A microempresa, inconformada com a condenação, interpôs Recurso Ordinário dentro do prazo legal. Paulo, embora insatisfeito com o indeferimento do adicional de insalubridade, não interpôs Recurso Ordinário no prazo. Após a notificação para contrarrazoar o recurso da microempresa, Paulo manifestou o desejo de também recorrer da decisão para pleitear o adicional de insalubridade. Você é consultado, como advogado(a) do reclamante, sobre a possibilidade de Paulo apresentar o recurso neste momento processual. Quanto à orientação a ser dada, assinale a afirmativa correta.",
    "alts": [
      "Paulo poderá interpor Embargos de Declaração, pois ainda não houve o trânsito em julgado da decisão, e essa medida permitirá a rediscussão da matéria relativa ao adicional de insalubridade.",
      "Paulo poderá interpor Recurso de Revista, pois a decisão de primeiro grau já foi proferida e a microempresa já recorreu, o que garante a abertura da instância superior para a análise de todas as matérias controvertidas.",
      "Paulo poderá interpor Recurso Ordinário na modalidade adesiva, dentro do prazo das contrarrazões ao recurso principal da microempresa, pois o Recurso Adesivo segue a sorte do principal e permite a impugnação da parte da sentença que lhe foi desfavorável.",
      "Paulo não poderá mais recorrer, pois o prazo para interpor o Recurso Ordinário já se encerrou, operando-se a preclusão temporal para a sua manifestação de inconformismo com a sentença, podendo apenas se manifestar em contrarrazões sobre o recurso da microempresa."
    ],
    "certa": 2,
    "porque": "Recurso ordinário adesivo no prazo das contrarrazões (CLT · Art. 895).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 79"
  },
  {
    "id": "real-fgv-oab47-q80",
    "leiId": "clt",
    "numero": "877",
    "ref": "CLT · Art. 877",
    "area": "Trabalho",
    "q": "Após um Dissídio Coletivo de natureza econômica, foi proferida uma sentença normativa que estabeleceu novas condições de trabalho e reajustes salariais para os empregados da categoria profissional X na base territorial Y. A sociedade empresária Comércio Atacadista Brasileiro Ltda., que faz parte da categoria econômica abrangida pela sentença normativa, não cumpriu as novas condições e os reajustes salariais. Você é consultado, como advogado(a) de um empregado da sociedade empresária, sobre a medida judicial cabível para exigir o cumprimento das obrigações estabelecidas na sentença normativa. Quanto à orientação jurídica a ser dada, assinale a afirmativa correta.",
    "alts": [
      "O empregado individualmente, ou o sindicato da categoria profissional, pode ajuizar Ação de Cumprimento na Justiça do Trabalho para exigir o cumprimento das obrigações decorrentes da sentença normativa, sendo que o empregado não necessita de assistência sindical para ajuizar a ação.",
      "Não é cabível nenhuma medida judicial, pois a sentença normativa tem caráter meramente declaratório e não impõe obrigações diretas de pagamento, dependendo de acordo extrajudicial para sua efetivação.",
      "O empregado deverá necessariamente ajuizar uma reclamação trabalhista individual para pleitear as diferenças salariais e as demais verbas, pois a sentença normativa não possui eficácia executória direta para cada trabalhador.",
      "O sindicato da categoria profissional X deverá ajuizar uma Ação de Cumprimento em nome de todos os empregados, sendo esta a única medida cabível para exigir o cumprimento da sentença normativa. Questionário de percepção sobre a prova Este questionário é de preenchimento facultativo pelo examinando. exame. As questões têm como objetivo avaliar a qualidade e a adequação da Assinale suas respostas nos espaços próprios (canto inferior direito) A OAB e a FGV agradecem sua colaboração. 1 Na sua avaliação, o grau de dificuldade dessa prova foi A) muito fácil. B) fácil. C) médio. D) difícil. 2 Quanto à capacidade crítica e interpretativa, em relação ao cenário e ao ordenamento jurídico contemporâneo, essa prova foi A) plenamente satisfatória. B) satisfatória. C) pouco satisfatória. D) insatisfatória. 3 Considerando a extensão da prova em relação ao tempo total, você considera que ela foi A) muito longa. B) longa. C) adequada. D) curta. 4 Os enunciados das questões da prova estavam, em sua maioria, A) claros e de fácil entendimento. B) claros, mas sem objetividade. C) pouco claros e confusos. D) de difícil entendimento. 5 Em relação aos níveis de dificuldade das diferentes áreas (Civil, Penal, Trabalho, Administrativo etc.) você considera que A) todas tinham aproximadamente o mesmo nível. B) algumas estavam mais difíceis do que outras. C) uma ou mais estava(m) bem mais difícil(eis) do que as outras. D) todas apresentavam níveis desiguais. Como se trata de mera pesquisa, não influi no resultado final do prova que você acabou de realizar. da sua folha de respostas. 6 As informações/instruções para a resolução dessa prova foram A) suficientes e adequadas. B) suficientes, mas um tanto excessivas. C) pouco claras e um tanto inadequadas. D) confusas e inadequadas. 7 A dificuldade preponderante que você encontrou para responder às questões dessa prova foi A) o desconhecimento do conteúdo. B) a forma diferente de abordagem do conteúdo. C) a falta de motivação para fazer a prova. D) nenhuma, pois não tive qualquer tipo de dificuldade. 8 Considerando sua preparação para esta prova, você conclui que A) não estudou a maioria dos conteúdos abordados. B) estudou a maioria dos conteúdos abordados, mas não os assimilou suficientemente. C) estudou e assimilou grande parte dos conteúdos abordados. D) estudou e assimilou todos os conteúdos abordados. 9 O tempo gasto para você concluir a prova foi A) menos de três horas. B) entre três e quatro horas. C) entre quatro e cinco horas. D) não consegui terminar. 10 Para você, o layout (formatação e diagramação) dessa prova estava A) muito bom. B) bom. C) regular. D) ruim."
    ],
    "certa": 0,
    "porque": "Ação de cumprimento de sentença normativa (CLT · Art. 877).",
    "origem": "real",
    "fonte": "FGV · OAB 47º Exame · Questão 80"
  }
];
