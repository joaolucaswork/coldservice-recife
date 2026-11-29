import { useState, useEffect } from "react";
import { getPersonalizedContent } from "@/lib/dtr";
import { siteConfig, faqItems } from "@/lib/content";
import { getGoogleBusinessData } from "@/lib/google-business";
import { buildHomeMeta, buildSchemaGraph } from "@/lib/seo";
import SeoHead from "@/components/SeoHead";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBadges from "@/components/TrustBadges";
import Services from "@/components/Services";
import About from "@/components/About";
import Differentials from "@/components/Differentials";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import ServiceAreas from "@/components/ServiceAreas";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import AtendimentoModal from "@/components/AtendimentoModal";

export default function Home({ personalizedContent, keyword, googleData }) {
  const content = personalizedContent;
  const [isAtendimentoOpen, setIsAtendimentoOpen] = useState(false);
  const [isAtendimentoMinimized, setIsAtendimentoMinimized] = useState(false);
  const [userLocation, setUserLocation] = useState(null);

  // Ouvir evento para reabrir modal do widget flutuante
  useEffect(() => {
    const handleOpenAtendimento = () => {
      setIsAtendimentoOpen(true);
      setIsAtendimentoMinimized(false);
    };

    window.addEventListener("openAtendimento", handleOpenAtendimento);
    return () => window.removeEventListener("openAtendimento", handleOpenAtendimento);
  }, []);

  const meta = buildHomeMeta(keyword, content);
  const schemaGraph = buildSchemaGraph({
    googleData,
    faqs: faqItems,
    pageUrl: `${siteConfig.siteUrl}/`,
    pageTitle: meta.title,
    pageDescription: meta.description,
  });

  return (
    <>
      <SeoHead
        title={meta.title}
        description={meta.description}
        canonicalUrl={meta.canonicalUrl}
        robots={meta.robots}
        schemaGraph={schemaGraph}
      />

      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <Hero
            content={content}
            onOpenAtendimento={() => setIsAtendimentoOpen(true)}
            onLocationUpdate={setUserLocation}
            googleData={googleData}
          />
          <TrustBadges />
          <Services highlightedService={content.services?.highlightedService} />
          <About />
          <Differentials />
          <HowItWorks />
          <Testimonials googleData={googleData} />
          <FAQ />
          <ServiceAreas />
          <Contact />
        </main>
        <Footer googleData={googleData} />
        <WhatsAppFloat />

        {/* Modal de Atendimento Urgente */}
        <AtendimentoModal
          isOpen={isAtendimentoOpen}
          isMinimized={isAtendimentoMinimized}
          onClose={() => {
            setIsAtendimentoOpen(false);
            setIsAtendimentoMinimized(false);
          }}
          onMinimize={(minimized) => setIsAtendimentoMinimized(minimized)}
          whatsappNumber={siteConfig.whatsapp || "5581986804024"}
          initialLocation={userLocation}
        />
      </div>
    </>
  );
}

// Server-side props for DTR
export async function getServerSideProps({ query, res }) {
  const keyword = query.keyword || null;
  const personalizedContent = getPersonalizedContent(keyword);
  const googleData = await getGoogleBusinessData();

  // WHY: alivia chamadas ao Google e acelera TTFB das landings de Ads.
  // Seguro: depende só de query.keyword (páginas quase estáticas por keyword).
  res.setHeader(
    "Cache-Control",
    googleData.source === "google"
      ? "public, s-maxage=3600, stale-while-revalidate=86400"
      : "public, s-maxage=300, stale-while-revalidate=600"
  );

  return {
    props: {
      personalizedContent,
      keyword,
      googleData,
    },
  };
}
