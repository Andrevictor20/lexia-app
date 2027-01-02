# Pesquisa profunda — Rebrand Gallery + UNCUT.wtf para a Lexia

Data: 2027-01-02 (madrugada, America/Fortaleza). Método: abertura real com `browser.open`
de https://www.rebrand.gallery e https://uncut.wtf, navegação pelos links retornados
(páginas-categoria e páginas de exemplo), complementada por `browser.search` para
localizar URLs quando a extração da home não expunha links. Nada foi instalado,
baixado, comprado ou cadastrado. Nenhuma conta criada (o Rebrand empurra conta
grátis/Pro — não criada).

Contexto Lexia usado como régua: app jurídico brasileiro claro e leigo, base clara,
marinho como tinta, marca-texto amarelo, vidro claro só em componentes, sem slop;
Inter na interface, serifada só no texto da lei.

Limitação honesta da leitura: a extração de texto das páginas de exemplo do Rebrand
traz título, descrição do projeto, contagem de cores/fontes/estilos (atrás do Pro) e
alt-text das imagens — não o vídeo de reveal nem os shots em si. Onde falo de motion
do Rebrand, é a partir do formato declarado pelo site (reveal video + bento) e dos
alt-texts, não de assistir aos vídeos. No Uncut, duas páginas tentadas
(Instrument Serif, Gloock) bateram rate-limit (429) e **não** foram repetidas;
elas entram só como nomes observados na grade da categoria via captura indexada,
marcadas como não abertas.

---

## 1. Rebrand Gallery — https://www.rebrand.gallery

### O que é
Galeria curada de rebrands e identidades de marca: "The best rebrands & brand
identity inspiration — Every rebrand worth studying, with the reveal video and the
brand identity behind it. Browse rebranding examples by industry, style, typeface
and studio". Ou seja: não é biblioteca de componentes de UI nem de código; é
referência de **sistema de identidade** (logo, tipografia, cor, aplicações) com
filme de apresentação ("intro") e prancha-resumo ("bento": a identidade inteira
numa grade bento). Busca/filtro completos e detalhes (cores, fontes, estilos de
cada marca) ficam atrás de conta grátis / Rebrand Pro — nas páginas abertas, os
blocos "Colors / Typefaces / Styles" aparecem como "Pro / Upgrade to unlock".

Páginas-categoria abertas de fato:
- https://www.rebrand.gallery/rebranding — guia "o que é rebranding", com pares
  antes/depois linkando cada projeto, e as quatro partes que um rebrand toca:
  Logo, Typography, Color, "The system around it" (grade, ícones, ilustração,
  fotografia e motion, documentados em guidelines). Também: processo em 5 passos
  (Research → Strategy → Design → Guidelines → Rollout) e rebrands revertidos
  (Gap 2010, Tropicana 2009, Cracker Barrel 2025) — lição: reconhecimento prévio
  vale mais que novidade.
- https://www.rebrand.gallery/brand-identity-examples — 30 identidades
  decompostas, cada uma com 3 shots rotulados (Wordmark/Symbol, Typography,
  aplicação) linkando a página do projeto. É a melhor porta de entrada: dá para
  comparar como cada identidade resolve wordmark × tipografia × aplicação sem
  abrir uma a uma.

### Exemplos concretos abertos (nome + URL)

