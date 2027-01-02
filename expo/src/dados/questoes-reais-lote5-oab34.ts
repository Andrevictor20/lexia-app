// Questões REAIS de prova oficial pública — LOTE 5 (2027-01-02):
// FGV, Exame de Ordem Unificado OAB 34º (XXXIV, 20/02/2022),
// 1ª fase, Tipo 1 (Branca).
// Caderno e gabarito preliminar oficiais (s.oab.org.br), via
// notícias oficiais do Conselho Federal:
// gabarito preliminar e cadernos (20/02/2022)
// https://www.oab.org.br/noticia/59400/confira-o-gabarito-preliminar-da-1-fase-do-xxxiv-exame-de-ordem-unificado
// resultado definitivo da 1ª fase (21/03/2022)
// https://www.oab.org.br/noticia/59484/confira-o-resultado-definitivo-da-1-fase-do-xxxiv-exame-de-ordem-unificado
// caderno Tipo 1
// https://s.oab.org.br/arquivos/2022/02/64610b85-1721-477b-9078-21cb15f6740f.pdf
// gabarito preliminar
// https://s.oab.org.br/arquivos/2022/02/3e2cb64d-1537-4750-9b86-38455cd68bca.pdf
// comunicado de anulação da questão 63 do Tipo 1 (22/02/2022)
// https://s.oab.org.br/arquivos/2022/02/8aaa2771-ea4c-4335-9489-fb0b21743233.pdf
// resultado definitivo (após recursos) da prova objetiva
// https://s.oab.org.br/arquivos/2022/03/20ce9bc7-4e0b-4323-91d2-a9ef14320e10.pdf
// Hashes SHA-256 conferidos na coleta:
// caderno            2e5311a24124196d03e5379205deb54a1d9b5727bfb00e0ac443b9965e219ac5
// gabarito preliminar f297d854029f0b1c16951602b6dac74876a1f6f8e8ddb337e149580c46d90cb6
// comunicado q63     55ee4dffe704f8005c1efce295deeac0c504c0a71441461aad9aee49fb47ce0a
// Gabarito definitivo: a notícia do resultado definitivo
// (21/03/2022) e a lista oficial de editais e provas do XXXIV
// (examedeordem.oab.org.br) não trazem link de gabarito
// definitivo no s.oab.org.br; foi conferida cópia do documento
// oficial "GABARITOS DEFINITIVOS" do XXXIV
// (https://uploads-trilhante-sp.s3.sa-east-1.amazonaws.com/oab/oab-1-fase/provas-antigas/xxxiv/gabarito.pdf,
// SHA-256 dcd7b4da2e272a17c4938ce6d5bc1ace905d152bdca212ff14dbef9b4236c0ba),
// cujas letras do Tipo 1 são idênticas às do gabarito
// preliminar. A questão 63 consta como "C" nos dois gabaritos,
// mas foi anulada de ofício pelo comunicado oficial de
// 22/02/2022 acima, com pontuação a todos os examinandos;
// por isso ficou fora, como as demais anuladas dos lotes
// anteriores. "certa" é o índice da letra do gabarito
// definitivo (A=0, B=1, C=2, D=3).
// Examinadas 80; entraram 69 ligadas a artigo existente do
// pacote (31 leis). Fora: 1 anulada (questão 63), 2 de
// Filosofia (questões 9 e 10) e 8 sem artigo claro no pacote
// (questões 1 e 8: só Código de Ética e Disciplina/Provimento
// sem âncora no EAOAB; 18: Tratado de Marraqueche; 19:
// Convenção Americana e Regulamento da CIDH; 21: Lei
// 13.445/2017, de Migração; 32: caducidade de ato
// administrativo, sem artigo no pacote; 33: Lei 9.605/1998;
// 47: Lei 9.307/1996, de Arbitragem).
// Licença/uso: questão de exame público com fonte citada, tese do
// ato oficial (Lei 9.610/1998, art. 8º, IV); nenhuma licença da
// FGV/OAB foi concedida nem é alegada — uso comercial em app pago
// pede confirmação de advogado (ver ATRIBUICOES.md). Enunciado e
// alternativas são os da prova; o "porque" é da Lexia, ligado ao
// artigo do pacote. Alternativas são embaralhadas na exibição.
// Integração em questoes.ts é do coordenador (este arquivo ainda
// não é importado).
import type { Questao } from "./questoes.ts";

