// Questões REAIS de prova oficial pública — LOTE 3 (2027-01-02):
// FGV, Exame de Ordem Unificado OAB 40º (24/03/2024), 41º
// (28/07/2024) e 42º (01/12/2024), 1ª fase, Tipo 1 (Branca).
// Cadernos e gabaritos definitivos oficiais (s.oab.org.br):
// 40 caderno  https://s.oab.org.br/arquivos/2024/03/11dfd35e-c74b-4c5a-8d8c-ce6c9c40505a.pdf
// 40 gabarito https://s.oab.org.br/arquivos/2024/04/17139d3a-6991-4ff5-baaf-d9b69dc16fc8.pdf
// 41 caderno  https://s.oab.org.br/arquivos/2024/07/19c7a9d4-0c6f-420c-90e2-113d66ded881.pdf
// 41 gabarito https://s.oab.org.br/arquivos/2024/08/84fbe13b-0efb-4b50-b729-aaba9edd95e5.pdf
// 42 caderno  https://s.oab.org.br/arquivos/2024/12/6588c7e0-3c87-4efd-a0f5-ebef5dfcbb74.pdf
// 42 gabarito https://s.oab.org.br/arquivos/2024/12/f7a7e51f-5468-402d-b594-c09a0e499b9f.pdf
// Hashes SHA-256 conferidos na coleta:
// 40 caderno  448c7703fbcd3a225845560c6aba13386d830036d910afc8a8c5ab47a3a313c1
// 40 gabarito dd2c814108d074878fde6b75cc4014ef79dec41b710d4d920d5c88f99ba515b3
// 41 caderno  e8d2e14d699ff8ed4c047574def10130ace6dc9c04d8e35fbf048426472b7714
// 41 gabarito 13df9bd8ab4dcd0c7cef4b152b3162f2f9b3b70b1163358ca3ad5d3a8b9c745e
// 42 caderno  d061e29a8d68f8f07758b3fa02bb354be28210c9757cba039f76cc06f68b61af
// 42 gabarito acc91b855bc6769a24eb1b08ed60833f9f1773c0f36ce76315f7d496b0b0385c
// Examinadas 240 (80/exame); entraram 196 ligadas a artigo
// existente do pacote (31 leis, incl. estatuto-advocacia, lgpd,
// inquilinato e codigo-eleitoral): 40º 62, 41º 68, 42º 66.
// Fora: 3 anuladas (40º questões 5 e 46; 42º questão 43 — a 46 do
// 40º consta como "C" no gabarito definitivo, mas foi anulada
// depois, por comunicado oficial de 06/05/2024:
// https://s.oab.org.br/arquivos/2024/05/d64a5419-1ebc-45be-9ad4-0641e07a3482.pdf),
// 6 de Filosofia (questões 9 e 10 de cada exame) e 35 sem artigo
// claro no pacote (40º 14, 41º 10, 42º 11: só Código de Ética e
// Disciplina/Regulamento Geral sem âncora no EAOAB, tratados e
// convenções internacionais, Lei de Migração, Lei 8.112/1990,
// Lei 8.987/1995, Lei 9.504/1997, Lei 9.433/1997, Lei 9.605/1998,
// Código Florestal, LRF, PPP, FGTS, trabalho temporário,
// interceptação telefônica e congêneres fora do pacote).
// Licença/uso: questão de exame público com fonte citada, tese do
// ato oficial (Lei 9.610/1998, art. 8º, IV); nenhuma licença da
// FGV/OAB foi concedida nem é alegada — uso comercial em app pago
// pede confirmação de advogado (ver ATRIBUICOES.md). Enunciado e
// alternativas são os da prova; o "porque" é da Lexia, ligado ao
// artigo do pacote. Alternativas são embaralhadas na exibição.
// Integração em questoes.ts é do coordenador (este arquivo ainda
// não é importado).
import type { Questao } from "./questoes.ts";

