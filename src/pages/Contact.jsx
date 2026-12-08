import { useState } from "react";
import { Button } from "../components/ui/button.jsx";
import { Input } from "../components/ui/input.jsx";
import { Select } from "../components/ui/select.jsx";
import { Textarea } from "../components/ui/textarea.jsx";
import Icon from "../components/Icon.jsx";

const CONTACT_INFO = [
  ["call", "Direct Studio Desk", "+63 2 8555 0142 · hello@grandsilya.ph"],
  ["architecture", "Architect & Trade Inquiries", "trade@grandsilya.ph · CAD & finish sample kits"],
  ["storefront", "Pampanga Workshop", "San Fernando, Pampanga · Mon–Sat 8:30 AM – 5:30 PM"],
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section className="mx-auto grid max-w-7xl items-start gap-8 px-4 py-12 md:px-8 lg:grid-cols-12">
      <div className="flex flex-col gap-6 lg:col-span-5">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-bold text-brand-b">STUDIO &amp; TRADE DESK</span>
          <h1 className="text-[32px] font-bold text-brand-strong md:text-[56px] md:leading-[62px]">
            Contact us
          </h1>
          <p>
            Questions on custom timber dimensions, delivery lead times, or architect trade accounts?
            Reach our Pampanga and Makati team directly.
          </p>
        </div>
        <div className="flex flex-col gap-4 rounded-xl bg-brand-soft p-6">
          {CONTACT_INFO.map(([icon, title, detail], index) => (
            <div key={title} className={`flex flex-col gap-1 ${index ? "border-t border-brand-line pt-3" : ""}`}>
              <span className="flex items-center gap-2 text-sm font-bold text-brand-strong">
                <Icon name={icon} className="text-[#004A75]" />
                {title}
              </span>
              <span className="text-sm">{detail}</span>
            </div>
          ))}
        </div>
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSent(true);
        }}
        className="flex flex-col gap-4 rounded-xl border border-brand-line bg-brand-soft p-6 md:p-8 lg:col-span-7"
      >
        <h2 className="text-2xl font-bold text-brand-strong md:text-[28px]">Send an inquiry</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1 text-sm font-bold text-brand-strong">
            Full name
            <Input required placeholder="Elena Reyes" />
          </label>
          <label className="flex flex-col gap-1 text-sm font-bold text-brand-strong">
            Email address
            <Input type="email" required placeholder="elena@example.com" />
          </label>
        </div>
        <label className="flex flex-col gap-1 text-sm font-bold text-brand-strong">
          Inquiry topic
          <Select defaultValue="custom">
            <option value="custom">Custom timber sizing &amp; upholstery</option>
            <option value="order">Existing order &amp; delivery</option>
            <option value="trade">Architect &amp; interior trade account</option>
            <option value="showroom">General showroom question</option>
          </Select>
        </label>
        <label className="flex flex-col gap-1 text-sm font-bold text-brand-strong">
          Message
          <Textarea
            rows={4}
            required
            placeholder="Share piece names, room dimensions, or preferred delivery city..."
          />
        </label>
        <Button type="submit">Send inquiry</Button>
        {sent && (
          <p role="status" className="text-sm text-[#004A75]">
            Demo only: connect a form service to submit inquiries to the studio.
          </p>
        )}
      </form>
    </section>
  );
}
