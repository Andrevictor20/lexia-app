# Pesquisa profunda — Design Spells + CTA.gallery para Lexia

Data: 2027-01-02 · Fontes abertas de fato com `browser.open`: https://www.designspells.com/ e https://www.cta.gallery, seguindo os links retornados (spells numerados e fichas de CTA). Nada instalado, comprado ou com conta criada.

**Contexto Lexia usado como filtro:** app jurídico brasileiro claro e leigo, base clara, marinho como tinta, marca-texto amarelo, microinterações com requinte sem slop, texto mínimo. Telas: Início · Leis · Estudar · Salvos · Perfil · login · spark (IA contextual flutuante).

**Limite honesto do método:** a leitura foi por texto da página. Nas fichas do Design Spells, o mecanismo abaixo vem do título do spell + tags + vídeo linkado na ficha (o vídeo não é transcrito pela leitura de texto) — ou seja, é o mecanismo nomeado pela própria ficha, não análise quadro a quadro. Na CTA.gallery, a ficha interna é uma galeria de screenshot: o texto retornado traz só nome + descrição curta; a hierarquia/copy foi lida no site de destino linkado pela ficha. Não afirmo cor/posição de botão que o texto não mostrou.

**Licença (regra geral, vale para tudo abaixo):** nenhuma das fichas abertas declara licença de reuso. Portanto: **princípio sim, asset não** — replicar o mecanismo de interação e a estrutura de hierarquia com desenho, ícones, copy em português e movimento próprios do Lexia; nunca copiar vídeo, thumbnail, logo, ilustração, mascote ou texto verbatim dos produtos citados.

---

## 1. Design Spells — exemplos abertos

### 1.1 Spell 350 — One Year: "Day highlight morphs into the search bar"
- URL: https://designspells.com/spells/day-highlight-morphs-into-the-search-bar-in-one-year
- Tags da ficha: Mobile · Interaction · Motion · Transition
- **Mecanismo:** o elemento de destaque do dia (highlight) se transforma (morph) na barra de busca — o mesmo objeto visual muda de forma/função, sem corte de tela. Continuidade espacial: o usuário não perde onde estava.
- **Hierarquia/copy de CTA:** não é CTA de conversão; o "convite" é o próprio elemento tocável que vira campo. Zero texto explicativo — o movimento ensina.
- **Licença:** princípio (morph elemento→campo); asset não.
- **Adequação Lexia:** alta. É exatamente o vocabulário do Lexia: marca-texto amarelo que vira outra coisa.
- **Aplicável por princípio:**
  - **Início/Leis:** o destaque amarelo atrás do título ("Leis" com marca-texto) expande e vira a barra de busca ao tocar em buscar — o amarelo é o fio condutor.
  - **spark:** o botão spark expande (morph) até virar a folha de pergunta, em vez de uma folha subir do nada.

### 1.2 Spell 344 — X/Twitter: "Bookmark sheet transitions"
- URL: https://designspells.com/spells/bookmark-sheet-transitions-in-x
- Tags: Mobile · Transition
- **Mecanismo:** ao salvar (bookmark), a folha (sheet) de confirmação/organização entra com transição ligada ao gesto de salvar, não como modal genérico.
- **Hierarquia/copy:** ação primária é salvar; a folha é consequência, não interrupção. Copy mínima porque o contexto já está dado pelo toque.
- **Licença:** princípio; asset não.
- **Adequação Lexia:** alta — salvar artigo é ação central e precisa parecer leve, não burocrática.
- **Aplicável:**
  - **Leis (leitor):** tocar em salvar → folha curta sobe do próprio botão ("Salvo" + escolher coleção), com o ícone de marcador preenchendo em marinho.
  - **Salvos:** desfazer na mesma folha, sem diálogo de confirmação.

