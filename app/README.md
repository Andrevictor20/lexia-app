# Lexia — app web (prova navegável, offline)

HTML/CSS/JS puro, sem build e sem CDN. Consome `../data/dados.js`
(`window.LEXIA_DATA`) via `<script>`, então funciona em `file://` e offline:
abra `index.html` no navegador, ou sirva a pasta `app-mvp/` com qualquer
servidor estático e acesse `/app/`.

- Abas Início · Leis · Estudar · Salvos, leitor contínuo com sumário e prova
  de atualização, busca sem acento pousando no artigo exato (também
  "art 5"), salvos/continuidade/fila do dia em `localStorage`.
- Spark flutuante contextual sem chat: explica o que a IA fará, com cota
  ilustrativa e aviso de que a IA entra em sprint futura.
- Se o pacote de dados ainda não existir, mostra conteúdo de exemplo
  claramente marcado (sem texto de lei inventado).
- Artigo é identificado pela posição na lei, porque o número se repete
  (ex.: ADCT da Constituição reinicia a numeração).

O app de verdade para o aparelho é o Expo em `../expo/`.
