"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { firm, navItems } from "@/data/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
        scrolled ? "border-[#0B1F3A]/10 bg-white/95 py-2 shadow-sm backdrop-blur" : "border-transparent bg-white/88 py-4 backdrop-blur"
      )}
    >
      <div className="container-shell flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3" aria-label={firm.name}>
          <span className="grid h-10 w-10 place-items-center border border-[#C8A96B] bg-[#0B1F3A] text-sm font-semibold text-white">AC</span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold text-[#0B1F3A] sm:text-base">{firm.name}</span>
            <span className="hidden text-xs font-medium uppercase tracking-[0.16em] text-[#6B7280] sm:block">CA + CS Advisory</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-[#374151] transition hover:text-[#0B1F3A]">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button href="tel:+919876543210" variant="outline" className="px-4">
            <Phone size={16} />
            Call Now
          </Button>
          <Button href="/contact">Book Consultation</Button>
        </div>

        <button
          className="grid h-10 w-10 place-items-center border border-[#0B1F3A]/15 text-[#0B1F3A] lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
          type="button"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open ? (
        <div className="container-shell mt-4 border-t border-[#0B1F3A]/10 bg-white py-4 lg:hidden">
          <nav className="grid gap-2" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="py-3 text-sm font-medium text-[#0B1F3A]" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              <Button href="/contact">Book Consultation</Button>
              <Button href="tel:+919876543210" variant="outline">Call Now</Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
