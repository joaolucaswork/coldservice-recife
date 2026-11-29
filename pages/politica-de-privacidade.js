import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SeoHead from "@/components/SeoHead";
import { siteConfig } from "@/lib/content";
import { buildSchemaGraph } from "@/lib/seo";

export default function PoliticaDePrivacidade() {
  const canonicalUrl = `${siteConfig.siteUrl}/politica-de-privacidade`;
  const title = "Política de Privacidade | Cold Service Refrigeração";
  const description =
    "Saiba como a Cold Service Refrigeração trata seus dados pessoais, localização e contatos via WhatsApp em conformidade com a LGPD.";

  const schemaGraph = buildSchemaGraph({
    faqs: [],
    breadcrumbs: [
      { name: "Início", url: `${siteConfig.siteUrl}/` },
      { name: "Política de Privacidade", url: canonicalUrl },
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
              / <span>Política de Privacidade</span>
            </nav>

            <h1 className="heading-display text-3xl sm:text-4xl text-[#131d35] mb-6">
              Política de Privacidade
            </h1>

            <div className="space-y-6 text-[#343a40] leading-relaxed">
              <p>
                A <strong>{siteConfig.businessName}</strong> valoriza a privacidade de seus clientes
                e trata todos os dados em conformidade com a Lei Geral de Proteção de Dados Pessoais
                (LGPD — Lei nº 13.709/2018).
              </p>

              <section>
                <h2 className="text-xl font-bold text-[#131d35] mb-2">1. Dados coletados</h2>
                <p>
                  Ao solicitar um orçamento pelo formulário, telefone ou WhatsApp, você pode informar
                  nome, telefone, bairro/endereço e descrição do defeito do equipamento. Caso
                  autorize a geolocalização no navegador, usamos essa informação exclusivamente para
                  identificar o técnico mais próximo da sua região e exibir o acompanhamento da
                  chegada.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-[#131d35] mb-2">2. Finalidade do uso</h2>
                <p>
                  Seus dados são utilizados apenas para agendamento de visitas técnicas, elaboração
                  de orçamento, execução do conserto, emissão de garantia de 90 dias e suporte ao
                  cliente. Não vendemos nem compartilhamos seus dados pessoais com terceiros para
                  fins de spam.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-[#131d35] mb-2">
                  3. Cookies e métricas de acesso
                </h2>
                <p>
                  Utilizamos ferramentas de medição de anúncios e desempenho (como Google Tag
                  Manager) para entender como os clientes encontram nosso site e melhorar nossos
                  serviços. Você pode gerenciar ou bloquear cookies nas configurações do seu
                  navegador.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-[#131d35] mb-2">
                  4. Seus direitos e contato
                </h2>
                <p>
                  Você pode solicitar confirmação, correção ou exclusão dos seus dados a qualquer
                  momento entrando em contato pelo e-mail{" "}
                  <a href={`mailto:${siteConfig.email}`} className="text-[#c54a1c] underline">
                    {siteConfig.email}
                  </a>{" "}
                  ou pelo telefone{" "}
                  <a href={`tel:${siteConfig.phoneClean}`} className="text-[#c54a1c] underline">
                    {siteConfig.phone}
                  </a>
                  .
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
