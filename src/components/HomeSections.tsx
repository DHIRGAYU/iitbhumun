import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Instagram } from "lucide-react";
import { committees } from "../data/committees";
import { EVENT } from "../config/event";
import { Reveal, SectionHeader } from "./ui";
import culturalEvening from "../assets/events.jpg";
import closingCeremony from "../assets/closing-ceremony.webp";
import committeeSession from "../assets/session.jpg";

/** Home: every committee as a large row that inverts to cream on hover. */
export const CommitteeIndex: React.FC = () => (
  <section className="section border-t border-paper-100/10 bg-forest-950">
    <div className="page">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeader
          index="02"
          eyebrow="Committees"
          title={
            <>
              {committees.length} committees.
              <br />
              <span className="text-paper-300">Pick your floor.</span>
            </>
          }
          className="!mb-0"
        />
        <Reveal>
          <Link to="/committees" className="btn-ghost group shrink-0">
            Agendas and details
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>

      <ul className="mt-12 border-t border-paper-100/15 md:mt-16">
        {committees.map((c, i) => (
          <li key={c.acronym}>
            <Link
              to={`/committees#${c.acronym.toLowerCase()}`}
              className="group relative grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 overflow-hidden border-b border-paper-100/15 py-5 md:grid-cols-[4rem_minmax(0,16rem)_1fr_auto] md:gap-8 md:py-6"
            >
              {/* Cream fill that wipes in from the left on hover */}
              <span
                aria-hidden
                className="paper-surface absolute inset-0 -z-0 origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />
              <span className="relative text-xs text-paper-300 tabular transition-colors duration-300 group-hover:text-forest-700 md:pl-4">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="relative font-display text-4xl uppercase leading-none text-paper-50 transition-colors duration-300 group-hover:text-forest-900 md:text-6xl">
                {c.acronym}
              </span>
              <span className="relative hidden text-base text-paper-100/65 transition-colors duration-300 group-hover:text-forest-900/80 md:block">
                {c.name}
              </span>
              <ArrowUpRight
                size={22}
                strokeWidth={1.5}
                className="relative text-paper-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest-900 md:mr-4"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

const moments = [
  { src: culturalEvening, title: "Cultural Evening" },
  { src: committeeSession, title: "Committee Sessions" },
  { src: closingCeremony, title: "Closing Ceremony" },
];

/** Home: three frames from past editions, linking to the full gallery. */
export const GalleryTeaser: React.FC = () => (
  <section className="section bg-forest-950">
    <div className="page">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeader
          index="04"
          eyebrow="Gallery"
          title={
            <>
              Fourteen editions
              <br />
              <span className="text-paper-300">of memories</span>
            </>
          }
          className="!mb-0"
        />
        <Reveal>
          <Link to="/gallery" className="btn-ghost group shrink-0">
            Open the gallery
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-3 md:mt-16 md:grid-cols-12">
        {moments.map((m, i) => (
          <Reveal
            key={m.title}
            delay={i * 0.08}
            className={i === 0 ? "md:col-span-6" : "md:col-span-3"}
          >
            <Link to="/gallery" className="group relative block h-72 overflow-hidden bg-forest-800 md:h-[26rem]">
              <img
                src={m.src}
                alt={m.title}
                loading="lazy"
                className="h-full w-full object-cover grayscale-[30%] transition duration-700 group-hover:scale-[1.05] group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-transparent to-transparent" />
              <p className="absolute bottom-0 left-0 p-5 font-display text-2xl uppercase text-paper-50">
                {m.title}
              </p>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

/** Home: closing call to action on a cream newsprint band. */
export const FinalCTA: React.FC = () => (
  <section className="paper-surface relative overflow-hidden">
    {/* Oversized edition number behind the copy */}
    <span
      aria-hidden
      className="pointer-events-none absolute -right-6 -top-10 select-none font-display text-[16rem] leading-none text-forest-900/[0.06] md:text-[26rem]"
    >
      XV
    </span>

    <div className="page relative py-20 md:py-28">
      <Reveal>
        <p className="mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-eyebrow text-forest-700">
          <span className="h-px w-8 bg-forest-700/50" />
          {EVENT.edition} · {EVENT.venue}
        </p>
        <h2 className="font-display text-6xl uppercase leading-[0.9] text-forest-900 sm:text-7xl md:text-[8.5rem]">
          Take the floor.
        </h2>
        <p className="mt-6 max-w-xl font-serif text-2xl italic leading-snug text-forest-900/75 md:text-3xl">
          {EVENT.datesLong}. {!EVENT.registrationOpen && `Registrations for the ${EVENT.edition.toLowerCase()} open soon.`}
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="https://www.instagram.com/iitbhu_mun/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-forest-900 text-paper-50 hover:bg-forest-700"
          >
            <Instagram size={16} />
            {EVENT.registrationOpen ? "Follow on Instagram" : "Follow for the announcement"}
          </a>
          <Link
            to="/faq"
            className="btn border border-forest-900/30 text-forest-900 hover:border-forest-900 hover:bg-forest-900/5"
          >
            Read the FAQ
          </Link>
        </div>
      </Reveal>
    </div>
  </section>
);
