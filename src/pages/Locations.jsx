import { useState } from "react";
import { SHOWROOMS } from "../data/siteData.js";
import AssetImage from "../components/AssetImage.jsx";
import Icon from "../components/Icon.jsx";
import { Button } from "../components/ui/button.jsx";
import { Card } from "../components/ui/card.jsx";
import { Input } from "../components/ui/input.jsx";
import { Select } from "../components/ui/select.jsx";

export default function Locations() {
  const [form, setForm] = useState({ room: "makati", date: "", email: "" });
  const [sent, setSent] = useState(false);

  function updateField(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  return (
    <>
      <section className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-12 md:px-8">
        <span className="text-xs font-bold text-brand-b">SHOWROOMS &amp; GALLERIES</span>
        <h1 className="text-[32px] font-bold text-brand-strong md:text-[56px] md:leading-[62px]">
          Visit our showrooms
        </h1>
        <p className="max-w-2xl">
          Walk through full-scale living and dining setups, compare timber grains, and consult with
          our specialists in Makati or Cebu.
        </p>
      </section>
      <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-12 md:px-8 lg:grid-cols-2">
        {SHOWROOMS.map((showroom) => (
          <Card
            as="article"
            key={showroom.id}
            className="flex flex-col gap-4 border-0 bg-brand-soft p-6"
          >
            <div className="h-52 overflow-hidden rounded-xl bg-brand-soft md:h-64">
              <AssetImage
                name={showroom.img}
                alt={`${showroom.name} interior`}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <span className="text-xs font-bold text-[#004A75]">{showroom.tag}</span>
              <h2 className="text-2xl font-bold text-brand-strong md:text-[28px]">
                {showroom.name}
              </h2>
            </div>
            <p className="flex gap-2 text-sm">
              <Icon name="location_on" className="text-[#004A75]" />
              {showroom.addr}
            </p>
            <div className="flex flex-col gap-1 border-t border-brand-line pt-3 text-sm">
              <span className="flex items-center gap-2 font-bold text-brand-strong">
                <Icon name="schedule" className="text-base text-[#004A75]" />
                {showroom.hours}
              </span>
              <span className="flex items-center gap-2 text-brand-mute">
                <Icon name="call" className="text-base text-[#004A75]" />
                {showroom.contact}
              </span>
            </div>
            <a
              href="#book-visit"
              onClick={(event) => {
                event.preventDefault();
                updateField("room", showroom.id);
                document.getElementById("book-visit")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="mt-auto inline-flex self-start rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/80"
            >
              Schedule {showroom.id === "makati" ? "Makati" : "Cebu"} visit
            </a>
          </Card>
        ))}
      </section>
      <section id="book-visit" className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="grid gap-8 rounded-xl bg-brand-soft p-6 md:p-8 lg:grid-cols-12">
          <div className="flex flex-col gap-2 lg:col-span-5">
            <span className="text-xs font-bold text-[#004A75]">PRIVATE CONSULTATIONS</span>
            <h2 className="text-3xl font-bold text-brand-strong md:text-[40px]">
              Book a showroom visit
            </h2>
            <p>Bring your floor plan or room measurements for a 45-minute material and sizing session.</p>
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
            className="grid gap-4 rounded-xl border border-brand-line bg-white p-6 sm:grid-cols-2 lg:col-span-7"
          >
            <label className="flex flex-col gap-1 text-sm font-bold text-brand-strong sm:col-span-2">
              Showroom
              <Select value={form.room} onChange={(event) => updateField("room", event.target.value)}>
                {SHOWROOMS.map((showroom) => (
                  <option key={showroom.id} value={showroom.id}>
                    {showroom.name}
                  </option>
                ))}
              </Select>
            </label>
            <label className="flex flex-col gap-1 text-sm font-bold text-brand-strong">
              Preferred date
              <Input
                type="date"
                required
                value={form.date}
                onChange={(event) => updateField("date", event.target.value)}
              />
            </label>
            <label className="flex flex-col gap-1 text-sm font-bold text-brand-strong">
              Email address
              <Input
                type="email"
                required
                placeholder="you@example.com"
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
              />
            </label>
            <Button type="submit" className="sm:col-span-2">
              <Icon name="calendar_today" className="text-base" />
              Confirm showroom visit
            </Button>
            {sent && (
              <p role="status" className="text-sm text-brand-b sm:col-span-2">
                Demo only: connect a form service to submit appointment requests.
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
