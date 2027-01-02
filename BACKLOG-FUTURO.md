# Lexia — backlog futuro

Itens registrados a pedido do Andre em 2027-01-02, depois de revisar o repositório e constatar o que o backend atual cobre e o que ainda não existe como backend de produção. Nada aqui está implementado; é lista para o futuro do projeto, com ordem sugerida e dependências.

Estado atual, para referência: app Expo, pipeline de coleta das leis do Planalto, pacote de leis, Edge Function de IA no Supabase, esquema do banco, login Clerk em desenvolvimento, sincronização no Supabase e coleta agendada no GitHub Actions.

## Ordem sugerida

### 1. Domínio com privacidade e exclusão publicadas
- Página pública de política de privacidade e página de exclusão de conta no domínio do projeto.
- Depende de: escolha e registro do domínio pelo Andre.
- Destrava: Clerk de produção, formulários das lojas e submissão.

### 2. Clerk de produção com domínio e credenciais próprias
- Instância production do Clerk, Google com credenciais próprias e domínio verificado.
- Depende de: item 1.
- Destrava: login de produção sem depender das chaves de desenvolvimento.

### 3. Conta de desenvolvedor nas lojas
- Apple Developer Program e Google Play Console, com custos anuais próprios.
- Depende de: decisão e pagamento do Andre.
- Destrava: Sign in with Apple, compra dentro do app e submissão.

### 4. Sign in with Apple
- Obrigatório na App Store quando há login social de terceiros.
- Depende de: itens 2 e 3.

### 5. Formulários das lojas
- Privacidade e segurança de dados, classificação etária, metadados, capturas e revisão.
- Depende de: itens 1, 3 e 4.

### 6. Compra dentro do app pelas lojas
- Assinatura Plus pelo sistema de compra da App Store e da Play Store; Pix não serve para bem digital dentro da loja.
- Depende de: itens 3 e 5, e da decisão final de separação Free/Plus.

### 7. Operação de denúncias
- Fila de denúncias de respostas da IA, triagem, ação e registro, com responsável definido.
- Depende de: volume real de usuários; pode começar simples, com painel mínimo.

### 8. Painel administrativo
- Visão de usuários, denúncias, uso de IA, pacote de leis e saúde da coleta.
- Depende de: itens 2 e 7; faz sentido quando houver operação real para acompanhar.

### 9. Servidor próprio, quando fizer sentido
- Só migrar de Supabase/Clerk/GitHub Actions se custo, limite ou controle justificarem.
- Depende de: escala e custo medidos; hoje a arquitetura atual é suficiente e barata para a fase.
