import { useEffect, useRef, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { MotionConfig } from "framer-motion";
import { X } from "lucide-react";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import { supabase } from "../supabaseClient";
import ScrollToTop from "./ScrollToTop";
import About from "./components/About";
import Collaborators from "./components/Collaborators";
import Committees from "./components/Committees";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Header from "./components/Header";
import Hero from "./components/Hero";
import { CommitteeIndex, FinalCTA, GalleryTeaser } from "./components/HomeSections";
import Payment from "./components/Payment";
import Registration from "./components/Registration";
import Secretariat from "./components/Secretariat";
import SecretaryGeneralLetter from "./components/SecretaryGeneralLetter";
import Teams from "./components/Teams";
import Announcement from "./components/Announcement";
import Sponsors from "./components/sponsors";
import { PageTop, RouteFade } from "./components/ui";
import { EVENT } from "./config/event";

function RegistrationDialog({
  email,
  onClose,
  onSuccess,
}: {
  email: string;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current!;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="registration-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="w-[95%] max-w-6xl overflow-y-auto overscroll-contain border border-paper-100/15 bg-forest-900 p-4 text-paper-100 backdrop:bg-forest-950/85 sm:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close registration"
        className="absolute right-4 top-4 z-20 p-1 text-paper-100/70 hover:text-paper-50"
      >
        <X size={22} />
      </button>
      <Registration email={email} onRegisterSuccess={onSuccess} />
    </dialog>
  );
}

function ConferenceSite() {
  const { pathname } = useLocation();
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [registration, setRegistration] = useState<{
    email: string;
    status: "registered" | "unregistered" | "error";
  } | null>(null);
  const [registrationEmail, setRegistrationEmail] = useState<string | null>(null);
  const email = user?.email;
  const status = registration?.email === email ? registration?.status : undefined;
  const authPending = user === undefined;
  let accountLabel = EVENT.registrationOpen ? "Login / Register" : "Sign in";
  if (authPending) accountLabel = "Checking session…";
  else if (user) {
    if (!EVENT.registrationOpen) accountLabel = "Registrations open soon";
    else if (!email || status === "error") accountLabel = "Registration unavailable";
    else if (status === "registered") accountLabel = "Registered";
    else if (status === "unregistered") accountLabel = "Register";
    else accountLabel = "Checking registration…";
  }
  const canRegister = EVENT.registrationOpen && !!email && status === "unregistered";
  const accountDisabled = authPending || (!!user && !canRegister);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (!session) {
        setRegistration(null);
        setRegistrationEmail(null);
      }
    });
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!EVENT.registrationOpen || !email) return;

    const request = new AbortController();
    async function checkRegistration(accountEmail: string) {
      const { data, error } = await supabase
        .from("registrations")
        .select("id")
        .eq("email", accountEmail)
        .limit(1)
        .abortSignal(request.signal);
      if (request.signal.aborted) return;
      setRegistration({
        email: accountEmail,
        status: error ? "error" : data.length ? "registered" : "unregistered",
      });
    }
    void checkRegistration(email);
    return () => request.abort();
  }, [email]);

  useEffect(() => setRegistrationEmail(null), [pathname]);

  const signIn = async () => {
    const { error } = await supabase.auth.signInWithOAuth({ provider: "google" });
    if (error) alert(error.message);
  };

  const handleAccountClick = () => {
    if (authPending) return;
    if (!user) void signIn();
    else if (canRegister) setRegistrationEmail(email);
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      alert(error.message);
      return;
    }
    for (const key of ["userName", "userEmail", "userPhone"]) localStorage.removeItem(key);
  };

  return (
    <div className="grain min-h-screen bg-forest-950">
      <ScrollToTop />
      <Header
        accountLabel={accountLabel}
        accountDisabled={accountDisabled}
        signedIn={!!user}
        onAccountClick={handleAccountClick}
        onLogout={handleLogout}
      />
      <main>
        <RouteFade>
          <Routes>
            <Route path="/" element={
              <>
                <Hero
                  onRegisterClick={handleAccountClick}
                  registrationDisabled={accountDisabled}
                  registrationLabel={EVENT.registrationOpen ? accountLabel : "Registrations open soon"}
                />
                <About />
                <CommitteeIndex />
                <SecretaryGeneralLetter />
                <GalleryTeaser />
                <FinalCTA />
              </>
            } />
            <Route path="/committees" element={<PageTop><Committees /></PageTop>} />
            <Route path="/secretariat" element={<PageTop><Secretariat /><Teams /></PageTop>} />
            <Route path="/gallery" element={<PageTop><Gallery /></PageTop>} />
            <Route path="/sponsors" element={<PageTop><Collaborators /><Sponsors /></PageTop>} />
            <Route path="/payment" element={
              <PageTop>
                {authPending ? (
                  <p role="status" className="page py-20">Checking your session…</p>
                ) : user?.email ? (
                  <Payment key={user.id} user={user} email={user.email} />
                ) : (
                  <section className="page py-20">
                    <h1 className="display text-5xl">Payment Portal</h1>
                    <p className="my-6">Sign in with your registration email to access the payment portal.</p>
                    <button type="button" className="btn-primary" onClick={signIn}>Sign in</button>
                  </section>
                )}
              </PageTop>
            } />
            <Route path="/faq" element={<PageTop><FAQ /></PageTop>} />
            <Route path="*" element={
              <PageTop>
                <section className="page py-20">
                  <h1 className="display text-5xl">Page not found</h1>
                  <p className="my-6">This address doesn’t match a page on the conference website.</p>
                  <Link to="/" className="btn-primary">Back to home</Link>
                </section>
              </PageTop>
            } />
          </Routes>
        </RouteFade>
      </main>
      {pathname === "/" && !EVENT.registrationOpen && <Announcement />}
      {email && canRegister && registrationEmail === email && (
        <RegistrationDialog
          key={email}
          email={email}
          onClose={() => setRegistrationEmail(null)}
          onSuccess={() => {
            setRegistration({ email, status: "registered" });
            setRegistrationEmail(null);
          }}
        />
      )}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <ConferenceSite />
      </MotionConfig>
    </BrowserRouter>
  );
}
