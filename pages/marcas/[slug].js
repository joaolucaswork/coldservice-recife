import LandingPageTemplate from "@/components/LandingPageTemplate";
import { siteConfig } from "@/lib/content";
import { getGoogleBusinessData } from "@/lib/google-business";
import { BRAND_PAGES, getBrandBySlug, buildSchemaGraph } from "@/lib/seo";

export default function BrandPage({ brand, googleData }) {
  const canonicalUrl = `${siteConfig.siteUrl}/marcas/${brand.slug}`;
  const breadcrumbs = [
    { name: "Início", url: `${siteConfig.siteUrl}/` },
    { name: "Marcas", url: `${siteConfig.siteUrl}/#servicos` },
    { name: `Conserto ${brand.brandName}`, url: canonicalUrl },
  ];

  const schemaGraph = buildSchemaGraph({
    googleData,
    faqs: brand.faqs,
    breadcrumbs,
    service: {
      name: `Conserto de Geladeira e Lavadora ${brand.brandName} em Recife`,
      description: brand.metaDescription,
    },
    pageUrl: canonicalUrl,
    pageTitle: brand.metaTitle,
    pageDescription: brand.metaDescription,
  });

  return (
    <LandingPageTemplate
      metaTitle={brand.metaTitle}
      metaDescription={brand.metaDescription}
      canonicalUrl={canonicalUrl}
      schemaGraph={schemaGraph}
      breadcrumbs={breadcrumbs}
      badge={brand.badge}
      h1={brand.h1}
      intro={brand.intro}
      detailParagraphs={brand.detailParagraphs}
      commonProblems={brand.commonProblems}
      faqs={brand.faqs}
      whatsappMessage={`Olá! Preciso de assistência técnica para meu aparelho ${brand.brandName} em Recife.`}
      googleData={googleData}
      currentType="brand"
      currentSlug={brand.slug}
    />
  );
}

export async function getStaticPaths() {
  return {
    paths: BRAND_PAGES.map((brand) => ({ params: { slug: brand.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const brand = getBrandBySlug(params.slug);
  if (!brand) return { notFound: true };

  const googleData = await getGoogleBusinessData();
  return {
    props: { brand, googleData },
    revalidate: 21600,
  };
}
