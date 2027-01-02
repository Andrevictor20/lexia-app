# Lexia — Pesquisa profunda: dark.design, Minimal Gallery e método reanimate

Data da coleta: 2027-01-02 (madrugada, America/Fortaleza).
Método: abertura real das URLs pedidas com `browser.open` e navegação pelos links retornados (categorias e páginas de detalhe e, quando acessível, o site externo do exemplo). Nada foi instalado, comprado ou criado conta.

> Limite honesto da coleta: `browser.open` devolve texto e URLs de imagem, não a renderização visual ao vivo. Portanto, o que está marcado como **observado** vem de estrutura, texto, categorias e descrições retornadas; o que é leitura visual (respiro, contraste, densidade) está marcado como **inferência a partir da curadoria/formato** e deve ser confirmado olhando os screenshots antes de virar decisão de pixel. Não inventei cor, fonte ou timing de nenhum exemplo.

## 1. Fontes abertas (nome + URL)

### 1.1 dark.design — https://www.dark.design/
Galeria de inspiração de design dark. A home retornou uma grade longa de exemplos com nome + categoria (Personal, Agency, Software, AI, Hardware, Culture, Web3, Education). Exemplos vistos na grade incluem, entre muitos: bobbi, Poch Studio, Nero by Lorenzo Bocchi, Twoo, Capricorn 01 Zagato, United Carriers, Bleed, Capital, Planes, Diffusion Studio, Oxide Computer, Fey App, Railway, Linear, Vercel, GSAP, Raycast, Resend, Google Gemini.

Páginas de detalhe abertas a partir dos links da home:
- **United Carriers** — https://www.dark.design/site/united-carriers-1798640521647 — categoria Software; descrição: freight forwarding/transporte terrestre/customs brokerage unificados na APAC sob um time responsável. Link externo: unitedcarriers.com.
- **Fey App** — https://www.dark.design/site/fey — categoria Software; "The definitive research tool for the modern investor." Link externo aberto: https://www.feyapp.com/ — hoje é uma página de anúncio ("Fey joined Wealthsimple"), falando de filosofia de design e "relentless focus on clarity" e de tornar finanças "simpler, smarter". Ou seja: o produto original não está mais no ar ali; serve como registro de posicionamento (clareza), não como UI viva para estudar.
- **Linear** — https://www.dark.design/site/linear — categoria Software. Link externo aberto: https://linear.app/homepage — headline curta e direta, seções com título forte + uma frase de apoio, cards de recurso (Workbench, Linear Code, Review Agent, Guided Reviews & Diffs, Automations), prova social em citações curtas com nome/cargo/empresa, e blocos finais Integrations / MCP / Developer platform com "Learn more →".
- **Capital** — https://www.dark.design/site/capital-1798464383850 — categoria Software; banking software para empresas levantarem, guardarem, gastarem e enviarem fundos num lugar só. Link externo: capital.xyz (não aberto; só a ficha).

### 1.2 Minimal Gallery — https://minimal.gallery/
"Hand-picked web design inspiration, premium templates, tools and more" / "For the love of beautiful & functional websites". Categorias retornadas na home: AI, Portfolio, Personal, Startup, One page, Agency, E-commerce, Branding, Tools, Fashion, SAAS, Finance, Type foundry, Non-profit & charity, Crypto & web3, Architecture & interior design, Animation, Consulting, Programming, Software, Online Gallery, Directory, Food & drink, Museum & gallery, Real estate, Photography, Entertainment, Product, App, Music, Science, Education, Healthcare, Blog, Production Studio, Research, Pricing.

Categorias abertas pelos links:
- **App** — https://minimal.gallery/tag/app/ — exemplos: TakeControl, Cozy Journal, SevenGrid, ScreenTune, Timespent, The Daily Dispatch, Printery, Frequency Breathwork, Sort, Folk, CHCKN, Mindrop, Pattrn, Tiempo, Slash, Howl, Family, POOL, Parthean, Titan.
- **Education** — https://minimal.gallery/tag/education/ — exemplos: Off Mute, Frequency Breathwork, Field Studies Flora, Barcelona Arts Summer School, Waterworks, Perform—Produce, Making Software, Quantum Body, Comanches, Dot by New Computer, SAPIENS, Shader Gradient, Delphi, .softGlossary, MIT Architecture, MIT Center.

