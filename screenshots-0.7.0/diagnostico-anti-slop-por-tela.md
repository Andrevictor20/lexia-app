# Lexia 0.7.0 — diagnóstico anti-slop por tela (parte 3, design vivo + login obrigatório)

Skills: aprendizagem_design_motion, design_from_reference_library,
d3-motion-replica. Padrões: P1 interrompível, P2 spring real, P3 sem
glow decorativo, P5 chip só estado real, P8 um herói por tela, P16
frequente não anima e teto ~400 ms, P17 specimen nomeado. affectUI
citado (Button/Text Field/Reaction Bar/OTP/Segmented adaptados, MIT).
Prova web 412×915 (`navegacao-0.7.0.mp4`, 81 s): fase A real sem
sessão; fase B com sessão simulada na interceptação do Clerk (conta
teste não tocada; e-mail prova@lexia.local é da simulação). Quadro:
`quadro-antes-depois.png` (baseline 0.6.x × 0.7.0).

## Login obrigatório (decisão do Andre, 2027-01-01)
- Sem sessão só login: "Continuar sem conta" removido, nenhuma entrada
  sem sessão; privacidade e termos acessíveis no login (folha 10).
- Sessão existente entra direto; sair da conta volta ao login e não
  deixa usar (captura 12, provado na navegação); perfil só logado.
- Exclusão de conta e privacidade das lojas mantidas no Perfil.
- Regressão em teste: sem sessão só login, sair volta ao login,
  voltar nativo no login não entra no app (raiz sai).

## Vida nomeável por tela (specimens P17)
- **Login**: herói entra em escala, folha revela de cima, números do
  pacote contam uma vez (27 / 9.324), marca-texto passa, passo do
  código revela, recado de erro treme firme, ocupado desliza.
- **Início**: busca revela com anel de foco, resultados deslizam ao
  trocar escopo, continuar-lendo em escala com ponta acesa no
  progresso, revisões contam + pop, situações entram de lados
  alternados, Diário expande revelando.
- **Leis**: armazenamento em escala com número contando e ponta acesa,
  tiles de área em stagger lateral, lista desliza ao filtrar, check
  da área com pop.
- **Leitor**: cabeçalho da lei em escala, busca revela, sem-resultado
  treme firme, pulso dourado no artigo-alvo, salvar/grifar com pop,
  nota revela, camada revela com chevron pop, sumário em stagger com
  capítulo atual acendendo, prévia Aa desliza ao trocar
  tamanho/tema/fonte, progresso de leitura segue a rolagem.
- **Estudar**: objetivo desliza, revisões contam + pop, fila em
  stagger lateral com check pop, mapa em stagger com ponta acesa,
  alternativa errada treme firme e feedback acende (verde/vermelho
  semântico), questão desliza, discursiva revela correção, placar do
  simulado em escala (M16 conquista contida).
- **Salvos**: busca revela, segmentos LiquidTabs, conteúdo desliza ao
  trocar segmento, itens entram de lado, vazio em escala com passos
  em stagger lateral.
- **Perfil**: identidade em escala e acende ao mudar estado, ponto de
  sincronização com pop, atalhos em stagger lateral com contagens,
  plano em escala, recado revela.
- **Plano**: preço desliza + pop e cartão acende ao trocar período,
  segmentado LiquidTabs, comparação em stagger lateral, cota revela,
  cancelar entra de lado, folha de aviso revela.
- **Folha Spark**: folha segue o dedo 1:1 com rubber band e
  velocidade herdada, alça estica/acende ao armar o fecho, contexto
  revela, sugestões de lado, PensandoIA (pontos violeta) na espera,
  resposta em escala, fonte citada acende antes de abrir, reação com
  pop, consentimento revela, enviar com pop.
- **Barra de abas**: indicador LiquidTabs desliza esticando 8% e
  assenta com spring.snappy; ícone ativo com pop; contador de
  revisões com pop. Press imediato no touch down em tudo (Toque).
- Reduced-motion respeitado em todas as primitivas (fade curto ou
  estado direto; PensandoIA parado; sem treme/estica).

## Anti-slop, 3 sinais por tela
1. Parece gerado por IA? Não: § marca d'água, marca-texto numa
   palavra, fonte oficial citada em cada cartão/resposta, números
   reais do pacote, sem glow/gradiente decorativo (P3), chip só para
   estado real (P5: Vigente, Offline, vencida/feito).
2. Igual a mil outros? Parcial nas formas conhecidas (busca+cards,
   página de preço, folha de chat), mas a identidade (§/marca-texto/
   marinho+dourado, violeta só IA) e o movimento com mecanismo
   próprio por tela (fim do fade+slide igual em tudo) diferenciam.
3. O dono usaria? Sim: login obrigatório dito na cara sem cobrança
   para criar conta, conta/sincronização/exclusão num lugar só,
   lei completa offline, Plus honesto ainda não à venda.

## Divergências nomeadas (baseline 0.6.x × 0.7.0)
- Login: some "Continuar sem conta", título vira "Entre para usar a
  Lexia", fino explica a conta obrigatória. Resto do layout igual.
- Perfil: identidade logada (simulação) em vez de sem conta; textos
  de conta obrigatória. Layout igual.
- Demais telas: layout parado nas capturas é o mesmo de propósito
  (paridade); a diferença é movimento — vídeo prova, print não.
- Vidro simulado opaco sem blur real (defeito Android 0.1.1 não
  volta); gradientes chapados; marca-texto é faixa atrás da palavra.

## Onde ainda está morto / limites
- Privacidade/termos: leitura pura, vida contida de propósito (P16).
- Estudar continua a tela mais densa; mapa/fila vivos, mas a
  hierarquia ainda pede respiro numa próxima passada.
- Só o aparelho prova: gesto real da folha e do voltar preditivo,
  fluidez sentida a 60/120 Hz, login Google/código reais, elevação/
  blur/fonte no Android. Prova web usa driver JS de animação.
- Sincronização Supabase não foi exercitada nesta prova (sessão
  simulada); exclusão de conta mantida em código e texto, sem
  executar contra conta real.
