// Questões REAIS de prova oficial pública — LOTE 5 (2027-01-02):
// FGV, Exame de Ordem Unificado OAB 36º (23/10/2022), 1ª fase,
// Tipo 1 (Branca).
// Caderno e gabarito oficiais (s.oab.org.br):
// 36 caderno  https://s.oab.org.br/arquivos/2022/10/b55943fe-c219-4ab7-865f-807ead919827.pdf
// 36 gabarito https://s.oab.org.br/arquivos/2022/10/197cfac1-bc06-4127-b817-f258b8d3b27e.pdf
// 36 comunicado de anulação (questões 50 e 51 do Tipo 1)
//             https://s.oab.org.br/arquivos/2022/11/9da74c34-8fdd-4d3b-9fe6-86c265eee7e4.pdf
// Hashes SHA-256 conferidos na coleta:
// 36 caderno  40b82f93a29dcd10f2733d355aeb080f1f307c7c5bdf3d48e2f321a16749fe37
// 36 gabarito 2f2605374cec3144f445afed938a127fddbd883ef8909795eaef02dc3457d227
// 36 comunicado 7ea7398a1424403d8032d663489dd5f4804e84435d03a05d9cf751e2090cc7de
// Nota sobre o gabarito: a página oficial do 36º exame lista o
// PDF acima como "Gabaritos Preliminares", sem PDF separado de
// gabaritos definitivos; o gabarito definitivo aqui aplicado é
// esse preliminar mantido, com as anulações das questões 50 e
// 51 confirmadas no comunicado oficial acima (07/11/2022).
// Examinadas 80; entraram 62 ligadas a artigo existente do
// pacote (31 leis).
// Fora: 18 — 2 anuladas (questões 50 e 51), 2 de Filosofia
// (questões 9 e 10) e 14 sem artigo claro no pacote (questões
// 1, 3 e 5: só Código de Ética e Disciplina/Regulamento Geral
// sem âncora no EAOAB; questão 18: Convenção Americana sobre
// Direitos Humanos; questão 20: Lei 13.445/2017 (Migração);
// questão 22: Lei 6.830/1980 (execução fiscal); questão 27:
// Lei 13.848/2019 (agências reguladoras); questão 29: Lei
// 12.846/2013 (anticorrupção); questão 31: ocupação temporária
// (Decreto-Lei 3.365/1941); questão 33: Lei 9.985/2000 (SNUC);
// questão 34: Lei 9.605/1998 (crimes ambientais); questão 48:
// nota promissória/Lei Uniforme de Genebra; questão 66: Lei
// 9.296/1996 (interceptação telefônica); questão 67: foro por
// prerrogativa de função de prefeito, juiz e promotor, sem
// artigo único claro no pacote).
// Licença/uso: questão de exame público com fonte citada, tese do
// ato oficial (Lei 9.610/1998, art. 8º, IV); nenhuma licença da
// FGV/OAB foi concedida nem é alegada — uso comercial em app pago
// pede confirmação de advogado (ver ATRIBUICOES.md). Enunciado e
// alternativas são os da prova; o "porque" é da Lexia, ligado ao
// artigo do pacote. Alternativas são embaralhadas na exibição.
// Integração em questoes.ts é do coordenador (este arquivo ainda
// não é importado).
import type { Questao } from "./questoes.ts";

