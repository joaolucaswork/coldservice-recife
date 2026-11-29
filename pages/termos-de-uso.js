import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SeoHead from "@/components/SeoHead";
import { siteConfig } from "@/lib/content";
import { buildSchemaGraph } from "@/lib/seo";

export default function TermosDeUso() {
  const canonicalUrl = `${siteConfig.siteUrl}/termos-de-uso`;
  const title = "Termos de Uso | Cold Service Refrigeração";
  const description =
    "Condições de uso do site, agendamento técnico, orçamento transparente e garantia de 90 dias da Cold Service Refrigeração em Recife e Camaragibe.";

  const schemaGraph = buildSchemaGraph({
    faqs: [],
    breadcrumbs: [
      { name: "Início", url: `${siteConfig.siteUrl}/` },
      { name: "Termos de Uso", url: canonicalUrl },
    ],
    pageUrl: canonicalUrl,
    pageTitle: title,
    pageDescription: description,
  });

  return (
    <>
      <SeoHead
        title={title}
        description={description}
        canonicalUrl={canonicalUrl}
        schemaGraph={schemaGraph}
      />

      <div className="min-h-screen bg-white">
        <Header solid />
        <main className="pt-28 pb-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-[#495057]">
              <Link href="/" className="hover:text-[#131d35] underline">
                Início
              </Link>{" "}
              / <span>Termos de Uso</span>
            </nav>

            <h1 className="heading-display text-3xl sm:text-4xl text-[#131d35] mb-6">
              Termos de Uso
            </h1>

            <div className="space-y-6 text-[#343a40] leading-relaxed">
              <p>
                Ao acessar e utilizar o site da <strong>{siteConfig.businessName}</strong>, você
                concorda com os termos abaixo relativos às informações publicadas e à solicitação de
                serviços de assistência técnica.
              </p>

              <section>
                <h2 className="text-xl font-bold text-[#131d35] mb-2">1. Natureza dos serviços</h2>
                <p>
                  A Cold Service Refrigeração é uma empresa independente especializada em conserto
                  de geladeiras, freezers, máquinas de lavar roupas, cervejeiras, expositores
                  refrigerados e balcões frios em Recife, Camaragibe e Região Metropolitana. Não
                  comercializamos peças avulsas por fora; realizamos exclusivamente serviços de
                  conserto completos.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-[#131d35] mb-2">2. Orçamento e execução</h2>
                <p>
                  Os valores informados no site são estimativas de referência. O orçamento definitivo
                  é apresentado pelo técnico após o diagnóstico presencial do equipamento, e nenhum
                  serviço é executado sem aprovação prévia do cliente.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-[#131d35] mb-2">3. Garantia de 90 dias</h2>
                <p>
                  Todos os serviços executados pela Cold Service possuem garantia legal de 90
                  (noventa) dias para o defeito específico reparado, nos termos do Código de Defesa
                  do Consumidor.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-[#131d35] mb-2">4. Contato</h2>
                <p>
                  Dúvidas podem ser esclarecidas pelo telefone{" "}
                  <a href={`tel:${siteConfig.phoneClean}`} className="text-[#c54a1c] underline">
                    {siteConfig.phone}
                  </a>{" "}
                  ou e-mail{" "}
                  <a href={`mailto:${siteConfig.email}`} className="text-[#c54a1c] underline">
                    {siteConfig.email}
                  </a>
                  . Endereço da base: {siteConfig.address}.
                </p>
              </section>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
