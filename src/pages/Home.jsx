import { CATEGORIES } from "../data/siteData.js";
import AssetImage from "../components/AssetImage.jsx";
import HashLink from "../components/HashLink.jsx";
import ProductGrid from "../components/ProductGrid.jsx";

/* Self-contained outline icons (24x24, stroke). No dependency on the shared Icon component. */
const PATHS = {
  office: <><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" /><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" /><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" /><path d="M10 6h4M10 10h4M10 14h4M10 18h4" /></>,
  school: <><path d="M21.42 10.92a1 1 0 0 0-.02-1.84L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0Z" /><path d="M22 10v6" /><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" /></>,
  dining: <><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" /><path d="M7 2v20" /><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" /></>,
  hotel: <><path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" /><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" /><path d="M12 4v6" /><path d="M2 18h20" /></>,
  events: <><path d="M8 2v4M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" /><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" /></>,
  store: <><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" /><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" /><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" /><path d="M2 7h20v3a2 2 0 0 1-2 2 2.7 2.7 0 0 1-2-.8 2.7 2.7 0 0 1-4 0 2.7 2.7 0 0 1-4 0 2.7 2.7 0 0 1-4 0A2 2 0 0 1 2 10Z" /></>,
  factory: <><path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" /><path d="M7 18h1M12 18h1M17 18h1" /></>,
  grid: <><rect width="7" height="7" x="3" y="3" rx="1" /><rect width="7" height="7" x="14" y="3" rx="1" /><rect width="7" height="7" x="14" y="14" rx="1" /><rect width="7" height="7" x="3" y="14" rx="1" /></>,
  box: <><path d="m7.5 4.27 9 5.15" /><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5M12 22V12" /></>,
  briefcase: <><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /><rect width="20" height="14" x="2" y="6" rx="2" /></>,
  chair: <><path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" /><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0Z" /><path d="M5 18v2M19 18v2" /></>,
  table: <><rect x="3" y="5" width="18" height="4" rx="1" /><path d="M6 9v11M18 9v11" /></>,
  sofa: <><path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3" /><path d="M2 11v5a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H6v-2a2 2 0 0 0-4 0Z" /><path d="M4 18v2M20 18v2" /></>,
  arrow: <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>,
  arrowOut: <><path d="M7 17 17 7" /><path d="M7 7h10v10" /></>,
};

const Ico = ({ name, className = "h-6 w-6" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`shrink-0 ${className}`}>
    {PATHS[name] || PATHS.grid}
  </svg>
);

/* Only claims from the brand brief: direct manufacturer, wide range, bulk/wholesale, business solutions. */
const STRENGTHS = [
  ["factory", "Direct manufacturer", "Furniture made by the brand itself"],
  ["grid", "Wide selection", "Chairs, tables, and more furniture"],
  ["box", "Bulk and wholesale", "Orders sized for your project"],
  ["briefcase", "Business solutions", "Furnishing for work and hospitality"],
];

const INDUSTRIES = [
  ["office", "Offices", "Corporate and workplace spaces"],
  ["school", "Schools", "Classrooms and institutions"],
  ["dining", "Restaurants and cafés", "Dining and service areas"],
  ["hotel", "Hotels", "Hospitality and guest areas"],
  ["events", "Events", "Banquets and functions"],
  ["store", "Commercial spaces", "Retail and establishments"],
];

const CATEGORY_ICONS = { chairs: "chair", tables: "table", furnitures: "sofa" };

