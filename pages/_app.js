import "@/styles/globals.css";
import { useEffect } from "react";
import { trackLigacaoTelefone } from "@/lib/oaiq";

export default function App({ Component, pageProps }) {
  // Delegação global: dispara conversão oaiq em cliques de WhatsApp (wa.me) e ligação (tel:)
  // Cobre Hero ("Chamar Técnico Agora"), Header, HowItWorks, Contact, Footer,
  // ServiceAreas, WhatsAppFloat e qualquer link futuro.
  useEffect(() => {
    const handleClick = (e) => {
      const anchor = e.target?.closest?.('a[href^="tel:"], a[href*="wa.me"]');
      if (anchor) {
        const href = anchor.getAttribute("href") || "";
        const source = href.startsWith("tel:") ? "tel" : "whatsapp";
        trackLigacaoTelefone(source);
      }
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return <Component {...pageProps} />;
}