### 1.3 Spell 267 — Are.na: "Fluid sheet interactions"
- URL: https://designspells.com/spells/fluid-sheet-interactions-in-are-na
- Tags: Mobile · Interaction · Transition
- **Mecanismo:** folhas que respondem ao arrastar com física fluida (segue o dedo, assenta com spring), em vez de abrir/fechar binário.
- **Hierarquia/copy:** a folha é a hierarquia — o que está nela é o próximo passo; fora dela, o fundo continua visível e dá contexto.
- **Licença:** princípio; asset não.
- **Adequação Lexia:** alta, desde que a física seja contida (requinte, não borracha).
- **Aplicável:**
  - **spark:** folha da IA arrastável em 2 alturas (resposta curta / resposta com fonte), sempre com o artigo visível atrás.
  - **Estudar:** folha de explicação da questão sobe sobre a questão, sem trocar de tela.

### 1.4 Spell 343 — Gentler Streak: "Effort picker animations"
- URL: https://designspells.com/spells/effort-picker-animations-in-gentler-streak
- Tags: Mobile · Interaction · Animation · Unique
- **Mecanismo:** seletor de esforço onde cada nível anima de forma própria ao ser escolhido — a seleção tem corpo, não é só troca de cor de chip.
- **Hierarquia/copy:** poucas opções, grandes, uma decisão por vez; o rótulo é curto e o movimento confirma a escolha.
- **Licença:** princípio; asset não.
- **Adequação Lexia:** alta para escolhas de estudo (leigo não quer formulário).
- **Aplicável:**
  - **Estudar:** seletor de objetivo/intensidade (OAB · concurso · prova; leve · foco) com cada opção respondendo com micro-movimento próprio e marca-texto deslizando para a escolhida.
  - **Perfil:** objetivo de estudo editável pelo mesmo seletor, sem tela de formulário.

### 1.5 Spell 308 — Threads: "Animation when revealing spoiler content"
- URL: https://designspells.com/spells/animation-when-revealing-spoiler-content-in-threads
- Tags: Mobile · Interaction · Animation
- **Mecanismo:** conteúdo oculto é revelado com animação de "desembaçamento"/abertura ao toque — revelar é um gesto, não um carregamento.
- **Hierarquia/copy:** o conteúdo escondido continua ocupando seu lugar (não pula layout); o toque é o CTA, sem botão escrito.
- **Licença:** princípio; asset não.
- **Adequação Lexia:** muito alta — é o gesto central do quiz e da explicação simples.
- **Aplicável:**
  - **Estudar:** resposta/comentário da questão revelado no lugar, com o marca-texto amarelo varrendo a alternativa certa.
  - **Leis:** "explicação em linguagem simples" sob o artigo, revelada no lugar sem sair do leitor.

### 1.6 Spell 351 — Instagram: "Super Like animation when holding down the like button"
- URL: https://designspells.com/spells/super-like-animation-when-holding-down-the-like-button-on-instagram
- Tags: Mobile · Animation · Button · Confetti
- **Mecanismo:** segurar o botão intensifica a ação (hold-to-amplify) com explosão visual proporcional ao tempo segurado.
- **Hierarquia/copy:** nenhum texto novo; a intensidade comunica "mais do mesmo gesto".
- **Licença:** princípio parcial; asset não. Confete literal: não.
- **Adequação Lexia:** média/baixa na forma (confete é slop para jurídico), alta no princípio de segurar = confirmar com peso.
- **Aplicável (adaptado, sem confete):**
  - **Salvos/Leis:** segurar em salvar = salvar + destacar (marca-texto preenche progressivamente enquanto segura; soltar antes cancela). Requinte pelo preenchimento amarelo, não por partículas.
  - **Estudar:** segurar para confirmar resposta final em simulado (evita toque acidental).