export const QUESTOES_REAIS_LOTE3: Questao[] = [
  {
    "id": "real-fgv-oab40-q1",
    "leiId": "estatuto-advocacia",
    "numero": "17-B",
    "ref": "EAOAB · Art. 17-B",
    "area": "Processo",
    "q": "Determinada sociedade de advogados deseja se associar a advogados que não a integram para prestação de serviços e participação nos resultados. Segundo a legislação aplicável à formalização desse vínculo jurídico, assinale a opção que indica, corretamente, a conclusão dos administradores da sociedade de advogados.",
    "alts": [
      "O contrato de associação não pode ser pactuado em caráter geral, devendo registringir-se a causas ou trabalhos específicos, sob pena de se configurarem os requisitos legais de vínculo empregatício.",
      "O contrato de associação deverá ser registrado no Conselho Seccional da OAB em cuja base territorial tiver sede a sociedade de advogados.",
      "O contrato de associação poderá atribuir a totalidade dos riscos à sociedade de advogados, mas não exclusivamente a um advogado sócio ou associado.",
      "O advogado não pode, simultaneamente, celebrar contrato de associação com mais de uma sociedade de advogados com sede ou filial na mesma área territorial do respectivo Conselho Seccional."
    ],
    "certa": 1,
    "porque": "Contrato de associação entre advogados e sociedade se registra no Conselho Seccional da sede (EAOAB · Art. 17-B).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 1"
  },
  {
    "id": "real-fgv-oab40-q3",
    "leiId": "estatuto-advocacia",
    "numero": "7",
    "ref": "EAOAB · Art. 7º",
    "area": "Processo",
    "q": "Monique, advogada regularmente inscrita nos quadros da OAB, é investigada em inquérito policial por supostos crimes praticados por motivo ligado ao exercício da advocacia, tendo sido presa em flagrante, por crime da mesma espécie, em seu escritório, enquanto atendia a uma de suas clientes. Considerando as disposições do Estatuto da Advocacia, é correto afirmar que",
    "alts": [
      "Monique tem direito à presença de representante da OAB para lavratura do auto de prisão em flagrante, visto que se trata de suposto crime por motivo ligado ao exercício da advocacia, sob pena de nulidade.",
      "não há qualquer direito ou prerrogativa conferida pela legislação no caso em tela, devendo Monique receber tratamento idêntico ao dado a outros indivíduos não advogados, em razão do princípio da igualdade.",
      "a presença de representante da OAB no momento da lavratura do auto de prisão em flagrante será devida ainda que não se trate de motivo ligado ao exercício da advocacia, visto que se cuida de direito conferido ao advogado em todo e qualquer crime por ele cometido.",
      "o representante da OAB para acompanhar a lavratura do auto de prisão em flagrante, pode ser substituído por representante da Defensoria Pública, visto que ambos podem figurar como defensores."
    ],
    "certa": 0,
    "porque": "Prisão em flagrante por motivo ligado à advocacia exige presença de representante da OAB, sob pena de nulidade (EAOAB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 3"
  },
  {
    "id": "real-fgv-oab40-q6",
    "leiId": "estatuto-advocacia",
    "numero": "28",
    "ref": "EAOAB · Art. 28",
    "area": "Processo",
    "q": "Valmir, bacharel em Direito, aprovado no Exame da Ordem dos Advogados do Brasil, ocupa o cargo público de agente de Polícia Civil do Estado Alfa. Movido por sentimento altruísta, Valmir requer sua inscrição na OAB, pois pretende, nos momentos de folga da atividade policial, exercer a advocacia de forma gratuita, eventual e voluntária, em favor de instituições sociais sem fins econômicos que não disponham de recursos para a contratação de profissional. À luz dessas informações, e considerada a legislação vigente, assinale a afirmativa correta.",
    "alts": [
      "Valmir poderá exercer regularmente a advocacia, inclusive pro bono.",
      "Valmir não poderá exercer a advocacia remunerada, pois ocupa cargo incompatível, mas poderá exercer a advocacia pro bono.",
      "Valmir não poderá exercer a advocacia, mesmo pro bono, uma vez que o cargo público que ocupa atrai o regime da incompatibilidade.",
      "A condição de servidor público atrai o regime do impedimento, razão pela qual Valmir não poderá exercer a advocacia contra a Fazenda Pública que o remunera. Observado esse impedimento, não haverá óbice para o exercício da advocacia pro bono."
    ],
    "certa": 2,
    "porque": "Agente de polícia é incompatível com a advocacia, mesmo gratuita e pro bono (EAOAB · Art. 28).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 6"
  },
  {
    "id": "real-fgv-oab40-q7",
    "leiId": "estatuto-advocacia",
    "numero": "7-A",
    "ref": "EAOAB · Art. 7º-A",
    "area": "Processo",
    "q": "Mariângela, advogada trabalhista, foi intimada pelo juízo da Vara do Trabalho de sua cidade para comparecer à audiência una, designada para 16h15 de determinado dia. Por estar amamentando sua filha Manuela, recém-nascida, Mariângela protocolou petição nos autos do respectivo processo, requerendo preferência na ordem das audiências, mediante comprovação da sua condição. O juiz, contudo, indeferiu o pedido, com o argumento de que a causa é copatrocinada por uma segunda advogada, conforme procuração constante dos autos, a qual poderia participar do ato. A respeito da hipótese narrada, assinale a afirmativa correta.",
    "alts": [
      "Diante da constatação de que há duas advogadas constituídas pela parte, e à míngua de previsão legal, a condição de lactante de Mariângela não é suficiente para o deferimento do pedido de preferência.",
      "Conquanto inexista previsão legal para o pedido formulado por Mariângela, o juiz deveria ter deferido o pleito com base na práxis judiciária e no princípio da razoabilidade.",
      "Apenas se Mariângela comprovasse ser a única patrona da causa, haveria previsão legal para que o pedido de preferência fosse atendido.",
      "Mariângela tem o direito de preferência assegurado em lei, independentemente de haver outra advogada constituída nos autos."
    ],
    "certa": 3,
    "porque": "Advogada lactante tem preferência na ordem das audiências, mesmo havendo outra advogada nos autos (EAOAB · Art. 7º-A).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 7"
  },
  {
    "id": "real-fgv-oab40-q8",
    "leiId": "estatuto-advocacia",
    "numero": "70",
    "ref": "EAOAB · Art. 70",
    "area": "Processo",
    "q": "Antônio Oliveira, advogado, cometeu infração disciplinar no exercício de suas funções, submetendo-se a processo disciplinar perante o Tribunal de Ética e Disciplina do Conselho Seccional competente. Antônio contratou o advogado Pedro para defendê-lo no âmbito do processo disciplinar. No que diz respeito à instauração, instrução e tramitação do processo disciplinar instaurado em face de Antônio, assinale a afirmativa correta que deverá ser observada por Pedro, no exercício da defesa técnica.",
    "alts": [
      "O processo disciplinar poderá ser instruído por subseção ou por relatores do próprio Conselho Seccional.",
      "Antônio não poderá ser suspenso preventivamente sem oitiva prévia, mesmo que não atenda às notificações de comparecimento.",
      "O processo disciplinar não poderá ser instaurado de ofício, sob pena de violação do princípio acusatório.",
      "Oferecida a defesa prévia, o relator do processo disciplinar poderá decidir pelo arquivamento liminar da representação."
    ],
    "certa": 0,
    "porque": "Processo disciplinar pode ser instruído por subseção ou por relatores do Conselho Seccional (EAOAB · Art. 70).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 8"
  },
  {
    "id": "real-fgv-oab40-q11",
    "leiId": "constituicao-federal",
    "numero": "103-A",
    "ref": "CF/88 · Art. 103-A",
    "area": "Constitucional",
    "q": "O Supremo Tribunal Federal (STF), por dois terços de seus membros, aprovou de ofício, no último mês, a Súmula Vinculante XXX, que versa sobre matéria tributária. O deputado federal João da Silva mostrou-se preocupado com a referida Súmula, pois tramita no Congresso Nacional projeto de lei complementar cujo teor conflita fortemente com o da Súmula Vinculante XXX. Por desconhecer as consequências que a referida Súmula acarretará ao processo legislativo em andamento, João busca auxílio de sua assessoria jurídica. Sobre as consequências da Súmula Vinculante aprovada pelo STF, assinale a opção que apresenta, corretamente, a orientação recebida.",
    "alts": [
      "Ela vincula unicamente os órgãos do Poder Judiciário, não atingindo os demais poderes, em respeito à separação de poderes.",
      "Ela não alcança o poder legiferante do Congresso Nacional, que segue mantendo intacta sua função originária de criação do Direito.",
      "Ela tem mera função diretiva e de orientação aos demais poderes, sem, no entanto, ter caráter impositivo para qualquer deles, incluindo o Poder Legislativo.",
      "Ela terá efeito vinculante em relação a todos os poderes, em todas as esferas, inclusive no que se refere ao poder de legislar dos entes federativos."
    ],
    "certa": 1,
    "porque": "Súmula vinculante não alcança a função legislativa do Congresso Nacional (CF/88 · Art. 103-A).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 11"
  },
  {
    "id": "real-fgv-oab40-q12",
    "leiId": "constituicao-federal",
    "numero": "196",
    "ref": "CF/88 · Art. 196",
    "area": "Constitucional",
    "q": "Em uma cidade situada no município Gama, José Silva sofreu grave acidente ao ser atropelado por um caminhão. Com lesões pelo corpo, ele foi conduzido ao hospital municipal situado na cidade e, ao passar pelo setor de identificação, alegou não possuir consigo qualquer documento. Na dúvida sobre se José poderia ter acesso aos serviços de saúde do SUS (Sistema Único de Saúde), a direção do hospital consultou a Procuradoria do Município. Sobre o caso apresentado, em consonância com o sistema jurídicoconstitucional brasileiro, assinale a afirmativa que apresenta a resposta correta.",
    "alts": [
      "Para fazer jus aos serviços de saúde ofertados pelo SUS, José deve comprovar a condição de contribuinte do sistema previdenciário brasileiro.",
      "Para fazer jus aos serviços de saúde ofertados pelo SUS, José deve comprovar, formalmente, a condição de trabalhador.",
      "Os serviços de saúde ofertados pelo SUS somente são disponibilizados para os brasileiros natos ou naturalizados.",
      "O atendimento pelo SUS deve ser realizado, independentemente de José possuir nacionalidade brasileira, ser trabalhador ou contribuir com a Previdência Social."
    ],
    "certa": 3,
    "porque": "Saúde é direito de todos e o acesso ao SUS é universal, sem exigir documento ou contribuição (CF/88 · Art. 196).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 12"
  },
  {
    "id": "real-fgv-oab40-q13",
    "leiId": "constituicao-federal",
    "numero": "136",
    "ref": "CF/88 · Art. 136",
    "area": "Constitucional",
    "q": "Depois da ocorrência de calamidade de grandes proporções, em razão de enchentes causadas por chuvas cuja intensidade foi classificada como “sem precedentes”, o Presidente da República vislumbra a possível necessidade de decretação de estado de defesa para combater o quadro caótico no qual se encontram quatro estados de uma determinada região do país. Depois de visitar o local, ele tem dúvidas acerca do prazo de duração da medida e, por isso, submete a proposta à apreciação de sua assessoria jurídica. Assinale a afirmativa que, em consonância com o sistema jurídicoconstitucional brasileiro, deve ser adotada",
    "alts": [
      "O Presidente da República tem poder discricionário para definir o prazo de duração, desde que haja aprovação prévia do Congresso Nacional.",
      "O tempo de duração não será superior a 30 (trinta) dias, podendo ser prorrogado uma vez, por igual período, se persistirem as razões que justificaram a sua decretação.",
      "O tempo para a superação da crise que deu origem à decretação pelo Presidente da República não pode ultrapassar uma sessão legislativa.",
      "O tempo de duração será definido discricionariamente, em respeito ao princípio da separação de poderes, pelo Congresso Nacional."
    ],
    "certa": 1,
    "porque": "Estado de defesa dura no máximo 30 dias, prorrogável uma vez por igual período (CF/88 · Art. 136).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 13"
  },
  {
    "id": "real-fgv-oab40-q14",
    "leiId": "constituicao-federal",
    "numero": "64",
    "ref": "CF/88 · Art. 64",
    "area": "Constitucional",
    "q": "O Presidente da República almeja apresentar ao Poder Legislativo um projeto de lei sobre cidadania, além de obter rapidamente a sua aprovação. Com isso, quer cumprir uma promessa realizada durante sua campanha eleitoral. Por essa razão, consulta o Advogado-Geral da União para saber qual é a correta orientação constitucional a ser observada para a concretização do seu objetivo. Com base na situação hipotética narrada e no sistema jurídicoconstitucional brasileiro, assinale a opção que indica, corretamente, a resposta apresentada pelo Advogado-Geral da União.",
    "alts": [
      "Edição de medida provisória, para que a iniciativa pudesse produzir efeitos rapidamente, devendo-se lembrar ainda que, por essa via, imediatamente ficaria trancada a pauta do Congresso Nacional para deliberar sobre outra matéria.",
      "Apresentação de projeto de lei na Câmara dos Deputados com pedido de urgência, sendo que, por essa via, cada Casa do Congresso Nacional, sucessivamente, tem até 45 (quarenta e cinco) dias para deliberar sobre a proposta, sob o risco de sobrestamento das demais deliberações.",
      "Solicitação à base de apoio do Executivo no âmbito do Congresso Nacional para que inicie o processo legislativo de uma Emenda Constitucional, pois, só assim, ele poderia solicitar urgência para a deliberação da proposta nas Casas Legislativas.",
      "Requerimento, ao Congresso Nacional, de delegação para elaboração de lei delegada, pois, assim, ele não teria emendas ao seu projeto e, imediatamente, a lei produziria seus efeitos."
    ],
    "certa": 1,
    "porque": "Urgência presidencial dá 45 dias a cada Casa para deliberar, sob pena de sobrestamento (CF/88 · Art. 64).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 14"
  },
  {
    "id": "real-fgv-oab40-q15",
    "leiId": "constituicao-federal",
    "numero": "236",
    "ref": "CF/88 · Art. 236",
    "area": "Constitucional",
    "q": "Determinada associação nacional, que congrega oficiais do registro e notários, foi surpreendida com a publicação da Lei Federal X, que mudou a destinação dos emolumentos cartorários, de modo que uma parte dos valores arrecadados passaria a ser destinada a políticas públicas do governo federal na área de educação. Considerando a iminente perda de arrecadação, a associação procura você, na qualidade de advogado(a), para saber da constitucionalidade da Lei Federal X. Com base na hipótese narrada e no sistema jurídico-constitucional brasileiro, assinale a opção que apresenta, corretamente, o seu parecer.",
    "alts": [
      "Não há inconstitucionalidade na Lei Federal X, pois os emolumentos cartorários, por serem recursos públicos, devem ter a destinação que lhe é atribuída em lei.",
      "A Lei Federal X é inconstitucional, pois vincula a destinação dos emolumentos cartorários a finalidade diversa daquela prevista na ordem constitucional.",
      "A Lei Federal X é coerente com o sistema constitucional, pois mudou a destinação dos emolumentos cartorários apenas no âmbito da União.",
      "Os emolumentos cartorários devem ser direcionados ao custeio da seguridade social, logo, a Lei Federal X afronta a ordem constitucional."
    ],
    "certa": 1,
    "porque": "Emolumentos cartorários não podem ser vinculados a finalidade estranha ao serviço notarial e de registro (CF/88 · Art. 236).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 15"
  },
  {
    "id": "real-fgv-oab40-q16",
    "leiId": "constituicao-federal",
    "numero": "60",
    "ref": "CF/88 · Art. 60",
    "area": "Constitucional",
    "q": "Uma Proposta de Emenda à Constituição (PEC) é apresentada por um grupo de deputados federais, conforme autoriza a ordem constitucional, cujo objeto é a alteração do Art. 60, § 4º, inciso II, da CRFB/88, que passaria a ter a seguinte redação: o voto direto, aberto, universal e periódico. Depois de apertada aprovação nas comissões competentes, os autores da proposta solicitaram ao Presidente da Câmara dos Deputados que colocasse a referida PEC na pauta do plenário da Casa Legislativa, o que foi atendido. Paralelamente, outro grupo de parlamentares, ao perceber que, pela movimentação política, a PEC possivelmente seria aprovada, procura uma ação jurídica para impedir tal votação pelo plenário da Casa. A respeito da ação jurídica capaz de impedir tal votação pelo plenário da Casa, segundo o sistema brasileiro de controle de constitucionalidade, assinale a afirmativa correta.",
    "alts": [
      "Em razão da afronta à cláusula pétrea do voto secreto, qualquer legitimado a deflagar o controle concentrado de constitucionalidade pode ajuizar uma Ação Direta de Inconstitucionalidade (ADI) perante o Supremo Tribunal Federal.",
      "Com se está perante matéria interna corporis do Congresso Nacional, que só pode ser apreciada no âmbito do Poder Legislativo, a referida PEC, enquanto não for promulgada e se transformar em ato normativo existente e eficaz, não pode ser objeto de nenhum tipo de controle pelo Poder Judiciário.",
      "Por afronta a preceito fundamental, um legitimado pode ajuizar Arguição de Descumprimento de Preceito Fundamental (ADPF) perante o Supremo Tribunal Federal, nos termos da Constituição da República.",
      "Em razão da inobservância das limitações constitucionais materiais ao poder de emendar a Constituição, qualquer deputado federal tem legitimidade ativa para impetrar mandado de segurança perante o Supremo Tribunal Federal."
    ],
    "certa": 3,
    "porque": "Voto secreto é cláusula pétrea; parlamentar pode impetrar mandado de segurança contra PEC que o viole (CF/88 · Art. 60).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 16"
  },
  {
    "id": "real-fgv-oab40-q18",
    "leiId": "constituicao-federal",
    "numero": "109",
    "ref": "CF/88 · Art. 109",
    "area": "Constitucional",
    "q": "STJ transfere à Justiça Federal apuração da morte de líderes de trabalhadores rurais em Rondônia A pedido da Procuradoria-Geral da República (PGR), a Terceira Seção do Superior Tribunal de Justiça (STJ) determinou a transferência, para a Justiça Federal, de seis inquéritos relativos a crimes de homicídio praticados contra líderes de trabalhadores rurais e outras pessoas que denunciaram grilagem de terras e exploração ilegal de madeira em Rondônia. Notícias do STJ – 25/08/2023 A notícia acima, informada no site do STJ, diz respeito a um instituto exclusivo para a proteção dos Direitos Humanos previsto na Constituição Federal/88. Assinale a opção que o indica.",
    "alts": [
      "Arguição de Descumprimento de Preceito Fundamental.",
      "Incidente de Deslocamento de Competência.",
      "Tese com Repercussão Geral.",
      "Ação Popular."
    ],
    "certa": 1,
    "porque": "Grave violação de direitos humanos pode gerar incidente de deslocamento de competência para a Justiça Federal (CF/88 · Art. 109).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 18"
  },
  {
    "id": "real-fgv-oab40-q21",
    "leiId": "cpc",
    "numero": "21",
    "ref": "CPC · Art. 21",
    "area": "Processo",
    "q": "Uma sociedade empresária colombiana celebrou, na Inglaterra, com uma sociedade alemã, um contrato para a entrega de 500 (quinhentas) sacas de café tipo arábica no Porto de Santos, Brasil, sem cláusula de eleição de foro exclusivo. Durante o transporte, houve um acidente com a embarcação, que acarretou o perecimento da mercadoria. Você, como advogado(a), é procurado(a) para ajuizar a presente ação. De acordo com o direito internacional privado brasileiro, assinale a opção que indica a autoridade judiciária competente para processar e julgar eventual demanda entre as contratantes.",
    "alts": [
      "A autoridade judiciária inglesa, única e exclusivamente.",
      "A autoridade judiciária colombiana, concorrentemente.",
      "A autoridade judiciária alemã, única e exclusivamente.",
      "A autoridade judiciária brasileira, concorrentemente."
    ],
    "certa": 3,
    "porque": "Entrega da mercadoria no Brasil atrai a jurisdição brasileira concorrente (CPC · Art. 21).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 21"
  },
  {
    "id": "real-fgv-oab40-q22",
    "leiId": "lindb",
    "numero": "11",
    "ref": "LINDB · Art. 11",
    "area": "Civil",
    "q": "A Fundação de Juristas Moçambique–Brasil, associação privada de fim de interesse coletivo, constituiu-se na década de 1990, na cidade de Maputo, capital de Moçambique, e pretende abrir filial no Brasil. Você, advogado(a) especializado em Direito Internacional, é procurado pela Fundação para avaliar a pretensão do caso em tela. Sobre a hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "A Fundação não poderá ter filial no Brasil, salvo se houver prévia decisão da justiça brasileira autorizativa.",
      "A Fundação não poderá ter filial no Brasil, antes da aprovação dos atos constitutivos pelo governo brasileiro, ficando a filial sujeita à lei brasileira.",
      "A Fundação não poderá ter filial no Brasil, salvo se houver prévia autorização legislativa do Congresso Nacional.",
      "A Fundação não poderá ter filial no Brasil, antes da aprovação dos atos constitutivos pelo governo moçambicano, ficando a filial sujeita à lei moçambicana."
    ],
    "certa": 1,
    "porque": "Organização estrangeira só abre filial no Brasil após aprovação dos atos constitutivos pelo governo brasileiro (LINDB · Art. 11).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 22"
  },
  {
    "id": "real-fgv-oab40-q23",
    "leiId": "constituicao-federal",
    "numero": "84",
    "ref": "CF/88 · Art. 84",
    "area": "Constitucional",
    "q": "O Presidente da República se quedou inerte quanto à elaboração e ao envio do projeto de Lei Orçamentária Anual (LOA) da União para aprovação do Congresso Nacional no prazo estabelecido pela CRFB/88. O Presidente do Congresso Nacional, então, assumiu a responsabilidade de elaboração de um novo projeto de LOA e de envio para tramitação e aprovação de ambas as Casas do Congresso Nacional. Nesse caso, é correto afirmar que:",
    "alts": [
      "Caso aprovada, a referida LOA será inconstitucional por vício de iniciativa, já que é de competência privativa do Presidente da República sua elaboração e seu envio ao Congresso Nacional, não podendo o Presidente do Congresso Nacional realizar tal elaboração nem mesmo em caráter excepcional.",
      "Comprovada a inércia do Presidente da República, admite-se, de forma subsidiária, que a iniciativa do referido projeto de LOA seja exercida por pessoa diversa, a exemplo do Presidente do Congresso Nacional.",
      "Quando o Presidente da República deixa de apresentar o projeto de LOA da União no prazo legal, a CRFB/88 prevê a possibilidade de o Poder Judiciário, o Ministério Público, a Defensoria Pública e o Poder Legislativo apresentarem, autonomamente, seus respectivos projetos de orçamentos para tramitação no Congresso Nacional.",
      "A referida LOA somente não será inconstitucional, por vício de iniciativa, caso sua aprovação se dê pelo processo legislativo de aprovação de lei complementar, uma vez que, por se tratar de hipótese excepcional, a Constituição Federal de 1988 prevê um maior rigor para sua aprovação."
    ],
    "certa": 0,
    "porque": "Elaborar e enviar o projeto da LOA é competência privativa do Presidente da República (CF/88 · Art. 84).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 23"
  },
  {
    "id": "real-fgv-oab40-q24",
    "leiId": "constituicao-federal",
    "numero": "71",
    "ref": "CF/88 · Art. 71",
    "area": "Administrativo",
    "q": "A Escolinha do Gol, entidade privada sem fins lucrativos, que realiza sua função social de fomento ao esporte no Município Alfa, Estado Beta, entre os anos de 2020 a 2022, recebeu diretamente da União a quantia de R$ 100.000,00 (cem mil reais) para financiar seu programa beneficente de ensino e treinamento de futebol para crianças carentes da localidade. Pedro, administrador da instituição e técnico de futebol da escolinha, recebeu, em janeiro de 2023, uma notificação do Tribunal de Contas da União (TCU) intimando a instituição a prestar contas dos recursos recebidos no prazo de 30 (trinta) dias, sob pena da imediata devolução, acrescida de juros, correção monetária e multa. Tendo Pedro aplicado 100% dos recursos recebidos nas atividades da escolinha, contrata você, como advogado, para orientá-lo sobre a notificação Diante desse cenário, assinale a opção que apresenta sua orientação.",
    "alts": [
      "Por não se tratar de uma entidade pública, e sim de uma instituição privada, não se submete à fiscalização e ao controle de qualquer Tribunal de Contas.",
      "Não pode o TCU fiscalizar e controlar tais repasses, cabendo apenas ao Tribunal de Contas do Estado Beta, por ser o Município Alfa destinatário e efetivo usuário de tais recursos repassados.",
      "É devida a prestação de contas de qualquer pessoa física ou jurídica, pública ou privada que receba e utilize dinheiro público.",
      "Apenas deverão prestar contas dos recursos públicos recebidos aqueles que os aplicarem em atividade diversa da originalmente estabelecida ou que não os tenham aplicado integralmente."
    ],
    "certa": 2,
    "porque": "Quem recebe e utiliza dinheiro público deve prestar contas ao Tribunal de Contas (CF/88 · Art. 71).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 24"
  },
  {
    "id": "real-fgv-oab40-q25",
    "leiId": "constituicao-federal",
    "numero": "150",
    "ref": "CF/88 · Art. 150",
    "area": "Tributário",
    "q": "A sociedade empresária Books & Books Ltda., verificando a queda na receita de venda de livros impressos e o fechamento de inúmeras outras livrarias locais, decide alterar seu negócio para importação e comercialização no mercado interno de livros eletrônicos acompanhados dos respectivos aparelhos exclusivamente leitores. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "A importação de tais livros eletrônicos e seus respectivos aparelhos leitores por Books & Books Ltda. fica imune da incidência do Imposto de Importação.",
      "A comercialização no mercado interno de tais livros eletrônicos por Books & Books Ltda. é imune da incidência de Imposto sobre Circulação de Mercadorias, mas não é imune da incidência deste tributo estadual na comercialização de seus respectivos aparelhos leitores.",
      "Embora tais livros eletrônicos e seus respectivos aparelhos leitores importados e comercializados no mercado interno por Books & Books Ltda. sejam equiparados a livros, o Imposto de Importação e o Imposto sobre Circulação de Mercadorias, por serem tributos indiretos, não podem ser alcançados por essa imunidade.",
      "Os livros eletrônicos e seus respectivos aparelhos leitores importados e comercializados por Books & Books Ltda. não podem ser equiparados a livros, razão pela qual não incide qualquer imunidade sobre a importação ou a comercialização deles no mercado interno."
    ],
    "certa": 0,
    "porque": "Imunidade dos livros alcança o livro eletrônico e o aparelho exclusivamente leitor (CF/88 · Art. 150).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 25"
  },
  {
    "id": "real-fgv-oab40-q26",
    "leiId": "constituicao-federal",
    "numero": "151",
    "ref": "CF/88 · Art. 151",
    "area": "Tributário",
    "q": "Para conter a escalada de preços dos combustíveis que vem afetando a economia nacional, a equipe econômica do governo federal estuda a possibilidade de conceder, mediante lei complementar editada exclusivamente para tal fim, uma isenção temporária de um ano sobre todos os tributos federais e estaduais incidentes sobre os combustíveis (petróleo e derivados), atendendo aos requisitos das leis orçamentárias. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "A concessão de tal isenção, mediante lei complementar, de caráter nacional, exclusivamente para este fim é admitida pela Constituição Federal.",
      "Sendo tal benefício fiscal apenas temporário, pode ser excepcionalmente admitido por ter, como causa, uma situação extraordinária de interesse nacional.",
      "Tal lei afronta a Constituição Federal ao atingir tributos de competência estadual.",
      "A competência tributária é privativa da Agência Nacional de Petróleo (ANP) quanto à tributação de combustíveis, e tal lei acaba por violá-la."
    ],
    "certa": 2,
    "porque": "A União não pode conceder isenção de tributos da competência dos Estados (CF/88 · Art. 151).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 26"
  },
  {
    "id": "real-fgv-oab40-q27",
    "leiId": "constituicao-federal",
    "numero": "156",
    "ref": "CF/88 · Art. 156",
    "area": "Tributário",
    "q": "João e José decidem constituir uma sociedade empresária, denominada Informática ABC Ltda., especializada na prestação de serviços na área de informática. João integralizou 50% do capital social da sociedade com dinheiro, e José integralizou os seus 50% com um imóvel de sua propriedade localizado no Município Alfa, a ser utilizado como sede da empresa. Dois anos depois do início das atividades da sociedade empresária, José recebe uma notificação da Secretaria de Fazenda do Município Alfa, por falta de pagamento do Imposto sobre a Transmissão de Bens Imóveis (ITBI), devido no ato da integralização do capital social da empresa, por ser ele, segundo a legislação local, o contribuinte deste imposto. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "José é responsável solidário pelo recolhimento do ITBI incidente sobre essa transmissão.",
      "As empresas do setor de informática, por expressa disposição de lei complementar nacional, estão isentas do pagamento de ITBI.",
      "É devida a cobrança do ITBI, uma vez que houve a transmissão da propriedade do imóvel de José para a empresa Informática ABC Ltda. no ato da integralização do capital social.",
      "O ITBI não incide sobre a transmissão de bens incorporados ao patrimônio de Informática ABC Ltda., em realização de capital."
    ],
    "certa": 3,
    "porque": "ITBI não incide na integralização de imóvel ao capital social da empresa (CF/88 · Art. 156).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 27"
  },
  {
    "id": "real-fgv-oab40-q28",
    "leiId": "constituicao-federal",
    "numero": "154",
    "ref": "CF/88 · Art. 154",
    "area": "Tributário",
    "q": "Determinado país declarou guerra ao Brasil. Para fazer frente aos gastos com o esforço de guerra, a União resolveu criar, por lei federal ordinária, um imposto extraordinário de guerra, com a mesma hipótese de incidência do Imposto sobre a Transmissão Causa Mortis e Doações. A alíquota fixada pela lei federal era de 1% sobre o valor da doação ou do montante transmitido causa mortis. Sobre esse imposto extraordinário, assinale a afirmativa correta.",
    "alts": [
      "Não pode ser criado, pois viola a competência tributária dos Estados e do Distrito Federal.",
      "Como apresenta hipótese de incidência idêntica à do imposto estadual, somente poderia ser criado por lei complementar.",
      "Configura hipótese de bitributação ilegal, razão pela qual não poderia ser admitido.",
      "É válido, mas deve ser suprimido, gradativamente, cessadas as causas de sua criação."
    ],
    "certa": 3,
    "porque": "Imposto extraordinário de guerra é válido, mas deve ser suprimido cessadas as causas de sua criação (CF/88 · Art. 154).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 28"
  },
  {
    "id": "real-fgv-oab40-q29",
    "leiId": "constituicao-federal",
    "numero": "153",
    "ref": "CF/88 · Art. 153",
    "area": "Tributário",
    "q": "O Município Alfa pretende firmar convênio com a União para fiscalizar e arrecadar diretamente o Imposto sobre a Propriedade Territorial Rural (ITR) dos imóveis rurais situados em seu território. Acerca dessa pretensão municipal, assinale a afirmativa correta.",
    "alts": [
      "Tal convênio, caso firmado, configura um exemplo de transferência de competência tributária plena da União para o Município.",
      "Caso firme tal convênio, o Município Alfa terá direito a ficar com 100% do ITR arrecadado referente aos imóveis rurais situados em seu território.",
      "Tal convênio é legalmente vedado por configurar delegação de capacidade tributária ativa.",
      "O Município Alfa pode receber delegação para arrecadar o tributo, mas sua fiscalização é privativa de agentes da Administração Tributária Federal."
    ],
    "certa": 1,
    "porque": "Município que fiscaliza e arrecada o ITR por convênio fica com 100% do arrecadado (CF/88 · Art. 153).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 29"
  },
  {
    "id": "real-fgv-oab40-q34",
    "leiId": "constituicao-federal",
    "numero": "41",
    "ref": "CF/88 · Art. 41",
    "area": "Administrativo",
    "q": "Jamile, após aprovação em concurso público, foi investida em cargo efetivo na Secretaria de Administração do Estado Alfa, no qual alcançou a estabilidade. No entanto, o mencionado ente federativo decidiu reformular o seu quadro de pessoal, de modo que, após o devido processo legislativo, fez publicar a Lei XYX que extinguiu a carreira e, consequentemente, o cargo efetivo ocupado por Jamile, e, em razão disso, ato contínuo, promoveu sua exoneração. Diante dessa situação hipotética, à luz das disposições constitucionais acerca dos servidores públicos, assinale a afirmativa correta.",
    "alts": [
      "Jamile não pode ser afetada pela alteração legislativa em comento, pois possui o direito adquirido de permanecer no cargo para o qual foi aprovada em concurso.",
      "O Estado Alfa deve promover o aproveitamento de Jamile em outro cargo, ainda que com atribuições e remuneração distintas daquele para o qual ela fora aprovada em concurso.",
      "A exoneração de Jamile revela-se adequada e pertinente, diante da extinção da carreira e do cargo efetivo que ocupava pela Lei XYZ.",
      "Jamile, em razão da extinção do cargo, deve ficar em disponibilidade, com remuneração proporcional ao tempo de serviço, até o seu adequado aproveitamento em outro cargo."
    ],
    "certa": 3,
    "porque": "Extinto o cargo, o servidor estável fica em disponibilidade com remuneração proporcional até o aproveitamento (CF/88 · Art. 41).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 34"
  },
  {
    "id": "real-fgv-oab40-q36",
    "leiId": "constituicao-federal",
    "numero": "225",
    "ref": "CF/88 · Art. 225",
    "area": "Constitucional",
    "q": "Município Alfa criou regularmente uma Unidade de Conservação (UC), por meio de decreto do Prefeito. Três anos depois, mediante a realização de novos estudos técnicos e de consulta pública, o chefe do Executivo municipal se convenceu de que deveria reduzir os limites geográficos da Unidade de Conservação. Sabendo que o Prefeito está prestes a assinar novo decreto promovendo a supressão e a desafetação de uma parte dessa Unidade de Conservação, um grupo de ambientalistas procurou você como advogado(a). Nesse contexto, assinale a opção que apresenta, corretamente, sua orientação acerca do novo decreto.",
    "alts": [
      "O decreto em questão não pode ser considerado válido, pois quaisquer alterações na UC devem ser precedidas de autorização dos órgãos ambientais estadual e federal.",
      "Não há qualquer mácula no aludido decreto, uma vez que foram realizados novos estudos técnicos e consulta pública, que são imprescindíveis para quaisquer alterações na UC.",
      "É inviável a alteração pretendida por decreto, haja vista que a desafetação ou redução dos limites de uma Unidade de Conservação só pode ser feita mediante lei específica.",
      "O decreto em análise está em consonância com o ordenamento jurídico, na medida em que, se a criação da UC se deu por tal via, sua redução pode ser realizada pelo mesmo instrumento normativo."
    ],
    "certa": 2,
    "porque": "Reduzir ou desafetar unidade de conservação só pode ser feito por lei específica, não por decreto (CF/88 · Art. 225).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 36"
  },
  {
    "id": "real-fgv-oab40-q37",
    "leiId": "codigo-civil",
    "numero": "1658",
    "ref": "CC · Art. 1658",
    "area": "Civil",
    "q": "Mariana e Lucas estão casados há mais de 10 anos em regime da comunhão parcial de bens. Recentemente, Mariana descobriu que Lucas vem mantendo uma relação extraconjugal com uma vizinha. A descoberta abalou profundamente o casamento, e Mariana pediu o divórcio. Considerando a quebra do dever de fidelidade, Mariana alega que Lucas perdeu o direito sobre todos os bens do casal, ou seja, ela entende que, apesar do regime de comunhão parcial de bens, o patrimônio construído ao longo do casamento não deverá ser partilhado. Sobre a hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "O adultério traduz-se em violação do dever de recíproca fidelidade no casamento. Assim, em razão da traição de Lucas, Mariana tem direito à indenização correspondente a parte dos bens do casal.",
      "A discussão de culpa e culpados para o divórcio não é mais necessária e, por isso, a divisão de bens deve seguir as regras do regime escolhido no casamento.",
      "O adultério é uma das mais graves infrações dos deveres conjugais e tem, como consequência, a perda do direito à meação.",
      "O adultério não interfere na partilha de bens do casal, mas tão somente no convívio do pai adúltero com os filhos menores de idade."
    ],
    "certa": 1,
    "porque": "Na comunhão parcial, a partilha segue o regime de bens, sem discussão de culpa pelo divórcio (CC · Art. 1658).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 37"
  },
  {
    "id": "real-fgv-oab40-q38",
    "leiId": "codigo-civil",
    "numero": "156",
    "ref": "CC · Art. 156",
    "area": "Civil",
    "q": "Joaquim estava jantando com sua família em um restaurante, quando percebeu que sua filha tinha iniciado um quadro alérgico, apresentando dificuldades respiratórias, que a colocavam em grave risco de morte. Em frente ao restaurante, havia uma clínica médica, onde buscaram atendimento. O médico de plantão, aproveitando-se da situação de urgência, exigiu pagamento antecipado de valor exorbitante – muito acima do cobrado regularmente por ele ou pelo mercado para esse tipo de atendimento. Joaquim, em desespero, anuiu com o pagamento desproporcional. Entretanto, depois do susto, consultou você, como advogado(a). Após inteirar-se do caso, você afirmou ao seu cliente que o negócio jurídico celebrado entre ele e o médico padecia de um defeito. Assinale a opção que o indica.",
    "alts": [
      "Dolo, com prazo decadencial de seis meses.",
      "Lesão, com prazo decadencial de dois anos.",
      "Estado de perigo, com prazo decadencial de quatro anos.",
      "Estado de necessidade, sem prazo decadencial."
    ],
    "certa": 2,
    "porque": "Assumir obrigação excessivamente onerosa para salvar-se de grave dano configura estado de perigo (CC · Art. 156).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 38"
  },
  {
    "id": "real-fgv-oab40-q39",
    "leiId": "codigo-civil",
    "numero": "443",
    "ref": "CC · Art. 443",
    "area": "Civil",
    "q": "André, mediante contrato escrito, comprou o carro de passeio de seu vizinho, Bernardo. Duas semanas depois, enquanto André o conduzia por uma das principais avenidas da cidade, o veículo quebrou, por causa de um defeito não aparente na mangueira do radiador. Para pretender indenização por perdas e danos em desfavor de Bernardo pelo ocorrido, André deve provar",
    "alts": [
      "a existência de cláusula expressa no contrato de garantia contra vícios ocultos.",
      "a preexistência do defeito, mesmo que desconhecido por Bernardo.",
      "a preexistência do defeito e que Bernardo tinha conhecimento dele.",
      "a preexistência do defeito, que Bernardo tinha conhecimento dele e a existência de cláusula no contrato de garantia contra vícios ocultos."
    ],
    "certa": 2,
    "porque": "Perdas e danos por vício oculto exigem que o alienante conhecesse o defeito preexistente (CC · Art. 443).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 39"
  },
  {
    "id": "real-fgv-oab40-q41",
    "leiId": "codigo-civil",
    "numero": "96",
    "ref": "CC · Art. 96",
    "area": "Civil",
    "q": "Antônio, locatário de um imóvel residencial, verificou uma enorme infiltração atrás dos armários da cozinha. Com a finalidade de evitar maior deterioração do imóvel, Antônio realizou a obra a fim de reparar o dano e conservar o bem. Aproveitando a presença do empreiteiro em sua casa, reformou todos os armários dos quartos, para incluir portas de espelho e puxadores em cobre com o único objetivo de deixá-los mais sofisticados, pois os anteriores estavam em perfeito estado. Aproveitou também a oportunidade para incluir um grande aquário embutido na parede da sala. Diante da situação narrada, assinale a afirmativa correta.",
    "alts": [
      "Por não ser proprietário do bem, as obras realizadas por Antônio não podem ser consideradas como benfeitorias.",
      "As obras realizadas por Antônio são classificadas como benfeitorias úteis, pois facilitam o uso do bem.",
      "O reparo na cozinha é uma benfeitoria necessária, porque conserva e evita que a coisa se deteriore, e a reforma dos armários e do aquário são benfeitorias voluptuárias, pois tratase de mero deleite.",
      "A reforma dos armários dos quartos e o aquário da sala valorizam o bem, sendo consideradas como benfeitorias úteis, diferente do reparo na cozinha que, por força da gravidade, classifica-se como benfeitoria necessária."
    ],
    "certa": 2,
    "porque": "Reparo que conserva a coisa é benfeitoria necessária; obra de mero deleite é voluptuária (CC · Art. 96).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 41"
  },
  {
    "id": "real-fgv-oab40-q42",
    "leiId": "codigo-civil",
    "numero": "1634",
    "ref": "CC · Art. 1634",
    "area": "Civil",
    "q": "Vitória e Rodrigo foram casados, em regime de comunhão parcial de bens, e são pais de Mariana. Quando Mariana atingiu 16 (dezesseis) anos, os pais divorciaram-se, passando a residir em lares distintos e a compartilhar a guarda de Mariana. Mariana passou a residir com o pai. A respeito do dever de educação de Mariana, assinale a afirmativa correta.",
    "alts": [
      "Caberá a Vitória e a Rodrigo, já que o dever de educação inserido nos deveres e direitos dos pais com relação aos filhos, no exercício do poder familiar, independe da situação conjugal de ambos.",
      "Com o divórcio, o dever de educação passa a ser somente do pai, com quem Mariana reside, sendo impossível fisicamente Vitória colaborar nesse sentido, dada a distância física de Mariana.",
      "Com o divórcio, caberá este dever somente ao pai, Rodrigo, pois, em que pese a guarda compartilhada, Mariana reside com ele.",
      "A guarda e a convivência determinam a quem caberá o dever de educar o filho, de modo que, nesse caso, o dever de educação passa a ser somente do pai."
    ],
    "certa": 0,
    "porque": "Educar os filhos é dever do poder familiar de ambos os pais, qualquer que seja a situação conjugal (CC · Art. 1634).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 42"
  },
  {
    "id": "real-fgv-oab40-q43",
    "leiId": "eca",
    "numero": "39",
    "ref": "ECA · Art. 39",
    "area": "Infância",
    "q": "Rafael e Marta se casaram. Rafael tem dois filhos do relacionamento anterior, ambas crianças com idade inferior a 5 anos. A genitora das crianças teve decretada a perda do poder familiar em processo regular, com trânsito em julgado. Marta, então, em processo igualmente regular, adota os filhos de Rafael, passando em julgado também a decisão que lhe conferiu a maternidade. Marta e Rafael não conseguem manter um relacionamento saudável em razão do comportamento agressivo de Rafael, e, por isso, depois de alguns anos, eles se divorciam. No curso do processo, Marta demonstrou a impossibilidade da guarda compartilhada e obteve, judicialmente, a fixação da guarda unilateral das crianças, com direito a convívio semanal deferido a Rafael. Indignado, Rafael procura sua orientação como advogado(a), sob o argumento de que a adoção deve ser desfeita ou, ao menos, considerada sua paternidade biológica para fins de guarda. Sobre o caso, assinale a afirmativa que apresenta, corretamente, sua orientação.",
    "alts": [
      "A guarda unilateral do adotante é inadmitida em casos de adoção, devendo ser pretendida a revisão da decisão para fixação da guarda compartilhada.",
      "A adoção deve ser anulada judicialmente em caso de divórcio, pois este significa a quebra do vínculo que deu origem à filiação por adoção retornando a guarda, bem como todo o poder familiar, ao genitor biológico.",
      "Ainda que a adoção seja indissolúvel, o vínculo biológico deve, de fato, ter precedência sobre a filiação originada pela adoção para fins de definição da guarda.",
      "A adoção atribui a condição plena de filho ao adotado e de mãe à adotante, sendo completamente irrelevante essa origem da filiação como elemento influenciador do modelo de guarda."
    ],
    "certa": 3,
    "porque": "Adoção é irrevogável e atribui condição plena de filho, sem influenciar o modelo de guarda (ECA · Art. 39).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 43"
  },
  {
    "id": "real-fgv-oab40-q44",
    "leiId": "eca",
    "numero": "120",
    "ref": "ECA · Art. 120",
    "area": "Infância",
    "q": "Rafael, de 16 anos, foi apreendido após invadir uma loja de cosméticos e, mediante o emprego de arma de fogo, subtrair os pertences do caixa. Devidamente processado, o juízo da infância aplicou a medida de semiliberdade ao adolescente, tendo ocorrido o trânsito em julgado. Depois de dois meses de cumprimento da medida, Laura, mãe de Rafael, procura você, como advogado(a), buscando sua orientação acerca da possibilidade de o adolescente realizar atividades externas, considerando que foi inaugurado estabelecimento que oferece diversos cursos profissionalizantes em local próximo à unidade socioeducativa. Sobre o caso narrado, levando em conta o Estatuto da Criança e do Adolescente, assinale a orientação que, corretamente, você deu a Laura.",
    "alts": [
      "No regime de semiliberdade é possível realizar atividades externas, desde que haja autorização do juízo competente para a execução da medida socioeducativa.",
      "A semiliberdade só admite atividades externas após um ano de cumprimento da medida. Dessa forma, por ora, Rafael não poderá ser incluído no curso profissionalizante almejado.",
      "É possível que Rafael realize atividades externas, independentemente de autorização judicial.",
      "Durante a semiliberdade é inviável a realização de atividades externas, pois elas são cabíveis apenas nas medidas socioeducativas de liberdade assistida e de prestação de serviços à comunidade."
    ],
    "certa": 2,
    "porque": "Na semiliberdade, atividades externas são possíveis independentemente de autorização judicial (ECA · Art. 120).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 44"
  },
  {
    "id": "real-fgv-oab40-q45",
    "leiId": "cdc",
    "numero": "51",
    "ref": "CDC · Art. 51",
    "area": "Consumidor",
    "q": "Carlos, um consumidor, celebrou um contrato de adesão para aquisição de um pacote turístico. Ao ler atentamente o contrato, Carlos identificou uma cláusula que determinava que ele não poderia requerer indenização à empresa em caso de eventuais prejuízos decorrentes de cancelamentos por causas naturais. Preocupado, Carlos procura você, como advogado(a), para buscar amparo legal e entender a validade da cláusula em questão. Diante disso, assinale a afirmativa que apresenta, corretamente, sua orientação.",
    "alts": [
      "A cláusula é válida, porque o Art. 51 do CDC possui um rol exemplificativo de cláusulas abusivas, e essa cláusula específica não está listada entre as proibidas.",
      "A cláusula é inválida, porque o Art. 51 do CDC possui um rol taxativo de cláusulas abusivas, e essa cláusula não está listada entre as permitidas.",
      "A cláusula é válida, porque o Art. 51 do CDC, que possui um rol de cláusulas abusivas, não se aplica aos contratos de adesão.",
      "A cláusula é inválida, porque o Art. 51 do CDC apresenta um rol exemplificativo de cláusulas abusivas, permitindo a anulação das cláusulas que se mostrem abusivas, mesmo que não listadas."
    ],
    "certa": 3,
    "porque": "O rol de cláusulas abusivas é exemplificativo; cláusula que exclui indenização do consumidor é nula (CDC · Art. 51).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 45"
  },
  {
    "id": "real-fgv-oab40-q47",
    "leiId": "falencias",
    "numero": "108",
    "ref": "Lei 11.101/2005 · Art. 108",
    "area": "Empresarial",
    "q": "O juiz da falência da sociedade empresária Refrigeração Abaíra Ltda. determinou que o administrador judicial ficasse responsável pela guarda dos bens arrecadados. O administrador judicial, entretanto, apresentou justificativas que o impossibilitavam de assumir tal encargo. Foi proposto ao juiz que os bens situados fora do estabelecimento da falida ficassem sob a guarda do Sr. Belmonte, conhecido empresário na Comarca, e sob a responsabilidade do administrador judicial. Para os bens situados dentro do estabelecimento, inclusive o próprio imóvel, propôs o administrador judicial que a Sra. América Dourada, exadministradora da sociedade e representante da falida no processo, fosse nomeada depositária dos bens. Sobre a proposta do administrador judicial, assinale a afirmativa correta.",
    "alts": [
      "É ilícita, porque é uma atribuição legal e personalíssima do administrador judicial ter os bens arrecadados do falido sob sua guarda.",
      "Deve ser acatada, pois é permitido que os bens arrecadados fiquem sob a guarda da pessoa por ele escolhida e sob sua responsabilidade, podendo também qualquer dos representantes do falido ser nomeado depositário dos bens.",
      "Deve ser rejeitada, ante a vedação legal que o falido ou qualquer de seus representantes seja nomeado depositário de quaisquer bens.",
      "Deve ser aceita somente se os depositários indicados – Sr. Belmonte e Sra. América Dourada – prestarem caução antes de serem imitidos na posse dos bens."
    ],
    "certa": 1,
    "porque": "Bens arrecadados podem ficar sob guarda de pessoa escolhida pelo administrador judicial, sob sua responsabilidade (Lei 11.101/2005 · Art. 108).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 47"
  },
  {
    "id": "real-fgv-oab40-q48",
    "leiId": "propriedade-industrial",
    "numero": "40",
    "ref": "Lei 9.279/1996 · Art. 40",
    "area": "Empresarial",
    "q": "Os cientistas Pio Alves e Cardoso Moreira desenvolveram dois produtos que reúnem os requisitos de patenteabilidade e reivindicaram a autoria perante o Instituto Nacional da Propriedade Industrial (INPI). O primeiro recebeu registro de patente na categoria de invenção e, o segundo, a patente na categoria de modelo de utilidade. Assinale a opção que indica o privilégio de exploração que as patentes assegurarão aos autores.",
    "alts": [
      "Temporário, para ambos.",
      "Vitacílio, para ambos.",
      "Perpétuo, até a terceira geração de descedentes dos autores.",
      "Temporário, para Pio Alves, autor da invenção, e vitalício para Cardoso Moreira, autor do modelo de utilidade."
    ],
    "certa": 0,
    "porque": "Patente de invenção e de modelo de utilidade asseguram privilégio de exploração temporário (Lei 9.279/1996 · Art. 40).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 48"
  },
  {
    "id": "real-fgv-oab40-q49",
    "leiId": "codigo-civil",
    "numero": "986",
    "ref": "CC · Art. 986",
    "area": "Empresarial",
    "q": "Quatro pessoas naturais constituíram uma sociedade para exploração de prestação de serviços de entrega domiciliar, mas não se preocuparam em arquivar o documento particular de constituição em qualquer registro. Considerando a situação dessa sociedade e as disposições aplicáveis, assinale a afirmativa correta.",
    "alts": [
      "Ela se rege pelas normas da sociedade em comum e, subsidiariamente, no que forem compatíveis, pelas normas da sociedade simples.",
      "Ela se rege pelas normas da sociedade em conta de participação e, subsidiariamente e no que forem compatíveis, pelas normas das sociedades por ações.",
      "Ela se rege pelas normas da sociedade simples e, subsidiariamente e no que forem compatíveis, pelas normas da sociedade cooperativa.",
      "Ela se rege pelas normas da companhia e, subsidiariamente e no que forem compatíveis, pelas normas da sociedade limitada."
    ],
    "certa": 0,
    "porque": "Sociedade sem registro rege-se pelas normas da sociedade em comum e, subsidiariamente, da simples (CC · Art. 986).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 49"
  },
  {
    "id": "real-fgv-oab40-q50",
    "leiId": "codigo-civil",
    "numero": "968",
    "ref": "CC · Art. 968",
    "area": "Empresarial",
    "q": "A partir de 2022, a possibilidade de o local de exercício da atividade empresarial ser virtual passou a ser reconhecido no Código Civil. A respeito desse tema, assinale a afirmativa correta.",
    "alts": [
      "Se o empresário ou a sociedade empresária exercer a empresa em local virtual, tal local é denominado pelo Código Civil de “estabelecimento virtual”, com o mesmo significado jurídico de estabelecimento.",
      "Ao contrário do local físico de exercício da empresa, se ele for virtual, a fixação do horário de funcionamento competirá ao Município, observada a regra geral de qualquer horário ou dia da semana, inclusive feriados.",
      "Quando o local em que se exerce a atividade empresarial for virtual, o endereço informado para fins de registro poderá ser, conforme o caso, o endereço do empresário individual ou o de um dos sócios da sociedade empresária.",
      "A escolha do local virtual de exercício da empresa impõe ao empresário ou ao administrador da sociedade empresária o dever de comunicar sua alteração à Junta Comercial nos 15 (quinze) dias seguintes."
    ],
    "certa": 2,
    "porque": "Atividade empresarial virtual pode informar como endereço o do empresário ou de um dos sócios (CC · Art. 968).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 50"
  },
  {
    "id": "real-fgv-oab40-q51",
    "leiId": "cpc",
    "numero": "1023",
    "ref": "CPC · Art. 1023",
    "area": "Processo",
    "q": "Felipe propôs ação de reparação de danos contra Gustavo fundada em responsabilidade extracontratual, em razão de Felipe ter sido atacado pelo cachorro de Gustavo, enquanto transitava pela rua perto de sua casa. Em primeira instância, os pedidos formulados por Felipe em sua petição inicial foram julgados totalmente procedentes. Depois da publicação da sentença de procedência, Gustavo interpôs apelação para buscar a reforma integral da sentença. Simultaneamente, Felipe opôs embargos de declaração contra a sentença para obter a majoração dos honorários de sucumbência, considerando que não foi fixado o percentual mínimo previsto no Art. 85, § 2º, do Código de Processo Civil. Sobre essa situação hipotética, assinale a afirmativa que apresenta, corretamente, a conduta que você, como advogado(a) do embargado, deverá adotar.",
    "alts": [
      "Apresentar nova apelação após o julgamento dos embargos de declaração opostos por Felipe, independentemente do resultado do julgamento dos embargos de declaração.",
      "Complementar ou alterar as razões de apelação, se houver o acolhimento dos embargos de declaração opostos por Felipe.",
      "Ratificar as razões de sua apelação após o julgamento dos embargos opostos por Felipe, sob pena de não conhecimento do recurso de apelação.",
      "Apresentar nova apelação após o julgamento dos embargos de declaração opostos por Felipe se os os embargos de declaração forem acolhidos."
    ],
    "certa": 1,
    "porque": "Acolhidos os embargos de declaração, a outra parte pode complementar ou alterar as razões de apelação (CPC · Art. 1023).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 51"
  },
  {
    "id": "real-fgv-oab40-q52",
    "leiId": "cpc",
    "numero": "1037",
    "ref": "CPC · Art. 1037",
    "area": "Processo",
    "q": "Leonardo adquiriu uma televisão na Loja Francesa pelo valor de R$ 12.000,00 (doze mil reais), quantia que seria paga por meio de cartão de crédito em 12 (doze) parcelas de R$ 1.000,00. Ocorre que, após o pagamento da 6ª (sexta) parcela, a Loja Francesa passou a cobrar R$ 2.000,00 (dois mil reais) de Leonardo nas 6 (seis) parcelas restantes. Por ter constatado a cobrança indevida somente depois de realizar o pagamento integral, Leonardo ajuizou ação pelo procedimento comum em face da Loja Francesa para ser ressarcido em dobro pelo valor indevidamente cobrado na forma do Art. 42, parágrafo único, do Código de Defesa do Consumidor. Depois da contestação e regular instrução, o Juízo da Vara Cível competente proferiu sentença julgando procedente o pedido de Leonardo, com a consequente condenação da Loja Francesa ao pagamento de R$12.000,00, acrescido de correção monetária e juros legais. Ato contínuo, a Loja Francesa interpôs recurso de apelação, que foi desprovido pelo Tribunal de Justiça. Em seguida, a Loja Francesa interpôs recurso especial, porém intempestivamente. Como existiam inúmeros recursos sobre a admissibilidade da devolução em dobro em caso de cobrança indevida contra o consumidor, com fundamento no Art. 42, parágrafo único, do Código de Defesa do Consumidor, essa controvérsia jurídica foi afetada para o rito do julgamento dos recursos repetitivos e implicou o sobrestamento do recurso especial da Loja Francesa. Ato contínuo, Leonardo requereu que o recurso especial da Loja Francesa não fosse sobrestado, uma vez que era intempestivo. Embora intempestivo o recurso, o referido requerimento foi indeferido. Na condição de advogado(a) de Leonardo, assinale a opção que indica o recurso cabível para alterar essa decisão.",
    "alts": [
      "Não será possível interpor qualquer recurso, pois é irrecorrível a decisão que indefere o requerimento de exclusão de sobrestamento do recurso especial impactado pelo procedimento dos recursos especiais repetitivos.",
      "Reclamação, pois é irrecorrível a decisão que indefere o requerimento de exclusão de sobrestamento do recurso especial impactado pelo procedimento dos recursos especiais repetitivos.",
      "Ação rescisória, pois é irrecorrível a decisão que indefere o requerimento de exclusão de sobrestamento do recurso especial impactado pelo procedimento dos recursos especiais repetitivos.",
      "Agravo interno, pois esse é o recurso cabível contra a decisão que indefere o requerimento de exclusão de sobrestamento do recurso especial impactado pelo procedimento dos recursos especiais repetitivos."
    ],
    "certa": 3,
    "porque": "Contra decisão que indefere exclusão de sobrestamento em repetitivos cabe agravo interno (CPC · Art. 1037).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 52"
  },
  {
    "id": "real-fgv-oab40-q53",
    "leiId": "cpc",
    "numero": "774",
    "ref": "CPC · Art. 774",
    "area": "Processo",
    "q": "O engenheiro civil José Carlos Silva trabalha em Aracaju/SE. Ele realizou a reforma da casa de Luzia, no valor de R$ 15.000,00 (quinze mil reais). O serviço foi devidamente prestado, sem qualquer reclamação por eventuais falhas por parte de Luzia. Contudo, Luzia não efetuou o pagamento no prazo estipulado. José Carlos procurou Luzia para resolver o pagamento da dívida sem buscar o Poder Judiciário e, após diversas tratativas, Luzia assinou um documento particular em que reconhece a dívida de R$ 15.000,00 (quinze mil reais). O referido instrumento também foi assinado por duas testemunhas. Porém, no prazo estipulado para cumprimento da obrigação, Luzia não efetuou o pagamento e José Carlos ajuizou uma execução de título extrajudicial em face de Luzia. Depois da citação e da ausência do pagamento de Luzia, José Carlos pede ao Juiz que Luzia indique bens sujeitos à penhora, sob pena de multa, pois caso não indique, sua conduta poderá ser considerada atentatória à dignidade da justiça. Sobre o requerimento de José Carlos, assinale a afirmativa correta.",
    "alts": [
      "José Carlos não poderá efetuar esse requerimento, pois não é possível o arbitramento de multa caso Luzia não indique bens sujeitos à penhora.",
      "José Carlos poderá efetuar esse requerimento, sendo considerada atentatória à dignidade da justiça conduta comissiva ou omissiva da executada que intimada, não indica ao juiz quais são e onde estão os bens sujeitos à penhora e os respectivos valores, nem exibe prova de sua propriedade e, se for o caso, a certidão negativa de ônus.",
      "José Carlos poderá efetuar esse requerimento, sendo possível o arbitramento de multa superior a 30% do valor atualizado da execução, mas não poderá ocorrer nenhuma outra sanção de natureza processual ou material em face da executada",
      "José Carlos não poderá efetuar esse requerimento, pois é sua obrigação indicar os bens possíveis de penhora de Luzia."
    ],
    "certa": 1,
    "porque": "Não indicar bens à penhora quando intimado é ato atentatório à dignidade da justiça (CPC · Art. 774).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 53"
  },
  {
    "id": "real-fgv-oab40-q54",
    "leiId": "cpc",
    "numero": "104",
    "ref": "CPC · Art. 104",
    "area": "Processo",
    "q": "Júlio, advogado ainda inexperiente, preocupado com a possibilidade de perder o prazo para oferecer contestação em favor de Roberta, sua cliente que está viajando, indaga a você se ele deve esperar o retorno de Roberta, que esqueceu de fornecer procuração. Diante desse cenário, assinale a afirmativa que, corretamente, apresenta sua orientação.",
    "alts": [
      "Júlio pode oferecer contestação, independentemente de procuração, desde que junte o instrumento aos autos no prazo de 15 dias, a fim de evitar preclusão.",
      "Júlio pode oferecer contestação, independentemente de instrumento de mandato, apenas se a parte contrária concordar.",
      "Júlio deve aguardar o retorno de Roberta, tendo em vista que o advogado não será admitido a postular em juízo sem procuração.",
      "Júlio, caso os direitos tratados em juízo sejam disponíveis, pode oferecer contestação mesmo que desacompanhada de procuração e, caso os mencionados direitos estejam indisponíveis, ele deve aguardar o retorno de Roberta, tendo em vista que, nesse caso, o advogado não será admitido a postular em juízo sem procuração."
    ],
    "certa": 0,
    "porque": "Advogado pode contestar sem procuração para evitar preclusão, juntando-a em 15 dias (CPC · Art. 104).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 54"
  },
  {
    "id": "real-fgv-oab40-q55",
    "leiId": "cpc",
    "numero": "183",
    "ref": "CPC · Art. 183",
    "area": "Processo",
    "q": "Na qualidade de servidor público estadual, Marcos ajuizou ação pelo procedimento comum contra o Estado de Minas Gerais, buscando obter o pagamento de determinada verba remuneratória que lhe teria sido suprimida de forma administrativa, em contrariedade ao que dispõe a lei. Depois da citação do Estado de Minas Gerais e do regular curso do feito, o juiz responsável pela tramitação da ação julgou procedente o pedido formulado por Marcos, condenando o ente estatal ao pagamento da verba remuneratória. Na sequência, o cartório da serventia do juízo procedeu à intimação eletrônica das partes acerca da sentença, visto tratar-se de processo eletrônico. Sobre a situação hipotética descrita, assinale a afirmativa correta.",
    "alts": [
      "O prazo de que disporá o Estado de Minas Gerais para a interposição de eventual recurso de apelação será de 15 (quinze) dias úteis, contados do dia útil seguinte à consulta ao teor da intimação ou ao término do prazo para que a consulta se dê, dado que a intimação da sentença ocorreu de forma eletrônica, não devendo o prazo ser contado em dobro.",
      "O Estado de Minas Gerais poderá alegar a nulidade da intimação, visto não ser lícita a utilização de meio eletrônico para a comunicação de atos processuais, sendo imprescindível a intimação pessoal do ente estatal, que somente se pode dar por carga ou remessa dos autos.",
      "Caso o Estado de Minas Gerais tivesse interposto apelação antes de intimado eletronicamente da sentença, o recurso haveria de ser considerado intempestivo, por ter sido apresentado antes do termo inicial do prazo.",
      "Caso vislumbre omissão, contradição, obscuridade ou erro material na sentença, o Estado de Minas Gerais poderá opor embargos de declaração, no prazo de 10 (dez) dias úteis, considerando, como início do prazo, o dia útil seguinte à consulta ao teor da intimação ou ao término do prazo para que a consulta se dê, dado que gozará de prazo em dobro para todas as suas manifestações processuais."
    ],
    "certa": 3,
    "porque": "Fazenda Pública tem prazo em dobro, inclusive 10 dias úteis para embargos de declaração (CPC · Art. 183).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 55"
  },
  {
    "id": "real-fgv-oab40-q56",
    "leiId": "cpc",
    "numero": "309",
    "ref": "CPC · Art. 309",
    "area": "Processo",
    "q": "Aline recebeu uma proposta de investimento de Gizé Ltda., instituição que atua no mercado financeiro, que lhe garantiria um retorno fixo mensal de 10% ao mês sobre o capital investido. Crendo tratar-se de um ótimo negócio, Aline transferiu R$ 500.000,00 (quinhentos mil reais) para a conta da Gizé Ltda., que passou a lhe apresentar extratos mensais, apontando um suposto crescimento do capital. Entretanto, alguns meses depois, foi divulgado em um importante veículo de comunicação que a Gizé Ltda. estava sendo investigada pela prática de pirâmide financeira. Muito nervosa, Aline tentou contato telefônico com a instituição, sem sucesso. Depois de inúmeros e-mails, Aline decidiu ir ao estabelecimento onde funcionava a Gizé Ltda., mas encontrou o imóvel abandonado. Constatando tratar-se de um golpe, Aline, por meio de advogado(a), decidiu ajuizar pedido de tutela cautelar em caráter antecedente, com o objetivo de efetivar o arresto de R$ 500.000,00 (quinhentos mil reais), antes de formular o pedido principal, de rescisão do contrato, com devolução do valor depositado, cobrança dos rendimentos contratados e indenização pelos danos morais sofridos. Sobre essa modalidade de tutela provisória, assinale a afirmativa correta.",
    "alts": [
      "Sendo deferida a tutela cautelar antecedente requerida por Aline, ela deverá ser efetivada no prazo de 60 (sessenta) dias, sob pena de perda da eficácia da tutela cautelar concedida.",
      "Sendo efetivada a tutela cautelar antecedente requerida por Aline, o pedido principal deverá ser formulado no prazo de 15 (quinze) dias, sob pena de perda da eficácia da tutela cautelar concedida.",
      "Se o pedido principal formulado por Aline for julgado improcedente, haverá a perda da eficácia da tutela cautelar concedida.",
      "Se houver a perda da eficácia da tutela cautelar antecedente, tal pedido poderá ser renovado posteriormente, com base nos mesmos fundamentos."
    ],
    "certa": 2,
    "porque": "Julgado improcedente o pedido principal, perde eficácia a tutela cautelar concedida (CPC · Art. 309).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 56"
  },
  {
    "id": "real-fgv-oab40-q57",
    "leiId": "codigo-penal",
    "numero": "14",
    "ref": "CP · Art. 14",
    "area": "Penal",
    "q": "Arthur resolveu furtar os cabos de eletricidade da linha férrea de sua cidade, a fim de revender o cobre, clandestinamente. Contudo, após iniciar o corte para retirar os fios de cobre, foi surpreendido pelo trem, que o atropelou, vindo a sofrer a amputação dos membros inferiores. Arthur foi denunciado como incurso nas penas do delito de furto. Sobre o caso, assinale a afirmativa que apresenta a linha de defesa correta.",
    "alts": [
      "Deve ser reconhecida a tentativa, com a correspondente diminuição da pena, já que o delito não chegou a se consumar.",
      "Pode ser reduzida a pena diante do arrependimento posterior, uma vez que, em razão do fato, Arthur perdeu os dois membros inferiores.",
      "Arthur deve ser absolvido, pois está-se diante de crime impossível, por absoluta ineficácia do meio.",
      "Arthur pode ser beneficiado com o perdão judicial, diante do sofrimento que lhe foi imposto pelas consequências do delito."
    ],
    "certa": 0,
    "porque": "Furto interrompido antes da consumação é tentativa, com diminuição de pena (CP · Art. 14).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 57"
  },
  {
    "id": "real-fgv-oab40-q58",
    "leiId": "codigo-penal",
    "numero": "13",
    "ref": "CP · Art. 13",
    "area": "Penal",
    "q": "Júlio desferiu um tapa no rosto de Jacinto, que foi projetado contra um poste em que havia um fio de alta tensão exposto, algo que não foi visto nem poderia ser imaginado por Júlio, pois já era noite e havia pouca iluminação. Jacinto recebeu uma forte descarga elétrica, que foi causa suficiente de sua morte. Sobre a responsabilidade de Júlio pelo resultado morte, assinale a afirmativa correta.",
    "alts": [
      "Júlio deve responder pelo homicídio doloso de Jacinto, tendo em vista que o resultado morte não teria ocorrido se não fosse a agressão dolosa.",
      "A descarga elétrica é uma concausa superveniente relativamente independente que, por si só, produziu o resultado morte, devendo Júlio responder por lesão corporal.",
      "Júlio agiu com dolo no delito antecedente e culpa no consequente, devendo responder por delito preterdoloso de lesão corporal seguida de morte.",
      "A descarga elétrica pode ser imputada a Júlio, ante a violação objetiva de um dever de cuidado, devendo Júlio ser responsabilizado por homicídio culposo."
    ],
    "certa": 1,
    "porque": "Concausa superveniente relativamente independente que por si só produz a morte rompe o nexo com o resultado (CP · Art. 13).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 58"
  },
  {
    "id": "real-fgv-oab40-q59",
    "leiId": "codigo-penal",
    "numero": "158",
    "ref": "CP · Art. 158",
    "area": "Penal",
    "q": "Joaquim dirigia-se a uma agência bancária para sacar o valor de sua aposentadoria. Todavia, às 10h, ao se aproximar do estabelecimento, foi abordado por Gilson que, com emprego de arma de fogo, ordenou que Joaquim entrasse em seu carro. Em seguida, Gilson conduziu o veículo até um motel e, mediante ameaça de morte, exigiu que a vítima transferisse valores para a conta bancária de Gilson, por meio de operações via PIX e TED, sendo certo que houve restrição da liberdade da vítima por tempo relevante, condição necessária para obtenção da vantagem de R$ 12.000,00 (doze mil reais) efetivamente auferida em desfavor de Joaquim, após o que Gilson liberou a vítima. Diante do cenário descrito, assinale a opção que indica o(s) crime(s) praticados por Gilson.",
    "alts": [
      "Roubo circunstanciado pelo emprego de arma de fogo.",
      "Extorsão mediante sequestro.",
      "Sequestro ou cárcere privado.",
      "Extorsão mediante restrição da liberdade da vítima."
    ],
    "certa": 3,
    "porque": "Restringir a liberdade da vítima para obter vantagem por PIX configura extorsão qualificada (CP · Art. 158).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 59"
  },
  {
    "id": "real-fgv-oab40-q60",
    "leiId": "maria-da-penha",
    "numero": "24-A",
    "ref": "Lei 11.340/2006 · Art. 24-A",
    "area": "Penal",
    "q": "Paulo é investigado em um Inquérito Policial pelos crimes de ameaça e lesão corporal em face de sua esposa, Maria. Ao longo da investigação, foi decretada medida protetiva de afastamento de 1.000m em relação à vítima. Posteriormente, movido por ciúmes em razão de uma mensagem de Maria a um amigo, Paulo foi ao encontro dela com o intuito de questioná-la sobre o fato, violando a medida protetiva da qual já havia sido regularmente intimado. Tendo em vista o que preconiza a Lei nº 11.340/2006, está correto afirmar que Paulo",
    "alts": [
      "praticou um crime de ação penal pública incondicionada.",
      "está incurso nas penas de um crime inafiançável.",
      "cometeu uma contravenção penal que comporta o oferecimento de proposta de suspensão condicional do processo.",
      "pode ser submetido a um decreto de prisão preventiva em seu desfavor, mas não cometeu crime."
    ],
    "certa": 0,
    "porque": "Descumprir medida protetiva de urgência é crime de ação penal pública incondicionada (Lei 11.340/2006 · Art. 24-A).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 60"
  },
  {
    "id": "real-fgv-oab40-q61",
    "leiId": "codigo-penal",
    "numero": "333",
    "ref": "CP · Art. 333",
    "area": "Penal",
    "q": "Antônio, funcionário público, foi designado como servidor responsável por conduzir a licitação de um Hospital Público que desejava adquirir 100.000 (cem mil) doses de um determinado medicamento. Patrícia, funcionária da sociedade empresária Medicante Ltda., descobre o contato de Antônio e, de seu celular pessoal, manda um áudio no qual se oferece para dividir sua comissão com o funcionário público caso a sua empresa fosse a vencedora. O valor da comissão de Patrícia era de R$50.000,00 (cinquenta mil reais), em caso de vitória na licitação. Antônio, indignado com a proposta de Patrícia, encaminha os fatos aos seus superiores que enviam Notícia de Crime à autoridade policial com atribuição para investigar os fatos. Tomando por base o fato de não ter havido o pagamento do valor oferecido, assinale a opção que indica o crime pelo qual Patrícia poderá ser responsabilizada.",
    "alts": [
      "Corrupção passiva tentada, na medida em que o crime é material, sendo necessário o efetivo pagamento da vantagem indevida para o crime ser consumado.",
      "Corrupção passiva consumada, na medida em que o crime é formal, bastando o oferecimento da vantagem ilícita ao servidor público para a sua consumação.",
      "Corrupção ativa tentada, na medida em que o crime é material, sendo necessário o efetivo pagamento da vantagem indevida para o crime ser consumado.",
      "Corrupção ativa consumada, na medida em que o crime é formal, bastando o oferecimento da vantagem ilícita ao servidor público para a sua consumação."
    ],
    "certa": 3,
    "porque": "Oferecer vantagem a funcionário público para influir em licitação configura corrupção ativa, mesmo sem pagamento (CP · Art. 333).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 61"
  },
  {
    "id": "real-fgv-oab40-q62",
    "leiId": "juizados",
    "numero": "61",
    "ref": "Lei 9.099/1995 · Art. 61",
    "area": "Penal",
    "q": "O médico João dos Santos, durante a realização de uma cirurgia na perna de um paciente, cometeu um erro que acabou provocando a necessária amputação do membro do paciente. A pena cominada à lesão corporal culposa é de dois meses a um ano, à lesão corporal grave é de um a cinco anos e à lesão corporal gravíssima, de dois a oito anos. Sobre a atuação do médico João Santos, assinale a afirmativa correta.",
    "alts": [
      "Ele cometeu o crime de lesão corporal culposa, devendo sua conduta ser julgada perante o Juizado Especial Criminal, o que, pela pena abstratamente cominada, torna aplicáveis, em tese, as medidas despenalizadoras da Lei nº 9.099/95.",
      "Ele, apesar de não ter atuado com dolo, cometeu o crime de lesão corporal gravíssima em razão da perda de membro do paciente, não fazendo jus a nenhuma das medidas despenalizadoras da Lei nº 9.099/95, devendo o caso ser julgado perante a Vara Criminal.",
      "Ele, apesar de não ter atuado com dolo, cometeu o crime de lesão corporal grave em razão da inutilização do membro e, apesar de ser julgado perante a Vara Criminal, fará jus à suspensão condicional do processo, medida despenalizadora prevista na Lei nº 9.099/95.",
      "Ele cometeu o crime de lesão corporal gravíssima em razão da perda de membro do paciente, apesar de não ter atuado com dolo, e, em função da pena cominada ao delito, fará jus à suspensão condicional do processo, medida despenalizadora prevista na Lei nº 9.099/95."
    ],
    "certa": 0,
    "porque": "Lesão corporal culposa é infração de menor potencial ofensivo, julgada no Juizado Especial Criminal (Lei 9.099/1995 · Art. 61).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 62"
  },
  {
    "id": "real-fgv-oab40-q63",
    "leiId": "codigo-penal",
    "numero": "145",
    "ref": "CP · Art. 145",
    "area": "Penal",
    "q": "Luís Vicente, secretário de fazenda do Município Alfa, foi ofendido por Iório, secretário de fazenda do Estado Beta, que, durante discurso na tribuna da Câmara dos Vereadores, afirmou que “Luís Vicente comete peculato, desviando recursos do caixa municipal em proveito próprio e de seus familiares!” Luís Vicente procurou você, como advogado(a), para que você o oriente sobre a medida cabível para responsabilizar Iório pela ofensa à sua honra. Nesse contexto, é correto afirmar que Luís Vicente",
    "alts": [
      "só pode ajuizar uma queixa-crime em face de Iório, pois o delito contra a honra desafia ação penal privada.",
      "pode oferecer representação contra Iório ao Ministério Público, pois sua qualidade de servidor público impõe a ação penal pública na defesa de sua honra.",
      "pode optar entre ajuizar queixa-crime em face de Iório ou oferecer representação ao Ministério Público.",
      "não pode fazer nada a respeito, diante da imunidade material de Iório, pela sua qualidade de ocupante de cargo político."
    ],
    "certa": 2,
    "porque": "Calúnia contra funcionário público admite queixa-crime do ofendido ou representação ao Ministério Público (CP · Art. 145).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 63"
  },
  {
    "id": "real-fgv-oab40-q64",
    "leiId": "cpp",
    "numero": "318-A",
    "ref": "CPP · Art. 318-A",
    "area": "Penal",
    "q": "Vanessa, primária e sem antecedentes, grávida de seis meses, foi presa em flagrante no aeroporto no momento em que embarcava com destino à Espanha de posse de 10kg de substância entorpecente (cocaína). Vanessa foi autuada pela prática do crime de tráfico internacional de drogas (Art. 33, caput, c/c. Art. 40, inciso I, ambos da Lei nº 11.343/06). Sobre a possibilidade de prisão domiciliar em favor de Vanessa, assinale a afirmativa correta.",
    "alts": [
      "A quantidade de drogas apreendida e a transnacionalidade do delito obstam a concessão de prisão domiciliar.",
      "O pedido de prisão domiciliar é injustificável, tendo em vista que Vanessa ainda está no sexto mês de gestação.",
      "A natureza não violenta do delito imputado e a gestação de Vanessa autorizam a concessão de prisão domiciliar.",
      "Apenas se houver comprovação de gravidez de risco haverá previsão legal que justifique a concessão de prisão domiciliar."
    ],
    "certa": 2,
    "porque": "Gestante presa preventivamente pode ter a prisão substituída por domiciliar (CPP · Art. 318-A).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 64"
  },
  {
    "id": "real-fgv-oab40-q65",
    "leiId": "execucao-penal",
    "numero": "183",
    "ref": "Lei 7.210/1984 · Art. 183",
    "area": "Penal",
    "q": "Juliano foi definitivamente condenado à pena de 8 (oito) anos de reclusão, em regime inicial fechado. Após 2 (dois) anos de cumprimento da pena, foi detectado que Juliano passou a ter uma doença mental grave, tornando-o inteiramente incapaz de compreender o caráter ilícito dos fatos pelos quais havia sido condenado. Neste caso, como advogado(a) de Juliano, você deverá",
    "alts": [
      "postular ao Juiz da Execução Penal a conversão da pena em medida de segurança.",
      "ajuizar uma ação de revisão criminal, postulando a substituição da pena privativa de liberdade por medida de segurança.",
      "suscitar incidente de insanidade mental do acusado, a fim de apurar a integridade mental de Juliano ao tempo da ação criminosa.",
      "solicitar que Juliano seja colocado em prisão-albergue domiciliar, como medida substitutiva do encarceramento."
    ],
    "certa": 0,
    "porque": "Doença mental grave superveniente na execução permite converter a pena em medida de segurança (Lei 7.210/1984 · Art. 183).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 65"
  },
  {
    "id": "real-fgv-oab40-q66",
    "leiId": "cpp",
    "numero": "474",
    "ref": "CPP · Art. 474",
    "area": "Processo",
    "q": "Roberto Jorge, após regular pronúncia, foi levado a Júri, ocasião em que foi mantido algemado durante toda a sessão de julgamento, com a justificativa de ser pessoa de índole perigosa, já que responde à acusação por crime doloso contra a vida. A defesa técnica impugnou, sem sucesso, a determinação do Juízo. O Ministério Público, em plenário, postulou a condenação do acusado, asseverando que sua periculosidade fica comprovada pela necessidade do uso de algemas durante o julgamento. Roberto Jorge foi condenado pelo Conselho de Sentença, tendo sido aplicada pena privativa de liberdade de 15 (quinze) anos de reclusão. Você, como advogado(a) de Roberto Jorge, interpôs apelação criminal. Assinale a afirmativa que apresenta, corretamente, o objetivo da sua demanda.",
    "alts": [
      "Postular a reforma da sentença, com a absolvição do acusado, pois este foi prejudicado no julgamento em razão do uso artbitrário de algemas.",
      "Arguir a nulidade posterior à pronúncia, em razão da manutenção do réu algemado, sem necessidade concreta, e da referência a este fato pelo órgão do Ministério Público.",
      "Arguir a nulidade da sessão de julgamento, em razão da manutenção do réu algemado; a manifestação do Ministério Público, contudo, não é vedada pela lei processual.",
      "Postular a redução das penas aplicadas pelo Juiz-Presidente, pois o uso de algemas e sua menção como argumento de autoridade não caracterizam nenhuma nulidade."
    ],
    "certa": 1,
    "porque": "Manter o réu algemado no júri sem necessidade concreta gera nulidade posterior à pronúncia (CPP · Art. 474).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 66"
  },
  {
    "id": "real-fgv-oab40-q68",
    "leiId": "juizados",
    "numero": "82",
    "ref": "Lei 9.099/1995 · Art. 82",
    "area": "Processo",
    "q": "Suelen ajuizou queixa-crime contra Bolívar, pela prática do crime de exercício arbitrário das próprias razões praticado sem violência ou grave ameaça, previsto no Art. 345, caput e parágrafo único, do CP, cuja pena cominada é de detenção de quinze dias a um mês, ou multa. A queixa-crime foi ajuizada perante o Juízo competente, que, após todo o trâmite preliminar, sendo infrutífero qualquer tipo de solução negociada, já na audiência de instrução e julgamento, rejeitou a queixa. Diante do caso narrado, como advogado(a) de Suelen, assinale a opção que indica o recurso que deve ser interposto.",
    "alts": [
      "Recurso em Sentido Estrito, interposto na Vara Criminal. As razões podem ser apresentadas diretamente no Tribunal.",
      "Apelação, a ser interposta no Juizado Especial Criminal, já acompanhada de razões recursais dirigidas à Turma Recursal.",
      "Apelação, a ser interposta na Vara Criminal. As razões podem ser apresentadas diretamente na Turma Recursal.",
      "Recurso em Sentido Estrito, interposto no Juizado Especial Criminal, acompanhado de razões recursais dirigidas à Turma Recursal."
    ],
    "certa": 1,
    "porque": "Contra rejeição da queixa no Juizado Especial Criminal cabe apelação à Turma Recursal, já com razões (Lei 9.099/1995 · Art. 82).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 68"
  },
  {
    "id": "real-fgv-oab40-q69",
    "leiId": "previdencia",
    "numero": "46",
    "ref": "Lei 8.213/1991 · Art. 46",
    "area": "Previdenciário",
    "q": "José, mecânico, contando com 12 (doze) meses de contribuição para a Previdência Social, sofreu acidente de trabalho, tornandose tetraplégico. Em razão do acidente, ficou completamente incapacitado para o trabalho. Diante dessas condições, assinale a afirmativa correta.",
    "alts": [
      "José não terá direito à aposentadoria por incapacidade permanente, uma vez que não cumpriu a carência mínima de 24 (vinte e quatro) meses de contribuição.",
      "José, necessitando da assistência permanente de outra pessoa, terá acrescido o valor da sua aposentadoria por incapacidade permanente em até 50% (cinquenta por cento).",
      "José, caso se recupere e volte a trabalhar voluntariamente, terá sua aposentadoria cancelada automaticamente, a partir da data do retorno.",
      "José, sendo portador de doença ou lesão ao filiar-se ao Regime Geral de Previdência Social, não terá direito à aposentadoria por incapacidade permanente, ainda que a incapacidade sobrevenha, após a filiação, por motivo de progressão ou agravamento dessa doença ou lesão."
    ],
    "certa": 2,
    "porque": "Retorno voluntário ao trabalho cancela automaticamente a aposentadoria por incapacidade permanente (Lei 8.213/1991 · Art. 46).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 69"
  },
  {
    "id": "real-fgv-oab40-q70",
    "leiId": "previdencia",
    "numero": "25",
    "ref": "Lei 8.213/1991 · Art. 25",
    "area": "Previdenciário",
    "q": "Manoel é segurado de baixa renda, tendo sido recolhido à prisão, em regime fechado, no dia 01/01/2022. Antes da prisão, ele recolheu 12 contribuições mensais à Previdência Social e tem, como único dependente, o filho Maurício, de 19 anos. Diante destas considerações, sobre o auxílio-reclusão assinale a afirmativa correta.",
    "alts": [
      "Maurício não faz jus ao benefício do auxílio-reclusão, uma vez que seu pai, Manoel, não cumpriu a carência de 24 (vinte e quatro) meses.",
      "Maurício, apesar de Manoel cumprir a carência exigida, não faz jus ao benefício do auxílio-reclusão por possuir mais de 18 (dezoito) anos.",
      "Caso Manoel venha a exercer atividade, ainda que em regime fechado, haverá a perda do direito ao recebimento do auxílioreclusão para seu dependente.",
      "O requerimento de Manoel solicitando o auxílio-reclusão deve ser instruído com a certidão de nascimento do dependente, sem a necessidade de certidão sobre o seu recolhimento à prisão."
    ],
    "certa": 0,
    "porque": "Auxílio-reclusão exige carência de 24 contribuições mensais do segurado preso (Lei 8.213/1991 · Art. 25).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 70"
  },
  {
    "id": "real-fgv-oab40-q71",
    "leiId": "clt",
    "numero": "614",
    "ref": "CLT · Art. 614",
    "area": "Trabalho",
    "q": "Os sindicatos de classe de uma determinada categoria elaboraram uma convenção coletiva normatizando o pagamento do adicional de penosidade. A norma previa vigência de 2 (dois) anos, com término em outubro de 2023. Considerando esses fatos e o que dispõe a CLT, assinale a afirmativa correta.",
    "alts": [
      "Mesmo com a vigência encerrada, os trabalhadores que recebiam o adicional possuem direito adquirido, e o pagamento deve prosseguir.",
      "Ao término da vigência da norma coletiva, caso ela não seja renovada, os trabalhadores perderão o direito ao adicional.",
      "Os trabalhadores que já recebiam o adicional continuarão com o direito se isso for homologado pelo Ministério do Trabalho.",
      "A vantagem se incorpora ao contrato de trabalho dos empregados ativos, e os admitidos posteriormente ao dies ad quem da norma coletiva não a receberão."
    ],
    "certa": 1,
    "porque": "Sem renovação, o adicional previsto em norma coletiva se perde ao fim da vigência de dois anos (CLT · Art. 614).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 71"
  },
  {
    "id": "real-fgv-oab40-q73",
    "leiId": "constituicao-federal",
    "numero": "7",
    "ref": "CF/88 · Art. 7º",
    "area": "Trabalho",
    "q": "Reinaldo, trabalhador rural, atua na Fazenda Boa Esperança como tratorista desde 1990. Em janeiro de 2021, o empregador de Reinaldo o dispensou sem justa causa, sendo que o ex-empregado ajuizou reclamação trabalhista em novembro de 2023. Sobre a situação apresentada, nos termos da Constituição Federal, assinale a afirmativa correta.",
    "alts": [
      "A prescrição para o trabalhador rural só tem início após uma prestação de contas, que não foi feita, razão pela qual não existe prescrição total.",
      "Como forma de proteção especial ao empregado rural, a lei garante que a ação possa ser proposta em até 5 (cinco) anos da extinção do contrato.",
      "Caso o reclamado suscite em defesa a prescrição extintiva, o juiz deverá acolhê-la.",
      "Somente se as verbas da extinção forem quitadas no sindicato de classe rural é que a prescrição bimestral terá início."
    ],
    "certa": 2,
    "porque": "Prescrição trabalhista de cinco anos, até dois após o fim do contrato, alcança também o trabalhador rural (CF/88 · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 73"
  },
  {
    "id": "real-fgv-oab40-q74",
    "leiId": "clt",
    "numero": "75-B",
    "ref": "CLT · Art. 75-B",
    "area": "Trabalho",
    "q": "Em 2024, uma companhia imobiliária contratou Olívia como estagiária. Olívia foi designada para trabalhar em regime de teletrabalho (trabalho em domicílio, home office) na confecção de planilhas de locatários inadimplentes, que, em seguida, são enviadas ao setor jurídico da sociedade empresária. Considerando os fatos e o que dispõe a CLT, assinale a afirmativa correta.",
    "alts": [
      "O regime de teletrabalho é incompatível com o estágio, por frustrar o seu objetivo principal que é a vivência prática das rotinas.",
      "Havendo autorização prévia do Juiz do Trabalho, é possível, em caráter excepcional, o regime de teletrabalho no estágio.",
      "Somente se estivesse na cota de estagiário com deficiência, ela poderia trabalhar em regime de teletrabalho.",
      "Se for conveniente para as partes, o regime de teletrabalho pode ser adotado nos contratos de estágio."
    ],
    "certa": 3,
    "porque": "Teletrabalho pode ser adotado também nos contratos de estágio, se conveniente às partes (CLT · Art. 75-B).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 74"
  },
  {
    "id": "real-fgv-oab40-q76",
    "leiId": "clt",
    "numero": "884",
    "ref": "CLT · Art. 884",
    "area": "Trabalho",
    "q": "Você advoga para o empregado, credor em uma reclamação trabalhista cuja decisão transitou em julgado. A liquidação de sentença foi promovida e, após manifestações das partes, foi homologado o cálculo da parte ré. Você continua entendendo que há erro nos cálculos homologados e pretende continuar a discutir a matéria. Diante disso, assinale a opção que apresenta a medida a ser adotada no interesse do seu cliente.",
    "alts": [
      "Deverá ser apresentado embargos à execução no prazo de cinco dias independentemente da garantia da execução ou da penhora.",
      "Não cabe qualquer medida, uma vez que se operou a preclusão, pois já houve manifestação sobre a conta de liquidação.",
      "Na sua manifestação, a ser feita em dez dias após a garantia do juízo, não há restrição de matéria, podendo ser discutido não só os cálculos, mas também a sentença de conhecimento.",
      "Após a garantia da execução ou penhorados os bens, você poderá apresentar impugnação à sentença de liquidação em cinco dias."
    ],
    "certa": 3,
    "porque": "Garantida a execução, o exequente tem cinco dias para impugnar a sentença de liquidação (CLT · Art. 884).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 76"
  },
  {
    "id": "real-fgv-oab40-q77",
    "leiId": "clt",
    "numero": "800",
    "ref": "CLT · Art. 800",
    "area": "Trabalho",
    "q": "Jeferson trabalhou em São Paulo de 2018 a 2023, quando foi dispensado sem justa causa e voltou para sua cidade de origem, Fortaleza/CE. Entendendo ter realizado sobrejornada sem receber, Jeferson contratou um advogado na sua cidade que ajuizou reclamação trabalhista distribuída a uma das Varas de Fortaleza/CE requerendo o pagamento de horas extras. A ex-empregadora foi citada para a audiência, que ocorrerá em quatro meses, mas pretende deslocar o feito para São Paulo, pois foi o único local da prestação de serviços e onde o autor foi contratado. Para tanto, a ex-empregadora o(a) contratou como advogado(a). Na qualidade de advogado(a) da sociedade empresária, considerando os fatos e o que dispõe a CLT, assinale a afirmativa correta.",
    "alts": [
      "A sociedade empresária poderá apresentar a exceção de incompetência territorial até a audiência.",
      "A sociedade empresária deve apresentar a exceção de incompetência territorial em até dez dias corridos, contados da citação.",
      "A sociedade empresária deverá apresentar a exceção de incompetência territorial em cinco dias úteis, contados da citação.",
      "Não se poderá apresentar exceção de incompetência territorial, porque a ação pode ser ajuizada no domicílio do autor, ainda que não coincida com o local da prestação dos serviços."
    ],
    "certa": 2,
    "porque": "Exceção de incompetência territorial deve ser apresentada em cinco dias úteis da citação (CLT · Art. 800).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 77"
  },
  {
    "id": "real-fgv-oab40-q78",
    "leiId": "clt",
    "numero": "844",
    "ref": "CLT · Art. 844",
    "area": "Trabalho",
    "q": "Em determinada reclamação trabalhista, com a presença das partes e dos advogados, ocorreu a 1ª audiência apenas para a tentativa de conciliação, que não teve sucesso. Então, o juiz recebeu a defesa e deferiu as provas testemunhais e os depoimentos pessoais recíprocos, sob pena de confissão, designando a data da instrução. Chegado o dia da audiência de instrução, as partes foram apregoadas e nenhuma delas estava presente, não havendo qualquer justificativa para as ausências. Assinale a opção que indica o que deve ocorrer com esse processo.",
    "alts": [
      "O juiz deverá designar nova audiência.",
      "O juiz deve aplicar a confissão somente em desfavor do autor.",
      "O magistrado julgará de acordo com a distribuição do ônus da prova.",
      "O processo será arquivado."
    ],
    "certa": 2,
    "porque": "Ausentes ambas as partes na instrução, o juiz julga conforme a distribuição do ônus da prova (CLT · Art. 844).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 78"
  },
  {
    "id": "real-fgv-oab40-q79",
    "leiId": "clt",
    "numero": "897",
    "ref": "CLT · Art. 897",
    "area": "Trabalho",
    "q": "Você é advogado de um trabalhador em sede de reclamação trabalhista. Em que pese o direito de seu cliente ser constitucionalmente assegurado, pois se trata de férias não gozadas um ano após o período aquisitivo, que tampouco foram indenizadas, a sentença de primeiro grau considerou o pedido improcedente. Do mesmo modo o recurso pertinente contra essa decisão também teve o provimento negado. Diante disso, considerando a decisão contrária ao dispositivo constitucional, você interpôs o recurso cabível, que não foi admitido sob a alegação de que não preenchia os pressupostos para tanto. Diante disso, assinale a afirmativa que apresenta, corretamente, a medida a ser adotada no interesse do seu cliente, sendo certo que as decisões não contêm nenhum vício de dúvida, omissão, obscuridade ou contradição.",
    "alts": [
      "Recurso de Revista.",
      "Agravo de Instrumento.",
      "Recurso Extraordinário.",
      "Agravo de Petição."
    ],
    "certa": 1,
    "porque": "Contra decisão que não admite recurso de revista cabe agravo de instrumento (CLT · Art. 897).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 79"
  },
  {
    "id": "real-fgv-oab40-q80",
    "leiId": "clt",
    "numero": "789",
    "ref": "CLT · Art. 789",
    "area": "Trabalho",
    "q": "Em sede de reclamação trabalhista na qual você advoga para o empregado, foi celebrado acordo entre as partes ainda na fase de conhecimento, antes da prolação da sentença. Na petição de lavra conjunta entre os advogados das partes nada constou acerca das custas processuais. Seu cliente é beneficiário da gratuidade de justiça, conforme decisão constante do processo desde o início. Sobre as custas processuais, considerando o silêncio das partes e havendo acordo, segundo o texto da CLT, assinale a afirmativa correta.",
    "alts": [
      "As custas deverão incidir em 2% sobre o valor do acordo e serão divididas em frações iguais pelas partes, sendo que, no caso de seu cliente, não haverá o pagamento por força da gratuidade de justiça.",
      "As custas deverão incidir em 10% sobre o valor do acordo e serão integralmente recolhidas pela parte ré.",
      "As custas deverão incidir em 2% sobre o valor do acordo e ficarão integralmente sob responsabilidade da parte autora que, na hipótese, está dispensada do recolhimento por força da gratuidade de justiça.",
      "As custas deverão incidir em 5% sobre o valor da causa, já que não houve prolação de sentença, e serão rateadas igualmente pelas partes, dispensado o autor do recolhimento pela gratuidade de justiça."
    ],
    "certa": 0,
    "porque": "No acordo, custas de 2% são divididas em partes iguais, sem pagamento por quem tem gratuidade (CLT · Art. 789).",
    "origem": "real",
    "fonte": "FGV · OAB 40º Exame · Questão 80"
  },
  {
    "id": "real-fgv-oab41-q1",
    "leiId": "estatuto-advocacia",
    "numero": "41",
    "ref": "EAOAB · Art. 41",
    "area": "Processo",
    "q": "O Conselho Seccional da OAB do Estado Alfa, por meio do seu Tribunal de Ética e Disciplina, instaurou processo disciplinar, ao fim do qual foi aplicada a pena de suspensão do advogado Daniel pelo prazo de seis meses pela conduta prevista no Art. 34, inciso XXX, do Estatuto da Advocacia (“praticar assédio moral, sexual ou discriminação”). Os mesmos fatos ensejaram a propositura de ação penal por parte do Ministério Público, sobrevindo, na instância criminal, a condenação de Daniel à pena de um ano de detenção, em regime aberto, substituída por uma pena restritiva de direitos. A decisão proferida na instância disciplinar transitou em julgado e já foi cumprida por Daniel há mais de um ano, ao passo que, na instância criminal, a execução da pena restritiva de direito encontra-se em curso. Com base nessa situação hipotética, considerando o instituto da reabilitação disciplinar, assinale a afirmativa correta.",
    "alts": [
      "Daniel pode requerer a reabilitação perante o órgão competente da OAB, porque decorrido mais de um ano do cumprimento da sanção disciplinar, a qual será irrecusável por se tratar de direito subjetivo do advogado.",
      "Embora decorrido mais de um ano do cumprimento da sanção disciplinar, Daniel ainda não faz jus à reabilitação disciplinar, mesmo que haja provas efetivas de bom comportamento, visto que o pedido de reabilitação depende também da correspondente reabilitação criminal.",
      "Havendo provas efetivas de bom comportamento, Daniel fará jus à reabilitação da sanção disciplinar que lhe foi imposta, porquanto decorrido mais de um ano do seu cumprimento, independentemente da reabilitação criminal, visto que há independência entre as instâncias.",
      "Caso decida requerer a reabilitação, Daniel deverá protocolar seu pedido diretamente no Conselho Federal da OAB, instância competente para revisar as decisões do Conselho Seccional e apreciar pedidos de reabilitação disciplinar."
    ],
    "certa": 1,
    "porque": "Reabilitação disciplinar exige um ano do cumprimento e, havendo crime, a correspondente reabilitação criminal (EAOAB · Art. 41).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 1"
  },
  {
    "id": "real-fgv-oab41-q2",
    "leiId": "estatuto-advocacia",
    "numero": "7",
    "ref": "EAOAB · Art. 7º",
    "area": "Processo",
    "q": "O juízo criminal da Comarca de ABC expediu mandado de prisão preventiva em desfavor de Saulo, o qual, no momento do cumprimento da medida, telefonou para sua amiga, a advogada criminalista Janete, rogando-lhe verbalmente que verificasse as razões daquela prisão, bem como levantasse outras informações sobre a investigação contra si instaurada. Ao se dirigir à autoridade policial responsável, Janete foi informada de que não poderia ter acesso aos autos do flagrante e nem aos do respectivo caderno apuratório, uma vez que não apresentou prova do mandato e os autos estão integralmente submetidos a sigilo. Com base nessas informações, e considerados os direitos da advocacia, assinale a afirmativa correta.",
    "alts": [
      "A negativa de acesso aos autos, na hipótese, possui respaldo legal, uma vez que, estando os autos submetidos a sigilo, o acesso de Janete dependeria da apresentação de procuração.",
      "O Estatuto da Advocacia e da OAB assegura o direito de Janete de examinar os autos do flagrante e do respectivo caderno apuratório, mesmo sem procuração, ainda que submetidos a sigilo.",
      "Na hipótese de haver diligências em andamento, a negativa de acesso aos autos da investigação possui suporte legal, extensiva aos elementos de prova já documentados, oriundos de diligências finalizadas.",
      "É vedado o fornecimento incompleto de autos ou o fornecimento de autos em que houve a retirada de peças relacionadas a diligências sigilosas em andamento, sob pena de responsabilização criminal e funcional."
    ],
    "certa": 0,
    "porque": "Autos sob sigilo só são acessíveis ao advogado com procuração nos autos (EAOAB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 2"
  },
  {
    "id": "real-fgv-oab41-q3",
    "leiId": "estatuto-advocacia",
    "numero": "32",
    "ref": "EAOAB · Art. 32",
    "area": "Processo",
    "q": "O empresário João Pedro, movido pelo sentimento de vingança, contrata o advogado Beraldo para propor ação de cobrança contra seu ex-sócio Marcos, apresentando frágeis documentos que comprovariam uma suposta dívida. A ação foi proposta e, concedida medida cautelar pelo juiz da causa, gerou diversos danos a Marcos, a partir da indisponibilidade de seus bens e do bloqueio de todos os seus ativos bancários initio litis. Ao final, porém, o pedido foi julgado totalmente improcedente, sendo expressamente reconhecida a lide temerária. Acerca da responsabilidade do advogado nessa hipotética situação, assinale a afirmativa correta.",
    "alts": [
      "Beraldo poderá ser responsabilizado subsidiariamente pelos prejuízos causados, caso demonstrada culpa ou dolo no exercício da profissão, o que deverá ser apurado nos próprios autos.",
      "Beraldo e João Pedro poderão ser responsabilizados solidariamente pelos prejuízos causados, desde que demonstrada a coligação entre ambos para lesar Marcos, o que deverá ser apurado em ação própria.",
      "Beraldo não poderá ser responsabilizado pelos prejuízos causados, pois o Estatuto da Advocacia e da OAB não prevê consequência jurídica para a hipótese de lide temerária.",
      "Beraldo poderá ser responsabilizado solidariamente pelos prejuízos causados, desde que seja demonstrada a coligação com João Pedro para lesar Marcos, o que deverá ser apurado nos próprios autos."
    ],
    "certa": 1,
    "porque": "Na lide temerária, advogado e cliente respondem solidariamente se coligados para lesar a parte contrária (EAOAB · Art. 32).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 3"
  },
  {
    "id": "real-fgv-oab41-q5",
    "leiId": "estatuto-advocacia",
    "numero": "21",
    "ref": "EAOAB · Art. 21",
    "area": "Processo",
    "q": "Gilson, advogado recém inscrito nos quadros da Ordem dos Advogados do Brasil, estava em dúvida entre constituir sociedade unipessoal de advocacia, o que, em seu entender, lhe traria maior autonomia e liberdade, ou aceitar a proposta recebida da sociedade empresária XYZ, para atuar como advogado empregado em regime de dedicação exclusiva. Após estudar a legislação correlata, Gilson aceitou a proposta de emprego da sociedade empresária XYZ. Acerca desse vínculo contratual, de acordo com o texto legal do Estatuto da Advocacia, assinale a afirmativa correta.",
    "alts": [
      "Nas causas em que Gilson atuar como advogado empregado da empresa XYZ, ou de pessoa por esta representada, os honorários de sucumbência lhe pertencerão.",
      "Gilson estará eticamente obrigado a prestar serviços profissionais de interesse pessoal dos diretores da sociedade empresária XYZ.",
      "A jornada de trabalho de Gilson não poderá exceder a duração diária de 4 (quatro) horas contínuas e a de 20 (vinte) horas semanais.",
      "Em virtude da dedicação exclusiva, Gilson não poderá ser remunerado pelas horas trabalhadas excedentes à jornada normal prevista na legislação."
    ],
    "certa": 0,
    "porque": "Honorários de sucumbência nas causas do empregador pertencem ao advogado empregado (EAOAB · Art. 21).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 5"
  },
  {
    "id": "real-fgv-oab41-q6",
    "leiId": "estatuto-advocacia",
    "numero": "5",
    "ref": "EAOAB · Art. 5º",
    "area": "Processo",
    "q": "A advogada Marina prestou consultoria na área de Direito Tributário para uma sociedade empresária, analisando um tema importante para as funções da referida pessoa jurídica. Sobre a atividade da advogada, de acordo com o Estatuto da Advocacia e da OAB, assinale a afirmativa correta.",
    "alts": [
      "A mencionada consultoria deve ser prestada exclusivamente de modo escrito e pressupõe formalização de contrato de honorários.",
      "Se a pessoa jurídica e a advogada assim acordarem, independentemente de mandato ou mesmo da formalização do contrato de honorários, é possível a prestação da consultoria por escrito ou verbalmente.",
      "Caso a consultoria seja prestada verbalmente, a concordância com essa forma deve ser expressa por ambas as partes em contrato escrito de prestação de serviços advocatícios.",
      "A consultoria prestada por Marina pode ser realizada de modo escrito ou verbalmente e, assim, o contrato de prestação de serviços advocatícios pode ser verbal ou escrito, mas é necessária a outorga de mandato."
    ],
    "certa": 1,
    "porque": "Consultoria jurídica pode ser verbal ou escrita, independentemente de mandato ou contrato de honorários (EAOAB · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 6"
  },
  {
    "id": "real-fgv-oab41-q8",
    "leiId": "estatuto-advocacia",
    "numero": "8",
    "ref": "EAOAB · Art. 8º",
    "area": "Processo",
    "q": "Pedro Estrela, brasileiro, natural de Recife/PE, foi preso em flagrante por participar de esquema criminoso envolvendo pirâmides financeiras e por se apresentar como advogado, mesmo sem qualquer formação jurídica. Tendo obtido liberdade provisória, fugiu para o Equador, onde obteve graduação no curso de Direito, em faculdade local. Muitos anos depois, após ter extinta a punibilidade pelas infrações penais praticadas, decide voltar ao Brasil com a pretensão de exercer a advocacia. Quando da mudança para o Brasil, trouxe sua esposa equatoriana, Soraya, que já exercia a profissão de advogada no Equador. Considerando o enunciado acima, e a respeito da inscrição na Ordem dos Advogados do Brasil, assinale a afirmativa correta.",
    "alts": [
      "Pedro Estrela, desde que atendidos os demais requisitos para a inscrição como advogado, poderá exercer a advocacia no Brasil, independentemente de revalidação do seu diploma, diante do fato de ser brasileiro nato.",
      "Soraya não poderá exercer a profissão de advogada no Brasil, ainda que cumpra os demais requisitos para inscrição na Ordem, porque títulos de graduação obtidos em instituições estrangeiras não são aceitos para comprovação da aptidão por estrangeiros.",
      "O título de graduação obtido por Pedro em instituição estrangeira poderá ser aceito no Brasil, desde que devidamente revalidado, o que não lhe garantirá a inscrição na OAB, diante da necessidade de aprovação no Exame de Ordem, além do preenchimento dos demais requisitos legais, em especial a comprovação de idoneidade moral para a função.",
      "Pedro e Soraya poderão exercer livremente a função de advogado no Brasil, desde que sejam aprovados no Exame de Ordem, porque a aprovação nesse certame convalida os diplomas obtidos no exterior."
    ],
    "certa": 2,
    "porque": "Diploma estrangeiro revalidado não dispensa exame de ordem, idoneidade moral e demais requisitos de inscrição (EAOAB · Art. 8º).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 8"
  },
  {
    "id": "real-fgv-oab41-q11",
    "leiId": "constituicao-federal",
    "numero": "103-A",
    "ref": "CF/88 · Art. 103-A",
    "area": "Constitucional",
    "q": "Tendo em vista a existência de inúmeras controvérsias entre órgãos judiciários, que geravam grave insegurança jurídica, o Supremo Tribunal Federal editou, há quase uma década, a súmula vinculante nº X, que tratava da incidência de determinado tributo em situações e condições específicas. O Procurador-Geral da República, apontando as mudanças legislativas e as emendas constitucionais promulgadas em tempos mais recentes, manifestou-se na mídia sobre a ausência de compatibilidade da referida súmula com a ordem jurídica brasileira. Sobre a hipótese, segundo o sistema jurídico-constitucional brasileiro, assinale a afirmativa correta.",
    "alts": [
      "Por não se encontrar na esfera da Justiça Federal, um Tribunal de Justiça de Estado-membro não está obrigado a seguir as diretrizes estabelecidas na súmula vinculante em questão.",
      "Para o cancelamento da súmula vinculante em referência, será necessário que o pleno do Supremo Tribunal Federal se manifeste pelo quórum qualificado de dois terços de seus membros.",
      "Ainda que o Supremo Tribunal Federal entenda que o teor da súmula vinculante não mais se coaduna com a ordem constitucional, somente poderá apreciar seu cancelamento se provocado por algum agente legitimado.",
      "A fim de obter o cancelamento da mencionada súmula vinculante, deverá o Procurador-Geral da República provocar o Supremo Tribunal Federal por meio de uma ação direta de inconstitucionalidade."
    ],
    "certa": 1,
    "porque": "Cancelar súmula vinculante exige manifestação do pleno do STF por quórum qualificado (CF/88 · Art. 103-A).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 11"
  },
  {
    "id": "real-fgv-oab41-q12",
    "leiId": "constituicao-federal",
    "numero": "231",
    "ref": "CF/88 · Art. 231",
    "area": "Constitucional",
    "q": "Ubirajara é membro de uma comunidade indígena situada em terras regularmente demarcadas, ali vivendo conforme as tradições dos seus ancestrais. Em determinado momento, ele resolveu tentar nova vida em uma cidade brasileira. Sem recursos para dar início a esse projeto, decidiu vender a terra em que habitava desde seu nascimento para um grupo de agricultores, que pretende ali se instalar definitivamente. Sobre a hipótese narrada, segundo a ordem jurídico-constitucional brasileira, assinale a afirmativa correta.",
    "alts": [
      "Ubirajara somente poderá dispor das terras se a alienação, comprovadamente, atender aos imperativos da ordem econômica brasileira.",
      "Ubirajara, caso figure como proprietário das terras no registro de imóveis da localidade, poderá aliená-las, assegurado o direito de participação da comunidade no valor da venda.",
      "Ubirajara não pode efetivar a venda almejada, pois as terras em questão não são passíveis de alienação e nem mesmo de disposição.",
      "Ubirajara somente poderia alienar as terras após a devida autorização por parte da comunidade indígena, que é a proprietária das terras."
    ],
    "certa": 2,
    "porque": "Terras indígenas são inalienáveis e indisponíveis, não podendo ser vendidas pelo ocupante (CF/88 · Art. 231).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 12"
  },
  {
    "id": "real-fgv-oab41-q13",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Durante uma operação policial, conhecido traficante de substâncias entorpecentes de alta periculosidade, que operava no Município Alfa, foi preso em flagrante. Sua prisão, no entanto, por alegadas razões de segurança, não foi comunicada a ninguém, acrescendo-se que o local onde se encontra detido é desconhecido. A família do preso procura você, na qualidade de advogado(a), para saber se ocorreu a violação de algum direito fundamental do preso. Com base na situação descrita e no sistema jurídico-constitucional brasileiro, assinale a afirmativa correta.",
    "alts": [
      "Não houve desrespeito a qualquer direito fundamental do preso, visto que a ordem constitucional estatui que, para os casos de prisão em flagrante, os agentes policiais têm até 72 horas para comunicar à família a prisão.",
      "A prisão e o local onde o preso se encontra detido deveriam ter sido comunicados imediatamente à família ou a outra pessoa por ele indicada, bem como ao juiz competente para apreciar a legalidade da prisão.",
      "Por se tratar de criminoso de alta periculosidade, ele deixa de ser considerado, pela ordem constitucional, titular de direitos fundamentais, de modo que há mera liberalidade estatal em comunicar a sua prisão em flagrante.",
      "A falta de comunicação da prisão e do local em que o preso se encontra são justificáveis, o que decorre da necessidade de se preservar a segurança da sociedade, considerando a periculosidade do agente."
    ],
    "certa": 1,
    "porque": "Prisão e local onde o preso se encontra devem ser comunicados imediatamente ao juiz e à família (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 13"
  },
  {
    "id": "real-fgv-oab41-q14",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Ao exercer o direito de petição, determinada pessoa jurídica estabelecida no território brasileiro precisou realizar o pagamento de taxa, para que o órgão administrativo competente analisasse a tese de que o agente público praticara uma ilegalidade em seu desfavor, o que lhe acarretou um ônus financeiro indevido. Tal pagamento foi cobrado com base no que dispõe a Lei Federal nº Y, recentemente publicada, que dispõe sobre essa exigência. Diante de tal contexto, assinale a opção que se harmoniza com o sistema constitucional brasileiro.",
    "alts": [
      "O referido pagamento é devido pela pessoa jurídica estabelecida no Brasil, na medida em que somente pessoas naturais, nacionais ou estrangeiras, podem exercer o direito de petição independentemente do pagamento de taxas.",
      "Ao exigir o referido pagamento como requisito para a apreciação da ilegalidade noticiada, a Lei Federal nº Y é inconstitucional por afrontar o exercício do direito de petição.",
      "Por ser um remédio constitucional direcionado ao âmbito jurisdicional, o direito de petição, sem pagamento de taxas, não é operativo na via administrativa, logo, a Lei Federal nº Y é constitucional.",
      "A Lei Federal nº Y é válida, desde que, por meio de interpretação conforme a Constituição, seja entendido que o referido pagamento tem a sua exigibilidade restrita aos casos em que o direito de petição descreva abuso de poder."
    ],
    "certa": 1,
    "porque": "Direito de petição contra ilegalidade é exercido independentemente do pagamento de taxas (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 14"
  },
  {
    "id": "real-fgv-oab41-q15",
    "leiId": "constituicao-federal",
    "numero": "60",
    "ref": "CF/88 · Art. 60",
    "area": "Constitucional",
    "q": "Uma Proposta de Emenda à Constituição (PEC) foi apresentada pelo Presidente da República à Câmara dos Deputados. Tal PEC, para alguns parlamentares, versa sobre matéria que é manifestamente ofensiva ao núcleo essencial do pacto federativo. Apesar disso, é aprovada pelas comissões competentes e colocada em pauta, pela Mesa, para a votação pelo Plenário. Diversos deputados federais do bloco de oposição, inconformados com essa situação, consultam você, como advogado(a), sobre possível medida judicial para que seja reconhecida a incompatibilidade da PEC com a Constituição da República, de modo a impedir a votação pelo Plenário. Diante de tal contexto, assinale, como advogado(a), a opção que se harmoniza com o sistema brasileiro de controle de constitucionalidade.",
    "alts": [
      "A PEC, enquanto não for aprovada e convertida em um ato normativo, vigente e eficaz, não pode ser objeto de nenhum tipo de controle de constitucionalidade.",
      "É possível que a PEC seja considerada inconstitucional em sede de mandado de segurança impetrado no Supremo Tribunal Federal por qualquer deputado federal.",
      "É cabível uma ação direta de inconstitucionalidade perante o Supremo Tribunal Federal, ajuizada por qualquer partido político com representação no Congresso Nacional.",
      "Como a PEC viola preceito fundamental, pode ser deflagrado o controle abstrato de constitucionalidade, via arguição de descumprimento de preceito fundamental, perante o Supremo Tribunal Federal."
    ],
    "certa": 1,
    "porque": "PEC ofensiva a cláusula pétrea pode ser barrada por mandado de segurança de parlamentar no STF (CF/88 · Art. 60).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 15"
  },
  {
    "id": "real-fgv-oab41-q16",
    "leiId": "constituicao-federal",
    "numero": "125",
    "ref": "CF/88 · Art. 125",
    "area": "Constitucional",
    "q": "No Estado Ômega, um deputado estadual ajuizou representação de inconstitucionalidade perante o Tribunal de Justiça local, visando questionar a constitucionalidade de uma lei estadual. O Tribunal, porém, se negou a conhecer da representação, argumentando que o deputado não possuía legitimidade ativa conforme estabelecido na Constituição Estadual. Inconformado, o deputado considera interpor recurso extraordinário, a ser julgado pelo Supremo Tribunal Federal (STF) contra a decisão do Tribunal de Justiça. Como base no sistema jurídico-constitucional brasileiro, o(a) advogado(a) do deputado estadual informou, corretamente, que",
    "alts": [
      "não cabe recurso extraordinário, pois o Tribunal de Justiça é o guardião da Constituição Estadual e a questão não envolve norma de reprodução obrigatória.",
      "é cabível o recurso extraordinário, pois a decisão do Tribunal de Justiça envolve interpretação da Constituição Estadual, que deve ser revista pelo STF.",
      "não é possível interpor o recurso extraordinário, mas, sim, recurso ordinário, pois trata-se de matéria de direito infraconstitucional.",
      "deve ser interposto recurso extraordinário, pois qualquer decisão do Tribunal de Justiça pode ser revisada pelo STF, independentemente da matéria."
    ],
    "certa": 0,
    "porque": "Tribunal de Justiça é o guardião da Constituição estadual; sem norma de reprodução obrigatória, não cabe recurso extraordinário (CF/88 · Art. 125).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 16"
  },
  {
    "id": "real-fgv-oab41-q20",
    "leiId": "codigo-eleitoral",
    "numero": "262",
    "ref": "Código Eleitoral · Art. 262",
    "area": "Constitucional",
    "q": "Joana requereu o registro de sua candidatura para concorrer ao cargo eletivo de prefeita do Município Alfa, situado no Estado Beta. O registro não sofreu qualquer impugnação e foi deferido pela Justiça Eleitoral. Duas semanas após a proclamação do resultado da eleição, tendo sido Joana eleita prefeita municipal, Maria, que concorrera para o mesmo cargo e fora derrotada, descobriu que Joana era irmã da governadora do Estado Beta. Maria procurou você, como advogado(a), questionando se era possível discutir a inelegibilidade de Joana, mesmo após a proclamação do resultado. Sobre a hipótese apresentada, assinale a opção que indica, corretamente, sua resposta.",
    "alts": [
      "O processo eleitoral não pode retroagir em suas fases, logo, ocorreu a preclusão.",
      "Pode ser interposto recurso contra a expedição de diploma.",
      "É possível ajuizar a ação de impugnação de mandato eletivo.",
      "A decisão de proclamação dos eleitos pode ser impugnada mediante recurso inominado."
    ],
    "certa": 1,
    "porque": "Inelegibilidade constitucional pode ser discutida em recurso contra a expedição de diploma (Código Eleitoral · Art. 262).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 20"
  },
  {
    "id": "real-fgv-oab41-q21",
    "leiId": "constituicao-federal",
    "numero": "12",
    "ref": "CF/88 · Art. 12",
    "area": "Constitucional",
    "q": "Sofia, brasileira nata, com dupla nacionalidade, portuguesa e brasileira, decidiu renunciar à nacionalidade brasileira e procurou você, como advogado(a), para receber a orientação jurídica adequada sobre os efeitos de tal decisão. Depois da avaliação do caso, você afirmou, corretamente, à sua cliente que",
    "alts": [
      "a renúncia sendo feita de forma expressa, perante autoridade brasileira competente, dará causa à declaração da perda da nacionalidade brasileira.",
      "a renúncia, sendo feita de forma tácita, dará causa à declaração da perda da nacionalidade brasileira.",
      "após a efetivação da perda da nacionalidade, ela não poderá readquirir a nacionalidade brasileira originária.",
      "a renúncia não será aceita pela autoridade brasileira competente, em razão do risco de geração de situação de apatridia."
    ],
    "certa": 0,
    "porque": "Renúncia expressa à nacionalidade brasileira perante autoridade competente causa a perda da nacionalidade (CF/88 · Art. 12).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 21"
  },
  {
    "id": "real-fgv-oab41-q23",
    "leiId": "constituicao-federal",
    "numero": "165",
    "ref": "CF/88 · Art. 165",
    "area": "Constitucional",
    "q": "O prefeito do Município Alfa, em determinado exercício financeiro, na primeira semana do seu mandato, convocou todos os seus secretários, assessores e consultores para definir a política financeira da sua gestão. Na reunião, ele questionou alguns aspectos do orçamento público municipal. Diante desse cenário, considerando que a Lei Orgânica Municipal reproduz as mesmas normas do Direito Financeiro da Constituição Federal de 1988, inclusive quanto aos prazos, assinale a opção que indica a informação que você, na qualidade de consultor(a) jurídico(o), corretamente prestou.",
    "alts": [
      "Ele deverá usar, no primeiro ano do mandato, a Lei Orçamentária Anual (LOA), cuja proposta foi elaborada pelo prefeito antecessor e por este encaminhada à Câmara de Vereadores que a aprovou.",
      "Ele deverá editar, antes do fim do primeiro biênio de seu mandato, um decreto contendo o Plano Plurianual (PPA), que vigerá ao longo dos quatro anos subsequentes, cujo conteúdo orienta e vincula a elaboração da Lei Orçamentária Anual (LOA) e da Lei de Diretrizes Orçamentárias (LDO).",
      "Ele terá que encaminhar para a Câmara de Vereadores, até 31 de outubro do mesmo ano, o projeto da Lei Orçamentária Anual (LOA) para o exercício financeiro seguinte.",
      "Ele deverá adotar a Lei de Diretrizes Orçamentárias (LDO), que vigerá por quatro anos, a fim de acompanhar a vigência do Plano Plurianual (PPA)."
    ],
    "certa": 0,
    "porque": "No primeiro ano do mandato, o prefeito executa a LOA elaborada e aprovada na gestão anterior (CF/88 · Art. 165).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 23"
  },
  {
    "id": "real-fgv-oab41-q24",
    "leiId": "constituicao-federal",
    "numero": "166",
    "ref": "CF/88 · Art. 166",
    "area": "Constitucional",
    "q": "O Presidente da República deve enviar, todo ano, o Projeto da Lei de Diretrizes Orçamentárias (PLDO) da União ao Congresso Nacional para ser apreciado e votado. Como projeto de lei orçamentária que é, possui especificidades em seu regime de tramitação. A CRFB/88 estabelece que o PLDO, ao chegar ao Poder Legislativo, deve ser encaminhado ao(à)",
    "alts": [
      "Plenário do Congresso Nacional, para apreciação e votação única do PLDO em sessão conjunta de ambas as casas.",
      "Plenário da Câmara dos Deputados, para apreciação e votação em turno único, e posterior remessa ao Plenário do Senado Federal para votação do PLDO.",
      "Comissão Mista de Planos, Orçamentos Públicos e Fiscalização – CMO, para examinar e emitir parecer sobre o PLDO.",
      "Comissão de Constituição e Justiça e de Cidadania – CCJ, para examinar e emitir parecer sobre o PLDO."
    ],
    "certa": 2,
    "porque": "Projeto de lei orçamentária é examinado pela Comissão Mista de Planos, Orçamentos Públicos e Fiscalização (CF/88 · Art. 166).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 24"
  },
  {
    "id": "real-fgv-oab41-q25",
    "leiId": "constituicao-federal",
    "numero": "145",
    "ref": "CF/88 · Art. 145",
    "area": "Tributário",
    "q": "Lei Ordinária do Município Alfa, publicada no Diário Oficial Municipal em 30/09/2020, instituiu uma Taxa de Fiscalização de Estabelecimentos Comerciais – TFEC, incidente sobre o setor de materiais de construção. Sua produção de efeitos se deu a partir de 01/01/2021, com a finalidade de aferir o cumprimento das normas de segurança e urbanização local e a taxa passou a ser cobrada por meio de alíquotas específicas, fixadas no valor de R$ 150,00 para empresas com capital social de até R$ 100.000,00, de R$ 300,00 para empresas com capital social de até R$ 500.000,00 e de R$ 1.500,00 para empresas com capital social superior a R$ 500.000,00. A associação dos empresários daquele setor empresarial pretende questionar essa cobrança. Diante desse cenário, a cobrança da referida taxa",
    "alts": [
      "é legal e constitucional, por estar dentro da competência tributária do respectivo município, fundada no seu regular poder de polícia.",
      "não respeita o princípio da anterioridade, sendo inconstitucional nesse aspecto.",
      "é devida por atender aos princípios da progressividade e da capacidade contributiva, ao cobrar maior valor sobre a empresa com maior capital social e cobrar menor valor sobre a empresa com menor capital social.",
      "é ilegal por ser calculada com base no capital social das empresas."
    ],
    "certa": 3,
    "porque": "Taxa não pode ter base de cálculo própria de imposto, como o capital social da empresa (CF/88 · Art. 145).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 25"
  },
  {
    "id": "real-fgv-oab41-q26",
    "leiId": "constituicao-federal",
    "numero": "155",
    "ref": "CF/88 · Art. 155",
    "area": "Tributário",
    "q": "Um deputado estadual desejava conceder benefício fiscal na modalidade de crédito presumido de ICMS em favor de bares e restaurantes situados no Estado Alfa, de modo a fomentar esse setor comercial. Por isso, propôs projeto de lei com esse fim, o qual foi aprovado por maioria simples na Assembleia Legislativa e sancionado pelo governador. Acerca desse cenário, assinale a afirmativa correta.",
    "alts": [
      "Tal projeto de lei deveria ter sido aprovado por maioria absoluta, e não por maioria simples, na Assembleia Legislativa.",
      "A iniciativa desse projeto de lei era privativa do governador.",
      "A concessão de tal benefício fiscal na modalidade de crédito presumido dependeria de prévia autorização, por meio de convênio celebrado no âmbito do Conselho Nacional de Política Fazendária.",
      "O governador poderia ter concedido tal benefício fiscal na modalidade de crédito presumido por decreto, não sendo necessária a aprovação de lei estadual nesse sentido."
    ],
    "certa": 2,
    "porque": "Benefício fiscal de ICMS, como crédito presumido, depende de convênio no âmbito do CONFAZ (CF/88 · Art. 155).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 26"
  },
  {
    "id": "real-fgv-oab41-q27",
    "leiId": "constituicao-federal",
    "numero": "150",
    "ref": "CF/88 · Art. 150",
    "area": "Tributário",
    "q": "Em 2022, a Organização Religiosa ABC recebeu em doação lojas que pretende alugar para destinar a renda obtida com os aluguéis ao pagamento de auxílio ministerial para a subsistência de seus ministros religiosos e suas famílias. Temendo que o Fisco municipal, já em janeiro de 2023, venha a fazer o lançamento dos IPTUs referentes a tais lojas, a Organização Religiosa ABC procurou você, como advogado(a), nesse mesmo mês de janeiro de 2023, para que seja promovida medida judicial a fim de que o Fisco se abstenha de fazer tal lançamento, sabendo que terá de ser produzida prova nos autos – por perito contábil indicado pelo Juízo – acerca da destinação que se pretende dar a esses aluguéis. Diante desse cenário, assinale a opção que indica a ação a ser proposta.",
    "alts": [
      "Mandado de Segurança Preventivo.",
      "Medida Cautelar Fiscal.",
      "Ação Anulatória.",
      "Ação Declaratória."
    ],
    "certa": 3,
    "porque": "Imunidade de templo alcança aluguel de imóveis destinado às finalidades essenciais, a provar em ação declaratória (CF/88 · Art. 150).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 27"
  },
  {
    "id": "real-fgv-oab41-q28",
    "leiId": "ctn",
    "numero": "150",
    "ref": "CTN · Art. 150",
    "area": "Tributário",
    "q": "O Estado Alfa acabou de implantar um novo sistema on-line para o lançamento do Imposto sobre a Transmissão Causa Mortis e Doação – ITCMD, veiculando também em lei estadual o modo como o preenchimento da declaração deve ser feito e entregue pelo sujeito passivo tributário por meio da Internet. Segundo essa lei, caberia ao sujeito passivo preencher a declaração, indicando os fatos geradores, as bases de cálculo e as alíquotas aplicáveis, resultando, ao final, no valor a ser pago, devendo também o sujeito passivo gerar a guia de pagamento pela internet e pagá-la. O Fisco estadual teria prazo decadencial para analisar a declaração entregue e o respectivo pagamento por parte do sujeito passivo. Assinale a opção que indica, corretamente, a modalidade de lançamento do ITCMD nesse Estado.",
    "alts": [
      "Lançamento por declaração.",
      "Lançamento por arbitramento.",
      "Lançamento por homologação.",
      "Lançamento de ofício."
    ],
    "certa": 2,
    "porque": "Declarar, apurar e pagar o tributo sujeito a conferência posterior é lançamento por homologação (CTN · Art. 150).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 28"
  },
  {
    "id": "real-fgv-oab41-q29",
    "leiId": "constituicao-federal",
    "numero": "147",
    "ref": "CF/88 · Art. 147",
    "area": "Tributário",
    "q": "Foi criado o Território Federal Alfa no Brasil, com a determinação de que, por sua extensão, deveria ser dividido em municípios. À luz do texto da Constituição Federal de 1988, sobre a cobrança de impostos nesse novo Território Federal, assinale a afirmativa correta.",
    "alts": [
      "Os impostos federais e municipais devem ser cobrados, mas os estaduais não, porque o Território não é Estado-membro.",
      "Os impostos federais e estaduais cobrados pertencerão à União, enquanto os impostos municipais pertencerão a cada um dos Municípios em que está dividido o Território.",
      "Os impostos federais cobrados pertencerão à União, mas os impostos estaduais e municipais pertencerão a cada um dos Municípios em que está dividido o Território.",
      "Os impostos cobrados, seja os federais, seja os estaduais, seja os municipais, pertencerão à União."
    ],
    "certa": 1,
    "porque": "Em território federal dividido em municípios, impostos federais e estaduais são da União e os municipais, dos municípios (CF/88 · Art. 147).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 29"
  },
  {
    "id": "real-fgv-oab41-q30",
    "leiId": "constituicao-federal",
    "numero": "37",
    "ref": "CF/88 · Art. 37",
    "area": "Administrativo",
    "q": "Diante do grande déficit de servidores, o Estado Alfa realizou concurso público para o cargo da polícia penal, com previsão de cinquenta vagas. O respectivo edital previu o prazo de um ano para o certame, prorrogável por igual período, bem como a realização de exame psicotécnico, de caráter eliminatório, com base em previsão constante da lei e do edital. Após a homologação do certame, ficou constando que Eulália fora aprovada em quadragésimo lugar. Durante o prazo de validade do concurso anterior, o Estado Alfa abriu novo concurso para o preenchimento de mais cinquenta vagas para o mesmo cargo, com as mesmas previsões editalícias mencionadas, no qual Carlos foi o primeiro colocado. Recentemente, Carlos foi convocado para nomeação para o cargo em questão, enquanto, até a presente data, Eulália ainda não havia sido chamada, apesar de o seu certame ainda estar no prazo de validade. Nesse contexto, Eulália buscou a sua assessoria jurídica para fins de esclarecer as suas dúvidas acerca da situação vivenciada, hipótese em que você informou corretamente o que se segue.",
    "alts": [
      "Eulália não tem direito subjetivo de ser nomeada, considerando que a aprovação em concurso gera mera expectativa de direito.",
      "Os concursos em questão estão viciados, na medida em que é nula a previsão editalícia que exija exame psicotécnico de caráter eliminatório.",
      "A convocação de Carlos caracteriza a preterição do direito de Eulália, já que ela tem prioridade de ser chamada sobre novos concursados.",
      "O prazo de validade estabelecido para os mencionados concursos é inválido, pois a Constituição exige o período razoável de no mínimo dois anos, prorrogável por mais um ano."
    ],
    "certa": 2,
    "porque": "Aprovado em concurso anterior tem prioridade de convocação sobre novos concursados durante a validade do certame (CF/88 · Art. 37).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 30"
  },
  {
    "id": "real-fgv-oab41-q31",
    "leiId": "lindb",
    "numero": "26",
    "ref": "LINDB · Art. 26",
    "area": "Administrativo",
    "q": "Há mais de dez anos o Município Delta trava uma batalha judicial com a sociedade empresária Ipsilone, em decorrência de uma construção irregular, que, apesar de não causar qualquer tipo de risco, não logrou obter a devida licença administrativa por violar formalmente as normas então vigentes, mas que trouxe diversos benefícios sociais e turísticos para a coletividade. Em decorrência do clamor público, o prefeito do Município Delta determinou a realização de uma consulta pública, para viabilizar a celebração de um compromisso que encerrasse a situação jurídica contenciosa, com vistas a melhor atender ao interesse geral. Em razão disso, os representantes da sociedade Ipsilone buscaram você, como advogado(a), com o objetivo de esclarecer se a conduta do prefeito está adequada ao ordenamento jurídico, notadamente no que concerne às normas de interpretação e aplicação do Direito Público. Diante dessa situação hipotética, com base no texto da Lei de Introdução às normas do Direito Brasileiro, assinale a opção que apresenta, corretamente, sua orientação sobre a mencionada consulta.",
    "alts": [
      "É vedado ao Município Delta realizar o almejado compromisso com a sociedade Ipsilone em decorrência do princípio da indisponibilidade do interesse público.",
      "O referido compromisso poderá conferir à sociedade Ipsilone a desoneração permanente de dever reconhecido por orientação geral, diante do princípio da supremacia do interesse público.",
      "O compromisso pretendido deve produzir efeitos a partir da respectiva formalização, antes mesmo de sua publicação oficial, à luz do princípio da transparência.",
      "O compromisso em questão deverá buscar solução jurídica proporcional, equânime, eficiente e compatível com os interesses gerais."
    ],
    "certa": 3,
    "porque": "Compromisso para encerrar situação contenciosa busca solução proporcional, equânime, eficiente e compatível com o interesse geral (LINDB · Art. 26).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 31"
  },
  {
    "id": "real-fgv-oab41-q32",
    "leiId": "licitacoes",
    "numero": "74",
    "ref": "Lei 14.133/2021 · Art. 74",
    "area": "Administrativo",
    "q": "O Município Delta procurou o Escritório Alfa com a intenção de contratá-lo para prestar serviços especializados de consultoria e auditoria financeira, de natureza predominantemente técnica, diante de sua notória especialização na área. Na reunião realizada entre os representantes do escritório e do município, o Procurador do Município Delta consignou que, para formalizar o mencionado negócio jurídico, pretende formalizar uma contratação direta, ou seja, sem a necessidade de realizar uma licitação sob o regime jurídico da nova lei de licitações. Sobre a hipótese, na qualidade de advogado(a) do Escritório Alfa, consoante dispõe a Lei nº 14.133/21, assinale a afirmativa correta.",
    "alts": [
      "A licitação não é exigivel, devendo ser considerada de notória especialização a sociedade empresária cujo conceito, decorrente de estudos, desempenho anterior, publicações, organização, equipe técnica ou outros requisitos relacionados às suas atividades, permita inferir que seu trabalho é essencial e reconhecidamente adequado à plena satisfação do objeto do contrato.",
      "A licitação na modalidade concurso é necessária, devendo ser considerada de notória especialização a sociedade empresária que possa prestar o serviço em situação emergencial para manter a continuidade do serviço público, observados os valores praticados pelo mercado.",
      "A licitação pode ser dispensada, devendo ser considerada de notória especialização a sociedade empresária apta a prestar serviços contratados pela Administração Pública para a manutenção da atividade administrativa, decorrentes de necessidades permanentes ou prolongadas.",
      "A licitação na modalidade diálogo competitivo é necessária, devendo ser considerada de notória especialização a sociedade empresária que tenha sido contratada anteriormente pelo poder público, com prestação de contas aprovada pelo Tribunal de Contas, permitindo inferir que seu trabalho é essencial e reconhecidamente adequado à plena satisfação do objeto do contrato."
    ],
    "certa": 0,
    "porque": "Serviço técnico especializado de notória especialização pode ser contratado por inexigibilidade de licitação (Lei 14.133/2021 · Art. 74).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 32"
  },
  {
    "id": "real-fgv-oab41-q33",
    "leiId": "constituicao-federal",
    "numero": "31",
    "ref": "CF/88 · Art. 31",
    "area": "Administrativo",
    "q": "Evandro Santos, prefeito do município Gama, tem dúvidas acerca da operacionalização do controle externo do julgamento das contas que deve anualmente prestar ao Legislativo. Em razão disso, questionou sua assessoria jurídica acerca dos trâmites necessários para tanto. Sobre a situação hipotética apresentada, assinale a opção que apresenta a resposta correta a ser dada pela assessoria jurídica.",
    "alts": [
      "O julgamento das contas será realizado exclusivamente pela Corte de Contas competente.",
      "As contas anuais serão prestadas e julgadas exclusivamente pela Câmara Municipal, independentemente da atuação da Corte de Contas.",
      "O julgamento das contas anuais caberá à Assembleia Legislativa do Estado a que pertence o município Gama.",
      "O julgamento das contas dependerá da elaboração de parecer prévio da Corte de Contas competente, cuja conclusão só deixará de prevalecer por decisão de dois terços dos membros da Câmara Municipal."
    ],
    "certa": 3,
    "porque": "Parecer prévio do Tribunal de Contas sobre contas do prefeito só deixa de prevalecer por dois terços da Câmara (CF/88 · Art. 31).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 33"
  },
  {
    "id": "real-fgv-oab41-q37",
    "leiId": "codigo-civil",
    "numero": "108",
    "ref": "CC · Art. 108",
    "area": "Civil",
    "q": "Lúcia, após negociações, concordou em vender para Cristina um imóvel pelo valor de R$ 500.000,00. Diante disso, as partes celebraram contrato definitivo de compra e venda, prevendo o objeto do contrato (o imóvel), o preço (R$ 500.000,00), a forma de pagamento e outras estipulações de caráter acessório. O contrato foi firmado por meio de instrumento particular. Considerando essas informações, sobre o contrato celebrado assinale a afirmativa correta.",
    "alts": [
      "É anulável, pois a escritura pública é essencial à sua validade.",
      "É nulo, pois contém vício de consentimento consistente em erro.",
      "É plenamente válido, produzindo integralmente os seus efeitos, uma vez que a compra e venda definitiva tem como elementos essenciais a coisa, o preço e o consenso das partes.",
      "É nulo, porque a compra e venda definitiva deveria ter sido celebrada mediante escritura pública, mas é possível sua conversão em contrato preliminar de compra e venda, o que pode ser feito mediante instrumento particular."
    ],
    "certa": 3,
    "porque": "Compra e venda de imóvel acima de 30 salários mínimos exige escritura pública, sob pena de nulidade com conversão em contrato preliminar (CC · Art. 108).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 37"
  },
  {
    "id": "real-fgv-oab41-q38",
    "leiId": "codigo-civil",
    "numero": "290",
    "ref": "CC · Art. 290",
    "area": "Civil",
    "q": "Adriana é fisioterapeuta e prestou serviços a Vitória (sessões de fisioterapia). Como contraprestação ao serviço prestado, Vitória se comprometeu a pagar a quantia de R$1.000,00 a Adriana. A obrigação foi registrada em instrumento contratual escrito. Posteriormente, Adriana cedeu seu crédito contra Vitória para Paulo. Sobre a cessão do crédito de Adriana para Paulo, assinale a afirmativa correta.",
    "alts": [
      "É inválida, pois a natureza do crédito resultante de contrato de prestação de serviços não é compatível com a cessão.",
      "É ineficaz perante Vitória, salvo se ela tiver sido devidamente notificada do referido negócio ou se ela tiver se declarado ciente da cessão feita.",
      "Antes de ter tido conhecimento dela, Vitória não poderá opor a Paulo o eventual pagamento da dívida que já tenha efetuado a Adriana.",
      "Não havendo estipulação em contrário, caso Vitória se torne insolvente, Adriana responderá a Paulo pela dívida cedida."
    ],
    "certa": 1,
    "porque": "Cessão de crédito só é eficaz perante o devedor após notificação ou ciência declarada por ele (CC · Art. 290).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 38"
  },
  {
    "id": "real-fgv-oab41-q39",
    "leiId": "codigo-civil",
    "numero": "1813",
    "ref": "CC · Art. 1813",
    "area": "Civil",
    "q": "João, viúvo, é pai da Marcela e Tatiana, capazes, que não possuem filhos. Por ocasião da morte de João, ambas as filhas são chamadas a aceitar a herança, no valor de R$ 200.000,00. Por ser devedora do Banco XYZ, no valor de R$ 50.000,00, Marcela, com receio da instituição financeira a privar da herança, decide renunciar seu quinhão, o que faz por meio de escritura pública. Tatiana, por sua vez, manifesta sua aceitação. Acerca desta situação, assinale a afirmativa correta.",
    "alts": [
      "Ante a existência de credor, a renúncia de Marcela é inválida.",
      "O Banco XYZ poderá aceitar a totalidade do quinhão deixado para Marcela.",
      "Diante da aceitação da herança, Tatiana poderá ser responsabilizada pelo débito de Marcela.",
      "O quinhão de Marcela poderá ser aceito pelo Banco XYZ até o valor de seu crédito."
    ],
    "certa": 3,
    "porque": "Credor do herdeiro que renunciou pode aceitar a herança em seu nome até o valor do crédito (CC · Art. 1813).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 39"
  },
  {
    "id": "real-fgv-oab41-q40",
    "leiId": "codigo-civil",
    "numero": "1606",
    "ref": "CC · Art. 1606",
    "area": "Civil",
    "q": "Um ano antes da morte de Otávio, Natália, 19 anos, ajuizou ação declaratória de filiação, alegando ter nascido antes de trezentos dias da dissolução da sociedade conjugal de Otávio com Antônia, mãe dela. Otávio ainda teve tempo de contestar, alegando que, à época em que Antônia engravidou, ele sofria de impotência, e que ela o traía com Bernardo, irmão gêmeo univitelino dele – fato que foi devidamente comprovado, que o levou a se separar e a pedir o divórcio. Otávio faleceu pouco depois da contestação. Sobre o caso, assinale a afirmativa correta.",
    "alts": [
      "Os herdeiros de Otávio podem, após a sua morte, prosseguir na ação.",
      "Opera presunção absoluta de que Otávio é pai de Natália.",
      "O adultério de Antônia é suficiente para afastar a presunção de paternidade de Otávio.",
      "A alegação de impotência, ainda que provada, é irrelevante para a discussão da filiação."
    ],
    "certa": 0,
    "porque": "Herdeiros podem prosseguir na ação de contestação de filiação após a morte do pai (CC · Art. 1606).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 40"
  },
  {
    "id": "real-fgv-oab41-q41",
    "leiId": "codigo-civil",
    "numero": "828",
    "ref": "CC · Art. 828",
    "area": "Civil",
    "q": "Aluísio concedeu um empréstimo a Fábio e, como garantia do empréstimo, Letícia concedeu a Aluísio fiança, renunciando ao benefício de ordem. Considerando essa hipótese, assinale a afirmativa correta.",
    "alts": [
      "Letícia só pode conceder a Aluísio a fiança se houver o consentimento de Fábio.",
      "Se houver convenção expressa das partes, a fiança concedida por Letícia pode ser de valor superior à dívida de Fábio.",
      "Caso o empréstimo tenha sido verbal, a fiança também poderá sê-lo, pois, sendo contrato acessório, sua forma segue a do principal.",
      "Ao renunciar ao benefício de ordem, Letícia não poderá alegar que primeiro sejam executados os bens de Fábio."
    ],
    "certa": 3,
    "porque": "Fiador que renuncia ao benefício de ordem não pode exigir a execução prévia dos bens do devedor (CC · Art. 828).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 41"
  },
  {
    "id": "real-fgv-oab41-q42",
    "leiId": "codigo-civil",
    "numero": "1368",
    "ref": "CC · Art. 1368",
    "area": "Civil",
    "q": "João é proprietário de um terreno e, por meio de escritura pública devidamente registrada no registro de imóveis, concedeu a Paula o direito real de superfície sobre esse imóvel, podendo Paula nele plantar pelo período de cinco anos. Decorridos dois anos da celebração do contrato, João decidiu vender o terreno a Fábio. Antes de ultimada a venda, Paula foi informada da intenção de venda e ofereceu a João as mesmas condições para que ela própria adquirisse o terreno. Diante dessa situação, considerando a disciplina prevista no Código Civil, assinale a afirmativa correta.",
    "alts": [
      "João não pode vender o imóvel a terceiros durante o prazo de vigência do direito real de superfície, de modo que, apenas após o decurso do prazo de cinco anos, João pode vender o imóvel a Fábio.",
      "João pode vender o imóvel a Fábio, ainda que Paula tenha oferecido as mesmas condições para adquirir o terreno, mas, uma vez adquirido o terreno, Fábio estará obrigado a respeitar o direito real de superfície de Paula.",
      "João apenas restará obrigado a vender o imóvel a Paula se as condições oferecidas por ela forem melhores do que as oferecidas por Fábio, o que não é o caso.",
      "João é obrigado a respeitar o direito de preferência de Paula, em igualdade de condições, na aquisição do imóvel, caso decida vender o terreno."
    ],
    "certa": 3,
    "porque": "Superficiário tem direito de preferência, em igualdade de condições, na aquisição do terreno (CC · Art. 1368).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 42"
  },
  {
    "id": "real-fgv-oab41-q43",
    "leiId": "eca",
    "numero": "17",
    "ref": "ECA · Art. 17",
    "area": "Infância",
    "q": "Pedro, com 12 anos, foi vítima de bullying na escola em que estuda. Durante o recreio, um grupo de colegas da mesma idade o jogou, à força, dentro da lixeira. Um dos adolescentes filmou o ato e o divulgou em redes sociais, em tom de escárnio. Um jornal com veiculação on-line, em tom de reprovação da conduta e para combater a prática de bullying, reprisou as imagens que circularam pelas redes sociais. O pai de Pedro, enfurecido, procura você, como advogado(a), para colher a orientação jurídica sobre as providências cíveis cabíveis, especialmente indenizatórias. Assinale a opção que apresenta, corretamente, a orientação recebida.",
    "alts": [
      "O jornal que reprisou as imagens, mesmo não sendo autor da filmagem, poderá ser demandado na esfera cível para fins de compensação pelo dano moral que a divulgação do ato representou.",
      "O adolescente que realizou a filmagem deve ser o único demandado em caso de judicialização da questão, porque foi o autor da violação à imagem.",
      "Os adolescentes que efetuaram o ato de atirar Pedro na lixeira deverão ser demandados em eventual judicialização, pois foram os autores da única verdadeira infração existente no caso.",
      "Não há que se falar em responsabilização de qualquer sorte, pois sobre o ato em si, os praticantes e quem filmou são infensos à persecução cível e, o jornal, apenas cumpriu o papel relevante de divulgar e combater o bullying."
    ],
    "certa": 0,
    "porque": "Preservar a imagem do adolescente é direito ao respeito; jornal que reprisa bullying pode responder por dano moral (ECA · Art. 17).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 43"
  },
  {
    "id": "real-fgv-oab41-q44",
    "leiId": "eca",
    "numero": "189",
    "ref": "ECA · Art. 189",
    "area": "Infância",
    "q": "Márcio, adolescente com 16 anos, foi apreendido em flagrante na prática de ato infracional análogo ao roubo qualificado por emprego de arma de fogo. Foi, de plano, colocado em internação provisória, durante o curso do processo. Depois de todo o trâmite processual, que foi absolutamente regular e escorreito, a autoridade judiciária reconheceu na sentença que não havia prova da existência do ato infracional imputado originalmente, o que ocasionou a absolvição de Márcio, sendo certo que a decisão foi omissa em relação à soltura do adolescente. Entretanto, o fato de a sentença estar baseada na inexistência de provas e no reconhecimento da sua própria falibilidade, fundamento basilar da própria existência da recorribilidade das decisões judiciais, postergou para o trânsito em julgado a liberação do adolescente. Acerca da situação narrada, assinale a afirmativa correta.",
    "alts": [
      "A sentença mostra plena correção, adequada ao ordenamento jurídico processual e às disposições do Estatuto da Criança e do Adolescente.",
      "A manutenção da internação até o trânsito em julgado é medida irregular, devendo Márcio ser posto em liberdade, imediatamente, quando da prolação da sentença.",
      "A colocação do adolescente internado em liberdade deve ser imediata apenas no caso de a sentença reconhecer a inexistência do fato análogo ao crime, não havendo falha na decisão de manter sua internação.",
      "A colocação do adolescente internado em liberdade deve ser imediata somente na hipótese de a sentença reconhecer que o adolescente não praticou ou concorreu para a prática do fato análogo ao crime, estando correta a decisão."
    ],
    "certa": 1,
    "porque": "Sem prova da existência do ato infracional, nenhuma medida se aplica e o adolescente deve ser liberado de imediato (ECA · Art. 189).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 44"
  },
  {
    "id": "real-fgv-oab41-q45",
    "leiId": "cdc",
    "numero": "26",
    "ref": "CDC · Art. 26",
    "area": "Consumidor",
    "q": "Nísia adquiriu um fogão a gás de cinco bocas, sendo o produto entregue no dia 12 de setembro de 2023, lacrado e em perfeito estado quanto ao aspecto externo. O produto foi instalado no mesmo dia; contudo, o fogão só começou a ser utilizado a partir de 20 de setembro. No dia do primeiro uso, Nísia notou um superaquecimento do forno, pois mesmo que o botão fosse manejado para a temperatura mínima de 150 o C (cento e cinquenta graus Celsius), o forno continuava exalando calor o correspondente à temperatura máxima de 300 C (trezentos graus Celsius). No dia 22 de setembro de 2023, Nísia entrou em contato por telefone e por mensagens de correio eletrônico com o serviço de atendimento do fabricante (SAC), pedindo a troca do produto em razão do vício de qualidade, detectado no primeiro uso e inquestionável. A reclamação foi recebida no mesmo dia, como consta do protocolo, mas a resposta só foi transmitida no dia 30 de setembro, sendo negativa, fato que motivou Nísia a apresentar, no dia 13 de outubro, reclamação perante o órgão estadual de defesa do consumidor. Segundo o Código de Defesa do Consumidor, sobre o prazo decadencial referente ao direito de reclamar por vício de produto durável, assinale a afirmativa correta.",
    "alts": [
      "O prazo deve ser de 90 dias, sendo obstado pela reclamação formulada por Nísia ao fabricante do fogão até a resposta negativa correspondente.",
      "O prazo deve ser de 30 dias, não sendo obstado nem pela reclamação formulada perante o fabricante nem pelo órgão de defesa do consumidor.",
      "O prazo deve ser de 90 dias, sendo obstado pela reclamação formalizada por Nísia perante o órgão estadual de defesa do consumidor, devendo ser retomado 90 dias depois da data da reclamação, caso o problema persista.",
      "O prazo deve ser de 30 dias, não sendo obstado pela reclamação formulada perante o órgão de defesa do consumidor."
    ],
    "certa": 0,
    "porque": "Vício em produto durável tem prazo decadencial de 90 dias, obstado pela reclamação ao fornecedor até a resposta (CDC · Art. 26).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 45"
  },
  {
    "id": "real-fgv-oab41-q46",
    "leiId": "cdc",
    "numero": "6",
    "ref": "CDC · Art. 6º",
    "area": "Consumidor",
    "q": "Jordana, aposentada, 89 anos, o(a) procurou como advogado(a) porque fora atraída por ligação telefônica da instituição financeira Banco Mútuo S.A., que anunciava oferta de crédito sem análise da situação financeira do consumidor. Jordana, que à época da oferta do crédito estava em situação financeira muito difícil, contratou a abertura de crédito. Diante do valor reduzido de sua aposentadoria e dos compromissos indispensáveis ao lar e à saúde, celebrados ao longo do ano, não tem mais como pagar todas as dívidas, que a cada mês ficam maiores. Diante da situação hipotética apresentada, assinale a afirmativa correta.",
    "alts": [
      "É direito básico do consumidor a garantia de práticas de crédito responsável, bem como a proteção contra a publicidade enganosa.",
      "Para responsabilizar o Banco Mútuo S.A., impondo-lhe a obrigação de indenizar, é necessário comprovar o ato de negligência do preposto do banco.",
      "Tendo em vista que a contratação se deu fora do estabelecimento empresarial, Jordana tinha o prazo de dez dias para exercer o seu direito de arrependimento.",
      "As instituições financeiras não são obrigadas a analisar a situação financeira do consumidor, apenas consultar os serviços de proteção ao crédito antes de concedê-lo."
    ],
    "certa": 0,
    "porque": "Crédito responsável e proteção contra publicidade enganosa são direitos básicos do consumidor (CDC · Art. 6º).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 46"
  },
  {
    "id": "real-fgv-oab41-q47",
    "leiId": "codigo-civil",
    "numero": "1060",
    "ref": "CC · Art. 1060",
    "area": "Empresarial",
    "q": "Em 2019, a constituição da sociedade limitada unipessoal, de modo permanente, passou a ser possível. Nas opções a seguir, são apresentadas normas aplicáveis às sociedades limitadas em geral, mas apenas uma delas apresenta norma aplicável tanto às sociedades limitadas pluripessoais quanto às unipessoais. Assinale-a.",
    "alts": [
      "A possibilidade de realização de deliberações em reunião ou assembleia.",
      "A ocorrência de dissolução de pleno direito mediante distrato.",
      "A possibilidade de designação de administrador em ato separado.",
      "A solidariedade pela exata estimação dos bens conferidos ao capital social."
    ],
    "certa": 2,
    "porque": "Administrador de sociedade limitada pode ser designado em ato separado, também na unipessoal (CC · Art. 1060).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 47"
  },
  {
    "id": "real-fgv-oab41-q48",
    "leiId": "codigo-civil",
    "numero": "998",
    "ref": "CC · Art. 998",
    "area": "Empresarial",
    "q": "O contrato de constituição de uma sociedade empresária foi assinado pelos sócios no dia 17 de abril de 2023, iniciando-se nessa data a atividade social. O sócio Ubajara Horizonte, administrador nomeado no contrato, somente apresentou o documento para arquivamento na Junta Comercial no dia 22 de maio de 2023, sendo deferido dois dias depois. Considerados esses dados, assinale a afirmativa correta.",
    "alts": [
      "Em razão de a representação extrajudicial da sociedade empresária caber, por lei, a seu administrador, nenhum dos sócios poderia requerer o arquivamento do contrato antes de 22 de maio de 2023.",
      "A sociedade, em nenhum momento, funcionou irregularmente, pois o prazo para o requerimento do arquivamento só expiraria em 16 de junho de 2023; logo, foi tempestivo na data em que foi feito.",
      "A sociedade funcionou irregularmente até a data do requerimento de arquivamento, mas tal fato foi sanado com o efeito ex tunc do deferimento pela Junta Comercial.",
      "O sócio administrador pode ser responsabilizado pela demora no requerimento de arquivamento do contrato social, eis que não foi respeitado o prazo legal de trinta dias."
    ],
    "certa": 3,
    "porque": "Administrador responde pela demora além de 30 dias no arquivamento do contrato social (CC · Art. 998).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 48"
  },
  {
    "id": "real-fgv-oab41-q49",
    "leiId": "codigo-civil",
    "numero": "1169",
    "ref": "CC · Art. 1169",
    "area": "Empresarial",
    "q": "Marialva Castro foi nomeada pelo empresário individual Wenceslau Paiçandu como gerente do seu estabelecimento, intitulado Hortifruti Fazenda Rio Grande. No instrumento de outorga de poderes consta que Marialva Castro não está autorizada a conceder desconto de preços nem receber pagamentos por cartão de crédito. De acordo com o Código Civil, considerando os fatos narrados e a condição de preposto de Marialva Castro, assinale a afirmativa correta.",
    "alts": [
      "As limitações contidas na outorga de poderes pelo empresário ao preposto, para serem opostas a terceiros, dependem do arquivamento e da averbação do instrumento no Registro Público de Empresas Mercantis.",
      "As limitações contidas na outorga de poderes pelo empresário ao preposto, para serem opostas a terceiros, dependem do arquivamento e da averbação do instrumento no Registro de Títulos e Documentos.",
      "A modificação ou a revogação dos poderes concedidos por Wenceslau Paiçandu a Marialva Castro pode ser feita sem necessidade de arquivamento e de averbação do novo documento no Registro Público de Empresas Mercantis, a cargo das Juntas Comerciais.",
      "Independentemente do arquivamento e da averbação do instrumento de outorga de poderes em qualquer registro, Wenceslau Paiçandu responderá por quaisquer atos praticados pela gerente, dentro ou fora dos limites fixados, mesmo provado que a pessoa que tratou com o gerente conhecia tais restrições."
    ],
    "certa": 0,
    "porque": "Limitações aos poderes do preposto só valem contra terceiros após arquivamento e averbação no registro de empresas (CC · Art. 1169).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 49"
  },
  {
    "id": "real-fgv-oab41-q50",
    "leiId": "falencias",
    "numero": "96",
    "ref": "Lei 11.101/2005 · Art. 96",
    "area": "Empresarial",
    "q": "O empresário individual Valério Sampaio, devidamente inscrito na Junta Comercial do Estado do Espírito Santo, teve sua falência requerida em 3 de maio de 2023 com fundamento na falta de pagamento, sem relevante razão de direito, de nota promissória no valor de R$ 91.000,00, submetida previamente ao protesto especial. Após ser citado, apresentou contestação alegando que cessou suas atividades empresariais em 31 de março de 2020 e, como tal, não teria legitimidade passiva no processo. Sobre a hipótese, sabendo que o empresário não apresentou prova de cancelamento do registro na Junta Comercial, assinale a afirmativa correta.",
    "alts": [
      "Trata-se de empresário irregular diante da cessação do exercício da empresa.",
      "É possível a decretação da falência diante da falta de comprovação da cessação da empresa.",
      "Deve ser acatada a contestação apresentada em razão da cessação há mais de dois anos.",
      "Somente com o cancelamento do registro será possível a decretação da falência."
    ],
    "certa": 1,
    "porque": "Sem prova do cancelamento do registro, a cessação de atividades não impede a decretação da falência (Lei 11.101/2005 · Art. 96).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 50"
  },
  {
    "id": "real-fgv-oab41-q51",
    "leiId": "cpc",
    "numero": "144",
    "ref": "CPC · Art. 144",
    "area": "Processo",
    "q": "Antes de tomar posse como juiz, Bernardo atuou por 2 (dois) anos como membro do Ministério Público. Boa parte de sua atuação como promotor foi focada na Promotoria de Justiça de Tutela Coletiva de Defesa do Meio Ambiente. Um dos seus casos mais relevantes foi a atuação, como representante do Ministério Público, em uma ação coletiva movida contra os proprietários de um shopping center que estava sendo construído perto de zona protegida da Mata Atlântica. Mais de 10 anos depois, Bernardo, como juiz de direito, recebeu no seu gabinete a ação coletiva que ele havia proposto contra o shopping quando atuava como promotor. Segundo o contexto apresentado, sobre a atuação de Bernardo como juiz do caso, assinale a afirmativa correta.",
    "alts": [
      "Bernardo poderá proferir sentença na ação coletiva, pois sua atuação no caso como promotor do Ministério Público nesse mesmo processo ocorreu há mais de dez anos, de modo que não há qualquer impedimento do magistrado.",
      "Bernardo somente poderá proferir decisões interlocutórias na ação coletiva, mas não poderá proferir sentença, pois sua atuação no caso como promotor do Ministério Público nesse mesmo processo ocorreu há mais de dez anos, de modo que não há qualquer impedimento do magistrado para proferir decisões interlocutórias.",
      "Bernardo não poderá proferir sentença na ação coletiva, por se enquadrar em hipótese de impedimento do magistrado. Entretanto, Bernardo poderá proferir decisões interlocutórias, exceto as que versem sobre tutela provisória, porque não decidirá o mérito da ação.",
      "Bernardo não poderá proferir decisões interlocutórias e/ou sentença na ação coletiva, por se enquadrar em hipótese de impedimento do magistrado."
    ],
    "certa": 3,
    "porque": "Juiz que atuou como membro do Ministério Público no processo está impedido de julgá-lo (CPC · Art. 144).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 51"
  },
  {
    "id": "real-fgv-oab41-q52",
    "leiId": "cpc",
    "numero": "121",
    "ref": "CPC · Art. 121",
    "area": "Processo",
    "q": "João residia em apartamento localizado na cidade do Rio de Janeiro. Ele era locatário do apartamento e Pedro figurava como locador, tendo ambos firmado um contrato de locação para reger essa relação jurídica. Decidindo se mudar para outro bairro, João deixou sua residência e sublocou o apartamento para Luiz por meio de um contrato de sublocação. Diante da ausência de pagamento dos aluguéis pela locação, Pedro ingressou com uma ação de despejo contra João. Depois de João apresentar sua contestação, Luiz decidiu ingressar no processo por ser sublocatário. Na qualidade de advogado(a) de Luiz, assinale a opção que apresenta a modalidade de intervenção no processo da qual Luiz poderá se valer.",
    "alts": [
      "Assistente litisconsorcial, porque a tutela jurisdicional exercida por Luiz será indireta quanto à relação de direito material discutida em juízo entre João e Pedro, sendo que o interesse jurídico de Luiz na lide não equivale às exatas condições da relação do locador com o locatário.",
      "Assistente simples, porque a relação jurídica de direito material de Luiz é a mesma relação jurídica tratada na lide entre João e Pedro.",
      "Assistente litisconsorcial, porque a relação jurídica de direito material de Luiz é a mesma relação jurídica tratada na lide entre João e Pedro.",
      "Assistente simples, porque a tutela jurisdicional pretendida por Luiz será indireta quanto à relação de direito material discutida em juízo entre João e Pedro, sendo que o interesse jurídico de Luiz na lide não equivale às exatas condições da relação do locador com o locatário."
    ],
    "certa": 3,
    "porque": "Sublocatário ingressa no despejo como assistente simples, por interesse jurídico indireto (CPC · Art. 121).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 52"
  },
  {
    "id": "real-fgv-oab41-q53",
    "leiId": "cpc",
    "numero": "300",
    "ref": "CPC · Art. 300",
    "area": "Processo",
    "q": "Bruno, após sofrer um grave acidente de carro, foi levado para a urgência do Hospital Bom Sorriso. Ao chegar ao local em uma ambulância, mesmo sendo coberto pelo seu plano de saúde e não havendo nenhuma pendência financeira, a cirurgia de urgência de Bruno foi negada pelo plano. Desesperada, a mãe de Bruno ligou para a central de atendimento do plano e encaminhou por e-mail o laudo médico que mencionava que, se a cirurgia não fosse feita no prazo de 48 horas, Bruno poderia morrer. O plano de saúde, por sua vez, negou novamente a realização da cirurgia, sem qualquer motivação. Com o laudo médico que diz ser fundamental a cirurgia para a sobrevivência de Bruno, a carteira do plano de saúde, um documento que comprova que Bruno não está inadimplente com o plano e um comprovante da negativa do plano de saúde, a mãe de Bruno procura você, como advogado(a), para a defesa do direito e, especialmente, a indicação de pedido de tutela de urgência. Com base nos elementos apresentados e na possibilidade do pedido de tutela de urgência, assinale a afirmativa que apresenta, corretamente, sua orientação.",
    "alts": [
      "Para a concessão da tutela de urgência, basta apenas a existência de elementos que evidenciem a probabilidade do direito, sendo dispensável a comprovação do perigo de dano ou o risco ao resultado útil do processo.",
      "Para a concessão da tutela de urgência, deverão existir elementos que evidenciem a probabilidade do direito e o perigo de dano ou o risco ao resultado útil do processo.",
      "Caso a tutela de urgência seja concedida para a realização da cirurgia de Bruno, o juiz não precisará motivar seu convencimento, em razão da urgência.",
      "Caso a tutela de urgência não seja concedida, não é possível a interposição de recurso, pois a demanda se estabilizará."
    ],
    "certa": 1,
    "porque": "Tutela de urgência exige probabilidade do direito e perigo de dano ou risco ao resultado útil do processo (CPC · Art. 300).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 53"
  },
  {
    "id": "real-fgv-oab41-q54",
    "leiId": "cpc",
    "numero": "942",
    "ref": "CPC · Art. 942",
    "area": "Processo",
    "q": "Pedro propôs ação de dissolução parcial da sociedade Papel Cia. Ltda., em função de atos praticados pelo então administrador da sociedade, Paulo. No processo, restou comprovado que Paulo adulterava os balanços patrimoniais da sociedade. Diante desse fato, o juiz proferiu sentença decretando a dissolução parcial da sociedade. Em face da sentença, Paulo interpôs o respectivo recurso de apelação. Depois de proferidos os votos, o resultado do julgamento foi pela reforma da decisão, contudo de forma não unânime. Sobre a hipótese narrada, na qualidade de advogado de Pedro, assinale a afirmativa correta.",
    "alts": [
      "São cabíveis embargos infringentes, pois o acórdão não unânime reformou a sentença de mérito proferida em primeiro grau.",
      "O julgamento terá prosseguimento em sessão a ser designada com a presença de outros julgadores, tendo em vista o resultado não unânime do julgamento, que serão convocados nos termos previamente definidos no regimento interno, em número suficiente para garantir a possibilidade de inversão do resultado inicial.",
      "Na hipótese de novo julgamento, é vedado às partes e aos eventuais terceiros o direito de sustentar oralmente suas razões perante os julgadores novamente.",
      "A técnica de julgamento nos casos de resultados não unânimes se aplica, igualmente, à ação rescisória, ao agravo de instrumento, ao incidente de resolução de demandas repetitivas, ao incidente de assunção de competência e à remessa necessária."
    ],
    "certa": 1,
    "porque": "Resultado não unânime na apelação prossegue com outros julgadores, na técnica de julgamento ampliado (CPC · Art. 942).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 54"
  },
  {
    "id": "real-fgv-oab41-q55",
    "leiId": "juizados",
    "numero": "3",
    "ref": "Lei 9.099/1995 · Art. 3º",
    "area": "Processo",
    "q": "Maria Joana tem contrato de locação firmado com Mariana há muitos anos. A relação contratual entre elas é tranquila, e Maria Joana nunca atrasou o pagamento do aluguel. Além disso, mantém o imóvel de Mariana em perfeito estado de conservação. O contrato estipula os casos de rescisão. Certo dia, ocorreu um desastre natural na localidade em que Mariana morava e a Defesa Civil a orientou a não voltar para casa, pois o local não oferecia mais segurança. Diante dessa situação, Mariana não teve outra saída, senão pedir o imóvel que locou para Maria Joana, para seu uso próprio. Mariana respeitou a legislação e o contrato, mas Maria Joana recusou-se a desocupar e a entregar o imóvel. Mariana, sem ter onde morar, ajuizou ação de despejo em face de Maria Joana no Juizado Especial Cível. A advogada de Maria Joana alegou incompetência do Juizado por considerar a causa complexa. Sobre os Juizados, considerando o exposto acima, assinale a afirmativa correta.",
    "alts": [
      "A alegação da advogada de Maria Joana, com relação à competência do Juizado Especial Cível, está correta.",
      "As ações de maior complexidade não são de competência dos Juizados Cíveis, portanto as ações de despejo não podem ser ajuizadas perante tais órgãos jurisdicionais.",
      "O Juizado Especial Cível é competente para conciliar, processar e julgar as causas cíveis de menor complexidade, assim considerada a ação de despejo para uso próprio.",
      "As ações de despejo e as de natureza alimentar, quando não complexas, podem ser propostas nos Juizados Especiais Cíveis."
    ],
    "certa": 2,
    "porque": "Despejo para uso próprio é da competência do Juizado Especial Cível (Lei 9.099/1995 · Art. 3º).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 55"
  },
  {
    "id": "real-fgv-oab41-q56",
    "leiId": "cpc",
    "numero": "356",
    "ref": "CPC · Art. 356",
    "area": "Processo",
    "q": "Silene ajuizou ação de divórcio, cumulada com pedido de fixação de alimentos, em face de Jonas. O juiz, em sede de decisão de saneamento e organização do processo, entendeu que o pedido de divórcio estava apto para julgamento e, no que se refere à pretensão de alimentos, determinou a produção de prova oral, consistente em depoimento pessoal e prova testemunhal, bem como de prova documental suplementar. Ato contínuo, por meio de decisão interlocutória, o juiz julgou procedente o pedido de divórcio, e determinou o prosseguimento do processo para a fase instrutória em relação ao pedido de fixação de alimentos. Tomando o caso concreto como premissa, assinale a afirmativa correta.",
    "alts": [
      "A decisão de julgamento do pedido de divórcio poderá ser impugnada por agravo de instrumento.",
      "O número de testemunhas arroladas não poderá ser superior a cinco, sendo duas, no máximo, para cada fato.",
      "Depois do saneamento, Silene e Jonas podem pedir esclarecimentos ou solicitar ajustes no prazo comum de dez dias, findo o qual a decisão se torna estável.",
      "Em razão da impossibilidade de fracionamento de julgamento do mérito, o juiz não poderia ter julgado, desde logo, o pedido de divórcio, o qual somente poderia ser feito conjuntamente com o pedido de fixação de alimentos."
    ],
    "certa": 0,
    "porque": "Julgamento antecipado parcial do mérito é impugnável por agravo de instrumento (CPC · Art. 356).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 56"
  },
  {
    "id": "real-fgv-oab41-q57",
    "leiId": "maria-da-penha",
    "numero": "16",
    "ref": "Lei 11.340/2006 · Art. 16",
    "area": "Penal",
    "q": "Célio, inconformado com o término de seu casamento de 10 anos com sua esposa Natália, passou a persegui-la em seus locais habituais de lazer e trabalho, além de mandar e-mails por meio de contas em nome de terceiros. Inconformada com esses fatos, Natália procurou a Delegacia da Mulher e relatou os fatos, tendo o policial civil enquadrado a conduta no crime de perseguição, previsto no Art. 147-A do Código Penal. Ao tomar conhecimento da acusação, Célio autorizou seu advogado a entrar em contato com a advogada de Natália para tentar algum acordo com a vítima. Depois da negociação dos profissionais, Natália decidiu não prosseguir com a acusação. Acerca dos fatos narrados, assinale a afirmativa correta.",
    "alts": [
      "Natália não poderá se retratar da representação, em razão de o crime imputado ser de ação penal pública incondicionada.",
      "Natália poderá se retratar da representação a qualquer momento, desde que antes do trânsito em julgado.",
      "Natália poderá se retratar da representação, desde que o faça antes do oferecimento da denúncia, em audiência especialmente designada para este fim, com a presença do Ministério Público.",
      "Natália poderá renunciar à representação, desde que o faça antes do recebimento da denúncia e em audiência perante o Juiz e o membro do Ministério Público."
    ],
    "certa": 3,
    "porque": "Renúncia à representação em violência doméstica só cabe antes do recebimento da denúncia, em audiência com juiz e Ministério Público (Lei 11.340/2006 · Art. 16).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 57"
  },
  {
    "id": "real-fgv-oab41-q59",
    "leiId": "codigo-penal",
    "numero": "13",
    "ref": "CP · Art. 13",
    "area": "Penal",
    "q": "Gabriel flagrou Júlia, sua namorada, em um momento íntimo com Pedro. Alucinado, Gabriel efetuou disparos de arma de fogo contra ambos, com a intenção de matá-los, mas errou a pontaria. Pedro, assustado com os tiros, saiu correndo do local e, na fuga, tropeçou em uma reentrância do piso, desequilibrou-se e bateu com a cabeça no solo, fato relativamente independente que, por si só, causou o resultado morte. Gabriel aproximou-se de Júlia ainda com munição em sua arma, porém, ao vê-la assustada, desistiu de prosseguir com seu intento original. Gabriel abraçou Júlia, que, na sequência, sofreu um fulminante ataque cardíaco, vindo a falecer. Gabriel foi denunciado pelo homicídio doloso de Pedro e Júlia. Na condição de advogado(a) de defesa de Gabriel, você deve alegar que",
    "alts": [
      "houve desistência voluntária em relação a ambas as vítimas, cabendo a responsabilização apenas pelos disparos de arma de fogo.",
      "houve fato superveniente que, por si só, ocasionou o resultado, de forma que a ação de Gabriel configurou apenas duas tentativas de homicídio.",
      "houve ruptura do nexo causal em razão de fato superveniente que, por si só, causou o resultado, de forma a excluir a tipicidade de todos os atos praticados por Gabriel.",
      "houve ruptura do nexo causal em relação à morte de Pedro, subsistindo a tentativa de homicídio; em relação à Júlia, houve desistência voluntária, configurando apenas disparo de arma de fogo."
    ],
    "certa": 3,
    "porque": "Concausa relativamente independente rompe o nexo causal e subsiste a tentativa de homicídio (CP · Art. 13).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 59"
  },
  {
    "id": "real-fgv-oab41-q60",
    "leiId": "codigo-penal",
    "numero": "14",
    "ref": "CP · Art. 14",
    "area": "Penal",
    "q": "Amanda, maior e capaz, e Fernando, menor púbere, ingressaram em um supermercado com a intenção de furtar mercadorias. Assim, percorreram os corredores do supermercado, logrando coletar cerca de R$2.000,00 em mercadorias. A ação delituosa levantou a suspeita dos seguranças, que perceberam a ação de ambos pelas câmeras de vigilância do supermercado. Por isso, quando Amanda e Fernando se dirigiam à saída do estabelecimento, foram abordados pelos vigilantes, ainda dentro do supermercado, momento em que lograram realizar a prisão em flagrante de Amanda, que foi, então, denunciada por furto qualificado pelo concurso de agentes em concurso formal com o delito de corrupção de menores. Na qualidade de advogado(a) de Amanda, assinale a opção que apresenta a tese de Direito Penal que, corretamente, deve ser sustentada em seu favor.",
    "alts": [
      "A incidência da causa de diminuição de pena da tentativa.",
      "A incidência do princípio da insignificância, excluindo a tipicidade material do fato.",
      "A absorção do delito de corrupção de menores pela qualificadora do concurso de pessoas.",
      "A tese de atipicidade da conduta, ante a impossibilidade material de consumação do crime."
    ],
    "certa": 0,
    "porque": "Furto interrompido ainda dentro do supermercado atrai a causa de diminuição da tentativa (CP · Art. 14).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 60"
  },
  {
    "id": "real-fgv-oab41-q61",
    "leiId": "codigo-penal",
    "numero": "44",
    "ref": "CP · Art. 44",
    "area": "Penal",
    "q": "Douglas, reincidente, pois condenado anteriormente por lesão corporal no âmbito da lei de violência doméstica e familiar contra a mulher, pena já extinta pelo cumprimento, foi condenado a uma pena de 3 (três) anos de reclusão em regime inicial fechado pela prática de furto qualificado, bem como ao pagamento de 15 diasmulta. Na defesa de Douglas, você, na qualidade de advogado(a), deve alegar, corretamente, o cabimento de regime inicial",
    "alts": [
      "aberto e a concessão de suspensão condicional da pena.",
      "semiaberto e substituição das penas por multa substitutiva.",
      "aberto e a substituição das penas por pena restritiva de direitos.",
      "semiaberto e a substituição da pena por duas penas restritivas de direitos."
    ],
    "certa": 3,
    "porque": "Reincidente não específico condenado a três anos pode ter regime semiaberto e substituição por duas restritivas de direitos (CP · Art. 44).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 61"
  },
  {
    "id": "real-fgv-oab41-q62",
    "leiId": "codigo-penal",
    "numero": "111",
    "ref": "CP · Art. 111",
    "area": "Penal",
    "q": "Enzo completou neste mês 18 anos de idade, sendo certo que, na sua infância, foi vítima de estupro de vulnerável (pena: de 8 a 15 anos de reclusão). Considerando que já se passaram 11 anos desde a data do fato, ocorrido em 2013, sem que tenha sido instaurado qualquer inquérito ou investigação, e que o autor do fato já completou 70 anos de idade, Enzo indagou a você, como advogado(a), se ainda seria possível iniciar a persecução penal. Nesse caso, como advogado(a) de Enzo, assinale a alternativa que, corretamente, orienta a vítima.",
    "alts": [
      "O crime de estupro de vulnerável é imprescritível.",
      "O delito está prescrito, ante a redução do prazo prescricional em função da idade do autor do fato.",
      "O prazo de prescrição do delito começou a correr quando Enzo completou 18 anos, não se tendo ultimado até o momento.",
      "O prazo de prescrição aplicável ao caso é de 20 anos, contado da data do fato, não tendo ocorrido a prescrição."
    ],
    "certa": 2,
    "porque": "Nos crimes sexuais contra criança, a prescrição só começa quando a vítima completa 18 anos (CP · Art. 111).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 62"
  },
  {
    "id": "real-fgv-oab41-q63",
    "leiId": "juizados",
    "numero": "82",
    "ref": "Lei 9.099/1995 · Art. 82",
    "area": "Processo",
    "q": "Marilda, após ter sido regularmente processada, foi condenada, pelo Juízo originariamente competente, pela prática de desacato (pena: de seis meses a dois anos). Marilda procura você, como advogado(a), porque deseja recorrer da condenação. Sobre a hipótese, assinale a opção que apresenta, corretamente, o recurso cabível.",
    "alts": [
      "Apelação, juntamente com as razões, no prazo de dez dias.",
      "Apelação, no prazo de cinco dias, e as razões poderão ser juntadas no prazo de oito dias.",
      "Recurso inominado, juntamente com as razões, no prazo de dez dias.",
      "Apelação, no prazo de cinco dias, e as razões poderão ser juntadas no prazo de três dias."
    ],
    "certa": 0,
    "porque": "Da sentença condenatória no Juizado Especial Criminal cabe apelação em dez dias, já com razões (Lei 9.099/1995 · Art. 82).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 63"
  },
  {
    "id": "real-fgv-oab41-q64",
    "leiId": "cpp",
    "numero": "3-A",
    "ref": "CPP · Art. 3º-A",
    "area": "Processo",
    "q": "A República Federativa Alfa reconhece o Poder Judiciário como um dos poderes independentes da República. Em Alfa há um órgão de acusação independente e diferente do Judiciário, responsável por formular acusações criminais, tendo a iniciativa probatória. Em Alfa, um acusado seria um sujeito de direitos no âmbito do processo penal, e os princípios democráticos do processo penal, tais como o princípio do Juiz Natural e da presunção de inocência, são reconhecidos. A partir dos dados fornecidos, o país Alfa adota o sistema processual com traços mais marcantes do sistema",
    "alts": [
      "acusatório.",
      "inquisitivo.",
      "misto.",
      "consensual."
    ],
    "certa": 0,
    "porque": "Acusação separada do juiz, juiz natural e presunção de inocência marcam o sistema acusatório (CPP · Art. 3º-A).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 64"
  },
  {
    "id": "real-fgv-oab41-q65",
    "leiId": "cpp",
    "numero": "593",
    "ref": "CPP · Art. 593",
    "area": "Processo",
    "q": "Ana Rosa foi denunciada perante o Tribunal do Júri pela prática de homicídio duplamente qualificado, por ter sido praticado mediante tortura e em razão da idade da vítima, Inocêncio, criança de 8 anos de idade, ambas as qualificadoras devidamente sustentadas no plenário pela acusação. O Conselho de Sentença respondeu afirmativamente aos quesitos de autoria e materialidade, e negativamente ao quesito de clemência, reconhecendo, ainda, as duas qualificadoras. Na sentença, o Juiz Presidente utilizou a qualificadora sobejante como agravante genérica. Foi interposta apelação defensiva, com base na alegação de decisão contrária à decisão dos jurados e injustiça na aplicação da pena. Ao final da fundamentação, formulou os seguintes requerimentos: o afastamento da qualificadora da tortura, a inadmissibilidade de reconhecimento de agravantes, de ofício, pelo Juiz Presidente, e a absolvição da ré por ausência de provas. Como advogado(a) de Geminiana, mãe da vítima, prévia e regularmente admitida como assistente de acusação, intimada a se manifestar em contrarrazões, é pertinente alegar",
    "alts": [
      "o não cabimento de apelação em face da sentença proferida pelo Juiz Presidente do Tribunal do Júri.",
      "a existência de prova suficiente de autoria.",
      "a inviabilidade de o Tribunal afastar a qualificadora quesitada ao Conselho de Sentença.",
      "a admissibilidade do reconhecimento de agravantes pelo Juiz Presidente, ainda que nenhuma delas tenha sido alegada em plenário."
    ],
    "certa": 2,
    "porque": "Tribunal não pode afastar qualificadora reconhecida pelo Conselho de Sentença do júri (CPP · Art. 593).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 65"
  },
  {
    "id": "real-fgv-oab41-q66",
    "leiId": "cpp",
    "numero": "51",
    "ref": "CPP · Art. 51",
    "area": "Processo",
    "q": "Francisco e seu filho Alfredo depredaram o carro de Terezinha, o que motivou o ajuizamento de queixa-crime em face de Francisco e Alfredo, dentro do prazo decadencial, pelo crime de dano qualificado por motivo egoístico, disposto no Art. 163, inciso IV, do CP. No curso da ação penal, Francisco e Terezinha começaram a ter um relacionamento amoroso. Terezinha perdoou expressamente Francisco nos autos da queixa-crime. Intimado, Francisco aceitou o perdão da ofendida, o Juízo declarou a extinção da punibilidade em face de Francisco, mas, determinou o seguimento da ação penal em relação a Alfredo. Diante do caso narrado, assinale a opção que apresenta, corretamente, os princípios que você, como advogado(a) de Alfredo, deve alegar no interesse de seu cliente.",
    "alts": [
      "Da indivisibilidade e da disponibilidade.",
      "Da divisibilidade e da intranscendência das penas.",
      "Da legalidade e da presunção de inocência.",
      "Do ne bis in idem e da individualização das penas."
    ],
    "certa": 0,
    "porque": "Perdão concedido a um querelado aproveita a todos, pela indivisibilidade da ação penal privada (CPP · Art. 51).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 66"
  },
  {
    "id": "real-fgv-oab41-q67",
    "leiId": "cpp",
    "numero": "301",
    "ref": "CPP · Art. 301",
    "area": "Processo",
    "q": "Ricardo é policial civil e disparou seis vezes, com intenção de matar, contra Marilene, sua ex-amante, que veio a óbito. Diversos transeuntes testemunharam os fatos, inclusive o delegado de polícia que trabalha com Ricardo, que estava de plantão no momento e imediatamente realizou a prisão em flagrante do acusado e apreendeu sua pistola, lavrando o auto de prisão em flagrante pela prática do crime de feminicídio. Diante do caso narrado, sobre a lavratura do flagrante assinale a opção correta.",
    "alts": [
      "É o caso de flagrante impróprio e facultativo e o delegado pode prender Ricardo, ou, por critério de conveniência e oportunidade, postergar o flagrante.",
      "É o caso de flagrante presumido, pois Ricardo estava com a arma na mão.",
      "É o caso de flagrante próprio e obrigatório, e o delegado deve prender Ricardo.",
      "O flagrante é ilegal e o delegado não poderia prender Ricardo por trabalharem juntos."
    ],
    "certa": 2,
    "porque": "Flagrante próprio obriga a autoridade policial a prender quem está cometendo o crime (CPP · Art. 301).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 67"
  },
  {
    "id": "real-fgv-oab41-q68",
    "leiId": "execucao-penal",
    "numero": "66",
    "ref": "Lei 7.210/1984 · Art. 66",
    "area": "Penal",
    "q": "A família de Luís procura você, como advogado(a), explicando que existe uma lei nova, mais benéfica, que se aplica ao caso do seu parente. Você, ao estudar o caso, descobriu que já havia trânsito em julgado da condenação e que a lei era realmente mais benéfica. Nessa hipótese, você deve",
    "alts": [
      "propor ação de revisão criminal, para que possa ser aplicada a lei mais benéfica.",
      "informar à família que, como existiu trânsito em julgado, a nova lei, mais benéfica, não se aplica.",
      "peticionar ao Juiz da Vara de Execuções Penais, requerendo a aplicação da nova lei, mais benéfica.",
      "propor habeas corpus perante o Supremo Tribunal Federal para aplicação da nova lei, mais benéfica."
    ],
    "certa": 2,
    "porque": "Aplicar lei penal mais benéfica após o trânsito em julgado compete ao juiz da execução penal (Lei 7.210/1984 · Art. 66).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 68"
  },
  {
    "id": "real-fgv-oab41-q69",
    "leiId": "constituicao-federal",
    "numero": "40",
    "ref": "CF/88 · Art. 40",
    "area": "Previdenciário",
    "q": "Humberto Alves, que sempre atuou como advogado autônomo, logrou aprovação em concurso público para a Advocacia Geral da União, sendo regularmente nomeado em cargo público de provimento efetivo e iniciando suas atividades na função pública em janeiro de 2023. Diante da situação hipotética narrada, assinale a afirmativa correta.",
    "alts": [
      "Humberto permanece vinculado ao Regime Geral de Previdência Social na condição de segurado empregado, salvo se optar pelo ingresso em regime diverso.",
      "Caso Humberto já ingresse no cargo público com tempo de contribuição e idade suficientes para a aposentadoria, poderá requerer a prestação imediatamente no regime previdenciário a que estiver vinculado.",
      "Humberto, na hipótese de mudança de regime previdenciário, não poderá computar os recolhimentos previdenciários pretéritos na condição de contribuinte individual.",
      "Humberto, já na condição de servidor público federal, é automaticamente filiado ao regime próprio de previdência dos servidores federais."
    ],
    "certa": 3,
    "porque": "Servidor federal efetivo é automaticamente filiado ao regime próprio de previdência (CF/88 · Art. 40).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 69"
  },
  {
    "id": "real-fgv-oab41-q70",
    "leiId": "previdencia",
    "numero": "86",
    "ref": "Lei 8.213/1991 · Art. 86",
    "area": "Previdenciário",
    "q": "Em 2018, Antônio, segurado, empregado vinculado ao Regime Geral de Previdência Social, sofreu um acidente de trânsito quando voltava para sua residência. Depois de dois anos de afastamento, recebeu alta previdenciária e retornou ao trabalho. No entanto, Antônio apresenta sequelas do acidente que reduzem sua capacidade laborativa. Assinale a opção que indica o benefício previdenciário que ele poderá receber após a alta.",
    "alts": [
      "Auxílio-acidente.",
      "Benefício por incapacidade temporária.",
      "Pecúlio previdenciário.",
      "Abono de permanência em serviço."
    ],
    "certa": 0,
    "porque": "Sequela de acidente que reduz a capacidade laborativa dá direito a auxílio-acidente após a alta (Lei 8.213/1991 · Art. 86).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 70"
  },
  {
    "id": "real-fgv-oab41-q71",
    "leiId": "clt",
    "numero": "4",
    "ref": "CLT · Art. 4º",
    "area": "Trabalho",
    "q": "Pedro e Vitor trabalham na mesma sociedade empresária. Em 2023, Pedro foi convocado para prestar serviço militar obrigatório e Vitor sofreu um grave acidente de trabalho, que exigiu seu afastamento do emprego por um ano. Sobre o tempo de serviço dos dois empregados, considerando os fatos narrados e o que dispõe a CLT, assinale a afirmativa correta.",
    "alts": [
      "Ambos os empregados terão computado o tempo de afastamento na contagem de tempo de serviço para efeito de indenização.",
      "Somente Pedro terá computado o tempo de serviço militar na contagem de tempo de serviço para efeito de indenização.",
      "Nenhum dos empregados terá computado o tempo de afastamento na contagem de tempo de serviço para efeito de indenização.",
      "Apenas Vitor terá computado o tempo de serviço militar na contagem de tempo de serviço para efeito de indenização."
    ],
    "certa": 0,
    "porque": "Afastamento por serviço militar e por acidente do trabalho conta como tempo de serviço para indenização (CLT · Art. 4º).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 71"
  },
  {
    "id": "real-fgv-oab41-q72",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Trabalho",
    "q": "Constantino é empregado em uma indústria de fabricação de móveis. O empregador ficou ciente de que o Ministério Público Estadual apresentou denúncia contra Constantino pela prática de fato típico, antijurídico e culpável, praticado durante uma assembleia de condomínio contra um morador do mesmo prédio. A denúncia foi recebida pelo juiz criminal e o processo penal teve início. A sociedade empresária consulta você, como advogado(a), para saber que efeito jurídico essa situação terá no contrato de trabalho. De acordo com a legislação em vigor, assinale a afirmativa que, corretamente, apresenta sua resposta.",
    "alts": [
      "O contrato de trabalho de Constantino ficará suspenso pelo recebimento da denúncia.",
      "O recebimento da denúncia é falta grave que automaticamente ensejará a extinção do contrato por justa causa.",
      "Nenhuma consequência haverá no contrato de trabalho, porque a presunção é de inocência.",
      "O contrato de trabalho ficará interrompido e Constantino será considerado licenciado até o término da ação penal."
    ],
    "certa": 2,
    "porque": "Denúncia recebida não gera consequência no contrato de trabalho, pela presunção de inocência (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 72"
  },
  {
    "id": "real-fgv-oab41-q73",
    "leiId": "clt",
    "numero": "75-B",
    "ref": "CLT · Art. 75-B",
    "area": "Trabalho",
    "q": "Antônio Valente é seu cliente por conta de uma reclamação trabalhista ajuizada anteriormente, na qual vocês se sagraram vitoriosos. Agora, trabalhando para outro empregador, Antônio Valente viu a possibilidade de passar a exercer suas atividades em teletrabalho, mas sem saber exatamente o que configuraria essa modalidade. Antes de se candidatar à vaga, Antônio resolveu consultar você a respeito do tema. Assinale a opção que apresenta, corretamente, sua orientação.",
    "alts": [
      "O teletrabalho pode ser pactuado, tácita ou expressamente, entre empregado e empregador, não necessitando constar do instrumento individual de contrato de trabalho.",
      "O trabalho em regime de teletrabalho não pressupõe a prestação dos serviços por jornada, por produção ou por tarefa.",
      "O teletrabalho será descaracterizado, caso o empregado, habitualmente, tenha que comparecer às dependências do empregador e o empregado retornará ao sistema de trabalho presencial.",
      "O teletrabalho se dá, total ou parcialmente, fora das dependências do empregador, não se configurando como trabalho externo, pressupondo a utilização de tecnologias de comunicação e informação."
    ],
    "certa": 3,
    "porque": "Teletrabalho é prestado fora das dependências do empregador, com tecnologias de informação, sem ser trabalho externo (CLT · Art. 75-B).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 73"
  },
  {
    "id": "real-fgv-oab41-q74",
    "leiId": "previdencia",
    "numero": "118",
    "ref": "Lei 8.213/1991 · Art. 118",
    "area": "Trabalho",
    "q": "Paulo trabalha desde 2022 na sociedade empresária Auditorias Fidedignas Ltda. como auditor. A empresa possui plano permanente de capacitação e, por isso, Paulo viaja com frequência para realizar cursos de auditoria em todo o país e se manter sempre atualizado. Em uma dessas viagens, Paulo estava no hotel tomando banho e abruptamente, sem motivo aparente, o vidro temperado do banheiro estourou, quebrando-se em vários pedaços, sendo que alguns deles atingiram e cortaram Paulo. Em virtude disso, o empregado precisou se afastar do serviço por 12 dias, findos os quais retornou ao trabalho e reassumiu suas atividades normais. Diante da situação apresentada e da legislação em vigor, assinale a afirmativa correta.",
    "alts": [
      "Uma vez que Paulo não estava trabalhando, o evento não é acidente do trabalho, daí porque ele não terá a garantia no emprego por 12 meses.",
      "O evento pode ser considerado acidente do trabalho e, por isso, o empregado terá estabilidade no emprego por 12 meses a partir do retorno.",
      "Trata-se de acidente do trabalho por equiparação, mas Paulo não terá estabilidade quando retornar.",
      "Não se trata de acidente do trabalho, mas, tendo ocorrido o sinistro, Paulo terá a garantia no emprego por um ano."
    ],
    "certa": 2,
    "porque": "Acidente em viagem a serviço é equiparado ao do trabalho, mas afastamento de 12 dias não gera estabilidade (Lei 8.213/1991 · Art. 118).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 74"
  },
  {
    "id": "real-fgv-oab41-q75",
    "leiId": "clt",
    "numero": "391-A",
    "ref": "CLT · Art. 391-A",
    "area": "Trabalho",
    "q": "Roberta é estagiária numa fábrica de tecelagem, mesmo lugar onde Rogéria atua como aprendiz e que Fabiane trabalha como subgerente. No ano de 2024, as três trabalhadoras engravidaram. O empregador consultou você, como advogado(a), sobre a possibilidade de dispensar essas trabalhadoras sem justa causa, porque os sócios decidiram investir em máquinas modernas, automatizadas, e dispensar 50% da mão de obra. Considerando os fatos narrados e a norma de regência, assinale a opção que apresenta a orientação correta que você prestou.",
    "alts": [
      "Apenas Fabiane possui garantia no emprego.",
      "Somente Rogéria e Fabiane possuem garantia no emprego.",
      "Roberta, Rogéria e Fabiane não poderão ser dispensadas em razão da garantia no emprego oriunda da gravidez.",
      "Todas as trabalhadoras citadas poderão ser dispensadas sem justa causa em razão da força maior apresentada pela empresa."
    ],
    "certa": 1,
    "porque": "Gestante empregada e aprendiz têm garantia no emprego; estagiária, não (CLT · Art. 391-A).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 75"
  },
  {
    "id": "real-fgv-oab41-q76",
    "leiId": "clt",
    "numero": "813",
    "ref": "CLT · Art. 813",
    "area": "Trabalho",
    "q": "Pedro é advogado e sua audiência está marcada para as 17 horas, mas ele está preocupado, porque já são 16h30, sua audiência não foi apregoada e ele viu, pela pauta, que ainda há três processos complexos de instrução para serem apreciados pelo magistrado que são anteriores ao seu, sendo certo que o início da pauta de audiências se deu às 14 horas. Considerando os fatos narrados e o que dispõe a CLT, assinale a afirmativa correta.",
    "alts": [
      "A audiência de Pedro ocorrerá independentemente do horário em que as anteriores terminarem.",
      "Cada juiz determina o horário de término de suas audiências.",
      "As audiências devem ocorrer até as 18 horas, salvo situação urgente.",
      "As audiências devem ser paralisadas às 17h30."
    ],
    "certa": 2,
    "porque": "Audiências trabalhistas ocorrem entre 8 e 18 horas, salvo situação urgente (CLT · Art. 813).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 76"
  },
  {
    "id": "real-fgv-oab41-q77",
    "leiId": "clt",
    "numero": "879",
    "ref": "CLT · Art. 879",
    "area": "Trabalho",
    "q": "Tereza ajuizou reclamação trabalhista contra o seu exempregador, que foi julgada totalmente procedente, com a concessão de 10% de honorários advocatícios sucumbenciais. Transitado em julgado sem interposição de recurso, o juiz determinou que o calculista da Vara calculasse o valor da dívida. As partes verificaram as contas elaboradas, sem haver discordância. Ocorre que, dez dias depois, sem que o executado ainda tivesse sido citado para pagar a dívida, você, como advogado(a) de Tereza, revisitou os cálculos de liquidação da Contadoria e notou que, por falha involuntária, os honorários advocatícios sucumbenciais não haviam sido incluídos na conta, e que o prazo para impugnação da sentença de liquidação já havia transcorrido. Sobre os honorários advocatícios, considerando os fatos narrados e o que dispõe a CLT, assinale a afirmativa correta.",
    "alts": [
      "O advogado de Tereza perdeu o direito aos honorários.",
      "O causídico ainda poderá perseguir os honorários, mas deverá fazê-lo em ação própria.",
      "Os honorários poderão ser incluídos na conta, se houver concordância expressa do executado.",
      "Os honorários, por se tratar de erro material de cálculo, poderão ser incluídos na conta, mesmo após o prazo para impugnação."
    ],
    "certa": 3,
    "porque": "Erro material de cálculo na liquidação pode ser corrigido mesmo após o prazo de impugnação (CLT · Art. 879).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 77"
  },
  {
    "id": "real-fgv-oab41-q78",
    "leiId": "clt",
    "numero": "897",
    "ref": "CLT · Art. 897",
    "area": "Trabalho",
    "q": "Em sede de reclamação trabalhista, a decisão deferindo horas extras para o autor transitou em julgado. Após a liquidação de sentença e fixado o débito em R$ 10.000,00, a sociedade empresária que é ré foi intimada a pagar. Ocorre que, você, advogado(a) da sociedade empresária ré, entendeu que os valores estavam incorretos. Seu cliente teve um veículo penhorado para garantir a execução. Você apresentou embargos à execução tempestivamente, contestados pela parte contrária. O juiz julgou improcedente sua alegação e manteve o valor. Seu cliente lhe perguntou se haveria mais alguma medida para discutir o valor. Admitindo que você foi notificado da decisão na data de ontem e que ela não contém nenhum vício processual formal, assinale a opção que indica o recurso cabível.",
    "alts": [
      "Agravo de Instrumento.",
      "Agravo de Petição.",
      "Ordinário.",
      "Recurso de Revista."
    ],
    "certa": 1,
    "porque": "Da decisão em embargos à execução cabe agravo de petição (CLT · Art. 897).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 78"
  },
  {
    "id": "real-fgv-oab41-q79",
    "leiId": "clt",
    "numero": "895",
    "ref": "CLT · Art. 895",
    "area": "Trabalho",
    "q": "Pietro está sendo executado na Justiça do Trabalho e, em seu processo, o juiz acionou todas as ferramentas tecnológicas disponíveis para tentar apreender dinheiro ou bens, mas não teve sucesso. Como última e radical tentativa de coerção, o exequente requereu a suspensão do passaporte de Pietro, o que foi deferido pelo magistrado e cumprido. Inconformado, Pietro o contratou como advogado(a) e você impetrou habeas corpus para garantir o direito de locomoção do seu cliente, comprovando que ele adquiriu passagem aérea para uma viagem ao exterior, mas que estava impossibilitado de deixar o território nacional. Em decisão colegiada, o TRT negou, no mérito, o salvo conduto a Pietro, e, em razão disso, você pretende recorrer da decisão. Assinale a opção que indica a medida judicial correta que você deverá apresentar e para que órgão.",
    "alts": [
      "Recurso Ordinário para o TST.",
      "Agravo de Petição para o STJ.",
      "Recurso de Revista para o TST.",
      "Agravo de Instrumento para o TRT da Região."
    ],
    "certa": 0,
    "porque": "Da decisão do TRT em habeas corpus cabe recurso ordinário para o TST (CLT · Art. 895).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 79"
  },
  {
    "id": "real-fgv-oab41-q80",
    "leiId": "clt",
    "numero": "899",
    "ref": "CLT · Art. 899",
    "area": "Trabalho",
    "q": "Em determinada reclamação trabalhista, o recurso ordinário interposto pela ex-empregadora encontra-se pendente de julgamento e alcança todo o objeto da condenação. Para agilizar o procedimento, o reclamante iniciou a execução provisória do julgado, apresentando os cálculos de liquidação pertinentes, que foram submetidos à análise do adversário, da contadoria do juízo e, depois, homologados por serem reputados corretos. O juiz concedeu 48 horas para que a sociedade empresária depositasse a quantia nos autos, o que foi cumprido. Logo depois o exequente peticionou a liberação do valor homologado a seu favor. Diante desses fatos e do disposto na CLT, assinale a afirmativa correta.",
    "alts": [
      "Inviável a pretensão, porque a execução provisória fica limitada ao bloqueio ou à penhora.",
      "É possível a liberação, desde que o trabalhador assine um termo de compromisso garantindo que devolverá a quantia caso a decisão seja revertida pelo Tribunal.",
      "Tendo o crédito trabalhista natureza alimentar, o juiz poderá liberar o valor sem qualquer condição.",
      "Na Justiça do Trabalho, como regra, os recursos têm efeito suspensivo, de modo que não é possível a execução provisória, havendo evidente falha do juiz."
    ],
    "certa": 0,
    "porque": "Execução provisória trabalhista fica limitada à penhora, sem liberação do valor ao exequente (CLT · Art. 899).",
    "origem": "real",
    "fonte": "FGV · OAB 41º Exame · Questão 80"
  },
  {
    "id": "real-fgv-oab42-q1",
    "leiId": "estatuto-advocacia",
    "numero": "7",
    "ref": "EAOAB · Art. 7º",
    "area": "Processo",
    "q": "Determinada operação de combate à corrupção conduzida pela Polícia Federal reuniu elementos indicativos de autoria e materialidade da prática de crime por parte de Cláudio, advogado regularmente inscrito na Ordem dos Advogados do Brasil. Com base nesses elementos, a Justiça Federal expediu mandado de busca e apreensão, específico e pormenorizado, o qual foi cumprido, na presença de representante da OAB, no endereço residencial de Cláudio, o qual também lhe servia como local de trabalho. Foram apreendidos e periciados um notebook e dois aparelhos de telefone celular, todos contendo informações sobre diversos processos de clientes patrocinados por Cláudio. A respeito da validade jurídica da diligência realizada e da utilização das informações encontradas nas mídias apreendidas, assinale a afirmativa correta.",
    "alts": [
      "A medida cautelar decretada é inválida, uma vez que o Estatuto da Advocacia assegura a inviolabilidade absoluta do escritório ou local de trabalho do advogado, e, portanto, as informações encontradas sobre os clientes de Cláudio não podem ser utilizadas.",
      "A medida cautelar decretada é válida, porque não foi cumprida no escritório de Cláudio, mas na sua residência, porém as informações encontradas sobre os clientes de Cláudio estão protegidas de modo insuperável pelo Estatuto da Advocacia e, portanto, não podem ser utilizadas.",
      "A medida cautelar decretada é inválida, tendo em vista a inviolabilidade do escritório ou local de trabalho do advogado, mas as informações encontradas sobre os clientes de Cláudio podem ser utilizadas, caso esses clientes também figurem formalmente como investigados.",
      "A medida cautelar decretada é válida, e as informações encontradas sobre os clientes de Cláudio poderão ser utilizadas se esses clientes forem formalmente investigados como partícipes ou coautores pela prática do mesmo crime que deu causa à decretação da medida."
    ],
    "certa": 3,
    "porque": "Busca em local de trabalho do advogado exige mandado específico e representante da OAB; dados de clientes só servem se investigados pelo mesmo crime (EAOAB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 1"
  },
  {
    "id": "real-fgv-oab42-q2",
    "leiId": "estatuto-advocacia",
    "numero": "32",
    "ref": "EAOAB · Art. 32",
    "area": "Processo",
    "q": "O advogado Antônio Carlos ajuizou, em favor de sua cliente Celina, lide manifestamente temerária em face de João. A esse respeito, à luz do Estatuto da Advocacia e da OAB, assinale a afirmativa correta.",
    "alts": [
      "A responsabilidade de Antônio Carlos e Celina será solidária, independentemente do intuito de lesar João, parte contrária.",
      "Não há responsabilidade solidária entre Celina e Antônio Carlos se comprovado que não estavam coligados nos seus intuitos.",
      "Celina poderá ser responsabilizada se comprovada a violação do dever de cuidado, ao constar como parte autora no processo, ainda que não esteja coligada com seu advogado.",
      "Caso comprovado que Celina não sabia do conteúdo temerário da lide, Antônio Carlos não poderá ser civilmente responsável de forma isolada, porque a responsabilização do advogado exige participação dolosa de Celina."
    ],
    "certa": 1,
    "porque": "Sem coligação de intuitos, não há responsabilidade solidária entre cliente e advogado na lide temerária (EAOAB · Art. 32).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 2"
  },
  {
    "id": "real-fgv-oab42-q3",
    "leiId": "estatuto-advocacia",
    "numero": "28",
    "ref": "EAOAB · Art. 28",
    "area": "Processo",
    "q": "Roberto Silva, advogado e sócio fundador da sociedade de advogados Silva e Souza Advogados Associados, foi eleito para o cargo de Prefeito do Município Ômega. Embora feliz e motivado com o mandato que lhe foi confiado pela população, Roberto Silva não gostaria de se retirar da sociedade de advogados por ele fundada. Considerando o Estatuto da Advocacia e da OAB, assinale a afirmativa que descreve corretamente a situação societária e a eventual atuação de Roberto Silva como advogado após assumir o cargo de Prefeito de Ômega:",
    "alts": [
      "É impositiva a exclusão de Roberto Silva da sociedade de advogados Silva e Souza Advogados Associados, dada a incompatibilidade do cargo de Prefeito Municipal com a advocacia.",
      "O exercício do mandato de Prefeito de Ômega impede apenas que Roberto Silva advogue contra a Fazenda Pública que o remunera, no caso o Município Ômega, não havendo óbice para que continue integrando a sociedade de advogados e atuando em causas diversas.",
      "O exercício do mandato de Prefeito de Ômega é incompatível com a advocacia, mas, por si só, não excluirá Roberto Silva da sociedade de advogados Silva e Souza Advogados Associados, a qual poderá continuar explorando o nome e a imagem do seu fundador em benefício da sociedade.",
      "Embora incompatível com a advocacia, o exercício do cargo de Prefeito de Ômega, por si só, não excluirá Roberto Silva da sociedade de advogados Silva e Souza Advogados Associados. Contudo, deve o fato ser averbado no registro da sociedade, bem como observada a incompatibilidade temporária."
    ],
    "certa": 3,
    "porque": "Prefeito é incompatível com a advocacia, mas não é excluído da sociedade; o fato se averba no registro (EAOAB · Art. 28).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 3"
  },
  {
    "id": "real-fgv-oab42-q4",
    "leiId": "estatuto-advocacia",
    "numero": "7",
    "ref": "EAOAB · Art. 7º",
    "area": "Processo",
    "q": "A advogada Nina exerce função na diretoria do Conselho Federal da OAB. Em virtude exclusivamente das funções desempenhadas na OAB, Nina toma conhecimento de certos fatos envolvendo seus colegas advogados João e Maria. Nina acaba de receber uma intimação para depor como testemunha em audiência de instrução e julgamento, referente a uma ação indenizatória, de cunho meramente patrimonial, sem envolver grave ameaça ao direito à vida e à honra, ajuizada por Maria em face de João, cujo objeto tem relação com mencionados fatos de que tomou conhecimento no exercício da citada função no Conselho Federal da OAB Considerando a situação hipotética, assinale a afirmativa correta.",
    "alts": [
      "Nina não deve depor sobre os fatos que soube, diante do sigilo profissional.",
      "Nina não poderá alegar sigilo profissional em razão da natureza das funções exercidas no Conselho Federal da OAB.",
      "Nina deverá relatar os fatos sobre os quais tomou conhecimento, pois se trata de ação indenizatória, de cunho meramente patrimonial.",
      "Nina tem o dever legal de permanecer em silêncio sobre os fatos indagados, salvo em circunstâncias excepcionais, tais como a defesa judicial de familiares e amigos íntimos."
    ],
    "certa": 0,
    "porque": "Advogado pode recusar-se a depor sobre fatos conhecidos em razão de sigilo profissional (EAOAB · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 4"
  },
  {
    "id": "real-fgv-oab42-q5",
    "leiId": "estatuto-advocacia",
    "numero": "30",
    "ref": "EAOAB · Art. 30",
    "area": "Processo",
    "q": "Roberto Gil, professor de Direito Administrativo da Universidade Federal do Estado Alfa, é casado com Maria Amélia, servidora do Ministério da Saúde há 35 anos. Maria Amélia contou a seu esposo que várias colegas do Ministério da Saúde estão ajuizando ações contra a União, em que postulam o recebimento de gratificações de atividade de combate e controle de endemias, e indagou a Roberto Gil se poderia assumir o patrocínio dessas causas como advogado. Com base no caso narrado, sobre as incompatibilidades e impedimentos ao exercício da advocacia, assinale a afirmativa correta.",
    "alts": [
      "O exercício da advocacia é incompatível com a de professor de Universidade Federal, não sendo possível a Roberto que atue no patrocínio de qualquer causa como advogado no Poder Judiciário.",
      "Roberto Gil não poderá assumir o patrocínio dessas causas, porque, sendo servidor da administração federal indireta, está impedido de exercer a advocacia contra a União, diante da vinculação existente entre a Universidade Federal e a União.",
      "Roberto Gil poderá assumir o patrocínio da causa apenas de sua esposa, pois, apesar de existir a regra de impedimento de exercício da advocacia contra a União por servidores da administração indireta federal, os membros da família estão incluídos no conceito de causa própria, o que autoriza a atuação em defesa de entes queridos.",
      "Embora, em regra, os servidores da administração indireta estejam impedidos de exercer advocacia contra a Fazenda Pública que os remunera ou à qual seja vinculada a entidade empregadora, Roberto Gil poderá assumir o patrocínio de causas contra a União, pois os docentes de cursos jurídicos não estão sujeitos a essa vedação."
    ],
    "certa": 3,
    "porque": "Docente de curso jurídico não está sujeito ao impedimento de advogar contra a Fazenda que o remunera (EAOAB · Art. 30).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 5"
  },
  {
    "id": "real-fgv-oab42-q6",
    "leiId": "estatuto-advocacia",
    "numero": "63",
    "ref": "EAOAB · Art. 63",
    "area": "Processo",
    "q": "José Fabiano, advogado recém-inscrito na OAB, com dois anos e seis meses de exercício da profissão, decidiu se candidatar para o cargo de Conselheiro Seccional da Ordem. Durante o procedimento de verificação da regularidade de sua candidatura, observou-se que ele havia sido condenado pela prática da infração disciplinar de abandonar a causa sem justo motivo ou antes de decorridos dez dias da comunicação da renúncia, tendo-lhe sido imposta sanção de censura, sem que tenha ocorrido, até o momento da eleição, sua reabilitação. Com base nessa situação hipotética e considerando as eleições da OAB, assinale a afirmativa correta.",
    "alts": [
      "José Fabiano somente poderá participar da eleição caso não haja outros candidatos dispostos a concorrer para o cargo, hipótese na qual as condições de elegibilidade são flexibilizadas para que a posição não fique vaga.",
      "José Fabiano não poderá participar da eleição corrente, porque ainda não completou o prazo de três anos de efetivo exercício profissional da advocacia e por ter sido apenado com sanção disciplinar, sem que tenha sucedido reabilitação.",
      "José Fabiano poderá participar da eleição e concorrer ao cargo de Conselheiro Seccional da OAB, porque exerce a profissão de advogado há mais de um ano e foi condenado por infração disciplinar leve, para a qual está prevista apenas a pena de censura.",
      "José Fabiano não poderá participar da eleição corrente e de futuras, porque, uma vez apenado com sanção disciplinar, o advogado não mais poderá recuperar sua condição de elegibilidade, estando impedido, indefinidamente, de se candidatar a cargos na OAB."
    ],
    "certa": 1,
    "porque": "Conselheiro seccional exige três anos de exercício e ausência de sanção disciplinar sem reabilitação (EAOAB · Art. 63).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 6"
  },
  {
    "id": "real-fgv-oab42-q7",
    "leiId": "estatuto-advocacia",
    "numero": "5",
    "ref": "EAOAB · Art. 5º",
    "area": "Processo",
    "q": "A sociedade empresária Alfa contratou o advogado João Carlos para propor ação de repetição de indébito tributário contra a Fazenda Nacional. Foi outorgado mandato específico para a referida demanda e celebrado o respectivo contrato de honorários. No decorrer da prestação dos serviços, devido ao grande conhecimento de João Carlos em outras áreas do direito, bem como à sua pronta disponibilidade, os responsáveis pela Alfa passaram a consultá-lo informalmente sobre diversos assuntos da empresa, inclusive adotando medidas e tomando decisões a partir das orientações verbais prestadas. Seis meses após o início dessas consultas, a empresa Alfa e João Carlos formalizaram outro contrato de honorários advocatícios, com efeitos prospectivos, desta feita para a prestação da atividade consultiva em curso. Acerca da atuação profissional de João Carlos durante o período anterior à formalização do contrato de honorários, assinale a afirmativa correta.",
    "alts": [
      "Não há como reconhecer as atividades prestadas por João Carlos no período anterior à formalização do contrato de honorários, pois a atuação do advogado, salvo em situações urgentes, exige a prova do mandato.",
      "A outorga de mandato para as atividades de consultoria jurídica é prescindível, porém a falta de formalização dos serviços prestados, por meio de contrato de honorários, torna o período anterior insuscetível de reconhecimento.",
      "As atividades prestadas por João Carlos no período podem ser reconhecidas, uma vez que a consultoria jurídica independe de outorga de mandato ou formalização por contrato de honorários, sendo desinfluente o modo pelo qual foram prestados os serviços.",
      "O não reconhecimento das atividades prestadas por João Carlos no período anterior à formalização do contrato de honorários decorre do fato de que a atuação se deu de forma verbal, de tal modo que, se a atuação tivesse se dado por escrito, as atividades prestadas poderiam ser reconhecidas."
    ],
    "certa": 2,
    "porque": "Consultoria jurídica independe de mandato ou contrato de honorários formalizado (EAOAB · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 7"
  },
  {
    "id": "real-fgv-oab42-q8",
    "leiId": "estatuto-advocacia",
    "numero": "13",
    "ref": "EAOAB · Art. 13",
    "area": "Processo",
    "q": "Rita, advogada regularmente inscrita na OAB, compareceu ao Detran para providenciar a transferência de um veículo que acabara de adquirir. Instada a apresentar seu documento de identificação civil, Rita apresentou sua carteira da OAB, a qual não foi aceita pelo funcionário da repartição, que afirmou ser imprescindível a apresentação da Carteira de identidade (Registro Geral) ou da Carteira Nacional de Habilitação (CNH). Com base no enunciado, a recusa do documento emitido pela OAB foi",
    "alts": [
      "ilegítima, uma vez que o documento emitido pela OAB constitui prova de identidade civil para todos os fins legais.",
      "correta, pois, à míngua de previsão legal, não poderia o funcionário do Detran admitir a carteira da OAB como documento de identificação civil.",
      "inválida, pois, embora não haja expressa previsão legal, a carteira da OAB tem sido admitida como documento válido de identificação civil pela prática consuetudinária.",
      "inadequada, porém não ilegal, uma vez que os documentos de identidade profissional do advogado estão previstos somente no Regulamento Geral da Advocacia, não sendo exigível que o funcionário do Detran conheça as normas internas da OAB."
    ],
    "certa": 0,
    "porque": "Carteira da OAB constitui prova de identidade civil para todos os fins legais (EAOAB · Art. 13).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 8"
  },
  {
    "id": "real-fgv-oab42-q11",
    "leiId": "constituicao-federal",
    "numero": "66",
    "ref": "CF/88 · Art. 66",
    "area": "Constitucional",
    "q": "No processo legislativo afeto ao projeto de Lei Complementar nº XXX e à proposta de Emenda Constitucional nº YYY, o Congresso Nacional aprovou a redação final de ambas. Como divulgado pela imprensa, auxiliares do Presidente da República entendiam que, tanto o projeto de Lei Complementar quanto a proposta de Emenda Constitucional melhor atenderiam aos seus objetivos se fossem suprimidos alguns dispositivos de ambos. Com essa convicção, sugeriram que o Presidente da República usasse do seu poder de veto, a fim de adequar os referidos textos àquilo que entendiam ser melhor para os interesses do país. Sobre o poder de veto do Poder Executivo, segundo o sistema jurídico constitucional brasileiro, assinale a afirmativa correta.",
    "alts": [
      "A Constituição da República não concede o poder de veto ao Chefe do Poder Executivo, por ser um instituto jurídico que desequilibraria a divisão de poderes.",
      "O Presidente da República pode vetar parte do projeto de Lei Complementar nº XXX, mas não têm poderes para fazer o mesmo em relação à proposta de Emenda Constitucional nº YYY.",
      "O poder de veto do Presidente da República se restringe às leis ordinárias, logo, não poderá vetar dispositivos do projeto de Lei Complementar nº XXX e da proposta de Emenda Constitucional nº YYY.",
      "Os dispositivos pertencentes ao projeto de Lei Complementar nº XXX e à proposta de Emenda Constitucional nº YYY podem ser vetados, conforme as competências concedidas àquele que detém a Chefia do Poder Executivo."
    ],
    "certa": 1,
    "porque": "Presidente pode vetar parte de projeto de lei complementar, mas não proposta de emenda constitucional (CF/88 · Art. 66).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 11"
  },
  {
    "id": "real-fgv-oab42-q12",
    "leiId": "constituicao-federal",
    "numero": "103-B",
    "ref": "CF/88 · Art. 103-B",
    "area": "Constitucional",
    "q": "O Conselho Nacional de Justiça (CNJ) recebeu expediente relacionado à atuação de João, Juiz de Direito do Estado Delta. De acordo com a narrativa, em sede cautelar, no âmbito de processo penal, João proferiu decisão judicial que violou a ordem constitucional, pois teria condenado uma pessoa sem que ela e seu advogado tivessem participado da colheita da prova. A referida manifestação solicitava, então, que o ato judicial praticado pelo magistrado fosse devidamente revisto pelo CNJ. À luz dessa narrativa, segundo a Constituição da República, assinale a opção que indica, corretamente, o entendimento a ser adotado pelo CNJ em relação à almejada revisão do ato judicial praticado.",
    "alts": [
      "O CNJ é parte da estrutura do Poder Judiciário, mas não está constitucionalmente autorizado a rever ou desconstituir a decisão judicial em tela.",
      "A matéria deve ser analisada pelo CNJ que, por ser órgão do Poder Judiciário, terá plenos poderes para desconstituir a decisão judicial em tela.",
      "O CNJ, por ser órgão de controle externo diretamente vinculado ao Ministério da Justiça, não poderá exercer controle da atividade jurisdicional.",
      "O CNJ não faz parte da estrutura do Poder Judiciário e, apesar dos seus poderes jurisdicionais atípicos, não está autorizado a desconstituir a decisão judicial."
    ],
    "certa": 0,
    "porque": "CNJ integra o Judiciário, mas não pode rever ou desconstituir decisão judicial (CF/88 · Art. 103-B).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 12"
  },
  {
    "id": "real-fgv-oab42-q13",
    "leiId": "constituicao-federal",
    "numero": "60",
    "ref": "CF/88 · Art. 60",
    "area": "Constitucional",
    "q": "Algumas lideranças partidárias do Congresso Nacional têm considerado inadequadas as políticas públicas adotadas por diversos Estados, as quais, para essas lideranças, não se compatibilizavam com as iniciativas adotadas pela União. Por esta razão, informaram que pretendem propor uma emenda à Constituição da República, segundo a qual qualquer deliberação legislativa estadual pode vir a ser anulada pelo Congresso Nacional, enquanto qualquer ato emanado por governadores pode vir a ser revisto pelo Presidente da República. Sobre a hipótese, segundo a ordem jurídica vigente no Brasil, assinale a afirmativa correta.",
    "alts": [
      "O Congresso Nacional, investido na função de poder constituinte reformador, pode estabelecer essa alteração, por se tratar de proposição de emenda à Constituição.",
      "Os Estados-membros, por serem dotados de autonomia, podem ampliar seus poderes, inclusive o direito de secessão, mas não poderiam ter seus atuais poderes restringidos.",
      "O sistema constitucional prevê a subordinação dos poderes dos Estados-membros aos poderes da União, o que torna desnecessária a emenda para atingir os objetivos pretendidos.",
      "Uma emenda constitucional com esse teor atacaria frontalmente o princípio federativo e, por violar cláusula pétrea, seria considerada incompatível com a Constituição da República."
    ],
    "certa": 3,
    "porque": "Anular atos estaduais e municipais por órgãos federais viola o princípio federativo, cláusula pétrea (CF/88 · Art. 60).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 13"
  },
  {
    "id": "real-fgv-oab42-q14",
    "leiId": "constituicao-federal",
    "numero": "34",
    "ref": "CF/88 · Art. 34",
    "area": "Constitucional",
    "q": "O governador do Estado Alfa determinou, de forma deliberada, que Alfa deixasse de realizar os depósitos para pagamento de dívida fundada que possui com a União. Alertado sobre possíveis consequências jurídico-políticas passíveis de recaírem sobre o Estado Alfa, após dois anos de suspensão dos pagamentos, decidiu consultar o Procurador-Geral do Estado sobre a repercussão que tal situação poderia causar. Sobre a hipótese apresentada, segundo o sistema jurídicoconstitucional brasileiro, assinale a opção que apresenta, corretamente, o parecer do Procurador-Geral do Estado.",
    "alts": [
      "O Presidente da República poderá decretar a intervenção federal no Estado Alfa, sendo necessária a apreciação a posteriori do Congresso Nacional.",
      "O Estado Alfa, em razão de sua condição de ente autônomo da República Federativa do Brasil, não se sujeita à intervenção por parte da União.",
      "O Presidente da República somente poderá decretar intervenção federal no Estado Alfa após decisão judicial por parte do Supremo Tribunal Federal.",
      "O Presidente da República poderá decretar intervenção federal no Estado Alfa, a ser executada pelo Congresso Nacional, diretamente ou por meio da autoridade que indicar."
    ],
    "certa": 0,
    "porque": "Não pagar dívida fundada com a União autoriza intervenção federal, com apreciação posterior do Congresso (CF/88 · Art. 34).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 14"
  },
  {
    "id": "real-fgv-oab42-q15",
    "leiId": "constituicao-federal",
    "numero": "27",
    "ref": "CF/88 · Art. 27",
    "area": "Constitucional",
    "q": "O Presidente da Assembleia Legislativa do Estado Alfa, almejando que fosse respeitada a igualdade jurídica entre parlamentares estaduais e federais e considerando a autonomia dos distintos entes federativos, tencionava levar à votação do plenário da Casa Legislativa o projeto de lei que fixa o subsídio dos Deputados Estaduais em valor idêntico ao dos Deputados Federais. Com esse objetivo, consultou você, como procurador(a) jurídico(a) da Assembleia Legislativa, a respeito da compatibilidade do projeto de lei com a Constituição da República. Com base na situação descrita e no sistema jurídico-constitucional brasileiro de 1988, assinale a opção que apresenta, corretamente, sua resposta.",
    "alts": [
      "A CRFB/88 estabelece que deve haver igualdade jurídica de tratamento entre os parlamentares, sendo assim, o projeto de lei atende aos ditames constitucionais ao igualar o subsídio dos Deputados Estaduais ao dos Deputados Federais.",
      "O Presidente da Assembleia Legislativa do Estado Alfa pode levar à votação o projeto de lei, entretanto, por se tratar de matéria constitucional, subsídios de parlamentares, há a necessidade de que o projeto seja aprovado por três quintos dos votos em dois turnos de votação.",
      "A CRFB/88 estabelece a paridade de subsídios entre Deputados Estaduais e Senadores, pois os últimos são os representantes dos Estados-membros no Congresso Nacional, havendo, portanto, necessidade de se alterar o projeto de lei.",
      "O projeto de lei não está em harmonia com a CRFB/88, pois o subsídio dos Deputados Estaduais está limitado ao máximo de 75% do subsídio estabelecido para os Deputados Federais."
    ],
    "certa": 3,
    "porque": "Subsídio de deputado estadual é limitado a 75% do subsídio do deputado federal (CF/88 · Art. 27).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 15"
  },
  {
    "id": "real-fgv-oab42-q16",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Renato Carlos, renomado pianista, foi convidado para se apresentar em um grande evento musical internacional sediado no Brasil. Ao tentar se inscrever no evento, foi informado de que era obrigatório estar inscrito em uma ordem dos músicos para poder se apresentar publicamente no país. Surpreendido com a informação, procurou você, como advogado(a), e solicitou que fosse analisada a compatibilidade da exigência com o sistema jurídico-constitucional brasileiro. Em relação à exigência, assinale a opção que indica, corretamente, a orientação dada.",
    "alts": [
      "É válida, pois se harmoniza com o poder regulamentar das entidades de classe, regra a ser observada no exercício profissional no Brasil.",
      "Viola a ordem constitucional, pois a liberdade profissional é um direito com alto grau de amplitude, sendo vedado ao legislador estabelecer condições para o seu exercício.",
      "Está de acordo com a Constituição da República, pois visa zelar pelo regular exercício da profissão de músico no país, garantindo maior qualidade no desempenho profissional.",
      "Encontra-se em desacordo com a Constituição da República, pois, além de não proteger interesse público relevante, viola o princípio da liberdade de expressão artística."
    ],
    "certa": 3,
    "porque": "Exigir inscrição em ordem de músicos para apresentação pública viola a liberdade de expressão artística (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 16"
  },
  {
    "id": "real-fgv-oab42-q20",
    "leiId": "codigo-eleitoral",
    "numero": "7",
    "ref": "Código Eleitoral · Art. 7º",
    "area": "Constitucional",
    "q": "Pedro, com 40 anos de idade, por razões ideológicas, decidiu não mais votar nas eleições para o provimento de cargos dos Poderes Executivo e Legislativo dos distintos níveis da Federação. Após repetir esse procedimento em três eleições consecutivas, compareceu ao cartório eleitoral e solicitou uma certidão de quitação eleitoral para que pudesse requerer a emissão do seu passaporte. Para sua surpresa, foi informado que sua inscrição fora cancelada, o que, ao seu ver, o impediria de obter o passaporte. Irresignado com a situação descrita, Pedro consultou você, como advogado(a), a respeito da juridicidade desse procedimento. Assinale a opção que apresenta a informação correta.",
    "alts": [
      "A obtenção do passaporte instrumentaliza o direito de ir e vir, o que não é influenciado pelo exercício do direito de voto.",
      "O exercício da objeção de consciência, como a realizada por ele, é amparado pela legislação eleitoral, sendo uma forma de exercício dos direitos políticos, logo o cancelamento foi ilícito.",
      "A inscrição eleitoral instrumentaliza o direito de votar, que não pode ser obstado pela prática de ilícitos eleitorais, o que configuraria sanção política, logo não poderia ter sido cancelada.",
      "O cancelamento é correto, caso ele não tenha pagado a multa ou apresentado justificativa no prazo previsto na legislação, a contar da última eleição a que deveria ter comparecido."
    ],
    "certa": 3,
    "porque": "Não votar em três eleições consecutivas sem pagar multa ou justificar cancela a inscrição eleitoral (Código Eleitoral · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 20"
  },
  {
    "id": "real-fgv-oab42-q23",
    "leiId": "constituicao-federal",
    "numero": "163-A",
    "ref": "CF/88 · Art. 163-A",
    "area": "Administrativo",
    "q": "O Prefeito e a Câmara de Vereadores de Alfa, município com cem mil habitantes, situado no interior do Estado Beta, pretendem modernizar a administração pública municipal. Assim, iniciaram um programa de ampliação da transparência da gestão fiscal, que prevê a implantação de mecanismos previstos na Constituição Federal de 1988 e na Lei de Responsabilidade Fiscal, objetivando dar maior efetividade ao princípio da transparência fiscal. Sobre a hipótese formulada, assinale a afirmativa correta.",
    "alts": [
      "As contas apresentadas pelo Prefeito devem ficar disponíveis, durante todo o exercício, apenas no órgão técnico responsável pela sua elaboração, para consulta e apreciação pelos cidadãos e instituições da sociedade.",
      "A realização de audiências públicas durante os processos de elaboração e discussão dos planos, da lei de diretrizes orçamentárias e dos orçamentos não pode ser aplicada ao Município Alfa, mas tão somente às esferas estadual ou federal.",
      "O Município Alfa está obrigado a disponibilizar em meio eletrônico de amplo acesso público suas informações e seus dados contábeis, orçamentários e fiscais de acordo com uma periodicidade, um formato e um sistema estabelecidos pelo órgão central de contabilidade da União.",
      "A prestação de contas do Prefeito deve ter ampla divulgação, mas o respectivo parecer prévio do Tribunal de Contas do Estado Beta sobre tais contas é apenas enviado à Câmara de Vereadores para que estas possam ser julgadas, não podendo ser veiculado em meios eletrônicos de acesso público."
    ],
    "certa": 2,
    "porque": "Município deve disponibilizar dados contábeis, orçamentários e fiscais em meio eletrônico, no formato do órgão central da União (CF/88 · Art. 163-A).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 23"
  },
  {
    "id": "real-fgv-oab42-q26",
    "leiId": "ctn",
    "numero": "111",
    "ref": "CTN · Art. 111",
    "area": "Tributário",
    "q": "João, pessoa com deficiência física, com base na Lei nº XXX do Estado Alfa que isenta as pessoas com tal deficiência do pagamento do Imposto sobre Propriedade de Veículo Automotor (IPVA), requereu à Secretaria da Fazenda do Estado Alfa a extensão da aplicação da norma isentiva para a Taxa Anual de Licenciamento Veicular do seu automóvel. Ele usou como argumento o fato de que aquela isenção visa resguardar o mínimo existencial e a capacidade contributiva das pessoas com deficiência. Entretanto, o pedido foi indeferido administrativamente. Irresignado, consultou você, como advogado(a), sobre a conduta a ser adotada. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "João, somente após realizar o depósito prévio em dinheiro, terá seu recurso admitido e poderá recorrer para a segunda instância administrativa.",
      "Tal taxa, como espécie de tributo contraprestacional, não pode ser objeto de isenção, sob pena de prejudicar a realização dos serviços específicos e divisíveis que ela financia.",
      "A legislação tributária que outorga isenção deve ser interpretada literalmente, não sendo extensível a isenção prevista em lei para o IPVA à Taxa Anual de Licenciamento Veicular não prevista na referida lei.",
      "João poderá ajuizar ação declaratória de inexistência de relação jurídico-tributária, uma vez que as isenções podem ser interpretadas extensivamente e sua condição de pessoa com deficiência é comprovável por laudo médico e perícia judicial."
    ],
    "certa": 2,
    "porque": "Isenção tributária se interpreta literalmente e não se estende a tributo não previsto na lei (CTN · Art. 111).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 26"
  },
  {
    "id": "real-fgv-oab42-q27",
    "leiId": "ctn",
    "numero": "173",
    "ref": "CTN · Art. 173",
    "area": "Tributário",
    "q": "A sociedade empresária ABC Ltda. teve um auto de infração lavrado contra si pelo Fisco federal, em junho de 2021, lançando de ofício valores de tributo federal não declarados, nem pagos, referentes a fatos geradores ocorridos em junho de 2017. A sociedade empresária impugnou o auto dentro do prazo, apontando a existência de vício formal, o que foi reconhecido pelo Fisco federal, que anulou tal lançamento em junho de 2022. Diante desse cenário e à luz do texto expresso do Código Tributário Nacional, assinale a afirmativa correta.",
    "alts": [
      "O Fisco poderá efetuar novo lançamento, contando-se o prazo decadencial de 5 anos da data em que se tornou definitiva a decisão que anulou, por vício formal, o lançamento anteriormente efetuado.",
      "O Fisco poderá efetuar novo lançamento, contando-se o prazo decadencial de 5 anos a partir de 1º/1/2023, primeiro dia do exercício seguinte àquele em que o novo lançamento poderia ter sido efetuado.",
      "O Fisco não poderá efetuar novo lançamento, pois o prazo decadencial de 5 anos se consumou em 1º/1/2023, 5 anos após o primeiro dia do exercício seguinte àquele em que o lançamento original poderia ter sido efetuado.",
      "O Fisco não poderá efetuar novo lançamento, pois o prazo decadencial de 5 anos se consumou em junho de 2022, 5 anos após a ocorrência dos fatos geradores objetos do lançamento original que foi anulado."
    ],
    "certa": 0,
    "porque": "Anulado lançamento por vício formal, novo lançamento pode ser feito em cinco anos da decisão definitiva (CTN · Art. 173).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 27"
  },
  {
    "id": "real-fgv-oab42-q28",
    "leiId": "ctn",
    "numero": "22",
    "ref": "CTN · Art. 22",
    "area": "Tributário",
    "q": "Certa carga foi abandonada no Porto de Santos (SP) pela sociedade empresária Importação 100% Ltda. Em razão disso, passado o prazo previsto e obedecidas as formalidades da legislação tributária, foi aplicada pela Secretaria Especial da Receita Federal do Brasil (SERFB) a pena de perdimento de mercadoria importada por abandono. José, participando de leilão da SERFB, logra êxito em arrematar a carga abandonada. Sobre a arrematação de mercadorias abandonadas em leilão promovido pela SERFB, à luz do Código Tributário Nacional, assinale a afirmativa correta.",
    "alts": [
      "José é considerado contribuinte do Imposto de Importação em relação às mercadorias abandonadas que arrematou.",
      "José será considerado responsável tributário pelo Imposto de Importação devido, juntamente com a Importação 100% Ltda.",
      "A base de cálculo do Imposto de Importação em leilão promovido pela SERFB será o valor de mercado que tais bens alcançariam.",
      "José, por ser pessoa física, não poderia arrematar bens oriundos da aplicação de pena de perdimento de mercadoria importada por abandono."
    ],
    "certa": 0,
    "porque": "Arrematante de mercadoria abandonada é contribuinte do imposto de importação (CTN · Art. 22).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 28"
  },
  {
    "id": "real-fgv-oab42-q29",
    "leiId": "constituicao-federal",
    "numero": "150",
    "ref": "CF/88 · Art. 150",
    "area": "Tributário",
    "q": "Uma lei municipal do Município Alfa concedia isenção do IPTU a determinado segmento econômico. Contudo, em razão de dificuldades financeiras municipais, tal isenção foi revogada por nova lei, publicada em 20/2/2024, que estabelecia a produção de seus efeitos a partir de 1º/6/2024. A sociedade empresária ABC Ltda., que deixaria de ser beneficiada, questionou você, como advogado(a), para saber se tal lei revogadora não feriria as garantias tributárias constitucionais desse segmento. Diante desse cenário, assinale a opção que apresenta, corretamente, sua orientação.",
    "alts": [
      "Seria necessária a alteração na Lei Orgânica do Município para revogar a isenção que favorecia a sociedade ABC Ltda.",
      "Por configurar cláusula pétrea, a isenção que favorecia a sociedade ABC Ltda. não poderia ser revogada, nem mesmo por emenda constitucional.",
      "A isenção que favorecia a sociedade ABC Ltda. poderia ser revogada, mas os efeitos da lei revogadora somente poderiam ser produzidos a partir de 1º/1/2025.",
      "A isenção que favorecia a sociedade ABC Ltda. não poderia ser revogada por mera lei municipal, mas apenas por Emenda Constitucional, por ser prevista como garantia tributária constitucional."
    ],
    "certa": 2,
    "porque": "Revogação de isenção de IPTU só produz efeitos no exercício seguinte, pela anterioridade anual (CF/88 · Art. 150).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 29"
  },
  {
    "id": "real-fgv-oab42-q30",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Administrativo",
    "q": "O Município Alfa editou lei, aplicável após sua entrada em vigor, sem caráter retroativo, devidamente regulamentada por decreto, dispondo sobre o número máximo de pavimentos em edificações situadas em determinadas ruas à beira-mar, em bairros da cidade especificados. Cuida-se, pois, de restrição geral, que atinge um número indeterminado de particulares proprietários de imóveis, nos termos indicados pelas normas municipais. Gustavo, em decorrência da aludida determinação ter afetado sua propriedade, procurou você, como advogado(a), para ser informado sobre a modalidade de intervenção praticada pelo Estado. Assinale a opção que indica, corretamente, sua resposta.",
    "alts": [
      "Trata-se de servidão administrativa, embasada no regular emprego do poder hierárquico, diante da supremacia do interesse público sobre o privado.",
      "Trata-se de limitação administrativa, embasada no regular emprego do poder de polícia, haja vista que visa condicionar o exercício do direito de propriedade ao cumprimento de sua função social.",
      "Trata-se de requisição administrativa, embasada no regular emprego do poder disciplinar, haja vista que visa disciplinar e compatibilizar o direito de propriedade ao cumprimento de sua função social.",
      "Trata-se de desapropriação indireta, embasada no emprego do poder regulamentar, haja vista que reduziu parcialmente o direito de propriedade, diante da supremacia do interesse público sobre o privado."
    ],
    "certa": 1,
    "porque": "Limitar pavimentos por lei geral é limitação administrativa fundada na função social da propriedade (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 30"
  },
  {
    "id": "real-fgv-oab42-q31",
    "leiId": "processo-adm",
    "numero": "55",
    "ref": "Lei 9.784/1999 · Art. 55",
    "area": "Administrativo",
    "q": "João Silva, servidor público federal estável, ao assumir cargo efetivo com atribuições atinentes ao controle interno da Administração, constatou que, nos últimos dez anos, foram proferidos numerosos atos administrativos que ensejaram efeitos favoráveis a destinatários de boa-fé. Esses atos continham vícios de legalidade, sendo certo que, em muitos deles, o vício era de forma. Você foi contratado(a) como advogado(a) de Pedro, particular que figura como interessado em um determinado processo administrativo analisado por João Silva. À luz do disposto na Lei nº 9.784/99, assinale a opção que, corretamente, materializa a essência da consultoria jurídica que você, como advogado(a), apresentou a seu cliente Pedro.",
    "alts": [
      "A eventual anulação dos atos administrativos viciados não precisa de motivação diante dos vícios verificados.",
      "Os atos administrativos viciados podem ser revogados, desde que respeitados os direitos adquiridos dos respectivos beneficiários.",
      "Os vícios de forma, caso se evidencie que não irão acarretar lesão ao interesse público nem prejuízo a terceiros, são passíveis de convalidação.",
      "Nos processos analisados por João Silva, os atos administrativos viciados poderão ser invalidados a qualquer tempo, pois não há prazo para o exercício do direito da Administração de anulá-los."
    ],
    "certa": 2,
    "porque": "Vício de forma sem lesão ao interesse público nem prejuízo a terceiros pode ser convalidado (Lei 9.784/1999 · Art. 55).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 31"
  },
  {
    "id": "real-fgv-oab42-q34",
    "leiId": "licitacoes",
    "numero": "121",
    "ref": "Lei 14.133/2021 · Art. 121",
    "area": "Administrativo",
    "q": "Após o devido procedimento licitatório, foi formalizado com a sociedade empresária Esperta determinado contrato de prestação de serviços contínuos com dedicação exclusiva de mão de obra, sendo certo que, no curso do contrato, a contratada, ou seja, a sociedade Esperta, inadimpliu com diversos encargos previdenciários e trabalhistas, decorrentes da aludida avença. Em razão disso, a Administração contratante consultou a respectiva assessoria jurídica para dirimir as dúvidas atinentes à responsabilização do Poder Público e/ou as condutas que poderiam ser adotadas na situação descrita, à luz do disposto na Lei nº 14.133/2021. Assinale a opção que apresenta a informação correta a ser prestada pela assessoria jurídica.",
    "alts": [
      "Somente a Administração Pública será objetivamente responsável pelos encargos trabalhistas e previdenciários resultantes da mencionada inexecução do contrato.",
      "Com relação aos encargos previdenciários, a responsabilização da Administração é subsidiária, desde que comprovada a falha na fiscalização do cumprimento das obrigações do contratado.",
      "A fiscalização por parte da Administração contratante exime o contratado de responsabilidade, tanto com relação aos encargos trabalhistas quanto no que concerne aos previdenciários.",
      "A Administração contratante, mediante disposição em edital ou em contrato, poderá, em caso de inadimplemento, efetuar diretamente o pagamento das verbas trabalhistas, que serão deduzidas do pagamento devido ao contratado."
    ],
    "certa": 3,
    "porque": "Administração pode pagar diretamente verbas trabalhistas inadimplidas pela contratada e deduzir do valor devido (Lei 14.133/2021 · Art. 121).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 34"
  },
  {
    "id": "real-fgv-oab42-q37",
    "leiId": "codigo-civil",
    "numero": "187",
    "ref": "CC · Art. 187",
    "area": "Civil",
    "q": "Miguel Tavares vendeu um imóvel para Margarida Pinto localizado na comarca de Caxias do Sul, RS. Ficou avençado que a imissão da posse ocorreria na celebração da escritura pública, e o pagamento seria feito em 48 prestações. Após o pagamento de 38 prestações, a compradora, em virtude de desemprego, passou a não ter condições financeiras para a quitação das prestações, fato que foi imediatamente comunicado ao vendedor. Diante da inadimplência, Miguel contratou uma sociedade empresária, conferindo expressamente amplos poderes para a cobrança. A sociedade empresária entrou em contato com a compradora dezenas de vezes por dia cobrando a dívida. O teor do contato era a cobrança, tendo sido emitidas centenas de recados e mensagens por cerca de 45 dias, em horários diferentes, inclusive, pela madrugada. Além disso, a sociedade empresária publicou dezenas de comunicados em redes sociais com alcance na região de Caxias do Sul, informando a todos a inadimplência da compradora, que era marcada em todas as publicações. Diante da situação hipotética narrada, com base no ordenamento jurídico brasileiro, assinale a afirmativa correta.",
    "alts": [
      "A atitude da sociedade empresária é válida, visto que age em nome da vendedora, no exercício regular de seu direito.",
      "Por ser terceira interposta, a conduta da sociedade empresária é considerada ato lícito, não conduzindo à responsabilidade civil.",
      "O eventual ato ilícito cometido pela sociedade empresária só atinge a vendedora se for demonstrado o dolo omissivo de sua conduta.",
      "A conduta da sociedade empresária, que age em nome da vendedora, excede manifestamente os limites impostos pelo seu fim econômico ou social, pela boa-fé ou pelos bons costumes, caracterizando ato ilícito."
    ],
    "certa": 3,
    "porque": "Cobrança vexatória e excessiva excede os limites da boa-fé e dos bons costumes, caracterizando ato ilícito (CC · Art. 187).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 37"
  },
  {
    "id": "real-fgv-oab42-q38",
    "leiId": "inquilinato",
    "numero": "46",
    "ref": "Lei do Inquilinato · Art. 46",
    "area": "Civil",
    "q": "Mariana e Manuela celebraram contrato escrito de locação de imóvel urbano para fim residencial, pelo prazo de 30 meses. Decorrido o prazo previsto no contrato, Manuela, locatária, permaneceu no imóvel, e Mariana, locadora, periodicamente recebe e dá quitação dos aluguéis recebidos. Sobre a situação de Mariana, passados três meses do prazo fixado no contrato, assinale a afirmativa correta.",
    "alts": [
      "Está sujeita ao direito potestativo de renovação de Manuela, que poderá renovar por mais 30 meses o contrato.",
      "Tem a possibilidade de exercer denúncia vazia, garantindo à Manuela, pelo menos, o prazo de 30 dias para a desocupação do imóvel.",
      "Não tem a faculdade de exercer denúncia vazia pois, em razão do prazo contratado inicialmente, somente caberá denúncia cheia.",
      "Deverá renegociar as cláusulas contratuais com Manuela, e estabelecer um novo prazo, por não haver presunção de prorrogação contratual para o caso."
    ],
    "certa": 1,
    "porque": "Locação residencial escrita de 30 meses prorrogada por prazo indeterminado admite denúncia vazia com 30 dias para desocupação (Lei do Inquilinato · Art. 46).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 38"
  },
  {
    "id": "real-fgv-oab42-q39",
    "leiId": "codigo-civil",
    "numero": "1593",
    "ref": "CC · Art. 1593",
    "area": "Civil",
    "q": "Priscila e Lucas tiveram filhos muito cedo. Com 20 anos, Priscila teve Hugo, com Pedro. Com 19 anos, Lucas teve Vitória, com Larissa. Priscila e Lucas começaram a namorar quando seus filhos ainda eram bebês e se casaram tempos depois. Após vinte anos de casamento, sempre morando com os filhos, decidiram se divorciar. Durante todo esse tempo, Priscila cuidou de Vitória como se fosse mãe dela, contribuindo, inclusive, com as despesas da menina. Lucas, por sua vez, nunca teve paciência com as crianças e não desenvolveu com Hugo um relacionamento próximo, apesar de viverem na mesma casa. Os gastos específicos do menino sempre foram custeados por Priscila e por Pedro. Sobre os fatos narrados, segundo o ordenamento jurídico brasileiro, assinale a afirmativa correta.",
    "alts": [
      "Por terem Priscila e Lucas criado as crianças, como um casal, sob o mesmo teto, fica automaticamente configurada a multiparentalidade.",
      "Por ter sempre morado com Lucas, Hugo pode buscar o reconhecimento do vínculo de parentalidade socioafetiva com ele, o que extinguiria o vínculo jurídico entre Hugo e Pedro.",
      "Por ter Priscila criado Vitória como se fossem mãe e filha, é possível o reconhecimento do vínculo de parentalidade socioafetiva, com o consentimento de Vitória e sem prejuízo, necessariamente, do vínculo de Vitória com Larissa.",
      "Por ser conhecida a mãe biológica de Vitória, não é possível a configuração de parentalidade socioafetiva com Priscila, assim como, por ser conhecido o pai biológico de Hugo, não é possível a configuração de parentalidade socioafetiva com Lucas."
    ],
    "certa": 2,
    "porque": "Parentesco pode ter outra origem: criação como mãe e filha permite reconhecer parentalidade socioafetiva (CC · Art. 1593).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 39"
  },
  {
    "id": "real-fgv-oab42-q40",
    "leiId": "codigo-civil",
    "numero": "283",
    "ref": "CC · Art. 283",
    "area": "Civil",
    "q": "Ivan, André e Caio celebraram negócio jurídico pelo qual se obrigaram a entregar um veículo da marca M a Bruna. Na data avençada para o cumprimento da obrigação, Ivan deu à Bruna um carro da marca M de sua propriedade. Sobre a situação hipotética apresentada, assinale a afirmativa correta.",
    "alts": [
      "Bruna pode exigir de André e de Caio as suas respectivas cotaspartes na dívida.",
      "Ivan pode cobrar de André e de Caio, em dinheiro, as respectivas cotas-partes no débito.",
      "André e Caio permanecem coobrigados perante Bruna pela parte que lhes cabe na dívida.",
      "Tanto André como Caio permanecem responsáveis pela entrega de um carro, agora perante Ivan."
    ],
    "certa": 1,
    "porque": "Devedor solidário que paga a dívida pode cobrar dos demais as respectivas cotas-partes em dinheiro (CC · Art. 283).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 40"
  },
  {
    "id": "real-fgv-oab42-q41",
    "leiId": "codigo-civil",
    "numero": "1410",
    "ref": "CC · Art. 1410",
    "area": "Civil",
    "q": "Maria, idosa de 75 anos, mãe de três filhos, decidiu contratar você, como advogado(a), para estruturar seu planejamento sucessório. A intenção de Maria era a de realizar a transferência antecipada da propriedade de um de seus imóveis (cujo valor representa 40% de seu patrimônio) para seu filho mais velho. No entanto, ela pretendia reservar para si o direito de permanecer no bem para usá-lo e explorá-lo economicamente, até a sua morte. Em razão disso, você propôs que ela fizesse uma doação com reserva de usufruto, por escritura pública, com cláusula que colocava o bem na parte disponível de seu patrimônio, seguida de um registro no Cartório de Registro de Imóveis, o que foi feito por Maria. Poucos anos depois, Maria faleceu. Diante da situação jurídica posta, assinale a afirmativa correta.",
    "alts": [
      "A doação deve ser declarada nula, porque caracteriza-se como inoficiosa.",
      "O herdeiro donatário é obrigado, em colação, a conferir o valor da doação para igualar as legítimas.",
      "Os três filhos de Maria herdam, via sucessão legítima, o seu direito de usufruto sobre o bem imóvel.",
      "O usufruto é extinto, consolidando-se a propriedade plena ao donatário com o cancelamento do registro."
    ],
    "certa": 3,
    "porque": "Morte do usufrutuário extingue o usufruto e consolida a propriedade plena no donatário (CC · Art. 1410).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 41"
  },
  {
    "id": "real-fgv-oab42-q42",
    "leiId": "codigo-civil",
    "numero": "1301",
    "ref": "CC · Art. 1301",
    "area": "Civil",
    "q": "Brás Cubas procurou você, como advogado(a), relatando ser possuidor e proprietário do imóvel situado à Rua Machado de Assis, nº XX, Centro, no Município Alpha, há mais de 50 anos, preservando, desde as suas origens até o presente, as mesmas características, sem que houvesse por parte da vizinhança qualquer reclamação ou denúncia, sobretudo no que tange à disposição das janelas, já que se encontram dentro dos limites legais. Segundo relato de Brás, sua vizinha, Virgília, no último mês, iniciou obra de expansão de sua casa, com abertura de uma janela no limite divisório com seu terreno e uma chaminé no telhado. Em consonância com o Código Civil brasileiro, assinale a opção que apresenta, corretamente, sua orientação sobre o caso apresentado.",
    "alts": [
      "As janelas cuja visão não incida sobre a linha divisória, bem como as perpendiculares, não poderão ser abertas a menos de um metro e meio.",
      "A conduta de Virgília é válida e eficaz, porque não existe norma legal que impeça a abertura de janelas ou a construção de muro na linha divisória de imóveis.",
      "O proprietário pode, no lapso de ano e dia após a conclusão da obra, exigir que se desfaça janela que fora construída em desacordo com a legislação vigente.",
      "A construção da chaminé deve ser impedida devido à função social da propriedade, positivada no Código Civil brasileiro e tutelada pelo direito dos confinantes."
    ],
    "certa": 2,
    "porque": "Janela aberta em desacordo com a lei pode ser desfeita a pedido do vizinho em ano e dia da conclusão da obra (CC · Art. 1301).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 42"
  },
  {
    "id": "real-fgv-oab42-q44",
    "leiId": "eca",
    "numero": "8",
    "ref": "ECA · Art. 8º",
    "area": "Infância",
    "q": "Roberta, 35 anos, descobriu que estava grávida e ficou muito preocupada, já que possui parcos recursos financeiros e acredita que não será uma boa mãe. Essa angústia desencadeou graves problemas que precisam ser tratados por meio de sessões com psicólogo(a). Diante da falta de recursos financeiros para custear o profissional, Roberta lhe procura para obter orientação jurídica. De acordo com o Estatuto da Criança e do Adolescente (ECA), assinale a orientação correta para o caso.",
    "alts": [
      "Roberta não possui direito a assistência psicológica, por inexistir previsão legal.",
      "O ECA garante o direito de assistência psicológica apenas no período pós-natal, caso se verifique que o estado puerperal pode prejudicar o desenvolvimento da criança.",
      "Roberta tem direito a assistência psicológica durante a gestação, no período pré e pós-natal, inclusive como forma de prevenir ou minorar as consequências do estado puerperal, sendo essa incumbência do poder público.",
      "De acordo com o ECA, o poder público deve proporcionar assistência psicológica a Roberta enquanto estiver gestante. No período pós-natal, como a criança estará fora de qualquer risco, o poder público não terá a obrigação de prestar assistência psicológica."
    ],
    "certa": 2,
    "porque": "Gestante tem direito a assistência psicológica no pré e pós-natal, a cargo do poder público (ECA · Art. 8º).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 44"
  },
  {
    "id": "real-fgv-oab42-q45",
    "leiId": "cdc",
    "numero": "10",
    "ref": "CDC · Art. 10",
    "area": "Consumidor",
    "q": "A sociedade empresária Óleo Essencial de Barreto Ltda. fabrica, há cinquenta anos, o produto que originou o nome empresarial, criado pelo fundador da indústria e amplamente utilizado pelo público como item pessoal para várias utilidades, sobretudo como pós-banho. Recentemente, ao concluir uma pesquisa científica, um químico da fábrica levou ao conhecimento da diretoria o fato de que o uso do produto Óleo Essencial de Barreto pode causar queimaduras graves em um certo grupo de pessoas, caso seja associado a um novo tipo de protetor solar, cujo uso vem crescendo no país. Sobre o caso narrado, assinale a afirmativa correta.",
    "alts": [
      "Cabe à Óleo Essencial de Barreto Ltda. cessar, imediatamente, a fabricação do produto.",
      "Deve a autoridade administrativa, de ofício, proibir, imediatamente, a fabricação do produto.",
      "Cabe à Óleo Essencial de Barreto Ltda. comunicar, imediatamente, o risco descoberto às autoridades competentes e aos consumidores.",
      "Por se tratar de um produto disponibilizado no mercado há mais de cinquenta anos, a Óleo Essencial de Barreto Ltda. não precisa tomar qualquer providência quanto ao risco descoberto."
    ],
    "certa": 2,
    "porque": "Risco descoberto após a colocação do produto no mercado deve ser comunicado de imediato a autoridades e consumidores (CDC · Art. 10).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 45"
  },
  {
    "id": "real-fgv-oab42-q46",
    "leiId": "cdc",
    "numero": "35",
    "ref": "CDC · Art. 35",
    "area": "Consumidor",
    "q": "A sociedade empresária XYZ Fábrica e Comercialização Digital S.A., por meio do site de um representante empresarial autônomo, vende os bens informáticos que fabrica. Gláucia, estudante universitária, em 23 de junho de 2024, realizou a compra na internet de um desktop e dois monitores. Os produtos seriam destinados aos seus estudos e ao estágio na modalidade home office, que começaria em 1º de julho. Até a presente data os produtos não chegaram. A sociedade empresária informou que não os possui em estoque, e a fábrica encontra-se com carência de matéria-prima. Sobre a hipótese apresentada, com base no Código de Defesa do Consumidor, assinale a afirmativa correta.",
    "alts": [
      "Gláucia deve esperar 30 dias além do prazo inicial para, então, exigir a substituição ou a devolução do valor pago.",
      "Gláucia pode desistir da compra e solicitar a devolução integral do valor pago, uma vez que o produto não foi entregue dentro do prazo.",
      "Gláucia deve esperar até que a fábrica normalize o fornecimento de matéria-prima, uma vez que a falta de insumos é uma causa legítima para o atraso.",
      "Diante da situação e da ausência de matéria-prima, a sociedade empresária XYZ Fábrica e Comercialização Digital S.A. não responde solidariamente pelos atos do representante autônomo."
    ],
    "certa": 1,
    "porque": "Produto não entregue no prazo permite desistir da compra e reaver integralmente o valor pago (CDC · Art. 35).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 46"
  },
  {
    "id": "real-fgv-oab42-q47",
    "leiId": "codigo-civil",
    "numero": "966",
    "ref": "CC · Art. 966",
    "area": "Empresarial",
    "q": "O Código Civil, ao tratar da caracterização do empresário, afasta desse instituto as pessoas naturais que exercem profissão intelectual, de natureza científica, literária ou artística. Todavia, o Código Civil admitiu a possibilidade de essas pessoas virem a ser reputadas empresárias e, como tal, sujeitarem-se à inscrição na Junta Comercial. Assinale a opção que apresenta a condição para que isso ocorra.",
    "alts": [
      "O exercício da profissão intelectual deve congregar emprego habitual de mão de obra e insumos.",
      "A pessoa natural deve exercer atividade econômica com o concurso de auxiliares ou colaboradores.",
      "O exercício da profissão, de natureza científica, literária ou artística, deve constituir elemento de empresa.",
      "A pessoa natural deve optar pelo Simples Nacional e ser enquadrada como Microempreendedor Individual."
    ],
    "certa": 2,
    "porque": "Profissional intelectual só é empresário se o exercício da profissão constituir elemento de empresa (CC · Art. 966).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 47"
  },
  {
    "id": "real-fgv-oab42-q48",
    "leiId": "codigo-civil",
    "numero": "1033",
    "ref": "CC · Art. 1033",
    "area": "Empresarial",
    "q": "F. Beltrão, G. Carneiro e S. Moreira decidiram constituir uma sociedade do tipo simples de prazo indeterminado, que entrou em atividade na data da assinatura do contrato, levado a registro na semana seguinte, no Registro Civil de Pessoas Jurídicas. Assinale a opção que indica a hipótese de dissolução de pleno direito dessa sociedade.",
    "alts": [
      "A deliberação dos sócios, por maioria absoluta do capital.",
      "O esgotamento da exploração do objeto social ou verificada a sua inexequibilidade.",
      "O falecimento de qualquer dos sócios, independentemente de optarem pela dissolução.",
      "A existência de apenas um sócio, não reconstituída a pluralidade em até 180 (cento e oitenta) dias."
    ],
    "certa": 0,
    "porque": "Sociedade simples por prazo indeterminado dissolve-se por deliberação da maioria absoluta do capital (CC · Art. 1033).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 48"
  },
  {
    "id": "real-fgv-oab42-q49",
    "leiId": "propriedade-industrial",
    "numero": "130",
    "ref": "Lei 9.279/1996 · Art. 130",
    "area": "Empresarial",
    "q": "Maura Chalé, sócia administradora da sociedade Produtora de Laticínios Santana do Manhuaçu Ltda., procura você, como advogado(a), informando que a sociedade é titular da marca de produto Chalé e deseja saber quais os direitos assegurados por lei ao titular de marca de produto. Sobre a hipótese narrada, com base na legislação, assinale a afirmativa correta.",
    "alts": [
      "A sociedade pode licenciar o uso da marca de produto Chalé e zelar pela sua integridade material ou reputação.",
      "A sociedade pode impedir que empresários utilizem sinais distintivos que lhes são próprios, juntamente com a marca, na sua promoção e comercialização.",
      "A sociedade pode proibir que fabricantes de acessórios utilizem a marca para indicar a destinação do produto, ainda que obedecidas as práticas leais de concorrência.",
      "A sociedade pode vetar a citação da marca em discurso, obra científica ou literária, com ou sem conotação comercial, independentemente de prejuízo ao caráter distintivo."
    ],
    "certa": 0,
    "porque": "Titular de marca pode licenciar seu uso e zelar por sua integridade material e reputação (Lei 9.279/1996 · Art. 130).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 49"
  },
  {
    "id": "real-fgv-oab42-q50",
    "leiId": "falencias",
    "numero": "6-A",
    "ref": "Lei 11.101/2005 · Art. 6º-A",
    "area": "Empresarial",
    "q": "A sociedade empresária Drogaria Ponto dos Volantes Ltda. requereu recuperação judicial e teve deferido o processamento, sendo que ambos os eventos ocorreram no ano de 2021. Nos exercícios sociais de 2021, 2022 e 2023, a sociedade não distribuiu lucros aos sócios, embora eles tivessem sido auferidos em 2022 e 2023. O sócio minoritário Lucas Sobrado consulta você, como advogado(a), para saber sobre a legalidade da ausência de distribuição de lucros nos referidos exercícios sociais, informando que o plano de recuperação judicial foi aprovado em dezembro de 2022 e a concessão ocorreu em janeiro de 2023, mas o processo ainda não foi encerrado. Assinale a opção que apresenta, corretamente, seu parecer.",
    "alts": [
      "É vedada a distribuição de lucros pela sociedade aos sócios enquanto não for encerrada a recuperação judicial, de modo que não há ilegalidade por parte dela.",
      "A sociedade não poderia ter deixado de distribuir lucros nos exercícios sociais de 2022 e 2023, pois os lucros devem ser pagos aos sócios por ser direito essencial deles.",
      "É vedada a distribuição de lucros pela sociedade aos sócios enquanto não for realizado o pagamento aos credores sujeitos à recuperação judicial, de modo que não há ilegalidade por parte dela.",
      "A sociedade empresarial, até a aprovação do plano de recuperação judicial, estava impedida de distribuir lucros aos sócios, mas não há justificativa para o não pagamento no exercício de 2023."
    ],
    "certa": 3,
    "porque": "Até a aprovação do plano de recuperação judicial é vedado distribuir lucros aos sócios (Lei 11.101/2005 · Art. 6º-A).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 50"
  },
  {
    "id": "real-fgv-oab42-q51",
    "leiId": "cpc",
    "numero": "343",
    "ref": "CPC · Art. 343",
    "area": "Processo",
    "q": "Ana Carolina procurou você, como advogado(a), para elaborar sua defesa em demanda pelo procedimento comum movida por Eduardo perante Vara Cível com o objetivo de obter indenização em virtude de suposto inadimplemento de Ana Carolina, qual seja, ter entregado uma quantidade de soja menor do que a que fora acordada contratualmente. Nessa reunião, Ana Carolina relatou que a indenização não era devida, porque ela havia entregado a quantidade de soja prevista no contrato. Ana Carolina relatou ainda que, na realidade, Eduardo não tinha realizado o pagamento integral previsto em contrato. Sobre a demanda movida por Eduardo visando ao pagamento da quantia que lhe é devida, assinale a opção que apresenta a medida cabível que você, na condição de advogado(a) de Ana Carolina, indicou.",
    "alts": [
      "Ana Carolina terá que ajuizar uma nova demanda autônoma visando ao pagamento da quantia devida por Eduardo.",
      "Ana Carolina poderá apresentar reconvenção para cobrar a quantia que lhe é devida por Eduardo, sendo que essa medida deverá ser formulada na contestação.",
      "Ana Carolina poderá apresentar reconvenção para cobrar a quantia que lhe é devida por Eduardo, sendo que essa medida deverá ser formulada em petição apartada da contestação.",
      "Ana Carolina poderá formular pedido contraposto para cobrar a quantia que lhe é devida por Eduardo, sendo que essa medida deverá ser formulada em petição apartada da contestação."
    ],
    "certa": 1,
    "porque": "Réu pode reconvir para cobrar o que lhe é devido, formulando a reconvenção na própria contestação (CPC · Art. 343).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 51"
  },
  {
    "id": "real-fgv-oab42-q52",
    "leiId": "cpc",
    "numero": "447",
    "ref": "CPC · Art. 447",
    "area": "Processo",
    "q": "Neusa ajuizou ação condenatória em face de Marcelo. Em sua causa de pedir, a autora sustentou que o réu, conduzindo seu veículo de forma imprudente, avançou um sinal vermelho e colidiu contra o carro de Neusa, causando-lhe danos morais e materiais. Diante da necessidade de produção de prova oral, consistente em depoimento pessoal e prova testemunhal, o Juiz designou audiência de instrução e julgamento. As partes tempestivamente apresentaram suas testemunhas, que estavam nos respectivos veículos no momento da colisão. Neusa indicou Gabriel, seu filho de 17 anos. Por sua vez, Marcelo indicou João, seu amigo íntimo, e Regina, sua prima. Sobre o caso acima, segundo o ordenamento jurídico brasileiro, assinale a afirmativa correta.",
    "alts": [
      "Gabriel é incapaz de depor, por ser menor de 18 anos.",
      "João e Regina são testemunhas suspeitas, diante da amizade íntima e da relação de parentesco com Marcelo, respectivamente.",
      "Regina poderá depor como testemunha, não havendo impedimento referente à relação de parentesco que possui com Marcelo.",
      "O juiz poderá admitir o depoimento de João, ainda que amigo íntimo de Marcelo, caso em que será indispensável a prestação do compromisso de dizer a verdade."
    ],
    "certa": 2,
    "porque": "Prima da parte pode depor como testemunha, sem impedimento pelo parentesco colateral de quarto grau (CPC · Art. 447).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 52"
  },
  {
    "id": "real-fgv-oab42-q53",
    "leiId": "cpc",
    "numero": "520",
    "ref": "CPC · Art. 520",
    "area": "Processo",
    "q": "Gabriela adquiriu um pacote de viagens com a sociedade empresária VoaMais, mas não conseguiu embarcar pois, na última hora, houve o cancelamento de seu bilhete aéreo. Em consequência, Gabriela ajuizou ação indenizatória por danos morais e materiais em face de VoaMais. Foi proferida sentença de procedência do pedido, com a concessão da tutela provisória na sentença, condenando a ré ao pagamento de R$ 30.000,00 (trinta mil reais). Inconformada, a ré interpôs recurso de apelação. Gabriela, então, procurou você, na qualidade de advogado(a), com o objetivo de receber imediatamente o valor previsto na condenação, independentemente do julgamento da apelação interposta pela ré. Assinale a opção que apresenta, corretamente, sua orientação sobre o tema.",
    "alts": [
      "Ela não poderá iniciar o cumprimento da sentença antes do julgamento da apelação interposta, uma vez que o crédito não é de natureza alimentar, tampouco restou demonstrada situação de necessidade.",
      "Ela poderá iniciar o cumprimento da sentença, na modalidade definitiva, tendo em vista que a tutela provisória foi concedida na sentença.",
      "Ela poderá iniciar o cumprimento da sentença, na modalidade provisória, que correrá por sua iniciativa e responsabilidade, sendo certo que, no caso de reforma da sentença, o cumprimento fica sem efeito, liquidando-se eventuais prejuízos exclusivamente em ação autônoma.",
      "Ela poderá iniciar o cumprimento da sentença, na modalidade provisória, mas o levantamento de depósito em dinheiro dependerá, em regra, de caução idônea prestada nos próprios autos."
    ],
    "certa": 3,
    "porque": "Cumprimento provisório da sentença é possível, mas levantamento de dinheiro exige, em regra, caução idônea (CPC · Art. 520).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 53"
  },
  {
    "id": "real-fgv-oab42-q54",
    "leiId": "cpc",
    "numero": "86",
    "ref": "CPC · Art. 86",
    "area": "Processo",
    "q": "João propôs ação indenizatória em face da sociedade empresária Campo Bom, em causa própria. Foi proferida sentença condenando a ré quanto ao principal e, considerando sua sucumbência mínima, ao pagamento integral de honorários advocatícios de sucumbência. Sobre os honorários advocatícios arbitrados no caso, assinale a afirmativa correta.",
    "alts": [
      "Os honorários não são devidos nos casos em que o advogado atue em causa própria.",
      "Se um litigante sucumbir em parte mínima do pedido, o outro responderá, por inteiro, pelos honorários.",
      "Como arbitrados os honorários na sentença, não serão devidos novos honorários advocatícios no cumprimento de sentença.",
      "Os honorários podem ser arbitrados por equidade, apesar de o valor da condenação ser líquido, por se tratar de ação indenizatória."
    ],
    "certa": 1,
    "porque": "Quem sucumbe em parte mínima do pedido não paga honorários; o outro responde por inteiro (CPC · Art. 86).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 54"
  },
  {
    "id": "real-fgv-oab42-q55",
    "leiId": "cpc",
    "numero": "876",
    "ref": "CPC · Art. 876",
    "area": "Processo",
    "q": "Joana formulou requerimento de cumprimento de sentença em face de Regina. No curso de tal fase do processo, Joana obteve a penhora de um automóvel de propriedade de Regina, cujo valor de mercado é R$ 10.000,00 (dez mil reais) superior ao do montante exequendo, sendo nomeada depositária do bem. No atual momento processual, Joana deseja se tornar proprietária do automóvel de Regina. Por essa razão, requereu a adjudicação do bem ao juízo. Nesse caso, segundo o ordenamento jurídico brasileiro, assinale a afirmativa correta.",
    "alts": [
      "Assinado o auto de adjudicação pelo juiz, deverá ser expedida a carta de adjudicação e o mandado de imissão na posse.",
      "O pedido não poderá ser acolhido, diante da natureza residual da adjudicação em relação à alienação do bem, que é medida expropriatória preferencial.",
      "Desde que depositada a eventual diferença entre o valor do débito e o da avaliação do automóvel, que ficará à disposição de Regina, Joana poderá se tornar proprietária do automóvel.",
      "Como a alienação é a única forma de expropriação de bens admitida pelo Código de Processo Civil, caberá a Joana tentar a arrematação do bem em leilão eletrônico, tendo direito de preferência."
    ],
    "certa": 2,
    "porque": "Adjudicação de bem avaliado acima do débito exige depositar a diferença à disposição do executado (CPC · Art. 876).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 55"
  },
  {
    "id": "real-fgv-oab42-q56",
    "leiId": "cpc",
    "numero": "128",
    "ref": "CPC · Art. 128",
    "area": "Processo",
    "q": "Em uma tarde de domingo, voltando do shopping com seu namorado, Marisa se distraiu e colidiu contra a traseira do automóvel de Leandro. Assustada com a reação de Leandro, que saiu do carro aos gritos, Marisa foge. Leandro anotou a placa do carro e ajuizou uma ação indenizatória por danos materiais em face de Marisa, em razão dos prejuízos causados a seu automóvel. Considerando que Marisa contratou o seguro do veículo, denunciou a seguradora à lide. Acerca de tais fatos, assinale a afirmativa correta.",
    "alts": [
      "Marisa deve pedir a citação da seguradora até a decisão saneadora.",
      "Se a empresa seguradora contestar o pedido de Leandro, o processo prosseguirá tendo, na ação principal, em litisconsórcio, Marisa e a seguradora.",
      "Sendo julgado procedente o pedido de indenização por danos materiais, Leandro deve pedir o cumprimento de sentença somente contra Marisa.",
      "Sendo julgado procedente o pedido de indenização por danos materiais, mesmo apresentando contestação quanto ao mérito, a seguradora não será condenada em honorários de sucumbência."
    ],
    "certa": 1,
    "porque": "Seguradora denunciada à lide que contesta o pedido passa a litigar em litisconsórcio com o segurado (CPC · Art. 128).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 56"
  },
  {
    "id": "real-fgv-oab42-q57",
    "leiId": "codigo-penal",
    "numero": "7",
    "ref": "CP · Art. 7º",
    "area": "Penal",
    "q": "Maria, brasileira e residente no Brasil, resolveu viajar para o exterior e lá praticar o delito de embriaguez ao volante, que, embora típico no Brasil, no país onde seria praticado não é tipificado. Ao retornar ao Brasil, os fatos foram noticiados às autoridades competentes. Com base na hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "Maria está sujeita à extraterritorialidade da lei penal brasileira em razão da sua nacionalidade, podendo responder pelo ilícito praticado.",
      "Maria não poderá responder pelo fato, tendo em vista a inaplicabilidade da lei brasileira a fatos ocorridos fora dos limites territoriais do país.",
      "Maria não poderá responder pelo fato, tendo em vista que é necessário que a incriminação da conduta se verifique no local do fato e no Brasil, simultaneamente.",
      "Maria está sujeita à extraterritorialidade da lei penal brasileira, em razão de a lei em vigor no Estado de sua residência determinar o regime jurídico que lhe é aplicável."
    ],
    "certa": 2,
    "porque": "Extraterritorialidade por nacionalidade exige que o fato também seja crime no local onde praticado (CP · Art. 7º).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 57"
  },
  {
    "id": "real-fgv-oab42-q58",
    "leiId": "codigo-penal",
    "numero": "215-A",
    "ref": "CP · Art. 215-A",
    "area": "Penal",
    "q": "Ana Paula é repórter esportiva de uma emissora de televisão. Ao participar de uma reportagem ao vivo na mídia televisiva, um torcedor presente ao estádio, com intenção de satisfazer sua própria lascívia, a abraça à força, beijando-a no rosto. Ana Paula sente-se afrontada em sua liberdade sexual. Em razão do fato, ela procura você, como advogado(a), para saber como proceder. Assinale a afirmativa que apresenta corretamente sua orientação.",
    "alts": [
      "O fato constitui importunação sexual e se processa mediante ação penal pública incondicionada.",
      "O ato deve ser identificado como delito de injúria real e se processa mediante ação penal privada.",
      "O episódio equivale a estupro e se processa mediante ação penal pública condicionada à representação da ofendida.",
      "O caso tipifica posse sexual mediante fraude ou outro meio que dificulte ou impossibilite a livre manifestação de vontade da vítima e se processa mediante queixa."
    ],
    "certa": 0,
    "porque": "Beijar à força para satisfazer lascívia é importunação sexual, de ação penal pública incondicionada (CP · Art. 215-A).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 58"
  },
  {
    "id": "real-fgv-oab42-q59",
    "leiId": "codigo-penal",
    "numero": "21",
    "ref": "CP · Art. 21",
    "area": "Penal",
    "q": "Caio, muito atuante nas redes sociais, compartilhou vídeos e fotos pornográficos em um grupo de amigos. O material compartilhado continha imagens que teriam sido extraídas, ilegalmente, de computadores pessoais por terceiros, já tendo sido inclusive objeto de registros policiais por parte das vítimas. Uma das pessoas para as quais as imagens foram compartilhadas procura a polícia e relata a atitude de Caio. O Delegado indiciou Caio pela prática do crime descrito no Art. 218-C do CP, o qual prevê a figura penal do compartilhamento não autorizado de cena de sexo ou pornografia. Caio, surpreendido com a acusação, afirmou não ter conhecimento de que o fato por ele praticado seria criminoso. A tese defensiva correta, a partir da afirmação de Caio, é a ocorrência do erro",
    "alts": [
      "sobre a pessoa.",
      "de tipo permissivo.",
      "de proibição direto.",
      "de proibição indireto."
    ],
    "certa": 2,
    "porque": "Desconhecer que o compartilhamento era criminoso caracteriza erro de proibição direto (CP · Art. 21).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 59"
  },
  {
    "id": "real-fgv-oab42-q60",
    "leiId": "codigo-penal",
    "numero": "18",
    "ref": "CP · Art. 18",
    "area": "Penal",
    "q": "Alfredo, motorista da sociedade empresária Guardião Ltda., pessoa jurídica de direito privado que presta serviços de segurança, é subordinado ao gerente Marcos. No dia 10/3/2023, Marcos ordenou que Alfredo fizesse a escolta de um cliente. No trajeto de volta, Alfredo foi parado em uma blitz, ocasião em foi constatado que o veículo funcional que conduzia era proveniente de roubo. A despeito de não ter ciência do crime antecedente, até mesmo por não ser o responsável pelas compras da empregadora, Alfredo foi preso em flagrante por suposta prática do crime de receptação dolosa. Diante do exposto, assinale a opção que apresenta, corretamente, a tese de mérito que pode ser invocada em defesa de Alfredo.",
    "alts": [
      "A de exclusão da ilicitude, por exercício regular do direito.",
      "A de exclusão da ilicitude, por estrito cumprimento do dever legal.",
      "A de exclusão da tipicidade, por ausência de elemento subjetivo do tipo.",
      "A de exclusão da culpabilidade por inexigibilidade de conduta diversa, consistente na obediência hierárquica."
    ],
    "certa": 2,
    "porque": "Sem ciência da origem criminosa, falta o dolo da receptação e a conduta é atípica (CP · Art. 18).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 60"
  },
  {
    "id": "real-fgv-oab42-q61",
    "leiId": "codigo-penal",
    "numero": "31",
    "ref": "CP · Art. 31",
    "area": "Penal",
    "q": "Filisteu, empresário, contratou Mateus para matar seu concorrente, Lucas, mediante pagamento antecipado de R$ 50.000,00 (cinquenta mil reais). Portando arma de fogo municiada, Mateus se pôs em campana, levando consigo seu amigo, Antônio, que nada sabia sobre os fatos. Quando Lucas saiu de casa com seu filho no colo, Mateus não teve coragem de cumprir o acordado e abandonou o local sem que Lucas o avistasse. Diante dessa situação hipotética, assinale a afirmativa correta.",
    "alts": [
      "Filisteu não praticou fato penalmente típico.",
      "Filisteu e Mateus praticaram o crime de associação criminosa.",
      "Filisteu deve responder por tentativa de homicídio em coautoria.",
      "Filisteu deve responder por tentativa de homicídio, tendo a pena atenuada em razão do arrependimento posterior de Mateus."
    ],
    "certa": 0,
    "porque": "Ajuste para cometer crime, sem início de execução, não é fato penalmente típico (CP · Art. 31).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 61"
  },
  {
    "id": "real-fgv-oab42-q62",
    "leiId": "codigo-penal",
    "numero": "2",
    "ref": "CP · Art. 2º",
    "area": "Penal",
    "q": "Joelerson, foragido, com longa lista de antecedentes criminais, foi condenado ao cumprimento de uma pena privativa de liberdade de 24 anos de reclusão, mínima prevista para o delito que cometeu (extorsão mediante sequestro seguida de morte – Art. 159, § 3º, do Código Penal). No dia seguinte ao trânsito em julgado da condenação, entrou em vigor a Lei A, que reduziu a pena mínima para o delito referido, fixando-a em 20 (vinte) anos de reclusão. Após intensa reação midiática, a Lei B revogou a Lei A, restabelecendo o patamar sancionatório mínimo anteriormente previsto. No dia seguinte à entrada em vigor da Lei B, Joelerson foi capturado e iniciou o cumprimento da pena. Diante dessa situação hipotética, assinale a afirmativa correta.",
    "alts": [
      "Joelerson somente faria jus à redução da pena se a execução da condenação fosse iniciada antes da entrada em vigor da Lei A.",
      "Joelerson somente faria jus à redução da pena se a execução da condenação fosse iniciada antes da entrada em vigor da Lei B.",
      "Joelerson faz jus à redução da pena, independentemente do trânsito em julgado da sentença condenatória e da entrada em vigor da Lei B.",
      "Joelerson não faz jus à redução da pena, pois ambas as leis citadas entraram em vigor após o trânsito em julgado da sentença condenatória."
    ],
    "certa": 2,
    "porque": "Lei penal mais benéfica retroage mesmo após o trânsito em julgado e apesar de lei posterior mais grave (CP · Art. 2º).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 62"
  },
  {
    "id": "real-fgv-oab42-q63",
    "leiId": "cpp",
    "numero": "61",
    "ref": "CPP · Art. 61",
    "area": "Processo",
    "q": "Antônio e Rogério praticaram, em comunhão de ações e desígnios, um ilícito penal, e ambos foram condenados. Antônio e o Ministério Público interpuseram tempestivos recursos, ao passo que Rogério perdeu o prazo de recurso, porém constatou que havia prescrição da pretensão punitiva na modalidade retroativa, o que foi sustentado por sua defesa em contrarrazões recursais. Nesse caso, considerando os efeitos dos recursos, assinale a afirmativa correta.",
    "alts": [
      "O efeito devolutivo do recurso permite que o Juiz reconsidere a decisão recorrida.",
      "O efeito translativo do recurso permite a Rogério arguir a prescrição em suas contrarrazões.",
      "O efeito substitutivo do recurso permite que o Tribunal conheça toda a matéria impugnada.",
      "O efeito extensivo do recurso permite que Rogério aproveite qualquer decisão favorável a Antônio."
    ],
    "certa": 1,
    "porque": "Prescrição pode ser reconhecida em qualquer fase, inclusive arguida em contrarrazões por efeito translativo (CPP · Art. 61).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 63"
  },
  {
    "id": "real-fgv-oab42-q64",
    "leiId": "cpp",
    "numero": "311",
    "ref": "CPP · Art. 311",
    "area": "Processo",
    "q": "Em um inquérito policial, o Juiz decretou, de ofício, a prisão preventiva de Débora, sem que esta possuísse qualquer antecedente criminal, apontando como fundamento para a prisão a gravidade em abstrato do crime de homicídio culposo. Certo de que não houve a decretação anterior de medida cautelar diversa da prisão, assinale a opção que apresenta, corretamente, a alegação que você, como advogado(a) de Débora, deve apresentar.",
    "alts": [
      "O magistrado não pode decretar prisão preventiva de ofício, bem como não é cabível a decretação de prisão preventiva em delitos culposos.",
      "O magistrado pode, de ofício, decretrar prisão preventiva, e a gravidade em abstrato do crime é fundamento legítimo para a decretação de preventiva.",
      "O magistrado pode decretar prisão preventiva de ofício no inquérito e no processo, mas a gravidade em abstrato de um crime não é motivo legítimo para a decretação de preventiva.",
      "O magistrado não pode decretar prisão preventiva de ofício, mas a gravidade em abstrato de um crime é um motivo legítimo para a decretação da prisão preventiva mesmo quando o suspeito for primário."
    ],
    "certa": 0,
    "porque": "Juiz não decreta prisão preventiva de ofício, nem cabe preventiva em crime culposo (CPP · Art. 311).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 64"
  },
  {
    "id": "real-fgv-oab42-q65",
    "leiId": "cpp",
    "numero": "654",
    "ref": "CPP · Art. 654",
    "area": "Processo",
    "q": "Amanda impetra habeas corpus em favor de Telma, que foi presa preventivamente por decisão do Juiz de Primeiro Grau, sendo acusada da prática de crime hediondo. O habeas corpus foi impetrado com o argumento de excesso de prazo. O Tribunal concedeu a ordem de habeas corpus de ofício, fundamentado na incompetência do juiz que decretou a prisão. Sobre a hipótese narrada, assinale a afirmativa correta.",
    "alts": [
      "O Tribunal equivocou-se, uma vez que a incompetência do julgador não é fundamento para a concessão de habeas corpus.",
      "O Tribunal agiu de modo correto, uma vez que é possível a concessão de habeas corpus de ofício sempre que houver constrangimento ilegal.",
      "O Tribunal agiu de modo correto, pois a incompetência do Juízo é o único fundamento que admite a concessão da ordem de habeas corpus de ofício.",
      "O Tribunal equivocou-se, pois fica vinculado aos argumentos apontados pelo impetrante do habeas corpus, sendo inadmissível a concessão de habeas corpus de ofício."
    ],
    "certa": 1,
    "porque": "Tribunal pode conceder habeas corpus de ofício sempre que houver constrangimento ilegal (CPP · Art. 654).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 65"
  },
  {
    "id": "real-fgv-oab42-q66",
    "leiId": "cpp",
    "numero": "413",
    "ref": "CPP · Art. 413",
    "area": "Processo",
    "q": "Daniel foi denunciado pela prática do crime de instigação ao suicídio. Após a fase de instrução, o Juiz pronunciou o réu, afirmando ser Daniel totalmente culpado da prática do crime e que qualquer jurado teria a obrigação moral de reconhecer provada a materialidade e a autoria. Nessa hipótese, de acordo com nosso ordenamento jurídico, você, como advogado(a) de Daniel, afirma que a decisão de pronúncia é",
    "alts": [
      "ilegal, uma vez que houve excesso de linguagem.",
      "legal, porque observa o livre convencimento motivado do julgador.",
      "ilegal, uma vez que a pronúncia deveria ter sido decidida pelo Tribunal do Júri.",
      "legal, porque a restrição legal de excesso de linguagem aplicase apenas para o crime de homicídio."
    ],
    "certa": 0,
    "porque": "Pronúncia que afirma culpa total do réu é ilegal por excesso de linguagem (CPP · Art. 413).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 66"
  },
  {
    "id": "real-fgv-oab42-q67",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Penal",
    "q": "Policiais ingressaram no imóvel pertencente a Paulo, às 4 horas da manhã, em regular perseguição iniciada logo após a prática de um homicídio, a fim de prender Júnior (filho de Paulo) em flagrante delito. Ao ingressar no imóvel, os policiais capturaram Júnior e, em busca pessoal, localizaram o telefone celular do custodiado no bolso da calça. Além de prender Júnior em flagrante, a autoridade policial determinou o encaminhamento do telefone apreendido à perícia técnica, a fim de descobrir seu conteúdo. O laudo pericial indicou que nele havia conversas que confirmavam a pertinência de Júnior em associação criminosa. Assim, foi instaurado inquérito policial contra Júnior, para apurar o delito de associação criminosa. Nesse caso, assinale a opção que indica corretamente, a alegação que você, como advogado(a) de Júnior, deve apresentar.",
    "alts": [
      "A prisão em flagrante foi válida, porém esta não autoriza a apreensão do aparelho telefônico do flagranteado, o qual somente poderia ser apreendido por ordem judicial prévia e expressa.",
      "O ingresso em domicílio para prisão em flagrante não pode ocorrer no período noturno, havendo nulidade de todos os atos subsequentes ao ingresso dos policiais no domicílio de Paulo, invalidando, inclusive, a prisão em flagrante.",
      "O ingresso no interior da residência de terceiros depende de expedição de mandado de busca, havendo nulidade de todos os atos subsequentes ao ingresso dos policiais no domicílio de Paulo, invalidando, inclusive, a prisão em flagrante.",
      "A prisão em flagrante foi válida, entretanto, a autoridade policial não poderia determinar a quebra de sigilo de dados dos telefones apreendidos, havendo nulidade da prova colhida a partir da perícia do aparelho e de todos os atos subsequentes."
    ],
    "certa": 3,
    "porque": "Quebra de sigilo de dados de celular apreendido exige autorização judicial; sem ela, a prova é nula (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 67"
  },
  {
    "id": "real-fgv-oab42-q68",
    "leiId": "cpp",
    "numero": "63",
    "ref": "CPP · Art. 63",
    "area": "Processo",
    "q": "Anderson, motorista da sociedade empresária X, dirigindo o veículo da sociedade empresária fora do horário comercial e acima da velocidade permitida, atropelou Lucas. Lucas ficou internado pelo período de dois meses. Anderson foi condenado com trânsito em julgado, no âmbito criminal. Lucas propõe ação civil ex delicto de execução contra a sociedade empresária X. Sobre essa ação civil ex delicto, você, na qualidade de advogado(a) da sociedade empresária X, afirmou, corretamente, que ela é parte",
    "alts": [
      "legítima uma vez que é responsável civil.",
      "legítima para figurar como ré, ainda que Anderson fosse absolvido criminalmente.",
      "ilegítima para ação civil ex delicto de execução, uma vez que não teve oportunidade de participar da ação penal originária.",
      "ilegítima para ação civil ex delicto, seja de conhecimento ou de execução, que somente pode ser proposta contra o autor do crime."
    ],
    "certa": 2,
    "porque": "Execução civil da sentença penal condenatória só alcança quem foi condenado, não terceiro estranho à ação penal (CPP · Art. 63).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 68"
  },
  {
    "id": "real-fgv-oab42-q69",
    "leiId": "previdencia",
    "numero": "16",
    "ref": "Lei 8.213/1991 · Art. 16",
    "area": "Previdenciário",
    "q": "Jorge, segurado obrigatório do Regime Geral de Previdência Social (RGPS), reside com sua mãe, Francisca, e sua filha, Helena, que é estudante e tem 19 anos. O emprego de Jorge é a principal fonte de renda da família e o único sustento da casa. Acontece que Jorge foi acometido de uma doença e veio a falecer. Por isso, as duas dependentes de Jorge ingressam com um pedido de pensão por morte no INSS. Sobre a hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "Somente Helena faz jus à pensão por morte.",
      "Helena faz jus à pensão por morte, sendo necessária a comprovação de dependência econômica.",
      "Helena e Francisca fazem jus à pensão por morte, independentemente da comprovação de dependência econômica.",
      "Somente Francisca faz jus à pensão por morte, sendo necessária a comprovação de dependência econômica."
    ],
    "certa": 0,
    "porque": "Filha de 19 anos é dependente de primeira classe e exclui a mãe do segurado da pensão por morte (Lei 8.213/1991 · Art. 16).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 69"
  },
  {
    "id": "real-fgv-oab42-q70",
    "leiId": "previdencia",
    "numero": "45",
    "ref": "Lei 8.213/1991 · Art. 45",
    "area": "Previdenciário",
    "q": "Antônio recebe aposentadoria por incapacidade permanente e, por necessitar da assistência permanente de outra pessoa, seu benefício foi acrescido de 25%. Em relação a esse acréscimo, assinale a afirmativa correta.",
    "alts": [
      "Será incorporado ao valor da pensão, com a morte do aposentado.",
      "Deverá ser recalculado, quando o benefício que lhe deu origem for reajustado.",
      "Não será devido, quando o valor da aposentadoria atingir o limite máximo legal.",
      "É devido ao segurado que recebe auxílio por incapacidade temporária e necessita da assistência permanente de outra pessoa."
    ],
    "certa": 1,
    "porque": "Acréscimo de 25% por assistência permanente é recalculado quando o benefício de origem é reajustado (Lei 8.213/1991 · Art. 45).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 70"
  },
  {
    "id": "real-fgv-oab42-q71",
    "leiId": "clt",
    "numero": "458",
    "ref": "CLT · Art. 458",
    "area": "Trabalho",
    "q": "Geraldo trabalha desde 2022 para uma sociedade empresária, atua na região metropolitana do Estado e recebe um salário fixo de R$ 4.000,00, sem qualquer desconto, exceto o imposto sobre a renda e o INSS. Além disso, desfruta de um pacote de benefícios que inclui auxílio-alimentação em forma de ticket, habitação num luxuoso apartamento, plano de saúde e auxílio-educação (compreendendo os valores relativos à matrícula, à mensalidade, à anuidade, aos livros e ao material didático). Geraldo consultou você, como advogado(a), para saber quais benefícios devem ter seu valor integrado à sua remuneração. Sobre a questão levantada por Geraldo, de acordo com os dados do enunciado e com o texto da CLT, assinale a afirmativa correta.",
    "alts": [
      "Apenas a educação integrará a remuneração.",
      "Apenas o valor do plano de saúde não integrará a remuneração.",
      "Apenas habitação, fornecida pelo trabalho, integrará a remuneração.",
      "Alimentação, habitação, plano de saúde e auxílio-educação integrarão a remuneração."
    ],
    "certa": 2,
    "porque": "Habitação fornecida pelo trabalho integra a remuneração; alimentação, saúde e educação, não (CLT · Art. 458).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 71"
  },
  {
    "id": "real-fgv-oab42-q72",
    "leiId": "clt",
    "numero": "2",
    "ref": "CLT · Art. 2º",
    "area": "Trabalho",
    "q": "Os irmãos Décio e Beatriz são empresários. Décio explora a atividade pesqueira, enquanto Beatriz tem duas lojas de calçados. Em 2023, a sociedade empresária de Décio teve uma reclamação trabalhista ajuizada por um operador de produção que inseriu, na petição inicial, a sociedade empresária de Beatriz, advogando existir grupo econômico, apenas em razão do parentesco entre Décio e Beatriz. Considerando esses fatos e o que dispõe a CLT, assinale a afirmativa correta.",
    "alts": [
      "O autor está correto, pois existe vínculo familiar entre Décio e Beatriz.",
      "Para se caracterizar grupo econômico somente é necessário haver identidade de sócios.",
      "Não há grupo econômico porque não há direção, controle ou administração de uma empresa sobre outra.",
      "O grupo econômico pode ser reconhecido pelo parentesco, mas apenas na fase executória da reclamação."
    ],
    "certa": 2,
    "porque": "Parentesco entre empresários, sem direção ou controle comum, não configura grupo econômico (CLT · Art. 2º).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 72"
  },
  {
    "id": "real-fgv-oab42-q73",
    "leiId": "clt",
    "numero": "11",
    "ref": "CLT · Art. 11",
    "area": "Trabalho",
    "q": "Em 2023, Denilson ajuizou reclamação trabalhista contra um supermercado alegando que lá trabalhou de 2004 a 2008 sem ter a CTPS assinada. Na reclamação, ele requereu a declaração do vínculo empregatício naquele período para fins de anotação na carteira profissional, pois precisaria desse interregno para conseguir sua aposentadoria no INSS. Em defesa, a sociedade empresária alegou prescrição, pois a ação foi ajuizada após o biênio constitucional. Considerando esses fatos e o que dispõe a CLT, assinale a afirmativa correta.",
    "alts": [
      "A sociedade empresária está equivocada, pois o prazo é de 30 anos, tal qual sucede com o FGTS.",
      "A prescrição se consolidou e poderia ser conhecida de ofício pelo Juiz, mesmo não havendo defesa.",
      "A sociedade empresária está correta, havendo prescrição porque a ação foi ajuizada mais de 2 anos após a ruptura.",
      "A sociedade empresária está incorreta, pois as ações que têm por objeto anotações para fins de prova junto à Previdência Social são imprescritíveis."
    ],
    "certa": 3,
    "porque": "Ação de anotação na CTPS para prova junto à Previdência Social é imprescritível (CLT · Art. 11).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 73"
  },
  {
    "id": "real-fgv-oab42-q74",
    "leiId": "clt",
    "numero": "130",
    "ref": "CLT · Art. 130",
    "area": "Trabalho",
    "q": "Leopoldo foi contratado, em 2020, por uma sociedade empresária de terceirização, como auxiliar de limpeza. Ele cumpre jornada em regime de tempo parcial de 22 horas semanais, conforme previsto e autorizado na norma coletiva da sua categoria. Após um ano de trabalho sem faltas injustificadas, é chegado o momento de Leopoldo fruir férias. Sobre a solicitação de Leopoldo, considerando o que dispõe a CLT, assinale a afirmativa correta.",
    "alts": [
      "Por ser empregado em regime de tempo parcial, ele não terá direito a férias remuneradas.",
      "Tal qual os demais empregados, ele terá direito a 30 dias de férias com adicional de 1/3.",
      "Ele somente terá direito a férias se isso estiver expressamente previsto na convenção coletiva de sua categoria.",
      "Por cumprir apenas a metade da jornada dos demais empregados, ele terá direito a 15 dias de férias com adicional de 1/3."
    ],
    "certa": 1,
    "porque": "Empregado em tempo parcial tem os mesmos 30 dias de férias com adicional de um terço (CLT · Art. 130).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 74"
  },
  {
    "id": "real-fgv-oab42-q75",
    "leiId": "clt",
    "numero": "4",
    "ref": "CLT · Art. 4º",
    "area": "Trabalho",
    "q": "Em sede de acordo coletivo, firmado em janeiro de 2024 e com vigência de dois anos, entre uma sociedade empresária e o sindicato da categoria profissional, constou cláusula determinando que o tempo de deslocamento dos empregados do portão até o interior da sociedade empresária, onde se situa o relógio de ponto, seria computado na jornada de trabalho. Isso porque o deslocamento é feito em transporte fornecido pela sociedade empresária e dura cerca de 20 minutos. Sobre a jornada, não consta mais nada na norma coletiva. A sociedade empresária, por liberalidade, mantém salas de recreação, biblioteca e uma capela. A utilização desses espaços antes e após o trabalho e durante os intervalos é facultada aos empregados. Em razão do ajuizamento de uma ação trabalhista por um exempregado, a sociedade empresária indagou a você, como advogado(a), se todos esses períodos, seja o de deslocamento, seja o tempo despendido nos espaços mencionados, deveriam integrar a jornada de trabalho. Acerca do tema, com base na CLT, assinale a afirmativa correta.",
    "alts": [
      "Todos os períodos não se computam na jornada de trabalho dos empregados.",
      "Apenas o tempo de utilização da capela deve ser computado na jornada, pois o Estado é laico.",
      "Apenas o período de deslocamento deve integrar a jornada por força da norma coletiva. Os demais períodos não são considerados tempo à disposição.",
      "O período de deslocamento assim como o período de utilização da biblioteca, voltado para o estudo, devem ser computados na jornada. Os demais períodos não são computados na jornada."
    ],
    "certa": 2,
    "porque": "Deslocamento computado por norma coletiva integra a jornada; tempo em espaços de recreação, não (CLT · Art. 4º).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 75"
  },
  {
    "id": "real-fgv-oab42-q76",
    "leiId": "cpc",
    "numero": "997",
    "ref": "CPC · Art. 997",
    "area": "Trabalho",
    "q": "Em sede de reclamação trabalhista você advoga para a parte autora. Dos três pedidos formulados, você sagrou-se vitorioso em dois, horas extras e equiparação salarial, sucumbindo apenas no pedido de integração da habitação. Atendendo a um desejo de seu cliente, optou-se por não recorrer, tendo o prazo recursal transcorrido integralmente. A ré, por sua vez e no seu prazo, apresentou recurso pertinente e, agora, o processo encontra-se com prazo para você contrarrazoar o recurso da ré. Ocorre que seu cliente mudou de opinião, já que o processo irá se alongar por conta do recurso da ré. Diante disso, indagou-lhe se caberia alguma medida processual para que fosse reexaminada a questão relativa à integração da habitação. Com base no enunciado e no entendimento consolidado do TST, assinale a afirmativa correta.",
    "alts": [
      "Caberá recurso adesivo.",
      "Caberá recurso ordinário.",
      "Caberá agravo de instrumento.",
      "Não há medida a ser adotada, transitando em julgado a decisão do pedido de integração da habitação."
    ],
    "certa": 0,
    "porque": "Quem não recorreu no prazo pode interpor recurso adesivo ao recurso da parte contrária (CPC · Art. 997).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 76"
  },
  {
    "id": "real-fgv-oab42-q77",
    "leiId": "clt",
    "numero": "790-B",
    "ref": "CLT · Art. 790-B",
    "area": "Trabalho",
    "q": "Em uma reclamação trabalhista requerendo a responsabilidade civil do empregador em razão de uma alegada doença profissional, o Juiz deferiu a realização de perícia, sendo que ambas as partes quesitaram e indicaram assistentes técnicos. No laudo, foi detectado que realmente houve a doença ocupacional. Com base nele, o Juiz julgou procedente o pedido. Sobre os honorários do perito e dos assistentes, considerando o entendimento consolidado do TST, assinale a afirmativa correta.",
    "alts": [
      "A empresa deverá arcar com os honorários do perito e do assistente técnico do autor.",
      "A Justiça arcará com os honorários do perito, e cada parte será responsável pelos honorários do seu assistente técnico.",
      "Cada parte arcará com metade do valor dos honorários do perito e integralmente com os honorários de seu assistente técnico.",
      "O réu será condenado a pagar os honorários do perito, porque sucumbiu no objeto da prova, e arcará com os honorários do assistente técnico por ele indicado."
    ],
    "certa": 3,
    "porque": "Honorários do perito são pagos por quem sucumbiu no objeto da perícia; cada parte paga seu assistente técnico (CLT · Art. 790-B).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 77"
  },
  {
    "id": "real-fgv-oab42-q78",
    "leiId": "clt",
    "numero": "855-B",
    "ref": "CLT · Art. 855-B",
    "area": "Trabalho",
    "q": "Foi protocolizada petição de homologação de acordo extrajudicial à 200ª Vara do Trabalho de Florianópolis. As partes envolvidas são Luísa, empregada doméstica, e José Pedro, seu ex-empregador. O valor apresentado para o acordo é de R$ 27.000,00 (vinte e sete mil reais), pagos em duas parcelas iguais e sucessivas, sendo mantidas as anotações na CTPS de Luísa. Empregada e empregador estão representados pelo mesmo advogado. Sobre esses fatos, segundo os termos da CLT, assinale a afirmativa correta.",
    "alts": [
      "Não é possível a homologação, porque as partes não podem ser representadas pelo mesmo advogado.",
      "Na homologação de acordo extrajudicial, os empregados precisam ser assistidos pelo advogado do seu sindicato de classe.",
      "Contanto que ambas as partes ratifiquem perante o Juiz o desejo de realizar a transação, o acordo deve ser homologado pelo Magistrado.",
      "Tratando-se de um procedimento especial de jurisdição voluntária, o Juiz não pode negar a homologação de acordo alegando vício formal."
    ],
    "certa": 0,
    "porque": "Homologação de acordo extrajudicial exige advogados distintos para empregado e empregador (CLT · Art. 855-B).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 78"
  },
  {
    "id": "real-fgv-oab42-q79",
    "leiId": "clt",
    "numero": "879",
    "ref": "CLT · Art. 879",
    "area": "Trabalho",
    "q": "Em 2024, o Juiz proferiu sentença ilíquida em reclamação trabalhista, na qual você advoga para o autor, que foi julgada procedente. O feito havia sido ajuizado no final do ano de 2022. O Juízo elaborou e tornou líquida a conta, tendo aberto um prazo para as partes se manifestarem. A parte ré silenciou-se e você apresentou sua impugnação, que não foi acolhida pelo Juiz. Ato contínuo, houve decisão homologatória da sentença de liquidação. As partes foram intimadas. A ré garantiu o juízo e apresentou embargos à execução. Você apresentou impugnação de credor e contraminuta aos embargos à execução apresentados pela ré. Diante desta circunstância, assinale a afirmativa correta.",
    "alts": [
      "Você deverá sustentar em contraminuta aos embargos à execução que a ré apenas poderia questionar a sentença de liquidação por meio dos embargos à penhora.",
      "Tendo em vista que sua impugnação à conta do juízo foi rejeitada, a matéria atinente à sua impugnação de credor deve ser diversa, não podendo ser renovada a discussão da impugnação à conta de liquidação.",
      "Na sua contraminuta, assim como na impugnação de credor, caberá apenas discutir a matéria relativa às razões pelas quais os valores apurados estariam incorretos, não havendo o que se arguir acerca da não impugnação da ré à conta de liquidação, por ser facultativa.",
      "Está preclusa a arguição de matérias que impugnam os cálculos homologados em sede de embargos à execução da ré, uma vez que a parte não apresentou impugnação aos cálculos no momento oportuno, cabendo ao advogado do autor formular essa alegação na contraminuta aos embargos da ré."
    ],
    "certa": 3,
    "porque": "Quem silencia na impugnação aos cálculos de liquidação perde a chance de discuti-los nos embargos à execução (CLT · Art. 879).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 79"
  },
  {
    "id": "real-fgv-oab42-q80",
    "leiId": "estatuto-idoso",
    "numero": "71",
    "ref": "Lei 10.741/2003 · Art. 71",
    "area": "Trabalho",
    "q": "As irmãs Alessandra, Antônia, Alba e Aline foram dispensadas de seus empregos em 2024, e cada qual contratou uma advogada de sua confiança para ajuizar reclamação trabalhista visando postular horas extras. Alessandra tem 58 anos de idade; Antônia, 65 anos de idade; Alba, 50 anos de idade; e Aline, 61 anos de idade. Considerando a norma de regência, assinale a opção que indica o(s) processo(s) que terá(ão) prioridade na tramitação.",
    "alts": [
      "O de Antônia, somente.",
      "Os de Antônia e Aline, somente.",
      "Os de Alessandra e Aline, somente.",
      "Os das quatro irmãs, em condições iguais."
    ],
    "certa": 1,
    "porque": "Processos de pessoas com 60 anos ou mais têm prioridade de tramitação (Lei 10.741/2003 · Art. 71).",
    "origem": "real",
    "fonte": "FGV · OAB 42º Exame · Questão 80"
  }
];
