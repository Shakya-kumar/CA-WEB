import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function BlogCard({
  post
}: {
  post: { slug: string; title: string; excerpt: string; category: string; readTime: string };
}) {
  return (
    <article className="border border-[#0B1F3A]/10 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#C8A96B]/70">
      <div className="mb-8 flex items-center justify-between gap-4 text-xs font-semibold uppercase tracking-[0.13em]">
        <span className="text-[#C8A96B]">{post.category}</span>
        <span className="text-[#6B7280]">{post.readTime}</span>
      </div>
      <h3 className="text-xl font-semibold leading-8 text-[#0B1F3A]">{post.title}</h3>
      <p className="mt-4 text-sm leading-7 text-[#5B6472]">{post.excerpt}</p>
      <Link href={`/startup-compliance-hub/${post.slug}`} className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A]">
        Read article <ArrowUpRight size={16} />
      </Link>
    </article>
  );
}
