import { Reveal, SectionHeader } from "./ui";
import unicImg from "../assets/UNIC.png";
import fairgazeImg from "../assets/fairgaze.png"
import unescoImg from "../assets/UNESCO.png";
import inccuImg from "../assets/INCCU.png";
const collaborators = [
  {
    name: "UN Information Centre for India and Bhutan",
    logo: unicImg, // replace with your actual image path
  },
  {
    name: "FAIRGAZE",
    logo: fairgazeImg,
  },
  {
    name: "UNESCO & INC (Government of India)",
    logo: unescoImg ,
  },
  {
    name: "Indian National Commission for Cooperation with UNESCO (INCCU)",
    logo: inccuImg,
  },
];

const Collaborators = () => (
  <section id="collaborators" className="section bg-forest-950">
    <div className="page">
      <SectionHeader
        eyebrow="Partners"
        title={
          <>
            Our <span className="text-paper-300">collaborators</span>
          </>
        }
        lede="Institutions that lend their support and expertise to the conference."
      />

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {collaborators.map((c, i) => (
          <li key={c.name}>
            <Reveal delay={i * 0.06} className="h-full">
              <figure className="flex h-full flex-col border border-paper-100/15">
                <div className="paper-surface flex h-40 items-center justify-center p-6">
                  <img src={c.logo} alt={c.name} className="max-h-24 w-auto object-contain mix-blend-multiply" />
                </div>
                <figcaption className="flex-1 p-4 text-[13px] leading-snug text-paper-100/75">
                  {c.name}
                </figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Collaborators;
