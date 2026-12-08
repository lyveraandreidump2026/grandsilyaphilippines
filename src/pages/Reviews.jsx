import { REVIEWS } from "../data/siteData.js";
import { Card } from "../components/ui/card.jsx";
import Icon from "../components/Icon.jsx";

const STATS = [
  ["star", "4.9 / 5.0", "Average rating"],
  ["verified", "148", "Verified homes"],
  ["local_shipping", "98%", "On-time delivery"],
];

export default function Reviews() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-end gap-8 px-4 py-12 md:px-8 lg:grid-cols-2">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-bold text-brand-b">VERIFIED CLIENT INSTALLATIONS</span>
          <h1 className="text-[32px] font-bold text-brand-strong md:text-[56px] md:leading-[62px]">
            Client reviews
          </h1>
          <p>
            Feedback from homeowners, interior architects, and hospitality studios across Metro
            Manila and Cebu.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {STATS.map(([icon, value, label]) => (
            <Card key={label} className="flex flex-col gap-1 border-0 bg-brand-soft p-4 md:p-6">
              <Icon name={icon} className="text-xl text-[#004A75]" />
              <span className="text-lg font-bold tabular-nums text-brand-strong md:text-[28px]">
                {value}
              </span>
              <span className="text-xs text-brand-mute md:text-sm">{label}</span>
            </Card>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl border-t border-brand-line px-4 py-12 md:px-8">
        <h2 className="mb-8 text-3xl font-bold text-brand-strong md:text-[40px]">
          What Our <span className="text-brand-mute">Clients</span> Say
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <Card
              as="article"
              key={review.name}
              className="flex h-full flex-col justify-between gap-8 border-0 bg-brand-soft p-6 md:p-8"
            >
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white font-bold text-brand-strong">
                    {review.name.split(" ").pop()[0]}
                  </div>
                  <span className="rounded-full border border-brand-line bg-white px-3 py-1.5 text-xs font-bold text-brand-strong">
                    {review.item}
                  </span>
                </div>
                <Icon name="format_quote" className="rotate-180 !text-4xl text-brand-b" />
                <p className="text-lg font-bold text-brand-strong">{review.quote}</p>
              </div>
              <footer className="border-l border-brand-line pl-4 text-sm">
                <div className="font-bold text-brand-strong">{review.name}</div>
                <div className="text-brand-mute">{review.role}</div>
              </footer>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
