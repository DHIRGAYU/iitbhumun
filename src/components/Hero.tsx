import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import logo from "../assets/logo.png";
import Ticker from "./Ticker";
import collegeImage from "../assets/college_img.png";
import { EVENT } from "../config/event";

interface HeroProps {
  onRegisterClick: () => void;
  registrationDisabled: boolean;
  registrationLabel: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const getTimeLeft = (target: number, now: number): TimeLeft | null => {
  const distance = target - now;
  if (distance <= 0) return null;
  return {
    days: Math.floor(distance / 86_400_000),
    hours: Math.floor((distance % 86_400_000) / 3_600_000),
    minutes: Math.floor((distance % 3_600_000) / 60_000),
    seconds: Math.floor((distance % 60_000) / 1000),
  };
};

const useConferenceClock = () => {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
};

const ease = [0.22, 1, 0.36, 1] as const;

const Hero: React.FC<HeroProps> = ({ onRegisterClick, registrationDisabled, registrationLabel }) => {
  const now = useConferenceClock();
  const timeLeft = getTimeLeft(EVENT.startsAt.getTime(), now);
  const reducedMotion = useReducedMotion();
  const countdownLabel = timeLeft
    ? "Opening session in"
    : now < EVENT.endsAt.getTime() ? "The conference is in session" : "The conference has ended";

  // Slow parallax on the campus photo as the hero scrolls away.
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 900], [0, 180]);
  const bgScale = useTransform(scrollY, [0, 900], [1.06, 1.16]);
  const contentY = useTransform(scrollY, [0, 900], [0, -60]);
  const contentOpacity = useTransform(scrollY, [0, 600], [1, 0.25]);

  const titleLines = [
    { text: "IIT BHU", className: "text-paper-300" },
    { text: "Model United", className: "" },
    { text: "Nations", className: "" },
  ];

  const units = timeLeft
    ? [
        { label: "Days", value: timeLeft.days },
        { label: "Hours", value: timeLeft.hours },
        { label: "Minutes", value: timeLeft.minutes },
        { label: "Seconds", value: timeLeft.seconds },
      ]
    : [];

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-forest-950"
    >
      {/* Background: campus photo, toned into the green palette */}
      <div className="absolute inset-0 -z-10">
        <motion.img
          src={collegeImage}
          alt=""
          style={reducedMotion ? undefined : { y: bgY, scale: bgScale }}
          className="h-full w-full object-cover object-top opacity-70 grayscale will-change-transform"
        />
        <div className="absolute inset-0 bg-forest-700 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950/80 via-forest-950/40 to-forest-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/90 via-forest-950/40 to-transparent" />
        <div className="hatch absolute inset-0" />
        {/* Soft cream light from the top right, like a stage spot */}
        <div className="absolute -right-40 -top-40 h-[42rem] w-[42rem] rounded-full bg-paper-200/[0.07] blur-3xl" />
      </div>

      {/* Laurel emblem, oversized and faint */}
      {/* Outer box positions it; the image animates inside (framer owns its transform). */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-3rem] top-24 -z-[5] hidden select-none lg:block xl:right-[3%]"
      >
        <motion.img
          src={logo}
          alt=""
          initial={{ opacity: 0, scale: 0.92, rotate: -4 }}
          animate={{ opacity: 0.1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.6, delay: 0.3, ease }}
          className="h-[30rem] w-auto xl:h-[34rem]"
        />
      </div>


      <motion.div
        style={reducedMotion ? undefined : { y: contentY, opacity: contentOpacity }}
        className="page flex flex-1 flex-col justify-center pb-8 pt-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2"
        >
          <span className="eyebrow">{EVENT.venue}</span>
          <span className="h-px w-10 bg-paper-300/60" />
          <span className="eyebrow text-paper-100/60">{EVENT.edition}</span>
        </motion.div>

        <h1 className="display text-[15vw] sm:text-[11vw] lg:text-[7.5rem] xl:text-[8.25rem]">
          {titleLines.map((line, i) => (
            // Each line rises out of its own mask, one after another.
            <span key={line.text} className="block overflow-hidden pb-[0.04em]">
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease }}
                className={`block ${line.className}`}
              >
                {line.text}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease }}
          className="mt-7 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="font-serif text-3xl italic text-paper-100 md:text-4xl">
              {EVENT.tagline}
            </p>
            <div className="torn paper-surface mt-6 inline-block -rotate-1 px-6 py-3">
              <span className="font-display text-2xl uppercase tracking-wide text-forest-900 md:text-3xl">
                {EVENT.datesLong}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onRegisterClick}
              disabled={!EVENT.registrationOpen || registrationDisabled}
              className="btn-primary"
            >
              {registrationLabel}
            </button>
            <Link to="/committees" className="btn-ghost group">
              View committees
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </motion.div>
      </motion.div>

      {/* Countdown */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="border-t border-paper-100/15 bg-forest-950/70 backdrop-blur-sm"
      >
        <div className="page grid md:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]">
          <div className="flex items-center gap-3 border-b border-paper-100/15 py-5 md:border-b-0 md:border-r md:py-0 md:pr-8">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-paper-200 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-paper-200" />
            </span>
            <span className="eyebrow leading-relaxed text-paper-100/70">
              {countdownLabel}
            </span>
          </div>

          {timeLeft ? (
            <ol className="grid grid-cols-4" aria-label="Countdown to opening session">
              {units.map((u, i) => (
                <li
                  key={u.label}
                  className={`py-5 ${i > 0 ? "border-l border-paper-100/15" : ""} pl-1.5 sm:pl-4 md:pl-8`}
                >
                  <span className="relative block h-[1em] overflow-hidden font-display text-4xl leading-none text-paper-50 tabular sm:text-5xl md:text-6xl">
                    <AnimatePresence initial={false} mode="popLayout">
                      <motion.span
                        key={u.value}
                        initial={reducedMotion ? false : { y: "-100%", opacity: 0 }}
                        animate={{ y: "0%", opacity: 1 }}
                        exit={reducedMotion ? undefined : { y: "100%", opacity: 0 }}
                        transition={{ duration: 0.45, ease }}
                        className="block"
                      >
                        {String(u.value).padStart(2, "0")}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <span className="mt-2 block text-[10px] font-semibold uppercase tracking-eyebrow text-paper-300 md:text-[11px]">
                    {u.label}
                  </span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="py-6 pl-0 font-display text-3xl uppercase text-paper-50 md:pl-8">
              {EVENT.datesLong}
            </p>
          )}
        </div>
      </motion.div>

      <Ticker />
    </section>
  );
};

export default Hero;
