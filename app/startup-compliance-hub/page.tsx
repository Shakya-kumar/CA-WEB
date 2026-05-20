import type { Metadata } from "next";
import { BlogCard } from "@/components/blog-card";
import { CTABlock } from "@/components/cta-block";
import { MotionSection } from "@/components/motion-section";
import { posts } from "@/data/site";

export const metadata: Metadata = {
  title: "Startup Compliance Hub",
  description: "Founder-friendly articles on ROC compliance, GST updates, MCA filing, startup registration, annual compliance, and governance."
};

export default function BlogPage() {
  return (
    <>
      <section className="bg-[#F5F7FA] pt-36">
        <div className="container-shell py-20">
          <p className="eyebrow mb-5">Startup Compliance Hub</p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-tight text-[#0B1F3A] sm:text-6xl">
            A premium publication-style resource for founders and business owners.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#4B5563]">
            Practical guidance on ROC compliance, GST, MCA filings, startup registration, annual compliance, and governance routines.
          </p>
        </div>
      </section>

      <MotionSection className="section-pad">
        <div className="container-shell grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {posts.map((post) => <BlogCard key={post.slug} post={post} />)}
        </div>
      </MotionSection>

      <CTABlock title="Turn compliance knowledge into a reliable business rhythm." />
    </>
  );
}
