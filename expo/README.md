# Lexia — app (TypeScript + React Native + Expo)

App de leis brasileiras: legislação principal **offline**, busca sem acento
pousando no artigo exato, leitor contínuo com prova de atualização (fonte
oficial + data conferida + versão do pacote), abas Início · Leis · Estudar ·
Salvos e spark contextual (a IA entra em sprint futura; nada finge resposta).

Stack decidida pelo Andre em 2026-12-31: **TypeScript + React Native + Expo**
(substitui a decisão anterior de Flutter). Entrada única `App.tsx`, sem
expo-router — navegação por abas é estado simples, menos dependência no MVP.
Versões alinhadas ao Expo SDK 52.

## Rodar aqui (desenvolvimento)

```bash
npm install
npx expo start        # abre o QR code
npm test              # testes da lógica pura (busca) com o Node embutido
npm run typecheck     # tsc --noEmit (depois do npm install)
```

## Testar no aparelho (Expo Go)

1. Instale o app **Expo Go** no celular (Android ou iOS).
2. Rode `npx expo start` neste diretório, na mesma rede Wi-Fi do celular.
3. Escaneie o QR code com o Expo Go (Android) ou com a câmera (iOS).

## Gerar o APK de teste (EAS)

O perfil `preview` do `eas.json` já gera **APK instalável**
(`android.buildType: "apk"`, distribuição interna):

```bash
npm install -g eas-cli   # uma vez
eas login                # conta Expo do Andre
eas build -p android --profile preview
```

No fim, o EAS entrega um link para baixar e instalar o `.apk` no aparelho.

**Estado em 2026-12-31 (honesto):** o APK **ainda não foi gerado**. O ambiente
de construção não tem Java, Android SDK nem EAS CLI (`which java` vazio,
`ANDROID_HOME` vazio, `which eas` vazio), e build na nuvem exige login na
conta Expo do Andre — nenhum login, credencial ou gasto foi feito sem o sim
dele. Falta só: ele aprovar, rodar `eas login` com a conta dele e o comando
acima (ou autorizar a instalação do Android SDK para build local).

Pacote Android sugerido, **a confirmar**: `br.com.lexia.app` (em `app.json`).

## Dados das leis (offline)

O pacote vem do pipeline em `../data/` (manifest + leis em JSON, fonte
oficial Planalto). Para atualizar o app com pacote novo:

```bash
npm run atualizar-dados   # copia ../data/ para src/dados/leis.json
```

`src/dados/leis.json` entra no bundle, então o app lê tudo offline.
Pacote atual: versão `2026.12.31-1`, Constituição Federal + Código de Defesa
do Consumidor, 551 artigos.

## Estrutura

- `App.tsx` — entrada, navegação por abas, estado guardado no aparelho
- `src/tema/tokens.ts` — tokens Lexia (marinho tinta, marca-texto, vidro claro)
- `src/telas/` — Início, Leis, Estudar, Salvos, Leitor
- `src/componentes/` — barra de abas flutuante, spark, cartões, ícones em traço
- `src/logica/busca.ts` — busca sem acento (lógica pura, testada em `busca.test.ts`)
- `src/dados/` — tipos do pacote, `leis.json` do bundle, acesso aos dados
- `scripts/atualizar-dados.mjs` — importa pacote novo do pipeline

Visual: base clara, título forte com marca-texto, Inter em tudo e Source
Serif 4 só no texto oficial da lei, vidro claro só nos componentes
flutuantes, cores semânticas, sem emoji. Sem segredo nenhum no código
(`.gitignore` cobre `node_modules`, `.expo`, `dist`, `*.apk`, `.env`,
keystores e credenciais).
