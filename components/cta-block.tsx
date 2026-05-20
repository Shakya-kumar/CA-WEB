import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { firm } from "@/data/site";

export function CTABlock({
  title = "Build your compliance foundation with professional guidance.",
  text = "Speak with a CA and CS advisory team that understands taxation, ROC compliance, incorporation, LLPs, GST, and governance requirements for growing businesses."
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="navy-panel">
      <div className="container-shell grid gap-8 py-16 text-white lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="max-w-3xl">
          <p className="eyebrow mb-4">Consultation</p>
          <h2 className="text-3xl font-semibold sm:text-4xl">{title}</h2>
          <p className="mt-5 text-base leading-8 text-white/70">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <Button href="/contact" variant="secondary">Book Consultation</Button>
          <Button href={firm.whatsapp} variant="dark">
            <MessageCircle size={17} /> WhatsApp
          </Button>
          <Button href="tel:+919876543210" variant="dark">
            <Phone size={17} /> Call Office
          </Button>
        </div>
      </div>
    </section>
  );
}
