import LandingPageTemplate from "@/components/LandingPageTemplate";
import { siteConfig } from "@/lib/content";
import { getGoogleBusinessData } from "@/lib/google-business";
import { SERVICE_PAGES, getServiceBySlug, buildSchemaGraph } from "@/lib/seo";

export default function ServicePage({ service, googleData }) {
  const canonicalUrl = `${siteConfig.siteUrl}/servicos/${service.slug}`;
  const breadcrumbs = [
    { name: "Início", url: `${siteConfig.siteUrl}/` },
    { name: "Serviços", url: `${siteConfig.siteUrl}/#servicos` },
    { name: service.name, url: canonicalUrl },
  ];

  const schemaGraph = buildSchemaGraph({
    googleData,
    faqs: service.faqs,
    breadcrumbs,
    service: {
      name: `${service.name} em Recife`,
      description: service.metaDescription,
    },
    pageUrl: canonicalUrl,
    pageTitle: service.metaTitle,
    pageDescription: service.metaDescription,
  });

  return (
    <LandingPageTemplate
      metaTitle={service.metaTitle}
      metaDescription={service.metaDescription}
      canonicalUrl={canonicalUrl}
      schemaGraph={schemaGraph}
      breadcrumbs={breadcrumbs}
      badge={service.badge}
      h1={service.h1}
      intro={service.intro}
      detailParagraphs={service.detailParagraphs}
      commonProblems={service.commonProblems}
      faqs={service.faqs}
      whatsappMessage={`Olá! Preciso de orçamento para ${service.name} em Recife.`}
      googleData={googleData}
      currentType="service"
      currentSlug={service.slug}
    />
  );
}

export async function getStaticPaths() {
  return {
    paths: SERVICE_PAGES.map((service) => ({ params: { slug: service.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const service = getServiceBySlug(params.slug);
  if (!service) return { notFound: true };

  const googleData = await getGoogleBusinessData();
  return {
    props: { service, googleData },
    revalidate: 21600,
  };
}
