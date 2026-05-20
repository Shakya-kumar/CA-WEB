import type { Metadata } from "next";
import { Building2 } from "lucide-react";
import { CTABlock } from "@/components/cta-block";
import { MotionSection } from "@/components/motion-section";
import { SectionHeading } from "@/components/section-heading";
import { industries } from "@/data/site";

export const metadata: Metadata = {
  title: "Industries Served",
  description: "CA and CS advisory for startups, retail, manufacturing, e-commerce, service businesses, and professional firms."
};

export default function IndustriesPage() {
  return (
    <>
      <section className="bg-[#F5F7FA] pt-36">
        <div className="container-shell py-20">
          <p className="eyebrow mb-5">Industries served</p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-tight text-[#0B1F3A] sm:text-6xl">
            Advisory support shaped around how your business actually operates.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#4B5563]">
            Different businesses carry different filing, taxation, governance, and documentation needs. The firm keeps compliance practical and sector-aware.
          </p>
        </div>
      </section>

      <MotionSection className="section-pad">
        <div className="container-shell">
          <SectionHeading eyebrow="Coverage" title="Professional support across high-growth and traditional business categories." />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <article key={industry.title} className="border border-[#0B1F3A]/10 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-[#C8A96B]/70 premium-shadow">
                <Building2 className="mb-7 text-[#C8A96B]" size={25} />
                <h2 className="text-2xl font-semibold text-[#0B1F3A]">{industry.title}</h2>
                <p className="mt-5 text-sm leading-7 text-[#5B6472]">{industry.description}</p>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <CTABlock title="Choose an advisory partner that understands your operating context." />
    </>
  );
}
