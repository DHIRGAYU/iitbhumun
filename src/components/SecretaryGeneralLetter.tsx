import React from "react";
import { EVENT } from "../config/event";
import { Reveal, SectionHeader } from "./ui";

const SecretaryGeneralLetter: React.FC = () => (
  <section className="section hatch border-t border-paper-100/10 bg-forest-900">
    <div className="page">
      <SectionHeader
        index="03"
        eyebrow="From the Secretariat"
        title={
          <>
            A letter from the
            <br />
            <span className="text-paper-300">Secretary-General</span>
          </>
        }
      />

      <Reveal>
        <article className="paper-surface relative mx-auto max-w-3xl px-7 py-10 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.7)] sm:px-12 md:px-16 md:py-14">
          {/* Masthead line, like a dispatch */}
          <div className="mb-8 flex items-center justify-between border-b border-forest-900/20 pb-4 text-[10px] font-semibold uppercase tracking-eyebrow text-forest-900/60">
            <span>{EVENT.name}</span>
            <span>{EVENT.edition}</span>
          </div>

          <div className="space-y-5 font-serif text-xl leading-relaxed text-forest-900/90 md:text-[1.35rem]">
            <p>Dear Delegates, Faculty Advisors, and Esteemed Guests,</p>
            <p>
              It gives me immense pleasure to welcome you all to the IIT BHU Model
              United Nations {EVENT.year}. Over the years, this conference has
              grown into a beacon of diplomacy, debate and dialogue, bringing
              together some of the brightest minds from across the nation.
            </p>
            <p>
              At IIT BHU MUN, we believe in empowering youth to think critically,
              engage meaningfully and propose innovative solutions to the world's
              most pressing challenges. This year, our secretariat has worked
              tirelessly to design committees and agendas that reflect
              contemporary global issues while encouraging diverse perspectives
              and inclusive participation.
            </p>
            <p>
              As you step into this simulation of diplomacy, I urge you to embody
              the spirit of cooperation, respect and intellectual curiosity. May
              this conference strengthen your leadership, broaden your worldview
              and inspire you to make a lasting impact beyond these walls.
            </p>
            <p>
              I look forward to witnessing the remarkable discussions,
              resolutions and friendships that will emerge during this journey.
            </p>
          </div>

          <footer className="mt-10 border-t border-forest-900/20 pt-6">
            <p className="font-serif text-lg italic text-forest-900/70">Sincerely,</p>
            <p className="mt-1 font-display text-3xl uppercase text-forest-900">
              Kalash Khobragade
            </p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest-700/80">
              Secretary-General, {EVENT.name}
            </p>
          </footer>
        </article>
      </Reveal>
    </div>
  </section>
);

export default SecretaryGeneralLetter;