Fichas abertas:
- **TakeControl** — https://minimal.gallery/takecontrol/ (One page · Finance · App; publicado 2026-09-21). Site externo aberto: https://gettakecontrol.app/en/ — ver §2.2.
- **Cozy Journal** — https://minimal.gallery/cozy-journal/ (Tools · App; 2026-09-05). Site externo aberto: https://cozyjournal.app/ — ver §2.2.
- **Making Software** — https://minimal.gallery/making-software/ (One page · Software · Education; 2025-03-05). Site externo www.makingsoftware.co retornou **403** na coleta — não insistido; fica só a ficha como referência de categoria (educação sobre software, página única).
- **.softGlossary** — https://minimal.gallery/softglossary/ (Code Library · Programming · Education; 2023-05-16). Site externo softglossary.space retornou **404** — glossário provavelmente fora do ar; a ficha ainda vale como ideia de componente (glossário), não como fonte viva.
- **LIFE Magazine** — https://minimal.gallery/life-magazine/ (Magazine · Editorial; 2026-12-31). Site externo new.life.com bloqueado na coleta; fica a ficha editorial.

### 1.3 reanimate — https://github.com/NiazMorshed2007/reanimate
Repositório público, branch main, licença **MIT** (confirmado nos metadados e na seção License do README). É uma skill de Claude Code (compatível com Agent Skills) que faz engenharia reversa de animação quadro a quadro e prova que a cópia se move igual. Detalhe em §4. Nada foi instalado (a instalação pediria `npx skills add`, Bun ≥1.1, ffmpeg estático e Chromium do Playwright ~250 MB — fora do escopo autorizado).

## 2. O que foi observado (componentes, motion, respiro, contraste)

### 2.1 dark.design (curadoria dark)
- **Observado:** a galeria é uma grade densa de screenshots com nome + categoria; o valor dela é curadoria de referência dark premium, majoritariamente Software/AI/Agency/Personal — ou seja, produto tech e portfólio, não serviço público/leigo.
- **Observado (Linear):** hierarquia por título curto + frase de apoio; cards de recurso agrupados em pares; prova social curta e atribuída; seções finais enxutas com um link por bloco. É um padrão de **clareza por redução**: cada seção diz uma coisa.
- **Observado (Fey):** mesmo fora do ar, o texto que sobrou vende "clarity" e simplicidade em finanças — categoria historicamente densa (investimento) tratada como problema de clareza, paralelo direto com jurídico.
- **Inferência (confirmar no screenshot):** o dark premium dessas referências costuma apoiar-se em fundo quase-preto, texto claro de alto contraste, um acento luminoso contido e muito respiro ao redor de poucos elementos. O contraste alto funciona porque há pouco texto por tela; em leitura longa de lei, esse mesmo contraste vira fadiga e o fundo escuro briga com a identidade clara/marinho da Lexia.

### 2.2 Minimal Gallery (curadoria minimalista, majoritariamente clara)
- **Observado (TakeControl):** promessa em uma frase ("Shared expenses as a couple or on a trip, all in one place"), explicação em 3 passos numerados (Create a group → Log each expense → Settle up), selos de fato curtos ("75 currencies · Works offline · Free to get started"), grade de recursos com título curto + 1–2 linhas, FAQ em linguagem simples. É o modelo "leigo entende em 10 segundos".
- **Observado (Cozy Journal):** página longa, calma, centrada em texto e em um exemplo real de entrada de diário; benefícios escritos como frases humanas ("A diary isn't a dataset. You keep it."), recursos em blocos curtos, depoimentos longos e específicos. Respiro aqui é **ritmo de leitura**, não vazio decorativo.
- **Observado (fichas):** cada ficha traz screenshot desktop + mobile e viewport declarado (1440x800) — lembrete prático de conferir a referência nos dois tamanhos antes de adaptar.
- **Inferência:** o minimalismo útil dessas referências é tipografia e espaçamento fazendo o trabalho que, em app jurídico comum, é feito por caixa, borda e selo. Poucos componentes, cada um com uma função nomeável.

