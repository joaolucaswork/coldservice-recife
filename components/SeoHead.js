import Head from "next/head";
import { siteConfig } from "@/lib/content";

export default function SeoHead({
  title,
  description,
  canonicalUrl,
  robots = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  ogImage = `${siteConfig.siteUrl}/og-image.png`,
  ogImageAlt = "Cold Service Refrigeração - Conserto de Geladeira, Máquina de Lavar, Freezer, Cervejeira e Balcão Frio em Recife",
  schemaGraph = null,
}) {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />

      {/* Icons & Manifest */}
      <link rel="icon" href="/favicon.ico" sizes="any" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      <link rel="manifest" href="/site.webmanifest" />

      {/* Canonical URL */}
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:site_name" content={siteConfig.businessName} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={ogImageAlt} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={ogImageAlt} />

      {/* Geo tags for local SEO */}
      <meta name="geo.region" content="BR-PE" />
      <meta name="geo.placename" content="Recife, Camaragibe" />
      <meta
        name="geo.position"
        content={`${siteConfig.geo.latitude};${siteConfig.geo.longitude}`}
      />
      <meta
        name="ICBM"
        content={`${siteConfig.geo.latitude}, ${siteConfig.geo.longitude}`}
      />

      {/* Theme color */}
      <meta name="theme-color" content="#0d1526" />

      {/* Structured Data (JSON-LD @graph) */}
      {schemaGraph && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
        />
      )}
    </Head>
  );
}
