import { ArrowRight, CheckCircle2, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { BlogCard } from "@/components/blog-card";
import { CTABlock } from "@/components/cta-block";
import { FAQAccordion } from "@/components/faq-accordion";
import { MotionSection } from "@/components/motion-section";
import { ProcessTimeline } from "@/components/process-timeline";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { TestimonialCard } from "@/components/testimonial-card";
import { Button } from "@/components/ui/button";
import { faqItems, firm, posts, services, testimonials, whyChoose } from "@/data/site";

const trustItems = ["Compliance Expertise", "Startup Advisory", "Financial Guidance", "Timely Filing Support", "Corporate Governance Support"];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-white pt-32 sm:pt-36">
        <div className="absolute inset-0 subtle-grid opacity-70" />
        <div className="container-shell relative grid min-h-[760px] gap-12 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="eyebrow mb-6">CA + CS advisory firm in Bhopal</p>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.04] text-[#0B1F3A] sm:text-6xl lg:text-7xl">
              Strategic Financial & Compliance Advisory for Growing Companies
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#4B5563]">
              Premium ROC compliance, taxation support, startup advisory, LLP compliance, company incorporation, GST, and governance guidance from a Bhopal-based CA and CS advisory firm.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact">Book Consultation <ArrowRight size={17} /></Button>
              <Button href={firm.whatsapp} variant="outline"><MessageCircle size={17} /> WhatsApp</Button>
              <Button href="tel:+919876543210" variant="ghost"><Phone size={17} /> Call Now</Button>
            </div>
          </div>

          <div className="border border-[#0B1F3A]/10 bg-white/90 p-8 premium-shadow">
            <div className="mb-7 grid gap-5 border-b border-[#0B1F3A]/10 pb-7 sm:grid-cols-[128px_1fr] sm:items-center">
              <div className="relative h-40 overflow-hidden border border-[#0B1F3A]/10 bg-[#F5F7FA]">
                <Image
                  src="/images/ankur-chouksey-leadership.jpeg"
                  alt="Ankur Chouksey speaking at a professional forum"
                  fill
                  priority
                  sizes="128px"
                  className="object-cover object-[50%_18%]"
                />
              </div>
              <div>
                <p className="eyebrow mb-3">Leadership presence</p>
                <h2 className="text-2xl font-semibold leading-tight text-[#0B1F3A]">Guidance led by professional credibility and practical business judgment.</h2>
              </div>
            </div>
            <div className="border-b border-[#0B1F3A]/10 pb-8">
              <p className="eyebrow mb-4">Advisory focus</p>
              <h2 className="text-3xl font-semibold leading-tight text-[#0B1F3A]">
                Built for founders, directors, LLP partners, and SMEs that value clean compliance.
              </h2>
            </div>
            <div className="grid gap-5 py-8">
              {["Company incorporation with post-setup compliance clarity", "ROC and MCA filing discipline for private companies", "GST, taxation, accounting, and annual compliance support"].map((item) => (
                <div key={item} className="flex gap-4">
                  <CheckCircle2 className="mt-1 text-[#C8A96B]" size={20} />
                  <p className="leading-7 text-[#374151]">{item}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 border-t border-[#0B1F3A]/10 pt-7 text-center">
              <div>
                <p className="text-3xl font-semibold text-[#0B1F3A]">8+</p>
                <p className="mt-2 text-xs uppercase tracking-[0.13em] text-[#6B7280]">Years</p>
              </div>
              <div>
                <p className="text-3xl font-semibold text-[#0B1F3A]">150+</p>
                <p className="mt-2 text-xs uppercase tracking-[0.13em] text-[#6B7280]">Clients</p>
              </div>
              <div>
                <p className="text-3xl font-semibold text-[#0B1F3A]">1k+</p>
                <p className="mt-2 text-xs uppercase tracking-[0.13em] text-[#6B7280]">Filings</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MotionSection className="border-y border-[#0B1F3A]/10 bg-[#F5F7FA]">
        <div className="container-shell grid gap-4 py-7 sm:grid-cols-2 lg:grid-cols-5">
          {trustItems.map((item) => (
            <div key={item} className="flex items-center gap-3 text-sm font-semibold text-[#0B1F3A]">
              <ShieldCheck size={17} className="text-[#C8A96B]" /> {item}
            </div>
          ))}
        </div>
      </MotionSection>

      <MotionSection className="section-pad">
        <div className="container-shell">
          <SectionHeading eyebrow="Why choose us" title="A disciplined advisory partner for long-term business confidence." text="The firm combines CA and CS perspectives so financial compliance, company law documentation, and practical business advisory remain aligned." />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="border border-[#0B1F3A]/10 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#C8A96B]/70 hover:shadow-xl hover:shadow-[#0B1F3A]/5">
                  <Icon className="mb-6 text-[#C8A96B]" size={24} strokeWidth={1.8} />
                  <h3 className="text-xl font-semibold text-[#0B1F3A]">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#5B6472]">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-pad bg-[#F5F7FA]">
        <div className="container-shell">
          <SectionHeading eyebrow="Services" title="CA and CS services structured around business continuity." text="From incorporation to annual compliance, every service is designed to protect credibility, reduce friction, and support informed business decisions." />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => <ServiceCard key={service.slug} service={service} />)}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-pad">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="eyebrow mb-5">Business and startup focus</p>
            <h2 className="text-4xl font-semibold leading-tight text-[#0B1F3A] sm:text-5xl">
              A long-term compliance and financial advisory partner.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#4B5563]">
              Startups, LLPs, private limited companies, SMEs, founders, and growing businesses need more than last-minute filing. They need an advisory rhythm that supports confident decisions.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {["Startups", "LLPs", "Private Limited Companies", "SMEs", "Founders", "Growing Businesses"].map((item) => (
              <div key={item} className="border border-[#0B1F3A]/10 bg-white p-6 text-lg font-semibold text-[#0B1F3A]">
                {item}
              </div>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-pad bg-[#F5F7FA]">
        <div className="container-shell">
          <SectionHeading eyebrow="Process" title="A clear compliance workflow from consultation to ongoing advisory." align="center" />
          <div className="mt-12"><ProcessTimeline /></div>
        </div>
      </MotionSection>

      <MotionSection className="section-pad">
        <div className="container-shell">
          <SectionHeading eyebrow="Client perspective" title="Professional support for founders and business owners." />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {testimonials.map((item) => <TestimonialCard key={item.role} item={item} />)}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-pad bg-[#F5F7FA]">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading eyebrow="FAQ" title="Common compliance questions, answered with clarity." text="A quick reference for founders, directors, and LLP partners planning their next compliance step." />
          <FAQAccordion items={faqItems} />
        </div>
      </MotionSection>

      <MotionSection className="section-pad">
        <div className="container-shell">
          <SectionHeading eyebrow="Compliance hub" title="Founder-friendly guidance for statutory and startup compliance." />
          <div className="mt-12 grid gap-5 lg:grid-cols-4">
            {posts.map((post) => <BlogCard key={post.slug} post={post} />)}
          </div>
        </div>
      </MotionSection>

      <CTABlock />
    </>
  );
}
