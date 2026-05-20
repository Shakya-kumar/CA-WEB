"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function FAQAccordion({ items }: { items: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="divide-y divide-[#0B1F3A]/10 border-y border-[#0B1F3A]/10">
      {items.map((item, index) => (
        <div key={item.question}>
          <button
            className="flex w-full items-center justify-between gap-6 py-6 text-left"
            onClick={() => setOpen(open === index ? -1 : index)}
            type="button"
          >
            <span className="text-base font-semibold text-[#0B1F3A]">{item.question}</span>
            <ChevronDown className={cn("shrink-0 transition", open === index && "rotate-180")} size={18} />
          </button>
          <div className={cn("grid transition-all duration-300", open === index ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]")}>
            <div className="overflow-hidden text-sm leading-7 text-[#5B6472]">{item.answer}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