1. **Robin (Otherway, 2025, Legal)** — https://www.rebrand.gallery/bento/robin
   IA jurídica feita por advogados/engenheiros/educadores; tese da marca:
   "legal pode acelerar o negócio em vez de ser freio" ("New Legal for a new
   world of business" no shot de tipografia). 5 cores, 2 fontes, 4 estilos
   (detalhe no Pro). Na lista de exemplos, os shots são: lockup horizontal sobre
   gradiente, tipografia com a frase-tese, tela de conferência.
   *Leitura para a Lexia:* é o exemplo mais próximo de categoria — jurídico
   vendido como destravamento, não como solenidade. O que importa aqui não é o
   gradiente (descartar, ver §4), e sim a **frase-tese curta virando peça
   tipográfica** e a identidade pensada para tela grande de apresentação e app
   ao mesmo tempo. Para a Lexia leiga: uma frase-tese em português simples
   ("a lei, explicada sem juridiquês") tratada como elemento de marca repetível
   (login, onboarding, estado vazio) vale mais que um símbolo novo.

2. **White & Case (Uncommon Creative Studio, 2026)** —
   https://www.rebrand.gallery/rebrand/white-case
   Escritório global de advocacia; primeiro rebrand grande em 13 anos: logotipo
   customizado modelado em inscrições romanas em pedra, monograma com o "&" e
   troca do "azul-marinho do setor jurídico" por um azul elétrico. Objetivo
   declarado: apresentar a complexidade como vantagem, não como peso. Reveal
   film de 2:00. 10 cores, 1 fonte, 5 estilos.
   *Leitura para a Lexia:* confirma por contraste a decisão da Lexia — o marinho
   jurídico é o clichê do setor; a Lexia já o usa como **tinta sobre base
   clara** (não como fundo solene), e o marca-texto amarelo é o elemento que a
   separa do clichê. Não copiar: logotipo "inscrição romana", monograma e azul
   elétrico são identidade alheia e falam com cliente corporativo, não com leigo.
   Aproveitar por princípio: **um único gesto tipográfico memorável** (lá, o "&";
   na Lexia, o § com marca-texto) repetido com disciplina em ícone, login e
   cabeçalhos — sem inventar símbolo novo a cada tela.

3. **EUDI Wallet (Meiré und Meiré, 2026, Government)** —
   https://www.rebrand.gallery/bento/eudi-wallet
   Carteira de identidade digital oficial alemã/europeia: a marca precisava
   "ganhar confiança pública explicando um sistema legal e tecnológico complexo
   de forma clara e acessível a todo cidadão" e fazer o controle da própria
   identidade parecer simples e cotidiano, "não burocrático". 12 cores, 1 fonte,
   4 estilos. Shots: lockup sobre gradiente da marca, espécime tipográfico em
   motion ("EUDI Diatype Regular type specimen motion"), paleta em gradiente.
   *Leitura para a Lexia:* é o exemplo de **confiança pública + sistema legal
   complexo explicado para leigo** — exatamente o problema da Lexia. Princípios
   transferíveis: uma só família tipográfica fazendo todo o trabalho (1 fonte),
   espécime/motion tipográfico como demonstração do sistema (a letra se
   apresentando em movimento, sem mascote nem ilustração genérica) e linguagem
   de "controle na sua mão". Não copiar: gradiente como fundo de lockup/paleta
   (a Lexia é base clara; gradiente decorativo é slop para este produto).

4. **Wise (Ragged Edge, 2023, Finance/Software)** —
   https://www.rebrand.gallery/bento/wise
   Rebrand global em 175 países para se diferenciar de imitadores e crescer além
   de transferências; fonte própria nomeada nos shots ("Wise Sans"). 9 cores,
   1 fonte, 7 estilos.
   *Leitura para a Lexia:* produto de massa, leigo, dinheiro/lei — confiança sem
   solenidade. Princípio: **fonte única nomeada e sistema de estilos contável**
   (1 fonte, N estilos documentados) em vez de mistura de famílias. Para a
   Lexia isso reforça Inter + serifada da lei e nada mais; se um dia houver
   fonte de display, ela entra como exceção documentada, não como enfeite.

5. **Calendly (Smith & Diction, 2026)** —
   https://www.rebrand.gallery/bento/calendly
   De "um link de agendamento" a suíte (agenda, notas, contatos, pagamentos, IA);
   identidade-mãe capaz de hospedar a suíte inteira, centrada em "fazer espaço
   no dia das pessoas". 9 cores, 3 fontes, 6 estilos.
   *Leitura para a Lexia:* relevante quando a Lexia crescer (leis, estudo, IA,
   salvos): **arquitetura de marca-mãe com áreas filhas reconhecíveis sem virar
   quatro apps** — o mesmo problema que o Andre já nomeou no Vito. Princípio:
   áreas se distinguem por cor semântica/rótulo dentro do mesmo sistema, não
   por identidade própria. Não copiar: 3 fontes é excesso para a Lexia.

Outros nomes vistos nas listas (não abertos individualmente, só registrados como
contexto da galeria): Spade, Amazonia (FutureBrand, destino Amazônia), Nuvion,
Superhuman, OpenAI, Robinhood, Shine, Cohere, Stack Overflow, Cadmus
(educação/avaliação universitária), The Knot, Channel 4, The Shaw Prize.
Amazonia interessa como identidade brasileira de escala pública, mas não foi
aberta nesta rodada — não afirmar nada sobre ela além do que a lista diz.

### Componentes / motion / tipografia observados no Rebrand
- **Formato bento**: cada identidade resumida numa grade de blocos (logo, cor,
  tipografia, aplicação). Como componente de apresentação é ótimo; como UI de
  app, bento só onde a informação é de fato um resumo (ex.: card de uma lei com
  status, prazo, fonte) — nunca como grade decorativa de tamanhos irreais.
- **Reveal video (intro)**: filme curto que apresenta a identidade em movimento.
  Para a Lexia, o equivalente honesto é o motion de abertura/onboarding
  contando uma micro-história (padrão já aprovado na biblioteca), não um filme
  de logo.
- **Antes/depois lado a lado**: a página de rebranding organiza pares
  antigo×novo. Princípio reaproveitável em produto: mostrar a lei "como está
  escrita × como se lê" lado a lado (texto oficial × explicação leiga) — é o
  antes/depois da Lexia, e é conteúdo real, não enfeite.
- **Tipografia como voz**: a galeria trata fonte como decisão de tom ("a new
  typeface changes the voice of everything the brand writes, from headlines to
  app screens"), com regras de tamanho/peso. Reforça: escala tipográfica
  documentada vale mais que fonte exótica.
- **Cor com proporção**: "uma ou duas cores centrais e paleta de apoio, com
  regras de quanto usar de cada e combinações a evitar". Para a Lexia: marinho
  (tinta) + amarelo marca-texto (acento escasso) + semânticas; regra de
  proporção escrita impede o amarelo de virar fundo.

### Licença / restrições — Rebrand
Tudo ali é **identidade de terceiros** (marcas, logotipos, fontes customizadas,
filmes). Serve como referência de estudo; nada pode ser copiado, adaptado de
perto ou reutilizado (logo, símbolo, paleta-assinatura, fonte customizada,
shots). Detalhes de cores/fontes/estilos estão atrás do Pro — não contornar.
Uso legítimo: princípio e método (tese, sistema, proporção, antes/depois),
nunca a forma.

---

## 2. UNCUT.wtf — https://uncut.wtf

### O que é
Catálogo gratuito e curado de fontes contemporâneas, de uma pessoa só ("one-man
band", termos em https://uncut.wtf/legal/). Na abertura: **163 fontes** —
Sans Serif 66, Serif 27, Monospace 23, Display 47. Não é uma fundição ("UNCUT.wtf
is not a type foundry"): agrega fontes de criadores independentes, cada página de
fonte com cortes, variável sim/não, classificação, prévia e um cartão
"License For Dummies" resumindo a licença daquela fonte. O próprio site é
composto em Uncut Sans, quase sem cor (cinzas, tinta quase preta, pílulas
contornadas) com o cartão de licença em amarelo vivo inclinado — ou seja, a
interface é neutra para a fonte em exibição ser a protagonista.

### Exemplos concretos abertos (nome + URL)

1. **Uncut Sans (UNCUT.wtf)** — https://uncut.wtf/sans-serif/uncut-sans/
   12 cortes, variável, Sans Serif. "Free to use in commercial and personal
   projects." Licença na página: **SIL Open Font License 1.1** (uso comercial,
   modificação e redistribuição permitidos, com regras extras ao
   modificar/redistribuir; o cartão avisa que é resumo, "not real legal advice",
   e manda ler a licença completa).
   *Adequação:* grotesca contemporânea limpa, variável — candidata legítima a
   fonte de interface/display **se** um dia a Lexia quiser sair do Inter. Mas
   trocar Inter por Uncut Sans é ganho de personalidade pequeno e custo real
   (testar acentuação PT-BR, numerais, tamanhos pequenos, paridade Android/iOS).
   Veredito: guardar como candidata nomeada, não trocar agora.

2. **Overused Grotesk (RandomMaerks)** —
   https://uncut.wtf/sans-serif/overused-grotesk/
   16 cortes, variável, Sans Serif, SIL OFL 1.1 na página. Neo-grotesca inspirada
   nas clássicas suíças (Helvetica) — o nome é a piada: "grotesca superusada".
   *Adequação:* visualmente é o território do Inter/Helvetica; para a Lexia seria
   trocar seis por meia dúzia com menos prova em UI pequena. Descartar como
   fonte de produto; aproveitar a lição de curadoria — o catálogo assume o
   clichê e o nomeia, em vez de vender novidade falsa.

3. **Geist Mono (Vercel, Basement Studio)** —
   https://uncut.wtf/monospace/geist-mono/
   9 cortes, variável, Monospace, SIL OFL 1.1 na página.
   *Adequação:* mono na Lexia só faz sentido pontual e semântico — número de
   artigo/parágrafo, citação de dispositivo, código de verificação — onde
   largura fixa comunica "referência exata". Como fonte de leitura ou de
   títulos: descartar (cansa o leigo, cheira a terminal/dev).

Nomes observados na grade das categorias (via captura indexada da navegação;
páginas **não abertas** nesta rodada por rate-limit — não afirmar licença deles
a partir do Uncut): Serif — Maname, LT Remark, Hedvig Letters Serif,
Instrument Serif; Monospace — LT Superior Mono, Uncut Plan8, New Heterodox
Mono; Display — Trille (contornada), Cambrian (espinhosa, sem numerais),
Gemini (pontas de estrela), Gloock (alto contraste).
*Leitura:* a categoria Display é quase toda descartável para a Lexia (fonte
decorativa em app jurídico leigo = ruído e risco de ilegibilidade; Cambrian sem
numerais é o exemplo-limite). Instrument Serif, se um dia for considerada para
títulos, é serifada de display condensada de alto contraste — bonita em tamanho
grande, errada para texto de lei e para UI; a serifada da Lexia tem de ser de
leitura longa. Qualquer candidata serifada precisa ser aberta e ter a licença
lida na página dela antes de qualquer decisão.

### Componentes / motion / tipografia observados no Uncut
- **Barras de categoria que abrem no lugar** (Sans/Serif/Mono/Display com
  contagem; ao abrir, a contagem vira "Close") e alternância Grid/List, busca
  que cresce para painel de resultados. Princípio para a Lexia: filtro que se
  expande no lugar, sem trocar de tela, com contagem visível do que há dentro
  (ex.: "Leis 27", "Salvos 12") — contagem real, não decorativa.
- **Mesmo texto-amostra em todos os cards** ("1234567890 The five boxing
  wizards jump quickly"), para comparar forma sem viés de conteúdo. Princípio:
  ao comparar qualquer coisa na Lexia (fontes, tamanhos, temas), amostra igual;
  e em produto, cards de lei com a mesma estrutura de metadados para o olho
  comparar rápido.
- **Página de fonte enxuta**: nome enorme na própria fonte, três fatos (cortes,
  variável, classificação), prévia em painel claro, cartão de licença amarelo
  inclinado sobrepondo a borda. O amarelo aqui é **sinal de atenção jurídica**
  ("leia a licença") — parente direto do marca-texto da Lexia: amarelo escasso
  = "isto aqui importa, leia". O cartão inclinado é charme de catálogo; na
  Lexia, inclinação só em micro-gesto (ex.: selo de "atualizado"), nunca em
  texto de lei.
- **Botões-pílula fixos** (Frontpage/Download) que acompanham a rolagem.
  Equivalente na Lexia: ação primária persistente em pílula de vidro claro —
  já é a direção do produto; o Uncut confirma que pílula contornada sobre
  fundo neutro lê como ferramenta, não como enfeite.
- **Uma fonte, um peso, interface quase sem cor**: a neutralidade é o sistema.
  Para a Lexia: base clara neutra + marinho + amarelo escasso já cumpre esse
  papel; não importar o cinza-médio do Uncut (escurece a base clara aprovada).

### Licença / restrições — Uncut (fonte a fonte)
- O catálogo se diz gratuito, mas **a licença é de cada fonte, não do site**.
  Nas três páginas abertas, o cartão indica SIL OFL 1.1 (uso comercial,
  modificação e redistribuição com regras; não vender a fonte sozinha;
  derivadas sob a mesma licença; nome reservado quando houver).
- Os termos do site (https://uncut.wtf/legal/, atualizados em 2024-04-30) dizem
  explicitamente: não garantem exatidão/autenticidade do conteúdo; dúvidas de
  licenciamento são com **quem criou a fonte**. Ou seja: "está no Uncut" não é
  garantia jurídica — antes de embutir qualquer fonte na Lexia, ler a licença
  na página da fonte **e** no repositório/arquivo original, guardar o texto da
  licença no repo e registrar a origem.
- Nada foi baixado nesta pesquisa, por instrução e por método: download só com
  decisão nomeada do Andre e licença conferida.

---

## 3. Adequação geral ao Lexia claro/leigo

- Rebrand é referência de **sistema e tese**, não de componentes: o valor está
  em como identidades sérias (Robin jurídico, EUDI governamental, Wise de
  massa) resolvem confiança sem solenidade — exatamente o equilíbrio da Lexia.
  O risco é importar estética de marca corporativa (gradiente, azul elétrico,
  logotipo-monumento) para um app que precisa parecer papel claro e caneta
  marca-texto na mão do leigo.
- Uncut é referência de **curadoria tipográfica e de interface neutra**: o
  valor está no método (categoria com contagem, amostra igual, licença resumida
  em linguagem simples) mais do que em trocar a fonte da Lexia agora. O cartão
  "License For Dummies" é, aliás, um modelo de tom para a própria Lexia:
  resumo leigo primeiro, texto completo a um toque, aviso honesto de que o
  resumo não substitui o original. Isso é literalmente o produto Lexia aplicado
  a licenças.
- Nenhum dos dois sites resolve motion de produto (transições de tela, gesto,
  fluidez no aparelho): Rebrand mostra filme de marca; Uncut é catálogo
  estático com microinterações de filtro. Motion continua vindo da biblioteca
  Aprendizagem-design e das skills, não daqui.

## 4. Aplicar por princípio × descartar

### Aplicar (por princípio, forma própria da Lexia)
1. **Frase-tese como peça de marca** (Robin): uma frase leiga curta repetida em
   login/onboarding/estado vazio, composta com marca-texto na palavra-chave.
2. **Antes/depois como conteúdo** (página de rebranding): texto oficial da lei ×
   explicação leiga lado a lado / alternável — o coração da Lexia apresentado
   como sistema visual, não como aba escondida.
3. **Um gesto memorável repetido com disciplina** (White & Case, pelo avesso):
   § + marca-texto amarelo em ícone, login, cabeçalhos e selos; nenhum símbolo
   novo concorrendo.
4. **Confiança pública sem burocracia** (EUDI Wallet): linguagem de controle
   ("você decide o que salvar/compartilhar"), uma família tipográfica fazendo
   o trabalho, espécime tipográfico em motion na abertura em vez de mascote.
5. **Sistema contável e documentado** (Wise/Calendly): fontes, estilos e
   proporções de cor escritos e contados; áreas da Lexia dentro da mesma
   marca-mãe, diferenciadas por cor semântica e rótulo.
6. **Regra de proporção de cor** (guia do Rebrand): marinho = tinta, amarelo =
   acento escasso de atenção, semânticas só para estado real; combinações
   proibidas escritas (amarelo como fundo grande, vidro sobre texto de lei).
7. **Filtro que abre no lugar com contagem real** (Uncut): categorias de leis/
   salvos expandindo sem trocar de tela, contagem verdadeira, Grid/List onde
   fizer sentido.
8. **Amostra igual para comparar** (Uncut): estrutura idêntica de metadados nos
   cards de lei; comparação de fontes/temas sempre com o mesmo texto.
9. **Resumo leigo + original a um toque + aviso honesto** (cartão de licença do
   Uncut): padrão de tom para toda explicação da Lexia.
10. **Candidata tipográfica nomeada e arquivada** (Uncut Sans, OFL 1.1): só
    entra se houver decisão explícita e teste de PT-BR/tamanho pequeno/paridade
    no aparelho; Geist Mono só para referência exata pontual, se um dia.

### Descartar (e por quê)
1. **Gradientes de fundo/lockup** (Robin, EUDI nos shots): quebram a base clara
   aprovada e são o slop que o Andre já rejeitou; vidro claro só em componente.
2. **Azul elétrico e logotipo-monumento romano** (White & Case): identidade
   alheia, fala com corporativo, afasta o leigo; marinho-tinta + amarelo já é
   a diferenciação da Lexia.
3. **Copiar qualquer logo, símbolo, paleta-assinatura, fonte customizada ou
   shot do Rebrand**: identidade de terceiros, sem licença para isso; detalhe
   atrás do Pro não se contorna.
4. **Fontes Display decorativas do Uncut** (Trille, Cambrian, Gemini, Gloock e
   afins): ilegibilidade e tom errado para jurídico leigo; Cambrian nem
   numerais tem.
5. **Trocar Inter/serifada de leitura por novidade** (Overused Grotesk,
   Instrument Serif para texto): ganho nulo ou negativo em leitura longa e UI
   pequena; serifada da lei é de leitura, não de display.
6. **Cinza-médio como base** (interface do Uncut): escurece a base clara da
   Lexia; neutralidade se faz com branco/papel e tinta marinho.
7. **Bento decorativo e filme de logo**: bento só como resumo de informação
   real; abertura é micro-história de uso, não reveal de marca.
8. **Baixar/embutir fonte do Uncut sem ler a licença daquela fonte na origem**:
   os termos do próprio site mandam falar com o criador; catálogo gratuito ≠
   licença garantida.

## 5. Fontes abertas nesta pesquisa
- https://www.rebrand.gallery
- https://www.rebrand.gallery/rebranding
- https://www.rebrand.gallery/brand-identity-examples
- https://www.rebrand.gallery/bento/robin
- https://www.rebrand.gallery/rebrand/white-case
- https://www.rebrand.gallery/bento/eudi-wallet
- https://www.rebrand.gallery/bento/wise
- https://www.rebrand.gallery/bento/calendly
- https://uncut.wtf
- https://uncut.wtf/sans-serif/uncut-sans/
- https://uncut.wtf/sans-serif/overused-grotesk/
- https://uncut.wtf/monospace/geist-mono/
- https://uncut.wtf/legal/
