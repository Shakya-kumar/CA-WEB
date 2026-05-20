import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "dark";
  className?: string;
  type?: "button" | "submit";
};

export function Button({ href, children, variant = "primary", className, type = "button" }: ButtonProps) {
  const classes = cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-sm px-5 py-3 text-sm font-bold transition duration-300 focus:outline-none focus:ring-2 focus:ring-[#C8A96B]/50",
    variant === "primary" && "bg-[#0B1F3A] text-white hover:bg-[#132f55]",
    variant === "secondary" && "bg-[#C8A96B] text-[#0B1F3A] hover:bg-[#d4b77f]",
    variant === "outline" && "border border-[#0B1F3A]/20 bg-white text-[#0B1F3A] hover:border-[#C8A96B] hover:text-[#0B1F3A]",
    variant === "ghost" && "text-[#0B1F3A] hover:bg-[#F5F7FA]",
    variant === "dark" && "border border-white/20 bg-white/10 text-white hover:bg-white hover:text-[#0B1F3A]",
    className
  );

  if (href) {
    return (
      <Link className={classes} href={href}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} type={type}>
      {children}
    </button>
  );
}
