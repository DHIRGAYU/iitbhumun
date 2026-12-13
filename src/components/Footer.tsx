import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import logo from "../assets/logo.png";
import { EVENT } from "../config/event";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Committees", href: "/committees" },
  { name: "Secretariat", href: "/secretariat" },
  { name: "Gallery", href: "/gallery" },
  { name: "Partners", href: "/sponsors" },
  { name: "FAQ", href: "/faq" },
];

const socialLinks = [
  { name: "Instagram", href: "https://www.instagram.com/iitbhu_mun/?hl=en", icon: Instagram },
  { name: "LinkedIn", href: "https://in.linkedin.com/company/iitbhumun", icon: Linkedin },
  { name: "Facebook", href: "https://www.facebook.com/iitbhumun", icon: Facebook },
  { name: "Twitter", href: "https://www.twitter.com/iitbhumun", icon: Twitter },
];

const Footer: React.FC = () => (
  <footer className="relative overflow-hidden border-t border-paper-100/10 bg-forest-950">
    <div className="page pt-20">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <img src={logo} alt="" className="h-12 w-12 object-contain" />
            <div className="leading-none">
              <span className="block font-display text-2xl uppercase text-paper-50">
                {EVENT.name}
              </span>
              <span className="mt-1 block text-[10px] font-semibold uppercase tracking-eyebrow text-paper-300">
                {EVENT.edition}
              </span>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-paper-100/60">
            Three days of debate, diplomacy and resolution at {EVENT.venue}.
            Join us for the {EVENT.edition.toLowerCase()}, {EVENT.datesShort}.
          </p>
        </div>

        <div className="md:col-span-2">
          <h4 className="eyebrow mb-5">Explore</h4>
          <ul className="space-y-3">
            {quickLinks.map((l) => (
              <li key={l.name}>
                <Link
                  to={l.href}
                  className="text-sm text-paper-100/70 transition-colors hover:text-paper-50"
                >
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h4 className="eyebrow mb-5">Contact</h4>
          <dl className="space-y-4 text-sm">
            <div>
              <dt className="text-paper-100/40">Email</dt>
              <dd>
                <a
                  href={`mailto:${EVENT.email}`}
                  className="text-paper-100/80 underline decoration-paper-100/25 underline-offset-4 transition-colors hover:text-paper-50 hover:decoration-paper-200"
                >
                  {EVENT.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-paper-100/40">Venue</dt>
              <dd className="text-paper-100/80">{EVENT.venue}, India</dd>
            </div>
            <div>
              <dt className="text-paper-100/40">Dates</dt>
              <dd className="text-paper-100/80">{EVENT.datesLong}</dd>
            </div>
          </dl>
        </div>

        <div className="md:col-span-2">
          <h4 className="eyebrow mb-5">Follow</h4>
          <ul className="space-y-3">
            {socialLinks.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm text-paper-100/70 transition-colors hover:text-paper-50"
                >
                  <s.icon size={15} className="text-paper-300" />
                  {s.name}
                  <ArrowUpRight
                    size={13}
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div
        aria-hidden
        className="mt-20 select-none whitespace-nowrap text-center font-display text-[19vw] uppercase leading-[0.8] text-paper-100/[0.06] lg:text-[15.5rem]"
      >
        {EVENT.name}
      </div>

      <div className="flex flex-col gap-3 border-t border-paper-100/10 py-6 text-xs text-paper-100/45 sm:flex-row sm:items-center sm:justify-between">
        <p>© {EVENT.year} IIT (BHU) Model United Nations</p>
        <p className="font-serif text-sm italic text-paper-100/55">{EVENT.tagline}</p>
      </div>
    </div>
  </footer>
);

export default Footer;
