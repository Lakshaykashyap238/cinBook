
import { useEffect, useState } from "react";
import {
  Film,
  Globe,
  Menu,
  X,
  UserRound,
  LogOut,
  Home,
  Clapperboard,
  CalendarDays,
  ChevronDown,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import type { Language } from "../translations/translations";

import "./Navbar.css";

interface NavbarProps {
  userName?: string;
  onLogout?: () => void;
}

const Navbar = ({
  userName = "User",
  onLogout,
}: NavbarProps) => {
  const { t, language, changeLanguage } = useLanguage();

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // Close dropdowns when clicking outside or pressing Escape.
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      if (!target.closest(".cin-profile-wrapper")) {
        setProfileOpen(false);
      }

      if (
        !target.closest(".cin-navbar") &&
        menuOpen
      ) {
        setMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  // Language switching
  const toggleLanguage = () => {
    const nextLanguage: Language =
      language === "English" ? "Hindi" : "English";

    changeLanguage(nextLanguage);
    setMenuOpen(false);
  };

  // Smooth section navigation
  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }

    setMenuOpen(false);
    setProfileOpen(false);
  };

  // Logout
  const handleLogout = () => {
    setProfileOpen(false);
    setMenuOpen(false);
    onLogout?.();
  };

  return (
    <header className="cin-navbar">
      {/* Logo */}
      <a
        href="#top"
        className="cin-logo"
        onClick={(event) => {
          event.preventDefault();
          scrollToSection("top");
        }}
        aria-label="CINBOOK Home"
      >
        <span>CIN</span>BOOK
        <Film size={20} />
      </a>

      {/* Desktop / Mobile Navigation */}
      <nav
        className={`cin-nav-links ${menuOpen ? "active" : ""}`}
        aria-label="Main navigation"
      >
        <button onClick={() => scrollToSection("top")}>
          <Home size={16} />
          {t("home")}
        </button>

        <button onClick={() => scrollToSection("movies")}>
          <Clapperboard size={16} />
          {t("movies")}
        </button>

        <button onClick={() => scrollToSection("coming-soon")}>
          <CalendarDays size={16} />
          {t("comingSoon")}
        </button>

        {/* Mobile language option */}
        <button
          className="cin-mobile-language"
          onClick={toggleLanguage}
        >
          <Globe size={17} />
          {language === "English" ? "हिंदी" : "English"}
        </button>
      </nav>

      {/* Right Side Actions */}
      <div className="cin-nav-actions">
        {/* Language */}
        <button
          className="cin-language-btn"
          onClick={toggleLanguage}
          title={t("language")}
          aria-label="Change language"
        >
          <Globe size={17} />
          <span>
            {language === "English" ? "हिंदी" : "English"}
          </span>
        </button>

        {/* Profile */}
        <div className="cin-profile-wrapper">
          <button
            className={`cin-profile-btn ${profileOpen ? "active" : ""}`}
            onClick={() => {
              setProfileOpen((previous) => !previous);
              setMenuOpen(false);
            }}
            aria-expanded={profileOpen}
            aria-haspopup="true"
          >
            <UserRound size={18} />
            <span className="cin-user-name">{userName}</span>
            <ChevronDown
              size={15}
              className={`cin-profile-chevron ${
                profileOpen ? "rotate" : ""
              }`}
            />
          </button>

          {profileOpen && (
            <div className="cin-profile-menu">
              <div className="cin-profile-info">
                <div className="cin-profile-avatar">
                  <UserRound size={22} />
                </div>

                <div className="cin-profile-details">
                  <strong>{userName}</strong>
                  <span>{t("greeting")}</span>
                </div>
              </div>

              <div className="cin-profile-divider" />

              <button
                className="cin-logout-btn"
                onClick={handleLogout}
              >
                <LogOut size={17} />
                <span>{t("logout")}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="cin-mobile-menu"
        onClick={() => {
          setMenuOpen((previous) => !previous);
          setProfileOpen(false);
        }}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </header>
  );
};

export default Navbar;