### 1.7 Spell 349 — Notion Calendar: "What's new flow"
- URL: https://designspells.com/spells/what-s-new-flow-in-notion-calendar
- Tags: Mobile · Animation · Occasion · Transition
- **Mecanismo:** fluxo de novidades como sequência curta e animada dentro do app, ocasião especial (não é tela permanente).
- **Hierarquia/copy:** uma novidade por vez, avanço simples, saída fácil; texto curto porque a animação mostra.
- **Licença:** princípio; asset não.
- **Adequação Lexia:** média — útil só quando houver novidade real (lei atualizada, recurso novo); virar rotina vira ruído para leigo.
- **Aplicável:**
  - **Início:** folha única e rara "O que mudou" quando uma lei salva for alterada — 1 cartão, 1 botão "Ver", dispensável com arrastar.
  - **login (primeiro acesso):** micro-história de abertura em 2–3 cartões animados (buscar → entender → salvar), pulável.

### 1.8 Spell 310 — Claude: "Pull-to-refresh animation"
- URL: https://designspells.com/spells/pull-to-refresh-animation-in-claude
- Tags: Mobile · Interaction · Animation · Unique
- **Mecanismo:** puxar para atualizar com animação própria da marca em vez do spinner genérico do sistema.
- **Hierarquia/copy:** nenhum texto; o gesto padrão ganha assinatura.
- **Licença:** princípio; asset não (não copiar o símbolo do Claude).
- **Adequação Lexia:** alta se for o § do Lexia desenhando-se / marca-texto varrendo — assinatura sem texto.
- **Aplicável:**
  - **Início/Leis/Salvos:** pull-to-refresh com o traço amarelo de marca-texto sendo pintado sob o §; ao concluir, um risco curto confirma "atualizado".

### 1.9 Spell 203 — Telegram: "Icon morphing animations"
- URL: https://designspells.com/spells/icon-morphing-animations-in-telegram
- Tags: Mobile · Animation · Beautiful · Button
- **Mecanismo:** ícones que morfam de um estado para outro (ex.: enviar↔microfone) desenhando a transição, sem troca seca.
- **Hierarquia/copy:** o botão continua no mesmo lugar; só o significado muda — zero reaprendizado.
- **Licença:** princípio; asset não.
- **Adequação Lexia:** alta — requinte silencioso, combina com texto mínimo.
- **Aplicável:**
  - **spark:** ícone morfa spark→fechar→enviar conforme o estado da folha.
  - **Leis (leitor):** marcador vazio→preenchido, olho→explicação simples, com morph de traço.
  - **login:** olho mostrar/ocultar senha com morph, não troca de ícone.

### 1.10 Spell 244 — Family: "Floating action button's icon animates when switching tabs"
- URL: https://designspells.com/spells/floating-action-buttons-icon-animates-when-switching-tabs-in-family
- Tags: Mobile · Animation · Button
- **Mecanismo:** o botão flutuante central muda de ícone animado conforme a aba ativa — o FAB pertence ao contexto, não é fixo.
- **Hierarquia/copy:** um único botão de ação principal por contexto; a aba diz o que ele faz.
- **Licença:** princípio; asset não.
- **Adequação Lexia:** alta, com cuidado: no Lexia o flutuante é o spark; ele pode sinalizar contexto sem virar outra função.
- **Aplicável:**
  - **spark (todas as telas):** o spark muda sutilmente por aba (Início: perguntar; Leis: explicar este artigo; Estudar: dica; Salvos: resumir salvos) — ícone morfa (ver 1.9) e a folha abre já com a pergunta certa, sem texto de instrução.

### 1.11 Spell 219 — Slack: "Floating action button animations"
- URL: https://designspells.com/spells/floating-action-button-animations-in-slack
- Tags: Mobile · Interaction · Animation · Button
- **Mecanismo:** FAB que se expande/recolhe animado revelando ações, em vez de menu abrupto.
- **Hierarquia/copy:** ação principal visível; secundárias só aparecem sob demanda.
- **Licença:** princípio; asset não.
- **Adequação Lexia:** média — expandir em leque de botões pode virar slop; vale a expansão em folha curta.
- **Aplicável:**
  - **spark:** tocar expande para folha com 3 ações contextuais no máximo (Explicar · Resumir · Perguntar), cada uma com ícone + 1 palavra.

