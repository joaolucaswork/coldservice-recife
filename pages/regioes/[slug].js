import LandingPageTemplate from "@/components/LandingPageTemplate";
import { siteConfig } from "@/lib/content";
import { getGoogleBusinessData } from "@/lib/google-business";
import { REGION_PAGES, getRegionBySlug, buildSchemaGraph } from "@/lib/seo";

export default function RegionPage({ region, googleData }) {
  const canonicalUrl = `${siteConfig.siteUrl}/regioes/${region.slug}`;
  const breadcrumbs = [
    { name: "Início", url: `${siteConfig.siteUrl}/` },
    { name: "Onde Atendemos", url: `${siteConfig.siteUrl}/#areas` },
    { name: region.regionName, url: canonicalUrl },
  ];

  const schemaGraph = buildSchemaGraph({
    googleData,
    faqs: region.faqs,
    breadcrumbs,
    service: {
      name: `Conserto de Geladeira e Refrigeração ${region.preposition} ${region.regionName}`,
      description: region.metaDescription,
      areaServed: region.neighborhoods,
    },
    pageUrl: canonicalUrl,
    pageTitle: region.metaTitle,
    pageDescription: region.metaDescription,
  });

  return (
    <LandingPageTemplate
      metaTitle={region.metaTitle}
      metaDescription={region.metaDescription}
      canonicalUrl={canonicalUrl}
      schemaGraph={schemaGraph}
      breadcrumbs={breadcrumbs}
      badge={region.badge}
      h1={region.h1}
      intro={region.intro}
      detailParagraphs={region.detailParagraphs}
      neighborhoods={region.neighborhoods}
      faqs={region.faqs}
      whatsappMessage={`Olá! Preciso de técnico de refrigeração ${region.preposition} ${region.regionName}.`}
      googleData={googleData}
      currentType="region"
      currentSlug={region.slug}
    />
  );
}

export async function getStaticPaths() {
  return {
    paths: REGION_PAGES.map((region) => ({ params: { slug: region.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const region = getRegionBySlug(params.slug);
  if (!region) return { notFound: true };

  const googleData = await getGoogleBusinessData();
  return {
    props: { region, googleData },
    revalidate: 21600,
  };
}
