# Atribuições de terceiros — Lexia

## affectUI (MIT)

Componentes gratuitos do affectUI (https://www.affectui.com), licença
MIT, adaptados para React Native nos tokens e springs da Lexia — o
código web original exige React 19/DOM, então aqui ficam a anatomia e
os princípios, sem copiar o código-fonte:

- **Button** → `BotaoAffect` em `expo/src/componentes/affect.tsx`
  (usado nos estados vazios).
- **Text Field** → `CampoTextoAffect` no mesmo arquivo (busca dos
  Salvos, com limpar e anel de foco).
- **Reaction Bar** → `BarraReacaoAffect` no mesmo arquivo (Útil /
  Não ajudou / Denunciar sob a resposta da IA no spark).
- **OTP Input** → `expo/src/componentes/OtpCodigo.tsx` (código por
  e-mail no login).
- **Segmented Control** → `Segmentos` em
  `expo/src/componentes/comuns.tsx` (pílula que desliza).

Itens pagos do affectUI (fluxo mobile, Cited Answer) **não** foram
usados nem copiados: entraram só como princípio nomeado (folha que
muda de passo; fonte citada que acende antes de abrir), implementado
do zero.

Licença MIT: uso, cópia, modificação e distribuição permitidos com
manutenção do aviso de copyright e da permissão. Copyright dos
componentes originais: affectUI e seus contribuidores.

## Questões reais de prova oficial (2027-01-02)

31 questões reais do Cebraspe, PGE/PR 2024 (Procurador do Estado,
prova objetiva de 17/11/2024), em
`expo/src/dados/questoes-reais.ts`, cada uma com fonte citada na
tela e gabarito definitivo oficial. Caderno e gabarito:
https://cdn.cebraspe.org.br/concursos/PGE_PR_24_PROCURADOR/arquivos/007_PGEPR_001_01.PDF
e
https://cdn.cebraspe.org.br/concursos/PGE_PR_24_PROCURADOR/arquivos/GAB_DEFINITIVO_007_PGEPR_001_01.PDF
(SHA-256 na coleta: caderno `faa28f8f…a3`, gabarito `c57bd619…f5`;
questões anuladas ficaram fora).

Uso/licença, nomeado sem exagero: questão de concurso público com
fonte citada, pela tese do ato oficial fora da proteção autoral
(Lei 9.610/1998, art. 8º, IV). Nenhuma licença da banca foi
concedida nem é alegada aqui; o uso comercial em app com plano
pago pede confirmação de advogado antes do lançamento pago. O
enunciado e as alternativas são os da prova; o comentário
("porque") é da Lexia, ligado ao artigo do pacote.