### 1.12 Spell 319 — Transit: "Profile menu open animation"
- URL: https://designspells.com/spells/profile-menu-open-animation-in-transit
- Tags: Mobile · Animation · Unique · Transition
- **Mecanismo:** menu de perfil abre com transição própria a partir do avatar — origem espacial clara.
- **Hierarquia/copy:** perfil é porta, não destino cheio de texto; o menu nasce de onde o dedo tocou.
- **Licença:** princípio; asset não.
- **Adequação Lexia:** alta.
- **Aplicável:**
  - **Perfil:** tocar no avatar no Início expande (morph) para a página de perfil; voltar recolhe para o mesmo ponto. Sem sensação de reinício de tela.

### 1.13 Spell 323 — Strava: "Transition animation when completing an activity"
- URL: https://designspells.com/spells/transition-animation-when-completing-an-activity-on-strava
- Tags: Mobile · Animation · Unique · Button · Transition
- **Mecanismo:** concluir uma atividade tem transição de encerramento própria — o fim é um momento desenhado, não um retorno seco à lista.
- **Hierarquia/copy:** o botão de concluir é o clímax; depois dele, resumo curto.
- **Licença:** princípio; asset não.
- **Adequação Lexia:** alta para fim de sessão de estudo.
- **Aplicável:**
  - **Estudar:** ao terminar quiz/simulado, transição de encerramento curta (marca-texto fecha o cartão) → resumo com números reais (acertos, tempo) e um único CTA "Continuar" / "Revisar erros".

### 1.14 Spell 357 — Flighty: "Skeuomorphic passport with flippable pages" (descartado, ver §3)
- URL: https://designspells.com/spells/skeuomorphic-passport-with-flippable-pages-in-flighty
- Tags: Mobile · Skeuomorphic · Motion · Occasion · Beautiful · Transition

---

## 2. CTA.gallery — exemplos abertos

Estrutura da galeria: ficha interna (screenshot + descrição) → site de destino. Copy/hierarquia abaixo lidas no destino.

### 2.1 Bannerbear
- Ficha: https://www.cta.gallery/cta/bannerbear-new · Destino: https://www.bannerbear.com/
- **Hierarquia/copy lida:** título de benefício curto ("Automate & Scale Your Marketing"), uma linha de explicação, e logo sob o CTA a **redução de risco em 3 bullets curtos**: teste grátis sem cartão · 30 créditos grátis · preço a partir de X com link "See pricing". O CTA não carrega o medo sozinho; os bullets respondem as 3 objeções (pago? cartão? quanto?).
- **Mecanismo de microinteração:** não evidenciado no texto (galeria é screenshot); o que se aproveita é estrutura, não motion.
- **Licença:** estrutura/princípio sim; copy e marca não.
- **Adequação Lexia:** alta para qualquer momento de compromisso (criar conta, plano).
- **Aplicável:**
  - **login:** sob o botão principal, 2–3 micro-linhas de alívio em português leigo: "Grátis para começar · Sem cartão · Suas leis salvas ficam no aparelho" (só afirmar o que for verdade no produto).
  - **Perfil (plano):** preço e condições sob o CTA, não escondidos em outra tela.

### 2.2 Tines
- Ficha: https://www.cta.gallery/cta/tines · Destino: https://www.tines.com/
- **Hierarquia/copy lida:** título em duas batidas ("AI made everyone a builder. Now give them somewhere to build.") e CTA-verbo curto ligado ao título ("Let them build it"); no fim, dupla saída explícita: começar sozinho **ou** falar com a equipe ("Sign up today to get started or schedule time with our team").
- **Mecanismo:** o CTA repete o verbo do título — promessa e botão são a mesma frase.
- **Licença:** princípio; copy não.
- **Adequação Lexia:** alta — título e botão falando a mesma língua leiga.
- **Aplicável:**
  - **Início:** cartão principal com título-verbo e botão com o mesmo verbo ("Entenda uma lei" → botão "Entender agora"; "Treine para a prova" → "Treinar").
  - **login:** dupla saída honesta quando existir (entrar com Google / código por e-mail), sem esconder a segunda em link miúdo.

