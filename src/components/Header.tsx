import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import type { User } from "@supabase/supabase-js";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import logo from "../assets/logo.png";
import { EVENT } from "../config/event";

interface HeaderProps {
  onRegisterClick: () => void;
  onLogout: () => void;
  user: User | null;
  isRegistered: boolean;
  loadingCheck: boolean;
}

const navItems = [
  { name: "Home", href: "/" },
  { name: "Committees", href: "/committees" },
  { name: "Secretariat", href: "/secretariat" },
  { name: "Gallery", href: "/gallery" },
  { name: "Partners", href: "/sponsors" },
  { name: "FAQ", href: "/faq" },
];

const Header: React.FC<HeaderProps> = ({
  onRegisterClick,
  onLogout,
  user,
  isRegistered,
  loadingCheck,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    if (user) {
      localStorage.setItem("userName", user.user_metadata?.full_name || "Anonymous");
      localStorage.setItem("userEmail", user.email || "Unknown");
      localStorage.setItem("userPhone", user.user_metadata?.phone || "N/A");
    }
  }, [user]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation and lock body scroll while it's open.
  useEffect(() => setIsMenuOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const renderButtonText = () => {
    if (!user) return "Login / Register";
    if (loadingCheck) return "Checking…";
    if (isRegistered) return "Registered";
    return "Register";
  };

  const solid = scrolled || isMenuOpen;
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        solid
          ? "border-b border-paper-100/10 bg-forest-950/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="page flex h-16 items-center justify-between md:h-20">
        <Link to="/" className="group flex items-center gap-3" aria-label="IIT BHU MUN home">
          <img src={logo} alt="" className="h-10 w-10 object-contain md:h-11 md:w-11" />
          <div className="leading-none">
            <span className="block font-display text-lg uppercase tracking-wide text-paper-50 md:text-xl">
              {EVENT.name}
            </span>
            <span className="mt-1 block text-[10px] font-semibold uppercase tracking-eyebrow text-paper-300">
              {EVENT.edition}
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          <ul className="flex items-center gap-7">
            {navItems.map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.href}
                  end={item.href === "/"}
                  className={({ isActive }) =>
                    `relative py-2 text-[13px] font-medium tracking-wide transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-paper-200 after:transition-transform after:duration-300 ${
                      isActive
                        ? "text-paper-50 after:scale-x-100"
                        : "text-paper-100/65 after:scale-x-0 hover:text-paper-50 hover:after:scale-x-100"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            {!user ? (
              <button onClick={onRegisterClick} className="btn-primary px-5 py-2.5">
                {renderButtonText()}
              </button>
            ) : (
              <>
                <button
                  onClick={onRegisterClick}
                  disabled={true}
                  className={
                    isRegistered
                      ? "btn border border-paper-300/40 px-5 py-2.5 text-paper-200"
                      : "btn-primary px-5 py-2.5"
                  }
                >
                  {renderButtonText()}
                </button>
                <button onClick={onLogout} className="btn-ghost px-4 py-2.5">
                  Logout
                </button>
              </>
            )}
          </div>
        </nav>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setIsMenuOpen((o) => !o)}
          className="-mr-2 p-2 text-paper-50 lg:hidden"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Reading progress */}
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className={`absolute inset-x-0 bottom-0 h-px origin-left bg-paper-200 transition-opacity duration-300 ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-paper-100/10 bg-forest-950 lg:hidden">
          <nav className="page flex flex-col py-6" aria-label="Mobile">
            {navItems.map((item, i) => (
              <NavLink
                key={item.name}
                to={item.href}
                end={item.href === "/"}
                className={({ isActive }) =>
                  `flex items-baseline gap-4 border-b border-paper-100/10 py-4 font-display text-3xl uppercase ${
                    isActive ? "text-paper-50" : "text-paper-100/60"
                  }`
                }
              >
                <span className="font-sans text-[11px] tracking-eyebrow text-paper-300 tabular">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {item.name}
              </NavLink>
            ))}

            <div className="mt-8 flex flex-col gap-3">
              {!user ? (
                <button
                  onClick={() => {
                    onRegisterClick();
                    setIsMenuOpen(false);
                  }}
                  className="btn-primary w-full"
                >
                  {renderButtonText()}
                </button>
              ) : (
                <>
                  <button
                    onClick={() => {
                      onRegisterClick();
                      setIsMenuOpen(false);
                    }}
                    disabled={isRegistered || loadingCheck}
                    className={
                      isRegistered
                        ? "btn w-full border border-paper-300/40 text-paper-200"
                        : "btn-primary w-full"
                    }
                  >
                    {renderButtonText()}
                  </button>
                  <button
                    onClick={() => {
                      localStorage.clear();
                      onLogout();
                      setIsMenuOpen(false);
                      navigate("/");
                    }}
                    className="btn-ghost w-full"
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
