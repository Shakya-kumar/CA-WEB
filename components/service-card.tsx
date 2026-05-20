import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/data/site";
import { Button } from "@/components/ui/button";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <article className="group flex h-full flex-col border border-[#0B1F3A]/10 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#C8A96B]/70 premium-shadow">
      <div className="mb-6 grid h-12 w-12 place-items-center border border-[#0B1F3A]/10 bg-[#F5F7FA] text-[#0B1F3A] transition group-hover:border-[#C8A96B]/80">
        <Icon size={21} strokeWidth={1.8} />
      </div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#C8A96B]">{service.category}</p>
      <h3 className="text-xl font-semibold text-[#0B1F3A]">{service.title}</h3>
      <p className="mt-4 flex-1 text-sm leading-7 text-[#5B6472]">{service.description}</p>
      <Button href={`/services/${service.slug}`} variant="ghost" className="mt-6 justify-start px-0 hover:bg-transparent">
        View service <ArrowUpRight size={16} />
      </Button>
    </article>
  );
}