export const QUESTOES_REAIS_LOTE5_OAB36: Questao[] = [
  {
    "id": "real-fgv-oab36-q2",
    "leiId": "estatuto-advocacia",
    "numero": "32",
    "ref": "EAOAB · Art. 32",
    "area": "Processo",
    "q": "O advogado João ajuizou uma lide temerária em favor de seu cliente Flávio. Sobre a responsabilização de João, assinale a afirmativa correta.",
    "alts": [
      "João será solidariamente responsável com Flávio apenas se provado conluio para lesar a parte contrária.",
      "João será solidariamente responsável com Flávio independentemente de prova de conluio para lesar a parte contrária.",
      "João será responsável subsidiariamente a Flávio apenas se provado conluio para lesar a parte contrária.",
      "Flávio será responsabilizado subsidiariamente a João independentemente de prova de conluio para lesar a parte contrária."
    ],
    "certa": 0,
    "porque": "Na lide temerária, o advogado só é solidariamente responsável com o cliente se provado o conluio para lesar a parte contrária (EAOAB · Art. 32).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 2"
  },
  {
    "id": "real-fgv-oab36-q4",
    "leiId": "estatuto-advocacia",
    "numero": "15",
    "ref": "EAOAB · Art. 15",
    "area": "Processo",
    "q": "Recém formadas e inscritas na OAB, as amigas Fernanda e Júlia desejam ingressar no mercado de trabalho. Para tanto, avaliam se devem constituir sociedade unipessoal de advocacia ou atuar em sociedade simples de prestação de serviços de advocacia. Constituída a sociedade, Fernanda e Júlia deverão observar que",
    "alts": [
      "a sociedade unipessoal de advocacia adquire personalidade jurídica com o registro aprovado dos seus atos constitutivos no cartório de registro civil de pessoas jurídicas, sujeito a homologação da OAB.",
      "as procurações devem ser outorgadas à sociedade de advocacia e indicar individualmente os advogados que dela façam parte.",
      "poderão integrar simultaneamente uma sociedade de advogados e uma sociedade unipessoal de advocacia com sede na mesma área territorial do respectivo Conselho Seccional.",
      "os advogados integrantes da sociedade não poderão representar em juízo clientes de interesses opostos."
    ],
    "certa": 3,
    "porque": "Advogados integrantes da mesma sociedade não podem representar em juízo clientes de interesses opostos (EAOAB · Art. 15).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 4"
  },
  {
    "id": "real-fgv-oab36-q6",
    "leiId": "estatuto-advocacia",
    "numero": "58",
    "ref": "EAOAB · Art. 58",
    "area": "Processo",
    "q": "A diretoria de certa subseção da OAB emitiu decisão no âmbito de suas atribuições. Irresignados, os interessados desejavam manejar recurso em face de tal decisão. Sobre a hipótese, assinale a afirmativa correta.",
    "alts": [
      "A competência privativa para julgar, em grau de recurso, questão decidida pela diretoria da subseção é do Conselho Federal da OAB.",
      "A competência privativa para julgar, em grau de recurso, questão decidida pela diretoria da subseção é do Presidente do Conselho Seccional respectivo da OAB.",
      "A competência privativa para julgar, em grau de recurso, questão decidida pela diretoria da subseção é do Conselho Seccional respectivo da OAB.",
      "A decisão proferida pela diretoria da subseção é irrecorrível."
    ],
    "certa": 2,
    "porque": "Compete privativamente ao Conselho Seccional julgar, em grau de recurso, as questões decididas pelas diretorias das Subseções (EAOAB · Art. 58).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 6"
  },
  {
    "id": "real-fgv-oab36-q7",
    "leiId": "estatuto-advocacia",
    "numero": "21",
    "ref": "EAOAB · Art. 21",
    "area": "Processo",
    "q": "Hildegardo dos Santos, advogado, é contratado em regime de dedicação exclusiva como empregado da sociedade XPTO Advogados Associados. Em tal condição, Hildegardo atuou no patrocínio dos interesses de cliente da sociedade de advogados que se sagrou vencedor em demanda judicial. Hildegardo, diante dessa situação, tem dúvidas a respeito do destino dos honorários de sucumbência que perceberá, a serem pagos pela parte vencida na demanda judicial. Ao consultar a legislação aplicável, ele ficou sabendo que os honorários",
    "alts": [
      "serão devidos à sociedade empregadora.",
      "constituem direito pessoal do advogado empregado.",
      "serão devidos à sociedade empregadora, podendo ser partilhados com o advogado empregado, caso estabelecido em acordo coletivo ou convenção coletiva.",
      "serão partilhados entre o advogado empregado e a sociedade empregadora, na forma estabelecida em acordo."
    ],
    "certa": 3,
    "porque": "Os honorários de sucumbência percebidos por advogado empregado de sociedade de advogados são partilhados entre ele e a empregadora, na forma estabelecida em acordo (EAOAB · Art. 21).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 7"
  },
  {
    "id": "real-fgv-oab36-q8",
    "leiId": "estatuto-advocacia",
    "numero": "2-A",
    "ref": "EAOAB · Art. 2º-A",
    "area": "Processo",
    "q": "O advogado Francisco Campos, acadêmico respeitado no universo jurídico, por solicitação do Presidente da Comissão de Constituição e Justiça da Câmara de Deputados, realizou estudos e sugestões para a alteração de determinado diploma legal. Sobre a atividade realizada por Francisco Campos, assinale a afirmativa correta.",
    "alts": [
      "A contribuição de Francisco dá-se como a de qualquer cidadão, não se configurando atividade da advocacia, dentre as elencadas no Estatuto da Advocacia e da OAB.",
      "É vedada ao advogado a atividade mencionada junto ao Poder Legislativo.",
      "A referida contribuição de Francisco é autorizada apenas se Francisco for titular de mandato eletivo, hipótese em que, no que se refere ao exercício da advocacia, ele estará impedido.",
      "Enquanto advogado, é legítimo a Francisco contribuir com a elaboração de normas jurídicas, no âmbito dos Poderes da República."
    ],
    "certa": 3,
    "porque": "O advogado pode contribuir com o processo legislativo e com a elaboração de normas jurídicas, no âmbito dos Poderes da República (EAOAB · Art. 2º-A).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 8"
  },
  {
    "id": "real-fgv-oab36-q11",
    "leiId": "constituicao-federal",
    "numero": "136",
    "ref": "CF/88 · Art. 136",
    "area": "Constitucional",
    "q": "Dois Estados de determinada região do Brasil foram atingidos por chuvas de tal magnitude que o fenômeno foi identificado como calamidade de grandes proporções na natureza. A ocorrência gerou graves ameaças à ordem pública, e o Presidente da República, após ouvir o Conselho da República e o de Defesa Nacional, decretou o estado de defesa, a fim de reestabelecer a paz social. No decreto instituidor, indicou, como medida coercitiva, a ocupação e o uso temporário de bens e serviços públicos dos Estados atingidos, sem direito a qualquer ressarcimento ou indenização por danos e custos decorrentes. Segundo o sistema jurídico-constitucional brasileiro, no caso em análise,",
    "alts": [
      "houve violação ao princípio federativo, já que o uso e a ocupação em tela importam em violação à autonomia dos Estados atingidos pela calamidade natural de grandes proporções.",
      "a medida coercitiva é constitucional, pois a decretação de estado de defesa confere à União poderes amplos para combater, durante um prazo máximo de noventa dias, as causas geradoras da crise.",
      "a medida coercitiva em tela viola a ordem constitucional, pois a União deve ser responsabilizada pelos danos e custos decorrentes da ocupação e uso temporário de bens e serviços de outros entes.",
      "a medida coercitiva, nos termos acima apresentados, somente será constitucional se houver prévia e expressa autorização de ambas as casas do Congresso Nacional."
    ],
    "certa": 2,
    "porque": "No estado de defesa, a ocupação e o uso temporário de bens e serviços públicos são admitidos, mas a União responde pelos danos e custos decorrentes (CF/88 · Art. 136).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 11"
  },
  {
    "id": "real-fgv-oab36-q12",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Martinez, cidadão espanhol, foi convidado por XYZ, universidade privada de Direito, situada no Brasil, para ministrar a disciplina Direito Constitucional. Para tanto, ele estabeleceu residência em solo brasileiro. Após 2 (dois) anos lecionando na referida instituição de ensino, apesar de possuir qualificação adequada para o exercício do magistério, Martinez é surpreendido em suas redes sociais com graves alegações de exercício ilegal da profissão. Sobre a questão em comento, com base no texto constitucional, assinale a afirmativa correta.",
    "alts": [
      "Martinez, na condição de estrangeiro residente no Brasil, goza de todos os direitos fundamentais e políticos assegurados pela Constituição de 1988 aos brasileiros natos e naturalizados, podendo, em consequência, lecionar na universidade de Direito XYZ.",
      "Apesar de restringir o exercício de determinados direitos por parte dos estrangeiros, a Constituição de 1988 assegura a Martinez o livre exercício de sua profissão, desde que preencha os requisitos legais exigidos.",
      "A Constituição de 1988, ainda que assegure a autonomia didático-científica das universidades, exige prévia naturalização do estrangeiro Martinez para que possa atuar no ensino superior de ensino.",
      "A ordem constitucional permite que Martinez, na condição de estrangeiro residente no Brasil, desempenhe livremente sua profissão, mas condiciona tal direito à prova de residência em solo brasileiro por, no mínimo, 04 (quatro) anos."
    ],
    "certa": 1,
    "porque": "É livre o exercício de qualquer trabalho, ofício ou profissão, atendidas as qualificações profissionais que a lei estabelecer, também para o estrangeiro residente (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 12"
  },
  {
    "id": "real-fgv-oab36-q13",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Antônio foi condenado em definitivo pela prática de diversos crimes em concurso material. Além da privação da liberdade, também foi condenado, cumulativamente, à pena de multa e à obrigação de ressarcir os danos causados às vítimas das práticas criminosas. Em caso de falecimento de Antônio, com base no texto constitucional, é correto afirmar que,",
    "alts": [
      "à exceção das penas privativas de liberdade, todas as demais podem ser estendidas aos sucessores de Antônio até o limite do valor do patrimônio transferido.",
      "pelo princípio da intransmissibilidade da pena, nenhuma das obrigações ou penas decorrentes da prática criminosa pode ser transferida aos sucessores de Antônio.",
      "apenas a pena de multa e obrigações de cunho patrimonial podem ser estendidas aos sucessores de Antônio até o limite do valor do patrimônio transferido.",
      "a obrigação de reparar os danos causados às vítimas pode ser estendida aos sucessores de Antônio e contra eles executada até o limite do valor do patrimônio transferido."
    ],
    "certa": 3,
    "porque": "Nenhuma pena passará da pessoa do condenado, mas a obrigação de reparar o dano pode ser estendida aos sucessores até o limite do valor do patrimônio transferido (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 13"
  },
  {
    "id": "real-fgv-oab36-q14",
    "leiId": "constituicao-federal",
    "numero": "103",
    "ref": "CF/88 · Art. 103",
    "area": "Constitucional",
    "q": "O governador do Estado Alfa pretendia criar um novo município no âmbito do seu estado. No entanto, tinha conhecimento de que o Art. 18, § 4º, da CRFB/88, que trata dessa temática, é classificado como norma de eficácia limitada, que ainda está pendente de regulamentação por lei complementar a ser editada pela União. Em razão dessa constatação, resolve ajuizar Ação Direta de Inconstitucionalidade por Omissão (ADO), perante o Supremo Tribunal Federal (STF), com o intuito de sanar a omissão legislativa. Ao analisar a referida ADO, o STF, por maioria absoluta de seus membros, reconhece a omissão legislativa. Diante dessa narrativa, assinale a opção que está de acordo com o sistema brasileiro de controle de constitucionalidade.",
    "alts": [
      "O STF, com o objetivo de combater a síndrome da ineficácia das normas constitucionais, deverá dar ciência ao Poder Legislativo para a adoção das providências necessárias à concretização do texto constitucional, obrigando-o a editar a norma faltante em trinta dias.",
      "O STF, em atenção ao princípio da separação de poderes, deverá dar ciência ao Poder Legislativo para a adoção das providências necessárias à concretização da norma constitucional.",
      "O STF, a exemplo do que se verifica no mandado de injunção, atuando como legislador positivo, deverá suprir a omissão inconstitucional do legislador democrático, criando a norma inexistente que regula a constituição de novos municípios, o que obsta a atuação legislativa superveniente.",
      "A referida ação deveria ter sido julgada inepta, na medida em que somente as normas constitucionais de eficácia contida podem ser objeto de Ação Direta de Inconstitucionalidade por Omissão."
    ],
    "certa": 1,
    "porque": "Declarada a inconstitucionalidade por omissão, o STF dá ciência ao Poder Legislativo para a adoção das providências necessárias, sem impor prazo nem suprir a omissão (CF/88 · Art. 103).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 14"
  },
  {
    "id": "real-fgv-oab36-q15",
    "leiId": "constituicao-federal",
    "numero": "103",
    "ref": "CF/88 · Art. 103",
    "area": "Constitucional",
    "q": "O atual governador do Estado Delta entende que, de acordo com a CRFB/88, a matéria enfrentada pela Lei X, de 15 de agosto de 2017, aprovada pela Assembleia Legislativa de Delta, seria de iniciativa privativa do Chefe do Poder Executivo estadual. Porém, na oportunidade, o projeto de lei foi proposto por um deputado estadual. Sem saber como proceder, o atual Chefe do Poder Executivo buscou auxílio junto ao Procurador-geral do Estado Delta, que, com base no sistema jurídico-constitucional brasileiro, afirmou que o Governador",
    "alts": [
      "poderá tão somente ajuizar uma ação pela via difusa de controle de constitucionalidade, pois, no caso em tela, não possui legitimidade para propor ação pela via concentrada.",
      "poderá, pela via política, requisitar ao Poder Legislativo do Estado Delta que suspenda a eficácia da referida Lei X, porque, no âmbito jurídico, nada pode ser feito.",
      "poderá propor uma ação direta de inconstitucionalidade perante o Supremo Tribunal Federal, alegando vício de iniciativa, já que possui legitimidade para tanto.",
      "não poderá ajuizar qualquer ação pela via concentrada, já que apenas a Mesa da Assembleia Legislativa de Delta possuiria legitimidade constitucional para tanto."
    ],
    "certa": 2,
    "porque": "O governador de Estado é legitimado para propor ação direta de inconstitucionalidade perante o STF, inclusive por vício de iniciativa (CF/88 · Art. 103).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 15"
  },
  {
    "id": "real-fgv-oab36-q16",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Um órgão público, detentor de banco de dados com informações passíveis de serem transmitidas a terceiros, possuía informações inexatas a respeito de João. Em razão disso, ele dirige petição ao referido órgão solicitando que providenciasse a devida retificação. A petição seguiu acompanhada dos documentos que informavam os dados corretos sobre a pessoa de João. Como o órgão público indeferiu tanto o pedido inicial quanto o recurso administrativo interposto, João contratou você, como advogado(a), para ajuizar a medida judicial cabível. Agindo em conformidade com o sistema jurídico-constitucional brasileiro, você",
    "alts": [
      "ajuizou um Habeas Data, esclarecendo que o Mandado de Segurança, por ser um remédio de caráter residual, não seria o instrumento adequado para aquela situação específica, em que se almejava retificar informações pessoais.",
      "ajuizou uma Ação Ordinária, informando a João ser esta a única solução processual passível de atingir os objetivos pretendidos, já que a comprovação do direito líquido e certo pressupõe a dilação probatória.",
      "impetrou Mandado de Segurança, tendo o cuidado de observar que a impetração se desse dentro do prazo decadencial de 120 dias do conhecimento, por João, do improvimento do recurso.",
      "informou a João que a situação em tela é uma exceção à possibilidade de resolução no âmbito da esfera judicial, sendo que sua solução obrigatoriamente se esgota na esfera administrativa."
    ],
    "certa": 0,
    "porque": "O habeas data é o remédio para retificar dados pessoais constantes de registros ou bancos de dados de entidades governamentais ou de caráter público (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 16"
  },
  {
    "id": "real-fgv-oab36-q17",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Roberto, cidadão brasileiro, toma conhecimento que um órgão público federal está contratando uma conhecida empreiteira do Estado Delta para a realização de obras sem promover o regular procedimento licitatório. A fim de proteger o interesse público, busca obter maiores informações junto aos setores competentes do próprio órgão. Sem sucesso, passa a considerar a hipótese de ajuizar uma Ação Popular a fim de anular os atos de contratação, bem como buscar o ressarcimento dos cofres públicos por eventuais danos patrimoniais. Antes de fazê-lo, no entanto, quer saber as consequências referentes ao pagamento de custas judiciais e do ônus de sucumbência, caso não obtenha sucesso na causa. Você, como advogado(a), então, explica-lhe que, segundo o sistema jurídico-constitucional brasileiro, caso não obtenha sucesso na causa,",
    "alts": [
      "não terá que arcar com as custas judiciais e com o ônus de sucumbência, posto que o interesse que o move na causa é revestido de inequívoca boa-fé, em defesa do interesse público.",
      "somente terá que arcar com as custas judiciais, mas não com os ônus sucumbenciais, posto se tratar de um processo de natureza constitucional que visa a salvaguardar o interesse social.",
      "terá que arcar com as custas judiciais e com o ônus de sucumbência, como ocorre ordinariamente no âmbito do sistema processual brasileiro.",
      "não terá que arcar com qualquer custo, considerando que a Constituição Federal de 1988 concede aos brasileiros isenção de custas em todos os chamados remédios constitucionais."
    ],
    "certa": 0,
    "porque": "O autor de ação popular, salvo comprovada má-fé, é isento de custas judiciais e do ônus da sucumbência (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 17"
  },
  {
    "id": "real-fgv-oab36-q19",
    "leiId": "constituicao-federal",
    "numero": "210",
    "ref": "CF/88 · Art. 210",
    "area": "Constitucional",
    "q": "O prefeito de Caápuera determinou que a escola municipal que atende as crianças das comunidades indígenas da região realize o processo educacional exclusivamente em Língua Portuguesa. Uma organização não governamental contrata você, como advogado(a), para atuar na proteção dos direitos dos povos indígenas. Assim, com base no que dispõe a CRFB/88, cabe a você esclarecer que",
    "alts": [
      "a Constituição Federal de 88 determina que o ensino fundamental regular seja ministrado apenas em Língua Portuguesa, mesmo para as tribos ou comunidades indígenas.",
      "apenas por determinação da Fundação Nacional do Índio, órgão do governo federal, a escola que presta ensino fundamental regular às comunidades indígenas será obrigada a utilizar suas línguas maternas.",
      "o Estado tem o dever de ministrar o ensino fundamental regular em Língua Portuguesa, mas nada impede que uma organização não governamental ofereça reforço escolar na língua materna dos índios.",
      "o ensino fundamental regular deve ser ministrado em Língua Portuguesa, mas é assegurado às comunidades indígenas também a utilização de suas línguas maternas e de seus processos próprios de aprendizagem."
    ],
    "certa": 3,
    "porque": "O ensino fundamental regular é ministrado em língua portuguesa, asseguradas às comunidades indígenas também suas línguas maternas e processos próprios de aprendizagem (CF/88 · Art. 210).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 19"
  },
  {
    "id": "real-fgv-oab36-q21",
    "leiId": "lindb",
    "numero": "10",
    "ref": "LINDB · Art. 10",
    "area": "Civil",
    "q": "Um brasileiro, casado com uma espanhola, faleceu durante uma viagem de negócios a Paris. O casal tinha dois filhos nascidos na Espanha e era domiciliado em Portugal. Ele deixou bens no Brasil. Assinale a opção que indica a lei que regulará a sucessão por morte.",
    "alts": [
      "A brasileira.",
      "A espanhola.",
      "A francesa.",
      "A portuguesa."
    ],
    "certa": 3,
    "porque": "A sucessão por morte obedece à lei do país em que domiciliado o defunto, qualquer que seja a natureza e a situação dos bens (LINDB · Art. 10).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 21"
  },
  {
    "id": "real-fgv-oab36-q23",
    "leiId": "ctn",
    "numero": "138",
    "ref": "CTN · Art. 138",
    "area": "Tributário",
    "q": "Em 10 de maio de 2020, a sociedade empresária ABC Ltda. sofre fiscalização federal e, ao final, é autuada em R$ 100.000,00, além de multa e respectivos encargos, a título de Imposto sobre Produtos Industrializados (IPI) devido referente ao exercício de 2019, por omissão do envio mensal das informações fiscais em DCTF - Declaração de Débitos e Créditos Tributários Federais -, bem como por falta de pagamento daquele imposto. Em 20 de junho de 2020, a empresa recebe notificação de pagamento no prazo de 30 dias. Você, como advogado(a) da sociedade empresária, é chamado(a) para defender os interesses da empresa nesse processo no mesmo dia da notificação, pretendendo adotar providências logo no dia seguinte e refletindo sobre a possibilidade de adotar o mecanismo da denúncia espontânea prevista no Código Tributário Nacional (CTN). Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "Poderá ser adotado o mecanismo de denúncia espontânea, já que ainda não foi ajuizada a ação de execução fiscal.",
      "Poderá ser adotado o mecanismo de denúncia espontânea, já que ainda se está dentro do prazo de pagamento.",
      "Não poderá mais ser adotado o mecanismo de denúncia espontânea após o início de qualquer procedimento administrativo ou medida de fiscalização relacionados com a infração.",
      "Não poderá mais ser adotado o mecanismo de denúncia espontânea, pois o limite legal para adoção deste benefício é de 40 salários mínimos."
    ],
    "certa": 2,
    "porque": "Não se considera espontânea a denúncia apresentada após o início de qualquer procedimento administrativo ou medida de fiscalização relacionados com a infração (CTN · Art. 138).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 23"
  },
  {
    "id": "real-fgv-oab36-q24",
    "leiId": "ctn",
    "numero": "81",
    "ref": "CTN · Art. 81",
    "area": "Tributário",
    "q": "O Município Beta, após realizar uma grande obra pública de recuperação, ampliação e melhoramentos da praça central do bairro Gama, custeada com recursos próprios, no valor de quinhentos mil reais, e que promoveu uma valorização dos imóveis apenas nesse bairro, decidiu cobrar uma contribuição de melhoria. O referido tributo, instituído mediante lei ordinária específica, foi cobrado de todos os 5 mil proprietários de imóveis privados daquela cidade, em um valor fixo de 200 reais para cada um. José, advogado e morador do bairro Delta, bastante distante do bairro Gama, se insurge contra a referida contribuição de melhoria. Diante desse cenário, a referida contribuição de melhoria",
    "alts": [
      "foi corretamente instituída, pois decorre de previsão legal específica, tendo como fato gerador a obra pública realizada.",
      "foi corretamente instituída, pois respeitou o princípio da igualdade tributária ao adotar o mesmo valor para todos os contribuintes da cidade.",
      "foi incorretamente instituída, por ter atingido imóveis que não se valorizaram por decorrência da obra pública e por ter cobrado valor cujo somatório é superior ao custeio da obra.",
      "foi incorretamente instituída, pois só pode ser cobrada nos casos em que a obra pública seja exclusivamente para abertura, alargamento, pavimentação ou iluminação de vias públicas."
    ],
    "certa": 2,
    "porque": "A contribuição de melhoria tem como limite total a despesa da obra e como limite individual a valorização de cada imóvel beneficiado, não podendo atingir imóveis não valorizados (CTN · Art. 81).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 24"
  },
  {
    "id": "real-fgv-oab36-q25",
    "leiId": "constituicao-federal",
    "numero": "150",
    "ref": "CF/88 · Art. 150",
    "area": "Tributário",
    "q": "A Secretaria da Receita Federal do Brasil lavrou, em 2022, auto de infração de um milhão de reais em face da sociedade empresária Maçã Ltda. por não ter recolhido o Imposto de Importação (II) e a Contribuição Social Sobre Lucro Líquido (CSLL) referentes ao ano de 2021, incidentes sobre a comercialização de livros eletrônicos (e-books) por ela importados e comercializados no país. O departamento jurídico da sociedade autuada contrata você, como advogado(a), para emitir parecer para fundamentar sua defesa. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "O II e a CSLL são indevidos, pois os livros eletrônicos (e-books) se enquadram na imunidade tributária dos livros.",
      "Apenas o II é indevido, pois os livros eletrônicos (e-books) se enquadram na imunidade tributária dos livros.",
      "Apenas a CSLL é indevida, pois os livros eletrônicos (e-books) se enquadram na imunidade tributária dos livros.",
      "O II e a CSLL são devidos, pois os livros eletrônicos (e-books) não se enquadram na imunidade tributária dos livros."
    ],
    "certa": 1,
    "porque": "A imunidade tributária dos livros alcança os livros eletrônicos, afastando o imposto de importação, mas não a contribuição social sobre o lucro líquido (CF/88 · Art. 150).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 25"
  },
  {
    "id": "real-fgv-oab36-q26",
    "leiId": "constituicao-federal",
    "numero": "149",
    "ref": "CF/88 · Art. 149",
    "area": "Tributário",
    "q": "A Assembleia Legislativa do Estado Beta irá votar, em 2022, um projeto de lei ordinária para a criação de sua própria contribuição social previdenciária, para custeio do regime próprio de previdência social estadual, a ser cobrada dos seus servidores ativos, dos aposentados e dos pensionistas. Antes, porém, submete o referido projeto de lei ordinária para análise da Comissão de Constituição e Justiça daquela Casa Legislativa, para emissão de parecer sobre a constitucionalidade daquele tributo. Diante desse cenário, a referida contribuição social previdenciária",
    "alts": [
      "poderia ser criada por lei ordinária e ser cobrada de servidores ativos, dos aposentados e dos pensionistas.",
      "poderia ser criada por lei ordinária, mas só poderia ser cobrada de servidores ativos.",
      "não poderia ser criada por lei ordinária, mas poderia ser cobrada de servidores ativos, dos aposentados e dos pensionistas.",
      "não poderia ser criada por lei ordinária e só poderia ser cobrada de servidores ativos."
    ],
    "certa": 0,
    "porque": "Os Estados instituirão, por meio de lei, contribuição para custeio do regime próprio de previdência, cobrada dos servidores ativos, aposentados e pensionistas (CF/88 · Art. 149).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 26"
  },
  {
    "id": "real-fgv-oab36-q28",
    "leiId": "constituicao-federal",
    "numero": "184",
    "ref": "CF/88 · Art. 184",
    "area": "Administrativo",
    "q": "José é proprietário de imóvel rural de enorme dimensão, mas totalmente improdutivo, que vem sendo objeto de constantes desmatamentos à revelia da legislação ambiental. O imóvel está localizado no Município Alfa do Estado Gama, sendo certo que os órgãos ambientais de ambos os entes federativos já vêm atuando em razão da supressão vegetal ilegal. Em seu imóvel, José não promove a utilização adequada dos recursos naturais disponíveis e a preservação do meio ambiente, nem mesmo realiza seu aproveitamento racional e adequado. Por estar descumprindo sua função social, nos termos da CRFB/88, o imóvel de José pode ser objeto de desapropriação",
    "alts": [
      "por interesse social, para fins de reforma agrária, mediante prévia e justa indenização em títulos da dívida agrária, cuja competência é da União.",
      "sanção, que consiste em punição ao particular por sua conduta imobiliária inconstitucional, mediante justa e prévia indenização, cuja competência é do Estado Gama.",
      "confisco, que consiste na retirada do bem do patrimônio do particular com sua incorporação ao patrimônio público, mediante justa e ulterior indenização, cuja competência é da União.",
      "por utilidade social e com caráter sancionador, mediante ulterior e justa indenização a ser paga por meio de precatório, cuja competência é do Município Alfa."
    ],
    "certa": 0,
    "porque": "Compete à União desapropriar por interesse social, para fins de reforma agrária, o imóvel rural que não cumpre sua função social, com indenização em títulos da dívida agrária (CF/88 · Art. 184).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 28"
  },
  {
    "id": "real-fgv-oab36-q30",
    "leiId": "processo-adm",
    "numero": "54",
    "ref": "Lei 9.784/1999 · Art. 54",
    "area": "Administrativo",
    "q": "Túlio era servidor público federal e falsificou documentos para, de má fé, obter a sua aposentadoria por tempo de contribuição junto ao Regime Próprio de Previdência Social – RPPS. Por não ter sido verificado o problema dos documentos, o pedido foi deferido pelo órgão competente de origem e, pouco depois, registrado perante o Tribunal de Contas da União – TCU, que não verificou o embuste e não conferiu oportunidade de manifestação para Túlio. Ocorre que, seis anos após o aludido registro, a Corte de Contas tomou conhecimento do ardil de Túlio e da nulidade dos documentos apresentados, razão pela qual instaurou processo administrativo para fins de anular o registro promovido em dissonância com o ordenamento jurídico. Diante dessa situação hipotética, aponte a assertiva correta.",
    "alts": [
      "A conduta do TCU foi irregular, na medida em que a aposentadoria de Túlio é ato administrativo simples, que não deveria ter sido submetido a registro perante a Corte de Contas.",
      "O exercício da autotutela, para fins de anular a aposentadoria de Túlio, não está fulminado pela decadência, diante de sua má-fé.",
      "O registro da aposentadoria de Túlio foi irregular, pois dependia da garantia da ampla defesa e contraditório perante o TCU.",
      "A anulação da aposentadoria não é mais viável, considerando que transcorrido o prazo prescricional de cinco anos para o exercício da pretensão."
    ],
    "certa": 1,
    "porque": "O direito da Administração de anular atos favoráveis aos destinatários decai em cinco anos, salvo comprovada má-fé do beneficiário (Lei 9.784/1999 · Art. 54).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 30"
  },
  {
    "id": "real-fgv-oab36-q32",
    "leiId": "improbidade",
    "numero": "12",
    "ref": "Lei 8.429/1992 · Art. 12",
    "area": "Administrativo",
    "q": "Na semana passada, o Ministério Público ajuizou ação em desfavor de Odorico, prefeito do Município Delta, em decorrência da prática de ato doloso de improbidade que causou enriquecimento ilícito. Após os devidos trâmites processuais, o Juízo de primeiro grau verificou a configuração dos elementos caracterizadores da improbidade, incluindo o dolo específico, razão pela qual aplicou as penalidades cominadas na legislação. Sobre as penalidades aplicadas ao prefeito Odorico, assinale a afirmativa correta.",
    "alts": [
      "É cabível a execução provisória da penalidade de perda da função pública, com seu imediato afastamento do cargo.",
      "Poderia ser aplicada a penalidade de suspensão de direitos políticos por prazo superior a quinze anos, em razão da presença de dolo específico.",
      "O Juízo de primeiro grau não poderia cumular as penalidades de suspensão dos direitos políticos e de proibição de contratar com a Administração, sob pena de bis in idem.",
      "O Juízo de primeiro grau poderia cumular a determinação de ressarcimento integral ao erário com a aplicação da penalidade de multa equivalente ao valor do acréscimo patrimonial."
    ],
    "certa": 3,
    "porque": "As sanções por improbidade podem ser aplicadas isolada ou cumulativamente, independentemente do ressarcimento integral do dano patrimonial (Lei 8.429/1992 · Art. 12).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 32"
  },
  {
    "id": "real-fgv-oab36-q35",
    "leiId": "codigo-civil",
    "numero": "1337",
    "ref": "CC · Art. 1.337",
    "area": "Civil",
    "q": "Otávio é proprietário e residente do apartamento 706, unidade imobiliária do condomínio edilício denominado União II, e é conhecido pelos vizinhos pelas festas realizadas durante a semana, que varam a madrugada. Na última comemoração, Otávio e seus convivas fizeram uso de entorpecentes e, em trajes incompatíveis com as áreas comuns do prédio, ficaram na escada do edifício cantando até a intervenção do síndico, que acionou a polícia para conter o grupo, que voltou para o apartamento de Otávio. No dia seguinte, o síndico convocou uma assembleia para avaliar as sanções a serem aplicadas ao condômino antissocial. Ficou decidido, pelo quórum de ¾, a aplicação de multa de cinco vezes o valor da contribuição mensal. Sobre a hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "A multa aplicada é indevida, pois apesar do comportamento de Otávio, ele é proprietário de unidade imobiliária autônoma, assim como os demais condôminos que deliberaram a multa em seu desfavor.",
      "O síndico poderia ter aplicado a multa de até cinco contribuições mensais, sem a convocação da assembleia.",
      "A aplicação da multa em face de Otávio é ilegal, pois a sanção deveria ser precedida por ação judicial para sua aplicação.",
      "O síndico aplicou corretamente a multa. Caso o comportamento antissocial de Otávio persista, a multa poderá ser majorada para até dez vezes o valor da contribuição mensal do condomínio."
    ],
    "certa": 3,
    "porque": "O condômino antissocial pode ser multado em até cinco vezes a contribuição mensal e, persistindo o comportamento, em até dez vezes (CC · Art. 1.337).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 35"
  },
  {
    "id": "real-fgv-oab36-q36",
    "leiId": "codigo-civil",
    "numero": "1245",
    "ref": "CC · Art. 1.245",
    "area": "Civil",
    "q": "Márcio vendeu um imóvel residencial, do qual era proprietário, para Sebastião. Animado com esse negócio, o comprador, músico, mencionou ao vendedor sua felicidade, pois passaria a residir em uma casa onde haveria espaço suficiente para colocar um piano. Porém, queixou-se de ainda não ter encontrado o instrumento ideal para comprar. Neste momento, Márcio comentou que sua filha, Fabiana, trabalhava com instrumentos musicais e estava buscando alguém interessado em adquirir um de seus pianos. Após breve contato com Fabiana, Sebastião foi até a casa dela, analisou o instrumento e gostou muito. Por tais razões, manifestou vontade de comprá-lo. Após as tratativas mencionadas, Márcio e Sebastião celebraram contrato de compra e venda de imóvel sob a forma de escritura pública lavrada em Cartório de Notas, com posterior pagamento integral do preço, devido ao vendedor, pelo comprador. De outro lado, Sebastião e Fabiana também celebraram contrato particular de compra e venda do piano, com posterior pagamento integral do valor pelo comprador e entrega por Fabiana do bem vendido. A respeito da situação apresentada, segundo o Código Civil, Sebastião adquiriu a propriedade",
    "alts": [
      "tanto do imóvel quanto a do piano, pela tradição dos referidos bens.",
      "do piano a partir da tradição desse bem, mas a do imóvel foi adquirida no momento em que se lavrou a escritura pública de compra e venda no Cartório de Notas.",
      "do piano a partir da tradição desse bem, mas a do imóvel será adquirida mediante registro do título translativo no Registro de Imóveis.",
      "tanto do imóvel quanto a do piano, a partir do momento em que assumiu a posse dos referidos bens."
    ],
    "certa": 2,
    "porque": "A propriedade do imóvel só se transfere pelo registro do título translativo no Registro de Imóveis; a do bem móvel, pela tradição (CC · Art. 1.245).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 36"
  },
  {
    "id": "real-fgv-oab36-q37",
    "leiId": "codigo-civil",
    "numero": "1584",
    "ref": "CC · Art. 1.584",
    "area": "Civil",
    "q": "Rodolfo e Marília estão casados desde 2005. Em 2010, nasceu Lorenzo, único filho do casal. No ano de 2020, eles resolveram se divorciar, após um período turbulento de discussões e mútuas relações extraconjugais. A única divergência entre o casal envolvia a guarda do filho, Lorenzo. Neste sentido, sublinhando-se que o pai e a mãe apresentam condições de exercício de tal função, relacionando-se bem com o filho e conseguindo separar seus problemas conjugais de seus deveres paternos e maternos – à luz do Código Civil, assinale a afirmativa correta.",
    "alts": [
      "Segundo a lei, o juiz, diante do conflito, deverá aplicar a guarda alternada entre Rodolfo e Marília.",
      "Como os pais desejam a guarda do menor e estão aptos a exercer o poder familiar, a lei determina a aplicação da guarda compartilhada, mesmo que não haja acordo entre eles.",
      "A lei determina a fixação da guarda compartilhada, mas, tendo em vista cuidar-se de divergência sobre a guarda, ela deve ser atribuída a Rodolfo ou a Marília, mas, diante do conflito, a guarda não deve ser atribuída a eles, em nenhuma hipótese.",
      "Caso Rodolfo e Marília não consigam decidir de modo consensual a quem caberá a guarda de Lorenzo, o juiz será obrigado a atribuí-la ou a um genitor ou ao outro, uma vez que inexiste hipótese de guarda compartilhada na lei brasileira."
    ],
    "certa": 1,
    "porque": "Não havendo acordo e estando ambos os genitores aptos, aplica-se a guarda compartilhada, mesmo diante de divergência entre os pais (CC · Art. 1.584).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 37"
  },
  {
    "id": "real-fgv-oab36-q38",
    "leiId": "codigo-civil",
    "numero": "929",
    "ref": "CC · Art. 929",
    "area": "Civil",
    "q": "João dirigia seu carro, respeitando todas as regras de trânsito, quando foi surpreendido por uma criança que atravessava a pista. Sendo a única forma de evitar o atropelamento da criança, João desviou seu veículo e acabou por abalroar um outro carro, que estava regularmente estacionado. Passado o susto e com a criança em segurança, João tomou conhecimento de que o carro com o qual ele havia colidido era dos pais daquela mesma criança. Diante das circunstâncias, João acreditou que não seria responsabilizado pelo dano material causado ao veículo dos pais. No entanto, para sua surpresa, os pais ingressaram com uma ação indenizatória, requerendo o ressarcimento pelos danos materiais. Diante da situação hipotética narrada, nos termos da legislação civil vigente, assinale a opção correta.",
    "alts": [
      "João cometeu um ato ilícito e, como consequência, deverá indenizar pelos danos materiais causados, visto inexistir causa excludente de ilicitude da sua conduta.",
      "A ação de João é lícita, pois agiu em estado de necessidade, evitando um mal maior e, sendo assim, não deverá indenizar os pais da criança.",
      "A ação de João é lícita, pois agiu em estado de necessidade, evitando um mal maior, porém subsiste o seu dever de indenizar os pais da criança.",
      "João cometeu um ato ilícito, porém o prejuízo deverá ser suportado pelos pais da criança."
    ],
    "certa": 1,
    "porque": "Quem age em estado de necessidade pratica ato lícito, e só tem direito à indenização o lesado que não foi culpado pelo perigo (CC · Art. 929).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 38"
  },
  {
    "id": "real-fgv-oab36-q39",
    "leiId": "codigo-civil",
    "numero": "267",
    "ref": "CC · Art. 267",
    "area": "Civil",
    "q": "João, Cláudia e Maria celebraram contrato de compra e venda de um carro com Carlos e Paula. Pelo respectivo contrato, Carlos e Paula se comprometeram, como devedores solidários, ao pagamento de R$ 50.000,00. Ficou estabelecido, ainda, solidariedade entre os credores João, Cláudia e Maria. Diante do enunciado, assinale a afirmativa correta.",
    "alts": [
      "O pagamento feito por Carlos ou por Paula não extingue a dívida, ainda que parcialmente.",
      "Qualquer dos credores tem direito a exigir e a receber de Carlos ou de Paula, parcial ou totalmente, a dívida comum.",
      "Impossibilitando-se a prestação por culpa de Carlos, extingue-se a solidariedade, e apenas este responde pelo equivalente.",
      "Carlos e Paula só se desonerarão pagando a todos os credores conjuntamente."
    ],
    "certa": 1,
    "porque": "Cada credor solidário tem direito a exigir de qualquer devedor solidário o cumprimento da prestação, parcial ou totalmente (CC · Art. 267).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 39"
  },
  {
    "id": "real-fgv-oab36-q40",
    "leiId": "codigo-civil",
    "numero": "53",
    "ref": "CC · Art. 53",
    "area": "Civil",
    "q": "João Paulo, Thiago, Ana e Tereza, amigos de infância, consultam um advogado sobre a melhor forma de, conjuntamente, desenvolverem atividade com o propósito de auxiliar na educação formal de jovens de uma comunidade da cidade ABC. Os amigos questionam se deveriam constituir uma pessoa jurídica para tal fim e informam ao advogado que gostariam de participar ativamente da administração e do desenvolvimento das atividades de educação. Além disso, os amigos concordam que a referida pessoa jurídica a ser constituída não deve ter finalidade lucrativa. Diante do cenário hipotético narrado, o advogado(a) deverá indicar",
    "alts": [
      "a necessidade de constituição de uma associação e alertar aos amigos que o custeio da referida associação deverá ser arcado por eles, tendo em vista a ausência de finalidade lucrativa.",
      "a necessidade de constituição de uma associação que poderá desenvolver atividade econômica, desde que a totalidade dos valores auferidos seja revertida para a própria associação.",
      "a constituição de uma fundação, porque é a modalidade mais adequada para que os amigos possam participar ativamente da administração e das atividades de educação.",
      "a constituição de uma fundação e alertar aos amigos que o custeio da referida fundação deverá ser arcado por eles, tendo em vista a ausência de finalidade lucrativa e a impossibilidade de aportes financeiros por outras pessoas que não pertencem à fundação."
    ],
    "certa": 1,
    "porque": "A associação se constitui pela união de pessoas para fins não econômicos, podendo desenvolver atividade econômica desde que os valores sejam revertidos para a própria associação (CC · Art. 53).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 40"
  },
  {
    "id": "real-fgv-oab36-q41",
    "leiId": "codigo-civil",
    "numero": "932",
    "ref": "CC · Art. 932",
    "area": "Civil",
    "q": "Henrique, mecânico da oficina Carro Bom, durante a manutenção do veículo de Sofia, deixado aos seus cuidados, arranhou o veículo acidentalmente, causando danos materiais à mesma. Ciente de que Henrique não tinha muitos bens materiais e que a execução em face de Henrique poderia ser frustrada, Sofia pretende ajuizar ação indenizatória em face da oficina Carro Bom. A esse respeito, é correto afirmar que Carro Bom responderá",
    "alts": [
      "pelos danos causados a Sofia, devendo-se perquirir se houve culpa em eligendo pela oficina de um preposto desqualificado.",
      "subsidiariamente pelos danos causados por Henrique, caso este não tenha bens suficientes para saldar a execução.",
      "objetivamente pelos danos, sendo vedado o regresso em face do mecânico que atuou culposamente, pois a oficina não poderá repassar o risco de seu negócio a terceiros.",
      "objetivamente pelos danos, sendo permitido o regresso em face do mecânico que atuou culposamente."
    ],
    "certa": 3,
    "porque": "O empregador responde objetivamente pelos danos causados por seu empregado no exercício do trabalho, com direito de regresso contra o causador culposo (CC · Art. 932).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 41"
  },
  {
    "id": "real-fgv-oab36-q42",
    "leiId": "eca",
    "numero": "229",
    "ref": "ECA · Art. 229",
    "area": "Infância",
    "q": "Maria deu à luz um bebê cujo nome ainda não havia escolhido. No momento do parto, o médico optou por escrever apenas “José” na pulseira de identificação do bebê. Ocorre que, por obra do destino, naquele mesmo dia, nasceram mais três bebês, dois dos quais foram nomeados pelos pais de José, e o médico acabou por confundir os bebês ao entregá-los às mães. Temeroso de que tal situação viesse a lhe criar problema, o médico escondeu de todos a confusão e entregou um dos bebês, ao acaso, para Maria amamentar, ficando a cargo do destino ser ele o correto ou não. A situação descrita revela, especificamente,",
    "alts": [
      "o cometimento de infração administrativa, consubstanciada em negligência profissional, passível de investigação ética, somente.",
      "a prática de crime específico previsto no ECA, consubstanciado na conduta de deixar o médico de identificar corretamente o neonato e a parturiente.",
      "a prática de crime do Código Penal, consubstanciado na conduta de falsidade ideológica ao obliterar as informações de identificação do neonato.",
      "a prática de crime do Código Penal, consubstanciado na conduta de falsidade documental pela certificação inverídica da identificação do neonato."
    ],
    "certa": 1,
    "porque": "É crime previsto no ECA o médico deixar de identificar corretamente o neonato e a parturiente por ocasião do parto (ECA · Art. 229).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 42"
  },
  {
    "id": "real-fgv-oab36-q43",
    "leiId": "eca",
    "numero": "49",
    "ref": "ECA · Art. 49",
    "area": "Infância",
    "q": "Luiza, hoje com cinco anos, foi adotada regularmente por Maria e Paulo quando tinha três anos. Ocorre que ambos os adotantes vieram a falecer em um terrível acidente automobilístico. Ciente disso, a mãe biológica de Luiza, que sempre se arrependera da perda da sua filha, manifestou-se em ter sua maternidade biológica restaurada. Com base nos fatos acima, assinale a afirmativa correta.",
    "alts": [
      "O falecimento dos pais adotivos conduz à imediata e automática restauração do poder familiar da ascendente biológica.",
      "O falecimento dos pais adotivos não restabelece o poder familiar dos pais naturais.",
      "O falecimento dos pais adotivos não transfere o poder familiar sobre o adotado supérstite ao parente mais próximo dos obituados, devendo ser reaberto processo de adoção.",
      "Falecendo ambos os pais e inexistindo parentes destes aptos à tutela, somente então se restaura o poder familiar dos pais naturais."
    ],
    "certa": 1,
    "porque": "A morte dos adotantes não restabelece o poder familiar dos pais naturais (ECA · Art. 49).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 43"
  },
  {
    "id": "real-fgv-oab36-q44",
    "leiId": "cdc",
    "numero": "49",
    "ref": "CDC · Art. 49",
    "area": "Consumidor",
    "q": "Bernardo adquiriu, mediante uso de cartão de crédito, equipamento de som conhecido como home theater. A compra, por meio do aplicativo do Magazin Novas Colinas S/A, conhecido como “loja virtual do Colinas”, foi realizada na sexta-feira e o produto entregue na terça-feira da semana seguinte. Na quarta-feira, dia seguinte ao do recebimento, Bernardo entrou em contato com o serviço de atendimento ao cliente para exercer seu direito de arrependimento. A atendente lhe comunicou que deveria ser apresentada uma justificativa para o arrependimento dentre aquelas elaboradas pelo fornecedor. Essa foi a condição imposta ao consumidor para a devolução do valor referente à 1ª parcela do preço, já lançado na fatura do seu cartão de crédito. Com base nesta narrativa, em conformidade com a legislação consumerista, assinale a afirmativa correta.",
    "alts": [
      "O direito de arrependimento precisa ser motivado diante da comunicação de cancelamento da compra feita pelo consumidor ao fornecedor após o decurso de 48 (quarenta e oito) horas da realização da transação pelo aplicativo.",
      "Embora o direito de arrependimento não precise de motivação por ser potestativo, o fornecedor pode exigir do consumidor que lhe apresente uma justificativa, como condição para a realização da devolução do valor faturado.",
      "Em observância ao princípio da boa-fé objetiva, aplicável tanto ao fornecedor quanto ao consumidor, aquele não pode se opor ao direito de arrependimento, mas, em contrapartida, pode exigir do consumidor a motivação para tal ato.",
      "O direito de arrependimento não precisa ser motivado e foi exercido tempestivamente, devendo o fornecedor providenciar o cancelamento da compra e comunicar à administradora do cartão de crédito para que seja efetivado o estorno do valor."
    ],
    "certa": 3,
    "porque": "Na compra fora do estabelecimento, o consumidor pode desistir em sete dias do recebimento, sem motivação, com devolução dos valores pagos (CDC · Art. 49).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 44"
  },
  {
    "id": "real-fgv-oab36-q45",
    "leiId": "cdc",
    "numero": "28",
    "ref": "CDC · Art. 28",
    "area": "Consumidor",
    "q": "A sociedade empresária Cimento Montanha Ltda. integra, com outras cinco sociedades empresárias, um consórcio que atua na realização de obras de construção civil. Estruturas e Fundações Pinheiro Ltda., uma das sociedades consorciadas, foi responsabilizada em ação de responsabilidade civil por danos causados aos consumidores em razão de falhas estruturais em imóveis construídos no âmbito das atividades do consórcio, que apresentaram rachaduras, um dos quais desabou. Considerando as normas sobre a responsabilidade de sociedades integrantes de grupo econômico perante o consumidor, segundo o Código de Defesa do Consumidor, assinale a afirmativa correta.",
    "alts": [
      "Apenas a sociedade Estruturas e Fundações Pinheiro Ltda. poderá ser responsabilizada pelos danos aos consumidores, pois as demais consorciadas somente se obrigam nas condições previstas no respectivo contrato, respondendo cada uma por suas obrigações, sem solidariedade entre si.",
      "As sociedades integrantes do consórcio são solidariamente responsáveis pelas obrigações da sociedade Estruturas e Fundações Pinheiro Ltda., porém a responsabilidade delas perante o consumidor é sempre em caráter subsidiário.",
      "As sociedades integrantes do consórcio são solidariamente responsáveis, sem benefício de ordem entre elas, pelas obrigações da sociedade Estruturas e Fundações Pinheiro Ltda. perante os consumidores prejudicados, haja ou não previsão diversa no contrato respectivo.",
      "Apenas a sociedade Estruturas e Fundações Pinheiro Ltda. poderá ser responsabilizada pelos danos aos consumidores, pois as demais consorciadas só responderão solidariamente com a primeira se ficar comprovado a culpa de cada uma delas."
    ],
    "certa": 2,
    "porque": "As sociedades consorciadas são solidariamente responsáveis pelas obrigações perante o consumidor, sem benefício de ordem (CDC · Art. 28).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 45"
  },
  {
    "id": "real-fgv-oab36-q46",
    "leiId": "falencias",
    "numero": "95",
    "ref": "Lei 11.101/2005 · Art. 95",
    "area": "Empresarial",
    "q": "Cerâmica Água Doce do Norte teve sua falência requerida pelo Banco Boa Esperança S/A, em razão do não pagamento de cinco duplicatas que lhe foram endossadas por Castelo, Vivacqua & Cia. Os títulos estão protestados para fins falimentares e não se verificou pagamento até a data da citação. Ao ser citada, a sociedade devedora apresentou tempestivamente a contestação e, no mesmo prazo, em peça processual própria, requereu recuperação judicial, sem, contudo, se manifestar sobre a efetivação de depósito elisivo. Com base nas informações acima, a sociedade empresária",
    "alts": [
      "tinha a faculdade de pleitear sua recuperação judicial no prazo de contestação, ainda que não tivesse se manifestado pela efetivação de depósito elisivo.",
      "não deveria ter requerido sua recuperação judicial e sim ter efetuado o depósito elisivo, eliminando a presunção de insolvência para, somente após esse ato, pleitear recuperação judicial.",
      "deveria ter pleiteado sua recuperação judicial, pois o devedor pode se utilizar do benefício até o trânsito em julgado da sentença de falência, portanto, o pedido foi tempestivo e correto.",
      "estava impedida de requerer recuperação judicial, pois já havia, na data do pedido de recuperação, requerimento de falência contra si, ajuizado pelo credor da duplicatas."
    ],
    "certa": 0,
    "porque": "Dentro do prazo de contestação ao pedido de falência, o devedor pode pleitear sua recuperação judicial, independentemente de depósito elisivo (Lei 11.101/2005 · Art. 95).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 46"
  },
  {
    "id": "real-fgv-oab36-q47",
    "leiId": "codigo-civil",
    "numero": "1085",
    "ref": "CC · Art. 1.085",
    "area": "Empresarial",
    "q": "A sociedade Corinto & Curvelo Ltda. é composta apenas por dois sócios, sendo o sócio Corinto titular de 40% do capital e o sócio Curvelo titular do restante. Nesta situação, a exclusão extrajudicial motivada do sócio minoritário de sociedade limitada poderá ser realizada pelo sócio Curvelo, independentemente de ter havido",
    "alts": [
      "justa causa, ou seja, de modo discricionário.",
      "previsão no contrato de exclusão por justa causa.",
      "alteração do contrato social.",
      "reunião ou assembleia especial para esse fim."
    ],
    "certa": 3,
    "porque": "Na sociedade limitada com apenas dois sócios, a exclusão extrajudicial do minoritário dispensa reunião ou assembleia especial para esse fim (CC · Art. 1.085).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 47"
  },
  {
    "id": "real-fgv-oab36-q49",
    "leiId": "codigo-civil",
    "numero": "1166",
    "ref": "CC · Art. 1.166",
    "area": "Empresarial",
    "q": "Pedro Laurentino deseja constituir uma sociedade limitada unipessoal cuja denominação será Padaria São Félix do Piauí Ltda., sediada em Teresina. A inscrição dos atos constitutivos da pessoa jurídica, ou as respectivas averbações de atos posteriores no registro empresarial, assegura o uso exclusivo do nome empresarial",
    "alts": [
      "nos limites do estado do Piauí.",
      "nos limites do município de Teresina.",
      "em todo o território nacional.",
      "em toda a Região Nordeste."
    ],
    "certa": 0,
    "porque": "A inscrição dos atos constitutivos no registro empresarial assegura o uso exclusivo do nome empresarial nos limites do respectivo Estado (CC · Art. 1.166).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 49"
  },
  {
    "id": "real-fgv-oab36-q52",
    "leiId": "cpc",
    "numero": "191",
    "ref": "CPC · Art. 191",
    "area": "Processo",
    "q": "Ainda no início da fase de conhecimento de determinado processo, as partes e o magistrado, de comum acordo, resolvem fixar calendário para a prática de atos processuais. Estipulado que a realização da audiência ocorreria em determinada data, a parte ré não comparece e alega que não foi devidamente intimada para o ato, requerendo a designação de nova data. Nesse contexto você, como advogado(a), é procurado(a) pela parte ré, que busca avaliar as consequências de seu não comparecimento. Nesse sentido, é correto afirmar que",
    "alts": [
      "o calendário não vincula o juiz, apenas as partes, as quais só podem requerer a modificação de datas se apresentada justa causa.",
      "o calendário processual pode ser imposto pelo magistrado em casos excepcionais, sem a necessidade de prévio acordo com as partes, com fundamento na importância do objeto dos autos.",
      "com exceção da audiência, dispensa-se a intimação das partes para a prática dos demais atos processuais cujas datas tiverem sido designadas no calendário.",
      "a ré não poderia deixar de comparecer à audiência, pois a modificação do calendário pelo juiz ou pelas partes somente é possível em casos excepcionais, devidamente justificados."
    ],
    "certa": 3,
    "porque": "O calendário processual vincula as partes e o juiz, e suas datas só são modificadas em casos excepcionais, devidamente justificados (CPC · Art. 191).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 52"
  },
  {
    "id": "real-fgv-oab36-q53",
    "leiId": "cpc",
    "numero": "382",
    "ref": "CPC · Art. 382",
    "area": "Processo",
    "q": "O Condomínio do Edifício Residências, tendo observado o surgimento de diversos vícios ocultos nas áreas de uso comum do prédio construído pela Mestre de Obras Engenharia S/A, ajuizou ação de produção antecipada de provas, na qual requereu a produção de prova pericial. Para tanto, argumentou que o prévio conhecimento dos fatos, sob o ângulo técnico, poderá evitar ou justificar uma ação futura, a depender do resultado da perícia. Devidamente citada, a Mestre de Obras Engenharia S/A apresentou manifestação, na qual alega que não há qualquer risco de perecimento da prova, pois os vícios eventualmente constatados permaneceriam no local, sendo impertinente, portanto, o ajuizamento da produção antecipada de provas. Considerando o caso narrado, assinale a afirmativa correta.",
    "alts": [
      "A pretensão de prévio conhecimento dos fatos para justificar ou evitar o ajuizamento de ação futura em face da Mestre de Obras Engenharia S/A, não é suficiente para a admissibilidade da produção antecipada de provas proposta pelo condomínio do Edifício Residências, faltando interesse de agir.",
      "A produção antecipada de provas proposta pelo Condomínio do Edifício Residências previne a competência para a ação principal, eventualmente proposta em face da Mestre de Obras Engenharia S/A.",
      "Na produção antecipada de provas, o juiz não se pronunciará sobre a ocorrência ou inocorrência dos fatos alegados pelo Condomínio do Edifício Residências, nem sobre suas respectivas consequências jurídicas.",
      "No procedimento de produção antecipada de provas, não se admitirá defesa ou recurso, salvo contra decisão que defira a produção da prova pleiteada pelo Condomínio do Edifício Residências."
    ],
    "certa": 2,
    "porque": "Na produção antecipada de provas, o juiz não se pronuncia sobre a ocorrência ou inocorrência do fato, nem sobre suas consequências jurídicas (CPC · Art. 382).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 53"
  },
  {
    "id": "real-fgv-oab36-q54",
    "leiId": "cpc",
    "numero": "485",
    "ref": "CPC · Art. 485",
    "area": "Processo",
    "q": "Por mais de 10 anos, Leandro foi locatário de uma sala comercial de propriedade de Paula, na qual instalou o seu consultório para atendimentos médicos. Decidido a se aposentar, Leandro notificou Paula, informando a rescisão contratual e colocando-se à disposição para entregar o imóvel. Ultrapassados 4 (quatro) meses sem o retorno da locadora, Leandro ajuizou ação declaratória de rescisão contratual com pedido de consignação das chaves. Diante disso, Paula apresentou contestação e reconvenção, na qual pleiteia a cobrança de danos materiais por diversos problemas encontrados no imóvel. Diante desse imbróglio, e reconsiderando sua aposentadoria, Leandro consulta advogado(a) para avaliar a possibilidade de desistir da ação. Sobre o caso narrado, assinale a afirmativa correta.",
    "alts": [
      "Por ter sido apresentada contestação, Leandro poderá desistir da ação até a sentença, o que ficará sujeito à concordância de Paula.",
      "Como foi oferecida a contestação, Leandro não poderá mais desistir da ação.",
      "Caso apresentada desistência da ação por Leandro, sua conduta implicará a desistência implícita da reconvenção.",
      "Caso Leandro desista da ação, isso acarretará a extinção do processo sem resolução de mérito, obstando a propositura de nova ação com o mesmo objeto."
    ],
    "certa": 0,
    "porque": "Oferecida a contestação, o autor só pode desistir da ação até a sentença com o consentimento do réu (CPC · Art. 485).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 54"
  },
  {
    "id": "real-fgv-oab36-q55",
    "leiId": "cpc",
    "numero": "256",
    "ref": "CPC · Art. 256",
    "area": "Processo",
    "q": "Maria promoveu uma ação de divórcio em face de seu ex-marido João, sendo que o réu foi inicialmente dado como residente na casa de sua ex-mulher, embora ali já não mais residisse. Quando da tentativa de citação, foi lavrada certidão negativa esclarecendo que a autora informou que o réu tinha regressado a Portugal. Diante disso, João veio a ser citado por edital, a requerimento da autora. João, após transitada em julgada a sentença da ação de divórcio, teve conhecimento da ação. Diante do fato de que a autora necessariamente sabia o endereço dos familiares do requerido na cidade onde por último residiu com ele em Portugal e de onde era contactada telefonicamente com frequência por ele, procurou você para esclarecê-lo sobre os aspectos e efeitos da citação no processo brasileiro. Sobre o caso narrado, assinale a afirmativa correta.",
    "alts": [
      "Maria não poderá ser apenada por requerer a citação por edital, uma vez que houve a ocorrência de uma das circunstâncias autorizadoras para sua realização.",
      "A citação de João é válida, porque, quando ignorado, incerto ou inacessível o lugar em que se encontrar o citando, é autorizada a citação por edital.",
      "A citação por edital é nula, porque não foram efetuadas as diligências necessárias, tendo em vista a existência de elementos sobre o paradeiro do réu.",
      "Já houve a sanatória do vício na citação de João, porque a sentença da ação de divórcio já transitou em julgado."
    ],
    "certa": 2,
    "porque": "O réu só é considerado em local ignorado ou incerto se infrutíferas as tentativas de sua localização, sem o que a citação por edital é nula (CPC · Art. 256).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 55"
  },
  {
    "id": "real-fgv-oab36-q56",
    "leiId": "inquilinato",
    "numero": "58",
    "ref": "Lei do Inquilinato · Art. 58",
    "area": "Civil",
    "q": "Valdemar move, em face de Felício, ação de despejo, cujos pedidos são julgados procedentes. Considerando-se que o juiz sentenciante não determinou a expedição de mandado de despejo, seria correto afirmar, na qualidade de advogado(a) do autor, que",
    "alts": [
      "o requerimento de expedição do correspondente mandado de despejo pode ser dirigido ao juízo a quo, pois o recurso cabível contra a sentença tem efeito meramente devolutivo.",
      "a fim de que a sentença seja executada, deve ser requerida a chamada “tutela antecipada recursal”, tendo em vista que o recurso cabível tem duplo efeito, devolutivo e suspensivo.",
      "após a prolação da sentença, está exaurida a jurisdição do juízo a quo, razão pela qual apenas o Tribunal pode determinar a expedição do mandado de despejo.",
      "devem ser opostos embargos de declaração contra a sentença, a fim de que o magistrado antecipe os efeitos da tutela e, consequentemente, o despejo possa ser objeto de execução provisória."
    ],
    "certa": 0,
    "porque": "Nas ações de despejo, os recursos contra as sentenças têm efeito somente devolutivo, permitindo a expedição do mandado pelo juízo de origem (Lei do Inquilinato · Art. 58).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 56"
  },
  {
    "id": "real-fgv-oab36-q57",
    "leiId": "cpc",
    "numero": "835",
    "ref": "CPC · Art. 835",
    "area": "Processo",
    "q": "A livraria Sabedoria sofreu ação de execução por título extrajudicial movida pelo Banco Carvalho em virtude da inadimplência de contrato de empréstimo. Citada, a executada não realizou o pagamento da dívida, tendo sofrido o bloqueio de dinheiro depositado em instituição financeira. Com o objetivo de liberar o valor bloqueado, ofereceu, em substituição à penhora, fiança bancária ou o percentual de 10% de seu faturamento. Intimada, a exequente não concordou com a substituição, sob o fundamento de que a penhora em dinheiro é preferencial e não pode ser substituída por qualquer outra, fundamento que foi acolhido pela juíza da causa. Diante desses fatos, assinale a afirmativa correta.",
    "alts": [
      "A decisão judicial está errada, pois a penhora do faturamento é equivalente a dinheiro, sendo cabível a substituição.",
      "A decisão judicial está correta, pois a penhora em dinheiro é prioritária e somente poderia ser substituída com a concordância da exequente.",
      "A decisão judicial está errada, pois a fiança bancária equipara-se a dinheiro, desde que em valor não inferior ao débito constante da inicial, acrescido de trinta por cento.",
      "a decisão judicial está correta, pois dinheiro, fiança bancária e penhora do faturamento são substituíveis entre si para fins de penhora."
    ],
    "certa": 2,
    "porque": "Para fins de substituição da penhora, a fiança bancária se equipara a dinheiro, desde que em valor não inferior ao débito acrescido de trinta por cento (CPC · Art. 835).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 57"
  },
  {
    "id": "real-fgv-oab36-q58",
    "leiId": "codigo-penal",
    "numero": "216-A",
    "ref": "CP · Art. 216-A",
    "area": "Penal",
    "q": "Robson, diretor-presidente da Sociedade Empresária RX Empreendimentos, telefona para sua secretária Camila e solicita que ela compareça à sua sala. Ao ingressar no recinto, Camila é convidada para sentar ao lado de Robson no sofá, pois ele estaria precisando conversar com ela. Apesar de achar estranho o procedimento, Camila se senta ao lado de seu chefe. Durante a conversa, Robson afirma que estaria interessado nela e a convida para ir a um motel. Camila recusa o convite e, ato contínuo, Robson afirma que se ela não aceitar, nem precisa retornar ao trabalho no dia seguinte, pois estaria demitida. Camila, desesperada, sai da sala de seu chefe, pega sua bolsa e vai até a Delegacia Policial do bairro para registrar o fato. Diante das informações apresentadas, é correto afirmar que a conduta praticada por Robson se amolda ao crime de",
    "alts": [
      "tentativa de assédio sexual (Art. 216-A), não chegando o crime a ser consumado na medida em que se trata de crime material, exigindo a produção do resultado, o que não ocorreu na hipótese;",
      "assédio sexual consumado, uma vez que o delito é formal, ocorrendo a sua consumação independentemente da obtenção da vantagem sexual pretendida;",
      "fato atípico, uma vez que a conduta praticada por Robson configura mero ato preparatório do crime de assédio sexual, sendo certo que os atos preparatórios não são puníveis;",
      "importunação sexual (Art. 215-A), uma vez que Robson praticou, contra a vontade de Camila, ato visando à satisfação de sua lascívia."
    ],
    "certa": 1,
    "porque": "O assédio sexual se consuma com o constrangimento para obter vantagem sexual, independentemente de a vantagem ser obtida (CP · Art. 216-A).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 58"
  },
  {
    "id": "real-fgv-oab36-q59",
    "leiId": "execucao-penal",
    "numero": "112",
    "ref": "Lei 7.210/1984 · Art. 112",
    "area": "Penal",
    "q": "André, primário, e Fábio, reincidente, foram condenados por crime de latrocínio em concurso de pessoas. Durante a execução penal, ambos requereram a progressão de regime, visto que já haviam cumprido parte da pena. André fundamentou seu pedido em \"bom comportamento\", comprovado pelo diretor do estabelecimento prisional. Fábio, por sua vez, fundamentou seu pedido em razão de ter sido condenado na mesma época de seu comparsa, André. Dessa forma, segundo os princípios que regem a Execução Penal e o Direito Penal, é correto afirmar que",
    "alts": [
      "de acordo com o princípio da isonomia, que garante igualdade de tratamento entre os presos, é vedada aplicação de frações de progressão de regime diferenciadas a cada um dos acusados.",
      "de acordo com o princípio da individualização da pena, o Juiz da execução penal deverá alterar as penas dos acusados, conforme o comportamento prisional de cada um.",
      "é assegurada a progressão de regime aos crimes hediondos, mas a fração de progressão varia para cada indivíduo, ainda que ambos condenados pelo mesmo fato.",
      "o princípio do livre convencimento motivado autoriza o Juiz a aplicar a progressão de regime no momento processual que entender adequado, pois não há prazo para o Juiz."
    ],
    "certa": 2,
    "porque": "A progressão de regime, inclusive nos crimes hediondos, exige o cumprimento de fração da pena que varia conforme as condições pessoais do condenado (Lei 7.210/1984 · Art. 112).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 59"
  },
  {
    "id": "real-fgv-oab36-q60",
    "leiId": "codigo-penal",
    "numero": "24",
    "ref": "CP · Art. 24",
    "area": "Penal",
    "q": "Tainá, legalmente autorizada a pilotar barcos, foi realizar um passeio de veleiro com sua amiga Raquel. Devido a uma mudança climática repentina, o veleiro virou e começou a afundar. Tainá e Raquel nadaram, desesperadamente, em direção a um tronco de árvore que flutuava no mar. Apesar de grande, o tronco não era grande o suficiente para suportar as duas amigas ao mesmo tempo. Percebendo isso, Raquel subiu no tronco e deixou Tainá afundar, como único meio de salvar a própria vida. A perícia concluiu que a morte de Tainá se deu por afogamento. A partir do caso relatado, assinale a opção que indica a natureza da conduta praticada por Raquel.",
    "alts": [
      "Raquel deverá responder pelo crime de omissão de socorro.",
      "Raquel agiu em legítima defesa, causa excludente de ilicitude.",
      "Raquel deverá responder pelo crime de homicídio consumado.",
      "Raquel agiu em estado de necessidade, causa excludente de ilicitude."
    ],
    "certa": 3,
    "porque": "Age em estado de necessidade quem pratica o fato para salvar de perigo atual, que não provocou nem podia evitar, direito próprio cujo sacrifício não era razoável exigir (CP · Art. 24).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 60"
  },
  {
    "id": "real-fgv-oab36-q61",
    "leiId": "codigo-penal",
    "numero": "29",
    "ref": "CP · Art. 29",
    "area": "Penal",
    "q": "Túlio e Alfredo combinaram de praticar um roubo contra uma joalheria. Os dois ingressam na loja, e Alfredo, com o emprego de arma de fogo, exige que Fernanda, a vendedora, abra a vitrine e entregue os objetos expostos. Enquanto Alfredo vasculha as gavetas da frente da loja, Túlio ingressa nos fundos do estabelecimento com Fernanda, em busca de joias mais valiosas, momento em que decide levá-la ao banheiro e, então, mantém com Fernanda conjunção carnal. Após, Túlio e Alfredo fogem com as mercadorias. Em relação às condutas praticadas por Túlio e Alfredo, assinale a afirmativa correta.",
    "alts": [
      "Túlio e Alfredo responderão por roubo duplamente circunstanciado, pelo concurso de pessoas e emprego de arma de fogo, e pelo delito de estupro, em concurso material.",
      "Túlio responderá por roubo circunstanciado pelo concurso de pessoas e estupro; Alfredo responderá por roubo duplamente circunstanciado, pelo concurso de pessoas e emprego de arma de fogo.",
      "Alfredo e Túlio responderão por roubo circunstanciado pelo concurso de pessoas e emprego de arma de fogo; Túlio também responderá por estupro, em concurso material.",
      "Túlio e Alfredo responderão por roubo circunstanciado pelo concurso de pessoas e emprego de arma de fogo; Túlio responderá por estupro, ao passo que Alfredo responderá por participação de menor importância no delito de estupro."
    ],
    "certa": 2,
    "porque": "Quem concorre para o crime incide nas penas na medida de sua culpabilidade: ambos respondem pelo roubo circunstanciado, e só Túlio pelo estupro que praticou (CP · Art. 29).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 61"
  },
  {
    "id": "real-fgv-oab36-q62",
    "leiId": "drogas",
    "numero": "33",
    "ref": "Lei 11.343/2006 · Art. 33",
    "area": "Penal",
    "q": "Policiais militares em patrulhamento de rotina, ao passarem próximos a um conhecido ponto de venda de drogas, flagraram Elias, reincidente específico no crime de tráfico ilícito de entorpecentes, vendendo um “pino” contendo cocaína a um usuário local. Ao perceber que os policiais dirigiam-se para a abordagem, o aludido usuário, de modo perspicaz, jogou ao chão o entorpecente adquirido e conseguiu se evadir mas Elias acabou sendo preso em flagrante. Ato contínuo, em revista pessoal, nos bolsos de Elias foram encontrados mais 119 (cento e dezenove) pinos de material branco pulverulento, que se comprovou, a posteriori, tratar-se de um total de 600g de substância entorpecente capaz de causar dependência, conhecida como cocaína. Diante de tal situação e após cumpridos todos os trâmites legais, o Ministério Público denunciou Elias pela prática do crime de tráfico ilícito de entorpecentes, duas vezes, nas modalidades “vender” e “trazer consigo”, em concurso material de crimes. A capitulação feita pelo parquet está",
    "alts": [
      "incorreta, tendo em vista que a norma do Art. 33 da Lei nº 11.343/06 é de ação múltipla, devendo Elias responder pela prática de um único crime de tráfico ilícito de entorpecentes.",
      "incorreta, porque, embora os verbos – vender e trazer consigo – integrem o tipo penal do Art. 33 da Lei nº 11.343/06, a hipótese é de concurso formal de crimes, pois Elias, mediante uma só ação, praticou dois crimes.",
      "correta, uma vez que ambos os verbos – vender e trazer consigo – constam no tipo penal do Art. 33 da Lei nº 11343/06, indicando-se a pluralidade de condutas.",
      "incorreta, pois Elias faz jus à causa de redução prevista no Art. 33, § 4º, da Lei nº 11.343/06, por não se comprovar ser dedicado a atividades criminosas."
    ],
    "certa": 0,
    "porque": "O tráfico de drogas é crime de ação múltipla: vender e trazer consigo no mesmo contexto configuram um único crime (Lei 11.343/2006 · Art. 33).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 62"
  },
  {
    "id": "real-fgv-oab36-q63",
    "leiId": "codigo-penal",
    "numero": "171",
    "ref": "CP · Art. 171",
    "area": "Penal",
    "q": "Américo é torcedor fanático de um grande clube brasileiro, que disputa todos os principais campeonatos nacionais e internacionais. Américo recebeu a notícia de que seu clube iria jogar uma partida no estádio de sua cidade, porém, ao tentar adquirir os ingressos, descobriu que estes já haviam se esgotado. André, seu vizinho, torcedor do time rival, sempre incomodado com os gritos de comemoração que Américo soltava em dias de jogo, resolveu se vingar, oferecendo ingressos falsos para Américo. Sem saber da falsidade, Américo aceitou a oferta, porém, no momento da concretização do pagamento, percebeu, por sua acurada expertise no tema ingressos de futebol, que os ingressos eram falsos. Com base na situação hipotética, é correto afirmar que a conduta de André corresponde ao crime de",
    "alts": [
      "“cambismo”, do Estatuto do Torcedor, na modalidade tentada.",
      "falsificação de documento público.",
      "estelionato, na modalidade tentada.",
      "uso de documento falso."
    ],
    "certa": 2,
    "porque": "Oferecer ingressos falsos para obter vantagem ilícita, sem consumação pelo pagamento, configura tentativa de estelionato (CP · Art. 171).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 63"
  },
  {
    "id": "real-fgv-oab36-q64",
    "leiId": "cpp",
    "numero": "313",
    "ref": "CPP · Art. 313",
    "area": "Processo",
    "q": "Vitor respondia ação penal pela suposta prática do crime de ameaça (pena: 01 a 06 meses de detenção ou multa) contra sua ex-companheira Luiza, existindo medida protetiva em favor da vítima proibindo o acusado de se aproximar dela, a uma distância inferior a 100m. Mesmo intimado da medida protetiva de urgência, Vitor se aproximou de Luiza e tentou manter com ela contato, razão pela qual a vítima, temendo por sua integridade física, procurou você, como advogado(a), e narrou o ocorrido. Nessa ocasião, Luiza esclareceu que, após a denúncia do crime de ameaça, Vitor veio a ser condenado, definitivamente, pela prática do delito de uso de documento falso por fatos que teriam ocorrido antes mesmo da infração penal cometida no contexto de violência doméstica e familiar contra a mulher. Com base nas informações expostas, você, como advogado(a) de Luiza, deverá esclarecer à sua cliente que",
    "alts": [
      "não poderá ser decretada a prisão de Vitor, pois não há situação de flagrância.",
      "não poderá ser decretada a prisão preventiva de Vitor, pois o crime de ameaça tem pena inferior a 04 anos e ele é tecnicamente primário.",
      "poderá ser decretada a prisão preventiva de Vitor, pois, apesar de o crime de ameaça ter pena máxima inferior a 04 anos, o autor do fato é reincidente.",
      "poderá ser decretada a prisão preventiva de Vitor, mesmo sendo tecnicamente primário, tendo em vista a existência de medida protetiva de urgência anterior descumprida."
    ],
    "certa": 3,
    "porque": "Admite-se prisão preventiva, mesmo em crime com pena máxima inferior a quatro anos, quando descumprida medida protetiva de urgência anterior (CPP · Art. 313).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 64"
  },
  {
    "id": "real-fgv-oab36-q65",
    "leiId": "codigo-penal",
    "numero": "171",
    "ref": "CP · Art. 171",
    "area": "Penal",
    "q": "Hamilton, vendedor em uma concessionária de automóveis, mantém Priscila em erro, valendo-se de fraude para obter vantagem econômica ilícita, consistente em valor de comissão maior do que o devido na venda de um veículo automotor. A venda e a obtenção da vantagem ocorrem no dia 20 de novembro de 2019. O fato chega ao conhecimento da autoridade policial por notícia feita pela concessionária, ainda em novembro de 2019 e, em 2 de março de 2020, o Ministério Público oferece denúncia em face de Hamilton, imputando-lhe a prática do crime de estelionato. Embora tenha sido ouvida em sede policial, Priscila não manifestou sua vontade de ver Hamilton processado pela prática delitiva. A denúncia é recebida e a defesa impetra habeas corpus perante o Tribunal de Justiça. No caso, assinale a opção que apresenta a melhor tese defensiva a ser sustentada.",
    "alts": [
      "A ausência de condição específica de procedibilidade, em razão da exigência de representação da ofendida.",
      "A ausência de condição da ação, pois caberia à vítima o ajuizamento da ação penal privada no caso concreto.",
      "A necessidade de remessa dos autos ao Procurador-geral de Justiça para que haja oferta de acordo de não persecução penal.",
      "A atipicidade da conduta, em razão do consentimento da vítima, consistente na ausência de manifestação de ver o acusado processado."
    ],
    "certa": 0,
    "porque": "O estelionato só se procede mediante representação da vítima, condição de procedibilidade sem a qual a denúncia não pode prosperar (CP · Art. 171).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 65"
  },
  {
    "id": "real-fgv-oab36-q68",
    "leiId": "execucao-penal",
    "numero": "112",
    "ref": "Lei 7.210/1984 · Art. 112",
    "area": "Penal",
    "q": "Renata, primária, foi condenada à pena de 5 (cinco) anos de reclusão, em regime fechado, por crime de estelionato, em continuidade delitiva, sendo atestado o seu bom comportamento carcerário. Rogério, marido de Renata, que cuidava da filha do casal de 10 (dez) anos de idade, veio a falecer, sendo que Renata já havia cumprido 1/8 (um oitavo) da pena no regime fechado. A filha de Renata está morando provisoriamente com uma amiga de Renata, por não existir qualquer parente para cuidar da criança. Em relação ao cumprimento de pena por Renata, você, como advogado(a), postularia ao juízo da execução a progressão para o regime",
    "alts": [
      "semiaberto, em razão de a penitente já ter cumprido a fração de pena estabelecida na Lei de Execução Penal e comprovado o bom comportamento carcerário.",
      "semiaberto e a saída temporária, em razão de a penitente já ter cumprido o percentual de pena estabelecido na Lei de Execução Penal e por ter comprovado o bom comportamento carcerário.",
      "domiciliar, para que ela cuide da filha de 10 (dez) anos de idade, em observância ao Estatuto da Primeira Infância e por ser medida de caráter humanitário.",
      "aberto, em razão de a penitente já ter cumprido 1/8 (um oitavo) da pena estabelecido na Lei de Execução Penal e comprovado o bom comportamento carcerário, somado ao fato de ser a única responsável pela filha menor de 10 (dez) anos de idade."
    ],
    "certa": 0,
    "porque": "Cumprida a fração legal da pena e comprovado o bom comportamento carcerário, a condenada progride do regime fechado para o semiaberto (Lei 7.210/1984 · Art. 112).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 68"
  },
  {
    "id": "real-fgv-oab36-q69",
    "leiId": "cpp",
    "numero": "106",
    "ref": "CPP · Art. 106",
    "area": "Processo",
    "q": "Maria foi brutalmente assassinada em sua própria casa por seu vizinho, Antônio, que morava em frente à sua casa. Em julgamento no Tribunal do Júri, o juiz presidente, ao formar o Conselho de Sentença, iniciou os sorteios de costume. Dentre os voluntários para a formação dos jurados, estavam vários outros vizinhos, inclusive o próprio filho de Maria, todos revoltados clamando por justiça e pela condenação de Antônio. Assim, segundo o Código do Processo Penal, com relação à composição do Tribunal do Júri, assinale a afirmativa correta.",
    "alts": [
      "As hipóteses de impedimento e suspeição não se aplicam aos jurados, de forma que os vizinhos e o filho da vítima podem compor o Conselho de Sentença.",
      "A suspeição dos vizinhos deve ser arguída por petição dirigida ao Tribunal de Justiça, ao passo que o impedimento do filho da vítima deve ser reconhecido de ofício pelo Juiz togado.",
      "A suspeição e o impedimento do filho e dos vizinhos devem ser alegados pela parte que aproveita, sendo incabível ao Juiz dela conhecer de ofício.",
      "A suspeição dos jurados deve ser arguida oralmente ao Juiz Presidente do Tribunal do Júri."
    ],
    "certa": 3,
    "porque": "A suspeição dos jurados deve ser arguida oralmente, decidindo de plano o presidente do Tribunal do Júri (CPP · Art. 106).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 69"
  },
  {
    "id": "real-fgv-oab36-q70",
    "leiId": "clt",
    "numero": "469",
    "ref": "CLT · Art. 469",
    "area": "Trabalho",
    "q": "Sua cliente é uma empresa do setor calçadista com sede em Sapiranga, no Rio Grande do Sul, e lhe procurou indagando acerca da possibilidade de transferir alguns empregados para outras localidades. Diante disso, considerando o texto da CLT em vigor e o entendimento jurisprudencial consolidado do TST, assinale a afirmativa correta.",
    "alts": [
      "O empregado com contrato de trabalho no qual consta cláusula expressa de transferência decorrente de comprovada real necessidade de serviço obrigatoriamente deve aquiescer com a transferência, sendo tal concordância requisito indispensável para a validade da transferência.",
      "Apenas serão consideradas transferências aquelas que acarretarem, necessariamente, a mudança de domicílio do empregado.",
      "Em caso de necessidade de serviço, o empregador será livre para transferir o empregado provisoriamente, desde que com a aquiescência deste, sendo desnecessário o pagamento de qualquer outra vantagem ou benefício ao empregado, exceto a ajuda de custo para a mudança.",
      "Havendo transferência provisória com o pagamento do respectivo adicional, as despesas resultantes da transferência serão do empregado, uma vez que já indenizada a transferência pelo adicional respectivo."
    ],
    "certa": 1,
    "porque": "Não se considera transferência a que não acarretar necessariamente a mudança do domicílio do empregado (CLT · Art. 469).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 70"
  },
  {
    "id": "real-fgv-oab36-q71",
    "leiId": "clt",
    "numero": "59",
    "ref": "CLT · Art. 59",
    "area": "Trabalho",
    "q": "Gael foi contratado pela Sociedade Empresária Aldeia da Pipoca Ltda. em fevereiro de 2022 como cozinheiro. No contrato de trabalho de Gael, há uma cláusula prevendo que a jornada de trabalho será de 8 horas diárias de 2ª a 6ª feira, com intervalo de 1 hora, e de 4 horas aos sábados, sem intervalo. Na mesma cláusula, há previsão de que, havendo realização de horas extras, elas irão automaticamente para um banco de horas e deverão ser compensadas em até 5 meses. Em conversas informais com os colegas, Gael ficou sabendo que não existe nenhuma previsão de banco de horas em norma coletiva da sua categoria profissional. Considerando a situação retratada e os termos da CLT, assinale a afirmativa correta.",
    "alts": [
      "Trata-se de cláusula nula, porque a instituição do banco de horas precisa ser feita em convenção coletiva de trabalho.",
      "É possível a pactuação individual do banco de horas desde que a compensação seja feita em até 12 meses.",
      "A cláusula é válida, porque a compensação ocorrerá em menos de 6 meses, cabendo acerto individual com o empregado para a instituição do banco de horas.",
      "Trata-se de cláusula nula, porque a instituição do banco de horas precisa ser feita em acordo coletivo de trabalho."
    ],
    "certa": 2,
    "porque": "O banco de horas pode ser pactuado por acordo individual escrito, desde que a compensação ocorra no período máximo de seis meses (CLT · Art. 59).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 71"
  },
  {
    "id": "real-fgv-oab36-q72",
    "leiId": "constituicao-federal",
    "numero": "114",
    "ref": "CF/88 · Art. 114",
    "area": "Trabalho",
    "q": "João da Silva se submeteu, em novembro de 2021, a um processo seletivo para ingresso em um banco privado. Meses depois, recebeu um e-mail do banco informando que ele havia sido selecionado para a vaga. O e-mail solicitava a apresentação na sede do banco em 5 dias, com a carteira de trabalho e demais documentos pessoais, e, por causa disso, João da Silva recusou a participação em outros dois processos seletivos para os quais foi chamado, resolvendo focar as energias no futuro emprego no banco. Ocorre que, no dia em que se apresentou no banco, o gerente do setor de Recursos Humanos pediu desculpas e alegou ter havido um engano: segundo ele, o selecionado foi realmente João da Silva, mas um homônimo, e, por descuido do setor, enviaram a informação da aprovação para o e-mail errado. Nenhum documento foi exibido a João da Silva, sendo que o gerente renovou o pedido de desculpas e desejou boa sorte a João da Silva. Diante dos fatos narrados e das normas de regência, assinale a afirmativa correta.",
    "alts": [
      "Nada há a fazer, pois a empresa se justificou, pediu desculpas e não houve prejuízo a João da Silva.",
      "O banco deverá ser obrigado a contratar João da Silva, em razão da promessa constante do e-mail.",
      "A situação envolve dano pré-contratual, de competência da Justiça do Trabalho.",
      "Uma vez que não houve contrato formalizado, a eventual responsabilidade civil deverá ser analisada pela Justiça Comum."
    ],
    "certa": 2,
    "porque": "Compete à Justiça do Trabalho processar e julgar as ações oriundas da relação de trabalho, inclusive o dano pré-contratual (CF/88 · Art. 114).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 72"
  },
  {
    "id": "real-fgv-oab36-q73",
    "leiId": "clt",
    "numero": "455",
    "ref": "CLT · Art. 455",
    "area": "Trabalho",
    "q": "Lúcio Lima foi contratado para trabalhar em uma empresa no ramo da construção civil. Seu empregador descumpriu inúmeros direitos trabalhistas, e, notadamente, deixou de pagar as verbas rescisórias. No período, Lúcio Lima prestou serviços em um contrato de subempreitada, já que seu empregador fora contratado pelo empreiteiro principal para realizar determinada obra de reforma. Diante desse cenário, Lúcio Lima contratou você, como advogado(a), para ajuizar uma reclamação trabalhista. Sobre a hipótese, segundo o texto legal da CLT em vigor, assinale a afirmativa correta.",
    "alts": [
      "Cabe ação em face de ambas as sociedades empresárias, que figurarão no polo passivo da demanda.",
      "Trata-se de grupo econômico, o que induz obrigatoriamente à responsabilidade solidária de ambas as sociedades empresárias.",
      "Cabe apenas ação em face do efetivo empregador, já que não se trata de terceirização de mão de obra.",
      "A subempreitada é atividade ilícita por terceirizar atividade fim, razão pela qual se opera a sucessão de empregadores, configurando-se fraude."
    ],
    "certa": 0,
    "porque": "Na subempreitada, os empregados têm direito de reclamação também contra o empreiteiro principal pelo inadimplemento do subempreiteiro (CLT · Art. 455).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 73"
  },
  {
    "id": "real-fgv-oab36-q74",
    "leiId": "clt",
    "numero": "448-A",
    "ref": "CLT · Art. 448-A",
    "area": "Trabalho",
    "q": "A sociedade empresária Mangiare Bene, do ramo de serviços de alimentação, tem um plano de expansão em que pretende assumir as atividades de outros restaurantes, passando a deter a maioria do capital social destes. Preocupada com os contratos de trabalho dos futuros empregados, ela consulta você, na condição de advogado(a). Em relação à consulta feita, considerando a CLT em vigor, assinale a afirmativa correta.",
    "alts": [
      "A mudança na propriedade ou na estrutura jurídica da sociedade não afetará os contratos de trabalho dos respectivos empregados, mas, em caso de sucessão de empregadores, as obrigações trabalhistas, inclusive as contraídas à época em que os empregados trabalhavam para a empresa sucedida, são de responsabilidade do sucessor.",
      "A mudança na propriedade ou na estrutura jurídica da empresa não afetará os contratos de trabalho dos respectivos empregados, mas, operando-se a sucessão de empregadores, as obrigações trabalhistas contraídas à época em que os empregados trabalhavam para a empresa sucedida serão de responsabilidade desta; já as obrigações trabalhistas posteriores à sucessão são de responsabilidade do sucessor.",
      "Em caso de comprovação de fraude na sucessão de empregadores, a empresa sucessora responde como devedora principal, e a sucedida responderá subsidiariamente.",
      "Em caso de sucessão trabalhista, esta implicará novação dos contratos de trabalho dos empregados admitidos antes da sucessão, de modo que poderão ocorrer alterações contratuais pelo atual empregador por se entender como novo contrato, respeitado apenas o tempo de serviço."
    ],
    "certa": 0,
    "porque": "Caracterizada a sucessão de empregadores, as obrigações trabalhistas, inclusive as contraídas à época da empresa sucedida, são de responsabilidade do sucessor (CLT · Art. 448-A).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 74"
  },
  {
    "id": "real-fgv-oab36-q75",
    "leiId": "clt",
    "numero": "458",
    "ref": "CLT · Art. 458",
    "area": "Trabalho",
    "q": "A partir de 2021, uma determinada sociedade empresária passou a oferecer aos seus empregados, gratuitamente, plano de saúde em grupo como forma de fidelizar a sua mão de obra e para que o empregado se sinta valorizado. O plano oferece uma boa rede credenciada e internação, se necessária, em enfermaria. Tanto o empregado quanto os seus dependentes são beneficiários. Todos os empregados se interessaram pelo plano e assinaram o documento respectivo de adesão. Em relação a essa vantagem, de acordo com a CLT, assinale a afirmativa correta.",
    "alts": [
      "O benefício não é considerado salário utilidade e, assim, não haverá qualquer reflexo.",
      "O plano, por se tratar de salário in natura, vai integrar o salário dos empregados pelo seu valor real.",
      "O valor do plano deverá ser integrado ao salário dos empregados pela metade do seu valor de mercado.",
      "O valor relativo ao empregado não será integrado ao salário, mas o valor referente aos dependentes refletirá nos demais direitos do trabalhador."
    ],
    "certa": 0,
    "porque": "A assistência médica prestada pelo empregador, inclusive plano de saúde, não é considerada salário para nenhum efeito (CLT · Art. 458).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 75"
  },
  {
    "id": "real-fgv-oab36-q76",
    "leiId": "clt",
    "numero": "841",
    "ref": "CLT · Art. 841",
    "area": "Trabalho",
    "q": "Amanda ajuizou reclamação trabalhista contra a Sociedade Empresária Brinquedos Infantis Ltda., na qual atuou como caixa durante 7 meses. A reclamada foi citada e apresentou defesa sem sigilo no sistema Pje, com os documentos correspondentes, 2 dias antes da audiência. No dia da audiência, feito o pregão, a juíza tentou a conciliação entre as partes, sem sucesso. Então, recebeu formalmente a defesa e deu vista à advogada da autora. Após analisar a contestação em mesa, a advogada de Amanda pediu a palavra pela ordem e requereu a desistência da reclamação trabalhista, com o que não concordou o advogado da reclamada. Considerando a situação e as normas previstas na CLT, assinale a afirmativa correta.",
    "alts": [
      "A desistência pode ser homologada, porque requerida antes do início da instrução.",
      "O requerimento deve ser homologado pelo magistrado, uma vez que a desistência jamais depende da concordância do reclamado.",
      "A desistência não poderá ser homologada, porque tendo a contestação sido oferecida, a desistência depende da concordância do reclamado.",
      "O requerimento não pode ser atendido, porque tanto a desistência quanto a renúncia dependem de aquiescência do reclamado se a defesa tiver sido apresentada sem sigilo."
    ],
    "certa": 2,
    "porque": "Oferecida a contestação, a desistência da reclamação trabalhista depende da concordância do reclamado (CLT · Art. 841).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 76"
  },
  {
    "id": "real-fgv-oab36-q77",
    "leiId": "clt",
    "numero": "855-A",
    "ref": "CLT · Art. 855-A",
    "area": "Trabalho",
    "q": "No bojo de uma execução trabalhista, o juízo, a requerimento da exequente, utilizou todas as ferramentas tecnológicas disponíveis para tentar apreender dinheiro ou bens do executado, não tendo sucesso. O juízo, também a requerimento da exequente, deferiu a instauração do incidente de desconsideração da personalidade jurídica (IDPJ) em face dos sócios, que foram citados e se manifestaram. Diante dos argumentos apresentados, o IDPJ foi julgado improcedente, isentando os sócios de qualquer responsabilidade. Considerando a situação de fato e a previsão legal, assinale a afirmativa correta.",
    "alts": [
      "A exequente poderá interpor recurso de agravo de petição.",
      "Não caberá recurso da decisão em referência por ser interlocutória.",
      "Caberá à exequente, se desejar, interpor recurso ordinário.",
      "A exequente poderá interpor agravo de instrumento."
    ],
    "certa": 0,
    "porque": "Da decisão que acolhe ou rejeita o incidente de desconsideração da personalidade jurídica na fase de execução cabe agravo de petição (CLT · Art. 855-A).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 77"
  },
  {
    "id": "real-fgv-oab36-q78",
    "leiId": "clt",
    "numero": "884",
    "ref": "CLT · Art. 884",
    "area": "Trabalho",
    "q": "Numa execução trabalhista, o juiz homologou os cálculos do exequente, declarando devido o valor de R$ 30.000,00. Instado a pagar voluntariamente a dívida, o executado quedou-se inerte e, após requerimento do exequente, o juiz acionou o convênio com o Banco Central para bloqueio do numerário nos ativos financeiros da empresa. A ferramenta de bloqueio conseguiu, após várias tentativas, capturar R$ 20.000,00 das contas do executado. Diante dessa situação e das disposições da CLT, assinale a afirmativa correta.",
    "alts": [
      "A empresa poderá, de plano, ajuizar embargos à execução, que serão apreciados, porque não é necessária a garantia do juízo.",
      "O executado ainda não poderá ajuizar embargos à execução e, se o fizer, não serão apreciados, porque o juízo não se encontra integralmente garantido.",
      "Os embargos à execução podem ser ajuizados e apreciados, porque já se conseguiu apreender mais da metade do valor exequendo, que é o requisito previsto na CLT.",
      "A empresa não poderá embargar a execução, porque não existe tal previsão na CLT."
    ],
    "certa": 1,
    "porque": "Só garantida integralmente a execução ou penhorados bens suficientes é que o executado pode apresentar embargos à execução (CLT · Art. 884).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 78"
  },
  {
    "id": "real-fgv-oab36-q79",
    "leiId": "clt",
    "numero": "831",
    "ref": "CLT · Art. 831",
    "area": "Trabalho",
    "q": "Na audiência de uma reclamação trabalhista, estando as partes presentes e assistidas por seus respectivos advogados, foi homologado pelo juiz um acordo no valor de R$ 50.000,00 (cinquenta mil reais), tendo sido atribuído ao valor a natureza indenizatória, com as parcelas devidamente identificadas. O reclamante e o INSS, cinco dias após, interpuseram recurso ordinário contra a decisão de homologação do acordo – o reclamante, dizendo-se arrependido quanto ao valor, afirmando que teria direito a uma quantia muito superior; já o INSS, insurgindo-se contra a indicação de todo o valor acordado como tendo natureza indenizatória, prejudicando a autarquia previdenciária no tocante ao recolhimento da cota previdenciária. Diante do caso apresentado e nos termos da CLT, assinale a afirmativa correta.",
    "alts": [
      "Tanto o reclamante quanto o INSS podem recorrer da decisão homologatória, e seus recursos terão o mérito apreciado.",
      "No caso, somente o reclamante poderá recorrer, porque o INSS não tem legitimidade para recorrer de recursos, já que não foi parte.",
      "Somente o INSS pode recorrer, porque, para o reclamante, o acordo valerá como decisão irrecorrível.",
      "Nenhuma das partes nem o INSS podem recorrer contra o acordo, porque a homologação na Justiça do Trabalho é soberana."
    ],
    "certa": 2,
    "porque": "O termo de conciliação vale como decisão irrecorrível para as partes, salvo para a Previdência Social quanto às contribuições que lhe forem devidas (CLT · Art. 831).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 79"
  },
  {
    "id": "real-fgv-oab36-q80",
    "leiId": "clt",
    "numero": "894",
    "ref": "CLT · Art. 894",
    "area": "Trabalho",
    "q": "Após a admissão e o julgamento de um recurso de revista, um motorista por aplicativo, que requereu vínculo empregatício com uma plataforma, teve o seu pedido julgado improcedente por uma das turmas do Tribunal competente. Na mesma semana, outro recurso de revista foi julgado de forma diametralmente oposta por outra turma do mesmo Tribunal, reconhecendo o vínculo de emprego. Diante desta contradição nos julgamentos, assinale a opção que indica o recurso cabível para uniformizar o entendimento desse Tribunal e em que órgão ele será apreciado.",
    "alts": [
      "Embargos, para a Seção de Dissídios Individuais do TST.",
      "Recurso Ordinário, a ser julgado pelo órgão Pleno do TRT da Região.",
      "Embargos de Declaração, a ser apreciado pelo STF.",
      "Conflito Negativo de Competência, para o órgão especial do STJ."
    ],
    "certa": 0,
    "porque": "Cabem embargos no TST, apreciados pela Seção de Dissídios Individuais, contra decisões das Turmas que divergirem entre si (CLT · Art. 894).",
    "origem": "real",
    "fonte": "FGV · OAB 36º Exame · Questão 80"
  }
];
