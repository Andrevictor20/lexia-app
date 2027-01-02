// Questões REAIS de prova oficial pública — LOTE 8 (2027-01-02):
// FGV, Exame de Ordem Unificado OAB 27º (XXVII, 18/11/2018),
// 1ª fase, Tipo 1 (Branca).
// Caderno, gabarito preliminar retificado e comunicados
// oficiais (s.oab.org.br):
// 27 caderno Tipo 1
// https://s.oab.org.br/arquivos/2019/10/9f651111-3c54-4ed5-b5e8-31f3da3a2036.pdf
// 27 gabaritos preliminares (republicados com a retificação
// de 19/11/2018)
// https://s.oab.org.br/arquivos/2019/10/2f041f29-9c43-4409-9c32-171428a67b3a.pdf
// 27 comunicado de retificação do gabarito da questão 1 do
// Tipo 1, de B para A (19/11/2018)
// https://s.oab.org.br/arquivos/2019/10/001593a7-4c3f-4f59-b6e5-6dc920ea4f09.pdf
// 27 comunicado de anulação da questão 41 do Tipo 1
// (18/12/2018)
// https://s.oab.org.br/arquivos/2019/10/1cf6de62-cca7-406c-8dbc-6eeabb0d87d7.pdf
// Hashes SHA-256 conferidos na coleta:
// 27 caderno    62455a70a2a73e0960a515e102cee98a10036b1972be375ecf0cfc78b08e3f8e
// 27 gabarito   9a46a136c3b768e4f833dd89208c739421ec6cbe608ff8859d00c337edda93c8
// 27 retificação a8f140584146d8ea73e27dc2774960c4d90d3f7d6600e2c705811bd6fcc9ca8e
// 27 anulação   b596e05fbcc666c83cc02da45aa8316b87a8de789982560d5ecc10e5e73da185
// Nota sobre o gabarito: não foi localizado gabarito
// definitivo separado no s.oab.org.br; o gabarito usado é o
// preliminar republicado já com a retificação da questão 1
// do Tipo 1 (de B para A, comunicado de 19/11/2018), mantido
// com a anulação da questão 41 do Tipo 1 pelo comunicado
// oficial de 18/12/2018, com pontuação a todos os
// examinandos; a questão 41 consta com letra no gabarito
// preliminar, mas ficou fora, como as demais anuladas dos
// lotes anteriores. "certa" é o índice da letra do gabarito
// preliminar retificado do Tipo 1 (A=0, B=1, C=2, D=3).
// Examinadas 80; entraram 59 ligadas a artigo existente do
// pacote (31 leis).
// Fora: 21 — 1 anulada (questão 41), 2 de Filosofia
// (questões 9 e 10) e 18 sem artigo claro no pacote
// (questão 3: só Código de Ética e Disciplina sem âncora no
// EAOAB; questões 5 e 6: só Regulamento Geral sem âncora no
// EAOAB — desagravo público e não integração dos honorários
// de sucumbência do advogado empregado à remuneração;
// questão 19: Lei 9.504/1997 (cota de candidaturas por sexo);
// questão 20: Convenção de Viena sobre o Direito dos
// Tratados; questão 21: Lei 13.445/2017 (Migração);
// questão 27: Lei 8.987/1995 (concessões, princípio da
// atualidade); questão 28: Lei 12.462/2011 (Regime
// Diferenciado de Contratações, critérios de desempate);
// questão 31: empresa pública e composição do capital
// (Lei 13.303/2016 e Decreto-Lei 200/1967); questão 33:
// Lei 9.433/1997 (Política Nacional de Recursos Hídricos,
// outorga); questão 34: Lei 12.187/2009 (mercado de
// carbono); questão 35: Lei 12.965/2014 (Marco Civil da
// Internet, responsabilidade do provedor); questão 44:
// Lei 9.656/1998 (planos de saúde, carência em emergência);
// questão 48: Lei 5.474/1968 (duplicata, protesto);
// questão 49: Lei 8.955/1994 (franquia empresarial);
// questão 67: inquérito policial instaurado com base em
// denúncia anônima, jurisprudência sem artigo único claro;
// questão 70: Lei Complementar 150/2015 (empregado
// doméstico); questão 80: mandado de segurança contra
// decisão interlocutória trabalhista (Lei 12.016/2009 e
// Súmula 414 do TST, sem âncora clara no pacote)).
// Licença/uso: questão de exame público com fonte citada, tese do
// ato oficial (Lei 9.610/1998, art. 8º, IV); nenhuma licença da
// FGV/OAB foi concedida nem é alegada — uso comercial em app pago
// pede confirmação de advogado (ver ATRIBUICOES.md). Enunciado e
// alternativas são os da prova; o "porque" é da Lexia, ligado ao
// artigo do pacote. Alternativas são embaralhadas na exibição.
// Integração em questoes.ts é do coordenador (este arquivo ainda
// não é importado).
import type { Questao } from "./questoes.ts";

