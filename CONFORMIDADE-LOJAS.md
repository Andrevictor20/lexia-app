# Conformidade App Store e Play Store — Lexia (auditoria 0.5.0, correções 0.5.1, 2027-01-01)

Auditoria contra fontes oficiais atuais. **Isto não promete
aprovação**: quem decide é a revisão de cada loja, sobre a conta, o
binário e os metadados submetidos. Estados: ✅ feito no app ·
🟡 parcial/no app sem a parte externa · ⏳ depende do Andre
(conta de desenvolvedor, domínio, política publicada, decisão).

Fontes oficiais consultadas (2027-01-01):
- Apple, App Review Guidelines (atualização de 16/10/2026) e notícias
  oficiais: https://developer.apple.com/app-store/review/ ·
  https://developer.apple.com/news?id=92th7e5i ·
  https://developer.apple.com/news/?id=ey6d8onl (5.1.2(i): divulgar
  compartilhamento com IA terceira e obter permissão explícita) ·
  https://developer.apple.com/support/upcoming-requirements/requirement-20200630a
  (Sign in with Apple, diretriz 4.8)
- Google Play, User Data (inclui exclusão de conta e IA terceira):
  https://support.google.com/googleplay/android-developer/answer/10144311?hl=en-GB
- Google Play, anúncio de políticas 15/07/2026 (target API até
  31/08/2026, IA terceira, classificação de conteúdo):
  https://support.google.com/googleplay/android-developer/answer/17134731?hl=en-GB
- Google Play, IA generativa e denúncia:
  https://support.google.com/googleplay/android-developer/answer/14016515

| Item | Regra | Estado | Evidência / o que falta |
|---|---|---|---|
| Exclusão de conta no app | Apple 5.1.1(v); Play User Data | 🟡 | 0.5.1: `ContaClerk.tsx` apaga primeiro a linha `sincronizacao` do Supabase (`apagarSincronizacao`, DELETE conferido pela linha devolvida) e só depois chama `user.delete()` do Clerk; se o sync falhar, a conta NÃO é excluída e o texto diz isso. Schema pronto em `supabase/schema.sql` (policy/grant DELETE só da própria linha) — **falta aplicar no painel do Supabase** (SQL Editor do projeto lexia; sem painel/chave de serviço o app não aplica) e provar no aparelho com conta real |
| Exclusão fora do app (web) | Play: caminho web + link no Data safety | ⏳ | Depende de domínio/página publicada do Andre; sem isso a Play bloqueia |
| Login social com alternativa | Apple 4.8: login de terceiro pede alternativa equivalente (Sign in with Apple) | 🟡 | Google + código por e-mail já são alternativa sem rede social; Sign in with Apple entra no build iOS (depende de conta Apple Developer e credenciais) |
| Privacidade no app | Apple 5.1.1(i); Play User Data | ✅ | `Conformidade.tsx`: folha Privacidade e termos no login e no Plano, coleta/IA/permissões em linguagem simples, sem link falso |
| Política publicada + URLs | Lojas pedem URL de privacidade (e suporte) | ⏳ | Depende de domínio do Andre; texto pronto no app para publicar igual |
| Coleta declarada (Data safety / App Privacy) | Play Data safety; Apple privacy details | 🟡 | Inventário abaixo pronto para preencher; formulário só existe na conta de desenvolvedor (⏳). Deve bater com SDKs: Clerk, Supabase, provedor de IA |
| Permissões mínimas | Play User Data; Apple 5.1.1 | ✅ | Manifest só `INTERNET`; removidas armazenamento/alerta/vibração; `blockedPermissions` no app.json |
| Aviso jurídico | Conteúdo jurídico não é aconselhamento | ✅ | Login, Plano, spark e folha de privacidade: "informação de estudo, não aconselhamento jurídico", com Defensoria como caminho |
| IA generativa: consentimento | Apple 5.1.2(i); Play User Data (IA terceira) | ✅ | Spark pede permissão explícita antes do primeiro envio externo; sem permissão responde só no aparelho; pergunta minimizada sem e-mail/documento/telefone/segredo. 0.5.1: controle Revogar/Permitir em Plano > Privacidade e seus dados e na folha de privacidade (`ControleConsentimentoIA`); o spark relê a decisão ao abrir, então revogar vale já na próxima pergunta |
| IA generativa: denúncia/moderação | Play AI-generated content; Apple 1.2 | 🟡 | Botão Denunciar na resposta (ReactionBar) registra a denúncia; falta canal de revisão/operação (quem lê e age) — decisão/processo do Andre |
| Acessibilidade | HIG/Material; alvos 48dp, rótulos, reduced-motion | 🟡 | Alvos principais ≥48dp, rótulos/estados, live region, reduced-motion; falta auditoria com leitor de tela no aparelho e fonte ampliada |
| Target API Android | Play: API 36 desde 31/08/2026 | ⏳ | App em Expo 52/RN 0.76 (target 34): **não sobe na Play hoje**. Exige upgrade de SDK (Expo novo) — decisão/rodada própria; também destrava predictive back |
| Assinatura e ícones | Play App Signing/AAB; Apple certificados | ⏳ | APK de teste é debug; loja pede AAB assinado com chave de upload e conta; ícone § já existe |
| Metadados/capturas | Ficha das lojas, classificação etária (IARC/idade Apple) | 🟡 | Capturas 412x915 por versão existem; ficha, descrição, classificação e conta de demonstração dependem da conta de desenvolvedor |
| Compras / Pix fora da loja | Apple 3.1.1; Play Billing: bem digital usa compra da loja | ✅ | 0.5.0 removeu "Pagar com Pix" e a 0.5.1 trocou a sugestão do spark no Plano ("Como o Pix vai funcionar?" → "Como vai funcionar a compra do Plus?"): Plus é vitrine "ainda não está à venda", texto diz que bem digital na loja usa o sistema da loja. Modelo final (IAP/Play Billing) é decisão do Andre |
| Conta opcional / sem login forçado | Apple 5.1.1; Play | ✅ | "Continuar sem conta" visível e tudo liberado sem conta |
| Teste fechado Play (conta pessoal nova) | 12 testadores por 14 dias | ⏳ | Depende de conta Play e testadores reais |

## Inventário de dados para Data safety / App Privacy

- Conta (opcional): e-mail/nome via Clerk (Google ou código);
  sincronização de salvos/lidos/revisões/estudo no Supabase.
- IA externa (só com permissão): pergunta minimizada + trechos de
  lei pública ao provedor configurado; sem identificadores.
- No aparelho: salvos, lidos, grifos, notas, estudo, denúncias de
  resposta de IA, consentimento de IA.
- Não coleta: localização, contatos, câmera, microfone, arquivos,
  identificador de publicidade. Sem anúncios, sem rastreamento.
