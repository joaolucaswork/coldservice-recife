/**
 * Tracking do pixel OpenAI Ads (oaiq)
 * Dispara conversão customizada quando o cliente clica em
 * "Chamar Técnico Agora" (botão WhatsApp) ou em qualquer botão de ligação (tel:).
 */

/**
 * Dispara um evento customizado no oaiq de forma segura (sem quebrar se o pixel ainda não carregou).
 * @param {string} eventName - Nome do evento customizado (ex: "ligacao-telefone")
 */
export function trackOaiqCustom(eventName) {
  try {
    if (typeof window !== "undefined" && typeof window.oaiq === "function") {
      window.oaiq(
        "measure",
        "custom",
        { type: "custom" },
        { custom_event_name: eventName }
      );
    }
  } catch (e) {
    // Silencioso: tracking nunca deve quebrar a navegação
    if (process.env.NODE_ENV === "development") {
      console.warn("[oaiq] falha ao disparar conversão:", e);
    }
  }
}

/**
 * Conversão pedida: usada tanto no clique do WhatsApp
 * ("Chamar Técnico Agora") quanto no clique de ligação.
 * Mantém o custom_event_name exato enviado: "ligacao-telefone".
 */
export function trackLigacaoTelefone() {
  trackOaiqCustom("ligacao-telefone");
}
