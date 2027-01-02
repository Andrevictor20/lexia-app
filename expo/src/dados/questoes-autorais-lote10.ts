// Questões AUTORAIS lote 10 (2027-01-02): 80 criadas para as
// áreas fracas lgpd, inclusao, drogas, codigo-eleitoral,
// licitacoes, sus, ldb, propriedade-industrial,
// sociedades-anonimas e execucao-penal (8 por lei) — no estilo
// FGV/Cebraspe (caso curto + 4 alternativas). Critério: artigo
// vigente do pacote (data/leis/*.json, espelho de
// expo/src/dados/leis.json) lido antes da redação, ainda não
// usado pelas questões existentes, gabarito sustentado pelo
// texto do artigo, distrator por troca de prazo/sujeito/
// exceção, certa distribuída entre as 4 posições (2 por
// posição em cada lei). Rotuladas "Autoral Lexia · no estilo
// FGV/Cebraspe": nunca fingir questão de banca. Coordenador
// integra em questoes.ts (este arquivo não é importado ainda
// de propósito).
import type { Questao } from "./questoes.ts";

export const QUESTOES_AUTORAIS_LOTE10: Questao[] = [
  {
    "id": "autoral-lote10-lgpd-9",
    "leiId": "lgpd",
    "numero": "9",
    "ref": "LGPD · Art. 9º",
    "area": "Civil",
    "q": "Titular pede informações claras sobre o tratamento de seus dados e o controlador quer omitir finalidade, compartilhamento e direitos. Segundo a LGPD:",
    "alts": [
      "O titular tem direito ao acesso facilitado a informações claras, adequadas e ostensivas sobre, entre outros, finalidade específica, forma e duração do tratamento, identificação e contato do controlador, uso compartilhado e sua finalidade, responsabilidades dos agentes e direitos do titular, com menção explícita aos do art. 18.",
      "O acesso facilitado limita-se ao nome do controlador, vedada informação sobre finalidade ou compartilhamento.",
      "Informações enganosas ou abusivas mantêm válido o consentimento, ainda que não apresentadas previamente com transparência.",
      "Mudada a finalidade de forma incompatível com o consentimento original, o controlador não precisa informar o titular."
    ],
    "certa": 0,
    "porque": "O art. 9º garante acesso facilitado às informações listadas e trata de consentimento nulo e de mudança de finalidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-lgpd-10",
    "leiId": "lgpd",
    "numero": "10",
    "ref": "LGPD · Art. 10",
    "area": "Civil",
    "q": "Empresa invoca legítimo interesse para tratar todos os dados que possui, sem transparência. Segundo a LGPD:",
    "alts": [
      "O legítimo interesse autoriza tratar quaisquer dados, ainda que desnecessários à finalidade pretendida.",
      "O legítimo interesse só fundamenta tratamento para finalidades legítimas em situações concretas, como apoio e promoção de atividades do controlador e proteção do exercício regular de direitos do titular ou de serviços que o beneficiem; só podem ser tratados os dados estritamente necessários, com medidas de transparência, podendo a autoridade nacional solicitar relatório de impacto.",
      "Tratamento por legítimo interesse dispensa transparência e nunca admite relatório de impacto.",
      "Apoio e promoção de atividades do controlador são finalidades expressamente proibidas ao legítimo interesse."
    ],
    "certa": 1,
    "porque": "O art. 10 limita o legítimo interesse a finalidades legítimas, dados estritamente necessários, transparência e possível relatório de impacto.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-lgpd-12",
    "leiId": "lgpd",
    "numero": "12",
    "ref": "LGPD · Art. 12",
    "area": "Civil",
    "q": "Base de dados foi anonimizada, mas o processo pode ser revertido com esforços razoáveis. Segundo a LGPD:",
    "alts": [
      "Dados anonimizados são sempre dados pessoais, ainda que a reversão seja impossível.",
      "Dados usados para perfil comportamental de pessoa natural identificada nunca podem ser considerados pessoais.",
      "Dados anonimizados não são considerados dados pessoais, salvo quando a anonimização for revertida utilizando exclusivamente meios próprios ou puder ser revertida com esforços razoáveis, considerados fatores como custo, tempo e tecnologias disponíveis.",
      "A autoridade nacional é proibida de dispor sobre padrões e técnicas de anonimização."
    ],
    "certa": 2,
    "porque": "O art. 12 exclui dados anonimizados do conceito de dados pessoais, com exceção da reversão por meios próprios ou esforços razoáveis.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-lgpd-17",
    "leiId": "lgpd",
    "numero": "17",
    "ref": "LGPD · Art. 17",
    "area": "Civil",
    "q": "Pessoa natural questiona a quem pertencem seus dados pessoais e quais direitos fundamentais a LGPD lhe garante. Segundo a LGPD:",
    "alts": [
      "A titularidade dos dados pessoais pertence sempre ao controlador que os coletou.",
      "A LGPD garante apenas privacidade, excluídos liberdade e intimidade.",
      "Somente pessoas jurídicas têm assegurada a titularidade de dados pessoais.",
      "Toda pessoa natural tem assegurada a titularidade de seus dados pessoais e garantidos os direitos fundamentais de liberdade, de intimidade e de privacidade, nos termos da Lei."
    ],
    "certa": 3,
    "porque": "O art. 17 assegura à pessoa natural a titularidade de seus dados e os direitos de liberdade, intimidade e privacidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-lgpd-19",
    "leiId": "lgpd",
    "numero": "19",
    "ref": "LGPD · Art. 19",
    "area": "Civil",
    "q": "Titular requer confirmação de existência e acesso aos seus dados, em formato simplificado ou declaração completa. Segundo a LGPD:",
    "alts": [
      "A confirmação ou o acesso serão providenciados, mediante requisição do titular, em formato simplificado, imediatamente, ou por declaração clara e completa, com origem dos dados, inexistência de registro, critérios e finalidade, observados segredos comercial e industrial, no prazo de até quinze dias do requerimento.",
      "A declaração completa deve ser fornecida em até noventa dias, sem indicar origem, critérios ou finalidade.",
      "O formato simplificado só pode ser entregue após trinta dias do requerimento.",
      "As informações só podem ser fornecidas impressas, vedado meio eletrônico seguro a critério do titular."
    ],
    "certa": 0,
    "porque": "O art. 19 prevê formato simplificado imediato ou declaração completa em até 15 dias, com fornecimento eletrônico ou impresso a critério do titular.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-lgpd-23",
    "leiId": "lgpd",
    "numero": "23",
    "ref": "LGPD · Art. 23",
    "area": "Civil",
    "q": "Órgão público trata dados pessoais para executar suas competências legais. Segundo a LGPD:",
    "alts": [
      "O tratamento público pode perseguir finalidade privada, sem informação sobre previsão legal ou práticas utilizadas.",
      "O tratamento por pessoa jurídica de direito público deve atender à finalidade pública, na persecução do interesse público, para executar competências legais ou cumprir atribuições do serviço público, informadas as hipóteses de tratamento com previsão legal, finalidade, procedimentos e práticas em veículos de fácil acesso, preferencialmente sítios eletrônicos, e indicado encarregado.",
      "É vedado indicar encarregado nas operações de tratamento de dados por órgãos públicos.",
      "A LGPD dispensa os órgãos públicos de instituir as autoridades previstas na Lei de Acesso à Informação."
    ],
    "certa": 1,
    "porque": "O art. 23 exige finalidade pública, publicidade das hipóteses de tratamento e indicação de encarregado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-lgpd-27",
    "leiId": "lgpd",
    "numero": "27",
    "ref": "LGPD · Art. 27",
    "area": "Civil",
    "q": "Órgão público pretende comunicar dados pessoais a empresa privada. Segundo a LGPD:",
    "alts": [
      "A comunicação a pessoa privada é livre, sem informação à autoridade nacional nem consentimento em qualquer hipótese.",
      "O consentimento do titular é exigido mesmo nas hipóteses legais de dispensa previstas na LGPD.",
      "A comunicação ou o uso compartilhado de dados pessoais de pessoa jurídica de direito público a pessoa de direito privado será informado à autoridade nacional e dependerá de consentimento do titular, exceto nas hipóteses de dispensa de consentimento, nos casos de uso compartilhado com publicidade legal e nas exceções do § 1º do art. 26.",
      "Uso compartilhado com publicidade legal é exceção proibida pela LGPD."
    ],
    "certa": 2,
    "porque": "O art. 27 exige informação à autoridade nacional e consentimento, ressalvadas as exceções legais nele indicadas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-lgpd-35",
    "leiId": "lgpd",
    "numero": "35",
    "ref": "LGPD · Art. 35",
    "area": "Civil",
    "q": "Transferência internacional usará cláusulas-padrão contratuais e normas corporativas globais. Segundo a LGPD:",
    "alts": [
      "Cláusulas-padrão são definidas livremente por cada controlador, sem atuação da autoridade nacional.",
      "Organismos de certificação designados ficam fora da fiscalização da autoridade nacional.",
      "Atos de organismo de certificação em desconformidade com a Lei não podem ser revistos nem anulados.",
      "A definição do conteúdo de cláusulas-padrão contratuais e a verificação de cláusulas específicas, normas corporativas globais, selos, certificados e códigos de conduta serão realizadas pela autoridade nacional, que pode designar organismos de certificação sob sua fiscalização e rever ou anular seus atos em desconformidade com a Lei."
    ],
    "certa": 3,
    "porque": "O art. 35 atribui à autoridade nacional definir cláusulas-padrão e verificar garantias de transferência, inclusive por organismos fiscalizados.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-inclusao-12",
    "leiId": "inclusao",
    "numero": "12",
    "ref": "Lei 13.146/2015 · Art. 12",
    "area": "Social",
    "q": "Pessoa com deficiência será submetida a tratamento, hospitalização e pesquisa científica. Segundo a Lei Brasileira de Inclusão:",
    "alts": [
      "O consentimento prévio, livre e esclarecido da pessoa com deficiência é indispensável para tratamento, procedimento, hospitalização e pesquisa científica; em situação de curatela, deve ser assegurada sua participação, no maior grau possível, para a obtenção do consentimento.",
      "O consentimento prévio é dispensável em hospitalização e pesquisa científica.",
      "Em situação de curatela, a participação da pessoa com deficiência deve ser excluída da obtenção do consentimento.",
      "Pesquisa com pessoa tutelada ou curatelada é a regra, ainda havendo opção comparável com participantes não tutelados."
    ],
    "certa": 0,
    "porque": "O art. 12 exige consentimento prévio, livre e esclarecido e participação máxima da pessoa em curatela.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-inclusao-15",
    "leiId": "inclusao",
    "numero": "15",
    "ref": "Lei 13.146/2015 · Art. 15",
    "area": "Social",
    "q": "Equipe avalia necessidades, habilidades e potencialidades de pessoa com deficiência para habilitação e reabilitação. Segundo a Lei Brasileira de Inclusão:",
    "alts": [
      "A avaliação deve ser feita por um único profissional, vedada atuação multidisciplinar.",
      "O processo baseia-se em avaliação multidisciplinar, observadas diretrizes como diagnóstico e intervenção precoces, compensação de perda ou limitação funcional, atuação permanente e articulada de políticas públicas, rede de serviços intersetorial e prestação próxima ao domicílio, inclusive na zona rural, respeitadas as Redes de Atenção à Saúde e as normas do SUS.",
      "Diagnóstico e intervenção devem ser tardios, após esgotadas as limitações funcionais.",
      "Serviços devem ficar distantes do domicílio, excluída a zona rural."
    ],
    "certa": 1,
    "porque": "O art. 15 prevê avaliação multidisciplinar e diretrizes de intervenção precoce, rede intersetorial e proximidade do domicílio.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-inclusao-16",
    "leiId": "inclusao",
    "numero": "16",
    "ref": "Lei 13.146/2015 · Art. 16",
    "area": "Social",
    "q": "Programa de reabilitação define garantias de acessibilidade, tecnologia assistiva e capacitação profissional. Segundo a Lei Brasileira de Inclusão:",
    "alts": [
      "Acessibilidade é exigida apenas na entrada do serviço, não nos demais ambientes.",
      "Tecnologia assistiva e apoio técnico profissional são vedados nos programas de reabilitação.",
      "Nos programas e serviços de habilitação e reabilitação são garantidos organização, serviços, métodos, técnicas e recursos adequados a cada pessoa, acessibilidade em todos os ambientes e serviços, tecnologia assistiva e de reabilitação, materiais e equipamentos adequados, apoio técnico profissional e capacitação continuada dos profissionais participantes.",
      "Capacitação continuada dos profissionais é proibida para preservar métodos antigos."
    ],
    "certa": 2,
    "porque": "O art. 16 garante acessibilidade integral, tecnologia assistiva, apoio técnico e capacitação continuada.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-inclusao-19",
    "leiId": "inclusao",
    "numero": "19",
    "ref": "Lei 13.146/2015 · Art. 19",
    "area": "Social",
    "q": "Gestor do SUS planeja ações de prevenção de deficiências por causas evitáveis. Segundo a Lei Brasileira de Inclusão:",
    "alts": [
      "A prevenção de deficiências por causas evitáveis não compete ao SUS.",
      "Acompanhamento da gravidez e parto humanizado e seguro são excluídos dessas ações.",
      "Imunização e triagem neonatal devem ser reduzidas como forma de prevenção.",
      "Compete ao SUS desenvolver ações de prevenção de deficiências por causas evitáveis, inclusive acompanhamento da gravidez, parto e puerpério com parto humanizado e seguro, práticas alimentares adequadas, imunização e triagem neonatal, identificação e controle da gestante de alto risco e aprimoramento do atendimento neonatal, inclusive por telessaúde."
    ],
    "certa": 3,
    "porque": "O art. 19 atribui ao SUS a prevenção de deficiências evitáveis e lista ações da gestação ao atendimento neonatal.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-inclusao-20",
    "leiId": "inclusao",
    "numero": "20",
    "ref": "Lei 13.146/2015 · Art. 20",
    "area": "Social",
    "q": "Operadora de plano de saúde oferece à pessoa com deficiência cobertura menor que a dos demais clientes. Segundo a Lei Brasileira de Inclusão:",
    "alts": [
      "As operadoras de planos e seguros privados de saúde são obrigadas a garantir à pessoa com deficiência, no mínimo, todos os serviços e produtos ofertados aos demais clientes.",
      "Operadoras podem ofertar à pessoa com deficiência apenas metade dos serviços dos demais clientes.",
      "A garantia mínima vale só para seguros públicos, nunca para planos privados de saúde.",
      "Serviços e produtos ofertados aos demais clientes podem ser negados por motivo de deficiência."
    ],
    "certa": 0,
    "porque": "O art. 20 obriga operadoras privadas a garantir, no mínimo, os mesmos serviços e produtos dos demais clientes.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-inclusao-22",
    "leiId": "inclusao",
    "numero": "22",
    "ref": "Lei 13.146/2015 · Art. 22",
    "area": "Social",
    "q": "Pessoa com deficiência internada quer acompanhante em tempo integral, mas o hospital alega impossibilidade. Segundo a Lei Brasileira de Inclusão:",
    "alts": [
      "O acompanhante só pode permanecer uma hora por dia, ainda que haja condições adequadas.",
      "É assegurado à pessoa com deficiência internada ou em observação o direito a acompanhante ou atendente pessoal, com condições adequadas para permanência em tempo integral; na impossibilidade, o profissional de saúde responsável deve justificá-la por escrito e a instituição deve adotar providências para suprir a ausência.",
      "A impossibilidade de permanência dispensa justificativa escrita do profissional responsável.",
      "Impossibilitado o acompanhante, a instituição nada deve fazer para suprir sua ausência."
    ],
    "certa": 1,
    "porque": "O art. 22 assegura acompanhante ou atendente pessoal em tempo integral, com justificativa escrita e suprimento da ausência.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-inclusao-26",
    "leiId": "inclusao",
    "numero": "26",
    "ref": "Lei 13.146/2015 · Art. 26",
    "area": "Social",
    "q": "Serviço de saúde privado suspeita de violência contra pessoa com deficiência. Segundo a Lei Brasileira de Inclusão:",
    "alts": [
      "A notificação só é obrigatória após confirmação judicial da violência, nunca na suspeita.",
      "Serviços privados de saúde estão dispensados da notificação compulsória.",
      "Casos de suspeita ou confirmação de violência contra a pessoa com deficiência serão objeto de notificação compulsória pelos serviços de saúde públicos e privados à autoridade policial e ao Ministério Público, além dos Conselhos dos Direitos da Pessoa com Deficiência; violência é qualquer ação ou omissão, em local público ou privado, que cause morte, dano ou sofrimento físico ou psicológico.",
      "Violência abrange apenas ação em local público que cause morte, excluída omissão e sofrimento psicológico."
    ],
    "certa": 2,
    "porque": "O art. 26 impõe notificação compulsória de suspeita ou confirmação de violência e define seu alcance.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-inclusao-27",
    "leiId": "inclusao",
    "numero": "27",
    "ref": "Lei 13.146/2015 · Art. 27",
    "area": "Social",
    "q": "Família busca educação inclusiva para pessoa com deficiência em todos os níveis. Segundo a Lei Brasileira de Inclusão:",
    "alts": [
      "O sistema educacional inclusivo é garantido apenas no ensino fundamental.",
      "Aprendizado ao longo de toda a vida é vedado após a educação básica.",
      "Assegurar educação de qualidade é dever exclusivo da família, sem Estado, comunidade escolar ou sociedade.",
      "A educação é direito da pessoa com deficiência, assegurados sistema educacional inclusivo em todos os níveis e aprendizado ao longo de toda a vida, para o máximo desenvolvimento possível de talentos e habilidades segundo suas características, interesses e necessidades; é dever do Estado, da família, da comunidade escolar e da sociedade assegurar educação de qualidade, a salvo de violência, negligência e discriminação."
    ],
    "certa": 3,
    "porque": "O art. 27 garante educação inclusiva em todos os níveis e aprendizado ao longo da vida, com dever compartilhado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-drogas-4",
    "leiId": "drogas",
    "numero": "4",
    "ref": "Lei 11.343/2006 · Art. 4º",
    "area": "Penal",
    "q": "Gestor define princípios do Sisnad e discute direitos fundamentais, diversidade e participação social. Segundo a Lei de Drogas:",
    "alts": [
      "São princípios do Sisnad, entre outros, respeito aos direitos fundamentais, especialmente autonomia e liberdade, respeito à diversidade e às especificidades populacionais, responsabilidade compartilhada entre Estado e sociedade, reconhecimento da intersetorialidade e articulação com Ministério Público e Poderes Legislativo e Judiciário.",
      "Autonomia e liberdade da pessoa humana são princípios expressamente afastados do Sisnad.",
      "Participação social é vedada, pois a responsabilidade é exclusiva do Estado.",
      "Articulação com Ministério Público, Legislativo e Judiciário é proibida ao Sisnad."
    ],
    "certa": 0,
    "porque": "O art. 4º lista princípios como direitos fundamentais, diversidade, responsabilidade compartilhada e intersetorialidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-drogas-5",
    "leiId": "drogas",
    "numero": "5",
    "ref": "Lei 11.343/2006 · Art. 5º",
    "area": "Penal",
    "q": "Plano nacional sobre drogas define objetivos do Sisnad além da repressão. Segundo a Lei de Drogas:",
    "alts": [
      "O único objetivo do Sisnad é reprimir o tráfico, excluída inclusão social.",
      "São objetivos do Sisnad contribuir para a inclusão social do cidadão, torná-lo menos vulnerável a comportamentos de risco, promover a construção e socialização do conhecimento sobre drogas, integrar políticas de prevenção, atenção, reinserção e repressão às políticas setoriais e assegurar coordenação, integração e articulação das atividades legais.",
      "Construção e socialização do conhecimento sobre drogas são objetivos proibidos.",
      "Políticas sobre drogas não devem integrar-se às políticas públicas setoriais."
    ],
    "certa": 1,
    "porque": "O art. 5º fixa objetivos de inclusão, conhecimento, integração de políticas e articulação das atividades do Sisnad.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-drogas-7",
    "leiId": "drogas",
    "numero": "7",
    "ref": "Lei 11.343/2006 · Art. 7º",
    "area": "Penal",
    "q": "União e Municípios discutem quem orienta e quem executa as atividades do Sisnad. Segundo a Lei de Drogas:",
    "alts": [
      "A organização do Sisnad impõe orientação municipal e execução exclusivamente centralizada na União.",
      "Execução descentralizada é vedada nas esferas estadual e municipal.",
      "A organização do Sisnad assegura orientação central e execução descentralizada das atividades, nas esferas federal, distrital, estadual e municipal, constituindo matéria definida no regulamento da Lei.",
      "A organização do Sisnad não pode ser matéria de regulamento."
    ],
    "certa": 2,
    "porque": "O art. 7º combina orientação central com execução descentralizada nas quatro esferas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-drogas-16",
    "leiId": "drogas",
    "numero": "16",
    "ref": "Lei 11.343/2006 · Art. 16",
    "area": "Penal",
    "q": "Instituição de saúde atende usuários de drogas e registra óbitos relacionados. Segundo a Lei de Drogas:",
    "alts": [
      "A comunicação deve expor publicamente a identidade das pessoas atendidas.",
      "Óbitos ocorridos não devem ser comunicados ao sistema municipal de saúde.",
      "A comunicação é feita diretamente a empregadores dos usuários, sem órgão municipal de saúde.",
      "Instituições de atenção à saúde e assistência social que atendam usuários ou dependentes de drogas devem comunicar ao órgão competente do respectivo sistema municipal de saúde os casos atendidos e os óbitos ocorridos, preservando a identidade das pessoas, conforme orientações da União."
    ],
    "certa": 3,
    "porque": "O art. 16 exige comunicação de casos e óbitos ao sistema municipal de saúde, com preservação da identidade.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-drogas-17",
    "leiId": "drogas",
    "numero": "17",
    "ref": "Lei 11.343/2006 · Art. 17",
    "area": "Penal",
    "q": "Órgãos federais organizam dados nacionais de repressão ao tráfico ilícito. Segundo a Lei de Drogas:",
    "alts": [
      "Os dados estatísticos nacionais de repressão ao tráfico ilícito de drogas integrarão sistema de informações do Poder Executivo.",
      "Dados estatísticos de repressão ao tráfico devem ser destruídos e não integrar sistema algum.",
      "Os dados integrarão exclusivamente sistema privado de empresas de segurança.",
      "A integração é proibida ao Poder Executivo, cabendo só ao Judiciário."
    ],
    "certa": 0,
    "porque": "O art. 17 determina que os dados estatísticos nacionais de repressão integrem sistema de informações do Poder Executivo.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-drogas-18",
    "leiId": "drogas",
    "numero": "18",
    "ref": "Lei 11.343/2006 · Art. 18",
    "area": "Penal",
    "q": "Programa comunitário quer saber o que a Lei de Drogas considera atividade de prevenção do uso indevido. Segundo a Lei de Drogas:",
    "alts": [
      "Prevenção é apenas a prisão de usuários em locais de consumo.",
      "Constituem atividades de prevenção do uso indevido de drogas aquelas direcionadas à redução dos fatores de vulnerabilidade e risco e à promoção e fortalecimento dos fatores de proteção.",
      "Atividades de prevenção devem aumentar fatores de vulnerabilidade e risco.",
      "Fortalecimento de fatores de proteção é excluído do conceito legal de prevenção."
    ],
    "certa": 1,
    "porque": "O art. 18 define prevenção pela redução de vulnerabilidade e risco e fortalecimento de fatores de proteção.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-drogas-20",
    "leiId": "drogas",
    "numero": "20",
    "ref": "Lei 11.343/2006 · Art. 20",
    "area": "Penal",
    "q": "Serviço define atividades de atenção ao usuário, ao dependente e a seus familiares. Segundo a Lei de Drogas:",
    "alts": [
      "Atenção limita-se a punir o usuário, sem familiares nem qualidade de vida.",
      "Redução de riscos e danos associados ao uso é vedada como atividade de atenção.",
      "Constituem atividades de atenção ao usuário e dependente de drogas e respectivos familiares aquelas que visem à melhoria da qualidade de vida e à redução dos riscos e dos danos associados ao uso de drogas.",
      "Melhoria da qualidade de vida é objetivo proibido dessas atividades."
    ],
    "certa": 2,
    "porque": "O art. 20 define atenção pela melhoria da qualidade de vida e redução de riscos e danos, incluindo familiares.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-drogas-21",
    "leiId": "drogas",
    "numero": "21",
    "ref": "Lei 11.343/2006 · Art. 21",
    "area": "Penal",
    "q": "Projeto social define atividades de reinserção social de dependente e familiares. Segundo a Lei de Drogas:",
    "alts": [
      "Reinserção social é o isolamento permanente do usuário de redes sociais.",
      "Familiares são excluídos das atividades de reinserção social.",
      "Integração em redes sociais é proibida como finalidade da reinserção.",
      "Constituem atividades de reinserção social do usuário ou dependente de drogas e respectivos familiares aquelas direcionadas para sua integração ou reintegração em redes sociais."
    ],
    "certa": 3,
    "porque": "O art. 21 define reinserção social como integração ou reintegração em redes sociais, incluindo familiares.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-codigo-eleitoral-9",
    "leiId": "codigo-eleitoral",
    "numero": "9",
    "ref": "Código Eleitoral · Art. 9º",
    "area": "Constitucional",
    "q": "Responsável descumpre deveres ligados ao alistamento e ao voto previstos nos arts. 7º e 8º. Segundo o Código Eleitoral:",
    "alts": [
      "Os responsáveis pela inobservância do disposto nos arts. 7º e 8º incorrerão na multa de um a três salários-mínimos vigentes na zona eleitoral ou de suspensão disciplinar até trinta dias.",
      "A multa é de dez a trinta salários-mínimos, sem alternativa de suspensão disciplinar.",
      "A suspensão disciplinar pode chegar a trezentos dias como regra.",
      "Nenhuma sanção alcança responsáveis pela inobservância dos arts. 7º e 8º."
    ],
    "certa": 0,
    "porque": "O art. 9º prevê multa de 1 a 3 salários-mínimos da zona eleitoral ou suspensão disciplinar até 30 dias.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-codigo-eleitoral-10",
    "leiId": "codigo-eleitoral",
    "numero": "10",
    "ref": "Código Eleitoral · Art. 10",
    "area": "Constitucional",
    "q": "Eleitor não votou por motivo justificado e pede documento que o isente das sanções legais. Segundo o Código Eleitoral:",
    "alts": [
      "O documento de isenção é fornecido pelo partido político do eleitor.",
      "O juiz eleitoral fornecerá aos que não votarem por motivo justificado e aos não alistados nos termos dos arts. 5º e 6º, nº 1, documento que os isente das sanções legais.",
      "Quem não votou por motivo justificado nunca pode receber documento de isenção.",
      "Não alistados nos termos legais são proibidos de receber o documento."
    ],
    "certa": 1,
    "porque": "O art. 10 atribui ao juiz eleitoral fornecer documento de isenção a quem não votou justificadamente e a não alistados legais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-codigo-eleitoral-12",
    "leiId": "codigo-eleitoral",
    "numero": "12",
    "ref": "Código Eleitoral · Art. 12",
    "area": "Constitucional",
    "q": "Estudante organiza os órgãos da Justiça Eleitoral e suas sedes. Segundo o Código Eleitoral:",
    "alts": [
      "Juntas e juízes eleitorais não são órgãos da Justiça Eleitoral.",
      "O Tribunal Superior Eleitoral tem jurisdição apenas no Distrito Federal.",
      "São órgãos da Justiça Eleitoral o Tribunal Superior Eleitoral, com sede na Capital da República e jurisdição em todo o País, um Tribunal Regional na Capital de cada Estado, no Distrito Federal e, mediante proposta do Tribunal Superior, na Capital de Território, as juntas eleitorais e os juízes eleitorais.",
      "Tribunal Regional existe só na Capital da República, nunca nos Estados."
    ],
    "certa": 2,
    "porque": "O art. 12 lista TSE, Tribunais Regionais, juntas eleitorais e juízes eleitorais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-codigo-eleitoral-13",
    "leiId": "codigo-eleitoral",
    "numero": "13",
    "ref": "Código Eleitoral · Art. 13",
    "area": "Constitucional",
    "q": "Tribunal Regional Eleitoral pretende reduzir seu número de juízes e, alternativamente, elevá-lo. Segundo o Código Eleitoral:",
    "alts": [
      "O número de juízes regionais pode ser reduzido livremente por cada Tribunal Regional.",
      "A elevação pode chegar a dezenove juízes, sem proposta do Tribunal Superior.",
      "Redução e elevação são proibidas em qualquer hipótese.",
      "O número de juízes dos Tribunais Regionais não será reduzido, mas poderá ser elevado até nove, mediante proposta do Tribunal Superior e na forma por ele sugerida."
    ],
    "certa": 3,
    "porque": "O art. 13 veda redução e permite elevação até nove, mediante proposta do Tribunal Superior.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-codigo-eleitoral-15",
    "leiId": "codigo-eleitoral",
    "numero": "15",
    "ref": "Código Eleitoral · Art. 15",
    "area": "Constitucional",
    "q": "Tribunal Eleitoral escolhe substitutos dos membros efetivos. Segundo o Código Eleitoral:",
    "alts": [
      "Os substitutos dos membros efetivos dos Tribunais Eleitorais serão escolhidos na mesma ocasião e pelo mesmo processo, em número igual para cada categoria.",
      "Substitutos são escolhidos em ocasião diversa e por processo secreto próprio.",
      "O número de substitutos deve ser o dobro para uma categoria e metade para outra.",
      "Membros efetivos não podem ter substitutos escolhidos."
    ],
    "certa": 0,
    "porque": "O art. 15 exige escolha dos substitutos na mesma ocasião e pelo mesmo processo, em número igual por categoria.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-codigo-eleitoral-17",
    "leiId": "codigo-eleitoral",
    "numero": "17",
    "ref": "Código Eleitoral · Art. 17",
    "area": "Constitucional",
    "q": "Tribunal Superior Eleitoral elege presidente, vice-presidente e Corregedor-Geral. Segundo o Código Eleitoral:",
    "alts": [
      "O presidente do TSE deve ser juiz eleitoral de primeira instância, vedada escolha de ministro do STF.",
      "O TSE elegerá para presidente um dos ministros do Supremo Tribunal Federal, cabendo ao outro a vice-presidência, e para Corregedor-Geral da Justiça Eleitoral um dos seus membros, cujas atribuições serão fixadas pelo Tribunal e cujos provimentos vinculam os Corregedores Regionais.",
      "O Corregedor-Geral é escolhido fora dos membros do TSE e seus provimentos não vinculam Corregedores Regionais.",
      "As atribuições do Corregedor-Geral são fixadas por partido político."
    ],
    "certa": 1,
    "porque": "O art. 17 regula presidente e vice entre ministros do STF e Corregedor-Geral entre membros do TSE, com provimentos vinculantes.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-codigo-eleitoral-18",
    "leiId": "codigo-eleitoral",
    "numero": "18",
    "ref": "Código Eleitoral · Art. 18",
    "area": "Constitucional",
    "q": "Ministério Público atua junto ao Tribunal Superior Eleitoral. Segundo o Código Eleitoral:",
    "alts": [
      "As funções de Procurador-Geral junto ao TSE cabem ao presidente do Tribunal.",
      "Membros designados para auxiliar terão assento deliberativo no TSE.",
      "Exercerá as funções de Procurador-Geral junto ao TSE o Procurador-Geral da República, funcionando em suas faltas e impedimentos seu substituto legal, podendo designar outros membros do Ministério Público da União com exercício no Distrito Federal para auxiliá-lo, sem prejuízo de suas funções e sem assento no Tribunal.",
      "Em faltas do Procurador-Geral da República, ninguém pode substituí-lo legalmente."
    ],
    "certa": 2,
    "porque": "O art. 18 atribui a função ao Procurador-Geral da República e regula substituto e auxiliares sem assento.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-codigo-eleitoral-19",
    "leiId": "codigo-eleitoral",
    "numero": "19",
    "ref": "Código Eleitoral · Art. 19",
    "area": "Constitucional",
    "q": "TSE delibera sobre recurso que importa anulação geral de eleições, com um juiz impedido. Segundo o Código Eleitoral:",
    "alts": [
      "Deliberações do TSE são sempre secretas e sem presença mínima de membros.",
      "Anulação geral de eleições pode ser decidida com apenas dois membros presentes.",
      "Havendo impedimento, é proibido convocar substituto ou suplente.",
      "O Tribunal Superior delibera por maioria de votos, em sessão pública, com presença da maioria de seus membros; decisões sobre interpretação do Código Eleitoral em face da Constituição, cassação de registro de partidos, anulação geral de eleições ou perda de diplomas só podem ser tomadas com presença de todos os membros, convocado substituto ou suplente se houver impedimento."
    ],
    "certa": 3,
    "porque": "O art. 19 exige sessão pública e maioria, com presença de todos nas decisões especiais nele listadas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-licitacoes-7",
    "leiId": "licitacoes",
    "numero": "7",
    "ref": "Lei 14.133/2021 · Art. 7º",
    "area": "Administrativo",
    "q": "Autoridade designa agentes para funções essenciais de licitações e contratos, incluindo parente de licitante habitual. Segundo a Lei de Licitações:",
    "alts": [
      "Cabe à autoridade máxima, ou a quem as normas indicarem, promover gestão por competências e designar agentes preferencialmente efetivos ou empregados públicos permanentes, com atribuições, formação ou qualificação compatível, que não sejam cônjuge ou companheiro de licitantes ou contratados habituais nem tenham com eles parentesco até o terceiro grau ou vínculo técnico, comercial, econômico, financeiro, trabalhista ou civil, observada a segregação de funções.",
      "Cônjuge de licitante habitual deve ser designado preferencialmente para fiscalizar sua contratação.",
      "A segregação de funções é vedada, devendo o mesmo agente atuar simultaneamente nas funções mais arriscadas.",
      "Requisitos de designação não se aplicam a assessoramento jurídico e controle interno."
    ],
    "certa": 0,
    "porque": "O art. 7º fixa requisitos dos agentes, veda vínculos com licitantes habituais e impõe segregação de funções.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-licitacoes-8",
    "leiId": "licitacoes",
    "numero": "8",
    "ref": "Lei 14.133/2021 · Art. 8º",
    "area": "Administrativo",
    "q": "Licitação de bens especiais será conduzida por agente de contratação e equipe de apoio. Segundo a Lei de Licitações:",
    "alts": [
      "O agente de contratação deve ser sempre pessoa estranha aos quadros permanentes da Administração.",
      "A licitação será conduzida por agente de contratação designado entre servidores efetivos ou empregados públicos permanentes, para decidir, acompanhar o trâmite, dar impulso e executar atividades até a homologação, auxiliado por equipe de apoio e respondendo individualmente, salvo indução a erro pela equipe; em bens ou serviços especiais, pode ser substituído por comissão de no mínimo três membros, solidariamente responsáveis, ressalvada divergência fundamentada em ata.",
      "Equipe de apoio responde sozinha por todos os atos, mesmo sem induzir o agente a erro.",
      "Comissão de contratação pode ter um único membro em bens ou serviços especiais."
    ],
    "certa": 1,
    "porque": "O art. 8º define agente de contratação, equipe de apoio e comissão mínima de três membros para casos especiais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-licitacoes-10",
    "leiId": "licitacoes",
    "numero": "10",
    "ref": "Lei 14.133/2021 · Art. 10",
    "area": "Administrativo",
    "q": "Servidor que seguiu estritamente parecer jurídico precisa defender-se em esfera judicial, já fora do cargo. Segundo a Lei de Licitações:",
    "alts": [
      "A advocacia pública é proibida de representar agente que seguiu parecer jurídico.",
      "A representação cessa automaticamente se o agente deixar o cargo.",
      "Se autoridades e servidores precisarem defender-se nas esferas administrativa, controladora ou judicial por ato praticado com estrita observância de orientação em parecer jurídico legal, a advocacia pública promoverá, a critério do agente, sua representação judicial ou extrajudicial, inclusive se ele não mais ocupar o cargo, salvo provas de atos ilícitos dolosos nos autos.",
      "Provas de atos ilícitos dolosos nos autos obrigam a advocacia pública a representar o agente."
    ],
    "certa": 2,
    "porque": "O art. 10 garante representação pela advocacia pública a quem seguiu parecer jurídico, mesmo após deixar o cargo, com exceção dolosa.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-licitacoes-12",
    "leiId": "licitacoes",
    "numero": "12",
    "ref": "Lei 14.133/2021 · Art. 12",
    "area": "Administrativo",
    "q": "Licitante descumpre exigência meramente formal e apresenta cópia de documento. Segundo a Lei de Licitações:",
    "alts": [
      "Qualquer falha formal, ainda que irrelevante, invalida automaticamente todo o processo.",
      "Reconhecimento de firma é sempre exigido, mesmo sem dúvida de autenticidade ou imposição legal.",
      "Atos do processo licitatório são proibidos em meio digital.",
      "No processo licitatório, documentos serão escritos, com data, local e assinatura, valores em moeda corrente nacional ressalvada hipótese legal, desatendimento de exigências meramente formais que não comprometa qualificação ou compreensão da proposta não afasta licitante nem invalida o processo, autenticidade de cópia pode ser provada perante agente da Administração ou por declaração de advogado e atos serão preferencialmente digitais."
    ],
    "certa": 3,
    "porque": "O art. 12 regula forma, moeda, formalidades não essenciais, autenticidade e preferência por atos digitais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-licitacoes-13",
    "leiId": "licitacoes",
    "numero": "13",
    "ref": "Lei 14.133/2021 · Art. 13",
    "area": "Administrativo",
    "q": "Cidadão pede acesso imediato ao conteúdo das propostas antes da abertura. Segundo a Lei de Licitações:",
    "alts": [
      "Os atos do processo licitatório são públicos, ressalvadas informações cujo sigilo seja imprescindível à segurança da sociedade e do Estado na forma da lei, com publicidade diferida quanto ao conteúdo das propostas até a abertura e quanto ao orçamento da Administração nos termos legais.",
      "Todos os atos licitatórios são sigilosos, inclusive após a abertura das propostas.",
      "Conteúdo das propostas deve ser publicado antes da abertura para todos os concorrentes.",
      "Sigilo imprescindível à segurança da sociedade e do Estado nunca ressalva a publicidade."
    ],
    "certa": 0,
    "porque": "O art. 13 estabelece publicidade dos atos, com sigilo legal e publicidade diferida de propostas e orçamento.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-licitacoes-20",
    "leiId": "licitacoes",
    "numero": "20",
    "ref": "Lei 14.133/2021 · Art. 20",
    "area": "Administrativo",
    "q": "Órgão quer comprar itens de consumo de luxo para suas repartições. Segundo a Lei de Licitações:",
    "alts": [
      "Artigos de luxo devem ser preferidos em compras de itens de consumo.",
      "Itens de consumo para suprir demandas das estruturas da Administração devem ser de qualidade comum, não superior à necessária às finalidades, vedada aquisição de artigos de luxo, cabendo aos Poderes definir em regulamento limites entre comum e luxo.",
      "Qualidade superior à necessária é obrigatória para todos os itens de consumo.",
      "Limites entre comum e luxo não podem ser definidos em regulamento."
    ],
    "certa": 1,
    "porque": "O art. 20 exige qualidade comum, veda luxo e remete limites a regulamento dos Poderes.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-licitacoes-24",
    "leiId": "licitacoes",
    "numero": "24",
    "ref": "Lei 14.133/2021 · Art. 24",
    "area": "Administrativo",
    "q": "Administração quer orçamento estimado sigiloso em licitação por maior desconto. Segundo a Lei de Licitações:",
    "alts": [
      "Orçamento sigiloso dispensa justificativa e oculta também quantitativos necessários às propostas.",
      "O sigilo prevalece contra órgãos de controle interno e externo.",
      "Desde que justificado, o orçamento estimado pode ter caráter sigiloso, sem prejuízo da divulgação de quantitativos e demais informações necessárias às propostas, não prevalecendo o sigilo para órgãos de controle interno e externo; no critério de maior desconto, o preço estimado ou máximo aceitável constará do edital.",
      "Em maior desconto, preço estimado ou máximo aceitável é proibido no edital."
    ],
    "certa": 2,
    "porque": "O art. 24 admite orçamento sigiloso justificado, com acesso do controle e preço no edital no maior desconto.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-licitacoes-27",
    "leiId": "licitacoes",
    "numero": "27",
    "ref": "Lei 14.133/2021 · Art. 27",
    "area": "Administrativo",
    "q": "Empresas foram favorecidas por margem de preferência e cidadão quer saber valores destinados. Segundo a Lei de Licitações:",
    "alts": [
      "A relação de empresas favorecidas deve permanecer sigilosa por dez exercícios.",
      "A divulgação ocorre apenas em mural interno, vedado sítio eletrônico oficial.",
      "O volume de recursos por empresa não pode ser indicado na divulgação.",
      "Será divulgada, em sítio eletrônico oficial, a cada exercício financeiro, a relação de empresas favorecidas em decorrência do art. 26, com indicação do volume de recursos destinados a cada uma delas."
    ],
    "certa": 3,
    "porque": "O art. 27 manda divulgar anualmente, em sítio oficial, empresas favorecidas e recursos destinados a cada uma.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-sus-21",
    "leiId": "sus",
    "numero": "21",
    "ref": "Lei 8.080/1990 · Art. 21",
    "area": "Social",
    "q": "Clínica privada pretende atuar na assistência à saúde por iniciativa própria. Segundo a Lei do SUS:",
    "alts": [
      "A assistência à saúde é livre à iniciativa privada.",
      "A assistência à saúde é monopólio exclusivo do Estado, vedada iniciativa privada.",
      "Iniciativa privada só pode atuar em assistência à saúde fora do Brasil.",
      "A liberdade da iniciativa privada depende de autorização de cada paciente do SUS."
    ],
    "certa": 0,
    "porque": "O art. 21 declara livre à iniciativa privada a assistência à saúde.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-sus-23",
    "leiId": "sus",
    "numero": "23",
    "ref": "Lei 8.080/1990 · Art. 23",
    "area": "Social",
    "q": "Empresa estrangeira quer controlar hospital geral no Brasil e manter serviço sem lucro para empregados. Segundo a Lei do SUS:",
    "alts": [
      "Participação ou controle de capital estrangeiro é proibido em qualquer assistência à saúde.",
      "É permitida participação direta ou indireta, inclusive controle, de empresas ou capital estrangeiro na assistência à saúde, entre outros, em doações de organismos internacionais e cooperação, pessoas jurídicas destinadas a instalar, operacionalizar ou explorar hospital geral ou especializado, policlínica e clínica geral ou especializada, ações de planejamento familiar, serviços sem finalidade lucrativa para empregados e dependentes sem ônus à seguridade social e demais casos de legislação específica.",
      "Hospital geral e clínica especializada são casos expressamente vedados ao capital estrangeiro.",
      "Serviço sem lucro para empregados só é permitido com ônus integral à seguridade social."
    ],
    "certa": 1,
    "porque": "O art. 23 permite capital estrangeiro, inclusive controle, nos casos nele listados.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-sus-30",
    "leiId": "sus",
    "numero": "30",
    "ref": "Lei 8.080/1990 · Art. 30",
    "area": "Social",
    "q": "Profissionais farão especialização por treinamento em serviço sob supervisão. Segundo a Lei do SUS:",
    "alts": [
      "Especializações em serviço dispensam regulamentação e supervisão.",
      "Entidades profissionais correspondentes são proibidas de participar da regulamentação.",
      "As especializações na forma de treinamento em serviço sob supervisão serão regulamentadas por Comissão Nacional, instituída de acordo com o art. 12 da Lei, garantida a participação das entidades profissionais correspondentes.",
      "A regulamentação cabe a cada hospital isoladamente, vedada Comissão Nacional."
    ],
    "certa": 2,
    "porque": "O art. 30 atribui a regulamentação a Comissão Nacional, com participação das entidades profissionais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-sus-31",
    "leiId": "sus",
    "numero": "31",
    "ref": "Lei 8.080/1990 · Art. 31",
    "area": "Social",
    "q": "Governo elabora proposta de recursos do orçamento da seguridade social para o SUS. Segundo a Lei do SUS:",
    "alts": [
      "Recursos do SUS são definidos sem receita estimada, metas ou Lei de Diretrizes Orçamentárias.",
      "Previdência Social e Assistência Social são proibidas de participar da proposta.",
      "A proposta cabe apenas a cada Município, vedada direção nacional do SUS.",
      "O orçamento da seguridade social destinará ao SUS, de acordo com a receita estimada, os recursos necessários às suas finalidades, previstos em proposta elaborada pela direção nacional do SUS, com participação dos órgãos da Previdência Social e da Assistência Social, tendo em vista metas e prioridades da Lei de Diretrizes Orçamentárias."
    ],
    "certa": 3,
    "porque": "O art. 31 vincula recursos do SUS à receita estimada, proposta da direção nacional participativa e prioridades da LDO.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-sus-34",
    "leiId": "sus",
    "numero": "34",
    "ref": "Lei 8.080/1990 · Art. 34",
    "area": "Social",
    "q": "Receita da seguridade social foi arrecadada e deve financiar projetos do SUS. Segundo a Lei do SUS:",
    "alts": [
      "As autoridades responsáveis pela distribuição da receita efetivamente arrecadada transferirão automaticamente ao Fundo Nacional de Saúde os recursos correspondentes às dotações do Orçamento da Seguridade Social para projetos e atividades do SUS, observada na distribuição a mesma proporção da despesa prevista de cada área nesse orçamento.",
      "A transferência ao Fundo Nacional de Saúde depende de pedido mensal de cada hospital.",
      "Na distribuição, deve ser ignorada a proporção da despesa prevista de cada área.",
      "Recursos de dotações do SUS devem ser retidos fora do Fundo Nacional de Saúde."
    ],
    "certa": 0,
    "porque": "O art. 34 prevê transferência automática ao FNS, na proporção da despesa prevista de cada área.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-sus-37",
    "leiId": "sus",
    "numero": "37",
    "ref": "Lei 8.080/1990 · Art. 37",
    "area": "Social",
    "q": "Gestores elaboram planos de saúde conforme epidemiologia e organização local dos serviços. Segundo a Lei do SUS:",
    "alts": [
      "Diretrizes dos planos de saúde são fixadas por cada clínica privada.",
      "O Conselho Nacional de Saúde estabelecerá as diretrizes a serem observadas na elaboração dos planos de saúde, em função das características epidemiológicas e da organização dos serviços em cada jurisdição administrativa.",
      "Características epidemiológicas devem ser ignoradas na elaboração dos planos.",
      "Organização dos serviços na jurisdição é critério proibido para as diretrizes."
    ],
    "certa": 1,
    "porque": "O art. 37 atribui ao Conselho Nacional de Saúde diretrizes dos planos conforme epidemiologia e organização local.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-sus-45",
    "leiId": "sus",
    "numero": "45",
    "ref": "Lei 8.080/1990 · Art. 45",
    "area": "Social",
    "q": "Hospital universitário quer integrar-se ao SUS sem perder autonomia, e serviço das Forças Armadas avalia convênio em tempo de paz. Segundo a Lei do SUS:",
    "alts": [
      "Integração de hospital universitário ao SUS extingue sua autonomia administrativa, de ensino e pesquisa.",
      "Hospital universitário integra-se ao SUS sem convênio e sem limites da instituição vinculada.",
      "Serviços de saúde de hospitais universitários e de ensino integram-se ao SUS mediante convênio, preservada autonomia administrativa quanto a patrimônio, recursos humanos e financeiros, ensino, pesquisa e extensão nos limites das instituições vinculadas; em tempo de paz e havendo interesse recíproco, serviços de saúde das Forças Armadas podem integrar-se ao SUS conforme convênio.",
      "Serviços das Forças Armadas só podem integrar-se ao SUS em tempo de guerra."
    ],
    "certa": 2,
    "porque": "O art. 45 prevê integração por convênio, com autonomia preservada, e possibilidade para serviços das Forças Armadas em paz.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-sus-47",
    "leiId": "sus",
    "numero": "47",
    "ref": "Lei 8.080/1990 · Art. 47",
    "area": "Social",
    "q": "Ministério da Saúde organiza informações epidemiológicas e de prestação de serviços em todo o País. Segundo a Lei do SUS:",
    "alts": [
      "O sistema nacional de informações deve ser organizado em vinte anos, sem articulação estadual ou municipal.",
      "Informações epidemiológicas e de prestação de serviços são excluídas do sistema.",
      "O sistema deve ser fragmentado por Município, vedada integração nacional.",
      "O Ministério da Saúde, em articulação com os níveis estaduais e municipais do SUS, organizará, no prazo de dois anos, um sistema nacional de informações em saúde, integrado em todo o território nacional, abrangendo questões epidemiológicas e de prestação de serviços."
    ],
    "certa": 3,
    "porque": "O art. 47 prevê sistema nacional de informações em saúde em dois anos, articulado e integrado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-ldb-14",
    "leiId": "ldb",
    "numero": "14",
    "ref": "LDB · Art. 14",
    "area": "Social",
    "q": "Estado define gestão democrática do ensino público na educação básica e composição do Conselho Escolar. Segundo a LDB:",
    "alts": [
      "Lei dos Estados, Municípios e Distrito Federal definirá normas da gestão democrática do ensino público na educação básica, conforme peculiaridades e princípios de participação dos profissionais da educação no projeto pedagógico e das comunidades escolar e local em Conselhos Escolares e Fóruns; o Conselho Escolar, deliberativo, compõe-se do diretor, membro nato, e representantes eleitos de professores e demais profissionais, servidores administrativos, estudantes, pais ou responsáveis e comunidade local.",
      "Gestão democrática dispensa participação de profissionais, comunidades escolar e local.",
      "Conselho Escolar é órgão apenas consultivo, composto só pelo diretor.",
      "Estudantes, pais e comunidade local são proibidos de integrar o Conselho Escolar."
    ],
    "certa": 0,
    "porque": "O art. 14 remete normas à lei local, com participação no projeto pedagógico e Conselhos Escolares deliberativos representativos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-ldb-17",
    "leiId": "ldb",
    "numero": "17",
    "ref": "LDB · Art. 17",
    "area": "Social",
    "q": "Estado e Distrito Federal organizam seus sistemas de ensino, incluindo instituições privadas e educação infantil no DF. Segundo a LDB:",
    "alts": [
      "Instituições privadas de ensino fundamental e médio nunca integram sistemas estaduais.",
      "Os sistemas de ensino dos Estados e do Distrito Federal compreendem instituições mantidas pelo Poder Público estadual e pelo DF, instituições de educação superior mantidas pelo Poder Público municipal, instituições de ensino fundamental e médio privadas e órgãos estaduais e do DF de educação; no DF, instituições privadas de educação infantil integram seu sistema.",
      "Educação superior mantida por Município é excluída do sistema estadual e do DF.",
      "No Distrito Federal, educação infantil privada é proibida de integrar o sistema de ensino."
    ],
    "certa": 1,
    "porque": "O art. 17 lista a composição dos sistemas estaduais e do DF, incluindo educação infantil privada no DF.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-ldb-18",
    "leiId": "ldb",
    "numero": "18",
    "ref": "LDB · Art. 18",
    "area": "Social",
    "q": "Município organiza seu sistema de ensino com escolas públicas e creches privadas. Segundo a LDB:",
    "alts": [
      "Educação infantil privada nunca integra sistema municipal de ensino.",
      "Ensino médio mantido pelo Município é excluído do sistema municipal.",
      "Os sistemas municipais de ensino compreendem instituições de ensino fundamental, médio e educação infantil mantidas pelo Poder Público municipal, instituições de educação infantil criadas e mantidas pela iniciativa privada e órgãos municipais de educação.",
      "Órgãos municipais de educação não fazem parte do sistema municipal."
    ],
    "certa": 2,
    "porque": "O art. 18 compõe o sistema municipal com instituições públicas municipais, educação infantil privada e órgãos municipais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-ldb-19",
    "leiId": "ldb",
    "numero": "19",
    "ref": "LDB · Art. 19",
    "area": "Social",
    "q": "Instituição de ensino quer classificar-se e qualificar-se como confessional ou filantrópica. Segundo a LDB:",
    "alts": [
      "Instituições comunitárias são proibidas como categoria administrativa.",
      "Instituição pública é a mantida por pessoa física de direito privado.",
      "Privadas e comunitárias nunca podem ser confessionais nem filantrópicas.",
      "As instituições de ensino classificam-se em públicas, criadas ou incorporadas, mantidas e administradas pelo Poder Público, privadas, mantidas e administradas por pessoas físicas ou jurídicas de direito privado, e comunitárias, na forma da lei; privadas e comunitárias podem qualificar-se como confessionais, atendidas orientação e ideologia específicas, e ser certificadas como filantrópicas, na forma da lei."
    ],
    "certa": 3,
    "porque": "O art. 19 classifica instituições em públicas, privadas e comunitárias, com qualificação confessional e certificação filantrópica.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-ldb-25",
    "leiId": "ldb",
    "numero": "25",
    "ref": "LDB · Art. 25",
    "area": "Social",
    "q": "Autoridade educacional avalia turmas numerosas, carga horária docente e condições materiais da escola. Segundo a LDB:",
    "alts": [
      "Será objetivo permanente das autoridades responsáveis alcançar relação adequada entre número de alunos e professor, carga horária e condições materiais do estabelecimento, cabendo ao respectivo sistema de ensino, diante das condições disponíveis e características regionais e locais, estabelecer parâmetro para isso.",
      "Relação entre alunos e professor é irrelevante para autoridades educacionais.",
      "Parâmetro deve ser único nacional, proibidas características regionais e locais.",
      "Carga horária e condições materiais são excluídas do objetivo permanente."
    ],
    "certa": 0,
    "porque": "O art. 25 fixa objetivo permanente de relação adequada alunos-professor, carga horária e condições materiais, com parâmetro do sistema.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-ldb-27",
    "leiId": "ldb",
    "numero": "27",
    "ref": "LDB · Art. 27",
    "area": "Social",
    "q": "Escola define diretrizes dos conteúdos curriculares da educação básica. Segundo a LDB:",
    "alts": [
      "Valores democráticos e direitos dos cidadãos devem ser excluídos dos conteúdos curriculares.",
      "Os conteúdos curriculares da educação básica observarão, ainda, difusão de valores fundamentais ao interesse social, direitos e deveres dos cidadãos, respeito ao bem comum e à ordem democrática, consideração das condições de escolaridade dos alunos, orientação para o trabalho e promoção do desporto educacional e apoio a práticas desportivas não-formais.",
      "Condições de escolaridade dos alunos não podem ser consideradas.",
      "Orientação para o trabalho e desporto educacional são diretrizes proibidas."
    ],
    "certa": 1,
    "porque": "O art. 27 lista diretrizes curriculares de valores, escolaridade, trabalho e desporto educacional.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-ldb-36",
    "leiId": "ldb",
    "numero": "36",
    "ref": "LDB · Art. 36",
    "area": "Social",
    "q": "Escola de ensino médio monta itinerários formativos articulados à parte diversificada. Segundo a LDB:",
    "alts": [
      "A carga horária mínima dos itinerários formativos é de sessenta horas, sem ressalvas.",
      "Itinerários não podem incluir formação técnica e profissional.",
      "Os itinerários formativos, articulados com a parte diversificada, terão carga horária mínima de seiscentas horas, ressalvadas especificidades da formação técnica e profissional, e serão compostos de aprofundamento das áreas do conhecimento ou de formação técnica e profissional, conforme relevância local e possibilidade dos sistemas, nas ênfases de linguagens, matemática, ciências da natureza, ciências humanas e sociais aplicadas e formação técnica e profissional.",
      "Relevância para o contexto local deve ser ignorada na composição dos itinerários."
    ],
    "certa": 2,
    "porque": "O art. 36 prevê itinerários de no mínimo 600 horas, com aprofundamento ou formação técnica e profissional nas ênfases legais.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-ldb-39",
    "leiId": "ldb",
    "numero": "39",
    "ref": "LDB · Art. 39",
    "area": "Social",
    "q": "Estudante busca cursos de qualificação, técnico de nível médio e tecnológico de graduação. Segundo a LDB:",
    "alts": [
      "Educação profissional e tecnológica é isolada dos demais níveis e modalidades de educação.",
      "Cursos técnicos de nível médio são excluídos da educação profissional e tecnológica.",
      "Organização por eixos tecnológicos é proibida.",
      "A educação profissional e tecnológica integra-se aos diferentes níveis e modalidades de educação e às dimensões do trabalho, da ciência e da tecnologia, pode organizar-se por eixos tecnológicos e abrange formação inicial e continuada ou qualificação profissional, educação profissional técnica de nível médio e educação profissional tecnológica de graduação e pós-graduação."
    ],
    "certa": 3,
    "porque": "O art. 39 integra a educação profissional e tecnológica e lista seus cursos de qualificação, nível médio e graduação/pós-graduação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-propriedade-industrial-12",
    "leiId": "propriedade-industrial",
    "numero": "12",
    "ref": "Lei 9.279/1996 · Art. 12",
    "area": "Empresarial",
    "q": "Inventor divulgou a invenção dez meses antes do depósito do pedido de patente. Segundo a Lei da Propriedade Industrial:",
    "alts": [
      "Não será considerada estado da técnica a divulgação de invenção ou modelo de utilidade ocorrida durante os doze meses que precederem o depósito ou a prioridade, se promovida pelo inventor, pelo INPI em publicação oficial sem consentimento do inventor baseada em informações dele, ou por terceiros com base em informações obtidas direta ou indiretamente do inventor ou de atos por ele realizados.",
      "Divulgação pelo inventor um mês antes do depósito sempre integra o estado da técnica.",
      "O prazo de graça é de doze anos anteriores ao depósito ou à prioridade.",
      "Divulgação por terceiros com base em informações do inventor nunca é abrangida pela exceção."
    ],
    "certa": 0,
    "porque": "O art. 12 exclui do estado da técnica divulgações nos 12 meses anteriores nas hipóteses nele previstas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-propriedade-industrial-14",
    "leiId": "propriedade-industrial",
    "numero": "14",
    "ref": "Lei 9.279/1996 · Art. 14",
    "area": "Empresarial",
    "q": "Examinador avalia se modelo de utilidade decorre de maneira comum ou vulgar do estado da técnica. Segundo a Lei da Propriedade Industrial:",
    "alts": [
      "Modelo de utilidade tem ato inventivo justamente quando decorre de maneira comum ou vulgar do estado da técnica.",
      "O modelo de utilidade é dotado de ato inventivo sempre que, para um técnico no assunto, não decorra de maneira comum ou vulgar do estado da técnica.",
      "A avaliação deve ignorar o técnico no assunto e usar apenas opinião do inventor.",
      "Ato inventivo é requisito proibido para modelo de utilidade."
    ],
    "certa": 1,
    "porque": "O art. 14 define ato inventivo do modelo de utilidade pela não decorrência comum ou vulgar do estado da técnica.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-propriedade-industrial-15",
    "leiId": "propriedade-industrial",
    "numero": "15",
    "ref": "Lei 9.279/1996 · Art. 15",
    "area": "Empresarial",
    "q": "Invenção pode ser produzida em indústria, mas não é comercializada ainda. Segundo a Lei da Propriedade Industrial:",
    "alts": [
      "Aplicação industrial exige uso apenas em indústria farmacêutica.",
      "Invenção só é suscetível de aplicação industrial após dez anos de vendas.",
      "A invenção e o modelo de utilidade são considerados suscetíveis de aplicação industrial quando possam ser utilizados ou produzidos em qualquer tipo de indústria.",
      "Modelo de utilidade nunca pode ser suscetível de aplicação industrial."
    ],
    "certa": 2,
    "porque": "O art. 15 considera suscetível de aplicação industrial o que pode ser usado ou produzido em qualquer tipo de indústria.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-propriedade-industrial-17",
    "leiId": "propriedade-industrial",
    "numero": "17",
    "ref": "Lei 9.279/1996 · Art. 17",
    "area": "Empresarial",
    "q": "Pedido brasileiro original, sem prioridade e não publicado, será seguido por outro sobre a mesma matéria com matéria nova. Segundo a Lei da Propriedade Industrial:",
    "alts": [
      "A prioridade interna vale por dez anos e alcança matéria nova introduzida.",
      "Pedido anterior pendente continua tramitando normalmente após a prioridade.",
      "Pedido originário de divisão pode sempre servir de base à prioridade interna.",
      "O pedido de patente depositado originalmente no Brasil, sem reivindicação de prioridade e não publicado, assegura direito de prioridade ao pedido posterior sobre a mesma matéria, depositado no Brasil pelo mesmo requerente ou sucessores dentro de um ano, apenas para matéria revelada no anterior, sem estender-se a matéria nova, sendo o anterior pendente considerado definitivamente arquivado."
    ],
    "certa": 3,
    "porque": "O art. 17 assegura prioridade interna em um ano, limitada à matéria revelada e com arquivamento definitivo do anterior pendente.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-propriedade-industrial-20",
    "leiId": "propriedade-industrial",
    "numero": "20",
    "ref": "Lei 9.279/1996 · Art. 20",
    "area": "Empresarial",
    "q": "Pedido de patente apresentado e devidamente instruído passa por exame formal preliminar. Segundo a Lei da Propriedade Industrial:",
    "alts": [
      "Apresentado o pedido, será ele submetido a exame formal preliminar e, se devidamente instruído, será protocolizado, considerada data de depósito a da sua apresentação.",
      "Pedido devidamente instruído não é protocolizado após exame formal preliminar.",
      "Data de depósito é sempre um ano após a apresentação do pedido.",
      "Exame formal preliminar é proibido antes da protocolização."
    ],
    "certa": 0,
    "porque": "O art. 20 prevê exame formal preliminar, protocolização se devidamente instruído e data de depósito da apresentação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-propriedade-industrial-23",
    "leiId": "propriedade-industrial",
    "numero": "23",
    "ref": "Lei 9.279/1996 · Art. 23",
    "area": "Empresarial",
    "q": "Pedido de modelo de utilidade reúne vários modelos principais sem unidade entre eles. Segundo a Lei da Propriedade Industrial:",
    "alts": [
      "O pedido pode referir-se a vários modelos principais sem unidade técnico-funcional.",
      "O pedido de patente de modelo de utilidade terá de se referir a um único modelo principal, podendo incluir pluralidade de elementos distintos, adicionais ou variantes construtivas ou configurativas, desde que mantida a unidade técnico-funcional e corporal do objeto.",
      "Elementos adicionais ou variantes são proibidos em qualquer pedido de modelo de utilidade.",
      "Unidade corporal do objeto deve ser rompida para incluir variantes."
    ],
    "certa": 1,
    "porque": "O art. 23 exige único modelo principal, admitindo elementos e variantes com unidade técnico-funcional e corporal.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-propriedade-industrial-25",
    "leiId": "propriedade-industrial",
    "numero": "25",
    "ref": "Lei 9.279/1996 · Art. 25",
    "area": "Empresarial",
    "q": "Reivindicações de patente são vagas e sem fundamento no relatório descritivo. Segundo a Lei da Propriedade Industrial:",
    "alts": [
      "Reivindicações devem ser vagas e independentes do relatório descritivo.",
      "Particularidades do pedido não podem ser caracterizadas nas reivindicações.",
      "As reivindicações deverão ser fundamentadas no relatório descritivo, caracterizando as particularidades do pedido e definindo, de modo claro e preciso, a matéria objeto da proteção.",
      "Matéria objeto da proteção deve permanecer indefinida."
    ],
    "certa": 2,
    "porque": "O art. 25 exige reivindicações fundamentadas no relatório, claras e precisas quanto à matéria protegida.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-propriedade-industrial-27",
    "leiId": "propriedade-industrial",
    "numero": "27",
    "ref": "Lei 9.279/1996 · Art. 27",
    "area": "Empresarial",
    "q": "Pedido de patente foi dividido e discute-se data de depósito e prioridade dos pedidos divididos. Segundo a Lei da Propriedade Industrial:",
    "alts": [
      "Pedidos divididos recebem data de depósito dez anos posterior à do original.",
      "Benefício de prioridade do pedido original é sempre negado aos divididos.",
      "Divisão extingue a data de depósito do pedido original para todos os fins.",
      "Os pedidos divididos terão a data de depósito do pedido original e o benefício de prioridade deste, se for o caso."
    ],
    "certa": 3,
    "porque": "O art. 27 atribui aos pedidos divididos a data do original e seu benefício de prioridade, se houver.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-sociedades-anonimas-12",
    "leiId": "sociedades-anonimas",
    "numero": "12",
    "ref": "Lei 6.404/1976 · Art. 12",
    "area": "Empresarial",
    "q": "Companhia quer alterar número e valor nominal das ações fora das hipóteses legais. Segundo a Lei das Sociedades por Ações:",
    "alts": [
      "O número e o valor nominal das ações somente poderão ser alterados nos casos de modificação do valor do capital social ou de sua expressão monetária, de desdobramento ou grupamento de ações, ou de cancelamento de ações autorizado na Lei.",
      "Número e valor nominal das ações podem ser alterados livremente por decisão de um acionista.",
      "Desdobramento e grupamento de ações são casos proibidos de alteração.",
      "Cancelamento autorizado em lei nunca permite alterar número de ações."
    ],
    "certa": 0,
    "porque": "O art. 12 limita alterações de número e valor nominal às hipóteses nele listadas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-sociedades-anonimas-18",
    "leiId": "sociedades-anonimas",
    "numero": "18",
    "ref": "Lei 6.404/1976 · Art. 18",
    "area": "Empresarial",
    "q": "Estatuto quer dar a classe de ações preferenciais eleição separada de administradores e aprovação de certas alterações. Segundo a Lei das Sociedades por Ações:",
    "alts": [
      "Ações preferenciais nunca podem eleger membros da administração em votação separada.",
      "O estatuto pode assegurar a uma ou mais classes de ações preferenciais o direito de eleger, em votação em separado, um ou mais membros dos órgãos de administração, e pode subordinar alterações estatutárias que especificar à aprovação, em assembleia especial, dos titulares de uma ou mais classes de ações preferenciais.",
      "Alterações estatutárias não podem ser subordinadas a assembleia especial de preferencialistas.",
      "O direito de eleição separada deve ser concedido a todas as classes, sem exceção estatutária."
    ],
    "certa": 1,
    "porque": "O art. 18 permite ao estatuto eleição separada por preferenciais e aprovação especial de alterações especificadas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-sociedades-anonimas-19",
    "leiId": "sociedades-anonimas",
    "numero": "19",
    "ref": "Lei 6.404/1976 · Art. 19",
    "area": "Empresarial",
    "q": "Companhia com ações preferenciais redige estatuto sobre vantagens, restrições, resgate e conversão. Segundo a Lei das Sociedades por Ações:",
    "alts": [
      "Vantagens e restrições das preferenciais devem ficar fora do estatuto.",
      "Conversão entre classes e entre preferenciais e ordinárias é proibida ao estatuto prever.",
      "O estatuto declarará vantagens ou preferências de cada classe de ações preferenciais e restrições a que ficarão sujeitas, podendo prever resgate ou amortização, conversão de ações de uma classe em outra e em ordinárias, e destas em preferenciais, fixando as respectivas condições.",
      "Resgate e amortização de preferenciais nunca podem ser previstos."
    ],
    "certa": 2,
    "porque": "O art. 19 exige declaração estatutária de vantagens e restrições e permite resgate, amortização e conversão com condições.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-sociedades-anonimas-20",
    "leiId": "sociedades-anonimas",
    "numero": "20",
    "ref": "Lei 6.404/1976 · Art. 20",
    "area": "Empresarial",
    "q": "Companhia pretende emitir ações ao portador sem identificação do titular. Segundo a Lei das Sociedades por Ações:",
    "alts": [
      "As ações devem ser exclusivamente ao portador.",
      "Ações nominativas são proibidas pela Lei das Sociedades por Ações.",
      "Forma das ações é livre, vedada qualquer exigência legal.",
      "As ações devem ser nominativas."
    ],
    "certa": 3,
    "porque": "O art. 20 estabelece que as ações devem ser nominativas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-sociedades-anonimas-24",
    "leiId": "sociedades-anonimas",
    "numero": "24",
    "ref": "Lei 6.404/1976 · Art. 24",
    "area": "Empresarial",
    "q": "Companhia emite certificados de ações em língua estrangeira e sem nome do acionista. Segundo a Lei das Sociedades por Ações:",
    "alts": [
      "Os certificados das ações serão escritos em vernáculo e conterão declarações como denominação, sede e prazo da companhia, valor do capital social e número e valor nominal das ações ou declaração de que não têm valor nominal, número de ordinárias e preferenciais e suas vantagens e restrições, número de ordem e espécie e classe, nome do acionista, débito se não integralizada e data de emissão com assinaturas de dois diretores ou agente emissor.",
      "Certificados devem ser escritos apenas em língua estrangeira.",
      "Nome do acionista e assinaturas são declarações proibidas no certificado.",
      "Valor do capital e número de ações não podem constar do certificado."
    ],
    "certa": 0,
    "porque": "O art. 24 exige certificados em vernáculo com as declarações nele listadas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-sociedades-anonimas-25",
    "leiId": "sociedades-anonimas",
    "numero": "25",
    "ref": "Lei 6.404/1976 · Art. 25",
    "area": "Empresarial",
    "q": "Companhia aberta quer emitir certificados de múltiplos de ações e cautelas provisórias. Segundo a Lei das Sociedades por Ações:",
    "alts": [
      "Cautelas provisórias são proibidas mesmo cumpridos os requisitos legais.",
      "Satisfeitos os requisitos do art. 24, a companhia pode emitir certificados de múltiplos de ações e, provisoriamente, cautelas que as representam, obedecendo os títulos múltiplos das companhias abertas à padronização de número de ações fixada pela Comissão de Valores Mobiliários.",
      "Títulos múltiplos de companhias abertas ignoram padronização da CVM.",
      "Certificados de múltiplos dispensam os requisitos do art. 24."
    ],
    "certa": 1,
    "porque": "O art. 25 permite múltiplos e cautelas, com padronização da CVM para companhias abertas.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-sociedades-anonimas-28",
    "leiId": "sociedades-anonimas",
    "numero": "28",
    "ref": "Lei 6.404/1976 · Art. 28",
    "area": "Empresarial",
    "q": "Uma ação pertence a três pessoas em condomínio e cada uma quer exercer separadamente seus direitos perante a companhia. Segundo a Lei das Sociedades por Ações:",
    "alts": [
      "A ação é divisível em frações autônomas perante a companhia.",
      "Cada condômino exerce separadamente todos os direitos da mesma ação.",
      "A ação é indivisível em relação à companhia e, quando pertencer a mais de uma pessoa, os direitos por ela conferidos serão exercidos pelo representante do condomínio.",
      "Representante do condomínio é proibido de exercer direitos da ação."
    ],
    "certa": 2,
    "porque": "O art. 28 declara a ação indivisível perante a companhia, com exercício por representante do condomínio.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-sociedades-anonimas-30",
    "leiId": "sociedades-anonimas",
    "numero": "30",
    "ref": "Lei 6.404/1976 · Art. 30",
    "area": "Empresarial",
    "q": "Companhia quer comprar as próprias ações para tesouraria e votar com elas. Segundo a Lei das Sociedades por Ações:",
    "alts": [
      "A companhia pode negociar livremente com as próprias ações, sem exceções.",
      "Ações mantidas em tesouraria têm direito pleno a dividendo e voto.",
      "Aquisição para tesouraria pode diminuir o capital social sem limite de lucros ou reservas.",
      "A companhia não pode negociar com as próprias ações, ressalvadas operações legais de resgate, reembolso ou amortização, aquisição para tesouraria ou cancelamento até o saldo de lucros ou reservas, exceto a legal, sem diminuição do capital, ou por doação, alienação das mantidas em tesouraria e compra em redução de capital nas condições legais; ações em tesouraria não têm direito a dividendo nem a voto."
    ],
    "certa": 3,
    "porque": "O art. 30 veda negociar com próprias ações, lista exceções e nega dividendo e voto às ações em tesouraria.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-execucao-penal-2",
    "leiId": "execucao-penal",
    "numero": "2",
    "ref": "Lei 7.210/1984 · Art. 2º",
    "area": "Penal",
    "q": "Preso provisório e condenado pela Justiça Militar estão recolhidos a estabelecimento sujeito à jurisdição ordinária. Segundo a Lei de Execução Penal:",
    "alts": [
      "A jurisdição penal dos juízes ou tribunais da justiça ordinária, em todo o território nacional, será exercida no processo de execução conforme a Lei de Execução Penal e o Código de Processo Penal, aplicando-se a Lei igualmente ao preso provisório e ao condenado pela Justiça Eleitoral ou Militar quando recolhido a estabelecimento sujeito à jurisdição ordinária.",
      "A Lei de Execução Penal nunca se aplica a preso provisório.",
      "Condenado pela Justiça Eleitoral ou Militar em estabelecimento ordinário fica fora da Lei.",
      "Processo de execução dispensa o Código de Processo Penal em qualquer hipótese."
    ],
    "certa": 0,
    "porque": "O art. 2º regula a jurisdição ordinária na execução e estende a Lei a provisório e condenado eleitoral ou militar no estabelecimento ordinário.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-execucao-penal-3",
    "leiId": "execucao-penal",
    "numero": "3",
    "ref": "Lei 7.210/1984 · Art. 3º",
    "area": "Penal",
    "q": "Condenado e internado reivindicam direitos não atingidos pela sentença, sem distinção religiosa. Segundo a Lei de Execução Penal:",
    "alts": [
      "Condenado e internado perdem todos os direitos, ainda os não atingidos pela sentença.",
      "Ao condenado e ao internado serão assegurados todos os direitos não atingidos pela sentença ou pela lei, sem qualquer distinção de natureza racial, social, religiosa ou política.",
      "Distinções raciais, sociais, religiosas ou políticas são permitidas na execução.",
      "Direitos não atingidos pela lei são assegurados apenas ao internado, nunca ao condenado."
    ],
    "certa": 1,
    "porque": "O art. 3º assegura direitos não atingidos pela sentença ou lei e veda distinções discriminatórias.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-execucao-penal-4",
    "leiId": "execucao-penal",
    "numero": "4",
    "ref": "Lei 7.210/1984 · Art. 4º",
    "area": "Penal",
    "q": "Estado estrutura atividades de execução da pena e da medida de segurança com participação social. Segundo a Lei de Execução Penal:",
    "alts": [
      "Cooperação da comunidade é proibida na execução da pena e da medida de segurança.",
      "O Estado deve executar pena e medida de segurança isoladamente, sem comunidade.",
      "O Estado deverá recorrer à cooperação da comunidade nas atividades de execução da pena e da medida de segurança.",
      "Comunidade só pode cooperar após extinta a pena."
    ],
    "certa": 2,
    "porque": "O art. 4º determina ao Estado recorrer à cooperação da comunidade na execução.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-execucao-penal-6",
    "leiId": "execucao-penal",
    "numero": "6",
    "ref": "Lei 7.210/1984 · Art. 6º",
    "area": "Penal",
    "q": "Condenado e preso provisório serão classificados para programa individualizador da pena privativa de liberdade. Segundo a Lei de Execução Penal:",
    "alts": [
      "Classificação é feita por um único agente penitenciário, sem comissão técnica.",
      "Programa individualizador é proibido para preso provisório.",
      "Comissão Técnica de Classificação deve elaborar programa genérico igual para todos.",
      "A classificação será feita por Comissão Técnica de Classificação, que elaborará o programa individualizador da pena privativa de liberdade adequada ao condenado ou preso provisório."
    ],
    "certa": 3,
    "porque": "O art. 6º atribui classificação e programa individualizador à Comissão Técnica de Classificação.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-execucao-penal-11",
    "leiId": "execucao-penal",
    "numero": "11",
    "ref": "Lei 7.210/1984 · Art. 11",
    "area": "Penal",
    "q": "Estabelecimento penal organiza as modalidades de assistência ao preso e ao internado. Segundo a Lei de Execução Penal:",
    "alts": [
      "A assistência será material, à saúde, jurídica, educacional, social e religiosa.",
      "A assistência limita-se à material, excluídas saúde, jurídica e educacional.",
      "Assistência social e religiosa são proibidas ao preso e ao internado.",
      "Assistência à saúde é a única modalidade prevista em lei."
    ],
    "certa": 0,
    "porque": "O art. 11 lista assistência material, à saúde, jurídica, educacional, social e religiosa.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-execucao-penal-13",
    "leiId": "execucao-penal",
    "numero": "13",
    "ref": "Lei 7.210/1984 · Art. 13",
    "area": "Penal",
    "q": "Presos precisam de instalações para necessidades pessoais e de produtos permitidos não fornecidos pela Administração. Segundo a Lei de Execução Penal:",
    "alts": [
      "Locais de venda de produtos permitidos não fornecidos pela Administração são proibidos.",
      "O estabelecimento disporá de instalações e serviços que atendam aos presos nas suas necessidades pessoais, além de locais destinados à venda de produtos e objetos permitidos e não fornecidos pela Administração.",
      "Instalações para necessidades pessoais dos presos são dispensáveis.",
      "Só produtos proibidos podem ser vendidos no estabelecimento."
    ],
    "certa": 1,
    "porque": "O art. 13 exige instalações e serviços para necessidades pessoais e locais de venda de produtos permitidos não fornecidos.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-execucao-penal-15",
    "leiId": "execucao-penal",
    "numero": "15",
    "ref": "Lei 7.210/1984 · Art. 15",
    "area": "Penal",
    "q": "Preso e internado sem recursos financeiros precisam constituir advogado. Segundo a Lei de Execução Penal:",
    "alts": [
      "Assistência jurídica destina-se apenas a presos com recursos para advogado particular.",
      "Internado sem recursos é excluído da assistência jurídica.",
      "A assistência jurídica é destinada aos presos e aos internados sem recursos financeiros para constituir advogado.",
      "Recursos financeiros são irrelevantes e a assistência é só para condenados ricos."
    ],
    "certa": 2,
    "porque": "O art. 15 destina a assistência jurídica a presos e internados sem recursos para constituir advogado.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  },
  {
    "id": "autoral-lote10-execucao-penal-17",
    "leiId": "execucao-penal",
    "numero": "17",
    "ref": "Lei 7.210/1984 · Art. 17",
    "area": "Penal",
    "q": "Preso e internado participam de instrução escolar e curso de formação profissional. Segundo a Lei de Execução Penal:",
    "alts": [
      "Assistência educacional limita-se a formação profissional, vedada instrução escolar.",
      "Instrução escolar é permitida, mas formação profissional é proibida.",
      "Preso é excluído da assistência educacional, reservada ao internado.",
      "A assistência educacional compreenderá a instrução escolar e a formação profissional do preso e do internado."
    ],
    "certa": 3,
    "porque": "O art. 17 compreende na assistência educacional instrução escolar e formação profissional.",
    "origem": "autoral",
    "fonte": "Autoral Lexia · no estilo FGV/Cebraspe"
  }
];
