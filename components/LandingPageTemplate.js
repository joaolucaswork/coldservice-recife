import Link from "next/link";
import Header from "@/components/Header";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import SeoHead from "@/components/SeoHead";
import { siteConfig, googleReviews, trustBadges } from "@/lib/content";
import { buildWhatsAppUrl } from "@/lib/dtr";
import { SERVICE_PAGES, BRAND_PAGES, REGION_PAGES } from "@/lib/seo";

export default function LandingPageTemplate({
  metaTitle,
  metaDescription,
  canonicalUrl,
  schemaGraph,
  breadcrumbs,
  badge,
  h1,
  intro,
  detailParagraphs = [],
  commonProblems = [],
  neighborhoods = [],
  faqs = [],
  whatsappMessage = null,
  googleData = null,
  currentType = "service",
  currentSlug = "",
}) {
  const rating = googleData?.rating ?? googleReviews.rating;
  const totalReviews = googleData?.totalReviews ?? googleReviews.totalReviews;
  const waUrl = buildWhatsAppUrl(
    siteConfig.whatsapp,
    whatsappMessage || `Olá! Preciso de orçamento para ${h1}.`
  );

  const relatedServices = SERVICE_PAGES.filter(
    (s) => !(currentType === "service" && s.slug === currentSlug)
  );
  const relatedBrands = BRAND_PAGES.filter(
    (b) => !(currentType === "brand" && b.slug === currentSlug)
  );
  const relatedRegions = REGION_PAGES.filter(
    (r) => !(currentType === "region" && r.slug === currentSlug)
  ).slice(0, 6);

  return (
    <>
      <SeoHead
        title={metaTitle}
        description={metaDescription}
        canonicalUrl={canonicalUrl}
        schemaGraph={schemaGraph}
      />

      <div className="min-h-screen bg-white">
        <Header />

        <main>
          {/* Hero */}
          <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 bg-[#0d1526] overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#6bb8e8]/15 rounded-full blur-3xl" />
              <div className="absolute bottom-0 -right-32 w-96 h-96 bg-[#ff6b35]/10 rounded-full blur-3xl" />
            </div>

            <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Breadcrumbs */}
              {Array.isArray(breadcrumbs) && breadcrumbs.length > 0 && (
                <nav aria-label="Breadcrumb" className="mb-6">
                  <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#9dd1f1]/75">
                    {breadcrumbs.map((crumb, idx) => {
                      const isLast = idx === breadcrumbs.length - 1;
                      const relativeHref = crumb.url.replace(siteConfig.siteUrl, "") || "/";
                      return (
                        <li key={crumb.url} className="flex items-center gap-2">
                          {idx > 0 && <span aria-hidden="true">/</span>}
                          {isLast ? (
                            <span className="text-white font-medium" aria-current="page">
                              {crumb.name}
                            </span>
                          ) : (
                            <Link href={relativeHref} className="hover:text-white transition-colors">
                              {crumb.name}
                            </Link>
                          )}
                        </li>
                      );
                    })}
                  </ol>
                </nav>
              )}

              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-[#25d366]/15 border border-[#25d366]/30 rounded-full px-3.5 py-1.5 mb-5">
                <span className="w-2 h-2 bg-[#25d366] rounded-full animate-pulse" />
                <span className="text-xs sm:text-sm font-semibold text-[#25d366]">{badge}</span>
              </div>

              <h1 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-white mb-5">
                {h1}
              </h1>

              <p className="text-base sm:text-lg text-[#9dd1f1]/90 leading-relaxed max-w-3xl mb-8">
                {intro}
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <a
                  href={`tel:${siteConfig.phoneClean}`}
                  className="inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#c54a1c] to-[#a83d15] hover:from-[#d4551f] hover:to-[#c54a1c] text-white px-6 py-4 rounded-xl font-bold transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-[#c54a1c]/30"
                >
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>Ligar: {siteConfig.phone}</span>
                </a>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#128c4a] hover:bg-[#0d6e3a] text-white px-6 py-4 rounded-xl font-bold transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-[#128c4a]/30"
                >
                  <span>Pedir Orçamento no WhatsApp</span>
                </a>
              </div>

              {/* Google rating bar */}
              <div className="inline-flex flex-wrap items-center gap-4 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-[#9dd1f1]">
                <span className="font-mono font-bold text-[#f59e0b]">
                  ★ {Number(rating).toFixed(1)} no Google ({totalReviews}{" "}
                  {totalReviews === 1 ? "avaliação" : "avaliações"})
                </span>
                <span className="hidden sm:inline text-white/20">|</span>
                <span>Garantia de 90 dias</span>
                <span className="hidden sm:inline text-white/20">|</span>
                <span>Orçamento transparente antes do serviço</span>
              </div>
            </div>
          </section>

          {/* Trust bar */}
          <section className="py-10 bg-[#f0f7fc] border-b border-[#e8f4fc]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
              {trustBadges.map((item, idx) => (
                <div key={idx} className="bg-white rounded-xl p-4 border border-[#e8f4fc]">
                  <p className="font-bold text-[#131d35] text-sm sm:text-base">{item.title}</p>
                  <p className="text-xs sm:text-sm text-[#495057] mt-1">{item.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Main editorial content + problems / neighborhoods */}
          <section className="py-16 md:py-20 bg-white">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-10">
              <div className="lg:col-span-3 space-y-5">
                <h2 className="heading-display text-2xl sm:text-3xl text-[#131d35]">
                  Como funciona o atendimento da Cold Service
                </h2>
                {detailParagraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-[#343a40] text-base sm:text-lg leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="lg:col-span-2">
                {commonProblems.length > 0 && (
                  <div className="bg-[#f8f9fa] border border-[#e9ecef] rounded-2xl p-6">
                    <h2 className="text-lg font-bold text-[#131d35] mb-4">
                      Principais defeitos que resolvemos
                    </h2>
                    <ul className="space-y-3">
                      {commonProblems.map((problem, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-[#343a40]">
                          <span className="mt-1 w-2 h-2 rounded-full bg-[#ff6b35] flex-shrink-0" />
                          <span>{problem}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {neighborhoods.length > 0 && (
                  <div className="bg-[#f8f9fa] border border-[#e9ecef] rounded-2xl p-6">
                    <h2 className="text-lg font-bold text-[#131d35] mb-4">
                      Bairros e áreas atendidas
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {neighborhoods.map((area) => (
                        <span
                          key={area}
                          className="px-3 py-1.5 bg-white border border-[#dee2e6] text-[#343a40] text-xs sm:text-sm rounded-lg font-medium"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          {faqs.length > 0 && (
            <section id="faq" className="py-16 md:py-20 bg-[#f8f9fa]">
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="heading-display text-2xl sm:text-3xl text-[#131d35] mb-8 text-center">
                  Perguntas Frequentes
                </h2>
                <div className="space-y-4">
                  {faqs.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-2xl p-6 shadow-sm border border-[#e9ecef]"
                    >
                      <h3 className="text-lg font-bold text-[#131d35] mb-2">{item.question}</h3>
                      <p className="text-[#495057] leading-relaxed">{item.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Internal linking hub */}
          <section className="py-14 bg-white border-t border-[#e9ecef]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div>
                <h2 className="text-lg font-bold text-[#131d35] mb-3">Outros serviços em Recife</h2>
                <div className="flex flex-wrap gap-2">
                  {relatedServices.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/servicos/${s.slug}`}
                      className="px-3.5 py-2 bg-[#f8f9fa] hover:bg-[#e8f4fc] text-[#1a2744] rounded-xl text-sm font-medium transition-colors"
                    >
                      {s.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-lg font-bold text-[#131d35] mb-3">Marcas atendidas</h2>
                <div className="flex flex-wrap gap-2">
                  {relatedBrands.map((b) => (
                    <Link
                      key={b.slug}
                      href={`/marcas/${b.slug}`}
                      className="px-3.5 py-2 bg-[#f8f9fa] hover:bg-[#e8f4fc] text-[#1a2744] rounded-xl text-sm font-medium transition-colors"
                    >
                      Assistência {b.brandName}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-lg font-bold text-[#131d35] mb-3">Regiões atendidas</h2>
                <div className="flex flex-wrap gap-2">
                  {relatedRegions.map((r) => (
                    <Link
                      key={r.slug}
                      href={`/regioes/${r.slug}`}
                      className="px-3.5 py-2 bg-[#f8f9fa] hover:bg-[#e8f4fc] text-[#1a2744] rounded-xl text-sm font-medium transition-colors"
                    >
                      Conserto {r.preposition} {r.regionName}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <Contact />
        </main>

        <Footer googleData={googleData} />
        <WhatsAppFloat />
      </div>
    </>
  );
}
