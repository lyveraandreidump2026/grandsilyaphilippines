import { FACEBOOK_URL } from "../data/siteData.js";
import HashLink from "./HashLink.jsx";

function FooterColumn({ title, links }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-bold tracking-wide text-brand-strong">{title}</span>
      {links.map(([to, label]) => (
        <HashLink key={label} to={to} className="text-sm text-brand-mute hover:text-brand-b">
          {label}
        </HashLink>
      ))}
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-brand-line bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:px-8 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-3 lg:col-span-4">
          <span className="text-lg font-bold tracking-widest text-brand-strong">GRANDSILYA</span>
          <p className="max-w-xs text-sm text-brand-mute">
            Architectural Filipino furniture crafted in solid timber for modern spaces.
          </p>
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="text-brand-mute hover:text-brand-strong"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14C17.17 2.1 15.94 2 14.64 2 11.93 2 10 3.66 10 6.7v2.8H7v4h3V22h4v-8.5z" />
            </svg>
          </a>
        </div>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 lg:col-span-8">
          <FooterColumn
            title="ABOUT"
            links={[
              ["/", "Our Craft"],
              ["/locations", "Showrooms"],
              ["/reviews", "Client Reviews"],
            ]}
          />
          <FooterColumn
            title="COLLECTIONS"
            links={[
              ["/collections", "Chairs"],
              ["/collections", "Tables"],
              ["/collections", "Furnitures"],
            ]}
          />
          <FooterColumn
            title="RESOURCES"
            links={[
              ["/contact", "Trade Program"],
              ["/locations", "Book a Visit"],
              ["/contact", "Support"],
            ]}
          />
          <div className="flex flex-col gap-2 text-sm text-brand-mute">
            <span className="font-bold tracking-wide text-brand-strong">CONTACT</span>
            <span>hello@grandsilya.ph</span>
            <span>+63 2 8555 0142</span>
            <span>Makati &amp; Cebu, PH</span>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between border-t border-brand-line px-4 py-6 text-sm text-brand-mute md:px-8">
        <span>© {new Date().getFullYear()} Grandsilya Philippines. All Rights Reserved.</span>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-xs font-bold tracking-wide text-brand-strong hover:text-brand-b"
        >
          BACK TO TOP
        </button>
      </div>
    </footer>
  );
}
