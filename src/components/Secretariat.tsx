import { Reveal, SectionHeader } from "./ui";
import ujjwalImg from "../assets/ujjwal.webp";
import ananyaImg from "../assets/ananya.webp";
import prakharImg from "../assets/prakhar.webp";
import kalashImg from "../assets/kalash.webp";
import deputySgImg from "../assets/deputy-sg.webp";
import aishwaryaImg from "../assets/aishwarya.webp";
import vanshImg from "../assets/vansh.webp";
import maharshiImg from "../assets/maharshi.webp";
const Secretariat = () => {
  const secretariatMembers = [
    {
      name: "Kalash Khobragade",
      position: "Secretary General",
      image: kalashImg,
    },
    {
      name: "Dhirgayu Khatrikar",
      position: "Deputy Secretary General",
      image: deputySgImg,
    },
    {
      name: "Prakhar Vedant",
      position: "Director General",
      image: prakharImg,
    },
    {
      name: "Ujjwal Kumar Nath",
      position: "Head of Committee Affairs",
      image: ujjwalImg,
    },
    {
      name: "Aishwarya Pandey",
      position: "Head of Marketing",
      image: aishwaryaImg,
    },
    {
      name: "Vansh Agarwal",
      position: "Head of Operations",
      image: vanshImg,
    },
    {
      name: "Maharshi Patle",
      position: "Head of Public Relations",
      image: maharshiImg,
    },
    {
      name: "Ananya Jhajharia",
      position: "Head of Creative Affairs",
      image: ananyaImg,
    },
  ];

  // Leadership (SG, Deputy SG, DG) featured on top; the five heads sit in one row below.
  const leadership = secretariatMembers.slice(0, 3);
  const rest = secretariatMembers.slice(3);

  return (
    <section id="secretariat" className="section bg-forest-950">
      <div className="page">
        <SectionHeader
          eyebrow="Secretariat"
          title={
            <>
              The people behind
              <br />
              <span className="text-paper-300">the conference</span>
            </>
          }
          lede="The secretariat plans every committee, session and detail of the conference."
        />

        <div className="mb-14 grid gap-8 border-b border-paper-100/15 pb-14 md:grid-cols-3 lg:gap-10">
          {leadership.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.08}>
              <figure className="grid grid-cols-[minmax(0,9rem)_1fr] items-end gap-5 md:grid-cols-1 md:items-start">
                <div className="aspect-[4/5] overflow-hidden bg-forest-800">
                  <img
                    src={m.image}
                    alt={m.name}
                    className="h-full w-full object-cover grayscale-[35%] transition duration-500 hover:grayscale-0"
                  />
                </div>
                <figcaption className="md:border-t md:border-paper-100/15 md:pt-4">
                  <p className="eyebrow">{m.position}</p>
                  <p className="display mt-3 text-4xl lg:text-5xl">{m.name}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <ul className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-6">
          {rest.map((m, i) => (
            <li key={m.name}>
              <Reveal delay={(i % 4) * 0.05}>
                <figure className="group">
                  <div className="aspect-[4/5] overflow-hidden bg-forest-800">
                    <img
                      src={m.image}
                      alt={m.name}
                      loading="lazy"
                      className="h-full w-full object-cover grayscale-[35%] transition duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
                    />
                  </div>
                  <figcaption className="mt-4 border-t border-paper-100/15 pt-3">
                    <p className="font-medium text-paper-50">{m.name}</p>
                    <p className="mt-0.5 text-[13px] text-paper-300">{m.position}</p>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Secretariat;