export const QUESTOES_REAIS_LOTE5_OAB34: Questao[] = [
  {
    "id": "real-fgv-oab34-q2",
    "leiId": "estatuto-advocacia",
    "numero": "16",
    "ref": "EAOAB · Art. 16",
    "area": "Processo",
    "q": "A sociedade empresária Y presta, com estrutura organizacional, atividades de consultoria jurídica e de orientação de marketing para pequenos empreendedores. Considerando as atividades exercidas pela sociedade hipotética, assinale a afirmativa correta.",
    "alts": [
      "A sociedade Y deve ter seus atos constitutivos registrados apenas na Junta Comercial.",
      "A sociedade Y deve ter seus atos constitutivos registrados apenas no Conselho Seccional da OAB em cuja base territorial tem sede.",
      "É vedado o registro dos atos constitutivos da sociedade Y nos Conselhos Seccionais da OAB e também é vedado seu registro na Junta Comercial.",
      "Os atos constitutivos da sociedade Y devem ser registrados na Junta Comercial e no Conselho Seccional da OAB em cuja base territorial tem sede."
    ],
    "certa": 2,
    "porque": "Sociedade que realiza atividade estranha à advocacia, como marketing, não é admitida a registro nem pode funcionar (EAOAB · Art. 16).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 2"
  },
  {
    "id": "real-fgv-oab34-q3",
    "leiId": "estatuto-advocacia",
    "numero": "1",
    "ref": "EAOAB · Art. 1º",
    "area": "Processo",
    "q": "Aline, advogada inscrita na OAB, poderá praticar validamente, durante o período em que estiver cumprindo sanção disciplinar de suspensão, o seguinte ato:",
    "alts": [
      "impetrar habeas corpus perante o Superior Tribunal de Justiça.",
      "visar ato constitutivo de cooperativa, para que seja levado a registro.",
      "complementar parecer que elaborara em resposta à consulta jurídica.",
      "interpor recurso com pedido de reforma de sentença que lhe foi desfavorável em processo no qual atuava em causa própria."
    ],
    "certa": 0,
    "porque": "A impetração de habeas corpus não é atividade privativa de advocacia, por isso pode ser praticada mesmo durante a suspensão (EAOAB · Art. 1º).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 3"
  },
  {
    "id": "real-fgv-oab34-q4",
    "leiId": "estatuto-advocacia",
    "numero": "17",
    "ref": "EAOAB · Art. 17",
    "area": "Processo",
    "q": "Anderson, titular de sociedade individual de advocacia, é contratado pela sociedade empresária Polvilho Confeitaria Ltda. para atuar em sua defesa em ação judicial ajuizada por Pedro, consumidor insatisfeito. No curso da demanda, a impugnação ao cumprimento de sentença não foi conhecida por ter sido injustificadamente protocolizada por Anderson após o prazo previsto em lei, o que faz com que Pedro receba valor maior do que teria direito e, consequentemente, a sociedade empresária Polvilho Confeitaria Ltda. sofra danos materiais. Diante dessa situação, Anderson, sem prejuízo da responsabilidade disciplinar em que possa incorrer, poderá responder com seu patrimônio pessoal pelos danos materiais causados à sociedade empresária Polvilho Confeitaria Ltda.",
    "alts": [
      "Solidariamente, com a sociedade individual de advocacia e de forma ilimitada.",
      "Subsidiariamente, em relação à sociedade individual de advocacia e de forma ilimitada.",
      "Solidariamente, com a sociedade individual de advocacia e de forma limitada.",
      "Subsidiariamente, em relação à sociedade individual de advocacia e de forma limitada."
    ],
    "certa": 1,
    "porque": "O titular da sociedade individual de advocacia responde subsidiária e ilimitadamente pelos danos causados aos clientes (EAOAB · Art. 17).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 4"
  },
  {
    "id": "real-fgv-oab34-q5",
    "leiId": "estatuto-advocacia",
    "numero": "22",
    "ref": "EAOAB · Art. 22",
    "area": "Processo",
    "q": "Leandro, advogado, celebrou contrato com associação de servidores públicos para pleitear em juízo o pagamento de determinada indenização em face do ente público respectivo. O contrato previu que Leandro receberia percentual do valor a que fizesse jus cada servidor que aderisse aos seus termos. O pedido em questão foi julgado procedente em ação coletiva. Após o trânsito em julgado dessa decisão, Leandro passou a representar em execução individual os interesses de Hugo, servidor substituído em juízo pela associação que optou, expressamente, por adquirir os direitos decorrentes daquele contrato. Em tal caso, o montante destinado a Leandro era inferior ao limite fixado em lei para as obrigações de pequeno valor, mas o mesmo não ocorria com relação ao crédito titularizado por Hugo. Assim, Leandro juntou aos autos, no momento oportuno, o contrato de honorários celebrado com a associação e a opção pelo mesmo firmada por Hugo. Fez, ainda, três requerimentos: o destaque da parcela relativa aos honorários convencionados do valor total devido a Hugo, a expedição de precatório em nome de Hugo e a expedição de requisição de pequeno valor em seu nome. Considerando essa situação, assinale a afirmativa correta.",
    "alts": [
      "Apenas o requerimento de expedição do precatório deve ser deferido, já que, por ter atuado em prol de entidade de classe em substituição processual, Leandro somente faz jus aos honorários assistenciais fixados na ação coletiva.",
      "Apenas o requerimento de expedição do precatório deve ser deferido, já que, como o contrato de honorários foi celebrado entre Leandro e a associação, as obrigações dele decorrentes não podem ser assumidas por Hugo sem a necessidade de mais formalidades.",
      "Apenas o requerimento de expedição de requisição de pequeno valor deve ser indeferido, já que o juiz deve determinar que os honorários contratuais sejam deduzidos do valor devido a Hugo após o pagamento pelo ente público.",
      "Todos os requerimentos devem ser deferidos."
    ],
    "certa": 3,
    "porque": "Juntado o contrato de honorários antes do precatório, o juiz determina o pagamento direto ao advogado da parcela destacada, ainda que por requisição de pequeno valor (EAOAB · Art. 22).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 5"
  },
  {
    "id": "real-fgv-oab34-q6",
    "leiId": "estatuto-advocacia",
    "numero": "72",
    "ref": "EAOAB · Art. 72",
    "area": "Processo",
    "q": "Beatriz, advogada, oferece representação perante a OAB em razão de Isabela, outra advogada que atua na mesma área e na mesma cidade, ter supostamente praticado atos de captação de causas. Preocupada com as consequências dessa representação, Isabela decidiu estudar as normas que regem possível processo disciplinar a ser instaurado perante a OAB. Ao fazê-lo, Isabela concluiu que",
    "alts": [
      "o processo disciplinar pode ser instaurado de ofício, não dependendo de representação de autoridade ou da pessoa interessada.",
      "o processo disciplinar tramita em sigilo até o seu término, permitindo-se o acesso às suas informações somente às partes e a seus defensores por ordem da autoridade judiciária competente.",
      "ao representado deve ser assegurado amplo direito de defesa, cabendo ao Tribunal de Ética e Disciplina, por ocasião do julgamento, avaliar a necessidade de defesa oral.",
      "se, após a defesa prévia, o relator se manifestar pelo indeferimento liminar da representação, o processo deverá ser levado a julgamento pelo Tribunal de Ética e Disciplina, que poderá determinar seu arquivamento."
    ],
    "certa": 0,
    "porque": "O processo disciplinar instaura-se de ofício ou mediante representação de qualquer autoridade ou pessoa interessada (EAOAB · Art. 72).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 6"
  },
  {
    "id": "real-fgv-oab34-q7",
    "leiId": "estatuto-advocacia",
    "numero": "3-A",
    "ref": "EAOAB · Art. 3º-A",
    "area": "Processo",
    "q": "Determinada sociedade de advogados sustenta que os serviços por ela prestados são considerados de notória especialização, para fins de contratação com a Administração Pública. Sobre tal conceito, nos termos do Estatuto da Advocacia e da OAB, assinale a afirmativa correta.",
    "alts": [
      "Todas as atividades privativas da advocacia são consideradas como serviços de notória especialização, tratando-se de atributo da atuação técnica do advogado, não extensível à sociedade de advogados.",
      "Todas as atividades privativas da advocacia são consideradas como serviços de notória especialização, conceito que se estende à atuação profissional do advogado ou da sociedade de advogados.",
      "Apenas exercem serviços de notória especialização o advogado ou a sociedade de advogados cujo trabalho seja possível inferir ser essencial e, indiscutivelmente, o mais adequado à plena satisfação do objeto do contrato.",
      "Apenas exercem serviços de notória especialização o advogado cujo trabalho seja possível inferir ser essencial e, indiscutivelmente, o mais adequado à plena satisfação do objeto do contrato, tratando-se de atributo da atuação técnica do advogado, não extensível à sociedade de advogados."
    ],
    "certa": 2,
    "porque": "Notória especialização é do profissional ou da sociedade cujo trabalho se infere essencial e indiscutivelmente o mais adequado ao objeto do contrato (EAOAB · Art. 3º-A).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 7"
  },
  {
    "id": "real-fgv-oab34-q11",
    "leiId": "constituicao-federal",
    "numero": "206",
    "ref": "CF/88 · Art. 206",
    "area": "Constitucional",
    "q": "O governador do Estado Alfa, como represália às críticas oriundas dos professores das redes públicas de ensino, determinou cortes na educação básica do referido ente, bem como instituiu a necessidade de pagamento de mensalidades pelos alunos de estabelecimentos oficiais de ensino que não comprovassem ser oriundos de famílias de baixa renda. Sobre a conduta do governador, com base na CRFB/88, assinale a afirmativa correta.",
    "alts": [
      "Está errada, pois a gratuidade do ensino público em estabelecimentos oficiais está prevista na ordem constitucional, de modo que o seu não oferecimento ou o oferecimento irregular pode ensejar, inclusive, a responsabilização do governador do Estado Alfa.",
      "Está errada, pois o Estado deve garantir a educação básica obrigatória e gratuita dos 4 aos 17 anos de idade, de modo que ele apenas poderia restringir sua oferta gratuita em relação àqueles que a ela não tiveram acesso na idade própria.",
      "Está certa, pois a gratuidade do ensino público, com a promulgação da Constituição de 1988, deixou de ser obrigatória, sendo facultado o exercício das atividades de ensino pela inciativa privada.",
      "Está errada, pois os Estados e o Distrito Federal devem atuar, exclusivamente, no ensino médio e fundamental, de sorte que o governador do Estado Alfa não poderia adotar medida que viesse a atingir, indistintamente, todos os alunos da educação básica."
    ],
    "certa": 0,
    "porque": "O ensino público em estabelecimentos oficiais é gratuito, princípio constitucional que veda cobrar mensalidades dos alunos (CF/88 · Art. 206).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 11"
  },
  {
    "id": "real-fgv-oab34-q12",
    "leiId": "constituicao-federal",
    "numero": "102",
    "ref": "CF/88 · Art. 102",
    "area": "Constitucional",
    "q": "O governador do Estado Alfa propôs, perante o Supremo Tribunal Federal, Ação Declaratória de Constitucionalidade (ADC), com pedido de tutela cautelar de urgência, para ver confirmada a legitimidade jurídico-constitucional de dispositivos da Constituição estadual, isto em razão da recalcitrância de alguns órgãos jurisdicionais na sua observância. Foi requerida medida cautelar. A partir do caso narrado, assinale a afirmativa correta.",
    "alts": [
      "A ADC pode ser conhecida e provida pelo STF, para que venha a ser declarada a constitucionalidade dos dispositivos da Constituição do Estado Alfa indicados pelo governador.",
      "Embora a ADC proposta pelo governador do Estado Alfa possa ser conhecida e julgada pelo STF, revela-se incabível o deferimento de tutela cautelar de urgência nessa modalidade de ação de controle abstrato de constitucionalidade.",
      "A admissibilidade da ADC prescinde da existência do requisito da controvérsia judicial relevante, uma vez que a norma sobre a qual se funda o pedido de declaração de constitucionalidade tem natureza supralegal.",
      "A ADC não consubstancia a via adequada à análise da pretensão formulada, uma vez que a Constituição do Estado Alfa não pode ser objeto de controle em tal modalidade de ação abstrata de constitucionalidade."
    ],
    "certa": 3,
    "porque": "A ação declaratória de constitucionalidade só tem por objeto lei ou ato normativo federal, não dispositivo de Constituição estadual (CF/88 · Art. 102).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 12"
  },
  {
    "id": "real-fgv-oab34-q13",
    "leiId": "constituicao-federal",
    "numero": "6",
    "ref": "CF/88 · Art. 6º",
    "area": "Constitucional",
    "q": "O perfil de proteção jurídica dos direitos fundamentais já passou e vem passando por momentos de avanços e involuções atrelados aos diferentes paradigmas constitucionais. Formam uma categoria aberta e dinâmica, que se encontra em constante mutação, em razão do Art. 5º, § 2º, da CRFB/88. Nessa perspectiva, em 2017, foi editada a Lei X que regulamentou diversos direitos sociais do rol constante do seu Art. 6º. Com isso, incorporou vários direitos sociais ao patrimônio jurídico do povo. No entanto, em 2019, foi aprovada a Lei Y, que revogou completamente a Lei X, desconstituindo pura e simplesmente o grau de concretização que o legislador democrático já havia dado ao Art. 6º da CRFB/88, sem apresentar nenhum outro instrumento protetivo no seu lugar. Diante de tal situação e de acordo com o direito constitucional contemporâneo, a Lei Y deve ser considerada",
    "alts": [
      "inconstitucional, pois a revogação total da Lei X, sem apresentação de lei regulamentadora alternativa, viola o princípio da “reserva do possível”.",
      "inconstitucional, pois a revogação total da Lei X, sem apresentação de lei regulamentadora alternativa, viola o princípio da “proibição de retrocesso social”.",
      "constitucional, pois predomina no direito brasileiro o princípio da “reserva do possível”, cuja interpretação garante a onipotência do Poder Legislativo na concretização dos direitos sociais.",
      "constitucional, pois predomina no direito brasileiro o princípio da “proibição do retrocesso social”, de modo que os direitos sociais não têm imperatividade, podendo ser livremente regulamentados."
    ],
    "certa": 1,
    "porque": "Revogar por completo a lei que concretizava direitos sociais, sem instrumento protetivo substituto, viola a proibição de retrocesso social (CF/88 · Art. 6º).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 13"
  },
  {
    "id": "real-fgv-oab34-q14",
    "leiId": "constituicao-federal",
    "numero": "16",
    "ref": "CF/88 · Art. 16",
    "area": "Constitucional",
    "q": "Faltando um ano e meio para a eleição dos cargos políticos federais e estaduais, é promulgada pelo Presidente da República uma lei que estabelece diversas alterações no processo eleitoral. Alguns partidos políticos se insurgem, alegando ser inconstitucional que essa lei produza efeitos já na próxima eleição. Afirmam que uma nova lei eleitoral não pode ser aplicada na eleição imediata, pois isso contrariaria o princípio da anterioridade. No que tange à discussão referida, a possibilidade de a referida lei produzir efeitos já nas próximas eleições é",
    "alts": [
      "constitucional, já que o lapso temporal, entre a data de entrada em vigor da lei e a data da realização da próxima eleição, não afronta a regra temporal imposta pela Constituição Federal.",
      "inconstitucional, por violação expressa ao princípio da anterioridade da legislação eleitoral, nos limites que a Constituição Federal de 1988 a ele concedeu.",
      "inconstitucional, porque qualquer alteração do processo eleitoral somente poderia vir a ocorrer por via do poder constituinte derivado reformador.",
      "constitucional, pois a Constituição Federal não impõe ao legislador qualquer limite temporal para a realização de alteração no processo eleitoral."
    ],
    "certa": 0,
    "porque": "A lei que altera o processo eleitoral só não se aplica à eleição que ocorra até um ano de sua vigência; um ano e meio depois, ela já produz efeitos (CF/88 · Art. 16).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 14"
  },
  {
    "id": "real-fgv-oab34-q15",
    "leiId": "constituicao-federal",
    "numero": "136",
    "ref": "CF/88 · Art. 136",
    "area": "Constitucional",
    "q": "A zona oeste do Estado Delta foi atingida por chuvas de grande intensidade por duas semanas, levando os especialistas a classificar tal situação como de calamidade de grandes proporções na natureza, em virtude dos estragos observados. O governador de Delta, ao decidir pela decretação do estado de defesa, convoca os procuradores do Estado para que estes se manifestem acerca da constitucionalidade da medida. Os procuradores informam ao governador que, segundo o sistema jurídico-constitucional brasileiro, a decretação do estado de defesa",
    "alts": [
      "é um meio institucional adequado para o enfrentamento da crise, mas depende de prévia consulta à Assembleia Legislativa do Estado Delta.",
      "pode ser promovida pelo governador do Estado Delta, caso o Presidente da República delegue tais poderes ao Chefe do Poder Executivo estadual.",
      "não pode se concretizar, pois a ocorrência de calamidade de grandes proporções na natureza não configura hipótese justificadora da referida medida.",
      "é competência indelegável do Presidente da República, não sendo constitucionalmente prevista sua extensão aos chefes do poder executivo estadual."
    ],
    "certa": 3,
    "porque": "Decretar estado de defesa, inclusive por calamidade de grandes proporções na natureza, é competência do Presidente da República (CF/88 · Art. 136).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 15"
  },
  {
    "id": "real-fgv-oab34-q16",
    "leiId": "constituicao-federal",
    "numero": "203",
    "ref": "CF/88 · Art. 203",
    "area": "Constitucional",
    "q": "Clarisse, em razão da deficiência severa, não possui quaisquer meios de prover sua própria manutenção. Como sua deficiência foi adquirida ainda na infância, jamais exerceu qualquer atividade laborativa, e por essa razão não contribuiu para a previdência social no decorrer de sua vida. Alguns vizinhos, consternados com o quadro de grandes dificuldades por que passa Clarisse e interessados em auxiliá-la, procuram aconselhamento jurídico junto a competente advogado. Este, ao tomar ciência detalhada da situação, informa que, segundo o sistema jurídico-constitucional brasileiro, comprovada sua deficiência, Clarisse",
    "alts": [
      "possuirá a garantia de receber um salário-mínimo de benefício mensal, independentemente de qualquer contribuição à seguridade social, nos termos da lei.",
      "poderá acessar o sistema previdenciário para que este lhe conceda uma pensão por invalidez, cujo valor, nos termos da lei, não ultrapassará dois salários-mínimos.",
      "possuirá direito a um benefício de metade do salário-mínimo vigente, mensalmente, se vier a comprovar, nos termos da lei, sua filiação ao sistema previdenciário.",
      "terá que contribuir com ao menos uma parcela, a fim de ser considerada filiada ao sistema previdenciário e, só assim, terá direito a benefício no valor estabelecido em lei."
    ],
    "certa": 0,
    "porque": "A pessoa com deficiência que comprova não possuir meios de prover a própria manutenção tem garantia de um salário mínimo mensal, independentemente de contribuição (CF/88 · Art. 203).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 16"
  },
  {
    "id": "real-fgv-oab34-q17",
    "leiId": "constituicao-federal",
    "numero": "134",
    "ref": "CF/88 · Art. 134",
    "area": "Constitucional",
    "q": "João Santos, eleito para o cargo de governador do Estado Delta, em cumprimento de uma promessa de campanha, resolve realizar severa reforma administrativa, de modo a melhorar as condições econômico-financeiras do Estado Delta. Para tanto, entre várias propostas, sugere a extinção da Defensoria Pública do Estado, sendo que a Procuradoria Geral do Estado passaria a ter, então, a incumbência de exercer as atribuições da instituição a ser extinta. Segundo a ordem jurídico-constitucional brasileira, o governador está",
    "alts": [
      "correto, pois os interesses público primários e secundários são coincidentes, não havendo motivos para que mais de um órgão venha a ter a competência concorrente de tutelar a ambos.",
      "equivocado, pois a extinção da Defensoria Pública teria, por consequência automática, o repasse das atribuições do órgão a ser extinto para o Ministério Público do Estado Delta.",
      "correto, pois a organização da estrutura administrativa do Estado Delta é atribuição do Governador do Estado, como decorrência natural do princípio federativo.",
      "equivocado, sendo que sua proposta viola a Constituição Federal, já que a Defensoria Pública, como instituição permanente, é essencial à função jurisdicional do Estado."
    ],
    "certa": 3,
    "porque": "A Defensoria Pública é instituição permanente, essencial à função jurisdicional do Estado, e não pode ser extinta pelo governador (CF/88 · Art. 134).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 17"
  },
  {
    "id": "real-fgv-oab34-q20",
    "leiId": "constituicao-federal",
    "numero": "12",
    "ref": "CF/88 · Art. 12",
    "area": "Constitucional",
    "q": "Klaus, nascido na Alemanha, é filho de Ângela, também alemã, e de Afonso, brasileiro, que estava no país germânico porque fora contratado por empresa privada local, como engenheiro mecânico. Klaus, com 18 anos, resolve seguir os passos do pai, e vem para o Brasil cursar engenharia mecânica em conceituada universidade federal. Para tanto, e para concorrer às vagas comuns, deseja ter reconhecida a nacionalidade brasileira. Acerca do caso narrado, e com base no que dispõe a Constituição da República, assinale a afirmativa correta.",
    "alts": [
      "Klaus não poderá optar pela nacionalidade brasileira, pois Afonso, ainda que brasileiro, não estava na Alemanha a serviço do Brasil.",
      "Klaus poderá ter reconhecida a condição de brasileiro nato se fixar residência no Brasil e optar pela nacionalidade brasileira, ainda que não tenha sido registrado em repartição brasileira competente na Alemanha.",
      "Tendo em vista que Klaus já atingiu a maioridade, poderá requerer a nacionalidade brasileira apenas na condição de naturalizado.",
      "A comunicação em língua portuguesa mostra-se como condição para a obtenção da nacionalidade brasileira por Klaus."
    ],
    "certa": 1,
    "porque": "Filho de brasileiro nascido no estrangeiro é brasileiro nato se residir no Brasil e optar, depois da maioridade, pela nacionalidade brasileira (CF/88 · Art. 12).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 20"
  },
  {
    "id": "real-fgv-oab34-q22",
    "leiId": "constituicao-federal",
    "numero": "156",
    "ref": "CF/88 · Art. 156",
    "area": "Tributário",
    "q": "O Município X, desejando fomentar os pequenos negócios de tinturaria e lavanderia na cidade (item 14.10 da lista anexa à Lei Complementar 116/2003), editou, em 2018, Lei Ordinária que fixou a alíquota do Imposto sobre Serviços (ISS) em 1,5% sobre o preço desses serviços. Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "A referida alíquota de ISS não poderia ser fixada por lei ordinária, mas sim por lei complementar municipal.",
      "A referida alíquota de ISS foi fixada sobre base de cálculo equivocada, pois não deveria incidir sobre o preço do serviço.",
      "A referida alíquota de ISS não viola a alíquota mínima geral de ISS estabelecida em lei complementar federal, pois os serviços de tinturaria e lavanderia constituem uma das hipóteses de exceção à regra geral de alíquota mínima.",
      "A referida alíquota de ISS viola a alíquota mínima geral de ISS estabelecida em lei complementar federal."
    ],
    "certa": 3,
    "porque": "Cabe à lei complementar fixar as alíquotas mínimas e máximas do ISS, de modo que alíquota municipal de 1,5% viola a mínima geral (CF/88 · Art. 156).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 22"
  },
  {
    "id": "real-fgv-oab34-q23",
    "leiId": "ctn",
    "numero": "117",
    "ref": "CTN · Art. 117",
    "area": "Tributário",
    "q": "Maria recebeu de seu tio, em 2019, a posse de um automóvel de alto valor para facilitar seu transporte até a faculdade. Em 2020, seu tio resolveu realizar, em favor de Maria, a doação do automóvel, sob condição suspensiva, por escritura pública. O evento previsto na condição era o de que Maria se formasse na faculdade até o fim do ano de 2021. Contudo, ela abandona a faculdade, escoando o ano de 2021 sem que se formasse. Diante desse cenário, à luz do CTN, o Imposto sobre a Transmissão Causa Mortis e Doação (ITCMD)",
    "alts": [
      "é devido na data de efetiva transferência da posse do automóvel.",
      "é devido na data de efetiva lavratura da escritura pública de doação.",
      "não é devido, por se tratar de doação de bem móvel.",
      "não é devido, pois a doação não se tornou perfeita e acabada em virtude da ausência do implemento do evento previsto na condição."
    ],
    "certa": 3,
    "porque": "Negócio jurídico sob condição suspensiva só se reputa perfeito e acabado com o implemento da condição; sem ele, não há fato gerador do ITCMD (CTN · Art. 117).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 23"
  },
  {
    "id": "real-fgv-oab34-q24",
    "leiId": "constituicao-federal",
    "numero": "149-A",
    "ref": "CF/88 · Art. 149-A",
    "area": "Tributário",
    "q": "Projeto de lei ordinária municipal deseja criar tributo para custear a prestação do serviço público de iluminação das vias e logradouros públicos do Município Alfa. O projeto prevê também que o tributo será cobrado na fatura de consumo de energia elétrica. Diante deste cenário, o tributo a ser criado poderá ser",
    "alts": [
      "a taxa de iluminação pública, mas sua arrecadação não pode ser feita na fatura de consumo de energia elétrica.",
      "a contribuição de iluminação pública e sua arrecadação pode ser feita na fatura de consumo de energia elétrica.",
      "a taxa de iluminação pública e sua arrecadação pode ser feita na fatura de consumo de energia elétrica.",
      "a contribuição de iluminação pública, mas sua arrecadação não pode ser feita na fatura de consumo de energia elétrica."
    ],
    "certa": 1,
    "porque": "O custeio da iluminação pública se dá por contribuição municipal, cuja cobrança pode ser feita na fatura de consumo de energia elétrica (CF/88 · Art. 149-A).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 24"
  },
  {
    "id": "real-fgv-oab34-q25",
    "leiId": "ctn",
    "numero": "128",
    "ref": "CTN · Art. 128",
    "area": "Tributário",
    "q": "Pequenos produtores rurais do interior do Estado Alfa vendem sua produção de leite para uma indústria de laticínios localizada no Município Beta, no mesmo Estado. Por determinação em lei do Estado Alfa, fica atribuída a tal indústria a responsabilidade tributária pelo pagamento do ICMS vinculado ao fato gerador da etapa de circulação da mercadoria dos pequenos produtores rurais para a indústria (excluindo-se a responsabilidade dos contribuintes produtores rurais). Diante desse cenário, assinale a afirmativa correta.",
    "alts": [
      "A indústria é substituta tributária no âmbito de uma substituição tributária regressiva (substituição “para trás”).",
      "A indústria é substituta tributária no âmbito de uma substituição tributária progressiva (substituição “para frente”).",
      "A indústria realiza um fato gerador presumido.",
      "A indústria realiza um fato gerador fictício."
    ],
    "certa": 0,
    "porque": "A lei pode atribuir a responsabilidade pelo crédito tributário a terceiro vinculado ao fato gerador, excluindo a do contribuinte: substituição tributária para trás (CTN · Art. 128).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 25"
  },
  {
    "id": "real-fgv-oab34-q26",
    "leiId": "ctn",
    "numero": "135",
    "ref": "CTN · Art. 135",
    "area": "Tributário",
    "q": "José e João eram sócios da Sociedade Empresária XYZ Ltda. entre os anos de 2017 e 2019, cada um com 50% do capital social e poderes de administração. Em janeiro de 2020, João se retira regularmente da sociedade, alienando suas cotas sociais para Joaquim, passando este a exercer a gestão juntamente com José. Em novembro de 2021 é ajuizada uma ação de execução fiscal contra a Sociedade Empresarial XYZ Ltda. para a cobrança de um crédito tributário relativo a fato gerador ocorrido no ano de 2018. No momento da citação, verifica-se que a empresa havia sido dissolvida irregularmente poucos meses antes, não possuindo mais bens. O procurador responsável pela ação decide requerer o redirecionamento da execução fiscal. Diante deste cenário e à Luz do CTN, assinale a afirmativa correta.",
    "alts": [
      "Apenas José e João respondem solidariamente em caso de redirecionamento da execução fiscal por dissolução irregular da sociedade.",
      "Apenas José responderá pessoalmente em caso de redirecionamento da execução fiscal por dissolução irregular da sociedade.",
      "Apenas a Sociedade Empresária XYZ Ltda. responderá pela dívida tributária, não sendo possível o redirecionamento da execução fiscal por dissolução irregular da socidade.",
      "Apenas José e Joaquim respondem pessoalmente em caso de redirecionamento da execução fiscal por dissolução irregular."
    ],
    "certa": 3,
    "porque": "Na dissolução irregular, respondem pessoalmente os administradores da época da dissolução, José e Joaquim, por infração à lei (CTN · Art. 135).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 26"
  },
  {
    "id": "real-fgv-oab34-q27",
    "leiId": "constituicao-federal",
    "numero": "37",
    "ref": "CF/88 · Art. 37",
    "area": "Administrativo",
    "q": "Márcio é policial militar do Estado Ômega e, ao longo de suas férias, em movimentada praia no litoral do Estado Alfa, durante festa em que se encontrava à paisana, envolveu-se em uma briga, durante a qual sacou a arma da corporação, que sempre portava, e desferiu tiros contra Bernardo, que veio a óbito imediato. Mirtes, mãe de Bernardo, pretende ajuizar ação indenizatória em decorrência de tal evento. Sobre a situação narrada, assinale a afirmativa correta.",
    "alts": [
      "A ação indenizatória não poderá ser ajuizada em face do Estado Ômega, na medida em que o fato ocorreu no território do Estado Alfa.",
      "A ação deverá ser ajuizada em face da União, que é competente para promover a segurança pública.",
      "Há legitimidade passiva do Estado Ômega, considerando que Márcio tinha a posse de uma arma da corporação, em decorrência da qualidade de agente público.",
      "O Estado Ômega deve responder civilmente pela conduta de Márcio, já que o ordenamento jurídico pátrio adotou a teoria do risco integral."
    ],
    "certa": 2,
    "porque": "O Estado responde pelos danos de seu agente que, com arma da corporação obtida em razão do cargo, causa a morte de terceiro (CF/88 · Art. 37).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 27"
  },
  {
    "id": "real-fgv-oab34-q28",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Administrativo",
    "q": "Em determinado hospital municipal ocorreu grave incêndio, iniciado por pane elétrica no sistema de refrigeração. Todos os pacientes foram imediatamente retirados do hospital e, diante do iminente perigo público, a autoridade competente determinou que, até que fosse providenciada a remoção dos pacientes para outras unidades de saúde, os enfermos fossem abrigados no pátio de uma grande escola particular situada em frente ao nosocômio. Buscando obter informações sobre seu eventual direito à indenização, o proprietário da escola particular procurou você, como advogado(a), para obter a orientação jurídica correta. Segundo sua orientação, no caso em tela, o agente público fez uso da",
    "alts": [
      "ocupação administrativa temporária, e o proprietário da escola particular não faz jus à indenização, em razão da supremacia do interese público.",
      "limitação administrativa, que assegura ao proprietário da escola particular o direito à indenização imediata e ao poder público o direito de preempção.",
      "servidão administrativa, que assegura ao proprietário da escola particular o direito à prévia indenização, em razão do uso temporário de seu bem imóvel.",
      "requisição administrativa, que assegura ao proprietário da escola particular o direito à indenização ulterior, caso haja dano."
    ],
    "certa": 3,
    "porque": "Em iminente perigo público, a autoridade pode usar propriedade particular, assegurada indenização ulterior se houver dano: requisição administrativa (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 28"
  },
  {
    "id": "real-fgv-oab34-q29",
    "leiId": "constituicao-federal",
    "numero": "37",
    "ref": "CF/88 · Art. 37",
    "area": "Administrativo",
    "q": "Ataulfo é servidor público estável de um pequeno Município, ocupante de cargo administrativo de carreira junto ao Poder Executivo, cuja remuneração era composta pelas seguintes rubricas, determinadas por lei do mencionado ente federativo: (I) vencimento-base, de valor inferior ao salário-mínimo; (II) abono salarial, utilizado para alcançar o salário-mínimo; (III) adicional de tempo de serviço. O Município editou, recentemente, a Lei XYZ, que conferiu à carreira de Ataulfo nova gratificação, estipulada em 10% (dez por cento) sobre o total da remuneração até então percebida pelo mencionado servidor (somatório das rubricas (I), (II) e (III)). Acerca da remuneração de Ataulfo, com base na situação hipotética narrada, assinale a afirmativa correta.",
    "alts": [
      "A remuneração de Ataulfo é inconstitucional porque seu vencimento-base não poderia ser inferior ao salário-mínimo.",
      "O Município não precisava ter editado lei para instituir a nova gratificação, na medida em que a alteração da remuneração de Ataulfo poderia ser efetuada por decreto.",
      "A gratificação instituída pela Lei XYZ é inconstitucional, porque o seu cálculo incidiu sobre verbas que não podem ser computadas para a concessão de acréscimos ulteriores.",
      "A remuneração de Ataulfo é inconstitucional, pois é obrigatório que sua remuneração seja realizada, exclusivamente, por subsídio, que é parcela única, vedado o acréscimo de qualquer parcela remuneratória."
    ],
    "certa": 2,
    "porque": "É vedado computar acréscimos pecuniários percebidos por servidor público para fins de concessão de acréscimos ulteriores (CF/88 · Art. 37).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 29"
  },
  {
    "id": "real-fgv-oab34-q30",
    "leiId": "constituicao-federal",
    "numero": "173",
    "ref": "CF/88 · Art. 173",
    "area": "Administrativo",
    "q": "Com vistas a atender a relevante interesse social e coletivo, o Estado Alfa decidiu criar uma sociedade de economia mista para o desempenho de atividade econômica de sua competência. Após os devidos trâmites para a criação de tal pessoa jurídica, designada de Empreendere, verificou-se a necessidade da contratação de pessoal para que a entidade administrativa pudesse desempenhar suas atividades. Considerando a situação delimitada, assinale a afirmativa correta.",
    "alts": [
      "Por desempenhar atividade econômica, não há necessidade de Empreendere realizar concurso público para a contratação de pessoal.",
      "Por se tratar de pessoa jurídica de direito privado, a criação de Empreendere não depende de autorização legislativa.",
      "O regime de pessoal a ser adotado por Empreendere será o de emprego público, ou seja, o regime celetista.",
      "Empreendere é uma pessoa jurídica de direito público, cuja criação decorre diretamente da lei, independentemente do registro dos atos constitutivos."
    ],
    "certa": 2,
    "porque": "A sociedade de economia mista que explora atividade econômica sujeita-se ao regime jurídico próprio das empresas privadas, inclusive o trabalhista celetista (CF/88 · Art. 173).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 30"
  },
  {
    "id": "real-fgv-oab34-q31",
    "leiId": "constituicao-federal",
    "numero": "95",
    "ref": "CF/88 · Art. 95",
    "area": "Administrativo",
    "q": "Carlos, conhecido advogado de notório saber jurídico e de reputação ilibada, com 30 (trinta) anos de efetiva atividade profissional, acaba de ser nomeado Desembargador junto ao Tribunal de Justiça do Estado Alfa. Em razão da natureza do cargo que passará a ocupar e do grau de responsabilidade de suas novas funções, Carlos gozará da prerrogativa da vitaliciedade, que garante que a perda de seu cargo apenas pode ocorrer mediante sentença judicial transitada em julgado. A vitaliciedade no cargo do Carlos será adquirida",
    "alts": [
      "imediatamente, no momento de sua posse e exercício, não sendo necessária a observância de qualquer prazo ou a prática de qualquer ato administrativo específico.",
      "após 2 (dois) anos de efetivo exercício, período no qual desempenhará estágio probatório supervisionado pelo Tribunal de Justiça estadual.",
      "após 3 (três) anos de efetivo exercício, durante os quais cumprirá estágio probatório supervisionado, em conjunto, pela seccional da Ordem dos Advogados do Brasil e pelo Tribunal de Justiça estadual.",
      "no prazo de 30 (trinta) dias após sua posse, por meio de ato administrativo complexo a ser praticado pela seccional da Ordem dos Advogados do Brasil e pelo Tribunal de Justiça estadual."
    ],
    "certa": 0,
    "porque": "A vitaliciedade só é adquirida após dois anos de exercício no primeiro grau; quem já ingressa como desembargador a adquire de imediato (CF/88 · Art. 95).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 31"
  },
  {
    "id": "real-fgv-oab34-q34",
    "leiId": "constituicao-federal",
    "numero": "231",
    "ref": "CF/88 · Art. 231",
    "area": "Administrativo",
    "q": "A Constituição da República dispõe que são reconhecidos aos índios sua organização social, costumes, línguas, crenças e tradições, e os direitos originários sobre as terras que tradicionalmente ocupam. Do ponto de vista histórico e cultural, percebe-se que a comunidade indígena está intimamente ligada ao meio ambiente, inclusive colaborando em sua defesa e preservação. Nesse contexto, de acordo com o texto constitucional, a pesquisa e a lavra das riquezas minerais em terras indígenas",
    "alts": [
      "só podem ser efetivadas com autorização de todos os órgãos que integram o SISNAMA (Sistema Nacional do Meio Ambiente), na forma da lei.",
      "só podem ser efetivadas com autorização do Congresso Nacional, ouvidas as comunidades afetadas, ficando-lhes assegurada participação nos resultados da lavra, na forma da lei.",
      "não podem ser efetivadas em qualquer hipótese, eis que são terras inalienáveis e indisponíveis, e devem ser exploradas nos limites de atividades de subsistência para os índios.",
      "não podem ser efetivadas em qualquer hipótese, diante de expressa vedação constitucional, para não descaracterizar a área de relevante interesse social."
    ],
    "certa": 1,
    "porque": "A pesquisa e a lavra de riquezas minerais em terras indígenas só podem ser efetivadas com autorização do Congresso Nacional, ouvidas as comunidades afetadas (CF/88 · Art. 231).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 34"
  },
  {
    "id": "real-fgv-oab34-q35",
    "leiId": "codigo-civil",
    "numero": "543",
    "ref": "CC · Art. 543",
    "area": "Civil",
    "q": "Joana e Mário são pais de Ricardo, atualmente com 8 anos, e que se encontra no início de sua vida escolar. Tércio, irmão de Joana, decide doar, ao sobrinho Ricardo, certa quantia em dinheiro. Para que esta doação seja válida, o contrato",
    "alts": [
      "deve ser anuído pelo próprio sobrinho, Ricardo.",
      "precisa contar com o consentimento de Ricardo, expressado por Joana e Mário.",
      "dispensa a aceitação, por ser pura e realizada em favor de absolutamente incapaz.",
      "prescinde de consentimento de Ricardo, pois se trata de negócio jurídico unilateral."
    ],
    "certa": 2,
    "porque": "Se o donatário for absolutamente incapaz, dispensa-se a aceitação, desde que se trate de doação pura (CC · Art. 543).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 35"
  },
  {
    "id": "real-fgv-oab34-q36",
    "leiId": "codigo-civil",
    "numero": "477",
    "ref": "CC · Art. 477",
    "area": "Civil",
    "q": "Ivan, sócio da Soluções Inteligentes Ltda., celebra contrato de empreitada, na qualidade de dono da obra, com Demétrio, sócio da Construções Sólidas Ltda., tendo esta como a empresa empreiteira. A obra tem prazo de duração de 1 (um) ano, contratada a um custo de R$ 2.400.000,00 (dois milhões e quatrocentos mil reais), fracionados em 12 (doze) prestações mensais de R$ 200.000,00 (duzentos mil reais). O contratante, Ivan, necessita da obra pronta no prazo acordado. Em razão disso, acordou com Demétrio uma cláusula resolutiva expressa, informando que o atraso superior a 30 (trinta) dias importaria em extinção automática do contrato. Para se resguardar, Ivan exigiu de Demétrio que expusesse seu acervo patrimonial, mostrando o balanço contábil da empresa, de modo a ter convicção em torno da capacidade econômica da empreiteira para levar a cabo uma obra importante, sem maiores riscos. Transcorridos três meses de obra, que seguia em ritmo normal, em conformidade com o cronograma, Ivan teve conhecimento de que a empreiteira sofreu uma violenta execução judicial, impondo redução de mais de 90% (noventa por cento) de seu ativo patrimonial, fato que tornou ao menos duvidosa a capacidade da empreiteira de executar plenamente a obrigação pela qual se obrigou. Diante deste fato, assinale a afirmativa correta.",
    "alts": [
      "Ivan pode se recusar a pagar o restante das parcelas da remuneração da obra até que Demétrio dê garantia bastante de satisfazê-la.",
      "O dono da obra pode requerer a extinção do contrato, ao fundamento de que há inadimplemento anterior ao termo, pela posterior redução da capacidade financeira da empreiteira.",
      "A cláusula resolutiva expressa prevista no contrato é nula, pois o ordenamento não permite a resolução automática dos contratos, por inadimplemento, impondo-se a via judicial.",
      "A parte contratante tem direito de invocar a exceção de contrato não cumprido, em face do risco iminente de inadimplemento."
    ],
    "certa": 0,
    "porque": "Sobrevindo diminuição patrimonial capaz de tornar duvidosa a prestação da outra parte, pode-se recusar a própria prestação até que ela satisfaça a sua ou dê garantia bastante (CC · Art. 477).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 36"
  },
  {
    "id": "real-fgv-oab34-q37",
    "leiId": "codigo-civil",
    "numero": "500",
    "ref": "CC · Art. 500",
    "area": "Civil",
    "q": "Bento Albuquerque com o intuito de realizar o sonho de passar a aposentadoria na beira da praia, procura Inácio Monteiro, proprietário de uma quadra de lotes a 100 (cem) metros da famosa Praia dos Coqueiros, para comprar um lote sobre o qual seria construída sua sonhada casa de veraneio. Bento mostrou o projeto arquitetônico de sua futura casa na praia a Inácio e ressaltou que o lote para construção do projeto deveria contar com, no mínimo, 420 m² (quatrocentos e vinte metros quadrados), metragem necessária para construção da piscina, sauna e churrasqueira, além da casa projetada para ter quatro quartos. Nas tratativas e na escritura de compra e venda do imóvel, restou consignado que o imóvel possui 420 m² (quatrocentos e vinte metros quadrados) e que o preço certo e ajustado para essa metragem era de R$ 180.000,00 (cento e oitenta mil reais). No entanto, Bento ao levar o arquiteto para medidas de praxe e conhecer o lote sobre o qual o projeto seria construído, foi surpreendido ao ser informado que o imóvel contava apenas com 365m² (trezentos e sessenta e cinco metros quadrados) e que o projeto idealizado não poderia ser construído naquele lote. Sobre a hipótese narrada, assinale a afirmativa correta.",
    "alts": [
      "Bento nada pode fazer em relação a metragem faltante, tendo em vista que era sua obrigação conferi-la antes de adquirir o imóvel.",
      "Bento tem o direito de exigir o complemento da área faltante, e, caso não seja possível, tem a faculdade de rescindir o contrato ou pedir pelo abatimento do preço de acordo com a metragem correta do imóvel.",
      "Não haverá complemento de área, pois o imóvel foi vendido como coisa certa e discriminada, tendo sido apenas enunciativa a referência às suas dimensões.",
      "Presume-se que a referência às dimensões do imóvel é enunciativa, pois a diferença de metragem não chega a 20%, (vinte por cento), logo, deverá ter, prioritariamente, abatimento do preço, mas não a complementação da metragem faltante."
    ],
    "certa": 1,
    "porque": "Na venda com preço por medida de extensão ou área determinada menor que a enunciada, o comprador pode exigir o complemento ou, não sendo possível, resolver o contrato ou abater o preço (CC · Art. 500).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 37"
  },
  {
    "id": "real-fgv-oab34-q38",
    "leiId": "codigo-civil",
    "numero": "1829",
    "ref": "CC · Art. 1.829",
    "area": "Civil",
    "q": "Luiz, sem filhos, é casado com Aline sob o regime da comunhão universal. No ano de 2018, Luiz perdeu o pai, Mário. Como seu irmão, Rogério, morava em outra cidade e sua mãe, Catarina, precisava de cuidados diários, Luiz levou-a para morar junto dele e de Aline. Durante à pandemia de Covid-19, tanto Luiz, quanto Catarina contraíram a doença e foram internados. Ambos não resistiram e no dia 30 de junho, Luiz faleceu, sem deixar testamento. Catarina morreu no dia 15 de agosto, também sem deixar testamento. Tendo em vista a hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "A herança de Catarina deve dividir-se entre Luiz (seu herdeiro de direito receberá o quinhão) e Rogério.",
      "Rogério será herdeiro de Catarina e, na sucessão de Luiz, serão chamadas Aline e Catarina (seu herdeiro, Rogério, receberá o quinhão como parte da herança deixada pela mãe).",
      "Aline não será herdeira de Rogério, em razão do casamento reger-se pela comunhão universal de bens.",
      "Rogério será herdeiro de Catarina e apenas Aline será herdeira de Luiz."
    ],
    "certa": 1,
    "porque": "Sem descendentes, a sucessão defere-se aos ascendentes em concorrência com o cônjuge; Catarina, viva na abertura da sucessão de Luiz, concorre com Aline (CC · Art. 1.829).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 38"
  },
  {
    "id": "real-fgv-oab34-q39",
    "leiId": "codigo-civil",
    "numero": "1846",
    "ref": "CC · Art. 1.846",
    "area": "Civil",
    "q": "Clóvis, funcionário público aposentado, divorciado, falecido em março de 2020 com 75 anos, era pai de Leonora, 40 anos, e Luciana, 16 anos. Faleceu sem deixar dívidas e sem realizar doações aos seus herdeiros necessários. Titular de um patrimônio razoável, foi vítima de um câncer descoberto no estágio terminal, 6 (seis) meses antes de sua morte. Desde o nascimento de Luciana, sempre foi uma preocupação de Clóvis proporcionar para ela as mesmas oportunidades desfrutadas por Leonora, quais sejam, cursar o ensino superior com auxílio paterno e, assim, conseguir o subsídio necessário para buscar uma carreira de sucesso profissional. Por este motivo, Clóvis vendeu os 3 (três) imóveis – que compõem 70% do seu patrimônio – de que era proprietário quando Luciana ainda era criança e depositou este dinheiro em conta bancária, juntamente com todas as suas economias, no intuito de deixar, quando de sua morte, somente patrimônio em dinheiro. No ano de 2019, ao saber de sua doença, Clóvis, em pleno exercício de suas faculdades mentais, elaborou um testamento público, destinando toda a parte disponível de sua herança à Luciana. Diante de seu falecimento, é possível afirmar que",
    "alts": [
      "Clóvis não poderia vender seus imóveis ao longo de sua vida, pois lhe era vedado determinar a conversão dos bens da legítima em outros de espécie diversa.",
      "caberá à Luciana 75% da herança de Clóvis. Já Leonora receberá 25% da mesma herança.",
      "Clóvis perdeu a capacidade de dispor do seu patrimônio por testamento a partir do momento em que descobriu o diagnóstico de câncer.",
      "a herança deve ser dividia em partes iguais entre as filhas de Clóvis, ou seja, 50% para Luciana e 50% para Leonora."
    ],
    "certa": 1,
    "porque": "A legítima é metade da herança; destinando a parte disponível a Luciana, ela fica com 75% e Leonora com 25% (CC · Art. 1.846).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 39"
  },
  {
    "id": "real-fgv-oab34-q40",
    "leiId": "codigo-civil",
    "numero": "206",
    "ref": "CC · Art. 206",
    "area": "Civil",
    "q": "Jorge foi atropelado por Vitor, em 02/02/2016. Em razão desse evento, Jorge sofreu danos morais, materiais e estéticos, os quais surgiram e foram percebidos por ele imediatamente após o acidente. Tempos depois, em 31/01/2021, Jorge procurou você, como advogado(a), e disse que pretendia ajuizar uma ação de reparação contra Vitor. Sobre a hipótese apresentada, você deverá informar para Jorge que",
    "alts": [
      "o prazo prescricional da pretensão de reparação civil extracontratual é de 10 (dez) anos.",
      "a pretensão está prescrita, tendo em vista o prazo de 3 (três) anos ao qual se vincula a pretensão de reparação civil extracontratual.",
      "a pretensão está prestes a ser fulminada pela prescrição, uma vez que a pretensão de reparação civil extracontratual prescreve em 5 (cinco) anos.",
      "houve prescrição apenas da pretensão de demandar a seguradora da qual Vitor é segurado, mas que permanece viável a pretensão de reparação civil extracontratual, por seu prazo de 10 (dez) anos."
    ],
    "certa": 1,
    "porque": "A pretensão de reparação civil prescreve em três anos, já decorridos entre o atropelamento em 2016 e a consulta em 2021 (CC · Art. 206).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 40"
  },
  {
    "id": "real-fgv-oab34-q41",
    "leiId": "inclusao",
    "numero": "6",
    "ref": "Lei 13.146/2015 · Art. 6º",
    "area": "Civil",
    "q": "Júlia, 22 anos, com espectro autista, tem, em razão de sua deficiência, impedimento de longo prazo de natureza mental que pode, em algumas atividades cotidianas, obstruir sua participação plena e efetiva na sociedade em igualdade de condições com as demais pessoas. Júlia, apaixona-se por Rodrigo, 19 anos, também com espectro autista, com quem quer se casar. Mas Rita, mãe de Júlia, temendo que Júlia não tenha o discernimento adequado para tomar as decisões certas em sua vida, e no intuito de proteger o melhor interesse de sua filha, impede o casamento. Sobre a hipótese apresentada, assinale a afirmativa correta.",
    "alts": [
      "Júlia é relativamente incapaz e, assim o sendo, precisará de anuência de sua mãe, Rita, para celebrar o ato, em prol da proteção de sua dignidade.",
      "A deficiência não afeta a plena capacidade civil da pessoa para casar-se, de modo que Rita não poderá impedir o casamento de Júlia.",
      "Júlia é plenamente capaz em razão de sua idade, mas, em razão da deficiência que a acomete, deverá confirmar sua vontade com o curador que deverá ser instituído.",
      "Rita, ainda que esteja atuando no melhor interesse de Júlia, na qualidade de mãe, não pode impedir o casamento podendo, contudo, impor à Júlia, sua curatela."
    ],
    "certa": 1,
    "porque": "A deficiência não afeta a plena capacidade civil da pessoa, inclusive para casar-se e constituir união estável (Lei 13.146/2015 · Art. 6º).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 41"
  },
  {
    "id": "real-fgv-oab34-q42",
    "leiId": "eca",
    "numero": "83",
    "ref": "ECA · Art. 83",
    "area": "Infância",
    "q": "Joana, com 10 anos, viajou de ônibus com a mãe, Marcela, do Espírito Santo para Mato Grosso do Sul, sem que a empresa de transporte verificasse, em nenhum momento, a documentação de comprovação do vínculo parental entre ela e a mãe. Em uma parada, um agente da autoridade fiscalizatória adentrou no coletivo e, indagando a Marcela sobre a comprovação documental, recebeu desta a informação de que não havia sido requerida tal prova em nenhum momento. Dada a situação acima, assinale a afirmativa correta.",
    "alts": [
      "Ainda que o vínculo parental efetivamente exista e seja posteriormente comprovado, a empresa de ônibus cometeu infração administrativa prevista no Estatuto da Criança e do Adolescente ao não exigir tal prova antes de iniciar a viagem.",
      "A prova do vinculo de parentesco pode ser feita posteriormente, afastando a consumação da infração administrativa por parte da empresa de ônibus.",
      "A prova do vínculo de parentesco não é exigência legal para viagens interestaduais com crianças, bastando a autoidentificação pela suposta mãe.",
      "A infração administrativa não está consumada senão quando da efetiva ausência do vínculo de parentesco, o que não aconteceu no caso presente."
    ],
    "certa": 0,
    "porque": "Criança menor de 16 anos acompanhada de ascendente só viaja para fora da comarca com o parentesco comprovado documentalmente; não exigi-lo consuma a infração da transportadora (ECA · Art. 83).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 42"
  },
  {
    "id": "real-fgv-oab34-q43",
    "leiId": "eca",
    "numero": "93",
    "ref": "ECA · Art. 93",
    "area": "Infância",
    "q": "José, diretor de uma entidade de acolhimento institucional, recebeu em sua instituição Maria, criança com 11 anos, em situação de verdadeiro desespero, narrando confusamente que havia sido vítima de abusos por parte do companheiro de sua mãe, e que esta nada havia feito para impedir o ato. Maria estava aos prantos e demonstrava sinais de ter sofrido violência. Procurado por José, você, como advogado(a), o orienta a",
    "alts": [
      "buscar imediato contato com a mãe de Maria, sem efetuar a institucionalização por meio de acolhimento emergencial sem que haja este prévio contato, por ser vedada tal providência.",
      "comunicar o fato ao Ministério Público incontinenti, pois não é permitido o acolhimento sem prévio encaminhamento por este órgão.",
      "oferecer acolhimento emergencial à Maria, comunicando ao Juiz da Infância e da Juventude tal medida, em no máximo, 24h.",
      "comunicar o fato ao Conselho Tutelar para, apenas mediante encaminhamento deste órgão, efetuar o o acolhimento."
    ],
    "certa": 2,
    "porque": "Em caráter excepcional e de urgência, a entidade pode acolher a criança sem prévia determinação da autoridade, comunicando o fato ao juiz em até 24 horas (ECA · Art. 93).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 43"
  },
  {
    "id": "real-fgv-oab34-q44",
    "leiId": "cdc",
    "numero": "51",
    "ref": "CDC · Art. 51",
    "area": "Consumidor",
    "q": "José procurou a instituição financeira Banco Bom com o objetivo de firmar contrato de penhor. Para tanto, depositou um colar de pérolas raras, adquirido por seus ascendentes e que passara por gerações até tornar-se sua pertença através de herança. O negócio deu-se na modalidade contrato de adesão, contendo cláusulas claras a respeito das obrigações pactuadas, inclusive com redação em destaque quanto à limitação do valor da indenização em caso de furto ou roubo, o que foi compreendido por José. Posteriormente, José procurou você, como advogado(a), apresentando dúvidas a respeito de diferentes pontos. Sobre os temas indagados, de acordo com o Código de Defesa do Consumidor, assinale a afirmativa correta.",
    "alts": [
      "A cláusula que limita o valor da indenização pelo furto ou roubo do bem empenhado é abusiva e nula, ainda que redigida com redação clara e compreensível por José e em destaque no texto, pois o que a vicia não é a compreensão redacional e sim o direito material indevidamente limitado.",
      "A cláusula que limita os direitos de José em caso de furto ou roubo é lícita, uma vez que redigida em destaque e com termos compreensíveis pelo consumidor, impondo-se a responsabilidade subjetiva da instituição financeira em caso de roubo ou furto por se tratar de ato praticado por terceiro, revelando fortuito externo.",
      "O negócio realizado não configura relação consumerista devendo ser afastada a incidência do Código de Defesa do Consumidor e aplicado o Código Civil em matéria de contratos de mútuo e de depósito, uma vez que inquestionável o dever de guarda e restituição do bem mediante pagamento do valor acordado no empréstimo.",
      "A cláusula que limita o valor da indenização pelo furto ou roubo do bem empenhado é lícita, desde que redigida com redação clara e compreensível e, em caso de furto ou roubo do colar, isso será considerado inadimplemento contratual e não falha na prestação do serviço, incidindo o prazo prescricional de 2 (dois) anos, caso seja necessário ajuizar eventual pleito indenizatório."
    ],
    "certa": 0,
    "porque": "É nula a cláusula que atenua a responsabilidade do fornecedor ou implica renúncia ou disposição de direitos do consumidor, ainda que destacada e compreensível (CDC · Art. 51).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 44"
  },
  {
    "id": "real-fgv-oab34-q45",
    "leiId": "cdc",
    "numero": "14",
    "ref": "CDC · Art. 14",
    "area": "Consumidor",
    "q": "Eleonora passeava de motocicleta por uma rodovia federal quando foi surpreendida por um buraco na estrada, em um trecho sob exploração por concessionária. Não tendo tempo de desviar, ainda que atenta ao limite de velocidade, passou pelo buraco do asfalto, desequilibrou-se e caiu, vindo a sofrer várias escoriações e danos materiais na moto. Os danos físicos exigiram longo período de internação, diversas cirurgias e revelaram reflexos de ordem estética. Você, como advogado(a), foi procurado(a) por Eleonora para ingressar com a medida judicial cabível diante do evento. À luz do Código de Defesa do Consumidor, você afirmou, corretamente, que",
    "alts": [
      "compete à Eleonora comprovar o nexo de causalidade entre a má conservação da via e o acidente sofrido, bem como a culpa da concessionária.",
      "aplica-se a teoria da responsabilidade civil subjetiva à concessionária.",
      "há relação de consumo entre Eleonora e a concessionária, cuja responsabilidade é objetiva.",
      "pela teoria do risco administrativo, afasta-se a incidência do CDC, aplicando-se a responsabilidade civil da Constituição Federal."
    ],
    "certa": 2,
    "porque": "A concessionária, fornecedora de serviços, responde independentemente de culpa pelos danos causados por defeitos na prestação, como a má conservação da via (CDC · Art. 14).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 45"
  },
  {
    "id": "real-fgv-oab34-q46",
    "leiId": "codigo-civil",
    "numero": "421-A",
    "ref": "CC · Art. 421-A",
    "area": "Empresarial",
    "q": "Em 2019 foram estabelecidas, inicialmente por medida provisória posteriormente convertida na Lei nº 13.874, normas de proteção à livre iniciativa e ao livre exercício de atividade econômica e disposições sobre a atuação do Estado como agente normativo e regulador. Em relação aos contratos empresariais, assinale a afirmativa correta.",
    "alts": [
      "Os contratos empresariais são presumidos paritários e simétricos, exceto diante da presença na relação jurídica de um empresário individual ou empresa individual de responsabilidade limitada.",
      "As partes negociantes poderão estabelecer parâmetros objetivos para a interpretação das cláusulas negociais e de seus pressupostos de revisão ou de resolução.",
      "A alocação de riscos definida pelas partes deverá ser respeitada e observada, porém até o ponto em que o Estado julgue, discricionariamente, que deve intervir no exercício da atividade econômica.",
      "A revisão contratual ocorrerá de maneira excepcional e ilimitada sempre que uma das partes for vulnerável, sendo que, no caso de microempresas e empresas de pequeno porte, essa presunção é absoluta."
    ],
    "certa": 1,
    "porque": "Nos contratos civis e empresariais, as partes podem estabelecer parâmetros objetivos para a interpretação das cláusulas e de seus pressupostos de revisão ou resolução (CC · Art. 421-A).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 46"
  },
  {
    "id": "real-fgv-oab34-q48",
    "leiId": "falencias",
    "numero": "71",
    "ref": "Lei 11.101/2005 · Art. 71",
    "area": "Empresarial",
    "q": "Tibagi Verduras e Legumes Ltda. requereu sua recuperação judicial no juízo do seu principal estabelecimento, localizado em Apucarana/PR. Na petição inicial informou sua condição de microempresa, comprovando na documentação acostada seu enquadramento legal e que apresentará, oportunamente, plano especial de recuperação. Considerando as informações prestadas e as disposições da legislação sobre o plano especial de recuperação, assinale a única afirmativa correta.",
    "alts": [
      "A sociedade devedora poderá oferecer aos credores quirografários, inclusive àqueles decorrentes de repasse de recursos oficiais, o pagamento em até 36 (trinta e seis) parcelas mensais, iguais e sucessivas, acrescidas de juros equivalentes à taxa SELIC, podendo propor o abatimento do valor das dívidas.",
      "O plano especial de recuperação deverá prever que o devedor realize o pagamento da primeira parcela aos credores sujeitos à recuperação, no prazo máximo de 360 (trezentos e sessenta) dias, contados da data da concessão da recuperação judicial.",
      "A sociedade limitada não poderá incluir no plano especial os credores titulares de propriedade fiduciária de bens móveis ou imóveis, proprietários em contrato de compra e venda com reserva de domínio, que terão preservadas as condições contratuais e as disposições legais.",
      "Por se tratar de devedora microempresa e em razão do tratamento favorecido que lhe é dispensado, o plano especial de recuperação poderá ser apresentado em até 60 (sessenta) dias, contados da data do pedido de recuperação, admitida uma única prorrogação e por igual prazo."
    ],
    "certa": 2,
    "porque": "O plano especial de recuperação abrange os créditos existentes na data do pedido, excetuados, entre outros, os previstos nos §§ 3º e 4º do art. 49, como os de credores fiduciários (Lei 11.101/2005 · Art. 71).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 48"
  },
  {
    "id": "real-fgv-oab34-q49",
    "leiId": "sociedades-anonimas",
    "numero": "16",
    "ref": "Lei 6.404/1976 · Art. 16",
    "area": "Empresarial",
    "q": "Na companhia fechada Gráfica Redenção da Serra S/A, o estatuto prevê a criação de classes de ações ordinárias em função de (I) conversibilidade em ações preferenciais e (II) atribuição de voto plural na razão de 5 (cinco) votos por 1 (uma) ação ordinária. Ao analisar a cláusula estatutária você conclui que ela é",
    "alts": [
      "parcialmente válida, pois é nula a atribuição de voto plural a qualquer classe de ação ordinária, porém é possível a conversibilidade em ações preferenciais.",
      "parcialmente nula, pois é válida no tocante a atribuição de voto plural, já que não excede o limite de 10 (dez) votos por ação, e nula no tocante à conversibilidade em ações preferenciais.",
      "plenamente válida, pois ambos os parâmetros adotados pelo estatuto (voto plural e conversão em ações preferenciais) são possíveis e lícitos nas companhias fechadas.",
      "totalmente nula, pois são vedadas tanto a conversibilidade de ações ordinárias em preferenciais quanto a atribuição de voto plural nas companhias fechadas."
    ],
    "certa": 2,
    "porque": "As ações ordinárias de companhia fechada podem ser de classes diversas em função de conversibilidade em preferenciais e de atribuição de voto plural (Lei 6.404/1976 · Art. 16).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 49"
  },
  {
    "id": "real-fgv-oab34-q50",
    "leiId": "codigo-civil",
    "numero": "1094",
    "ref": "CC · Art. 1.094",
    "area": "Empresarial",
    "q": "A sociedade cooperativa é dotada de características próprias que lhe atribuem singularidade em relação a outros tipos societários, dentre elas o critério de distribuição de resultados. Das alternativas abaixo, assinale a única que indica corretamente tal critério.",
    "alts": [
      "A distribuição dos resultados é realizada proporcionalmente ao valor da quota-parte de cada sócio, salvo disposição diversa do estatuto.",
      "A distribuição dos resultados é realizada proporcionalmente ao valor dos bens conferidos por cada cooperado, para formação do capital social.",
      "A distribuição dos resultados é realizada proporcionalmente ao valor das operações efetuadas pelo sócio com a sociedade, podendo ser atribuído juro fixo ao capital realizado.",
      "A distribuição dos resultados é realizada proporcionalmente à contribuição de cada cooperado, para formação dos Fundos de Reserva e de Assistência Técnica Educacional e Social."
    ],
    "certa": 2,
    "porque": "Na sociedade cooperativa, os resultados se distribuem proporcionalmente ao valor das operações efetuadas pelo sócio com a sociedade, podendo ser atribuído juro fixo ao capital realizado (CC · Art. 1.094).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 50"
  },
  {
    "id": "real-fgv-oab34-q51",
    "leiId": "cpc",
    "numero": "623",
    "ref": "CPC · Art. 623",
    "area": "Processo",
    "q": "Fernando é inventariante do espólio de Marcos, seu irmão mais velho. A irmã de ambos, Maria, requereu a remoção de Fernando do cargo de inventariante ao juízo de sucessões, sustentando que Fernando está se apropriando de verbas pertencentes ao espólio, e instruiu seu pedido com extratos bancários de conta corrente de titularidade de Fernando, com registro de vultosos depósitos. O juiz, entendendo relevante a alegação de Maria, sem a oitiva de Fernando, nos próprios autos do processo de inventário, determinou sua remoção e nomeou Maria como nova inventariante. A este respeito, assinale a afirmativa correta.",
    "alts": [
      "O magistrado agiu corretamente, pois, comprovado o desvio de bens do espólio em favor do inventariante, cabe sua imediata remoção, independentemente de oitiva prévia.",
      "A remoção de Fernando depende, cumulativamente, da instauração de incidente de remoção, apenso aos autos do inventário, e da outorga do direito de defesa e produção de provas.",
      "Maria não pode requerer a remoção de Fernando do cargo de inventariante, pois somente o cônjuge supérstite possui legitimidade para requerer a remoção de inventariante.",
      "O desvio de bens em favor do inventariante não é causa que dê ensejo à sua remoção."
    ],
    "certa": 1,
    "porque": "Requerida a remoção do inventariante, ele é intimado para defender-se e produzir provas, em incidente que corre em apenso aos autos do inventário (CPC · Art. 623).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 51"
  },
  {
    "id": "real-fgv-oab34-q52",
    "leiId": "cpc",
    "numero": "554",
    "ref": "CPC · Art. 554",
    "area": "Processo",
    "q": "Pedro possui uma fazenda contígua à de Vitório. Certo dia, Pedro identificou que funcionários de Vitório estavam retirando parte da cerca divisória entre as fazendas, de modo a aumentar a área da fazenda de Vitório e reduzir a sua. Inconformado, Pedro ajuizou ação de interdito proibitório, pelo procedimento especial das ações possessórias, com pedido para que Vitório se abstenha de ocupar a área de sua fazenda, bem como indenização pelos gastos com a colocação de nova cerca divisória, de modo a retomar a linha divisória antes existente entre as fazendas. O juiz, entendendo que a pretensão de Pedro é de reintegração de posse, julga procedente o pedido, determinando que Vitório retire a cerca divisória que seus funcionários colocaram, bem como indenize Pedro em relação ao valor gasto com a colocação de nova cerca divisória. Você, como advogada(o) de Vitório, analisou a sentença proferida. Assinale a opção que indica corretamente sua análise.",
    "alts": [
      "O juiz violou o princípio da congruência, pois não é dado ao juiz conceder prestação diversa da pretendida pelo autor da demanda.",
      "O pedido de condenação do réu ao pagamento de indenização deveria ser extinto sem resolução do mérito, pois não é lícita a cumulação de pedidos em sede de ações possessórias.",
      "Na hipótese, houve aplicação da fungibilidade das ações possessórias.",
      "Houve inadequação da via eleita, pois a ação cabível seria a ação de demarcação de terras particulares."
    ],
    "certa": 2,
    "porque": "A propositura de uma ação possessória em vez de outra não obsta a que o juiz outorgue a proteção correspondente àquela cujos pressupostos estejam provados: fungibilidade possessória (CPC · Art. 554).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 52"
  },
  {
    "id": "real-fgv-oab34-q53",
    "leiId": "cpc",
    "numero": "674",
    "ref": "CPC · Art. 674",
    "area": "Processo",
    "q": "Paulo é possuidor com animus domini, há 35 (trinta e cinco) anos, de apartamento situado no Município X. O referido imóvel foi adquirido da construtora do edifício mediante escritura pública, a qual não foi levada a registro, tendo havido pagamento integral do preço. Em processo movido por credor da construtora do edifício, a qual é proprietária do bem perante o Registro de Imóveis, foi deferida a penhora do apartamento em fase de cumprimento de sentença, a qual foi averbada junto à matrícula do imóvel 6 (seis) meses após a publicação da decisão que determinou tal penhora no órgão oficial de publicações. Na hipótese, assinale a opção que indica a medida processual cabível para a defesa dos interesses de Paulo.",
    "alts": [
      "Propositura de ação de oposição, buscando se opor ao credor da construtora e à medida por ele requerida.",
      "Ajuizamento de embargos de terceiro, buscando atacar a medida constritiva em face do imóvel adquirido.",
      "Formular pedido de habilitação nos autos do processo movido pelo credor da construtora, para a defesa de seus interesses.",
      "Interposição de agravo de instrumento em face da decisão que determinou a penhora do bem, buscando reformá-la."
    ],
    "certa": 1,
    "porque": "Quem, não sendo parte, sofre constrição sobre bem que possui pode requerer seu desfazimento por meio de embargos de terceiro (CPC · Art. 674).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 53"
  },
  {
    "id": "real-fgv-oab34-q54",
    "leiId": "cpc",
    "numero": "1036",
    "ref": "CPC · Art. 1.036",
    "area": "Processo",
    "q": "Diante da multiplicidade de recursos especiais fundados em idêntica questão de direito, o Desembargador 3º Vice-Presidente do Tribunal de Justiça do Estado do Rio de Janeiro seleciona dois dos recursos e os remete ao Superior Tribunal de Justiça para fins de afetação, determinando a suspensão de todos os processos pendentes que tramitam no respectivo Estado que versem sobre a mesma matéria. Uma vez recebido o recurso representativo da controvérsia, o Ministro Relator resolve proferir decisão de afetação. Após seu trâmite, o recurso é julgado pela Corte Especial do Superior Tribunal de Justiça, que fixa a tese jurídica. Diante da situação hipotética acima descrita, assinale a afirmativa correta.",
    "alts": [
      "A tese jurídica fixada pelo Superior Tribunal de Justiça por ocasião do julgamento dos recursos especiais representativos da controvérsia não poderá ser alterada ou superada no futuro, em qualquer hipótese, nem mesmo pelo próprio Superior Tribunal de Justiça.",
      "Para a formação de seu convencimento acerca da controvérsia objeto do recursos especiais repetitivos, o Ministro Relator não poderá admitir a participação de terceiros, na qualidade de amicus curiae, e tampouco realizar audiências públicas para a qualificação do contraditório.",
      "A controvérsia objeto dos recursos especiais submetidos ao rito dos repetitivos não poderá ter natureza de direito processual, mas apenas de direito material.",
      "A escolha dos recursos feita pelo 3º Vice-Presidente do Tribunal de Justiça do Estado do Rio de Janeiro não possuía o efeito de vincular o Ministro Relator no Superior Tribunal de Justiça, que, se entendesse pertinente, poderia ter selecionado outros recursos representativos da controvérsia."
    ],
    "certa": 3,
    "porque": "A escolha dos recursos representativos pelo tribunal de origem não vincula o relator no tribunal superior, que pode selecionar outros (CPC · Art. 1.036).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 54"
  },
  {
    "id": "real-fgv-oab34-q55",
    "leiId": "constituicao-federal",
    "numero": "105",
    "ref": "CF/88 · Art. 105",
    "area": "Processo",
    "q": "Em ação coletiva ajuizada pela Associação Brasileira XYZ, foi proferida sentença que julgou improcedentes os pedidos formulados na petição inicial. Em segunda instância, o tribunal negou provimento à apelação interposta pela Associação Brasileira XYZ e manteve a sentença proferida. A Associação, contudo, notou que um outro tribunal do país, em específico, decidiu sobre questão de direito similar de forma distinta, tendo atribuído interpretação diversa à mesma norma infraconstitucional federal. A respeito da hipótese narrada, assinale a opção que apresenta a medida judicial a ser adotada pela Associação Brasileira XYZ.",
    "alts": [
      "Interposição de recurso especial fundado em dissídio jurisprudencial, devendo a Associação recorrente comprovar no recurso a divergência entre o acórdão recorrido e o julgado do outro tribunal, além de mencionar as circunstâncias que identifiquem ou assemelhem os casos confrontados.",
      "Interposição de embargos de divergência direcionados ao Superior Tribunal de Justiça, no intuito de uniformizar o entendimento divergente dos tribunais.",
      "Pedido de instauração de incidente de assunção de competência, ainda que se trate de divergência entre tribunais sobre questão de direito sem relevância e repercussão social.",
      "Pedido de instauração de incidente de resolução de demandas repetitivas direcionado a relator de turma do Superior Tribunal de Justiça, com o objetivo de uniformizar o entendimento divergente dos tribunais."
    ],
    "certa": 0,
    "porque": "Cabe recurso especial ao STJ quando a decisão recorrida der à lei federal interpretação divergente da que lhe haja dado outro tribunal (CF/88 · Art. 105).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 55"
  },
  {
    "id": "real-fgv-oab34-q56",
    "leiId": "cpc",
    "numero": "485",
    "ref": "CPC · Art. 485",
    "area": "Processo",
    "q": "Adriana ajuizou ação de cobrança em face de Ricardo, para buscar o pagamento de diversos serviços de arquitetura por ela prestados e não pagos. Saneado o feito, o juízo de primeiro grau determinou a produção de prova testemunhal, requerida como indispensável pela autora, intimando-a para apresentar o seu rol de testemunhas, com nome e endereço. Transcorrido mais de 1 (um) mês, Adriana, embora regularmente intimada daquela decisão, manteve-se inerte, não tendo fornecido o rol contendo a identificação de suas testemunhas. Diante disso, o juízo determinou a derradeira intimação da autora para dar andamento ao feito, no prazo de 5 (cinco) dias, sob pena de extinção. Essa intimação foi feita pelo Diário da Justiça, na pessoa de seu advogado constituído nos autos. Findo o prazo sem manifestação, foi proferida, a requerimento de Ricardo, sentença de extinção do processo sem resolução de mérito, tendo em vista o abandono da causa pela autora por mais de 30 (trinta) dias, condenando Adriana ao pagamento das despesas processuais e dos honorários advocatícios. Na qualidade de advogado de Adriana, sobre essa sentença assinale a afirmativa correta.",
    "alts": [
      "Está incorreta, pois, para que o processo seja extinto por abandono, o CPC exige prévia intimação pessoal da parte autora para promover os atos e as diligências que lhe incumbir, no prazo de 5 (cinco) dias.",
      "Está correta, pois, para que o processo seja extinto por abandono, o CPC exige, como único requisito, o decurso de mais de 30 (trinta) dias sem que haja manifestação da parte autora.",
      "Está incorreta, pois, para que o processo seja extinto por abandono, o CPC exige, como único requisito, o decurso de mais de 60 (sessenta) dias sem que haja manifestação da parte autora.",
      "Está incorreta, pois o CPC não prevê hipótese de extinção do processo por abandono da causa pela parte autora."
    ],
    "certa": 0,
    "porque": "A extinção por abandono da causa por mais de 30 dias exige prévia intimação pessoal da parte para suprir a falta em 5 dias (CPC · Art. 485).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 56"
  },
  {
    "id": "real-fgv-oab34-q57",
    "leiId": "juizados",
    "numero": "30",
    "ref": "Lei 9.099/1995 · Art. 30",
    "area": "Processo",
    "q": "João Eustáquio, após passar por situação vexatória promovida por Lucia Helena, decide procurar um advogado. Após narrar os fatos, o advogado de João Eustáquio promove uma ação indenizatória em face de Lucia Helena, no Juizado Especial Cível de Sousa/PB. Lucia Helena, devidamente representada por seu advogado, apresenta contestação de forma oral, bem como apresenta uma reconvenção contra João Eustáquio. João Eustáquio, indignado com tal situação, questiona se é válida a defesa processual promovida por Lucia Helena. Como advogado de João Eustáquio, nos termos da Lei nº 9.099/95, assinale a afirmativa correta.",
    "alts": [
      "A contestação pode ser apresentada de forma oral, porém não se admitirá a apresentação de reconvenção.",
      "A contestação não pode ser apresentada de forma oral, sendo somente permitida de forma escrita. Além disso, não se admitirá a apresentação de reconvenção.",
      "A reconvenção pode ser apresentada, prezando pelo princípio da eventualidade, porém a contestação deve ser feita de forma escrita.",
      "A contestação pode ser apresentada de forma oral, bem como é cabível a apresentação de reconvenção."
    ],
    "certa": 0,
    "porque": "Nos juizados especiais, a contestação pode ser oral ou escrita, mas não se admite reconvenção (Lei 9.099/1995 · Art. 30).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 57"
  },
  {
    "id": "real-fgv-oab34-q58",
    "leiId": "codigo-penal",
    "numero": "60",
    "ref": "CP · Art. 60",
    "area": "Penal",
    "q": "Em um mesmo contexto, por meio de uma ação fracionada, Carlos praticou dois crimes autônomos cujas sanções penais, previstas no Código Penal, são de pena privativa de liberdade e pena de multa cumulativa. No momento de fixar a multa de cada um dos crimes, reconhecido o concurso formal, o magistrado aplicou a pena máxima de 360 dias para ambas as infrações penais, sendo determinado que o valor do dia-multa seria o máximo de 05 salários-mínimos, considerando, em ambos os momentos, a gravidade em concreto do delito. A pena privativa de liberdade aplicada, contudo, por não ultrapassar 04 anos, foi substituída por duas restritivas de direitos. Carlos, intimado da sentença, procura você, como advogado(a), informando não ter condições de arcar com a multa aplicada, já que recebe apenas R$2.000,00 (dois mil reais) mensais. Na ocasião, o(a) advogado(a) de Carlos deverá esclarecer ao seu cliente que",
    "alts": [
      "poderá ser buscada a redução do valor do dia-multa e da quantidade de dias aplicada, tendo em vista que em ambos os momentos deverá considerar o magistrado a capacidade econômica financeira do réu e não a gravidade em concreto do fato, podendo o próprio juiz do conhecimento deixar de aplicar multa com base na situação de pobreza do acusado.",
      "poderá ser buscada a redução do valor do dia-multa, que deverá considerar a capacidade econômica financeira do agente, ainda que a quantidade de dias-multa possa valorizar a gravidade em concreto do fato.",
      "poderá haver conversão da pena de multa em privativa de liberdade em caso de não pagamento injustificado da mesma.",
      "poderá a pena de multa de um dos delitos ser majorada de 1/6 a 2/3, de acordo com as previsões do Código Penal, diante do concurso formal de crimes, afastada a soma das penas."
    ],
    "certa": 1,
    "porque": "Na fixação da pena de multa, o juiz deve atender principalmente à situação econômica do réu, sobretudo no valor do dia-multa (CP · Art. 60).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 58"
  },
  {
    "id": "real-fgv-oab34-q59",
    "leiId": "codigo-penal",
    "numero": "13",
    "ref": "CP · Art. 13",
    "area": "Penal",
    "q": "Após ter sido exonerado do cargo em comissão que ocupava há mais de dez anos, Lúcio, abatido com a perda financeira que iria sofrer, vai a um bar situado na porta da repartição estadual em que trabalhava e começa a beber para tentar esquecer os problemas financeiros que viria a encontrar. Duas horas depois, completamente embriagado, na saída do trabalho, encontra seu chefe Plínio, que fora o responsável por sua exoneração. Assim, com a intenção de causar a morte de Plínio, resolve empurrá-lo na direção de um ônibus que trafegava pela rua, vindo a vítima efetivamente a ser atropelada. Levado para o hospital totalmente consciente, mas com uma lesão significativa na perna a justificar o recebimento de analgésicos, Plinio vem a falecer, reconhecendo o auto de necropsia que a causa da morte foi unicamente envenenamento, decorrente de erro na medicação que lhe fora ministrada ao chegar ao hospital, já que o remédio estaria fora de validade e sequer seria adequado no tratamento da perna da vítima. Lúcio foi denunciado, perante o Tribunal do Júri, pela prática do crime de homicídio consumado, imputando a denúncia a agravante da embriaguez preordenada. Confirmados os fatos, no momento das alegações finais da primeira fase do procedimento do Tribunal do Júri, sob o ponto de vista técnico, a defesa deverá pleitear",
    "alts": [
      "o afastamento da agravante da embriaguez, ainda que adequada a pronúncia pelo crime de homicídio consumado.",
      "o afastamento, na pronúncia, da forma consumada do crime, bem como o afastamento da agravante da embriaguez.",
      "o afastamento, na pronúncia, da forma consumada do crime, ainda que possível a manutenção da agravante da embriaguez.",
      "a desclassificação para o crime de lesão corporal seguida de morte, bem como o afastamento da agravante da embriaguez."
    ],
    "certa": 1,
    "porque": "A superveniência de causa relativamente independente que, por si só, produziu a morte exclui a imputação do resultado consumado (CP · Art. 13).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 59"
  },
  {
    "id": "real-fgv-oab34-q60",
    "leiId": "codigo-penal",
    "numero": "155",
    "ref": "CP · Art. 155",
    "area": "Penal",
    "q": "Gabriel, funcionário há 20 (vinte) dias de uma loja de eletrodomésticos, soube, por terceira pessoa, que Ricardo, seu amigo de longa data, pretendia furtar o estabelecimento em que trabalhava, após o encerramento do expediente daquele dia, apenas não decidindo o autor do fato como faria para ingressar no local sem acionar o alarme. Ciente do plano de Ricardo, Gabriel, pretendendo facilitar o ato de seu amigo, sem que aquele soubesse, ao sair do trabalho naquele dia, deixou propositalmente aberto o portão de acesso à loja, desligando os alarmes. Ricardo, ao chegar ao local, percebeu o portão de acesso aberto, entrou no estabelecimento e furtou diversos bens de seu interior. Após investigação, todos os fatos são descobertos. Os proprietários do estabelecimento lesado, então, procuram a assistência de um advogado, esclarecendo que tomaram conhecimento de que Ricardo, após o crime, falecera em razão de doença pré-existente. Considerando apenas as informações expostas, o advogado deverá esclarecer aos lesados que Gabriel poderá ser responsabilizado pelo crime de",
    "alts": [
      "furto qualificado pelo concurso de pessoas.",
      "furto simples, sem a qualificadora do concurso de pessoas em razão da ausência do elemento subjetivo.",
      "furto simples, sem a qualificadora do concurso de pessoas em razão da contribuição ter sido inócua para a consumação delitiva.",
      "favorecimento real, mas não poderá ser imputado o crime de furto, simples ou qualificado."
    ],
    "certa": 0,
    "porque": "Quem facilita a subtração alheia, deixando aberto o acesso e desligando o alarme, concorre para o furto, qualificado pelo concurso de pessoas (CP · Art. 155).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 60"
  },
  {
    "id": "real-fgv-oab34-q61",
    "leiId": "codigo-penal",
    "numero": "288",
    "ref": "CP · Art. 288",
    "area": "Penal",
    "q": "Rômulo, 35 anos, José, 28 anos e Guilherme, 15 anos, durante 3 (três) meses, reuniram-se, na casa da mãe do adolescente, para discutirem a prática de crimes considerados de menor potencial ofensivo. Ao descobrir o objetivo das reuniões, a mãe de Guilherme informou os fatos à autoridade policial, que instaurou procedimento investigatório. Concluídas as investigações e confirmados os fatos, o Ministério Público ofereceu denúncia, em face de Rômulo e José, pelo crime de organização criminosa com causa de aumento pelo envolvimento do adolescente. Considerando apenas as informações narradas, a defesa de Rômulo e José poderá pleitear, sob o ponto de vista técnico,",
    "alts": [
      "a desclassificação para o crime de associação criminosa, apesar de possível a aplicação da causa de aumento pelo envolvimento de adolescente.",
      "o afastamento da causa de aumento pelo envolvimento de adolescente, apesar de possível a condenação pelo crime de constituição de organização criminosa.",
      "a absolvição dos réus, já que, considerando a inimputabilidade de Guilherme, não poderiam responder nem pela constituição de organização criminosa nem pela associação criminosa.",
      "a desclassificação para o crime de associação criminosa, não havendo previsão de causa de aumento pelo envolvimento de adolescente, mas tão só se houvesse emprego de arma de fogo."
    ],
    "certa": 0,
    "porque": "Associarem-se três ou mais pessoas para cometer crimes é associação criminosa, com aumento de pena se houver participação de adolescente (CP · Art. 288).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 61"
  },
  {
    "id": "real-fgv-oab34-q62",
    "leiId": "codigo-penal",
    "numero": "140",
    "ref": "CP · Art. 140",
    "area": "Penal",
    "q": "Durante uma festa de confraternização entre amigos da faculdade, em 1º de junho de 2020, começou uma discussão entre Plinio e Carlos, tendo a mãe de Plínio procurado intervir para colocar fim à briga. Nesse momento, Carlos passou a ofender a mãe de Plinio, chamando-a de “macumbeira”, que “deveria estar em um terreiro”. Revoltadas, pessoas que presenciaram o ocorrido compareceram ao Ministério Público e narraram os fatos. A mãe de Plinio disse, em sua residência, que não pretendia manter discórdia com colegas do filho, não tendo comparecido à Delegacia e nem ao órgão ministerial para tratar do evento. O Ministério Público, em 2 de dezembro de 2020, denunciou Carlos pelo crime de racismo, trazido pela Lei nº 7.716/89. Você, como advogado(a) de Carlos, deverá alegar, em sua defesa, que deverá",
    "alts": [
      "ocorrer extinção da punibilidade, pois não houve a indispensável representação da vítima, apesar de, efetivamente, o crime praticado ter sido de racismo.",
      "haver desclassificação para o crime de injúria simples, que é de ação penal privada, não tendo o Ministério Público legitimidade para oferecimento da denúncia.",
      "haver desclassificação para o crime de injúria qualificada pela utilização de elementos referentes à religião, que é de ação penal privada, não tendo o Ministério Público legitimidade para oferecimento de denúncia.",
      "haver desclassificação para o crime de injúria qualificada pela utilização de elementos referentes à religião, que é de ação penal pública condicionada, justificando extinção da punibilidade por não ter havido representação por parte da vítima."
    ],
    "certa": 3,
    "porque": "Injúria com elementos referentes à religião é qualificada e de ação penal pública condicionada à representação da vítima (CP · Art. 140).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 62"
  },
  {
    "id": "real-fgv-oab34-q64",
    "leiId": "cpp",
    "numero": "158",
    "ref": "CPP · Art. 158",
    "area": "Processo",
    "q": "Lorena, em 01/01/2019, foi violentamente agredida por seu ex-companheiro Manuel, em razão de ciúmes do novo relacionamento, o que teria deixado marcas em sua barriga. Policiais militares compareceram ao local dos fatos, após gritos da vítima, e encaminharam os envolvidos à Delegacia, destacando os agentes da lei que não presenciaram a briga e nem verificaram se Lorena estava ou não lesionada. Por sua vez, Lorena, que não precisou de atendimento médico, disse não ter interesse em ver o autor do fato processado, já que seria pai de suas filhas, não esclarecendo o ocorrido. Manuel, arrependido, porém, confessou a agressão na Delegacia, dizendo que desferiu um soco no estômago de Lorena, que lhe deixou marcas. A vítima foi para sua residência, sem realizar exame técnico, mas, com base na confissão de Manuel, foi o autor do fato denunciado pelo crime de lesão corporal praticada no contexto de violência doméstica e familiar contra a mulher (Art. 129, § 9º, do CP, na forma da Lei nº 11.340/06). Durante a instrução, foi juntada apenas a Folha de Antecedentes Criminais de Manuel, sem outras anotações, não comparecendo a vítima à audiência de instrução e julgamento. Os policiais confirmaram apenas que escutaram um grito de Lorena, não tendo presenciado os fatos. Manuel, em seu interrogatório, reitera a confissão realizada em sede policial. No momento das alegações finais, o novo advogado de Manuel, constituído após audiência, poderá pleitear",
    "alts": [
      "a absolvição sumária de seu cliente, tendo em vista que não houve a indispensável representação por parte da vítima e a lesão causada seria de natureza leve.",
      "a nulidade da decisão que recebeu a denúncia, tendo em vista que não houve a indispensável representação por parte da vítima e a lesão identificada foi de natureza leve.",
      "a absolvição de seu cliente, diante da ausência de laudo indicando a existência de lesão, não podendo a confissão do acusado suprir tal omissão.",
      "a suspensão condicional da pena, já que não se admite a substituição da pena privativa de liberdade por restritiva de direitos no crime, mas a representação da vítima era dispensável, assim como o corpo de delito."
    ],
    "certa": 2,
    "porque": "Quando a infração deixa vestígios, é indispensável o exame de corpo de delito, direto ou indireto, não podendo supri-lo a confissão do acusado (CPP · Art. 158).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 64"
  },
  {
    "id": "real-fgv-oab34-q65",
    "leiId": "cpp",
    "numero": "258",
    "ref": "CPP · Art. 258",
    "area": "Processo",
    "q": "Matheus está sendo investigado por suposta prática de crime de uso de documento público falso. Após representação da autoridade policial, o juiz deferiu que fosse realizada busca e apreensão na residência do investigado. Realizadas diversas diligências e concluído o procedimento investigatório, os autos foram encaminhados ao Ministério Público, ocasião em que Lúcia, promotora de justiça junto à 5ª Vara Criminal daquela mesma comarca, ofereceu denúncia imputando a Matheus a prática do crime do Art. 304 (uso de documento falso) do Código Penal. O magistrado recebeu a denúncia oferecida, e a defesa técnica de Matheus foi intimada, após citação, para a adoção das medidas cabíveis. Ocorre que o advogado de Matheus veio a tomar conhecimento que o denunciado devia R$ 2.000,00 (dois mil reais) a Lúcia, pois, em momento anterior, não havia prestado um serviço contratado e pago pela promotora de justiça. Considerando as informações narradas e de acordo com as previsões do Código de Processo Penal, o advogado de Matheus poderá",
    "alts": [
      "apresentar resposta à acusação, mas não exceção, tendo em vista que as causas de suspeição e impedimento do magistrado não são aplicáveis aos membros do Ministério Público.",
      "opor exceção de ilegitimidade da parte, diante da constatação de causa de impedimento do membro do Ministério Público que ofereceu denúncia.",
      "opor exceção de suspeição, diante da causa de impedimento do membro do Ministério Público que ofereceu a denúncia.",
      "opor exceção de suspeição, diante da constatação de causa de suspeição do membro do Ministério Público que ofereceu a denúncia."
    ],
    "certa": 3,
    "porque": "Aos órgãos do Ministério Público se estendem, no que lhes for aplicável, as prescrições relativas à suspeição dos juízes, como ser credor ou devedor de parte (CPP · Art. 258).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 65"
  },
  {
    "id": "real-fgv-oab34-q66",
    "leiId": "cpp",
    "numero": "366",
    "ref": "CPP · Art. 366",
    "area": "Processo",
    "q": "José, primário e de bons antecedentes, foi denunciado pela prática do crime de receptação simples (pena: 01 a 04 anos de reclusão e multa). Após ser certificado que o denunciado estava em local incerto e não sabido, foi publicado edital com objetivo de citá-lo. Mesmo após passado o prazo do edital, José não compareceu em juízo nem constituiu advogado. O magistrado, informado sobre o fato, determinou a suspensão do processo e do curso do prazo prescricional. Na mesma decisão, decretou a prisão preventiva de José, exatamente por ele não ter sido localizado para citação, além da produção de duas provas, antecipadamente: oitiva de Maria, senhora de 90 anos de idade, que se encontrava internada e com risco de falecer, e da vítima, Bruno, jovem de 22 anos, sob o fundamento de que o decurso do tempo poderia prejudicar essa oitiva e gerar esquecimento. José, dez dias após a decisão, veio a tomar conhecimento dos fatos e entrou em contato com seu advogado. Considerando apenas as informações expostas, o advogado de José deverá buscar o reconhecimento de que",
    "alts": [
      "a suspensão do processo após citação por edital foi legal, mas não a suspensão do prazo prescricional, já que o magistrado determinou a produção antecipada de provas.",
      "o magistrado poderia ter determinado a produção antecipada de provas em relação à Maria, mas não em relação à oitiva de Bruno, sendo, ainda, inadequada a decretação da prisão preventiva.",
      "a prisão foi decretada de maneira inadequada, mas a determinação da oitiva de Maria e de Bruno de maneira antecipada foi correta.",
      "não poderiam ser produzidas quaisquer provas antecipadas, já que o processo encontrava-se suspenso, apesar de legal a decretação da prisão preventiva."
    ],
    "certa": 1,
    "porque": "Citado por edital e não comparecendo o acusado, suspendem-se processo e prescrição, podendo o juiz determinar apenas a produção antecipada das provas consideradas urgentes (CPP · Art. 366).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 66"
  },
  {
    "id": "real-fgv-oab34-q67",
    "leiId": "cpp",
    "numero": "155",
    "ref": "CPP · Art. 155",
    "area": "Processo",
    "q": "Francisco foi preso em flagrante, logo após a prática de um crime de furto qualificado, pelo rompimento de obstáculo. Agentes públicos compareceram ao local dos fatos e constataram, por meio de exame pericial, o arrombamento do fecho da janela que protegia a residência de onde os bens foram subtraídos. No interior da Delegacia, em conversa informal com a autoridade policial, Francisco confessou a prática delitiva, fato que foi registrado em gravação de áudio no aparelho celular pessoal do Delegado. Quando ouvido formalmente, preferiu exercer o direito ao silêncio que lhe foi assegurado naquele momento. Francisco, reincidente, foi denunciado, sendo juntados pelo Ministério Público, já no início da ação penal, o laudo de exame de local que constatou o arrombamento e o áudio da confissão informal encaminhado pela autoridade policial. No momento das alegações finais, o advogado de Francisco, sob o ponto de vista técnico, deverá destacar que",
    "alts": [
      "a condenação não poderá se basear exclusivamente no laudo de exame de local, considerando que não foi produzido sob crivo do contraditório, e o áudio acostado, apesar de não poder ser considerado prova ilícita, se valorado na sentença, deverá justificar o reconhecimento da atenuante da pena da confissão.",
      "tanto o áudio com a confissão informal quanto o laudo de exame de local são provas lícitas, podendo, inclusive, o magistrado fundamentar eventual condenação com base exclusivamente no exame pericial produzido antes da instrução probatória.",
      "a confissão informal foi obtida de maneira ilícita, devendo ser o áudio desentranhado do processo, mas poderá o laudo pericial ser considerado em eventual sentença, apesar de produzido antes de ser instaurado o contraditório.",
      "tanto o áudio com a confissão informal quanto o laudo de exame de local são provas ilícitas, devendo ser desentranhados do processo."
    ],
    "certa": 2,
    "porque": "A confissão informal obtida sem as garantias do interrogatório é prova ilícita, mas o exame pericial, prova não repetível, pode ser valorado na sentença (CPP · Art. 155).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 67"
  },
  {
    "id": "real-fgv-oab34-q68",
    "leiId": "ctb",
    "numero": "301",
    "ref": "CTB · Art. 301",
    "area": "Penal",
    "q": "Ricardo, motorista profissional e legalizado para transporte escolar, conduzia seu veículo de trabalho por uma rua da Comarca de Celta (MS), sendo surpreendido com a travessia repentina de Igor que conduzia uma bicicleta, vindo com isso a atropelá-lo. Igor ficou caído no chão reclamando de muita dor no peito, não conseguindo levantar-se. Ricardo, diante das reclamações de dor da vítima, e com receio de agravar o seu estado de saúde, permaneceu no local e pediu ajuda ao Corpo de Bombeiros, ligando para o número 193. A polícia militar chegou, fez o teste em Ricardo para apurar a concentração de álcool por litro de sangue, sendo 0 (zero) o resultado de miligrama de álcool. Diante da situação de flagrância, Ricardo foi preso e, no dia seguinte, levado à audiência de custódia. Igor foi socorrido pelo Corpo de Bombeiros constatando-se no hospital, por exame de imagem, que a vítima havia fraturado 03 (três) costelas e o tornozelo direito, sendo operado com sucesso. Você, como advogado(a) de Ricardo, postularia",
    "alts": [
      "concessão da liberdade provisória, sem fiança, diante da legalidade da prisão, por se tratar de indiciado primário e de bons antecedentes, além de ter prestado imediato e integral socorro à vítima.",
      "somente a imposição da medida cautelar diversa da prisão, consistente no comparecimento periódico em juízo, diante da legalidade da prisão e considerando que a custódia cautelar deve ser a última medida imposta diante do princípio da proporcionalidade.",
      "relaxamento da prisão de Ricardo por ser ilegal, haja vista que prestou imediato e integral socorro à vítima.",
      "concessão da liberdade provisória, mediante fiança, arbitrado o menor valor legal, diante da legalidade da prisão, por ser o indiciado primário e de bons antecedentes, bem como em razão da sua capacidade econômica."
    ],
    "certa": 2,
    "porque": "Ao condutor que, em sinistro com vítima, presta pronto e integral socorro não se impõe prisão em flagrante nem se exige fiança (CTB · Art. 301).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 68"
  },
  {
    "id": "real-fgv-oab34-q69",
    "leiId": "cpp",
    "numero": "414",
    "ref": "CPP · Art. 414",
    "area": "Processo",
    "q": "Ao término da instrução criminal no processo em que Irineu foi denunciado pelo crime de homicídio doloso consumado que vitimou Alberto, o advogado de Irineu teve a palavra em audiência para fazer suas alegações finais (juízo de admissibilidade da acusação). No curso do inquérito policial o Delegado de Polícia representou ao juízo competente pelo incidente de insanidade mental, cujo laudo afirmou que, na data em que o crime foi praticado, Irineu era inteiramente incapaz de entender o caráter ilícito do fato. Ouvidas as testemunhas arroladas na denúncia, Roberta, cliente que estava no bar em que aconteceu o crime, declarou que Irineu tinha traços semelhantes àqueles da pessoa que efetuou o disparo de arma de fogo, mas não poderia afirmar com certeza a autoria. No mesmo sentido foi o depoimento de Laércio, que era garçom daquele estabelecimento comercial. Rui, que estava no caixa do bar, e Ana, a gerente, disseram não ter condições de reconhecer o réu. Irineu sempre negou a autoria do homicídio. Você, como advogado(a) de defesa de Irineu, em alegações finais, deve sustentar a tese de",
    "alts": [
      "nulidade do processo desde a decisão que determinou o exame de insanidade mental, pois o Delegado de Polícia não poderia representar pelo incidente de insanidade mental, por não ter qualidade de parte.",
      "absolvição sumária, em razão do laudo do exame de insanidade mental ter afirmado que Irineu era absolutamente incapaz, por doença mental, sem condições, à época, de entender o caráter ilícito do fato.",
      "impronúncia de Irineu, posto que a prova testemunhal não revelou a existência de indícios suficientes de autoria.",
      "despronúncia, em razão das declarações de Rui e Ana, que não reconheceram Irineu como autor do disparo de arma de fogo."
    ],
    "certa": 2,
    "porque": "Não havendo indícios suficientes de autoria, o juiz impronuncia o acusado, sem absolvição sumária (CPP · Art. 414).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 69"
  },
  {
    "id": "real-fgv-oab34-q70",
    "leiId": "clt",
    "numero": "73",
    "ref": "CLT · Art. 73",
    "area": "Trabalho",
    "q": "Rita trabalha, desde a contratação, das 22h às 5h, como recepcionista em um hospital. Tendo surgido uma vaga no horário diurno, a empresa pretende transferir Rita para o horário diurno. Diante disso, de acordo com o entendimento consolidado da jurisprudência do TST, assinale a afirmativa correta.",
    "alts": [
      "A alteração do turno de trabalho do empregado é vedada, pois implica redução remuneratória pela perda do respectivo adicional.",
      "A alteração do turno noturno para o diurno é lícita, mesmo com a supressão do adicional noturno.",
      "A alteração de turno depende do poder diretivo do empregador, mas o adicional noturno não pode ser suprimido.",
      "A alteração do turno de trabalho será lícita, desde que haja a incorporação definitiva do adicional ao salário de Rita."
    ],
    "certa": 1,
    "porque": "O adicional noturno remunera o trabalho executado entre 22 horas e 5 horas; transferido o empregado para o turno diurno, é lícita a supressão do adicional (CLT · Art. 73).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 70"
  },
  {
    "id": "real-fgv-oab34-q71",
    "leiId": "clt",
    "numero": "75-D",
    "ref": "CLT · Art. 75-D",
    "area": "Trabalho",
    "q": "Júlia é analista de sistemas de uma empresa de tecnologia e solicitou ao empregador trabalhar remotamente. Sobre a pretensão de Júlia, observados os termos da CLT, assinale a afirmativa correta.",
    "alts": [
      "O teletrabalho só pode ser assim considerado se a prestação de serviços for totalmente fora das dependências da empresa.",
      "O ajuste entre Júlia e seu empregador poderá ser tácito, assim como ocorre com o próprio contrato de trabalho.",
      "O computador e demais utilidades que se fizerem necessárias para o trabalho remoto de Júlia não integrarão sua remuneração.",
      "O ajuste entre as partes para o trabalho remoto deverá ser por mútuo consentimento, assim como o retorno ao trabalho presencial."
    ],
    "certa": 2,
    "porque": "As utilidades fornecidas para o trabalho remoto, previstas em contrato escrito, não integram a remuneração do empregado (CLT · Art. 75-D).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 71"
  },
  {
    "id": "real-fgv-oab34-q72",
    "leiId": "clt",
    "numero": "74",
    "ref": "CLT · Art. 74",
    "area": "Trabalho",
    "q": "Milton possui uma fábrica de massas que conta com 23 (vinte e três) empregados. Em fevereiro de 2021, Milton conversou individualmente com cada empregado e propôs, para trazer maior agilidade, que dali em diante cada qual passasse a marcar ponto por exceção, ou seja, só marcaria a eventual hora extra realizada. Assim, caso a jornada fosse cumprida dentro das 8 (oito) horas diárias, não haveria necessidade de marcação. Diante da concordância, foi feito um termo individual para cada empregado, que foi assinado. Sobre a hipótese apresentada, de acordo com o disposto na CLT, assinale a afirmativa correta.",
    "alts": [
      "O acordo é inválido, porque somente poderia ser feito por norma coletiva, e não individual.",
      "O acerto é válido, porque o registro de ponto por exceção à jornada regular de trabalho pode ser feito por meio de acordo individual.",
      "A alteração, para ter validade, depende da homologação do Poder Judiciário, por meio de uma homologação de acordo extrajudicial.",
      "Para o acerto da marcação por exceção, é obrigatória a criação de uma comisssão de empregados, que irá negociar com o empregador, e, em contrapartida, a empresa deve conceder alguma vantagem."
    ],
    "certa": 1,
    "porque": "É permitida a utilização de registro de ponto por exceção à jornada regular de trabalho por meio de acordo individual escrito (CLT · Art. 74).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 72"
  },
  {
    "id": "real-fgv-oab34-q73",
    "leiId": "clt",
    "numero": "58-A",
    "ref": "CLT · Art. 58-A",
    "area": "Trabalho",
    "q": "Determinada sociedade empresária propôs, em 2022, a um grupo de candidatos a emprego, um contrato de trabalho no qual a duração máxima seria de 30 (trinta) horas semanais, sem a possibilidade de horas extras. Como alternativa, propôs um contrato com duração de 26 (vinte e seis) horas semanais, com a possiblidade de, no máximo, 6 (seis) horas extras semanais. Um dos candidatos consultou você, na qualidade de advogado(a), sobre os contratos de trabalho oferecidos. Assinale a opção que apresenta, corretamente, sua resposta.",
    "alts": [
      "Os dois casos apresentam contratos de trabalho em regime de tempo parcial.",
      "No primeiro caso, trata-se de contrato de trabalho em regime de tempo parcial; no segundo, trata-se de contrato de trabalho comum, dada a impossibilidade de horas extras nessa modalidade contratual.",
      "Os dois casos não são contratos em regime de tempo parcial, já que o primeiro excede o tempo total de horas semanais e, o segundo, contém horas extras, o que não é cabível.",
      "Não se trata de contrato por tempo parcial, pois, na hipótese, admite-se tempo inferior ao limite máximo, quando na modalidade de regime por tempo parcial os contratos só poderão ter 30 (trinta) ou 26 (vinte e seis) horas."
    ],
    "certa": 0,
    "porque": "Tempo parcial é o de até 30 horas semanais sem horas suplementares, ou até 26 horas com acréscimo de até 6 horas suplementares semanais (CLT · Art. 58-A).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 73"
  },
  {
    "id": "real-fgv-oab34-q74",
    "leiId": "clt",
    "numero": "469",
    "ref": "CLT · Art. 469",
    "area": "Trabalho",
    "q": "Eduarda é auditora contábil e trabalha na sociedade empresarial Calculadora Certa Ltda., exercendo sua atividade junto aos vários clientes do seu empregador. Por necessidade de serviço, e tendo em vista a previsão expressa em seu contrato de trabalho, Eduarda será transferida por 4 (quatro) meses para um distante Estado da Federação, pois realizará a auditoria física no maior cliente do seu empregador. Considerando essa situação e os termos da CLT, assinale a afirmativa correta.",
    "alts": [
      "A transferência é nula, porque o empregado tem a expectativa de permanecer em um só lugar.",
      "A empregada pode ser transferida e receberá um adicional de 10% (dez por cento), que será incorporado ao seu salário mesmo após o retorno.",
      "A transferência somente será possível se houver prévia autorização judicial e, caso permitida, Eduarda fará jus a um adicional mínimo de 50% (cinquenta por cento).",
      "Eduarda poderá ser transferida e terá direito a um adicional não inferior a 25% (vinte e cinco por cento) sobre seu salário, enquanto estiver na outra localidade."
    ],
    "certa": 3,
    "porque": "Em caso de necessidade de serviço, a transferência provisória para localidade diversa obriga o empregador a pagar adicional não inferior a 25% dos salários (CLT · Art. 469).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 74"
  },
  {
    "id": "real-fgv-oab34-q75",
    "leiId": "clt",
    "numero": "457",
    "ref": "CLT · Art. 457",
    "area": "Trabalho",
    "q": "Na reclamação trabalhista movida por Paulo contra a sociedade empresária Moda Legal Ltda., o juiz prolator da sentença reconheceu que o autor tinha direito ao pagamento das comissões, que foram prometidas mas jamais honradas, mas indeferiu o pedido de integração das referidas comissões em outras parcelas (13º salário, férias e FGTS) diante da sua natureza indenizatória. Considerando a situação de fato e a previsão legal, assinale a afirmativa correta.",
    "alts": [
      "Correta a decisão, porque todas as verbas que são deferidas numa reclamação trabalhista possuem natureza indenizatória.",
      "Errada a decisão que indeferiu a integração, porque comissão tem natureza jurídica salarial, daí repercute em outras parcelas.",
      "Correta a decisão, pois num contrato de trabalho as partes podem atribuir a natureza das parcelas desde que haja acordo escrito neste sentido assinado pelo empregado.",
      "A decisão está parcialmente correta, porque a CLT determina que, no caso de reconhecimento judicial de comissões, metade delas terá natureza salarial."
    ],
    "certa": 1,
    "porque": "Integram o salário as comissões pagas pelo empregador, repercutindo nas demais parcelas (CLT · Art. 457).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 75"
  },
  {
    "id": "real-fgv-oab34-q76",
    "leiId": "clt",
    "numero": "899",
    "ref": "CLT · Art. 899",
    "area": "Trabalho",
    "q": "Beatriz foi empregada de uma entidade filantrópica por 2 (dois) anos e 3 (três) meses. Terminada a relação de emprego no final de 2021, Beatriz ajuizou reclamação trabalhista 1 (um) mês após, pelo procedimento sumaríssimo, postulando diversos direitos supostamente lesados, além de honorários advocatícios. Regularmente contestado e instruído, o pedido foi julgado procedente em parte, sendo que a ex-empregadora recorreu da sentença no prazo legal juntando o recolhimento das custas. Sobre essa hipótese, de acordo com o que dispõe a CLT, assinale a afirmativa correta.",
    "alts": [
      "O recurso terá o seguimento negado de plano, já que a ex-empregadora não efetuou o depósito recursal.",
      "O juiz deverá conceder prazo para que a recorrente sane o vício e efetue o recolhimento do depósito recursal, sob pena de deserção.",
      "O recurso terá seguimento normal e será apreciado desde que a recorrente recolha metade do depósito recursal até a apreciação do recurso pelo Relator.",
      "O recurso está com o preparo adequado porque, diante da natureza jurídica da ex-empregadora, ela é isenta do depósito recursal."
    ],
    "certa": 3,
    "porque": "São isentos do depósito recursal, entre outros, as entidades filantrópicas (CLT · Art. 899).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 76"
  },
  {
    "id": "real-fgv-oab34-q77",
    "leiId": "cpc",
    "numero": "910",
    "ref": "CPC · Art. 910",
    "area": "Trabalho",
    "q": "Ramon conseguiu, em uma reclamação trabalhista, a sentença de procedência parcial dos seus pedidos, sendo condenado o ex-empregador a pagar vários direitos, mediante condenação subsidiária da União como tomadora dos serviços. A sentença transitou em julgado nestes termos, houve liquidação regular e foi homologado o valor da dívida em R$15.000,00 (quinze mil reais), conforme cálculos apresentados pelo exequente. Ramon tentou executar por várias formas o ex-empregador, sem sucesso, e então requereu ao juiz o direcionamento da execução em face da União, que foi citada, mas discordou dos cálculos apresentados, reputando-os majorados. Diante da situação apresentada e dos termos da legislação em vigor, assinale a afirmativa correta.",
    "alts": [
      "Caberá à União depositar o valor da dívida e, então, no prazo legal, ajuizar embargos à execução.",
      "Se a União não depositar voluntariamente a quantia, terá bens penhorados no valor da dívida e, após, poderá ajuizar embargos à execução.",
      "A Lei prevê que sendo o ente público o devedor, ainda que subsidiário, bastará depositar metade do valor homologado para ajuizar embargos à execução.",
      "É desnecessária a garantia do juízo para a União ajuizar embargos à execução."
    ],
    "certa": 3,
    "porque": "Na execução contra a Fazenda Pública, ela é citada para opor embargos, sem prévia garantia do juízo ou penhora de bens públicos (CPC · Art. 910).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 77"
  },
  {
    "id": "real-fgv-oab34-q78",
    "leiId": "clt",
    "numero": "897",
    "ref": "CLT · Art. 897",
    "area": "Trabalho",
    "q": "Numa reclamação trabalhista que se encontra na fase de execução e diante da extrema complexidade dos cálculos, o juiz determinou a liquidação a cargo de um perito judicial. Apresentado o laudo, em que pese ambas as partes discordarem das contas apresentadas pelo especialista, elas foram homologadas pelo juiz. A sociedade empresária garantiu o juízo e ajuizou embargos à execução, enquanto o exequente apresentou impugnação à sentença de liquidação. O juiz julgou improcedentes ambas as ações, mantendo a homologação já feita. Somente a sociedade empresária interpôs agravo de petição no prazo legal. Sobre o caso, considerando os fatos narrados e o entendimento consolidado do TST, assinale a afirmativa correta.",
    "alts": [
      "No prazo de contrarrazões, o exequente poderá, querendo, interpor agravo de petição de forma adesiva.",
      "O recurso adesivo não é aceito na Justiça do Trabalho porque a CLT é omissa a respeito.",
      "Caberá ao exequente apenas apresentar contrarrazões, pois o recurso adesivo só tem cabimento para os recursos ordinário e de revista.",
      "Agravo de petição adesivo é aceito na seara trabalhista, sendo necessário que a matéria nele veiculada esteja relacionada com a do recurso interposto pela parte contrária."
    ],
    "certa": 0,
    "porque": "Do agravo de petição, cabível das decisões do juiz nas execuções, admite-se a forma adesiva no prazo das contrarrazões (CLT · Art. 897).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 78"
  },
  {
    "id": "real-fgv-oab34-q79",
    "leiId": "clt",
    "numero": "841",
    "ref": "CLT · Art. 841",
    "area": "Trabalho",
    "q": "Em 7 de fevereiro de 2022 (uma segunda-feira), Carlos ajuizou reclamação trabalhista pelo rito ordinário contra a Sociedade Empresária Calçados Ícaro Ltda., postulando vários direitos que afirma terem sido lesados ao longo dos 3 (três) anos nos quais trabalhou na empresa. A Vara para a qual o processo foi sorteado é extremamente organizada, tendo comprovadamente ocorrido a citação em 9 de fevereiro (quarta-feira) e designada a audiência una para o dia 11 de fevereiro (sexta-feira). Todos os dias da referida semana são úteis. Diante dos fatos e do que dispõe a CLT, assinale a afirmativa correta.",
    "alts": [
      "A audiência deve ser remarcada, se houver pedido do reclamado, porque não se observou prazo mínimo de 5 (cinco) dias úteis contados da citação.",
      "A Justiça do Trabalho deve primar pela celeridade, daí porque a designação de audiência breve é válida, pois respeitado o prazo legal de 48 (quarenta e oito) horas.",
      "Inválida a data marcada para a audiência porque a Lei determina um interregno mínimo de 8 (oito) dias úteis contados da citação.",
      "Se a audiência fosse na modalidade presencial não seria válida pelo curto espaço para deslocamento, mas se fosse telepresencial seria válida."
    ],
    "certa": 0,
    "porque": "O reclamado é notificado para comparecer à audiência de julgamento, que será a primeira desimpedida depois de 5 dias da citação (CLT · Art. 841).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 79"
  },
  {
    "id": "real-fgv-oab34-q80",
    "leiId": "clt",
    "numero": "896",
    "ref": "CLT · Art. 896",
    "area": "Trabalho",
    "q": "Plínio Barbosa ajuizou uma reclamação trabalhista em face de seu empregador. O valor da causa era de 30 (trinta) salários-mínimos, com valor vigente na data do ajuizamento da ação. O pedido único da ação está baseado em entendimento sumulado pelo TST, cabendo aplicação literal da Súmula. Ainda assim, o juiz de primeiro grau julgou improcedente o pedido. Você, na qualidade de advogado(a) de Plínio, apresentou o recurso cabível, mas o TRT respectivo manteve a decisão, sem que houvesse no acórdão dúvida, contradição, obscuridade ou contradição. Considerando que a decisão do TRT foi publicada numa segunda-feira, assinale a opção que indica a medida judicial que você adotaria para o caso.",
    "alts": [
      "Não cabe mais qualquer recurso em razão do tipo de procedimento da ação.",
      "Caberá recurso de agravo de instrumento.",
      "Caberá recurso de agravo de petição.",
      "Caberá recurso de revista."
    ],
    "certa": 3,
    "porque": "Cabe recurso de revista das decisões de TRT em recurso ordinário que contrariarem súmula de jurisprudência uniforme do TST (CLT · Art. 896).",
    "origem": "real",
    "fonte": "FGV · OAB 34º Exame · Questão 80"
  }
];
