import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { EVENT } from "../config/event";

export default function Announcement() {
  const [open, setOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const updateVisibility = () => {
      const nearBottom =
        window.scrollY + window.innerHeight > document.documentElement.scrollHeight - 160;
      setPastHero(window.scrollY > window.innerHeight * 0.6 && !nearBottom);
    };
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  const toggle = () => {
    setOpen(!open);
    if (open) triggerRef.current?.focus();
  };

  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  return (
    <aside
      aria-label="Conference announcement"
      hidden={!pastHero && !open}
      className="fixed bottom-5 right-5 z-30 max-w-[calc(100%-2.5rem)] md:bottom-8 md:right-8"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") toggle();
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls="conference-announcement"
        tabIndex={open ? -1 : undefined}
        onClick={toggle}
        className={`items-center gap-2 border border-paper-100/25 bg-forest-950/85 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-paper-100 backdrop-blur-md transition-colors hover:border-paper-200 ${open ? "sr-only" : "flex"}`}
      >
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-paper-200" />
        Announcement
      </button>
      <div
        id="conference-announcement"
        hidden={!open}
        className="paper-surface relative w-72 max-w-full p-5 pr-10 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.6)] sm:w-80"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={toggle}
          className="absolute right-3 top-3 p-1 text-forest-900/60 hover:text-forest-900"
          aria-label="Close announcement"
        >
          <X size={16} />
        </button>
        <h3 className="font-display text-2xl uppercase leading-tight text-forest-900">
          Registrations open soon
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-forest-900/75">
          Delegate registrations for the {EVENT.edition.toLowerCase()} ({EVENT.datesShort})
          open shortly. Follow{" "}
          <a
            href="https://www.instagram.com/iitbhu_mun/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline underline-offset-2"
          >
            @iitbhu_mun
          </a>{" "}
          for the announcement.
        </p>
      </div>
    </aside>
  );
}
