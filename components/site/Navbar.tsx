"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { navItems } from "@/components/site/siteData";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070b1f]/75 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo ebliss.png"
            alt="eBliss Logo"
            width={42}
            height={42}
            className="rounded-md"
            priority
          />
          <span className="hidden text-lg font-semibold tracking-wide text-white sm:inline-block">
            eBliss Info Systems
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm tracking-wide transition-colors ${
                  isActive ? "text-cyan-300" : "text-slate-200 hover:text-cyan-200"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link href="/contact" className="button-primary text-xs md:text-sm">
          Request Quote
        </Link>
      </div>
    </header>
  );
}