### 2.3 Motion
- **Observado:** nenhuma das duas galerias expõe timing/easing no texto retornado; motion não dá para medir por ficha. Quem mede motion é o reanimate (§4) — e é exatamente por isso que ele entra nesta pesquisa: referência visual sem medição vira chute.
- **Inferência:** nas referências premium (dark ou minimal), o motion tende a ser de entrada/hover contido e de continuidade entre estados, não espetáculo. Para a Lexia, o equivalente é transição que explica onde a pessoa está (abrir artigo, voltar à lista, folha do spark), nunca animação que atrasa a leitura.

## 3. Adequação à Lexia (claro, leigo, jurídico brasileiro)

Identidade vigente assumida: base clara moderna, marinho como tinta, título forte com marca-texto, vidro claro nos componentes, cores semânticas, Source Serif 4 só no texto da lei e Inter no resto, abas Início · Leis · Estudar · Salvos, spark flutuante contextual, sem chat próprio.

**Veredito geral:** Minimal Gallery é a fonte mais aderente (clareza, respiro, linguagem leiga). dark.design é fonte de **princípios de contraste e foco**, não de tema: dark só serviria à Lexia se fosse um modo noturno opcional e fiel (mesma hierarquia, marinho profundo em vez de preto puro, marca-texto preservado) — nunca como identidade principal, porque (a) leitura longa de lei pede base clara, (b) o público leigo associa jurídico confiável a documento claro, e (c) trocar a base quebraria a identidade já aprovada.

### Aplicar por princípio (sem copiar visual alheio)
1. **Uma coisa por seção/tela** (Linear, TakeControl): título curto em linguagem leiga + uma frase de apoio; o resto é detalhe sob demanda.
2. **Passos numerados para fluxo novo** (TakeControl): onboarding e "como funciona o estudo/quiz" em 3 passos nomeados, não em parágrafo.
3. **Selos de fato, não de marketing** (TakeControl): "funciona offline", "27 leis", "fonte: Planalto" como fatos verificáveis e curtos.
4. **Ritmo de leitura calmo** (Cozy): no leitor de lei, respiro entre artigos, medida de linha confortável, serif só na lei; nada competindo com o texto.
5. **Glossário como componente** (.softGlossary, mesmo fora do ar): termo jurídico difícil tocável → explicação leiga em folha, sem sair do artigo. É o diferencial "leigo" virando componente.
6. **Contraste com parcimônia** (dark.design): um acento por tela (marca-texto/dourado do ícone), texto principal com contraste alto, secundário claramente secundário — hierarquia por contraste, não por caixa.
7. **Prova social/atribuição curta** (Linear/Fey): quando houver, citação curta com nome e contexto; e fonte da lei sempre atribuída (Planalto) no mesmo espírito.
8. **Conferir desktop + mobile da referência** (fichas da Minimal): adaptar só depois de ver os dois tamanhos; no app, o juiz continua sendo o aparelho.

### Descartar e por quê
- **Tema dark como base** — quebra identidade clara aprovada e prejudica leitura longa; no máximo modo noturno opcional futuro, decisão do Andre.
- **Estética agency/portfólio** (boa parte do dark.design: Personal/Agency) — feita para impressionar cliente, não para leigo achar um artigo; tipografia experimental e navegação escondida são o oposto do jurídico claro.
- **Glow/gradiente decorativo e vidro escuro** — já rejeitado pelo Andre em outro projeto ("tenebroso"); na Lexia, vidro é claro e só nos componentes.
- **Densidade de dashboard financeiro** (Fey/Capital como produto) — dado denso em tempo real não é o problema da Lexia; importar essa densidade poluiria Leis/Estudar.
- **Copiar screenshot/layout de qualquer exemplo** — as galerias são inspiração; os sites pertencem aos donos. Princípio sim, visual não (o próprio reanimate avisa isso, §4).

## 4. Método reanimate e como aplicar à Lexia sem copiar visual alheio

