
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

import "./LanguageSelection.css";

interface LanguageSelectionProps {
  userName?: string;
  onLanguageSelect: (language: string) => void;
}

const languages = [
  {
    id: "Hindi",
    title: "हिंदी",
    subtitle: "Hindi Movies & Shows",
    image: "/images/hindi.jpeg",
    nativeName: "नमस्ते",
  },
  {
    id: "English",
    title: "English",
    subtitle: "English Movies & Shows",
    image: "/images/english.jpeg",
    nativeName: "Hello",
  },
];

const LanguageSelection = ({
  userName = "User",
  onLanguageSelect,
}: LanguageSelectionProps) => {
  const [selectedLanguage, setSelectedLanguage] =
    useState<string>("");

  const handleContinue = () => {
    if (!selectedLanguage) return;

    onLanguageSelect(selectedLanguage);
  };

  return (
    <div className="language-page">
      <div className="language-glow glow-one"></div>
      <div className="language-glow glow-two"></div>

      <header className="language-header">
        <div className="language-logo">
          CIN<span>BOOK</span>
        </div>

        <div className="language-user">
          <span className="user-greeting">Hello,</span>
          <strong>{userName} </strong>
        </div>
      </header>

      <main className="language-main">
        <div className="language-heading">
          <span className="language-tag">
            PERSONALIZE YOUR EXPERIENCE
          </span>

          <h1>
            Choose Your <span>Language</span>
          </h1>

          <p>
            Select your preferred language to explore
            movies and entertainment.
          </p>
        </div>

        <div className="language-grid">
          {languages.map((language) => (
            <button
              type="button"
              key={language.id}
              className={`language-card ${
                selectedLanguage === language.id
                  ? "selected"
                  : ""
              }`}
              onClick={() =>
                setSelectedLanguage(language.id)
              }
              aria-pressed={selectedLanguage === language.id}
            >
              <img
                src={language.image}
                alt={`${language.id} cinema artist`}
                className="language-image"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />

              <div className="language-image-overlay"></div>

              <div className="language-card-content">
                <span className="language-native">
                  {language.nativeName}
                </span>

                <h2>{language.title}</h2>

                <p>{language.subtitle}</p>
              </div>

              <div className="language-check">
                {selectedLanguage === language.id && (
                  <Check size={19} />
                )}
              </div>
            </button>
          ))}
        </div>

        <div className="language-footer">
          <button
            className="language-continue"
            onClick={handleContinue}
            disabled={!selectedLanguage}
          >
            Continue
            <ArrowRight size={19} />
          </button>

          <p>
            You can change your language preferences later.
          </p>
        </div>
      </main>

      <footer className="language-bottom">
        © 2026 CINBOOK. All Rights Reserved.
      </footer>
    </div>
  );
};

export default LanguageSelection;
