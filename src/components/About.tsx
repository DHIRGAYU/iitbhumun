import React from "react";
import { EVENT } from "../config/event";
import { CountUp, Reveal, SectionHeader } from "./ui";

const stats = [
  { value: "5400+", label: "Delegates hosted" },
  { value: "31", label: "Nationalities" },
  { value: "8", label: "Committees" },
  { value: "14", label: "Editions so far" },
];

const pillars = [
  {
    title: "Our mission",
    body: `${EVENT.name} ${EVENT.year} aims to foster diplomatic skill, critical thinking and global awareness among young minds. We give students a platform to engage with contemporary international issues and build solutions through debate and negotiation.`,
  },
  {
    title: "Why IIT BHU MUN",
    body: "Over more than a decade of conferences, IIT BHU MUN has become a leading platform for diplomatic discourse. Our focus on rigorous committees, experienced chairs and a welcoming floor makes it a first choice for aspiring diplomats.",
  },
];

const About: React.FC = () => (
  <section id="about" className="section bg-forest-950">
    <div className="page">
      <SectionHeader
        index="01"
        eyebrow="About"
        title={
          <>
            Where young diplomats
            <br />
            <span className="text-paper-300">find their voice</span>
          </>
        }
        lede="One of India's longest-running student Model United Nations conferences, hosted on the campus of IIT (BHU), Varanasi."
      />

      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="space-y-10 lg:col-span-7">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <article className="grid gap-3 border-t border-paper-100/15 pt-6 sm:grid-cols-[10rem_1fr] sm:gap-8">
                <h3 className="eyebrow pt-1 text-paper-200">{p.title}</h3>
                <p className="leading-relaxed text-paper-100/75">{p.body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="lg:col-span-5" delay={0.1}>
          <dl className="grid grid-cols-2 border-l border-t border-paper-100/15">
            {stats.map((s) => (
              <div key={s.label} className="border-b border-r border-paper-100/15 p-6 md:p-8">
                <dd className="font-display text-5xl leading-none text-paper-50 tabular md:text-6xl">
                  <CountUp value={s.value} />
                </dd>
                <dt className="mt-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-paper-300">
                  {s.label}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </div>
  </section>
);

export default About;
