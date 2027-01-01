# Lexia — Sprint 0 (fundação)

App de leis brasileiras: legislação principal completa e offline,
busca pousando no artigo exato e prova de atualização (fonte oficial
+ data conferida). Criado pela light factory em 2026-12-31.

## Estrutura

- `expo/` — app **TypeScript + React Native + Expo** (decisão do
  Andre em 2026-12-31, substituindo Flutter). É o app de verdade:
  abas Início · Leis · Estudar · Salvos, leitor contínuo com
  sumário, busca sem acento, spark contextual sem chat. Ver
  `expo/README.md` para rodar, testar no Expo Go e gerar APK.
- `pipeline/` — coleta de leis na fonte oficial (Planalto) em
  Python stdlib: parse por artigo com hash, pacote versionado,
  quarentena em divergência. `python3 pipeline/coletar.py`.
- `data/` — pacote de leis gerado (`manifest.json`, `leis/*.json`,
  `dados.js` offline). Versão atual no manifest.
- `app/` — app web funcional (HTML/CSS/JS puro, offline via
  `data/dados.js`), prova navegável da fundação.
- `tests/` — testes do pipeline (`python3 -m unittest discover -s tests`).

## APK de teste

Build na nuvem do Expo (exige login na conta do dono do projeto):

```bash
cd expo
npm install
npx eas login
npx eas build -p android --profile preview
```

O perfil `preview` em `expo/eas.json` gera APK instalável
(`android.buildType: "apk"`). Pacote Android sugerido em
`expo/app.json`: `br.com.lexia.app` (a confirmar).

## Limites desta sprint

Sem IA funcional, sem Pix, sem modo estudo completo. O spark abre
folha contextual honesta avisando que a IA entra em sprint futura.

## Atualização automática do pacote (0.2.1)

O app confere ao abrir o manifest publicado neste repo em
`data/manifest.json` (endereço fixo via raw.githubusercontent.com),
baixa só `data/leis/<id>.json` das leis cujo hash mudou, valida o
hash de cada artigo e da lei e aplica atomicamente, mostrando no
Diário da lei o antes/depois. Sem rede, segue offline com o pacote
do bundle. Publicar pacote novo = rodar `python3 pipeline/coletar.py`
e commitar `data/` (o `diff.json` sai junto). Para outra hospedagem
estática, `python3 pipeline/publicar.py --saida dist-pacote` prepara
a pasta; a URL no app é `URL_PACOTE_REMOTO` em
`expo/src/dados/atualizacaoApp.ts`.

Ícones PNG não vão no snapshot (limite de arquivo binário da
ferramenta de push): regenere com `python3 expo/scripts/gerar-icone.py`.

Nota de sincronização (2027-01-01): `data/dados.js` e
`expo/src/dados/leis.json` são gerados e grandes demais para o push
pela ferramenta (HTTP 413); regenere com `python3 pipeline/coletar.py`
e `cd expo && npm run atualizar-dados`. O pacote que o app consome
para atualização é `data/manifest.json` + `data/leis/*.json`, esses
sim publicados e versionados.
