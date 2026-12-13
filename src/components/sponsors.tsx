import React from "react";
import { Reveal, SectionHeader } from "./ui";

import sbi from "../assets/sbi.jpg";
import union from "../assets/union2.jpg";
import unstop from "../assets/clg.jpg";
import rao from "../assets/rao.png";
import pankhuri from "../assets/pankhuri.jpg";
import suzuki from "../assets/suzuki.png";
import presto from "../assets/vision.png";
import resonance from "../assets/coaching.jpg";

// zoom: some logo files have wide transparent padding around a small mark.
const sponsors: { name: string; logo: string; zoom?: number }[] = [
  { name: "SBI", logo: sbi },
  { name: "union", logo: union },
  { name: "resonance", logo: resonance },
  { name: "unstop", logo: unstop },
  { name: "Rao IAS", logo: rao },
  { name: "Pankhuri", logo: pankhuri },
  { name: "Presto", logo: presto, zoom: 2.4 },
  { name: "Suzuki", logo: suzuki, zoom: 2.4 },
];

const Sponsors: React.FC = () => (
  <section className="section border-t border-paper-100/10 bg-forest-900">
    <div className="page">
      <SectionHeader
        eyebrow="Previous sponsors"
        title={
          <>
            Our <span className="text-paper-300">sponsors</span>
          </>
        }
      />

      <ul className="grid grid-cols-2 gap-px border border-paper-100/15 bg-paper-100/15 sm:grid-cols-4">
        {sponsors.map((s, i) => (
          <li key={s.name}>
            <Reveal delay={(i % 4) * 0.05} className="h-full">
              <div className="paper-surface flex h-32 items-center justify-center overflow-hidden p-6 md:h-40">
                <img
                  src={s.logo}
                  alt={s.name}
                  style={s.zoom ? { transform: `scale(${s.zoom})` } : undefined}
                  className="max-h-16 w-auto object-contain mix-blend-multiply grayscale transition-[filter] duration-300 hover:grayscale-0 md:max-h-20"
                />
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Sponsors;
