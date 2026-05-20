import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { CTABlock } from "@/components/cta-block";
import { FAQAccordion } from "@/components/faq-accordion";
import { services } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: `${service.title} in Bhopal by Ankur Chouksey & Associates. ${service.description}`
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const Icon = service.icon;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: { "@type": "ProfessionalService", name: "Ankur Chouksey & Associates" },
    areaServed: "Bhopal, India"
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="bg-[#F5F7FA] pt-36">
        <div className="container-shell grid gap-10 py-20 lg:grid-cols-[1fr_0.45fr] lg:items-end">
          <div>
            <p className="eyebrow mb-5">{service.category}</p>
            <h1 className="text-5xl font-semibold leading-tight text-[#0B1F3A] sm:text-6xl">{service.title}</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#4B5563]">{service.overview}</p>
          </div>
          <div className="grid h-28 w-28 place-items-center border border-[#C8A96B] bg-white text-[#0B1F3A] lg:justify-self-end">
            <Icon size={42} strokeWidth={1.4} />
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="eyebrow mb-4">Overview</p>
            <h2 className="text-3xl font-semibold text-[#0B1F3A]">Built for clarity, accuracy, and dependable execution.</h2>
          </div>
          <div className="grid gap-10">
            <div>
              <h3 className="mb-5 text-xl font-semibold text-[#0B1F3A]">Benefits</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {service.benefits.map((item) => (
                  <p key={item} className="flex gap-3 border border-[#0B1F3A]/10 p-4 text-sm font-medium text-[#334155]">
                    <CheckCircle2 className="text-[#C8A96B]" size={18} /> {item}
                  </p>
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-5 text-xl font-semibold text-[#0B1F3A]">Process</h3>
              <div className="grid gap-3">
                {service.process.map((item, index) => (
                  <div key={item} className="grid grid-cols-[44px_1fr] gap-4 border border-[#0B1F3A]/10 p-4">
                    <span className="text-sm font-semibold text-[#C8A96B]">0{index + 1}</span>
                    <p className="text-sm leading-7 text-[#4B5563]">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-5 text-xl font-semibold text-[#0B1F3A]">Ideal clients</h3>
              <div className="flex flex-wrap gap-3">
                {service.clients.map((item) => (
                  <span key={item} className="border border-[#0B1F3A]/10 bg-[#F5F7FA] px-4 py-2 text-sm font-medium text-[#0B1F3A]">{item}</span>
                ))}
              </div>
            </div>
            <FAQAccordion items={service.faqs} />
          </div>
        </div>
      </section>

      <CTABlock title={`Need professional support for ${service.title.toLowerCase()}?`} />
    </>
  );
}
