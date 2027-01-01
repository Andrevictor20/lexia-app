# Boas práticas de IA do Vito na Lexia — estudo e mapa de aplicação

Etapa 11 do backend, 2027-01-01. Pedido do Andre: estudar o
repositório `Andrevictor20/vito` e trazer as boas práticas de IA/ADK
para a Lexia, sem transformar rotina/lei em agente e sem APK novo.

## Como o estudo foi feito e limites

- Leitura somente-leitura do Vito no commit
  `2716720e69bca02f2cfa4b6a031597965214dd01`, feita pelo coordenador
  da rodada; este documento registra a evidência por arquivo que ele
  levantou. Nada foi escrito no Vito.
- **Sem LICENSE na raiz do Vito**: por isso a adaptação é limpa, de
  princípios e comportamento observável — nenhum código, prompt ou
  texto foi copiado literalmente para a Lexia. Os nomes de arquivos
  do Vito abaixo são citação de evidência, não cópia.
- A Lexia não é um assistente geral: ela lê lei pública do pacote,
  cita artigo e, no máximo, pede a um provedor externo que explique
  os trechos enviados. Prática que só faz sentido com ferramentas,
  escrita ou múltiplos agentes ficou fora, com motivo no mapa.
- Sem gasto, sem chave real, sem provedor novo: o roteamento por
  esforço existe, mas todas as faixas seguem no modelo gratuito já
  provado (`auto/chat:free`) até o Andre decidir outra coisa.

## O que o Vito faz (evidência por arquivo)

| Prática no Vito | Evidência (arquivo no Vito) |
|---|---|
| ADK v2 como base de agentes | `backend/go.mod` |
| Topologia executivo + 6 especialistas | `agents_topology.go` |
| Esforço (quanto pensar/gastar) escolhido por intenção | `effort_router.go` |
| Pool de provedores/modelos com failover, cooldown de 2 min e timeouts | `routed_llm*.go` |
| Limite de ferramentas por turno (10, teto 16) | `tool_selector.go` |
| Guardrails antes/depois, confirmação humana (HITL) e marcação de dado não confiável (taint) | `guardrail_before_tool.go`, `guardrail_after_tool.go` |
| Verificador que confere a resposta contra a evidência | `verifier.go` |
| Fastpath determinístico com 0 tokens, limiar 0.88 e trava anti-falso-positivo | `fastpath/router.go` |
| Telemetria de provedor/modelo/esforço/fallback/tokens/latência, com redação | `agent_contracts.go`, `trace_buffer.go`, `byok/redact.go` |
| Erro classificado sem vazar segredo | `ai_error.go` |
| Evals em PT-BR, casos golden e métricas de custo/latência | `evals/metrics.go`, `golden_evals_test.go` |
| Rotinas com política de orçamento/janela/dado velho e resultado estruturado | `routines/routines2_policy.go`, `structured_result.go` |

## Mapa: prática do Vito → onde entrou na Lexia ou por que ficou fora

