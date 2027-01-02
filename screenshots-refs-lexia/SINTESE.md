# Refs novas × Lexia — síntese (2027-01-02)

Pesquisa profunda nos 6 sites + método reanimate, com exemplos
abertos de fato. Detalhe em `pesquisa-rebrand-uncut.md`,
`pesquisa-spells-cta.md` e `pesquisa-dark-minimal-reanimate.md`.
Skill: aprendizagem_design_motion (P5, P8, P16, P17, P18).
Nada instalado, baixado, comprado ou cadastrado; princípio
transfere, asset/texto/identidade alheia não.

## Aplicado e provado nesta parte

1. **Palavra difícil?** (Leitor) — glossário como componente
   (.softGlossary, Minimal Gallery) + revelar no lugar (Design
   Spells 308): termo jurídico difícil detectado no artigo vira
   toque que abre explicação de uma linha ali mesmo, faixa do
   marca-texto, fecha no segundo toque. Máx. 3 por artigo.
   `expo/src/componentes/refs.tsx` + `logica/glossario.ts` (3 testes).
2. **Fato verificável** (Início) — selo de fato conferível
   (Minimal Gallery; EUDI Wallet no Rebrand): "31 leis do
   Planalto · 9.979 artigos · sem internet" em linha fina com §,
   contagem real do pacote, sem pill decorativa (P5).

3. **Encerramento do simulado** (M16 Pico-Fim; Spell 323 por
   princípio) — tela final dedicada com resumo real: placar,
   % de acerto, tempo e ritmo do cronômetro, resultado por área
   (pior primeiro) e próximo passo tocável "rever {artigo do
   primeiro erro}" abrindo o artigo. Antes era só placar + frase.
   `logica/estudo.ts` (`resumoSimulado`) + `telas/Estudar.tsx`,
   1 teste novo; suíte 182/182, typecheck limpo. Sem APK.

## Fila nomeada (princípio, próxima parte)

- Marca-texto morfa para busca (Spell 350, One Year) no Início.
- Segurar = salvar + grifar com preenchimento amarelo (Spell 351
  sem confete) no Leitor.
- Seletor de objetivo vivo (Spell 343, Gentler Streak) no Estudar.
- Frase-tese leiga + antes/depois oficial × simples (Robin,
  Rebrand) no login/Plano; caminhos rotulados pelo destino
  (Kite.new, CTA Gallery) e micro-linhas de alívio sob o CTA
  (Bannerbear) — Plano já tem a linha de alívio, conferir paridade.
- Medir motion próprio pelo método reanimate (record/spec/
  build/verify, alvo ~80 ms) antes do APK final.

## Descartado e por quê

- **Dark como base** (dark.design): quebra identidade clara/
  marinho e prejudica leitura longa de lei; no máximo modo
  noturno opcional futuro. Glow/vidro escuro e densidade de
  dashboard financeiro também fora.
- **Identidade alheia** (Rebrand): azul elétrico e logotipo-
  monumento do White & Case, gradientes de fundo Robin/EUDI,
  bento decorativo/filme de logo — copiar identidade nunca.
- **Troca de fonte por novidade** (Uncut): Inter + Source Serif 4
  ficam; Uncut Sans arquivada como candidata OFL, Display
  decorativas fora, licença é fonte a fonte sem garantia do site.
- **Easter eggs sazonais, jogo/404, skeuomorfismo** (Design
  Spells 361/360/359/358/348/347/353/356/345/357): requinte sim,
  piada sazonal num app jurídico leigo não.
- **Escassez e forma densa** (CTA Gallery plnty/Heron): pressão
  de venda não combina com confiança jurídica; Zero.inc B2B fora.
- **Pixel-perfect de site alheio** (reanimate): método serve para
  medir o motion da Lexia; fonte/imagem/código alheios têm dono.

## Limite honesto

Leitura dos sites por texto/URLs de imagem, não renderização ao
vivo; mecanismo dos spells é o nomeado em título+tags. Antes de
implementar timing/spring de um spell, assistir ao vídeo dele.
Vídeo antes/depois é composto nos tokens reais (método lote5);
fluidez final é do aparelho do Andre.