### 2.3 plnty
- Ficha: https://www.cta.gallery/cta/plnty · Destino: https://plnty.app/
- **Hierarquia/copy lida:** fechamento com CTA de identidade/escassez ("Claim your handle") + alternativa de baixo compromisso ao lado (entrar na lista de espera ou Discord). Prova social numérica antes do CTA (horas/sessões reais do depoimento).
- **Mecanismo:** CTA principal pede posse ("reivindique o seu"), secundário acolhe quem ainda não quer.
- **Licença:** princípio parcial; escassez artificial não.
- **Adequação Lexia:** média — posse funciona ("suas leis, do seu jeito"), escassez/waitlist não combina com serviço jurídico leigo e gratuito.
- **Aplicável:**
  - **Salvos (vazio):** estado vazio com CTA de posse ("Guarde sua primeira lei") + secundário leve ("Ver leis mais buscadas").
  - **Estudar:** números reais de progresso antes do CTA de continuar (questões feitas, acertos) — prova de si mesmo, sem inventar.

### 2.4 Heron AI (Heronaiapp)
- Ficha: https://www.cta.gallery/cta/heronaiapp · Destino: https://heronaiapp.com/
- **Hierarquia/copy lida:** sequência nomeada em 4 verbos (Observe → Advise → Act → Learn), cada um com uma linha; CTA final de demonstração no contexto do usuário ("Book a demo and we'll show Heron working inside one of your own projects"). Ênfase repetida: age **com aprovação** ("only acts when you say so").
- **Mecanismo:** a confiança é construída pela ordem dos verbos antes do CTA; o CTA promete ver no próprio material, não em exemplo genérico.
- **Licença:** princípio; copy/marca não. (Página pesada e cheia de texto — o oposto do texto mínimo do Lexia; aproveitar só a estrutura.)
- **Adequação Lexia:** alta no princípio de aprovação/fonte — é o coração da IA jurídica confiável.
- **Aplicável:**
  - **spark:** resposta sempre em ordem fixa e curta: explicação simples → artigo-fonte citado → ação opcional (salvar/destacar) só com toque do usuário. Nunca agir sozinho.
  - **login/onboarding:** 3 verbos do Lexia em cartões animados (Buscar · Entender · Guardar), um por cartão.

### 2.5 Kite.new
- Ficha: https://www.cta.gallery/cta/kite.new · Destino: https://kite.new/
- **Hierarquia/copy lida:** "Free to start" repetido como refrão curto junto aos CTAs de plataforma (Mac/Windows/Chrome/Figma), cada cartão com um verbo + seta ("Download →", "Add to Chrome →", "See how →"); FAQ longa responde objeções depois, não antes do CTA.
- **Mecanismo:** um CTA por caminho, rotulado pelo destino; a condição (grátis) viaja colada no botão.
- **Licença:** princípio; copy não.
- **Adequação Lexia:** alta para escolhas de entrada.
- **Aplicável:**
  - **login:** cada caminho é um cartão-botão próprio e rotulado pelo destino ("Continuar com Google", "Receber código por e-mail"), com a condição colada ("grátis") — sem botão genérico "Continuar" que esconde o próximo passo.
  - **Início:** atalhos por intenção (Trabalho · Consumidor · Família…) como cartões com verbo, um destino cada.

### 2.6 Zero.inc (parcial)
- Ficha: https://www.cta.gallery/cta/zero.inc — aberta; descrição: stack de receita B2B para startups. Destino externo não aberto nesta rodada (limite de requisições da leitura, ver §4).
- **Adequação Lexia:** baixa pelo segmento (B2B enterprise); não usar como referência sem abrir o destino.

---

## 3. Descartados com motivo

