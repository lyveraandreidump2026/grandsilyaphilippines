import { PRODUCTS } from "../data/siteData.js";
import Icon from "../components/Icon.jsx";
import HashLink from "../components/HashLink.jsx";
import { Photo } from "../components/ProductGrid.jsx";
import { formatPrice } from "../data/siteData.js";

const GROUPS = [
  ["chairs", "Chairs", "Office · Executive · Banquet"],
  ["tables", "Tables", "Dining · Conference · Work"],
  ["furnitures", "Furnitures", "Sofas · Sideboards · Living"],
];

export default function Collections() {
  return (
    <>
      <section className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-12 text-center md:px-8">
        <h1 className="text-[32px] font-bold text-brand-strong md:text-[56px] md:leading-[62px]">
          Collections
        </h1>
        <p className="max-w-xl text-brand-text">
          Browse across Chairs (Office, Executive, Banquet), Tables, and Furnitures.
        </p>
        <nav aria-label="Collection categories" className="flex flex-wrap justify-center gap-2 pt-1">
          {GROUPS.map(([id, title]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(event) => {
                event.preventDefault();
                document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-full border border-brand-line px-4 py-2 text-xs font-bold hover:bg-brand-soft"
            >
              {title}
            </a>
          ))}
        </nav>
      </section>
      {GROUPS.map(([id, title, subtitle]) => (
        <section key={id} id={id} className="mx-auto max-w-7xl border-t border-brand-line px-4 py-12 md:px-8">
          <div className="mb-8 flex items-center justify-between gap-4">
            <h2 className="text-3xl font-bold text-brand-strong md:text-[40px]">{title}</h2>
            <span className="hidden text-sm font-bold text-brand-mute sm:block">{subtitle}</span>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.filter((product) => product.cat === id).map((product) => (
              <HashLink
                key={product.slug}
                to={`/product/${product.slug}`}
                className="group flex flex-col gap-3"
              >
                <Photo
                  name={product.img}
                  alt={product.name}
                  className="h-72 [&_img]:transition-transform group-hover:[&_img]:scale-105"
                />
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-brand-strong group-hover:text-brand-b">
                    {product.name}
                  </h3>
                  <span className="font-bold tabular-nums">{formatPrice(product.price)}</span>
                </div>
                <p className="text-sm text-brand-mute">{product.desc}</p>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#004A75]">
                  View piece <Icon name="arrow_forward" className="text-sm" />
                </span>
              </HashLink>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
