# Lexia — resposta integral + auditoria anti-slop (2027-01-02)

Skills: aprendizagem_design_motion (+ design_from_reference_library,
d3-motion-replica). Padrões: P3 sem glow/gradiente decorativo, P5
chip/microcopy só para estado real, P8 um efeito forte por tela
(marca-texto), P16 frequente não anima, unslopping (superfícies
planas, linhas finas, sem sombra em cartão). Sinais de site falhando
(doc 12): parece gerado por IA / igual a mil outros / dono não
compraria — diagnóstico tela a tela abaixo. Login obrigatório,
perfil e conta teste não foram tocados; prova web 412×915 com sessão
simulada na interceptação do Clerk (prova@lexia.local, fictícia) e
consentimento "só no aparelho" semeado — nenhuma conta real usada.
Vídeo: `anti-slop-resposta-integral.mp4` (824×1830, 30fps, 32s).
Lado a lado: `lado-a-lado-*.png`; antes/ e depois/ com as telas.

## 1) Resposta da IA completa

Culpados concretos:
- `primeirasFrases()` em `logica/ia.ts` cortava o artigo em 240
  caracteres com "…" escondido: no CDC art. 6º a resposta parava em
  "nocivos;…" e o resto (incisos II–XIII) nunca aparecia.
- Folha do spark rolava inteira com o compositor dentro da rolagem:
  o fim da resposta ficava atrás/abaixo do campo de pergunta, e a
  folha com resposta tinha vazio embaixo (minHeight sem rolagem
  própria de verdade).
- Resposta externa cortada pelo limite de tokens
  (`finish_reason: "length"`) era aceita como completa pela Edge
  Function.

Correções:
- Resposta local = artigo integral, sem corte de caracteres
  (`textoIntegral`); teste de regressão com artigo >1000 caracteres
  e o teste de qualidade agora exige o artigo inteiro do pacote.
- Folha maior com resposta (96% de altura definida), cabeçalho e
  compositor fixos, rolagem própria no meio com indicador visível;
  ao enviar, pousa no começo da pergunta nova.
- Edge Function recusa `finish_reason: "length"` (502) e o app cai
  para a resposta local integral; teste novo cobrindo.
- Prova no vídeo: "Quero entender meus direitos básicos" → CDC
  art. 6º integral (2.671 caracteres), rolagem interna de 0 até
  1296/1296 (fim medido), parágrafo único + "Veja também" + linhas
  de fonte visíveis, toque na fonte abre o artigo no leitor.

## 2) Culpados de AI-slop por tela e correções

- **Spark**: caixa "VOCÊ ESTÁ EM" em wash azulado, bolha navy de
  chat, cartão dentro de cartão, chips-pílula violeta pastel de
  fonte, barra de reação em pílula gigante, compositor pílula +
  círculo violeta, rótulos caixa-alta repetidos. → pergunta como
  título, artigo em serifada (é texto da lei) com fio violeta à
  esquerda, fonte como linha clicável com seta, reação em texto
  sublinhado, sugestões em linhas de índice, compositor retangular.
- **Início**: busca pílula com sombra + botão pílula dentro,
  segmentado pílula, cartão navy "Continuar lendo" com texto
  cortado ("conferida n…"), progresso falso de 4%, círculo dourado
  com seta, cartão de revisões com "0" âmbar, grade simétrica 2×3
  de situações com vazio no meio, nota final redundante. → busca
  retangular plana, abas de texto sublinhadas, continuar como fio
  dourado + serifada sem corte e progresso só quando real,
  revisões em linhas (âmbar só com pendência), situações em linhas
  de índice com referência à direita, nota removida.
- **Leis**: cartão de armazenamento com barra verde decorativa em
  100%, "toque para filtrar" óbvio, tiles simétricos com ícone
  pastel em quadrado arredondado + número gigante + "lei no pacote"
  repetido 11× + check em círculo amarelo. → armazenamento em
  linhas finas sem barra, áreas como índice (nome + contagem, ativa
  com fio dourado e ✓ em texto).
- **Estudar**: trio de zeros em cartão com sombra, diagnóstico em
  caixa wash azulada com botões-pílula, "Plano de hoje" repetido 3×
  (seção + título do cartão + explicação), cartão do plano com
  sombra, "Pedir ajuda" em pílula violeta pastel, caixa de ajuda
  violeta, simulado navy com círculo dourado, cartão Plus amarelo
  pastel. → números em linhas, diagnóstico/plano/config/stats sem
  caixa (fio + divisores), título repetido fora, ajuda como texto
  sublinhado violeta com fio, simulado/Plus com fio dourado.
- **Salvos**: segmentado pílula, título do artigo cortado em 1
  linha, bloco navy gigante "PRÓXIMO PASSO" com botão-pílula
  amarelo e contorno pílula. → abas de texto, título integral,
  trecho em serifada, próximo passo com fio dourado + serifada,
  ação principal retangular e secundária sublinhada.
- **Leitor**: Sumário/Aa em pílulas, busca pílula com botão pílula,
  ações do artigo em pílulas. → retângulos de raio 14/10. O fundo
  amarelo do artigo-alvo fica: é estado real (onde a busca pousou).
- **Comuns (affect)**: botão/campo/reação em pílula → raio 14 e
  reação em texto. Grupo/Segmentos/Selo compartilhados com
  Perfil/Plano não mudaram (perfil intocado); as telas corrigidas
  usam override plano local (sem sombra, raio 16) ou abas próprias.
- **Ficou de propósito**: barra de abas pílula flutuante estilo
  Apple (preferência do Andre, inclusive no Android), botão
  "Conta" do cabeçalho (porta do perfil), marca-texto como único
  efeito forte, violeta só na IA, serifada só no texto da lei.

## Verificação

- `npm test` no expo: 136/136 (2 testes novos + qualidade integral).
- `tsc --noEmit`: limpo.
- Sem APK. Fluidez/gesto reais seguem prova do aparelho do Andre;
  a prova web mostra layout, rolagem interna até o fim e fonte
  clicável abrindo o leitor.
