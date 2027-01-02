# Auditoria UX para usuário leigo — 2027-01-02

Pedido do Andre: ajustar UX/UI para leigo em geral, experiência
fluida; após o login a intro carregava de novo — entrada diferente,
com sentido, sem repetir a abertura.

## Entrada pós-login (corrigido)
- Abertura da marca (§ + Lexia) só no arranque a frio.
- Saiu da tela de login para o app: boas-vindas curta clara
  ("Pronto, você entrou.") com continuidade para o Início, ~1s,
  pulável ao toque, reduced-motion em fade.
- Volta do Google com app reiniciado: marca "login em andamento"
  no aparelho faz cair nas boas-vindas, não na abertura.
- Regra pura testada em `expo/src/logica/entrada.test.ts`
  (decidirTransicao); prova em vídeo `ux-leigo-entrada.mp4`
  (abertura → login → retorno logado → boas-vindas → Início,
  sessão simulada local; login real só no aparelho).

## Linguagem simples, tela a tela (corrigido)
- Início: "offline" → "sem internet"; "no pacote" → "nas leis do app".
- Leis: "No pacote" → "Todas as leis"; "Ver as leis do pacote" →
  "Ver as leis que já tem"; área futura sem "atualização do pacote".
- Leitor: "Fim do texto no pacote" → "Fim desta lei".
- Salvos: "offline" → "sem internet" nos três textos.
- Estudar: "atualizar o pacote" → "quando a lei muda".
- Perfil: "Conta e sincronização" → "Sua conta"; "sessão" → "conta";
  "Banco de questões · offline" → "Questões para estudar · sem internet";
  "Código de sincronização" → "Código para passar seus dados".
- Conta/login: recados sem "sincronizar" ("Pronto: seus dados estão
  guardados na sua conta."); botão "Guardar na minha conta".
- Privacidade: sem "Supabase"/"sincronização"/"pacote" no texto
  para o usuário.
- Plano: "Legislação offline" → "Leis sem internet".
- Baixar questões: "Baixar para usar sem internet".

## Menos passos (corrigido)
- Entrou, os dados sobem/descem sozinhos uma vez: acabou o
  "Toque em sincronizar para ligar os dados" depois do login.

## Ainda nomeado, não mexido nesta parte
- "Sessão de hoje" no Estudar é sessão de estudo, termo do
  domínio; mantido.
- Siglas de lei (CDC, CLT) aparecem ao lado da situação em
  linguagem comum; mantidas como referência.
- "Plus" continua nome do plano pago.
