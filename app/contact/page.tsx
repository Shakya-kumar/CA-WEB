import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone, Timer } from "lucide-react";
import { ConsultationForm } from "@/components/consultation-form";
import { Button } from "@/components/ui/button";
import { firm } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a consultation with Ankur Chouksey & Associates for CA and CS advisory in Bhopal."
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-[#F5F7FA] pt-36">
        <div className="container-shell grid gap-12 py-20 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <p className="eyebrow mb-5">Contact</p>
            <h1 className="text-5xl font-semibold leading-tight text-[#0B1F3A] sm:text-6xl">Book a professional consultation.</h1>
            <p className="mt-6 text-lg leading-8 text-[#4B5563]">
              Share your compliance, taxation, ROC, GST, incorporation, LLP, or advisory requirement. The form is structured for fast qualification and follow-up.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={firm.whatsapp} variant="secondary"><MessageCircle size={17} /> WhatsApp</Button>
              <Button href="tel:+919876543210" variant="outline"><Phone size={17} /> Call Now</Button>
            </div>
          </div>
          <ConsultationForm />
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="grid gap-4">
            {[
              { icon: Phone, title: "Phone", text: firm.phone },
              { icon: Mail, title: "Email", text: firm.email },
              { icon: MapPin, title: "Office", text: firm.address },
              { icon: Timer, title: "Working Hours", text: "Monday to Saturday, 10:00 AM to 6:30 PM" }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex gap-4 border border-[#0B1F3A]/10 bg-white p-6">
                  <Icon className="mt-1 text-[#C8A96B]" size={22} />
                  <div>
                    <p className="font-semibold text-[#0B1F3A]">{item.title}</p>
                    <p className="mt-2 text-sm leading-7 text-[#5B6472]">{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="grid min-h-[360px] place-items-center border border-[#0B1F3A]/10 bg-[#F5F7FA] p-8 text-center">
            <div>
              <p className="eyebrow mb-4">Bhopal office</p>
              <h2 className="text-3xl font-semibold text-[#0B1F3A]">Google Maps Placeholder</h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-[#5B6472]">
                Replace this panel with an embedded Google Map once the final office address and Maps link are confirmed.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
