import type { Metadata } from "next";
import Image from "next/image";
import { Award, Compass, Landmark, ShieldCheck } from "lucide-react";
import { CTABlock } from "@/components/cta-block";
import { MotionSection } from "@/components/motion-section";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "About",
  description: "About Ankur Chouksey & Associates, a CA and CS professional advisory firm in Bhopal."
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-[#F5F7FA] pt-36">
        <div className="container-shell grid gap-12 py-20 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
            <p className="eyebrow mb-5">About the firm</p>
            <h1 className="text-5xl font-semibold leading-tight text-[#0B1F3A] sm:text-6xl">Professional advisory with a governance-first mindset.</h1>
          </div>
          <p className="text-lg leading-8 text-[#4B5563]">
            Ankur Chouksey & Associates supports businesses with CA and CS advisory across taxation, financial compliance, ROC filings, incorporation, LLP compliance, GST, and corporate governance.
          </p>
        </div>
      </section>

      <MotionSection className="section-pad">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="Philosophy" title="Compliance should create confidence, not confusion." text="The firm’s approach is structured, transparent, and business-aware. Every filing, document, and advisory conversation is treated as part of a larger corporate credibility system." />
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              ["Professional Mission", "Help businesses maintain accurate records, timely filings, and practical compliance systems."],
              ["Advisory Approach", "Translate statutory requirements into clear actions that directors and founders can actually use."],
              ["Client Trust", "Build reliable long-term relationships through careful documentation and consistent communication."],
              ["Corporate Presence", "Support companies as they mature from setup to recurring compliance and governance discipline."]
            ].map(([title, text]) => (
              <article key={title} className="border border-[#0B1F3A]/10 bg-white p-7">
                <h2 className="text-xl font-semibold text-[#0B1F3A]">{title}</h2>
                <p className="mt-4 text-sm leading-7 text-[#5B6472]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-pad bg-[#F5F7FA]">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="overflow-hidden border border-[#0B1F3A]/10 bg-white premium-shadow">
            <div className="relative h-[520px] bg-[#F5F7FA]">
              <Image
                src="/images/ankur-chouksey-leadership.jpeg"
                alt="Ankur Chouksey at a professional speaking engagement"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover object-[50%_12%]"
              />
            </div>
            <div className="p-8">
              <p className="eyebrow mb-5">Leadership</p>
              <h2 className="text-3xl font-semibold text-[#0B1F3A]">Ankur Chouksey</h2>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#C8A96B]">Founder and Principal Advisor</p>
              <p className="mt-6 text-base leading-8 text-[#4B5563]">
                A professional advisory presence for founders, directors, LLP partners, and SMEs seeking reliable CA and CS guidance.
              </p>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              { title: "CA + CS Perspective", icon: Landmark },
              { title: "Governance Discipline", icon: ShieldCheck },
              { title: "Founder Clarity", icon: Compass },
              { title: "Professional Trust", icon: Award }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="border border-[#0B1F3A]/10 bg-white p-6">
                  <Icon className="mb-5 text-[#C8A96B]" size={24} />
                  <p className="text-lg font-semibold text-[#0B1F3A]">{item.title}</p>
                </div>
              );
            })}
          </div>
        </div>
      </MotionSection>

      <CTABlock title="Work with an advisory firm built for lasting business credibility." />
    </>
  );
}
