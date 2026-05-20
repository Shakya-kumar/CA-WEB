import Link from "next/link";
import { Link2, Mail, MapPin, Phone } from "lucide-react";
import { firm, navItems, services } from "@/data/site";

export function Footer() {
  return (
    <footer className="navy-panel text-white">
      <div className="container-shell grid gap-12 py-16 lg:grid-cols-[1.3fr_0.8fr_0.9fr_1fr]">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center border border-[#C8A96B] text-sm font-semibold">AC</span>
            <div>
              <p className="font-semibold">{firm.name}</p>
              <p className="text-xs uppercase tracking-[0.16em] text-white/55">{firm.descriptor}</p>
            </div>
          </div>
          <p className="max-w-sm text-sm leading-7 text-white/68">
            Premium CA and CS advisory for taxation, ROC compliance, incorporation, LLP compliance, GST, and corporate governance support.
          </p>
        </div>

        <div>
          <p className="mb-5 text-sm font-semibold text-[#C8A96B]">Navigation</p>
          <div className="grid gap-3 text-sm text-white/68">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-5 text-sm font-semibold text-[#C8A96B]">Services</p>
          <div className="grid gap-3 text-sm text-white/68">
            {services.slice(0, 7).map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="transition hover:text-white">
                {service.title}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-5 text-sm font-semibold text-[#C8A96B]">Contact</p>
          <div className="grid gap-4 text-sm text-white/70">
            <a className="flex items-center gap-3 hover:text-white" href={`mailto:${firm.email}`}>
              <Mail size={17} /> {firm.email}
            </a>
            <a className="flex items-center gap-3 hover:text-white" href="tel:+919876543210">
              <Phone size={17} /> {firm.phone}
            </a>
            <p className="flex items-center gap-3">
              <MapPin size={17} /> {firm.address}
            </p>
            <a className="flex items-center gap-3 hover:text-white" href="https://www.linkedin.com" aria-label="LinkedIn">
              <Link2 size={17} /> LinkedIn
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-shell flex flex-col gap-3 py-6 text-xs text-white/52 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright {new Date().getFullYear()} {firm.name}. All rights reserved.</p>
          <p>Built for premium corporate trust and long-term advisory presence.</p>
        </div>
      </div>
    </footer>
  );
}