const eyebrow = "text-xs font-bold uppercase tracking-[0.18em] text-[#8a6a00]";
const btnYellow =
  "inline-flex items-center justify-center gap-2 rounded-full bg-brand-y px-7 py-3.5 text-sm font-bold text-[#251A00] transition-colors hover:bg-[#FFDF9B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const btnGhostDark =
  "inline-flex items-center justify-center gap-2 rounded-full border border-white/70 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white hover:text-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-neutral-900">
        <AssetImage
          name="hero_living_room"
          alt="Modern furnished interior with a leather and timber armchair"
          loading="eager"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/55 to-black/10 md:via-black/45" />
        <div className="mx-auto flex min-h-[30rem] max-w-7xl flex-col justify-center gap-6 px-4 py-16 md:min-h-[38rem] md:px-8">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-bold tracking-wide text-white backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-brand-y" aria-hidden="true" />
            Grandsilya Philippines
          </span>
          <h1 className="max-w-3xl text-[36px] font-bold leading-[1.05] tracking-tight text-white md:text-[64px]">
            Furnishing Spaces.
            <span className="block text-brand-y">Building Better Workplaces.</span>
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
            Chairs, tables, and furniture for offices, schools, restaurants, hotels, and events,
            made for businesses and individual buyers across the Philippines.
          </p>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <HashLink to="/contact" className={btnYellow}>
              Get a Quote
              <Ico name="arrow" className="h-4 w-4" />
            </HashLink>
            <a
              href="#shop"
              onClick={(event) => {
                event.preventDefault();
                document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
              }}
              className={btnGhostDark}
            >
              Explore Products
            </a>
          </div>
        </div>
      </section>

      <section aria-label="Why Grandsilya" className="border-b border-brand-line bg-white">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-6 px-4 py-8 md:px-8 lg:grid-cols-4">
          {STRENGTHS.map(([icon, title, text]) => (
            <li key={title} className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-y/25 text-[#251A00]">
                <Ico name={icon} className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-bold text-brand-strong">{title}</span>
                <span className="block text-xs text-brand-mute md:text-sm">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <div className="mb-10 flex flex-col gap-2">
          <span className={eyebrow}>Collections</span>
          <h2 className="text-[28px] font-bold leading-tight text-brand-strong md:text-[40px]">
            Find the right furniture for your space
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {CATEGORIES.map((category) => (
            <HashLink
              key={category.id}
              to="/collections"
              className="group flex h-full flex-col gap-6 rounded-2xl border border-brand-line bg-white p-6 transition-colors hover:border-brand-y hover:bg-[#FFFBEF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-b md:p-8"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-strong text-brand-y">
                <Ico name={CATEGORY_ICONS[category.id] || "grid"} className="h-8 w-8" />
              </span>
              <div className="flex flex-1 flex-col gap-1">
                <h3 className="text-2xl font-bold text-brand-strong">{category.title}</h3>
                <p className="text-sm text-brand-mute">{category.blurb}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-strong">
                View Collection
                <Ico name="arrow" className="h-4 w-4 motion-safe:transition-transform group-hover:translate-x-1" />
              </span>
            </HashLink>
          ))}
        </div>
      </section>

      <div className="border-t border-brand-line bg-brand-soft/60">
        <ProductGrid />
      </div>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <div className="mb-10 flex flex-col gap-2">
          <span className={eyebrow}>Furniture solutions</span>
          <h2 className="max-w-2xl text-[28px] font-bold leading-tight text-brand-strong md:text-[40px]">
            Furniture for every industry
          </h2>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map(([icon, title, text]) => (
            <li key={title}>
              <HashLink
                to="/contact"
                className="group flex h-full items-center gap-4 rounded-2xl border border-brand-line bg-white p-5 transition-colors hover:border-brand-y hover:bg-[#FFFBEF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-b"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-y text-brand-strong">
                  <Ico name={icon} className="h-7 w-7" />
                </span>
                <span className="flex-1">
                  <span className="block font-bold text-brand-strong">{title}</span>
                  <span className="block text-sm text-brand-mute">{text}</span>
                </span>
                <Ico name="arrowOut" className="h-5 w-5 text-brand-mute motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:text-brand-strong" />
              </HashLink>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-brand-strong">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 md:px-8 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-8">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-y">Business and bulk orders</span>
            <h2 className="text-[28px] font-bold leading-tight text-white md:text-[40px]">
              Furnishing a business, school, or project?
            </h2>
            <p className="max-w-2xl text-white/75">
              Talk to us directly about bulk furniture requirements, wholesale inquiries, and
              furniture solutions for resellers, contractors, and organizations.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
            <HashLink to="/contact" className={btnYellow}>Request Bulk Pricing</HashLink>
            <HashLink to="/contact" className={btnGhostDark}>Contact Our Team</HashLink>
          </div>
        </div>
      </section>
    </>
  );
}