import Link from "next/link";
import { navItems, contactInfo } from "@/components/site/siteData";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-[#060915]">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 md:grid-cols-3 md:px-8">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">eBliss Info Systems</h3>
          <p className="text-sm leading-relaxed text-slate-300">
            Premium IT services, business rentals, and enterprise solutions for ambitious teams.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-200">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-cyan-200">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 text-sm text-slate-300">
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-200">Contact</h4>
          <p>{contactInfo.address}</p>
          <p>{contactInfo.phone}</p>
          <p>{contactInfo.email}</p>
          <div className="flex gap-4 pt-2 text-cyan-300">
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer">
              X
            </a>
          </div>
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs text-slate-400">
        {new Date().getFullYear()} eBliss Info Systems. All rights reserved.
      </p>
    </footer>
  );
}
