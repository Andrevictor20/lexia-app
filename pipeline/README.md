# Pipeline de leis — Lexia

Coleta o texto compilado no Planalto (fonte oficial), quebra por artigo e
gera o pacote versionado em `../data/`. Python 3, só biblioteca padrão.

```bash
python3 pipeline/coletar.py            # coleta tudo e imprime o resumo
python3 pipeline/coletar.py --only cdc # só uma lei
python3 -m unittest discover -s tests -v
node expo/scripts/atualizar-dados.mjs  # copia o pacote p/ o app (leis.json)
```

## Leis do pacote (27 leis, 9.324 artigos na coleta de 2027-01-01)

| Sigla | Lei | Categoria | Artigos |
|---|---|---|---:|
| CF | Constituição Federal | Constitucional | 421 |
| CDC | Código de Defesa do Consumidor | Consumidor | 130 |
| CLT | Consolidação das Leis do Trabalho | Trabalho | 1.027 |
| CC | Código Civil | Civil | 2.083 |
| LINDB | Lei de Introdução às Normas do Direito Brasileiro | Civil | 30 |
| CP | Código Penal | Penal | 423 |
| LEP | Lei de Execução Penal | Penal | 219 |
| LD | Lei de Drogas | Penal | 99 |
| CPC | Código de Processo Civil | Processo | 1.073 |
| CPP | Código de Processo Penal | Processo | 846 |
| JEC | Lei dos Juizados Especiais | Processo | 99 |
| CTN | Código Tributário Nacional | Tributário | 229 |
| ECA | Estatuto da Criança e do Adolescente | Infância | 327 |
| CTB | Código de Trânsito Brasileiro | Administrativo | 392 |
| LIC | Lei de Licitações e Contratos Administrativos | Administrativo | 208 |
| LPA | Lei do Processo Administrativo Federal | Administrativo | 80 |
| LIA | Lei de Improbidade Administrativa | Administrativo | 31 |
| LRF | Lei de Recuperação Judicial e Falências | Empresarial | 260 |
| LSA | Lei das Sociedades por Ações | Empresarial | 305 |
| LPI | Lei da Propriedade Industrial | Empresarial | 247 |
| LDA | Lei de Direitos Autorais | Empresarial | 122 |
| LMP | Lei Maria da Penha | Social | 57 |
| EI | Estatuto da Pessoa Idosa | Social | 119 |
| LBI | Lei Brasileira de Inclusão da Pessoa com Deficiência | Social | 132 |
| LDB | Lei de Diretrizes e Bases da Educação Nacional | Social | 119 |
| SUS | Lei Orgânica da Saúde (SUS) | Social | 90 |
| LBPS | Lei de Benefícios da Previdência Social | Social | 156 |

Categorias (contrato com o app): Constitucional, Consumidor, Trabalho,
Civil, Penal, Processo, Tributário, Infância, Administrativo,
Empresarial, Social. A Lei Maria da Penha fica em Social (proteção à
mulher), não em Penal. O cadastro completo (id, título oficial, URL da
fonte, mínimo esperado ≈ 85% da contagem) fica em `LEIS` no
`coletar.py`. Contagens acima são da coleta real; lei nova entra
cadastrando em `LEIS` e rodando a coleta.

## Formato do pacote (`data/`)

- `manifest.json` — `{versao, gerado_em, fonte, leis: [{id, titulo,
  apelido, sigla, categoria, fonte_url, conferido_em, artigos
  (contagem), hash, arquivo}]}`
- `leis/<id>.json` — `{id, titulo, apelido, sigla, categoria,
  fonte_url, conferido_em, artigos: [{numero, rotulo, capitulo, texto,
  hash}]}`
- `dados.js` — `window.LEXIA_DATA = {manifest, leis: {<id>: <conteúdo>}}`
  para o app abrir offline via `file://`, sem `fetch`.
- `../expo/src/dados/leis.json` — mesmo pacote em JSON compacto
  (8,2 MB na 0.2.0), gerado por `expo/scripts/atualizar-dados.mjs`.

Detalhes que o app pode assumir:

- `numero` é curto e sem ordinal nem ponto de milhar: `"5"`, `"10"`,
  `"103-A"`, `"359-M-A"`, `"1000"`. O `rotulo` traz a forma de leitura:
  `"Art. 5º"`, `"Art. 10"`, `"Art. 1.000"`.
- `texto` é o caput (sem o prefixo "Art. N") + parágrafos/incisos,
  separados por linha em branco (`\n\n`).
- `capitulo` junta título/capítulo/seção vigentes com ` · `, ou `null`.
- Na Constituição, os artigos do ADCT vêm depois do corpo principal com a
  numeração reiniciando (Art. 1º do ADCT ≠ Art. 1º do corpo); eles se
  distinguem pelo `capitulo` =
  `"Ato das Disposições Constitucionais Transitórias (ADCT)"`. Na CLT, os
  arts. 1º–2º do decreto-lei que aprovou a Consolidação vêm antes do
  texto da CLT (capitulo `null`); a numeração reinicia no Título I.
- Artigos citados dentro de alteração legislativa (ex.: arts. 337-E a
  337-P do CP dentro da Lei de Licitações, art. 1.783-A do CC dentro da
  LBI) aparecem na sequência da lei que os criou, como no texto oficial.
- `hash` de cada artigo é o SHA-256 do texto normalizado; o `hash` da lei
  no manifest é o SHA-256 da lista de hashes dos artigos.
- Redação revogada não entra no pacote: o Planalto risca o texto antigo
  com `<strike>`/`<s>` ou `style="text-decoration:line-through"`, e o
  extrator ignora os três jeitos (senão a redação antiga duplica o
  artigo ao lado da nova).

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
honestamente, com timeout de 30s e até 3 tentativas. Algumas páginas
vêm em UTF-16 com BOM (Lei Maria da Penha) e outras em windows-1252 sem
charset; o decoder trata os dois casos.
