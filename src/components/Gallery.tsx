import { Camera, Play, Award, Users } from 'lucide-react';
import events from '../assets/events.jpg';
import closingCeremony from '../assets/closing-ceremony.webp';
import secretariatGroup from '../assets/secretariat-group.webp';
import delegate from '../assets/delegate.jpg';
import IAS from '../assets/IAS.jpg';
import session from '../assets/session.jpg';
import { CountUp, Reveal, SectionHeader } from './ui';
const Gallery = () => {
  const galleryItems = [
    {
      type: 'image',
      src: events,
      title: 'Cultural Evening',
      description: 'Celebrating diversity and unity'
    },
    {
      type: 'image',
      src: closingCeremony,
      title: 'Closing Ceremony',
      description: 'Memorable events with an amazing team'
    },
    {
      type: 'image',
      src: secretariatGroup,
      // The group stands in the lower part of this photo; keep them in frame.
      position: 'center 68%',
      title: 'The Secretariat',
      description: 'Building connections and friendships'
    },
    {
      type: 'image',
      src: delegate,
      title: 'Award Ceremony',
      description: 'Recognizing outstanding delegates'
    },
    {
      type: 'image',
      src: IAS,
      title: 'Guest Session',
      description: 'Inspiring talk by IAS Officer'
    },
    {
      type: 'image',
      src: session,
      title: 'Committee Sessions',
      description: 'Memorable conclusion to an amazing conference'
    }
  ];

  const highlights = [
    {
      icon: Users,
      title: 'Previous Editions',
      value: '14',
      description: 'Years of successful conferences'
    },
    {
      icon: Camera,
      title: 'Photos Captured',
      value: '5000+',
      description: 'Memorable moments documented'
    },
    {
      icon: Award,
      title: 'Awards Given',
      value: '200+',
      description: 'Outstanding delegates recognized'
    },
    {
      icon: Play,
      title: 'Video Coverage',
      value: '50+',
      description: 'Hours of conference footage'
    }
  ];

  // Bento layout: first frame large, the rest fill around it.
  const spans = [
    "md:col-span-4 md:row-span-2",
    "md:col-span-2",
    "md:col-span-2",
    "md:col-span-2",
    "md:col-span-2",
    "md:col-span-2",
  ];

  return (
    <section id="gallery" className="section bg-forest-950">
      <div className="page">
        <SectionHeader
          eyebrow="Gallery"
          title={
            <>
              From the
              <br />
              <span className="text-paper-300">archives</span>
            </>
          }
          lede="Moments from previous editions of IIT BHU MUN."
        />

        <div className="grid auto-rows-[15rem] gap-3 md:auto-rows-[13rem] md:grid-cols-6 lg:auto-rows-[15rem]">
          {galleryItems.map((item, index) => (
            <Reveal key={item.title} delay={(index % 3) * 0.05} className={spans[index] ?? "md:col-span-2"}>
              <figure className="group relative h-full overflow-hidden bg-forest-800">
                <img
                  src={item.src}
                  alt={item.title}
                  style={'position' in item ? { objectPosition: item.position } : undefined}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale-[25%] transition duration-700 group-hover:scale-[1.04] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/10 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <div>
                    <p className="font-display text-2xl uppercase leading-none text-paper-50 md:text-[1.7rem]">
                      {item.title}
                    </p>
                    <p className="mt-1.5 text-[13px] text-paper-100/70">{item.description}</p>
                  </div>
                  <span className="text-[11px] text-paper-300 tabular">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20">
          <dl className="grid grid-cols-2 border-l border-t border-paper-100/15 lg:grid-cols-4">
            {highlights.map((h) => (
              <div key={h.title} className="border-b border-r border-paper-100/15 p-6 md:p-8">
                <h.icon size={18} strokeWidth={1.5} className="mb-6 text-paper-300" />
                <dd className="font-display text-5xl leading-none text-paper-50 tabular md:text-6xl">
                  <CountUp value={h.value} />
                </dd>
                <dt className="mt-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-paper-200">
                  {h.title}
                </dt>
                <p className="mt-1 text-[13px] text-paper-100/55">{h.description}</p>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
};

export default Gallery;
