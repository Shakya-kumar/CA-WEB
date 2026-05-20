"use client";

import { Button } from "@/components/ui/button";

export function ConsultationForm() {
  return (
    <form className="grid gap-4 border border-[#0B1F3A]/10 bg-white p-6 premium-shadow">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-[#0B1F3A]">
          Name
          <input className="h-12 border border-[#0B1F3A]/12 px-4 outline-none transition focus:border-[#C8A96B]" placeholder="Your name" />
        </label>
        <label className="grid gap-2 text-sm font-medium text-[#0B1F3A]">
          Phone
          <input className="h-12 border border-[#0B1F3A]/12 px-4 outline-none transition focus:border-[#C8A96B]" placeholder="+91" />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-medium text-[#0B1F3A]">
        Email
        <input className="h-12 border border-[#0B1F3A]/12 px-4 outline-none transition focus:border-[#C8A96B]" placeholder="you@company.com" type="email" />
      </label>
      <label className="grid gap-2 text-sm font-medium text-[#0B1F3A]">
        Service Interest
        <select className="h-12 border border-[#0B1F3A]/12 bg-white px-4 outline-none transition focus:border-[#C8A96B]">
          <option>Company Incorporation</option>
          <option>ROC Filing</option>
          <option>GST Services</option>
          <option>Annual Compliance</option>
          <option>Taxation Advisory</option>
          <option>Compliance Health Check</option>
        </select>
      </label>
      <label className="grid gap-2 text-sm font-medium text-[#0B1F3A]">
        Message
        <textarea className="min-h-32 resize-y border border-[#0B1F3A]/12 p-4 outline-none transition focus:border-[#C8A96B]" placeholder="Tell us what you need help with." />
      </label>
      <Button type="submit" className="mt-2">Request Consultation</Button>
      <p className="text-xs leading-6 text-[#6B7280]">This form is ready for integration with your preferred CRM, email, or backend endpoint.</p>
    </form>
  );
}
