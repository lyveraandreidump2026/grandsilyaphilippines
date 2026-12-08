import { useState } from "react";
import { PRODUCTS, formatPrice } from "../data/siteData.js";
import { Button } from "./ui/button.jsx";
import { buttonVariants } from "./ui/button-variants.js";
import AssetImage from "./AssetImage.jsx";
import HashLink from "./HashLink.jsx";
import { cn } from "../lib/utils.js";

export function Photo({ name, alt, className = "" }) {
  return (
    <div className={cn("overflow-hidden rounded-xl bg-brand-soft", className)}>
      <AssetImage
        name={name}
        alt={alt}
        className="h-full w-full object-cover transition-transform duration-[250ms]"
      />
    </div>
  );
}

export default function ProductGrid({ activeSlug }) {
  const [category, setCategory] = useState("all");
  const [chairType, setChairType] = useState("all");
  const products = PRODUCTS.filter(
    (product) =>
      (category === "all" || product.cat === category) &&
      (chairType === "all" || product.sub === chairType),
  );

  function chooseCategory(value) {
    setCategory(value);
    if (value !== "chairs") setChairType("all");
  }

  return (
    <section id="shop" className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
      <div className="mb-8 flex flex-col items-center gap-4 text-center">
        <h2 className="text-3xl font-bold text-brand-strong md:text-[40px]">Shop By Categories</h2>
        <div role="group" aria-label="Categories" className="flex flex-wrap items-center justify-center gap-2 text-sm font-bold">
          {["all", "chairs", "tables", "furnitures"].map((item, index) => (
            <span key={item} className="flex items-center gap-2">
              {index > 0 && <span className="text-brand-line">/</span>}
              <Button
                type="button"
                variant="ghost"
                aria-pressed={category === item}
                onClick={() => chooseCategory(item)}
                className={cn("px-2 py-1 capitalize", category === item ? "text-brand-strong" : "text-brand-mute")}
              >
                {item}
              </Button>
            </span>
          ))}
        </div>
        {(category === "all" || category === "chairs") && (
          <div role="group" aria-label="Chair types" className="flex flex-wrap justify-center gap-2">
            {["all", "office", "executive", "banquet"].map((type) => (
              <Button
                key={type}
                type="button"
                variant={chairType === type ? "default" : "outline"}
                size="sm"
                aria-pressed={chairType === type}
                onClick={() => {
                  setChairType(type);
                  if (type !== "all") setCategory("chairs");
                }}
                className="capitalize"
              >
                {type === "all" ? "All Chairs" : type}
              </Button>
            ))}
          </div>
        )}
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <HashLink
            key={product.slug}
            to={`/product/${product.slug}`}
            className="group flex flex-col gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-b"
          >
            <Photo
              name={product.img}
              alt={product.name}
              className={cn(
                "h-64 md:h-72 [&_img]:transition-transform group-hover:[&_img]:scale-105",
                activeSlug === product.slug && "ring-2 ring-brand-b",
              )}
            />
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <h3 className="font-bold text-brand-strong transition-colors group-hover:text-brand-b">
                  {product.name}
                </h3>
                <span className="text-xs font-bold text-brand-mute">{product.label}</span>
              </div>
              <span className="font-bold tabular-nums text-brand-strong">
                {formatPrice(product.price)}
              </span>
            </div>
          </HashLink>
        ))}
      </div>
      <div className="flex justify-center pt-10">
        <HashLink to="/collections" className={buttonVariants({ variant: "outline" })}>
          View All Products
        </HashLink>
      </div>
    </section>
  );
}
