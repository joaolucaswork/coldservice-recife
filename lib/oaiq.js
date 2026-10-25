/**
 * Tracking do pixel OpenAI Ads (oaiq)
 * Dispara conversão quando o cliente clica em
 * "Chamar Técnico Agora" (botão WhatsApp) ou em qualquer botão de ligação (tel:).
 *
 * - `lead_created` (standard, type customer_action): serve como goal de
 *   campanha conversion-optimized e para relatório de Conversions.
 * - `custom` + custom_event_name "ligacao-telefone": mantém o evento
 *   custom pedido originalmente.
 */

/**
 * Dispara um evento standard lead_created.
 * @param {string} source - Origem do clique (ex: "tel", "whatsapp") — só para log.
 */
export function trackLeadCreated(source = "unknown") {
  try {
    if (typeof window !== "undefined" && typeof window.oaiq === "function") {
      console.debug(`[oaiq] measure lead_created (source=${source})`);
      window.oaiq("measure", "lead_created", {
        type: "customer_action",
      });
    } else {
      console.warn(
        `[oaiq] pixel não pronto (window.oaiq ausente), lead_created perdido (source=${source})`
      );
    }
  } catch (e) {
    console.warn("[oaiq] falha ao disparar lead_created:", e);
  }
}

/**
 * Dispara um evento customizado no oaiq de forma segura (sem quebrar se o pixel ainda não carregou).
 * @param {string} eventName - Nome do evento customizado (ex: "ligacao-telefone")
 * @param {string} source - Origem do clique (ex: "tel", "whatsapp") — só para log.
 */
export function trackOaiqCustom(eventName, source = "unknown") {
  try {
    if (typeof window !== "undefined" && typeof window.oaiq === "function") {
      console.debug(`[oaiq] measure custom "${eventName}" (source=${source})`);
      window.oaiq(
        "measure",
        "custom",
        { type: "custom" },
        { custom_event_name: eventName }
      );
    } else {
      console.warn(
        `[oaiq] pixel não pronto (window.oaiq ausente), custom "${eventName}" perdido (source=${source})`
      );
    }
  } catch (e) {
    console.warn("[oaiq] falha ao disparar conversão:", e);
  }
}

/**
 * Conversão usada tanto no clique do WhatsApp
 * ("Chamar Técnico Agora") quanto no clique de ligação.
 * Dispara lead_created (standard) + custom "ligacao-telefone".
 * @param {string} source - "tel" | "whatsapp" | "whatsapp-modal" — só para log.
 */
export function trackLigacaoTelefone(source = "unknown") {
  trackLeadCreated(source);
  trackOaiqCustom("ligacao-telefone", source);
}
