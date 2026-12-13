import React, { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { useLocation } from "react-router-dom";

/** Fades content up once as it scrolls into view. */
export const Reveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, delay = 0, className }) => (
  <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

interface SectionHeaderProps {
  index?: string;
  eyebrow: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}

/** Numbered section heading: "01 — About", big display title, optional lede. */
export const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  eyebrow,
  title,
  lede,
  align = "left",
  className = "",
}) => {
  const centered = align === "center";
  return (
    <Reveal
      className={`mb-12 md:mb-16 ${centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}
    >
      <div
        className={`mb-5 flex items-center gap-3 ${centered ? "justify-center" : ""}`}
      >
        {index && (
          <span className="eyebrow text-paper-100/50 tabular">{index}</span>
        )}
        <span className="h-px w-8 bg-paper-300/60" />
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2 className="display text-5xl sm:text-6xl md:text-7xl">{title}</h2>
      {lede && (
        <p className={`lede mt-6 max-w-2xl ${centered ? "mx-auto" : ""}`}>
          {lede}
        </p>
      )}
    </Reveal>
  );
};

/** Page-level top spacing so content clears the fixed header. */
export const PageTop: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => <div className="pt-20 md:pt-24">{children}</div>;

/**
 * Counts a stat like "5400+" up from zero the first time it scrolls into view.
 * Non-numeric values are shown as-is.
 */
export const CountUp: React.FC<{ value: string; className?: string }> = ({
  value,
  className,
}) => {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : "";
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView || target === null) return;
    const controls = animate(0, target, {
      duration: target > 100 ? 1.8 : 1.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, target]);

  return (
    <span ref={ref} className={className}>
      {target === null ? value : `${shown}${suffix}`}
    </span>
  );
};

/** Fades each page in on navigation. */
export const RouteFade: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};