| Prática | Na Lexia | Onde |
|---|---|---|
| Esforço por intenção | **Entrou.** Pergunta classificada localmente em saudação, sem fonte, situação simples, análise, estudo, comparação ou escrita; esforço nenhum/baixo/médio/alto decide orçamento e se vale chamar o provedor. | `classificarPergunta` em `expo/src/logica/ia.ts` |
| Fastpath determinístico 0 tokens | **Entrou, adaptado.** Saudação, sem fonte, situação simples com trecho extrativo suficiente e pedido de escrita respondem local, sem chamada externa. O limiar 0.88 do Vito virou regra determinística + limiar de relevância da recuperação que já existia (`LIMIAR_RELEVANCIA`), porque aqui a "confiança" é haver artigo real no pacote, não score de modelo. | `responder`/`responderLocal` em `ia.ts`; Edge Function recusa esforço `nenhum` sem chamar o provedor |
| Pool com failover, cooldown 2 min, timeouts | **Entrou em parte.** Há um provedor só (freeai.com via Edge Function), então failover entre provedores ficou fora; o que entrou foi o cooldown de 2 min após falha com fallback local honesto, e timeout por faixa de esforço no app e na função. | `registrarFalhaProvedorIA`/`provedorEmCooldownIA` em `ia.ts`; `LIMITES_IA` em `supabase/functions/ia/index.ts` |
| Limite de ferramentas por turno (10, teto 16) | **Entrou traduzido.** A Lexia não tem ferramentas; o recurso limitado é fonte/contexto: orçamento de fontes e caracteres por esforço, com teto duro (6 fontes, 7.000 caracteres de contexto, 600 de pergunta) aplicado no app e de novo na Edge Function, mesmo se o cliente pedir mais. Corpo da requisição também tem teto (24.000 caracteres). | `ORCAMENTOS_IA`/`TETO_DURO_IA`/`montarFontesEnvio` em `ia.ts`; `LIMITES_IA`/`TETO_CORPO_CHARS` na função |
| Guardrails antes/depois | **Entrou.** Antes: pergunta minimizada no app e de novo na função (e-mail/CPF/telefone/segredo redigidos), só lei pública sai do aparelho. Depois: verificador da resposta externa além da citação — artigo citado solto também precisa estar nas fontes, alegação de escrita executada recusa, possível segredo recusa, tamanho absurdo recusa. | `minimizarPergunta`, `verificarRespostaExterna` em `ia.ts`; `redigir` na função |
| Confirmação humana (HITL) antes de escrita | **Entrou como política explícita.** A IA da Lexia não salva, apaga, agenda, envia nem altera nada; escrita só pelo toque/confirmação do usuário na tela da ação. Pedido imperativo de escrita recebe essa explicação no fastpath, e o prompt do provedor proíbe alegar ação executada. | `POLITICA_ESCRITA_IA`/`podeExecutarEscritaIA` em `ia.ts`; prompt versionado na função |
| Taint (dado não confiável marcado) | **Ficou fora como mecanismo; o risco é tratado de outro jeito.** A Lexia não executa instrução vinda de texto: fonte é lei pública do pacote com hash, pergunta é minimizada e a resposta só é aceita citada e verificada. Marcar taint sem ferramentas/escrita não mudaria decisão nenhuma. Se um dia houver ferramenta ou escrita assistida, taint + HITL voltam juntos. | — |
| Verificador contra evidência | **Entrou.** Já havia validação de citação em colchetes; agora o verificador cobre também artigo solto fora das fontes, escrita alegada e segredo. Resposta reprovada cai para o extrativo local com fonte real. | `verificarRespostaExterna` em `ia.ts` |
| Telemetria com redação | **Entrou sanitizada.** Intenção, esforço, modo (local/externa/fallback), latência, motivo do fallback, nº de fontes, tokens e custo quando o provedor devolve, modelo e versão do prompt. Sem pergunta, sem texto, sem dado pessoal: o sanitizador é lista branca e descarta campo fora do contrato. Custo desconhecido é `null`, nunca zero inventado. No app acompanha a resposta e um callback opcional; na função, loga o mesmo formato sanitizado. | `TelemetriaIA`/`sanitizarTelemetria` em `ia.ts`; `TelemetriaFuncaoIA` na função |
| Erro classificado sem vazar segredo | **Entrou.** Timeout, rede, limite do provedor, provedor indisponível, sem configuração, resposta inválida e cooldown viram código + mensagem segura; corpo e mensagem originais do provedor nunca são repassados nem logados. | `classificarErroIA` em `ia.ts`; `classificarErro` na função |
| Evals PT-BR golden + custo/latência | **Entrou.** Casos golden em português travam saudação, situação simples, análise, estudo/comparação, artigo inventado, escrita alegada, provedor fora/cooldown, telemetria sem dado pessoal e teto de fontes; latência e tokens/custo (quando devolvidos) vão na telemetria. | `expo/src/logica/ia-evals.test.ts`, `ia-funcao.test.ts` |
| Rotinas com orçamento/janela/dado velho | **Ficou fora.** A Lexia não tem rotina de IA agendada; a coleta de leis já é pipeline determinístico com hash/quarentena (etapas 1 e 5), e dado velho de lei se resolve republicando o pacote, não com agente. Orçamento por chamada entrou (acima); janela/dado velho de rotina não tem onde aplicar. | — |
| Topologia executivo + especialistas (ADK) | **Ficou fora.** Um spark que lê lei e cita artigo não ganha com 7 agentes: ganharia custo, latência e superfície de erro. A divisão que faz sentido aqui é determinística: recuperação local, classificação local, provedor só para explicar trecho quando análise/estudo/comparação justificam. | — |
| Roteamento de modelo | **Entrou a estrutura, sem gasto.** A Edge Function roteia modelo por esforço (`FREEAI_MODEL_BAIXO/MEDIO/ALTO`, com `FREEAI_MODEL` geral) e versiona o prompt (`lexia-ia-v2-2027-01-01`); sem configuração, todas as faixas usam o modelo gratuito já provado. Trocar faixa para modelo pago é decisão do Andre, fora desta rodada. | `modeloParaEsforco`/`PROMPT_VERSAO` na função |

## Contrato depois da etapa 11

- App → função: `POST {pergunta, contexto, intencao, esforco,
  fontes}` (app antigo sem intenção/esforço continua aceito: a função
  assume esforço médio e os tetos valem igual).
- Função → app: `{resposta, meta:{modelo, promptVersao,
  uso:{tokensEntrada, tokensSaida, custo}}}`; `resposta` continua no
  mesmo lugar, então o app não quebra. Erro vira `{erro, codigo}`
  classificado, sem detalhe do provedor.
- Situação simples não chama mais o provedor: quem respondia tudo
  fora agora responde local extrativo, e a folha continua dizendo o
  modo. Análise, estudo e comparação seguem chamando quando há
  endpoint publicado; sem endpoint, tudo segue local como antes.

## Limites honestos

- Classificação de intenção é regra local em português, não modelo:
  pergunta de análise escrita como situação simples responde local
  (com fonte), e pergunta simples com palavra de análise chama o
  provedor. Os evals golden travam os casos conhecidos; caso novo
  que errar vira caso golden novo.
- Cooldown é em memória no aparelho: fechar o app zera a pausa. É
  respiro contra martelar provedor fora do ar, não trava de cota —
  cota de verdade continua sendo a ressalva da etapa 10 (fechar a
  função antes de divulgar).
- Telemetria não é enviada para nenhum servidor nesta etapa: fica na
  resposta/callback do app e no log sanitizado da função. Coletar e
  agregar é decisão futura, com privacidade revisada.
- Nada disso foi provado contra o provedor real nesta rodada (sem
  gasto/chave): provado com fetch falso nos testes. A prova real
  continua dependendo de publicar a função com o segredo (etapa 10).