- **Spell 357 Flighty (passaporte skeuomórfico virando páginas):** lindo, mas skeuomorfismo pesado briga com base clara plana e leigo; virar página de lei como passaporte infantiliza o jurídico e custa fluidez. No máximo, o princípio distante de "documento que se folheia" já está coberto melhor por 308/267.
- **Spell 351 na forma literal (confete do Super Like):** confete é slop em app jurídico; fica só o segurar-para-intensificar com preenchimento de marca-texto (§1.6).
- **Easter eggs sazonais da home do Design Spells (361 WhatsApp ano-novo, 360 Claude cartão de Natal, 359 Bitrig holiday mode, 358/348/347 hover de logo Halloween/Natal, 353 Google "shaken, not stirred"):** ocasião e piada interna; Lexia leigo precisa de previsibilidade, não de surpresa escondida. Não abertos em profundidade por serem, pelo título, fora do filtro.
- **Spell 356 Shopify (jogo de skate) e 345 Apple Music (iPod na 404):** entretenimento dentro do produto; sem função no Lexia.
- **CTA plnty na parte escassez/waitlist ("Claim your handle" como urgência):** pressão artificial não combina com confiança jurídica nem com maioria grátis.
- **CTA Heron na forma (página longa, texto denso, tom enterprise):** o Lexia é texto mínimo; só a estrutura de verbos/aprovação se aproveita.
- **CTA Zero.inc:** segmento B2B enterprise, destino não verificado; fora.

## 4. Lacunas da rodada

- Vídeos dos spells não transcritos pela leitura de texto: mecanismo descrito é o nomeado em título+tags da ficha. Antes de implementar qualquer um, assistir ao vídeo da ficha (links nas URLs acima) para conferir timing/spring reais.
- CTA.gallery é screenshot: cor, posição e motion dos botões não foram afirmados porque o texto não os mostra; hierarquia/copy vieram do site de destino.
- Uma ficha adicional (Tryclucky, listada na home da CTA.gallery) não abriu por limite de requisições (429) e não foi repetida; Zero.inc ficou só na ficha. Nenhum dos dois é necessário para as recomendações acima.

## 5. Síntese aplicável por tela (princípio, com desenho próprio)

| Tela | Componentes nomeados (fonte) |
|---|---|
| **Início** | Marca-texto do título morfa para busca (350) · cartão título-verbo = botão-verbo (Tines) · atalhos por intenção, um destino cada (Kite) · pull-to-refresh §+marca-texto (310) · folha rara "o que mudou" (349) |
| **Leis / leitor** | Salvar abre folha do próprio botão (344) · explicação simples revelada no lugar (308) · segurar = salvar+destacar com preenchimento amarelo (351 adaptado) · ícones que morfam (203) |
| **Estudar** | Seletor de objetivo com vida própria (343) · resposta revelada no lugar com varredura amarela (308) · folha de explicação sobre a questão (267) · encerramento desenhado + resumo real (323) · números reais antes do CTA (plnty) |
| **Salvos** | Folha de coleção fluida (267/344) · estado vazio com CTA de posse + secundário leve (plnty) · desfazer na folha, sem diálogo (344) |
| **Perfil** | Avatar expande para perfil e recolhe (319) · objetivo pelo seletor (343) · plano com preço/condições sob o CTA (Bannerbear) |
| **login** | Caminhos rotulados pelo destino com condição colada (Kite) · micro-linhas de alívio sob o botão (Bannerbear) · dupla saída honesta (Tines) · abertura em 3 verbos pulável (Heron/349) |
| **spark** | Botão morfa para folha (350) · folha arrastável em 2 alturas com artigo atrás (267) · contexto muda por aba (244) · ícone morfa por estado (203) · ordem fixa explicação→fonte→ação com aprovação (Heron) · no máximo 3 ações de 1 palavra (219) |

**Regra de requinte que atravessa tudo:** um único fio visual — o marca-texto amarelo — faz morph, preenchimento, varredura e confirmação; marinho é a tinta das ações; nenhum confete, partícula, gradiente decorativo ou texto explicativo onde o movimento já ensina.
