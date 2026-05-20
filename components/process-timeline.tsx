const steps = [
  ["01", "Consultation", "Understand the entity, current position, priorities, and immediate compliance needs."],
  ["02", "Business Assessment", "Review filings, documents, accounting records, ownership structure, and risk areas."],
  ["03", "Documentation", "Prepare forms, resolutions, supporting records, financial schedules, and client approvals."],
  ["04", "Compliance Filing", "Complete the relevant statutory, tax, ROC, MCA, GST, or entity filings with tracking."],
  ["05", "Ongoing Advisory", "Maintain compliance rhythm through reminders, reviews, and business-focused guidance."]
];

export function ProcessTimeline() {
  return (
    <div className="grid gap-5 lg:grid-cols-5">
      {steps.map(([number, title, text], index) => (
        <article key={title} className="relative border border-[#0B1F3A]/10 bg-white p-6">
          {index < steps.length - 1 ? <span className="absolute left-6 top-10 hidden h-px w-[calc(100%+20px)] bg-[#C8A96B]/50 lg:block" /> : null}
          <span className="relative z-10 mb-8 grid h-10 w-10 place-items-center border border-[#C8A96B] bg-white text-xs font-semibold text-[#0B1F3A]">
            {number}
          </span>
          <h3 className="text-lg font-semibold text-[#0B1F3A]">{title}</h3>
          <p className="mt-3 text-sm leading-7 text-[#5B6472]">{text}</p>
        </article>
      ))}
    </div>
  );
}
