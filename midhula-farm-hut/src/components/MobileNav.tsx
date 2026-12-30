"use client";

import { Waves, Droplets, Fish, Camera, Compass } from "lucide-react";

const NAV_ITEMS = [
  { label: "Pond", href: "#", icon: Waves },
  { label: "About", href: "#introduction", icon: Droplets },
  { label: "Fish", href: "#collection", icon: Fish },
  { label: "Farm", href: "#farm-showcase", icon: Camera },
  { label: "Visit", href: "#contact", icon: Compass },
];

export function MobileNav() {
  return (
    <nav
      aria-label="Mobile section navigation"
      className="fixed bottom-4 inset-x-4 z-50 md:hidden"
    >
      <div className="mx-auto flex max-w-md items-center justify-around rounded-2xl border border-[#7fd4bc]/25 bg-[#041814]/85 px-2 py-2 shadow-2xl shadow-black/60 backdrop-blur-xl">
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            className="flex flex-col items-center gap-1 rounded-xl px-3 py-1.5 text-[11px] font-medium text-[#b7d3ca] transition-colors active:bg-[#133329] hover:text-[#7fd4bc]"
          >
            <Icon className="h-4 w-4 text-[#7fd4bc]" />
            <span>{label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
