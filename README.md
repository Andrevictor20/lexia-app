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