export const QUESTOES_REAIS_LOTE8_OAB27: Questao[] = [
  {
    "id": "real-fgv-oab27-q1",
    "leiId": "estatuto-advocacia",
    "numero": "1",
    "ref": "EAOAB · Art. 1º",
    "area": "Processo",
    "q": "Guilherme é bacharel em Direito, não inscrito na OAB como advogado. Ao se deparar com situações de ilegalidade que ameaçam a liberdade de locomoção de seus amigos César e João, e com situação de abuso de poder que ameaça direito líquido e certo de seu amigo Antônio, Guilherme, valendo-se de seus conhecimentos jurídicos, impetra habeas corpus em favor de César na Justiça Comum Estadual, em 1ª instância; habeas corpus em favor de Antônio, perante o Tribunal de Justiça, em 2ª instância; e mandado de segurança em favor de João, na Justiça Federal, em 1ª instância. Considerando o que dispõe o Estatuto da OAB acerca da atividade da advocacia, assinale a afirmativa correta.",
    "alts": [
      "Guilherme pode impetrar habeas corpus em favor de César, mas não pode impetrar habeas corpus em favor de Antônio, nem mandado de segurança em favor de João.",
      "Guilherme pode impetrar habeas corpus em favor de César e Antônio, mas não pode impetrar mandado de segurança em favor de João.",
      "Guilherme pode impetrar habeas corpus em favor de César e Antônio, e também pode impetrar mandado de segurança em favor de João.",
      "Guilherme pode impetrar mandado de segurança em favor de João, mas não pode impetrar habeas corpus em favor de César e Antônio."
    ],
    "certa": 0,
    "porque": "Não se inclui na atividade privativa de advocacia a impetração de habeas corpus em qualquer instância ou tribunal; já o mandado de segurança exige advogado, e o habeas corpus só protege a liberdade de locomoção, não direito líquido e certo de outra natureza (EAOAB · Art. 1º).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 1"
  },
  {
    "id": "real-fgv-oab27-q2",
    "leiId": "estatuto-advocacia",
    "numero": "16",
    "ref": "EAOAB · Art. 16",
    "area": "Processo",
    "q": "Ricardo Silva, Carlos Santos e Raul Azevedo são advogados e constituem a sociedade Silva, Santos e Azevedo Sociedade de Advogados, para exercício conjunto da profissão. A sociedade consolida-se como referência de atuação em determinado ramo do Direito. Anos depois, Carlos Santos falece e seus ex-sócios pretendem manter seu sobrenome na sociedade. Sobre a manutenção do sobrenome de Carlos Santos na sociedade, de acordo com o Estatuto e com o Regulamento Geral da OAB, assinale a afirmativa correta.",
    "alts": [
      "É permitida, desde que expressamente autorizada por seus herdeiros.",
      "É vedada, pois da razão social não pode constar o nome de advogado falecido.",
      "É permitida, desde que prevista tal possibilidade no ato constitutivo da sociedade ou na alteração contratual em vigor.",
      "É permitida, independentemente da previsão no ato constitutivo ou na alteração contratual em vigor, ou de autorização dos herdeiros, desde que autorizada pelo Conselho da respectiva Seccional."
    ],
    "certa": 2,
    "porque": "A razão social deve ter o nome de pelo menos um advogado responsável, podendo permanecer o de sócio falecido desde que prevista tal possibilidade no ato constitutivo da sociedade (EAOAB · Art. 16).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 2"
  },
  {
    "id": "real-fgv-oab27-q4",
    "leiId": "estatuto-advocacia",
    "numero": "7-A",
    "ref": "EAOAB · Art. 7º-A",
    "area": "Processo",
    "q": "A advogada Mariana, gestante, ao ingressar em certo Tribunal de Justiça, foi solicitada a passar por aparelho de raios X e por detector de metais. Considerando o caso narrado, de acordo com o Estatuto da Advocacia e da OAB, assinale a afirmativa correta.",
    "alts": [
      "Mariana tem o direito de não ser submetida a aparelho de raios X, embora deva passar pelo detector de metais, independentemente de motivação.",
      "Mariana tem o direito de não ser submetida a aparelho de raios X. Quanto ao detector de metais, deverá passar pelo aparelho apenas se evidenciada situação especial de segurança, em ato motivado.",
      "Mariana deverá, por medida de segurança, passar pelo aparelho de raios X e pelo detector de metais, a menos que haja contraindicação médica expressa.",
      "Mariana tem o direito, independentemente do teor da alegação sobre segurança, de não ser submetida ao detector de metais, nem ao aparelho de raios X."
    ],
    "certa": 3,
    "porque": "É direito da advogada gestante a entrada em tribunais sem ser submetida a detectores de metais e aparelhos de raios X (EAOAB · Art. 7º-A).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 4"
  },
  {
    "id": "real-fgv-oab27-q7",
    "leiId": "estatuto-advocacia",
    "numero": "8",
    "ref": "EAOAB · Art. 8º",
    "area": "Processo",
    "q": "Lúcio pretende se inscrever como advogado junto à OAB. Contudo, ocorre que ele passou por determinada situação conflituosa que foi intensamente divulgada na mídia, tendo sido publicado, em certos jornais, que Lúcio não teria idoneidade moral para o exercício das atividades de advogado. Considerando que Lúcio preenche, indubitavelmente, os demais requisitos para a inscrição, de acordo com o Estatuto da Advocacia e da OAB, assinale a afirmativa correta.",
    "alts": [
      "A inidoneidade moral apenas poderá ser suscitada junto à OAB por advogado inscrito e deve ser declarada por meio de decisão da diretoria do conselho competente, por maioria absoluta, em procedimento que observe os termos do processo disciplinar.",
      "A inidoneidade moral poderá ser suscitada junto à OAB por qualquer pessoa e deve ser declarada por meio de decisão de, no mínimo, dois terços dos votos de todos os membros do conselho competente, em procedimento que observe os termos do processo disciplinar.",
      "A inidoneidade moral apenas poderá ser suscitada junto à OAB por advogado inscrito e deve ser declarada por meio de decisão, por maioria absoluta, de todos os membros do conselho competente, em procedimento que observe os termos do processo disciplinar.",
      "A inidoneidade moral poderá ser suscitada junto à OAB por qualquer pessoa e deve ser declarada por meio de decisão, por maioria simples, do Tribunal de Ética e Disciplina do conselho competente, em procedimento que observe os termos do processo disciplinar."
    ],
    "certa": 1,
    "porque": "A inidoneidade moral pode ser suscitada por qualquer pessoa e deve ser declarada por decisão de, no mínimo, dois terços dos votos de todos os membros do conselho competente, em procedimento que observe os termos do processo disciplinar (EAOAB · Art. 8º).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 7"
  },
  {
    "id": "real-fgv-oab27-q8",
    "leiId": "estatuto-advocacia",
    "numero": "23",
    "ref": "EAOAB · Art. 23",
    "area": "Processo",
    "q": "Gilda, empregada terceirizada contratada pela sociedade empresária XX Ltda. para prestar serviços ao Município ABCD, procura o auxílio de Judite, advogada, para o ajuizamento de reclamação trabalhista em face do empregador e do tomador de serviços. Considerando a existência de decisão transitada em julgado que condenou os réus, solidariamente, ao pagamento de verbas de natureza trabalhista, assinale a afirmativa correta.",
    "alts": [
      "Em execução contra o Município ABCD, Judite terá direito autônomo a executar a sentença quanto aos honorários incluídos na condenação por arbitramento ou por sucumbência, podendo requerer que o precatório seja expedido em seu favor.",
      "Em caso de falência da sociedade empresária XX Ltda., os honorários arbitrados em favor de Judite serão considerados crédito privilegiado, sendo obrigatória sua habilitação perante o juízo falimentar.",
      "Em execução contra o Município ABCD, o juiz deve determinar que os honorários contratuais sejam pagos diretamente a Judite, desde que o contrato de honorários seja anexado aos autos após a expedição do precatório, exceto se Gilda provar que já os pagou.",
      "Judite poderá cobrar judicialmente os honorários contratuais devidos por Gilda, devendo renunciar ao mandato se, em sede de sentença, a demanda for julgada procedente."
    ],
    "certa": 0,
    "porque": "Os honorários incluídos na condenação, por arbitramento ou sucumbência, pertencem ao advogado, que tem direito autônomo para executar a sentença nessa parte, podendo requerer que o precatório seja expedido em seu favor (EAOAB · Art. 23).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 8"
  },
  {
    "id": "real-fgv-oab27-q11",
    "leiId": "constituicao-federal",
    "numero": "25",
    "ref": "CF/88 · Art. 25",
    "area": "Constitucional",
    "q": "Após cumprimento de todas as formalidades constitucionais e legais exigíveis, o Estado Alfa se desmembra (desmembramento por formação), ocasionando o surgimento de um novo Estado-membro: o Estado Beta. Preocupados com a possibilidade de isso influenciar nas grandes decisões políticas regionais, um grupo de cidadãos inicia um movimento exigindo a imediata elaboração de uma Constituição para o novo Estado Beta. Os líderes políticos locais, sem maiores conhecimentos sobre a temática, buscam assessoramento jurídico junto a advogados constitucionalistas, sendo-lhes corretamente informado que, segundo a inteligência do sistema jurídico-constitucional brasileiro,",
    "alts": [
      "com a criação do Estado Beta no âmbito da República Federativa do Brasil, passou este a fazer parte do pacto federativo, subordinando-se tão somente à Constituição Federal, e não a qualquer outra constituição.",
      "tendo passado o Estado Beta a ser reconhecido como um ente autônomo, adquiriu poderes para se estruturar por meio de uma Constituição, sem a necessidade desta se vincular a padrões de simetria impostos pela Constituição Federal.",
      "pelo fato de o Estado Beta ter sido reconhecido como um ente federado autônomo, passa a ter poderes para se estruturar por meio de uma Constituição, que deverá observar o princípio da simetria, conforme os padrões fixados na Constituição Federal.",
      "o reconhecimento do Estado Beta como um ente federado autônomo assegurou-lhe poderes para se estruturar por meio de uma Constituição, cujo texto, porém, não poderá se diferenciar daquele fixado pela Constituição Federal."
    ],
    "certa": 2,
    "porque": "Os Estados organizam-se e regem-se pelas Constituições e leis que adotarem, observados os princípios da Constituição Federal; o novo Estado-membro pode ter Constituição própria, respeitado o princípio da simetria (CF/88 · Art. 25).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 11"
  },
  {
    "id": "real-fgv-oab27-q12",
    "leiId": "constituicao-federal",
    "numero": "24",
    "ref": "CF/88 · Art. 24",
    "area": "Constitucional",
    "q": "O Estado Y, bastante conhecido pela exuberância de suas praias, que atraem milhares de turistas todos os anos, edita lei estadual impedindo a pesca de peixes regionais típicos, ameaçados de extinção, e limitando o transporte marítimo de passageiros. A partir da hipótese narrada, nos termos da Constituição da República Federativa do Brasil, assinale a afirmativa correta.",
    "alts": [
      "O Estado Y possui competência legislativa concorrente com a União para dispor sobre pesca, mas poderá legislar sobre transporte e navegação marítima, caso Lei Complementar federal o autorize.",
      "O Estado Y tem competência comum com os demais entes federados para legislar sobre a matéria; logo, a lei estadual é constitucional.",
      "A lei editada pelo Estado Y é inconstitucional, porque compete privativamente à União legislar sobre a proteção do meio ambiente e o controle da poluição.",
      "A lei editada pelo Estado Y é inconstitucional, porque trata de pesca e navegação marítima, que são de competência exclusiva da União, apesar de o Estado Y ter competência privativa para legislar sobre meio ambiente."
    ],
    "certa": 0,
    "porque": "Compete à União, aos Estados e ao Distrito Federal legislar concorrentemente sobre pesca; já o transporte e a navegação marítima são de competência privativa da União, que pode, por lei complementar, autorizar os Estados a legislar sobre questões específicas da matéria (CF/88 · Art. 24).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 12"
  },
  {
    "id": "real-fgv-oab27-q13",
    "leiId": "constituicao-federal",
    "numero": "5",
    "ref": "CF/88 · Art. 5º",
    "area": "Constitucional",
    "q": "Os produtores rurais do Município X organizaram uma associação civil sem fins lucrativos para dinamizar a exploração de atividade econômica pelos associados, bem como para fins de representá-los nas demandas de caráter administrativo e judicial. Anderson, proprietário de uma fazenda na região, passa a receber, mensalmente, carnê contendo a cobrança de uma taxa associativa, embora nunca tivesse manifestado qualquer interesse em ingressar na referida entidade associativa. Em consulta junto aos órgãos municipais, Anderson descobre que a associação de produtores rurais, embora tenha sido criada na forma da lei, jamais obteve autorização estatal para funcionar. Diante disso, procura um escritório de advocacia especializado, para pleitear, judicialmente, a interrupção da cobrança e a suspensão das atividades associativas. Sobre a questão em comento, assinale a afirmativa correta.",
    "alts": [
      "Anderson pode pleitear judicialmente a interrupção da cobrança, a qual revela-se indevida, pois ninguém pode ser compelido a associar-se ou a permanecer associado, ressaltando-se que a falta de autorização estatal não configura motivo idôneo para a suspensão das atividades da associação.",
      "As associações representativas de classes gozam de proteção absoluta na ordem constitucional, de modo que podem ser instituídas independentemente de autorização estatal e apenas terão suas atividades suspensas quando houver decisão judicial com trânsito em julgado.",
      "A Constituição de 1988 assegura a plena liberdade de associação para fins lícitos, vedando apenas aquelas de caráter paramilitar, de modo que Anderson não pode insurgir-se contra a cobrança, vez que desempenha atividade de produção e deve associar-se compulsoriamente.",
      "A liberdade associativa, tendo em vista sua natureza de direito fundamental, não pode ser objeto de qualquer intervenção do Poder Judiciário, de modo que Anderson apenas poderia pleitear administrativamente a interrupção da cobrança dos valores que entende indevidos."
    ],
    "certa": 0,
    "porque": "Ninguém pode ser compelido a associar-se ou a permanecer associado, e a criação de associações independe de autorização, sendo vedada a interferência estatal em seu funcionamento; a cobrança é indevida e a falta de autorização não suspende a associação (CF/88 · Art. 5º).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 13"
  },
  {
    "id": "real-fgv-oab27-q14",
    "leiId": "constituicao-federal",
    "numero": "30",
    "ref": "CF/88 · Art. 30",
    "area": "Constitucional",
    "q": "A Lei X do Município Sigma estabelece que, em certo bairro, considerado área residencial, fica vedada a instalação de mais de um centro empresarial de grandes proporções, com área superior a 5.000 m² (cinco mil metros quadrados) e que reúna, em suas dependências, mais de 10 (dez) lojas distintas. Ante a existência de um estabelecimento comercial com tais características no bairro “Y”, a administradora Alfa, visando abrir um shopping center no mesmo bairro, procura você, na qualidade de advogado(a), para obter esclarecimentos quanto à viabilidade deste empreendimento. Diante da situação narrada, com base na ordem jurídico-constitucional vigente e na jurisprudência dos Tribunais Superiores, assinale a afirmativa correta.",
    "alts": [
      "Apenas a União tem competência para, por meio de lei e outros atos normativos, organizar o uso e a ocupação do solo; logo, apenas por esse motivo, a Lei X do Município Sigma é manifestamente inconstitucional.",
      "A Constituição da República de 1988 atribui aos Municípios competência para promover o zoneamento urbano, mas a Lei X do Município Sigma, ao impedir a instalação de estabelecimentos comerciais do mesmo ramo em determinada área, ofende o princípio da livre concorrência.",
      "A Constituição da República de 1988 dispõe ser competência estadual e distrital promover, no que couber, o adequado ordenamento territorial, mediante planejamento e controle do uso, do parcelamento e da ocupação do solo, não podendo a lei do Município Sigma dispor sobre a matéria.",
      "Compete privativamente à União dispor sobre o zoneamento urbano e legislar sobre Direito Civil e Comercial; logo, somente os Estados e o Distrito Federal poderiam ser autorizados, mediante lei complementar, a legislar sobre a matéria."
    ],
    "certa": 1,
    "porque": "Compete aos Municípios promover, no que couber, o adequado ordenamento territorial, mediante planejamento e controle do uso, do parcelamento e da ocupação do solo urbano; mas impedir a instalação de estabelecimentos comerciais do mesmo ramo em determinada área ofende a livre concorrência (CF/88 · Art. 30).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 14"
  },
  {
    "id": "real-fgv-oab27-q15",
    "leiId": "constituicao-federal",
    "numero": "84",
    "ref": "CF/88 · Art. 84",
    "area": "Constitucional",
    "q": "Em determinado órgão integrante da administração pública federal, vinculado ao Ministério da Fazenda, foi apurado que aproximadamente 100 (cem) cargos estavam vagos. O Presidente da República, mediante decreto, delegou ao Ministro da Fazenda amplos poderes para promover a reestruturação do aludido órgão público, inclusive com a possibilidade de extinção dos cargos vagos. Sobre a hipótese, com fundamento na ordem jurídico-constitucional vigente, assinale a afirmativa correta.",
    "alts": [
      "Somente mediante lei em sentido formal é admitida a criação e extinção de funções e cargos públicos, ainda que vagos; logo, o decreto presidencial é inconstitucional por ofensa ao princípio da reserva legal.",
      "A Constituição de 1988 atribui exclusivamente ao Presidente da República a possibilidade de, mediante decreto, dispor sobre a extinção de funções ou cargos públicos, não admitindo que tal competência seja delegada aos Ministros de Estado.",
      "O referido decreto presidencial se harmoniza com o texto constitucional, uma vez que o Presidente da República pode dispor, mediante decreto, sobre a extinção de funções ou cargos públicos, quando vagos, sendo permitida a delegação dessa competência aos Ministros de Estado.",
      "A Constituição de 1988 não permite que cargos públicos legalmente criados, ainda que vagos, sejam extintos, ressalvada a excepcional hipótese de excesso de gastos orçamentários com pessoal; portanto, o Decreto presidencial é inconstitucional."
    ],
    "certa": 2,
    "porque": "Compete privativamente ao Presidente da República dispor, mediante decreto, sobre a extinção de funções ou cargos públicos, quando vagos, podendo delegar essa atribuição aos Ministros de Estado (CF/88 · Art. 84).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 15"
  },
  {
    "id": "real-fgv-oab27-q16",
    "leiId": "constituicao-federal",
    "numero": "102",
    "ref": "CF/88 · Art. 102",
    "area": "Constitucional",
    "q": "O Supremo Tribunal Federal (STF), em decisão definitiva de mérito proferida em sede de Ação Direta de Inconstitucionalidade, declarou inconstitucional determinada lei do Estado Alfa. Meses após a referida decisão, o Estado Sigma, após regular processo legislativo e sanção do Governador, promulga uma lei estadual com teor idêntico àquele da lei federal que fora declarada inconstitucional pelo STF. Com base no ordenamento jurídico-constitucional vigente, assinale a afirmativa correta.",
    "alts": [
      "As decisões proferidas em sede de controle concentrado, como no caso da Ação Direta de Inconstitucionalidade, gozam de efeitos erga omnes e vinculam o Poder Legislativo e o Poder Executivo; logo, a inconstitucionalidade da lei do Estado Sigma pode ser arguída em reclamação ao STF.",
      "A norma editada pelo Estado Sigma, ao contrariar decisão definitiva de mérito proferida pela Suprema Corte, órgão de cúpula do Poder Judiciário ao qual compete, precipuamente, a guarda da Constituição, já nasce nula de pleno direito e não produz quaisquer efeitos.",
      "A decisão definitiva de mérito proferida pelo STF em sede de Ação Direta de Inconstitucionalidade não possui efeito vinculante, razão pela qual inexiste óbice à edição de lei estadual com teor idêntico àquele de outra lei estadual que fora declarada inconstitucional pela Suprema Corte.",
      "A referida decisão proferida pelo STF, declarando a inconstitucionalidade da lei do Estado Alfa, apenas vincula os demais órgãos do Poder Judiciário e a administração pública direta e indireta, não o Poder Legislativo em sua função típica de legislar; logo, pode ser proposta nova ADI."
    ],
    "certa": 3,
    "porque": "As decisões definitivas de mérito do STF nas ações diretas de inconstitucionalidade têm eficácia contra todos e efeito vinculante em relação aos demais órgãos do Poder Judiciário e à administração pública, não ao Poder Legislativo em sua função típica de legislar; contra a nova lei cabe nova ADI (CF/88 · Art. 102).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 16"
  },
  {
    "id": "real-fgv-oab27-q17",
    "leiId": "constituicao-federal",
    "numero": "35",
    "ref": "CF/88 · Art. 35",
    "area": "Constitucional",
    "q": "O Procurador-Geral de Justiça resolve representar perante o Tribunal de Justiça, solicitando intervenção estadual no Município Alfa, sob a alegação de que esse ente federado tem violado frontalmente diversos princípios, de reprodução obrigatória, indicados na Constituição Estadual. Com base na hipótese narrada, assinale a afirmativa correta.",
    "alts": [
      "A intervenção estadual no Município Alfa pode ser decretada, ex officio, pelo Governador de Estado, independentemente da representação.",
      "A intervenção estadual no Município Alfa dependerá de provimento do Tribunal de Justiça requisitando ao Governador de Estado que decrete a referida medida.",
      "A intervenção estadual não é possível, pois, devido à sua natureza excepcional, o rol previsto na Constituição da República não contempla a violação a princípios.",
      "A intervenção estadual no Município Alfa, após o acolhimento da representação pelo Tribunal de Justiça, ainda dependerá do controle político da Assembleia Legislativa Estadual."
    ],
    "certa": 1,
    "porque": "O Estado não intervirá em seus Municípios, exceto quando não forem observados princípios indicados na Constituição estadual; nesse caso, a intervenção dependerá de provimento do Tribunal de Justiça, requisitando ao Governador que a decrete (CF/88 · Art. 35).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 17"
  },
  {
    "id": "real-fgv-oab27-q18",
    "leiId": "inclusao",
    "numero": "28",
    "ref": "LBI · Art. 28",
    "area": "Social",
    "q": "Maria e João são pais de uma criança deficiente que utiliza cadeira de rodas. O casal, de classe média, optou por matricular o filho em uma escola particular. No ato da matrícula, foi-lhes informado, pela administração da escola, que teriam de pagar um valor adicional, uma vez que haveria um trabalho extraordinário, por parte da escola, para garantir o acesso dessa criança com deficiência, em igualdade de condições, a jogos e a atividades recreativas, esportivas e de lazer, no sistema escolar. Insatisfeitos com essa informação, Maria e João decidiram consultar você, como advogado(a), para saber se tal cobrança seria legalmente aceitável e se não haveria alguma proteção específica para pessoas com deficiência contra esse tipo de cobrança. Diante disso, assinale a opção que apresenta a resposta correta a ser dada ao casal.",
    "alts": [
      "A cobrança é aceitável e justificada, mesmo que desagrade ao casal, porque, de fato, a criança cadeirante precisará de atenção especial e ajuda para sua mobilidade. Nada na legislação pátria impede tal cobrança. A solução seria a matrícula da criança em uma escola pública.",
      "A cobrança do valor adicional na matrícula é moralmente reprovável, pois expressa um tipo de preconceito. Contudo, do ponto de vista estritamente legal, o caso se situa no campo da liberdade contratual das partes, não havendo vedação legal a tal cobrança.",
      "A Lei Brasileira de Inclusão da Pessoa com Deficiência admite esse tipo de cobrança, uma vez que reconhece o trabalho adicional a ser feito nas escolas, contudo prevê que as famílias hipossuficientes sejam isentadas dessa cobrança, sendo devido à escola uma compensação tributária.",
      "A escola particular deve adotar as medidas inclusivas previstas na lei, tais como garantir o acesso da criança com deficiência, em igualdade de condições, a jogos e a atividades recreativas, sendo vedada a cobrança de valores adicionais de qualquer natureza em suas anuidades, no cumprimento dessas medidas."
    ],
    "certa": 3,
    "porque": "As instituições privadas de ensino devem adotar as medidas inclusivas previstas na lei, garantindo o acesso da criança com deficiência, em igualdade de condições, a jogos e a atividades recreativas, esportivas e de lazer, sendo vedada a cobrança de valores adicionais de qualquer natureza em suas mensalidades, anuidades e matrículas (LBI · Art. 28).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 18"
  },
  {
    "id": "real-fgv-oab27-q22",
    "leiId": "constituicao-federal",
    "numero": "157",
    "ref": "CF/88 · Art. 157",
    "area": "Tributário",
    "q": "A União concedeu isenção de Imposto sobre a Renda aos portadores da doença Beta. João e Maria são portadores da referida doença, sendo João servidor público do Estado ABC e Maria, servidora pública do Município XYZ. Em razão de retenção indevida do tributo, João e Maria desejam propor ação de restituição de Imposto sobre a Renda retido na fonte. Com base nesse relato, assinale a afirmativa correta.",
    "alts": [
      "João e Maria devem ajuizar ação em face da União, sendo a competência da Justiça Federal.",
      "João deve ajuizar ação em face do Estado ABC, enquanto Maria deve ajuizar ação em face do Município XYZ, sendo a competência da Justiça Estadual.",
      "João deve ajuizar ação em face da União e do Estado ABC e Maria, em face da União e do Município XYZ, sendo a competência da Justiça Federal.",
      "João e Maria devem ajuizar ação em face do respectivo ente empregador, sendo a competência da Justiça Federal, tendo em vista o interesse da União."
    ],
    "certa": 1,
    "porque": "Pertence aos Estados e aos Municípios o produto da arrecadação do imposto de renda incidente na fonte sobre rendimentos por eles pagos; a restituição do retido indevidamente é pedida ao ente empregador, na Justiça Estadual (CF/88 · Art. 157).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 22"
  },
  {
    "id": "real-fgv-oab27-q23",
    "leiId": "constituicao-federal",
    "numero": "153",
    "ref": "CF/88 · Art. 153",
    "area": "Tributário",
    "q": "O Município M resolve ele mesmo fiscalizar e cobrar o Imposto sobre a Propriedade Territorial Rural (ITR) dos imóveis rurais localizados em seu território. Acerca desse cenário, assinale a afirmativa correta.",
    "alts": [
      "O ITR não pode ser fiscalizado e cobrado pelo Município M, por se tratar de tributo de competência da União.",
      "O Município M poderá optar, na forma da lei, por fiscalizar e cobrar diretamente o ITR.",
      "A fiscalização e a cobrança do ITR pelo Município M autorizam-no a reter 50% do produto da arrecadação do imposto, como contraprestação pela fiscalização e cobrança no lugar da União.",
      "A partir da opção por fiscalizar e cobrar o ITR, o Município M passa a ter competência para alterar as alíquotas do imposto, inclusive para sua redução."
    ],
    "certa": 1,
    "porque": "O imposto sobre a propriedade territorial rural, de competência da União, pode ser fiscalizado e cobrado pelos Municípios que assim optarem, na forma da lei, hipótese em que lhes cabe a totalidade do produto da arrecadação (CF/88 · Art. 153).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 23"
  },
  {
    "id": "real-fgv-oab27-q24",
    "leiId": "ctn",
    "numero": "156",
    "ref": "CTN · Art. 156",
    "area": "Tributário",
    "q": "A sociedade empresária ABC, atuante na área de prestação de serviços de limpeza, em dificuldades financeiras, não estava conseguindo realizar o pagamento dos tributos federais. Diante disso, ela se ofereceu à Administração Pública Federal para realizar o pagamento dos tributos mediante prestação direta de serviços de limpeza em prédios públicos ou, alternativamente, transferir para o Fisco um imóvel de sua propriedade. A respeito desse cenário, assinale a afirmativa correta.",
    "alts": [
      "As propostas são inadmissíveis, pois os tributos somente podem ser pagos em dinheiro.",
      "As propostas são admissíveis, em razão do princípio da menor onerosidade para o devedor (favor debitoris).",
      "A proposta de transferência de imóvel do contribuinte para a Fazenda Pública Federal para pagamento de tributo é admissível por expressa permissão legal.",
      "A proposta de prestação direta de serviços para pagamento de tributo é admissível, em circunstâncias excepcionais, como forma subsidiária de garantia do recebimento do crédito pela Fazenda Pública."
    ],
    "certa": 2,
    "porque": "Extinguem o crédito tributário, entre outras hipóteses, o pagamento e a dação em pagamento em bens imóveis, na forma e condições estabelecidas em lei; a prestação direta de serviços não é forma de extinção do crédito (CTN · Art. 156).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 24"
  },
  {
    "id": "real-fgv-oab27-q25",
    "leiId": "ctn",
    "numero": "32",
    "ref": "CTN · Art. 32",
    "area": "Tributário",
    "q": "Em dezembro de 2017, João adquiriu o domínio útil de um terreno de marinha. No ano de 2018, foi surpreendido com a chegada de duas notificações: uma da Secretaria de Patrimônio da União (SPU), para pagamento do foro anual à União; outra do Município, contendo a cobrança do IPTU do imóvel. Acerca desse cenário, assinale a afirmativa correta.",
    "alts": [
      "A cobrança do IPTU é devida, pois o titular do domínio útil também é contribuinte do IPTU.",
      "A dupla cobrança é indevida, pois, tratando-se do mesmo imóvel, a base de cálculo e o fato gerador do foro anual e do IPTU seriam idênticos, configurando um bis in idem vedado em matéria tributária.",
      "A cobrança do IPTU é indevida, pois, sendo o imóvel de propriedade da União, goza da imunidade recíproca.",
      "Como ambos os tributos (foro anual e IPTU) destinam-se a entes federados distintos, é admissível a dupla cobrança."
    ],
    "certa": 0,
    "porque": "O IPTU tem como fato gerador a propriedade, o domínio útil ou a posse de bem imóvel por natureza ou acessão física localizado na zona urbana do Município; o titular do domínio útil também é contribuinte do imposto (CTN · Art. 32).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 25"
  },
  {
    "id": "real-fgv-oab27-q26",
    "leiId": "ctn",
    "numero": "137",
    "ref": "CTN · Art. 137",
    "area": "Tributário",
    "q": "A pessoa jurídica Sigma teve lavrado contra si um auto de infração. A autuação fiscal lhe impôs multa pela falta de exibição de notas fiscais durante um determinado período. Após ser citada em sede de execução fiscal, a pessoa jurídica Sigma alegou, em embargos à execução, que não apresentou as notas fiscais porque elas haviam sido furtadas por seu antigo gerente geral, que, com elas, praticara ilícito criminal, tendo sido, por isso, condenado na esfera penal por sonegação fiscal e furto daquelas notas. Com base nessa narrativa, no que tange ao pagamento da multa tributária, assinale a afirmativa correta.",
    "alts": [
      "A responsabilidade é pessoal do antigo gerente por ter cometido infração conceituada na lei como crime.",
      "A empresa deve arcar com o pagamento da multa, sendo possível, posteriormente, uma ação de regresso em face do antigo gerente geral.",
      "O antigo gerente não pode ser responsabilizado na esfera cível/tributária, por já ter sido condenado na esfera penal.",
      "O caso é de responsabilidade solidária, por ter a empresa nomeado o antigo gerente para cargo de tamanha confiança."
    ],
    "certa": 0,
    "porque": "A responsabilidade por infrações é pessoal do agente quando a infração é conceituada por lei como crime, como no furto das notas fiscais pelo antigo gerente, condenado na esfera penal (CTN · Art. 137).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 26"
  },
  {
    "id": "real-fgv-oab27-q29",
    "leiId": "constituicao-federal",
    "numero": "40",
    "ref": "CF/88 · Art. 40",
    "area": "Administrativo",
    "q": "Desde 1980, Jorge é docente em determinada universidade federal, ocupando o cargo efetivo de professor titular na Faculdade de Direito. No início do ano 2000, foi designado para ocupar a chefia de patrimônio da mesma instituição de ensino, cargo comissionado que exerce cumulativamente com o de professor. Mesmo tendo cumprido os requisitos para a aposentadoria voluntária do cargo efetivo, decide permanecer em atividade, até atingir a idade-limite para a aposentadoria compulsória. Com base na situação narrada, assinale a afirmativa correta.",
    "alts": [
      "A aposentadoria compulsória, que ocorrerá aos 70 (setenta) anos de idade, só atingirá o cargo de professor. Neste caso, inexistindo impedimentos infraconstitucionais, Jorge poderá continuar exercendo a chefia de patrimônio.",
      "A aposentadoria compulsória, que ocorrerá aos 75 (setenta e cinco) anos de idade, só atingirá o cargo de professor. Neste caso, inexistindo impedimentos infraconstitucionais, Jorge poderá continuar exercendo a chefia de patrimônio.",
      "Não cabe ao Tribunal de Contas da União apreciar, para fins de registro, a legalidade da(s) aposentadoria(s) compulsória(s) concedida(s), tendo em vista que a atribuição constitucional somente diz respeito às aposentadorias voluntárias ou por invalidez permanente.",
      "Cabe ao Tribunal de Contas da União apreciar, para fins de registro, a legalidade das admissões de pessoal, tanto as que envolvem provimento de cargo efetivo quanto as que dizem respeito a provimento de cargo em comissão."
    ],
    "certa": 1,
    "porque": "O servidor titular de cargo efetivo será aposentado compulsoriamente aos setenta e cinco anos de idade, na forma de lei complementar; a compulsória atinge o cargo efetivo de professor, não o cargo em comissão de chefia (CF/88 · Art. 40).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 29"
  },
  {
    "id": "real-fgv-oab27-q30",
    "leiId": "constituicao-federal",
    "numero": "21",
    "ref": "CF/88 · Art. 21",
    "area": "Administrativo",
    "q": "A União construiu uma usina nuclear para fins de geração de energia elétrica. A fim de minimizar os riscos de acidentes relacionados à utilização do urânio, foram empregados, no empreendimento, os mais modernos e seguros equipamentos. Do mesmo modo, o pessoal designado para trabalhar na usina recebeu todos os treinamentos exigidos nas legislações brasileira e internacional. Entretanto, em decorrência de uma intensa, imprevisível e excepcional chuva que caiu na região, parte da usina ficou alagada. Isso gerou superaquecimento nas instalações, fato que culminou na liberação de um pequeno volume de gases radioativos armazenados, causando náuseas e vômitos na população que mora próxima à usina. Com base na situação narrada, assinale a afirmativa correta.",
    "alts": [
      "A União não pode ser responsabilizada pelos danos causados à população, tendo em vista a ausência de culpa (responsabilidade subjetiva) por parte do Poder Público.",
      "Em razão de as chuvas constituírem um evento imprevisível e excepcional, não se cogita a responsabilidade da União pelos danos causados à população.",
      "A União pode ser responsabilizada pelas consequências advindas do vazamento de gases radioativos, independentemente de culpa, pois a responsabilidade é objetiva.",
      "A União não pode ser responsabilizada pelos danos causados à população, dado competir aos Estados a exploração dos serviços e das instalações nucleares, cabendo a eles a responsabilidade pelos danos."
    ],
    "certa": 2,
    "porque": "Compete à União explorar os serviços e instalações nucleares, e a responsabilidade civil por danos nucleares independe da existência de culpa; o vazamento de gases radioativos gera responsabilidade objetiva da União (CF/88 · Art. 21).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 30"
  },
  {
    "id": "real-fgv-oab27-q32",
    "leiId": "licitacoes",
    "numero": "125",
    "ref": "Lei 14.133/2021 · Art. 125",
    "area": "Administrativo",
    "q": "Após a contratação, sob o regime de empreitada por preço unitário, da sociedade empresária Faz de Tudo Ltda. para a construção do novo edifício-sede de uma agência reguladora, a Administração verifica que os quantitativos constantes da planilha orçamentária da licitação – e replicados pela contratada – são insuficientes para executar o empreendimento tal como projetado. Por isso, será necessário aumentar as quantidades de alguns serviços. Em termos financeiros, o acréscimo será de 20% – que corresponde a R$ 2.000.000,00 – em relação ao valor inicial atualizado do contrato. Com base na situação narrada, assinale a afirmativa correta.",
    "alts": [
      "O acréscimo de serviços poderá ser combinado apenas verbalmente, não sendo necessária sua redução a termo.",
      "Por se tratar de cláusula exorbitante, mesmo que a sociedade empresária Faz de Tudo Ltda. não concorde com o acréscimo, a alteração poderá ser determinada unilateralmente pela Administração.",
      "O contratado só está obrigado a aceitar os acréscimos de até 15% (quinze por cento) em relação ao valor inicial atualizado do contrato; superado esse limite, a alteração só pode ocorrer com o consentimento da sociedade empresária Faz de Tudo Ltda.",
      "Diante da deficiência do projeto básico, a Administração deve obrigatoriamente anular o contrato após serem oportunizados o contraditório e a ampla defesa à sociedade empresária Faz de Tudo Ltda."
    ],
    "certa": 1,
    "porque": "Nas alterações unilaterais, o contratado é obrigado a aceitar, nas mesmas condições contratuais, acréscimos de até vinte e cinco por cento do valor inicial atualizado do contrato nas obras; o acréscimo de vinte por cento pode ser determinado unilateralmente pela Administração (Lei 14.133/2021 · Art. 125).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 32"
  },
  {
    "id": "real-fgv-oab27-q36",
    "leiId": "codigo-civil",
    "numero": "167",
    "ref": "CC · Art. 167",
    "area": "Civil",
    "q": "Arnaldo foi procurado por sua irmã Zulmira, que lhe ofereceu R$ 1 milhão para adquirir o apartamento que ele possui na orla da praia. Receoso, no entanto, que João, o locatário que atualmente ocupa o imóvel e por quem Arnaldo nutre profunda antipatia, viesse a cobrir a oferta, exercendo seu direito de preferência, propôs a Zulmira que constasse da escritura o valor de R$ 2 milhões, ainda que a totalidade do preço não fosse totalmente paga. Realizado nesses termos, o negócio",
    "alts": [
      "pode ser anulado no prazo decadencial de dois anos, em virtude de dolo.",
      "é viciado por erro, que somente pode ser alegado por João.",
      "é nulo em virtude de simulação, o que pode ser suscitado por qualquer interessado.",
      "é ineficaz, em razão de fraude contra credores, inoponíveis seus efeitos perante João."
    ],
    "certa": 2,
    "porque": "É nulo o negócio jurídico simulado, como o que declara preço maior que o real para inviabilizar o direito de preferência do locatário, e a nulidade pode ser suscitada por qualquer interessado (CC · Art. 167).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 36"
  },
  {
    "id": "real-fgv-oab27-q37",
    "leiId": "codigo-civil",
    "numero": "1973",
    "ref": "CC · Art. 1.973",
    "area": "Civil",
    "q": "Em 2010, Juliana, sem herdeiros necessários, lavrou testamento público deixando todos os seus bens para sua prima, Roberta. Em 2016, Juliana realizou inseminação artificial heteróloga e, nove meses depois, nasceu Carolina. Em razão de complicações no parto, Juliana faleceu poucas horas após o procedimento. Sobre a sucessão de Juliana, assinale a afirmativa correta.",
    "alts": [
      "Carolina herdará todos os bens de Juliana.",
      "Roberta herdará a parte disponível e Carolina, a legítima.",
      "Roberta herdará todos os bens de Juliana.",
      "A herança de Juliana será declarada jacente."
    ],
    "certa": 0,
    "porque": "Sobrevindo descendente sucessível ao testador, que não o tinha ou não o conhecia quando testou, rompe-se o testamento em todas as suas disposições, se esse descendente sobreviver ao testador; Carolina, filha superveniente, herda todos os bens (CC · Art. 1.973).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 37"
  },
  {
    "id": "real-fgv-oab27-q38",
    "leiId": "codigo-civil",
    "numero": "422",
    "ref": "CC · Art. 422",
    "area": "Civil",
    "q": "Renata financiou a aquisição de seu veículo em 36 parcelas e vinha pagando pontualmente todas as prestações. Entretanto, a recente perda de seu emprego fez com que não conseguisse manter em dia a dívida, tendo deixado de pagar, justamente, as duas últimas prestações (35ª e 36ª). O banco que financiou a aquisição, diante do inadimplemento, optou pela resolução do contrato. Tendo em vista o pagamento das 34 parcelas anteriores, pode-se afirmar que a conduta da instituição financeira viola o princípio da boa-fé, em razão do(a)",
    "alts": [
      "dever de mitigar os próprios danos.",
      "proibição de comportamento contraditório (venire contra factum proprium).",
      "adimplemento substancial.",
      "dever de informar."
    ],
    "certa": 2,
    "porque": "Os contratantes são obrigados a guardar, na conclusão e na execução do contrato, os princípios de probidade e boa-fé; resolver o financiamento após o pagamento de trinta e quatro das trinta e seis parcelas viola a boa-fé pelo adimplemento substancial (CC · Art. 422).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 38"
  },
  {
    "id": "real-fgv-oab27-q39",
    "leiId": "codigo-civil",
    "numero": "187",
    "ref": "CC · Art. 187",
    "area": "Civil",
    "q": "Perpétua e Joaquim resolveram mover ação de indenização por danos morais contra um jornal de grande circulação. Eles argumentam que o jornal, ao noticiar que o filho dos autores da ação fora morto em confronto com policiais militares, em 21/01/2015, publicou o nome completo do menor e sua foto sem a tarja preta nos olhos, o que caracteriza afronta aos artigos 17, 18, 143 e 247 do Estatuto da Criança e do Adolescente. Esses artigos do ECA proíbem a divulgação da imagem e da identidade de menor envolvido em ato infracional. Diante dos fatos narrados, assinale a afirmativa correta.",
    "alts": [
      "O jornal agiu com abuso no direito de informar e deve indenizar pelos danos causados.",
      "O jornal não incorreu em ilícito, pois pode divulgar a imagem de pessoa suspeita da prática de crime.",
      "Restou caracterizado o ilícito, mas, tratando-se de estado de emergência, não há indenização de danos.",
      "Não houve abuso do direito ante a absoluta liberdade de expressão do jornal noticiante."
    ],
    "certa": 0,
    "porque": "Também comete ato ilícito o titular de um direito que, ao exercê-lo, excede manifestamente os limites impostos pelo seu fim econômico ou social, pela boa-fé ou pelos bons costumes; publicar nome e foto de menor morto, sem tarja, é abuso do direito de informar e gera indenização (CC · Art. 187).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 39"
  },
  {
    "id": "real-fgv-oab27-q40",
    "leiId": "codigo-civil",
    "numero": "1729",
    "ref": "CC · Art. 1.729",
    "area": "Civil",
    "q": "Ana, que sofre de grave doença, possui um filho, Davi, com 11 anos de idade. Ante o falecimento precoce de seu pai, Davi apenas possui Ana como sua representante legal. De forma a prevenir o amparo de Davi em razão de seu eventual falecimento, Ana pretende que, na sua ausência, seu irmão, João, seja o tutor da criança. Para tanto, Ana, em vida, poderá nomear João por meio de",
    "alts": [
      "escritura pública de constituição de tutela.",
      "testamento ou qualquer outro documento autêntico.",
      "ajuizamento de ação de tutela.",
      "diretiva antecipada de vontade."
    ],
    "certa": 1,
    "porque": "O direito de nomear tutor compete aos pais, em conjunto, e a nomeação deve constar de testamento ou de qualquer outro documento autêntico (CC · Art. 1.729).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 40"
  },
  {
    "id": "real-fgv-oab27-q42",
    "leiId": "eca",
    "numero": "60",
    "ref": "ECA · Art. 60",
    "area": "Infância",
    "q": "Os irmãos João, 12 anos, Jair, 14 anos, e José, 16 anos, chegam do interior com os pais, em busca de melhores condições de vida para a família. Os três estão matriculados regularmente em estabelecimento de ensino e gostariam de trabalhar para ajudar na renda da casa. Sobre as condições em que os três irmãos conseguirão trabalhar formalmente, considerando os Direitos da Criança e do Adolescente, assinale a afirmativa correta.",
    "alts": [
      "João: não; Jair: contrato de aprendizagem; José: contrato de trabalho especial, salvo atividades noturnas, perigosas ou insalubres.",
      "João: contrato de aprendizagem; Jair: contrato de trabalho especial, salvo atividades noturnas, perigosas ou insalubres; José: contrato de trabalho.",
      "João: não; Jair e José: contrato especial de trabalho, salvo atividades noturnas, perigosas ou insalubres",
      "João: contrato de aprendizagem; Jair: contrato de aprendizagem; José: contrato de aprendizagem."
    ],
    "certa": 0,
    "porque": "É proibido qualquer trabalho a menores de quatorze anos de idade, salvo na condição de aprendiz; João, com doze anos, não pode trabalhar, Jair, com quatorze, só como aprendiz, e José, com dezesseis, pode trabalhar, salvo em atividades noturnas, perigosas ou insalubres (ECA · Art. 60).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 42"
  },
  {
    "id": "real-fgv-oab27-q43",
    "leiId": "eca",
    "numero": "130",
    "ref": "ECA · Art. 130",
    "area": "Infância",
    "q": "Joaquim, adolescente com 15 anos de idade, sofre repetidas agressões verbais por parte de seu pai, José, pessoa rude que nunca se conformou com o fato de Joaquim não se identificar com seu sexo biológico. Os atentados verbais chegaram ao ponto de lançar Joaquim em estado de depressão profunda, inclusive sendo essa clinicamente diagnosticada. Constatada a realidade dos fatos acima narrados, assinale a afirmativa correta.",
    "alts": [
      "Os fatos descritos revelam circunstância de mero desajuste de convívio familiar, não despertando relevância criminal ou de tutela de direitos individuais do adolescente, refugindo do alcance da Lei nº 8.069/90 (ECA).",
      "O juízo competente poderá determinar o afastamento de José da residência em que vive com Joaquim, como medida cautelar para evitar o agravamento do dano psicológico do adolescente, podendo, inclusive, fixar pensão alimentícia provisória para o suporte de Joaquim.",
      "O juiz poderá afastar cautelarmente José da moradia comum com Joaquim, sem que isso implique juízo definitivo de valor sobre os fatos – razão pela qual não é viável a estipulação de alimentos ao adolescente, eis que irreversíveis.",
      "A situação descrita não revela motivação legalmente reconhecida como suficiente a determinar o afastamento de José da moradia comum, recomendando somente o aconselhamento educacional do pai."
    ],
    "certa": 1,
    "porque": "Verificada a hipótese de maus-tratos, opressão ou abuso impostos pelos pais ou responsável, a autoridade judiciária poderá determinar, como medida cautelar, o afastamento do agressor da moradia comum, podendo fixar alimentos provisórios de que necessitem a criança ou o adolescente dependentes do agressor (ECA · Art. 130).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 43"
  },
  {
    "id": "real-fgv-oab27-q45",
    "leiId": "cdc",
    "numero": "97",
    "ref": "CDC · Art. 97",
    "area": "Consumidor",
    "q": "O posto de gasolina X foi demandado pelo Ministério Público devido à venda de óleo diesel com adulterações em sua fórmula, em desacordo com as especificações da Agência Nacional de Petróleo (ANP). Trata-se de relação de consumo e de dano coletivo, que gerou sentença condenatória. Você foi procurado(a), como advogado(a), por um consumidor que adquiriu óleo diesel adulterado no posto de gasolina X, para orientá-lo. Assinale a opção que contém a correta orientação a ser prestada ao cliente.",
    "alts": [
      "Cuida-se de interesse individual homogêneo, bastando que, diante da sentença condenatória genérica, o consumidor liquide e execute individualmente, ou, ainda, habilite-se em execução coletiva, para definir o quantum debeatur.",
      "Deverá o consumidor se habilitar no processo de conhecimento nessa qualidade, sendo esse requisito indispensável para fazer jus ao recebimento de indenização, de caráter condenatória a decisão judicial.",
      "Cuida-se de interesse difuso, afastando a possibilidade de o consumidor ter atuado como litisconsorte e sendo permitida apenas a execução coletiva.",
      "Deverão os consumidores individuais ingressar com medidas autônomas, distribuídas por conexão à ação civil pública originária, na medida em que o montante indenizatório da sentença condenatória da ação coletiva será integralmente revertido em favor do Fundo de Reconstituição de Bens Lesados."
    ],
    "certa": 0,
    "porque": "Na ação civil coletiva por danos individualmente sofridos, a liquidação e a execução da sentença condenatória genérica poderão ser promovidas pela vítima e seus sucessores, individualmente, ou coletivamente pelos legitimados (CDC · Art. 97).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 45"
  },
  {
    "id": "real-fgv-oab27-q46",
    "leiId": "codigo-civil",
    "numero": "966",
    "ref": "CC · Art. 966",
    "area": "Empresarial",
    "q": "Roberto desligou-se de seu emprego e decidiu investir na construção de uma hospedagem do tipo pousada no terreno que possuía em Matinhos. Roberto contratou um arquiteto para mobiliar a pousada, fez cursos de hotelaria e, com os ensinamentos recebidos, contratou empregados e os treinou. Ele também contratou um desenvolvedor de sites de Internet e um profissional de marketing para divulgar sua pousada. Desde então, Roberto dedica-se exclusivamente à pousada, e os resultados são promissores. A pousada está sempre cheia de hóspedes, renovando suas estratégias de fidelização; em breve, será ampliada em sua capacidade. Considerando a descrição da atividade econômica explorada por Roberto, assinale a afirmativa correta.",
    "alts": [
      "A atividade não pode ser considerada empresa em razão da falta tanto de profissionalismo de seu titular quanto de produção de bens.",
      "A atividade não pode ser considerada empresa em razão de a prestação de serviços não ser um ato de empresa.",
      "A atividade pode ser considerada empresa, mas seu titular somente será empresário a partir do registro na Junta Comercial.",
      "A atividade pode ser considerada empresa e seu titular, empresário, independentemente de registro na Junta Comercial."
    ],
    "certa": 3,
    "porque": "Considera-se empresário quem exerce profissionalmente atividade econômica organizada para a produção ou a circulação de bens ou de serviços; a pousada organizada de Roberto é empresa, e ele é empresário independentemente de registro na Junta Comercial (CC · Art. 966).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 46"
  },
  {
    "id": "real-fgv-oab27-q47",
    "leiId": "codigo-civil",
    "numero": "1094",
    "ref": "CC · Art. 1.094",
    "area": "Empresarial",
    "q": "Dirce Reis trabalha como advogada e presta apoio jurídico aos empreendedores da cidade de São Francisco interessados na constituição de sociedades cooperativas. Um grupo de prestadores de serviços procurou a consultora para receber informações sobre o funcionamento de uma cooperativa. Sobre as regras básicas de funcionamento de uma cooperativa, assinale a afirmativa correta.",
    "alts": [
      "O estatuto da cooperativa deve ser aprovado previamente pela Junta Comercial do Estado da Federação onde estiver a sede, sendo arquivado no Registro Civil de Pessoas Jurídicas.",
      "Na sociedade cooperativa, cada sócio tem direito a um só voto nas deliberações sociais, tenha ou não capital a sociedade, e qualquer que seja o valor de sua participação.",
      "A responsabilidade dos sócios de uma cooperativa é sempre limitada ao valor do capital social, mas todos respondem solidária e ilimitadamente pela sua integralização.",
      "Sob pena de nulidade, o capital social da cooperativa deverá ser igual ou superior a 100 salários mínimos, que também será variável durante toda sua existência."
    ],
    "certa": 1,
    "porque": "É característica da sociedade cooperativa o direito de cada sócio a um só voto nas deliberações, tenha ou não capital a sociedade, e qualquer que seja o valor de sua participação (CC · Art. 1.094).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 47"
  },
  {
    "id": "real-fgv-oab27-q50",
    "leiId": "falencias",
    "numero": "6",
    "ref": "Lei 11.101/2005 · Art. 6º",
    "area": "Empresarial",
    "q": "A Fazenda Pública do Estado de Pernambuco ajuizou ação de execução fiscal em face de sociedade empresária. No curso da demanda, houve o processamento da recuperação judicial da sociedade. Em relação à execução fiscal em curso, assinale a afirmativa correta.",
    "alts": [
      "Fica suspensa com o processamento da recuperação até seu encerramento.",
      "Não é suspensa com o processamento da recuperação judicial.",
      "Fica suspensa com o processamento da recuperação judicial até o máximo de 180 (cento e oitenta) dias.",
      "É extinta com o processamento da recuperação judicial."
    ],
    "certa": 1,
    "porque": "O deferimento do processamento da recuperação judicial suspende as execuções relativas a créditos sujeitos ao regime da lei, mas essa suspensão não se aplica às execuções fiscais (Lei 11.101/2005 · Art. 6º).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 50"
  },
  {
    "id": "real-fgv-oab27-q51",
    "leiId": "cpc",
    "numero": "303",
    "ref": "CPC · Art. 303",
    "area": "Processo",
    "q": "Márcia está muito doente e necessita fazer uso contínuo do medicamento XYZ para sobreviver. Embora, durante os últimos anos, tenha obtido os medicamentos no único hospital público da cidade em que reside, foi informada de que aquela era a última caixa e que, no mês seguinte, o medicamento não seria mais fornecido pela rede pública. Diante de tal circunstância, desejando obter o fornecimento do medicamento, Márcia procura você, como advogado(a), para elaborar a petição inicial e ajuizar a demanda que obrigue o Poder Público ao fornecimento do medicamento XYZ. A petição inicial distribuída trouxe o pedido de medicamentos em caráter antecedente e tão somente a indicação do pedido de tutela final, expondo na lide o direito que busca realizar e o perigo de dano à saúde de Márcia. A respeito do caso mencionado, assinale a afirmativa correta.",
    "alts": [
      "O(A) advogado(a) de Márcia fez uso da denominada tutela da evidência, em que se requer a demonstração do perigo de dano ou de risco ao resultado útil do processo.",
      "O procedimento adotado está equivocado, pois a formulação completa da causa de pedir e do pedido final é requisito do requerimento de tutela antecedente.",
      "O(A) advogado(a) agiu corretamente, sendo possível a formulação de requerimento de tutela antecipada antecedente para o fornecimento de medicamento.",
      "Ocorrerá o indeferimento de plano da petição inicial, caso o juiz entenda que não há elementos para a concessão da tutela antecipada."
    ],
    "certa": 2,
    "porque": "Nos casos de urgência, a petição inicial pode limitar-se ao requerimento da tutela antecipada e à indicação do pedido de tutela final, com a exposição da lide, do direito que se busca realizar e do perigo de dano ou do risco ao resultado útil do processo (CPC · Art. 303).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 51"
  },
  {
    "id": "real-fgv-oab27-q52",
    "leiId": "cpc",
    "numero": "871",
    "ref": "CPC · Art. 871",
    "area": "Processo",
    "q": "Amanda ajuizou execução por quantia certa em face de Carla, fundada em contrato de empréstimo inadimplido que havia sido firmado entre elas, pelo valor, atualizado na data-base de 20/3/2017, de R$ 50 mil. Carla foi citada e não realizou o pagamento no prazo legal, tampouco apresentou embargos, limitando-se a indicar à penhora um imóvel de sua titularidade. Carla informou que o referido imóvel valeria R$ 80 mil. Amanda, após consultar três corretores de imóveis, verificou que o valor estaria bem próximo ao de mercado, de modo que pretende dar seguimento aos atos de leilão e recebimento do crédito. Diante de tal situação, assinale a afirmativa que melhor atende aos interesses de Amanda.",
    "alts": [
      "Ela deverá requerer ao juízo a avaliação do imóvel por oficial de justiça avaliador, ato indispensável para dar seguimento ao leilão.",
      "Deverá ser requerida ao juízo a avaliação do imóvel por especialista na área (perito); sem isso, o leilão não poderá prosseguir.",
      "Ela deverá requerer ao juízo que este faça inspeção judicial no imóvel, de modo a confirmar seu valor.",
      "Ela deverá requerer que seja realizado o leilão, com dispensa da avaliação judicial do bem, manifestando ao juízo concordância com a estimativa de valor feita por Carla."
    ],
    "certa": 3,
    "porque": "Não se procederá à avaliação quando uma das partes aceitar a estimativa feita pela outra, como na concordância de Amanda com o valor do imóvel indicado por Carla, podendo o leilão prosseguir com dispensa da avaliação judicial (CPC · Art. 871).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 52"
  },
  {
    "id": "real-fgv-oab27-q53",
    "leiId": "cpc",
    "numero": "311",
    "ref": "CPC · Art. 311",
    "area": "Processo",
    "q": "Em virtude de acidente sofrido nas dependências da loja da operadora de celular Fale Mais S/A, Luana ajuizou ação em face da empresa em questão, buscando indenização por danos materiais e morais, com a concessão de tutela de urgência para o pagamento imediato de despesas médicas. Os aspectos fáticos de suas alegações foram comprovados por meio de documentos, sendo certo que sua tese jurídica encontra respaldo em julgamento de incidente de resolução de demandas repetitivas. Sobre o caso, assinale a afirmativa correta.",
    "alts": [
      "Será possível a concessão da tutela da evidência, podendo ser dispensada, para tanto, a prévia oitiva da ré.",
      "A concessão da tutela de urgência poderá ser liminar e independerá da demonstração de perigo de dano ou de risco ao resultado útil do processo.",
      "A tutela antecipada que for concedida em caráter incidental torna-se estável se, da decisão que a conceder, não for interposto o respectivo recurso, levando à extinção do processo.",
      "Concedida a tutela de urgência ou da evidência, somente poderá ser revogada até o fim da instrução processual."
    ],
    "certa": 0,
    "porque": "A tutela da evidência será concedida, independentemente da demonstração de perigo de dano, quando as alegações de fato puderem ser comprovadas apenas documentalmente e houver tese firmada em julgamento de incidente de resolução de demandas repetitivas, podendo o juiz decidir liminarmente (CPC · Art. 311).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 53"
  },
  {
    "id": "real-fgv-oab27-q54",
    "leiId": "cpc",
    "numero": "694",
    "ref": "CPC · Art. 694",
    "area": "Processo",
    "q": "Diego e Thaís, maiores e capazes, ambos sem filhos, são formalmente casados pelo regime legal da comunhão parcial de bens. Ocorre que, devido a problemas conjugais e divergências quanto à divisão do patrimônio comum do casal, o matrimônio teve fim de forma conturbada, o que motivou Thaís a ajuizar ação de divórcio litigioso cumulada com partilha de bens em face do ex-cônjuge. Na petição inicial, a autora informa que tem interesse na realização de audiência de conciliação ou de mediação. Diego, regularmente citado, busca orientação jurídica sobre os possíveis desdobramentos da demanda ajuizada por sua ex-cônjuge. Na qualidade de advogado(a) de Diego, assinale a opção que apresenta os esclarecimentos corretos que foram prestados.",
    "alts": [
      "Diego, ainda que de forma injustificada, possui a faculdade de deixar de comparecer à audiência regularmente designada para fins de solução consensual do conflito, não sofrendo qualquer sanção processual em virtude da ausência.",
      "Descabe, no processo contencioso de divórcio ajuizado por Thaís, a solução consensual da controvérsia, uma vez que o direito em questão possui feição extrapatrimonial e, portanto, indisponível.",
      "Ante a existência de vínculo prévio entre as partes, a audiência a ser realizada para fins de autocomposição entre Diego e Thaís deverá ser conduzida por um conciliador, que poderá sugerir soluções para o litígio, vedada a utilização de qualquer tipo de constrangimento ou intimidação.",
      "A partir de requerimento que venha a ser formulado por Diego e Thaís, o juiz pode determinar a suspensão do processo enquanto os litigantes se submetem à mediação extrajudicial."
    ],
    "certa": 3,
    "porque": "Nas ações de família, todos os esforços serão empreendidos para a solução consensual da controvérsia, e, a requerimento das partes, o juiz pode determinar a suspensão do processo enquanto os litigantes se submetem a mediação extrajudicial (CPC · Art. 694).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 54"
  },
  {
    "id": "real-fgv-oab27-q55",
    "leiId": "cpc",
    "numero": "381",
    "ref": "CPC · Art. 381",
    "area": "Processo",
    "q": "Maria comprou um apartamento da empresa Moradia S/A e constatou, logo após sua mudança, que havia algumas infiltrações e problemas nas instalações elétricas. Maria consultou seu advogado, que sugeriu o ajuizamento de ação de produção antecipada de prova, com o objetivo de realizar uma perícia no imóvel, inclusive com o objetivo de decidir se ajuizaria, posteriormente, ação para reparação dos prejuízos. Diante desse contexto, assinale a afirmativa correta.",
    "alts": [
      "A produção antecipada de provas é cabível, porque visa a obter prévio conhecimento dos fatos e da situação do imóvel, para justificar ou evitar o ajuizamento de ação de reparação dos prejuízos.",
      "A produção antecipada de provas é obrigatória, uma vez que Maria não poderia ingressar diretamente com ação para reparação dos prejuízos.",
      "A produção antecipada de provas é incabível, porque apenas pode ser ajuizada quando há urgência ou risco de que a verificação dos fatos venha a se tornar impossível posteriormente, o que não foi demonstrado na hipótese concreta.",
      "A produção antecipada de provas é incabível, vez que o seu ajuizamento apenas pode ocorrer mediante pedido conjunto de Maria e da empresa Moradia S/A."
    ],
    "certa": 0,
    "porque": "A produção antecipada da prova é admitida quando a prova a ser produzida seja suscetível de viabilizar a autocomposição ou outro meio adequado de solução de conflito, ou quando o prévio conhecimento dos fatos possa justificar ou evitar o ajuizamento de ação (CPC · Art. 381).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 55"
  },
  {
    "id": "real-fgv-oab27-q56",
    "leiId": "cpc",
    "numero": "329",
    "ref": "CPC · Art. 329",
    "area": "Processo",
    "q": "Em razão da realização de obras públicas de infraestrutura em sua rua, que envolveram o manejo de retroescavadeiras e britadeiras, a residência de Daiana acabou sofrendo algumas avarias. Daiana ingressou com ação judicial em face do ente que promoveu as obras, a fim de que este realizasse os reparos necessários em sua residência. Citado o réu, este apresentou a contestação. Contudo, antes do saneamento do processo, diante do mal-estar que vivenciou, Daiana consultou seu advogado a respeito da possibilidade de, na mesma ação, adicionar pedido de condenação em danos morais. Considerando o caso narrado, assinale a afirmativa correta.",
    "alts": [
      "É possível o aditamento, uma vez que, até o saneamento do processo, é permitido alterar ou aditar o pedido sem o consentimento do réu.",
      "Não é possível o aditamento, uma vez que o réu foi citado e apresentou contestação.",
      "É possível o aditamento, eis que, até o saneamento do processo, é permitido aditar ou alterar o pedido, desde que com o consentimento do réu.",
      "É possível o aditamento, porquanto, até a prolação da sentença, é permitido alterar ou aditar o pedido, desde que não haja recusa do réu."
    ],
    "certa": 2,
    "porque": "O autor poderá aditar ou alterar o pedido e a causa de pedir até a citação, independentemente de consentimento do réu, e, até o saneamento do processo, com o consentimento do réu (CPC · Art. 329).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 56"
  },
  {
    "id": "real-fgv-oab27-q57",
    "leiId": "cpc",
    "numero": "1030",
    "ref": "CPC · Art. 1.030",
    "area": "Processo",
    "q": "Pedro ajuizou ação indenizatória contra Diego, tendo o juiz de primeira instância julgado integralmente improcedentes os pedidos formulados na petição inicial, por meio de sentença que veio a ser mantida pelo Tribunal em sede de apelação. Contra o acórdão, Pedro interpôs recurso especial, sob o argumento de que teria ocorrido violação de dispositivo da legislação federal. A Presidência do Tribunal, no entanto, inadmitiu o recurso especial, ao fundamento de que o acórdão recorrido se encontra em conformidade com entendimento do Superior Tribunal de Justiça exarado no regime de julgamento de recurso repetitivo. Diante dessa situação hipotética, assinale a opção que indica o recurso que Pedro deverá interpor.",
    "alts": [
      "Agravo em recurso especial, para que o Superior Tribunal de Justiça examine se o recurso especial preenche ou não os requisitos de admissibilidade.",
      "Agravo interno, para demonstrar ao Plenário do Tribunal, ou ao seu Órgão Especial, que o acórdão recorrido versa sobre matéria distinta daquela examinada pelo Superior Tribunal de Justiça no regime de julgamento do recurso repetitivo.",
      "Agravo interno, para demonstrar ao Superior Tribunal de Justiça que o acórdão recorrido versa sobre matéria distinta daquela examinada pelo mesmo Tribunal Superior no regime de julgamento do recurso repetitivo.",
      "Recurso Extraordinário, para demonstrar ao Supremo Tribunal Federal que o recurso especial deveria ter sido admitido pela Presidência do Tribunal de origem."
    ],
    "certa": 1,
    "porque": "Negado seguimento ao recurso especial por estar o acórdão recorrido em conformidade com entendimento do Superior Tribunal de Justiça exarado no regime de julgamento de recursos repetitivos, cabe agravo interno ao tribunal de origem, para demonstrar que a matéria é distinta da examinada no repetitivo (CPC · Art. 1.030).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 57"
  },
  {
    "id": "real-fgv-oab27-q58",
    "leiId": "codigo-penal",
    "numero": "291",
    "ref": "CP · Art. 291",
    "area": "Penal",
    "q": "Talles, desempregado, decide utilizar seu conhecimento de engenharia para fabricar máquina destinada à falsificação de moedas. Ao mesmo tempo, pega uma moeda falsa de R$ 3,00 (três reais) e, com um colega também envolvido com falsificações, tenta colocá-la em livre circulação, para provar o sucesso da empreitada. Ocorre que aquele que recebe a moeda percebe a falsidade rapidamente, em razão do valor suspeito, e decide chamar a Polícia, que apreende a moeda e o maquinário já fabricado. Talles é indiciado pela prática de crimes e, já na Delegacia, liga para você, na condição de advogado(a), para esclarecimentos sobre a tipicidade de sua conduta. Considerando as informações narradas, em conversa sigilosa com seu cliente, você deverá esclarecer que a conduta de Talles configura",
    "alts": [
      "atos preparatórios, sem a prática de qualquer delito.",
      "crimes de moeda falsa e de petrechos para falsificação de moeda.",
      "crime de petrechos para falsificação de moeda, apenas.",
      "crime de moeda falsa, apenas, em sua modalidade tentada."
    ],
    "certa": 2,
    "porque": "Fabricar, adquirir, fornecer, possuir ou guardar maquinismo, aparelho, instrumento ou qualquer objeto especialmente destinado à falsificação de moeda é o crime de petrechos para falsificação de moeda; a moeda falsa de três reais, de falsidade grosseira e perceptível, não configura o crime de moeda falsa (CP · Art. 291).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 58"
  },
  {
    "id": "real-fgv-oab27-q59",
    "leiId": "codigo-penal",
    "numero": "4",
    "ref": "CP · Art. 4º",
    "area": "Penal",
    "q": "No dia 05/03/2015, Vinícius, 71 anos, insatisfeito e com ciúmes em relação à forma de dançar de sua esposa, Clara, 30 anos mais nova, efetua disparos de arma de fogo contra ela, com a intenção de matar. Arrependido, após acertar dois disparos no peito da esposa, Vinícius a leva para o hospital, onde ela ficou em coma por uma semana. No dia 12/03/2015, porém, Clara veio a falecer, em razão das lesões causadas pelos disparos da arma de fogo. Ao tomar conhecimento dos fatos, o Ministério Público ofereceu denúncia em face de Vinícius, imputando-lhe a prática do crime previsto no Art. 121, § 2º, inciso VI, do Código Penal, uma vez que, em 09/03/2015, foi publicada a Lei nº 13.104, que previu a qualificadora antes mencionada, pelo fato de o crime ter sido praticado contra a mulher por razão de ser ela do gênero feminino. Durante a instrução da 1ª fase do procedimento do Tribunal do Júri, antes da pronúncia, todos os fatos são confirmados, pugnando o Ministério Público pela pronúncia nos termos da denúncia. Em seguida, os autos são encaminhados ao(a) advogado(a) de Vinícius para manifestação. Considerando apenas as informações narradas, o(a) advogado(a) de Vinicius poderá, no momento da manifestação para a qual foi intimado, pugnar pelo imediato",
    "alts": [
      "reconhecimento do arrependimento eficaz.",
      "afastamento da qualificadora do homicídio.",
      "reconhecimento da desistência voluntária.",
      "reconhecimento da causa de diminuição de pena da tentativa."
    ],
    "certa": 1,
    "porque": "Considera-se praticado o crime no momento da ação ou omissão, ainda que outro seja o momento do resultado; os disparos foram anteriores à lei que criou a qualificadora do feminicídio, que por isso deve ser afastada (CP · Art. 4º).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 59"
  },
  {
    "id": "real-fgv-oab27-q60",
    "leiId": "codigo-penal",
    "numero": "29",
    "ref": "CP · Art. 29",
    "area": "Penal",
    "q": "Pedro e Paulo combinam de praticar um crime de furto em determinada creche, com a intenção de subtrair computadores. Pedro, então, sugere que o ato seja praticado em um domingo, quando o local estaria totalmente vazio e nenhuma criança seria diretamente prejudicada. No momento da empreitada delitiva, Pedro auxilia Paulo a entrar por uma janela lateral e depois entra pela porta dos fundos da unidade. Já no interior do local, eles verificam que a creche estava cheia em razão de comemoração do “Dia das Mães”; então, Pedro pega um laptop e sai, de imediato, pela porta dos fundos, mas Paulo, que estava armado sem que Pedro soubesse, anuncia o assalto e subtrai bens e joias de crianças, pais e funcionários. Captadas as imagens pelas câmeras de segurança, Pedro e Paulo são identificados e denunciados pelo crime de roubo duplamente majorado. Com base apenas nas informações narradas, a defesa de Pedro deverá pleitear o reconhecimento da",
    "alts": [
      "participação de menor importância, gerando causa de diminuição de pena.",
      "cooperação dolosamente distinta, gerando causa de diminuição de pena.",
      "cooperação dolosamente distinta, gerando aplicação da pena do crime menos grave.",
      "participação de menor importância, gerando aplicação da pena do crime menos grave."
    ],
    "certa": 2,
    "porque": "Quem, de qualquer modo, concorre para o crime incide nas penas a ele cominadas, na medida de sua culpabilidade; se algum dos concorrentes quis participar de crime menos grave, ser-lhe-á aplicada a pena deste, a cooperação dolosamente distinta (CP · Art. 29).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 60"
  },
  {
    "id": "real-fgv-oab27-q61",
    "leiId": "codigo-penal",
    "numero": "183",
    "ref": "CP · Art. 183",
    "area": "Penal",
    "q": "Leonardo, nascido em 20/03/1976, estava em dificuldades financeiras em razão de gastos contínuos com entorpecente para consumo. Assim, em 05/07/2018, subtraiu, em comunhão de ações e desígnios com João, nascido em 01/01/1970, o aparelho de telefonia celular de seu pai, Gustavo, nascido em 05/11/1957, tendo João conhecimento de que Gustavo era genitor do comparsa. Após a descoberta dos fatos, Gustavo compareceu em sede policial, narrou o ocorrido e indicou os autores do fato, que vieram a ser denunciados pelo crime de furto qualificado pelo concurso de agentes. No momento da sentença, confirmados os fatos, o juiz reconheceu a causa de isenção de pena em relação aos denunciados, considerando a condição de a vítima ser pai de um dos autores do fato. Inconformado com o teor da sentença, Gustavo, na condição de assistente de acusação habilitado, demonstrou seu interesse em recorrer. Com base apenas nas informações expostas, o(a) advogado(a) de Gustavo deverá esclarecer que",
    "alts": [
      "os dois denunciados fazem jus a causa de isenção de pena da escusa absolutária, conforme reconhecido pelo magistrado, já que a circunstância de a vítima ser pai de Leonardo deve ser estendida para João.",
      "nenhum dos dois denunciados faz jus à causa de isenção de pena da escusa absolutória, devendo, confirmada a autoria, ambos ser condenados e aplicada pena.",
      "somente Leonardo faz jus a causa de isenção de pena da escusa absolutória, não podendo esta ser estendida ao coautor.",
      "somente João faz jus a causa de isenção de pena da escusa absolutória, não podendo esta ser estendida ao coautor."
    ],
    "certa": 1,
    "porque": "A escusa absolutória dos crimes patrimoniais cometidos em prejuízo de ascendente não se aplica ao estranho que participa do crime nem quando o crime é praticado contra pessoa com idade igual ou superior a sessenta anos; nenhum dos dois denunciados faz jus à isenção de pena (CP · Art. 183).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 61"
  },
  {
    "id": "real-fgv-oab27-q62",
    "leiId": "codigo-penal",
    "numero": "13",
    "ref": "CP · Art. 13",
    "area": "Penal",
    "q": "Inconformado com o fato de Mauro ter votado em um candidato que defendia ideologia diferente da sua, João desferiu golpes de faca contra seu colega, assim agindo com a intenção de matá-lo. Acreditando ter obtido o resultado desejado, João levou o corpo da vítima até uma praia deserta e o jogou no mar. Dias depois, o corpo foi encontrado, e a perícia constatou que a vítima morreu afogada, e não em razão das facadas desferidas por João. Descobertos os fatos, João foi preso, denunciado e pronunciado pela prática de dois crimes de homicídio dolosos, na forma qualificada, em concurso material. Ao apresentar recurso contra a decisão de pronúncia, você, advogado(a) de João, sob o ponto de vista técnico, deverá alegar que ele somente poderia ser responsabilizado",
    "alts": [
      "pelo crime de lesão corporal, considerando a existência de causa superveniente, relativamente independente, que, por si só, causou o resultado.",
      "por um crime de homicídio culposo, na forma consumada.",
      "por um crime de homicídio doloso qualificado, na forma tentada, e por um crime de homicídio culposo, na forma consumada, em concurso material.",
      "por um crime de homicídio doloso qualificado, na forma consumada."
    ],
    "certa": 3,
    "porque": "O resultado de que depende a existência do crime somente é imputável a quem lhe deu causa; a causa superveniente relativamente independente que, por si só, produziu o resultado exclui a imputação, mas o afogamento decorreu da conduta de João de jogar no mar a vítima que ele queria matar, respondendo por um só homicídio doloso qualificado consumado (CP · Art. 13).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 62"
  },
  {
    "id": "real-fgv-oab27-q63",
    "leiId": "codigo-penal",
    "numero": "77",
    "ref": "CP · Art. 77",
    "area": "Penal",
    "q": "Cátia procura você, na condição de advogado(a), para que esclareça as consequências jurídicas que poderão advir do comportamento de seu filho, Marlon, pessoa primária e de bons antecedentes, que agrediu a ex-namorada ao encontrá-la em um restaurante com um colega de trabalho, causando-lhe lesão corporal de natureza leve. Na oportunidade, você, como advogado(a), deverá esclarecer que:",
    "alts": [
      "o início da ação penal depende de representação da vítima, que terá o prazo de seis meses da descoberta da autoria para adotar as medidas cabíveis.",
      "no caso de condenação, em razão de ser Marlon primário e de bons antecedentes, poderá a pena privativa de liberdade ser substituída por restritiva de direitos.",
      "em razão de o agressor e a vítima não estarem mais namorando quando ocorreu o fato, não será aplicada a Lei nº 11.340/06, mas, ainda assim, não será possível a transação penal ou a suspensão condicional do processo.",
      "no caso de condenação, por ser Marlon primário e de bons antecedentes, mostra-se possível a aplicação do sursis da pena."
    ],
    "certa": 3,
    "porque": "A execução da pena privativa de liberdade não superior a dois anos poderá ser suspensa, o sursis, desde que o condenado não seja reincidente em crime doloso e as circunstâncias autorizem o benefício; a Lei Maria da Penha afasta a transação penal e a suspensão condicional do processo, mas não o sursis da pena (CP · Art. 77).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 63"
  },
  {
    "id": "real-fgv-oab27-q64",
    "leiId": "execucao-penal",
    "numero": "115",
    "ref": "LEP · Art. 115",
    "area": "Penal",
    "q": "Vanessa cumpre pena em regime semiaberto em razão de segunda condenação definitiva por crime de tráfico armado. Durante o cumprimento, após preencher o requisito objetivo, requer ao juízo da execução, por meio de seu advogado, a progressão para o regime aberto. Considerando as peculiaridades do caso, a reincidência específica e o emprego de arma, o magistrado, em decisão fundamentada, entende por exigir a realização do exame criminológico. Com o resultado, o magistrado competente concedeu a progressão de regime, mas determinou que Vanessa comparecesse em juízo, quando determinado, para informar e justificar suas atividades; que não se ausentasse, sem autorização judicial, da cidade onde reside; e que prestasse, durante o período restante de cumprimento de pena, serviços à comunidade. Intimada da decisão, considerando as informações expostas, poderá a defesa técnica de Vanessa apresentar recurso de agravo à execução, alegando que",
    "alts": [
      "a lei veda a fixação de condições especiais não previstas em lei.",
      "poderiam ter sido fixadas condições especiais não previstas em lei, mas não prestação de serviços à comunidade.",
      "não poderia ter sido fixada a condição de proibição de se ausentar da cidade em que reside sem autorização judicial.",
      "a decisão foi inválida como um todo, porque é vedada a exigência de exame criminológico para progressão de regime, ainda que em decisão fundamentada."
    ],
    "certa": 1,
    "porque": "O juiz poderá estabelecer condições especiais para a concessão do regime aberto, sem prejuízo das condições gerais e obrigatórias, como comparecer a juízo para informar e justificar atividades e não se ausentar da cidade sem autorização judicial; a prestação de serviços à comunidade não pode ser imposta como condição do regime aberto (LEP · Art. 115).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 64"
  },
  {
    "id": "real-fgv-oab27-q65",
    "leiId": "cpp",
    "numero": "313",
    "ref": "CPP · Art. 313",
    "area": "Processo",
    "q": "Após ser instaurado inquérito policial para apurar a prática de um crime de lesão corporal culposa praticada na direção de veículo automotor (Art. 303 da Lei nº 9.503/97 – pena: detenção de seis meses a dois anos), foi identificado que o autor dos fatos seria Carlos, que, em sua Folha de Antecedentes Criminais, possuía três anotações referentes a condenações, com trânsito em julgado, pela prática da mesma infração penal, todas aptas a configurar reincidência quando da prática do delito ora investigado. Encaminhados os autos ao Ministério Público, foi oferecida denúncia em face de Carlos pelo crime antes investigado; diante da reincidência específica do denunciado civilmente identificado, foi requerida a decretação da prisão preventiva. Recebidos os autos, o juiz competente decretou a prisão preventiva, reiterando a reincidência de Carlos e destacando que essa circunstância faria com que todos os requisitos legais estivessem preenchidos. Ao ser intimado da decisão, o(a) advogado(a) de Carlos deverá requerer",
    "alts": [
      "a liberdade provisória dele, ainda que com aplicação das medidas cautelares alternativas.",
      "o relaxamento da prisão dele, tendo em vista que a prisão, em que pese ser legal, é desnecessária.",
      "a revogação da prisão dele, tendo em vista que, em que pese ser legal, é desnecessária.",
      "o relaxamento da prisão dele, pois ela é ilegal."
    ],
    "certa": 3,
    "porque": "A prisão preventiva só é admitida, em regra, nos crimes dolosos punidos com pena privativa de liberdade máxima superior a quatro anos; decretada por crime culposo de trânsito, punido com detenção de seis meses a dois anos, a prisão é ilegal e deve ser relaxada (CPP · Art. 313).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 65"
  },
  {
    "id": "real-fgv-oab27-q66",
    "leiId": "cpp",
    "numero": "392",
    "ref": "CPP · Art. 392",
    "area": "Processo",
    "q": "No âmbito de ação penal, foi proferida sentença condenatória em desfavor de Bernardo pela suposta prática de crime de uso de documento público falso, sendo aplicada pena privativa de liberdade de cinco anos. Durante toda a instrução, o réu foi assistido pela Defensoria Pública e respondeu ao processo em liberdade. Ocorre que Bernardo não foi localizado para ser intimado da sentença, tendo o oficial de justiça certificado que compareceu em todos os endereços identificados. Diante disso, foi publicado edital de intimação da sentença, com prazo de 90 dias. Bernardo, ao tomar conhecimento da intimação por edital 89 dias após sua publicação, descobre que a Defensoria se manteve inerte, razão pela qual procura, de imediato, um advogado para defender seus interesses, assegurando ser inocente. Considerando apenas as informações narradas, o(a) advogado(a) deverá esclarecer que",
    "alts": [
      "houve preclusão do direito de recurso, tendo em vista que a Defensoria Pública se manteve inerte.",
      "foi ultrapassado o prazo recursal de cinco dias, mas poderá ser apresentada revisão criminal.",
      "é possível a apresentação de recurso de apelação, pois o prazo de cinco dias para interposição de apelação pelo acusado ainda não transcorreu.",
      "é possível apresentar medida para desconstituir a sentença publicada, tendo em vista não ser possível a intimação do réu sobre o teor de sentença condenatória por meio de edital."
    ],
    "certa": 2,
    "porque": "Não encontrado o réu solto, a intimação da sentença condenatória é feita por edital, com prazo de noventa dias quando imposta pena privativa de liberdade igual ou superior a um ano, e o prazo para apelação corre após o término do prazo do edital; aos oitenta e nove dias, ainda é possível apelar (CPP · Art. 392).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 66"
  },
  {
    "id": "real-fgv-oab27-q68",
    "leiId": "cpp",
    "numero": "44",
    "ref": "CPP · Art. 44",
    "area": "Processo",
    "q": "Flávio apresentou, por meio de advogado, queixa-crime em desfavor de Gabriel, vulgo “Russinho”, imputando-lhe a prática do crime de calúnia, pois Gabriel teria imputado falsamente a Flávio a prática de determinada contravenção penal. Na inicial acusatória, assinada exclusivamente pelo advogado, consta como querelado apenas o primeiro nome de Gabriel, o apelido pelo qual é conhecido, suas características físicas e seu local de trabalho, tendo em vista que Flávio e sua defesa técnica não identificaram a completa qualificação do suposto autor do fato. A peça inaugural não indicou rol de testemunhas, apenas acostando prova documental que confirmaria a existência do crime. Ademais, foi acostada ao procedimento a procuração de Flávio em favor de seu advogado, na qual consta apenas o nome completo de Flávio e seus dados qualificativos, além de poderes especiais para propor eventuais queixas-crime que se façam pertinentes. Após citação de Gabriel em seu local de trabalho para manifestação, considerando apenas as informações expostas, caberá à defesa técnica do querelado pleitear, sob o ponto de vista técnico, a rejeição da queixa-crime,",
    "alts": [
      "sob o fundamento de que não poderia ter sido apresentada sem a completa qualificação do querelado, sendo insuficiente o fornecimento de características físicas marcantes, apelido e local de trabalho que poderiam identificá-lo.",
      "porque, apesar de fornecidos imprescindíveis poderes especiais, a síntese do fato criminoso não consta da procuração.",
      "porque a classificação do crime não foi adequada de acordo com os fatos narrados, e a tipificação realizada vincula a autoridade judicial.",
      "tendo em vista que não consta, da inicial, o rol de testemunhas."
    ],
    "certa": 1,
    "porque": "A queixa poderá ser dada por procurador com poderes especiais, devendo constar do instrumento do mandato o nome do querelante e a menção do fato criminoso; sem a síntese do fato criminoso na procuração, a queixa-crime deve ser rejeitada (CPP · Art. 44).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 68"
  },
  {
    "id": "real-fgv-oab27-q69",
    "leiId": "cpp",
    "numero": "125",
    "ref": "CPP · Art. 125",
    "area": "Processo",
    "q": "Paulo, ofendido em crime contra o patrimônio, apesar de sua excelente condição financeira, veio a descobrir, após a identificação da autoria, que o autor dos fatos adquiriu, com os proventos da infração, determinado bem imóvel. Diante da descoberta, procurou você, na condição de advogado(a), para a adoção das medidas cabíveis. Com base apenas nas informações expostas, a defesa técnica do ofendido deverá esclarecer ser cabível",
    "alts": [
      "o sequestro, desde que após o oferecimento da denúncia, mas exige requerimento do Ministério Público ou decisão do magistrado de ofício.",
      "o arresto, ainda que antes do oferecimento da denúncia, mas a ação principal deverá ser proposta no prazo máximo de 30 dias, sob pena de levantamento.",
      "o sequestro, ainda que antes do oferecimento da denúncia, podendo a decisão judicial ser proferida a partir de requerimento do próprio ofendido.",
      "o arresto, que deve ser processado em autos em apartados, exigindo requerimento do Ministério Público ou decisão do magistrado de ofício."
    ],
    "certa": 2,
    "porque": "Caberá o sequestro dos bens imóveis adquiridos pelo indiciado com os proventos da infração, ainda que já tenham sido transferidos a terceiro, podendo ser ordenado em qualquer fase do processo ou mesmo antes de oferecida a denúncia, a requerimento do ofendido (CPP · Art. 125).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 69"
  },
  {
    "id": "real-fgv-oab27-q71",
    "leiId": "clt",
    "numero": "477",
    "ref": "CLT · Art. 477",
    "area": "Trabalho",
    "q": "Gilda e Renan são empregados da sociedade empresária Alfa Calçados Ltda. há 8 meses, mas, em razão da crise econômica no setor, o empregador resolveu dispensá-los em outubro de 2018. Nesse sentido, concedeu aviso prévio indenizado de 30 dias a Gilda e aviso prévio trabalhado de 30 dias a Renan. Em relação ao prazo máximo, previsto na CLT, para pagamento das verbas devidas pela extinção, assinale a afirmativa correta.",
    "alts": [
      "Ambos os empregados receberão em até 10 dias contados do término do aviso prévio.",
      "Gilda receberá até o 10º dia do término do aviso e Renan, até o 1º dia útil seguinte ao término do aviso prévio.",
      "Gilda e Renan receberão seus créditos em até 10 dias contados da concessão do aviso prévio.",
      "Gilda receberá até o 1º dia útil seguinte ao término do aviso prévio e Renan, até o 10º dia do término do aviso."
    ],
    "certa": 0,
    "porque": "Na extinção do contrato de trabalho, o empregador deverá proceder à anotação na carteira de trabalho, comunicar a dispensa aos órgãos competentes e realizar o pagamento das verbas rescisórias no prazo de até dez dias contados a partir do término do contrato, com ou sem aviso prévio trabalhado (CLT · Art. 477).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 71"
  },
  {
    "id": "real-fgv-oab27-q72",
    "leiId": "clt",
    "numero": "620",
    "ref": "CLT · Art. 620",
    "area": "Trabalho",
    "q": "Em determinada localidade, existe a seguinte situação: a convenção coletiva da categoria para o período 2018/2019 prevê o pagamento de adicional de 70% sobre as horas extras realizadas de segunda-feira a sábado. Ocorre que a sociedade empresária Beta havia assinado um acordo coletivo para o mesmo período, porém alguns dias antes, prevendo o pagamento dessas horas extras com adicional de 60%. De acordo com a CLT, assinale a opção que indica o adicional que deverá prevalecer.",
    "alts": [
      "Prevalecerá o adicional de 70%, por ser mais benéfico aos empregados.",
      "Diante da controvérsia, valerá o adicional de 50% previsto na Constituição Federal.",
      "Deverá ser respeitada a média entre os adicionais previstos em ambas as normas coletivas, ou seja, 65%.",
      "Valerá o adicional de 60% previsto em acordo coletivo, que prevalece sobre a convenção."
    ],
    "certa": 3,
    "porque": "As condições estabelecidas em acordo coletivo de trabalho sempre prevalecerão sobre as estipuladas em convenção coletiva de trabalho; prevalece o adicional de sessenta por cento do acordo, ainda que a convenção preveja setenta por cento (CLT · Art. 620).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 72"
  },
  {
    "id": "real-fgv-oab27-q73",
    "leiId": "clt",
    "numero": "4",
    "ref": "CLT · Art. 4º",
    "area": "Trabalho",
    "q": "Renato trabalha na empresa Ramos Santos Ltda. exercendo a função de técnico de manutenção. De segunda a sexta-feira, ele trabalha das 8h às 17h, com uma hora de almoço, e, aos sábados, das 8h às 12h, sem intervalo. Ocorre que, por reivindicação de alguns funcionários, a empresa instituiu um culto ecumênico toda sexta-feira, ao final do expediente, cujo comparecimento é facultativo. O culto ocorre das 17h às 18h, e Renato passou a frequentá-lo. Diante dessa situação, na hipótese de você ser procurado como advogado(a) em consulta formulada por Renato sobre jornada extraordinária, considerando o enunciado e a legislação trabalhista em vigor, assinale a afirmativa correta.",
    "alts": [
      "Renato não faz jus a qualquer valor de horas extras.",
      "Renato tem direito a uma hora extra semanal, pois o culto foi instituído pela empregadora.",
      "Renato tem direito a uma hora extra diária, de segunda a sexta-feira, em razão do horário de trabalho das 8h às 17h.",
      "Renato tem direito a nove horas extras semanais, sendo cinco de segunda a sexta-feira e mais as 4 aos sábados."
    ],
    "certa": 0,
    "porque": "Por não se considerar tempo à disposição do empregador, não será computado como período extraordinário o tempo de participação em atividades religiosas, ainda que no local de trabalho; com jornada de quarenta e quatro horas semanais e culto facultativo, Renato não faz jus a horas extras (CLT · Art. 4º).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 73"
  },
  {
    "id": "real-fgv-oab27-q74",
    "leiId": "clt",
    "numero": "75-C",
    "ref": "CLT · Art. 75-C",
    "area": "Trabalho",
    "q": "Uma sociedade empresária do ramo de informática, visando à redução de custos, decidiu colocar metade de seus funcionários em teletrabalho, com possibilidade de revogação, caso não desse certo. Sobre o regime de teletrabalho, com base na legislação trabalhista em vigor, assinale a afirmativa correta.",
    "alts": [
      "Poderá ser realizada a alteração do regime de teletrabalho para o presencial por determinação do empregador, garantido o prazo de transição mínimo de 15 dias, com correspondente registro em aditivo contratual.",
      "Os materiais fornecidos pelo empregador para a realização do teletrabalho representam utilidades e integram a remuneração do empregado.",
      "A jornada do empregado em teletrabalho que exceder o limite constitucional será paga como hora extra.",
      "A empresa pode implementar, por vontade própria, o teletrabalho, sendo desnecessária a concordância expressa do empregado, já que seria mais vantajoso para ele."
    ],
    "certa": 0,
    "porque": "Poderá ser realizada a alteração do regime de teletrabalho para o presencial por determinação do empregador, garantido prazo de transição mínimo de quinze dias, com correspondente registro em aditivo contratual (CLT · Art. 75-C).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 74"
  },
  {
    "id": "real-fgv-oab27-q75",
    "leiId": "clt",
    "numero": "611-B",
    "ref": "CLT · Art. 611-B",
    "area": "Trabalho",
    "q": "O sindicato dos empregados em tinturaria de determinado município celebrou, em 2018, acordo coletivo com uma tinturaria, no qual, reconhecendo-se a condição financeira difícil da empresa, aceitou a redução do percentual de FGTS para 3% durante 2 anos. Sobre o caso apresentado, de acordo com a previsão da CLT, assinale a afirmativa correta.",
    "alts": [
      "É válido o acerto realizado porque fruto de negociação coletiva, ao qual a reforma trabalhista conferiu força legal.",
      "Somente se houver homologação do acordo coletivo pela Justiça do Trabalho é que ele terá validade em relação ao FGTS.",
      "A cláusula normativa em questão é nula, porque constitui objeto ilícito negociar percentual de FGTS.",
      "A negociação acerca do FGTS exigiria que, ao menos, fosse pago metade do valor devido, o que não aconteceu no caso apresentado."
    ],
    "certa": 2,
    "porque": "Constitui objeto ilícito de convenção coletiva ou de acordo coletivo de trabalho a supressão ou a redução do valor dos depósitos mensais do Fundo de Garantia do Tempo de Serviço; a cláusula que reduz o FGTS para três por cento é nula (CLT · Art. 611-B).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 75"
  },
  {
    "id": "real-fgv-oab27-q76",
    "leiId": "clt",
    "numero": "847",
    "ref": "CLT · Art. 847",
    "area": "Trabalho",
    "q": "Seu escritório foi contratado pela empresa Alumínio Brilhante Ltda. para assisti-la juridicamente em uma audiência. Você foi designado(a) para a audiência. Forneceram-lhe cópia da defesa e dos documentos, e afirmaram que tudo já havia sido juntado aos autos do processo eletrônico. Na hora da audiência, tendo sido aberta esta, bem como os autos eletrônicos do processo, o juiz constatou que a defesa não estava nos autos, mas apenas os documentos. Diante disso, o juiz facultou-lhe a opção de apresentar defesa. Nos exatos termos previstos na CLT, você deverá",
    "alts": [
      "entregar a cópia escrita que está em sua posse.",
      "aduzir defesa oral em 20 minutos.",
      "requerer o adiamento da audiência para posterior entrega da defesa.",
      "requerer a digitalização da sua defesa para a juntada no processo."
    ],
    "certa": 1,
    "porque": "Não havendo acordo, o reclamado terá vinte minutos para aduzir sua defesa, após a leitura da reclamação, quando esta não for dispensada por ambas as partes; é a defesa oral em vinte minutos prevista na CLT (CLT · Art. 847).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 76"
  },
  {
    "id": "real-fgv-oab27-q77",
    "leiId": "clt",
    "numero": "852-A",
    "ref": "CLT · Art. 852-A",
    "area": "Trabalho",
    "q": "Juca ajuizou ação trabalhista em face da sua ex-empregadora, empresa privada do ramo de mineração. Paulo também ajuizou ação, mas em face de seu ex-empregador, uma empresa de prestação de serviços, e do Município de Nova Iguaçu, no Rio de Janeiro, para quem prestou serviços, requerendo a responsabilização subsidiária. Os respectivos advogados atribuíram o valor correspondente a 20 salários mínimos à causa de Juca e de 15 salários mínimos à causa de Paulo. Diante disso, assinale a afirmativa correta.",
    "alts": [
      "A causa de Juca correrá sob o procedimento sumaríssimo e a de Paulo, sob o ordinário.",
      "Ambas as causas correrão sob o procedimento sumaríssimo.",
      "Ambas as causas correrão sob o procedimento ordinário.",
      "A causa de Juca correrá sob o procedimento ordinário e a de Paulo, sob o sumaríssimo."
    ],
    "certa": 0,
    "porque": "Os dissídios individuais cujo valor não exceda a quarenta vezes o salário mínimo vigente correrão sob o procedimento sumaríssimo, que não se aplica às demandas em que é parte a Administração Pública direta, autárquica e fundacional; a causa de Juca é sumaríssima e a de Paulo, contra o Município, é ordinária (CLT · Art. 852-A).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 77"
  },
  {
    "id": "real-fgv-oab27-q78",
    "leiId": "clt",
    "numero": "883-A",
    "ref": "CLT · Art. 883-A",
    "area": "Trabalho",
    "q": "A sociedade empresária Alfa S. A. está sendo executada na Justiça do Trabalho e, em 13/03/2018, recebeu citação para pagamento da dívida que possui em relação a um processo. Mesmo citada, a sociedade empresária permaneceu inerte, pelo que, no 10º dia contado da citação, o juízo iniciou, a requerimento do exequente a tentativa de bloqueio pelo sistema Bacen-Jud e, paralelamente, inscreveu o nome do executado no Banco Nacional de Devedores Trabalhistas (BNDT). Diante da situação apresentada e dos termos da CLT, assinale a afirmativa correta.",
    "alts": [
      "A atitude do magistrado está correta, eis que não houve o pagamento voluntário da dívida no prazo legal, sendo a inserção imediata no BNDT uma adequada medida coercitiva judicial.",
      "A Lei deixa ao arbítrio do juiz determinar a partir de quando o nome do devedor deve ser inserido em cadastro restritivo de crédito, inclusive no BNDT.",
      "A Justiça do Trabalho não atua mais com inserção e retirada do nome de devedores no BNDT, pelo que a atitude do magistrado é inócua e contrária às regras da CLT.",
      "A decisão que determinou a inserção do nome do devedor no BNDT está equivocada, porque somente poderia ocorrer 45 dias depois de ele não pagar, nem garantir o juízo."
    ],
    "certa": 3,
    "porque": "A decisão judicial transitada em julgado somente poderá gerar inscrição do nome do executado no Banco Nacional de Devedores Trabalhistas depois de transcorrido o prazo de quarenta e cinco dias a contar da citação do executado, se não houver garantia do juízo (CLT · Art. 883-A).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 78"
  },
  {
    "id": "real-fgv-oab27-q79",
    "leiId": "clt",
    "numero": "791-A",
    "ref": "CLT · Art. 791-A",
    "area": "Trabalho",
    "q": "Em reclamação trabalhista ajuizada em fevereiro de 2018, os pedidos formulados por Paulo em face do seu ex-empregador foram julgados totalmente procedentes. Em relação à verba honorária, de acordo com a CLT, sabendo-se que o patrocínio de Paulo foi feito por advogado particular por ele contratado, assinale a afirmativa correta.",
    "alts": [
      "Não haverá condenação em honorários advocatícios, porque o autor não está assistido pelo sindicato de classe.",
      "Haverá condenação em honorários de, no mínimo, 10% e de, no máximo, 20% em favor do advogado.",
      "Haverá condenação em honorários de, no mínimo, 5% e de, no máximo, 15% em favor do advogado.",
      "Somente se a assistência do advogado do autor for gratuita é que haverá condenação em honorários, de até 20%."
    ],
    "certa": 2,
    "porque": "Ao advogado, ainda que atue em causa própria, serão devidos honorários de sucumbência, fixados entre o mínimo de cinco por cento e o máximo de quinze por cento sobre o valor que resultar da liquidação da sentença, do proveito econômico obtido ou do valor atualizado da causa (CLT · Art. 791-A).",
    "origem": "real",
    "fonte": "FGV · OAB 27º Exame · Questão 79"
  }
];
