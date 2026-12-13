import { createClient, SupabaseClient } from "@supabase/supabase-js";
import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import { EVENT } from "../config/event";

const SUPABASE_URL = "https://oauanxichcsmshpzhfdb.supabase.co";
const SUPABASE_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9hdWFueGljaGNzbXNocHpoZmRiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAwMjU3NTEsImV4cCI6MjA3NTYwMTc1MX0.6Q6deCwHsaVIXkQtru1TGa_Q8npLHec5PWa4Zrn31qE";
const supabase: SupabaseClient = createClient(SUPABASE_URL, SUPABASE_KEY);

const Session: React.FC = () => {
  const userEmail = localStorage.getItem("userEmail");
  const userName = localStorage.getItem("userName");
  const userPhone = localStorage.getItem("userPhone");
  const [showJoinPopup, setShowJoinPopup] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(false);
  // Stay out of the way while the hero (which has its own call to action) fills the screen.
  const [pastHero, setPastHero] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const nearBottom =
        window.scrollY + window.innerHeight > document.documentElement.scrollHeight - 160;
      // Show between the hero and the footer's last line.
      setPastHero(window.scrollY > window.innerHeight * 0.6 && !nearBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleJoinClick = async () => {
    if (!userEmail) {
      alert("Please log in to join the session!");
      return;
    }
    setShowJoinPopup(true);
  };

  const confirmJoin = async () => {
    if (!userEmail) return;
    try {
      const { error } = await supabase
        .from("session_participants")
        .insert([{ name: userName, email: userEmail, phone: userPhone }]);

      if (error) throw error;
      alert("🎉 You have successfully joined the session!");
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : err && typeof err === "object" && "message" in err
          ? String((err as any).message)
          : String(err);
      console.error("Error joining session:", message);
      alert("❌ Something went wrong while joining. Try again.");
    } finally {
      setShowJoinPopup(false);
    }
  };

  return (
    <>
      {/* Join confirmation dialog (used when the orientation session is live) */}
      {showJoinPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-forest-950/80 p-4 backdrop-blur-sm">
          <div className="panel w-full max-w-sm bg-forest-900 p-8 text-center">
            <h2 className="display mb-3 text-3xl">Join the session?</h2>
            <p className="mb-6 text-sm text-paper-100/70">
              Confirm to join the orientation session.
            </p>
            <div className="flex justify-center gap-3">
              <button onClick={confirmJoin} className="btn-primary">
                Yes, join
              </button>
              <button onClick={() => setShowJoinPopup(false)} className="btn-ghost">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Announcement: collapsed tab, expands into a paper note */}
      <div
        className={`fixed bottom-5 right-5 z-30 transition-all duration-300 md:bottom-8 md:right-8 ${
          pastHero || showAnnouncement ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        {showAnnouncement ? (
          <div
            role="status"
            className="paper-surface relative w-[18rem] p-5 pr-10 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.6)] sm:w-80"
          >
            <button
              onClick={() => setShowAnnouncement(false)}
              className="absolute right-3 top-3 p-1 text-forest-900/60 transition-colors hover:text-forest-900"
              aria-label="Close announcement"
            >
              <X size={16} />
            </button>
            <p className="text-[10px] font-semibold uppercase tracking-eyebrow text-forest-700/70">
              Announcement
            </p>
            <h3 className="mt-2 font-display text-2xl uppercase leading-tight text-forest-900">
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
        ) : (
          <button
            onClick={() => setShowAnnouncement(true)}
            className="group flex items-center gap-2 border border-paper-100/25 bg-forest-950/85 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-paper-100 backdrop-blur-md transition-colors hover:border-paper-200"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-paper-200 opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-paper-200" />
            </span>
            Announcement
          </button>
        )}
      </div>
    </>
  );
};

export default Session;
