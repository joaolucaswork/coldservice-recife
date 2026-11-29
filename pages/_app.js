import "@/styles/globals.css";
import { useEffect } from "react";
import { Archivo_Black, DM_Sans, JetBrains_Mono } from "next/font/google";
import { trackLigacaoTelefone } from "@/lib/oaiq";

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-archivo-black",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-dm-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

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

  return (
    <div className={`${archivoBlack.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
      <Component {...pageProps} />
    </div>
  );
}
