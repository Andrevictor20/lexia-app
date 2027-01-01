# Pipeline de leis — Lexia

Coleta o texto compilado no Planalto (fonte oficial), quebra por artigo e
gera o pacote versionado em `../data/`. Python 3, só biblioteca padrão.

```bash
python3 pipeline/coletar.py            # coleta tudo e imprime o resumo
python3 pipeline/coletar.py --only cdc # só uma lei
python3 -m unittest discover -s tests -v
```

## Formato do pacote (`data/`)

- `manifest.json` — `{versao, gerado_em, fonte, leis: [{id, titulo,
  apelido, fonte_url, conferido_em, artigos (contagem), hash, arquivo}]}`
- `leis/<id>.json` — `{id, titulo, apelido, fonte_url, conferido_em,
  artigos: [{numero, rotulo, capitulo, texto, hash}]}`
- `dados.js` — `window.LEXIA_DATA = {manifest, leis: {<id>: <conteúdo>}}`
  para o app abrir offline via `file://`, sem `fetch`.

Detalhes que o app pode assumir:

- `numero` é curto e sem ordinal: `"5"`, `"10"`, `"103-A"`. O ordinal vai
  no `rotulo`: `"Art. 5º"`, `"Art. 10"`.
- `texto` é o caput (sem o prefixo "Art. N") + parágrafos/incisos,
  separados por linha em branco (`\n\n`).
- `capitulo` junta título/capítulo/seção vigentes com ` · `, ou `null`.
- Na Constituição, os artigos do ADCT vêm depois do corpo principal com a
  numeração reiniciando (Art. 1º do ADCT ≠ Art. 1º do corpo); eles se
  distinguem pelo `capitulo` =
  `"Ato das Disposições Constitucionais Transitórias (ADCT)"`.
- `hash` de cada artigo é o SHA-256 do texto normalizado; o `hash` da lei
  no manifest é o SHA-256 da lista de hashes dos artigos.
- Redação revogada (riscada no HTML oficial) não entra no pacote.

## Quarentena

Se uma lei voltar quebrada/divergente (sem artigos, abaixo do mínimo
esperado, queda > 20% vs. pacote anterior, erro de rede), o pipeline
**não** sobrescreve o pacote bom: grava o motivo em
`data/quarentena/<timestamp>-<id>.json`, mantém manifest/leis/dados.js
intactos e sai com código 1.

## Nota de coleta

O Planalto derruba a conexão para User-Agent fora do padrão de navegador
(verificado em 2026-12-31). O pipeline usa o prefixo de compatibilidade
`Mozilla/5.0 (compatible; LexiaPipeline/0.1; ...)` identificando-se
honestamente, com timeout de 30s e até 3 tentativas.
