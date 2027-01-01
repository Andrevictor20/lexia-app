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
