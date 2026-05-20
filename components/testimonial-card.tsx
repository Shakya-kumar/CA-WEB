export function TestimonialCard({ item }: { item: { quote: string; name: string; role: string } }) {
  return (
    <article className="border border-[#0B1F3A]/10 bg-white p-8 premium-shadow">
      <p className="text-base leading-8 text-[#334155]">&ldquo;{item.quote}&rdquo;</p>
      <div className="mt-8 border-t border-[#0B1F3A]/10 pt-5">
        <p className="font-semibold text-[#0B1F3A]">{item.name}</p>
        <p className="mt-1 text-sm text-[#6B7280]">{item.role}</p>
      </div>
    </article>
  );
}
