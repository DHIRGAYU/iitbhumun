import { committees } from "../data/committees";
import { Reveal, SectionHeader } from "./ui";

const Committees = () => {

  const levelStyle: Record<string, string> = {
    Beginner: "border-paper-100/25 text-paper-100/80",
    Intermediate: "border-paper-300/50 text-paper-200",
    Advanced: "border-paper-200 bg-paper-200 text-forest-900",
  };

  return (
    <section id="committees" className="section bg-forest-950">
      <div className="page">
        <SectionHeader
          eyebrow="Committees"
          title={
            <>
              Eight rooms.
              <br />
              <span className="text-paper-300">One floor to hold.</span>
            </>
          }
          lede="Engage with diverse international and national bodies and tackle pressing challenges across security, rights, environment and governance."
        />

        <div className="grid border-l border-t border-paper-100/15 md:grid-cols-2">
          {committees.map((c, index) => (
            <Reveal key={c.acronym} delay={(index % 2) * 0.06}>
              <article id={c.acronym.toLowerCase()} className="group flex h-full scroll-mt-24 flex-col border-b border-r border-paper-100/15 p-6 transition-colors duration-300 hover:bg-forest-900/70 sm:p-8 md:p-10">
                <header className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="eyebrow text-paper-100/45 tabular">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="display mt-3 text-5xl md:text-6xl">{c.acronym}</h3>
                    <p className="mt-2 text-sm font-medium text-paper-200">{c.name}</p>
                  </div>
                  <div className="flex flex-col items-end gap-3">
                    <c.icon size={22} strokeWidth={1.5} className="text-paper-300" />
                    {c.level && (
                      <span
                        className={`whitespace-nowrap border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${levelStyle[c.level]}`}
                      >
                        {c.level}
                      </span>
                    )}
                  </div>
                </header>

                <p className="mt-6 text-sm leading-relaxed text-paper-100/65">{c.description}</p>

                <div className="mt-auto pt-8">
                  <h4 className="eyebrow mb-3 border-t border-paper-100/15 pt-5">
                    Agenda
                  </h4>
                  {Array.isArray(c.agenda) ? (
                    <ol className="space-y-3">
                      {c.agenda.map((point, i) => (
                        <li key={i} className="flex gap-3 font-serif text-lg leading-snug text-paper-50">
                          <span className="font-sans text-xs text-paper-300 tabular">
                            {String.fromCharCode(65 + i)}.
                          </span>
                          {point}
                        </li>
                      ))}
                    </ol>
                  ) : c.agenda === "To be announced" ? (
                    <p className="font-serif text-lg italic leading-snug text-paper-100/50">
                      To be announced
                    </p>
                  ) : (
                    <p className="font-serif text-lg leading-snug text-paper-50">{c.agenda}</p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Committees;
