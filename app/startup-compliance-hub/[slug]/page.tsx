import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CTABlock } from "@/components/cta-block";
import { posts } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    author: { "@type": "Organization", name: "Ankur Chouksey & Associates" },
    publisher: { "@type": "Organization", name: "Ankur Chouksey & Associates" }
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <article>
        <section className="bg-[#F5F7FA] pt-36">
          <div className="container-shell max-w-4xl py-20">
            <p className="eyebrow mb-5">{post.category} | {post.readTime}</p>
            <h1 className="text-5xl font-semibold leading-tight text-[#0B1F3A] sm:text-6xl">{post.title}</h1>
            <p className="mt-6 text-lg leading-8 text-[#4B5563]">{post.excerpt}</p>
          </div>
        </section>
        <section className="section-pad">
          <div className="container-shell max-w-3xl">
            <div className="space-y-7 text-lg leading-9 text-[#374151]">
              {post.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </section>
      </article>
      <CTABlock title="Need help applying this to your company?" />
    </>
  );
}
