import { useState, useEffect } from "react";
import Head from "next/head";
import { getPersonalizedContent } from "@/lib/dtr";
import { siteConfig } from "@/lib/content";
import { getGoogleBusinessData } from "@/lib/google-business";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBadges from "@/components/TrustBadges";
import Services from "@/components/Services";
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

    window.addEventListener('openAtendimento', handleOpenAtendimento);
    return () => window.removeEventListener('openAtendimento', handleOpenAtendimento);
  }, []);

  // Build canonical URL
  const canonicalUrl = keyword
    ? `${siteConfig.siteUrl}/?keyword=${keyword}`
    : siteConfig.siteUrl;

  // Structured data for LocalBusiness
  // WHY: endereço/coordenadas/hasMap/sameAs reais + aggregateRating dinâmico (só se válido).
  const hasValidRating =
    googleData &&
    typeof googleData.rating === "number" &&
    googleData.rating > 0 &&
    typeof googleData.totalReviews === "number" &&
    googleData.totalReviews > 0;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.businessName,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    url: siteConfig.siteUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rua José Izídio da Silva, 202 - Alto Santo Antônio",
      addressLocality: "Camaragibe",
      addressRegion: "PE",
      postalCode: "54762-750",
      addressCountry: "BR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    hasMap: googleData?.url ?? siteConfig.googleMapsUrl,
    sameAs: [googleData?.url ?? siteConfig.googleMapsUrl],
    openingHours: "Mo-Sa 08:00-18:00",
    ...(hasValidRating
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: googleData.rating,
            reviewCount: googleData.totalReviews,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
    priceRange: "$$",
    areaServed: [
      "Recife",
      "Camaragibe",
      "Olinda",
      "Jaboatão dos Guararapes",
      "São Lourenço da Mata",
      "Abreu e Lima",
    ],
    serviceArea: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: siteConfig.geo.latitude,
        longitude: siteConfig.geo.longitude,
      },
      geoRadius: "50000",
    },
  };

  return (
    <>
      <Head>
        <title>{content.hero.headline} | {siteConfig.businessName}</title>
        <meta
          name="description"
          content={`${content.hero.subheadline}. Conserto de geladeira, máquina de lavar, cervejeira, expositor e balcão frio em Recife com atendimento rápido, técnicos especializados e garantia de serviço. Ligue agora: ${siteConfig.phone}`}
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />

        {/* Canonical URL */}
        <link rel="canonical" href={canonicalUrl} />

        {/* Open Graph */}
        <meta property="og:title" content={`${content.hero.headline} | ${siteConfig.businessName}`} />
        <meta property="og:description" content={content.hero.subheadline} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:site_name" content={siteConfig.businessName} />
        <meta property="og:image" content={`${siteConfig.siteUrl}/logo.png`} />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={content.hero.headline} />
        <meta name="twitter:description" content={content.hero.subheadline} />

        {/* Geo tags for local SEO */}
        <meta name="geo.region" content="BR-PE" />
        <meta name="geo.placename" content="Recife" />

        {/* Theme color */}
        <meta name="theme-color" content="#0d1526" />

        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Google Fonts - Archivo Black (Display), DM Sans (Body), JetBrains Mono (Numbers) */}
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap"
          rel="stylesheet"
        />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>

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
          whatsappNumber={siteConfig.whatsappClean || "5581986804024"}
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
