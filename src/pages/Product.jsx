import { useState } from "react";
import { PRODUCTS, FACEBOOK_URL, formatPrice } from "../data/siteData.js";
import AssetImage from "../components/AssetImage.jsx";
import HashLink from "../components/HashLink.jsx";
import Icon from "../components/Icon.jsx";
import ProductGrid from "../components/ProductGrid.jsx";
import { buttonVariants } from "../components/ui/button-variants.js";
import { cn } from "../lib/utils.js";

export default function Product({ slug }) {
  const product = PRODUCTS.find((item) => item.slug === slug) ?? PRODUCTS[0];
  const gallery = [
    [product.img, "Studio Profile"],
    ["showroom_makati", "Makati Showroom"],
    ["hero_living_room", "Living Pairing"],
  ];
  const [slide, setSlide] = useState(0);
  const [finish, setFinish] = useState(0);

  function goToSlide(index) {
    setSlide((index + gallery.length) % gallery.length);
  }

  const arrowClass =
    "absolute top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-brand-line bg-white/90 shadow-sm hover:bg-white";

  return (
    <>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 pb-3 pt-6 text-sm md:px-8">
        <HashLink to="/collections" className="inline-flex items-center gap-1 font-bold hover:text-brand-b">
          <Icon name="arrow_back" className="text-base" />
          Back to Collections
        </HashLink>
        <span className="text-xs font-bold text-brand-mute">Collections / {product.label}</span>
      </div>
      <section className="mx-auto grid max-w-7xl gap-8 px-4 pb-12 md:px-8 lg:grid-cols-12">
        <div className="flex flex-col gap-3 lg:col-span-7">
          <div className="relative h-72 overflow-hidden rounded-xl bg-brand-soft md:h-[28rem]">
            <AssetImage
              key={gallery[slide][0]}
              name={gallery[slide][0]}
              alt={`${product.name} — ${gallery[slide][1]}`}
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => goToSlide(slide - 1)}
              className={cn(arrowClass, "left-4")}
            >
              <Icon name="chevron_left" />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => goToSlide(slide + 1)}
              className={cn(arrowClass, "right-4")}
            >
              <Icon name="chevron_right" />
            </button>
            <div className="absolute inset-x-0 bottom-4 flex justify-center">
              <div className="flex items-center gap-1.5 rounded-full border border-brand-line bg-white/90 px-3 py-2">
                {gallery.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    aria-label={`View image ${index + 1}`}
                    aria-pressed={slide === index}
                    onClick={() => setSlide(index)}
                    className={cn(
                      "h-2 rounded-full transition-all",
                      slide === index ? "w-5 bg-brand-b" : "w-2 bg-brand-line",
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {gallery.map(([name, label], index) => (
              <button
                key={name}
                type="button"
                aria-label={`View image ${index + 1}`}
                aria-pressed={slide === index}
                onClick={() => setSlide(index)}
                className={cn(
                  "h-20 overflow-hidden rounded-xl bg-brand-soft md:h-24",
                  slide === index
                    ? "border-2 border-brand-b"
                    : "border border-brand-line hover:border-brand-strong",
                )}
              >
                <AssetImage
                  key={name}
                  name={name}
                  alt={`${product.name} — ${label}`}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-6 lg:col-span-5">
          <div className="flex flex-col gap-1">
            <span className="text-sm font-bold text-[#004A75]">{product.label}</span>
            <h1 className="text-[28px] font-bold leading-tight text-brand-strong md:text-[40px] md:leading-[48px]">
              {product.name}
            </h1>
            <div className="flex flex-wrap items-baseline gap-3 pt-1">
              <span className="text-[28px] font-bold tabular-nums text-brand-strong">
                {formatPrice(product.price)}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F2FF] px-2.5 py-1 text-xs font-bold text-[#001D32]">
                <Icon name="verified" className="text-sm" />
                In stock · Ships in 3–5 days
              </span>
            </div>
          </div>
          <p className="text-base leading-relaxed">{product.desc}</p>
          <div className="flex flex-col gap-2 border-t border-brand-line pt-3">
            <div className="flex justify-between text-sm">
              <span className="font-bold text-brand-strong">Finish</span>
              <span className="text-brand-mute">{product.finishes[finish]}</span>
            </div>
            <div role="group" aria-label="Select finish" className="flex flex-wrap gap-2">
              {product.finishes.map((item, index) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={finish === index}
                  onClick={() => setFinish(index)}
                  className={cn(
                    "rounded-full px-4 py-2 text-xs font-bold",
                    finish === index
                      ? "bg-brand-b text-white"
                      : "border border-brand-line bg-white hover:border-brand-strong",
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-4 rounded-xl bg-brand-soft p-4 text-sm">
            <div>
              <dt className="text-xs font-bold text-brand-mute">Dimensions</dt>
              <dd className="tabular-nums text-brand-strong">{product.dims}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold text-brand-mute">Warranty</dt>
              <dd className="text-brand-strong">10-Year Structural</dd>
            </div>
            <div className="col-span-2 border-t border-brand-line pt-2">
              <dt className="text-xs font-bold text-brand-mute">Materials</dt>
              <dd className="text-brand-strong">{product.mat}</dd>
            </div>
          </dl>
          <div className="flex flex-col gap-2">
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants()}
            >
              Order via Facebook
            </a>
            <HashLink to="/locations" className={buttonVariants({ variant: "outline" })}>
              <Icon name="calendar_today" className="text-base" />
              Experience in Makati or Cebu showroom
            </HashLink>
          </div>
        </div>
      </section>
      <div className="border-t border-brand-line">
        <ProductGrid activeSlug={product.slug} />
      </div>
    </>
  );
}
