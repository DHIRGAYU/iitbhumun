import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Committees from "./components/Committees";
import Secretariat from "./components/Secretariat";
import Gallery from "./components/Gallery";
import Registration from "./components/Registration";
import Footer from "./components/Footer";
import { supabase } from "../supabaseClient";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import type { User } from "@supabase/supabase-js";
import ScrollToTop from "./ScrollToTop";
import SecretaryGeneralLetter from "./components/SecretaryGeneralLetter";
import Teams from "./components/Teams";
import Sponsors from "./components/sponsors";
import FAQ from "./components/FAQ";
import { PageTop, RouteFade } from "./components/ui";
import { X } from "lucide-react";
import Collaborators from "./components/Collaborators";
import Payment from "./components/Payment";
import Session from "./components/session";
import { CommitteeIndex, FinalCTA, GalleryTeaser } from "./components/HomeSections";
function App() {
  
  const [user, setUser] = useState<User | null>(null);
  const [isRegistered, setIsRegistered] = useState(false);
  const [loadingCheck, setLoadingCheck] = useState(true);
  const [showRegistration, setShowRegistration] = useState(false);
  // Check if user already registered in DB
  const checkRegistration = async (email?: string) => {
    const userEmail = email ?? user?.email;
    if (!userEmail) return;

    setLoadingCheck(true);
    const { data, error } = await supabase
      .from("registrations")
      .select("id")
      .eq("email", userEmail)
      .limit(1); // <- only get 1 row

    if (error) {
      console.error("Error checking registration:", error.message);
      setIsRegistered(false);
    } else {
      setIsRegistered(data && data.length > 0); // true if at least 1 row exists
    }
    setLoadingCheck(false);
  };

  // On mount: get current session and listen for auth changes
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      const currentUser = data.session?.user ?? null;
      setUser(currentUser);
      if (currentUser) checkRegistration(currentUser.email);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        const currentUser = session?.user ?? null;
        setUser(currentUser);
        if (currentUser) checkRegistration(currentUser.email);
        else setIsRegistered(false);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  // Handle login / register button
  const handleRegisterClick = async () => {
    if (!user) {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
      });
      if (error) alert(error.message);
    } else {
      setShowRegistration(true);
    }
  };

  // Handle logout
  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) alert(error.message);
    else {
      localStorage.clear();
      setUser(null);
      setIsRegistered(false);
      setShowRegistration(false);
      window.location.href = "/";
    }
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="grain min-h-screen bg-forest-950">
        <Header
          user={user}
          isRegistered={isRegistered}
          loadingCheck={loadingCheck}
          onRegisterClick={handleRegisterClick}
          onLogout={handleLogout}
        />
        <RouteFade>
        <Routes>
          <Route
            path="/"
            element={
              <div>
                <Hero onRegisterClick={handleRegisterClick} />
                <Session/>
                <About />
                <CommitteeIndex />
                <SecretaryGeneralLetter />
                <GalleryTeaser />
                <FinalCTA />
              </div>
            }
          />
          <Route
            path="/committees"
            element={
              <PageTop>
                <Committees />
                {/* <Footer /> */}
              </PageTop>
            }
          />
          <Route
            path="/secretariat"
            element={
              <PageTop>
                <Secretariat />
                <Teams />
                {/* <footer /> */}
              </PageTop>
            }
          />
          <Route
            path="/gallery"
            element={
              <PageTop>
                <Gallery />
              </PageTop>
            }
          />
          <Route
            path="/sponsors"
            element={
              <PageTop>
                <Collaborators />
                <Sponsors />
              </PageTop>
            }
          />
          <Route
            path="/payment"
            element={
              <PageTop>
                <Payment />
              </PageTop>
            }
          />
          <Route
            path="/faq"
            element={
              <PageTop>
                <FAQ />
              </PageTop>
            }
          />
        </Routes>
        </RouteFade>

        {showRegistration && !isRegistered && (
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-forest-950/85 backdrop-blur-sm">
            <div className="relative w-[95%] max-w-6xl overflow-hidden border border-paper-100/15 bg-forest-900 p-4 sm:p-8">
              <button
                onClick={() => setShowRegistration(false)}
                aria-label="Close registration"
                className="absolute right-4 top-4 z-10 p-1 text-paper-100/70 transition-colors hover:text-paper-50"
              >
                <X size={22} />
              </button>
              <div className="overflow-y-auto max-h-[90vh] pr-4">
                <Registration
                  closeRegistration={() => setShowRegistration(false)}
                  onRegisterSuccess={checkRegistration}
                />
              </div>
            </div>
          </div>
        )}
        <Footer />
      </div>
    </Router>
  );
}

export default App;