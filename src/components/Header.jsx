import { NAV } from "../data/siteData.js";
import { buttonVariants } from "./ui/button-variants.js";
import Icon from "./Icon.jsx";
import HashLink from "./HashLink.jsx";
import { cn } from "../lib/utils.js";
import { useState } from "react";

export default function Header({ route }) {
  const [open, setOpen] = useState(false);
  const active = (to) =>
    to === "/"
      ? route === "/"
      : route.startsWith(to) || (to === "/collections" && route.startsWith("/product"));

  return (
    <header className="sticky top-0 z-30 border-b border-brand-line bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:h-20 md:px-8">
        <HashLink to="/" className="text-lg font-bold tracking-widest text-brand-strong">
          GRANDSILYA
        </HashLink>
        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {NAV.map(([to, label, icon]) => (
            <HashLink
              key={to}
              to={to}
              aria-current={active(to) ? "page" : undefined}
              className={cn(
                "inline-flex items-center gap-1.5 text-sm font-bold transition-colors hover:text-brand-b",
                active(to) && "rounded-full bg-[#E8F2FF] px-3 py-1 text-[#001D32]",
              )}
            >
              <Icon name={icon} className="text-base" />
              {label}
            </HashLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <HashLink
            to="/locations"
            className={cn(buttonVariants({ size: "sm" }), "hidden px-4 sm:inline-flex")}
          >
            Book a showroom visit
          </HashLink>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="rounded-full p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="flex flex-col gap-1 border-t border-brand-line px-4 py-3 lg:hidden">
          {NAV.map(([to, label, icon]) => (
            <HashLink
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold hover:bg-brand-soft"
            >
              <Icon name={icon} className="text-base" />
              {label}
            </HashLink>
          ))}
        </nav>
      )}
    </header>
  );
}