### 4.1 O que o reanimate é (README)
- Entradas: site ao vivo, gravação de tela, mp4, gif ou Lottie.
- Fluxo em 5 passos: **Record** (filma a referência em navegador headless com viewport e fps fixos; gera vídeo, frames numerados, animações CSS/Web Animations encontradas e posição dos elementos quadro a quadro; para canvas/WebGL, traça chamadas de GPU num relógio virtual determinístico) → **Spec** (uma linha por elemento/propriedade: início, duração, de → para, easing, stagger; "?" = frame ainda não lido) → **Build** (escreve com o que o projeto já usa: CSS, Framer Motion, GSAP, three.js) → **Verify** (filma a cópia do mesmo jeito, compara timing, easing e pixels, gera folhas lado a lado) → **Repeat** (corrige a maior diferença e refilma, tipicamente 2–5 rodadas; o que não casar após 5 vai para o relatório com o motivo).
- Níveis: padrão "moves the same" (trigger, ordem, stagger, timing em até 80 ms, família de easing, distância); "pixel-perfect" só quando pedido (≤2% de divergência média de pixel); e "clone X and add Y" mantendo o acréscimo separado. Por padrão, ele casa o **movimento** e deixa o **visual** com você.
- Limites declarados: login/YouTube/Loom não gravam direto (usar gravação); springs são estimados por overshoot/settle; workers têm relógio real; e o aviso central: **fontes, imagens e código de outro site continuam dos donos — garanta que pode usar o que copia.**
- Licença: **MIT** para a skill; os exemplos recriam trechos de sites de terceiros como estudo, sem afiliação/ endosso, marcas dos respectivos donos.

### 4.2 Tradução do método para medir o motion da própria Lexia
Usar o reanimate como **método de medição**, não como máquina de clonar referência:
1. **Record (da Lexia, não do concorrente):** gravar os fluxos próprios em viewport/fps fixos — abertura/login, troca de aba, abrir lei → artigo, folha do spark, responder quiz, voltar nativo. Vídeo + frames numerados, mesmo aparelho/emulador e mesmo roteiro de toque a cada rodada.
2. **Spec (tabela de motion da Lexia):** uma linha por elemento/propriedade (início, duração, de → para, easing, stagger) para cada fluxo. Isso vira o contrato de motion do app: número, não adjetivo ("fluido", "premium" deixam de ser opinião).
3. **Build:** implementar/ajustar com a stack que a Lexia já usa (React Native/Expo), mirando a spec — inclusive quando a inspiração veio de uma referência: o que se importa é a **família de easing e a ordem/stagger** (princípio), nunca o layout, a fonte ou o asset alheio.
4. **Verify:** refilmar do mesmo jeito e comparar rodada a rodada (timing dentro de ~80 ms do alvo, ordem e distância iguais, folhas lado a lado antes/depois). Divergência nomeada, não escondida — mesmo espírito do gate de paridade 1:1 já vigente.
5. **Repeat com teto:** 2–5 rodadas por fluxo; o que não casar vai para o relatório com motivo (ex.: limite de renderização Android que a web não prova). O aparelho do Andre continua sendo o juiz final de fluidez; a medição só impede que a gente declare "igual" sem número.
- **Guardrail jurídico/ético:** nível padrão sempre "moves the same" sobre princípio de movimento; "pixel-perfect" de site alheio está fora — é cópia visual, não referência, e fere a regra de usar componente real só com licença e replicar por princípio quando pago/fechado.

## 5. Resumo nomeado

- **dark.design** (https://www.dark.design/): United Carriers, Fey App, Linear e Capital abertos. Valor para a Lexia = contraste/foco e clareza por redução; tema dark descartado como base.
- **Minimal Gallery** (https://minimal.gallery/): categorias App e Education abertas; TakeControl, Cozy Journal, Making Software (externo 403), .softGlossary (externo 404) e LIFE Magazine (externo bloqueado) em ficha, com TakeControl e Cozy abertos por inteiro. Valor = respiro, linguagem leiga, passos numerados, glossário como componente.
- **reanimate** (https://github.com/NiazMorshed2007/reanimate, MIT): método record/spec/build/verify/repeat adotado como medição do motion próprio da Lexia, com alvo numérico e teto de rodadas, sem copiar visual alheio e sem instalar nada nesta rodada.
