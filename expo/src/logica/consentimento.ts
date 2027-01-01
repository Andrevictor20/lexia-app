// Consentimento de IA externa (0.5.1, Apple 5.1.2(i) / Play User
// Data): a decisão mora no aparelho e pode ser revogada ou permitida
// a qualquer momento em Plano > Privacidade e na folha de
// privacidade. Revogar grava "so-aparelho" (não apaga a chave): assim
// o spark não volta a pedir permissão a cada pergunta, ele só
// responde local. O spark relê esta chave toda vez que abre, então a
// mudança vale já na próxima abertura, sem reiniciar o app.
export type ConsentimentoIA = "permitiu" | "so-aparelho";

export const CHAVE_CONSENTIMENTO_IA = "lexia:consentimento-ia";

export function interpretarConsentimento(
  valor: string | null | undefined,
): ConsentimentoIA | null {
  return valor === "permitiu" || valor === "so-aparelho" ? valor : null;
}

// Só "permitiu" autoriza envio a provedor terceiro. Sem decisão
// (null) ou revogado ("so-aparelho"), nada sai do aparelho.
export function podeEnviarExterna(
  consentimento: ConsentimentoIA | null,
): boolean {
  return consentimento === "permitiu";
}

// O spark só pede permissão quando há endpoint externo configurado e
// ainda não existe decisão gravada.
export function precisaPedirConsentimento(
  consentimento: ConsentimentoIA | null,
  temEndpointExterno: boolean,
): boolean {
  return temEndpointExterno && consentimento === null;
}

export function rotuloConsentimento(
  consentimento: ConsentimentoIA | null,
): string {
  if (consentimento === "permitiu") {
    return "Permitido: perguntas de análise podem ir à IA externa, minimizadas e com fonte.";
  }
  if (consentimento === "so-aparelho") {
    return "Revogado: a IA responde só neste aparelho, a partir do texto da lei.";
  }
  return "Ainda não decidido: a Lexia pergunta antes do primeiro envio à IA externa.";
}

export interface ArmazenamentoConsentimento {
  getItem(chave: string): Promise<string | null>;
  setItem(chave: string, valor: string): Promise<void>;
}

export async function lerConsentimento(
  armazenamento: ArmazenamentoConsentimento,
): Promise<ConsentimentoIA | null> {
  try {
    return interpretarConsentimento(
      await armazenamento.getItem(CHAVE_CONSENTIMENTO_IA),
    );
  } catch {
    return null;
  }
}

export async function gravarConsentimento(
  armazenamento: ArmazenamentoConsentimento,
  consentimento: ConsentimentoIA,
): Promise<boolean> {
  try {
    await armazenamento.setItem(CHAVE_CONSENTIMENTO_IA, consentimento);
    return true;
  } catch {
    return false;
  }
}
