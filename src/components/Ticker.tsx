import React from "react";
import { Link } from "react-router-dom";
import { committees } from "../data/committees";

/** Cream newsprint band with the committees scrolling past, like a wire ticker. */
const Ticker: React.FC = () => {
  return (
    <Link
      to="/committees"
      aria-label="See all committees"
      className="paper-surface group relative block overflow-hidden border-y border-forest-900/20"
    >
      <div className="ticker flex w-max items-center py-3 group-hover:[animation-play-state:paused]">
        {/* Two identical runs so the loop is seamless */}
        {[0, 1].map((run) => (
          <ul key={run} className="flex shrink-0 items-center" aria-hidden={run === 1}>
            {committees.map((c) => (
              <li key={`${run}-${c.acronym}`} className="flex items-center">
                <span className="font-display text-xl uppercase tracking-wide text-forest-900 md:text-2xl">
                  {c.acronym}
                </span>
                <span className="ml-3 hidden text-[11px] font-semibold uppercase tracking-[0.16em] text-forest-900/55 sm:inline">
                  {c.name}
                </span>
                <span className="mx-6 text-forest-900/35 md:mx-8" aria-hidden>
                  ✦
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </Link>
  );
};

export default Ticker;
