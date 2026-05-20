import type { Metadata } from "next";
import { CTABlock } from "@/components/cta-block";
import { MotionSection } from "@/components/motion-section";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description: "CA and CS services in Bhopal including ROC filing, GST, taxation, company incorporation, LLP compliance, and annual compliance."
};

export default function ServicesPage() {
  const ca = services.filter((service) => service.category === "CA Services");
  const cs = services.filter((service) => service.category === "CS Services");

  return (
    <>
      <section className="bg-[#F5F7FA] pt-36">
        <div className="container-shell py-20">
          <p className="eyebrow mb-5">Services</p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-tight text-[#0B1F3A] sm:text-6xl">
            Financial, tax, ROC, and governance services for modern businesses.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#4B5563]">
            A scalable service architecture for companies, LLPs, startups, SMEs, founders, and professional firms that value accuracy and predictable compliance.
          </p>
        </div>
      </section>

      <MotionSection className="section-pad">
        <div className="container-shell">
          <SectionHeading eyebrow="CA services" title="Tax and financial compliance support." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ca.map((service) => <ServiceCard key={service.slug} service={service} />)}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-pad bg-[#F5F7FA]">
        <div className="container-shell">
          <SectionHeading eyebrow="CS services" title="Company law, ROC, and governance support." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {cs.map((service) => <ServiceCard key={service.slug} service={service} />)}
          </div>
        </div>
      </MotionSection>

      <CTABlock />
    </>
  );
}
