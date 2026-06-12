import React from "react";
import { Menu, Database, FileText, Github, Linkedin, Mail, MessageSquare, Terminal, Sun, Moon, Languages } from "lucide-react";
import { TranslationDict, LOCALIZATION } from "../data/localization";

interface HeaderProps {
  onOpenConsultant: () => void;
  lang: "id" | "en" | "de";
  setLang: (lang: "id" | "en" | "de") => void;
  theme: "dark" | "light";
  setTheme: (theme: "dark" | "light") => void;
}

export default function Header({ 
  onOpenConsultant, 
  lang, 
  setLang, 
  theme, 
  setTheme 
}: HeaderProps) {
  const t = LOCALIZATION[lang];

  const toggleLanguage = () => {
    if (lang === "en") setLang("de");
    else if (lang === "de") setLang("id");
    else setLang("en");
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-colors duration-250 bg-transparent">
      <div className="mx-auto flex max-w-7xl h-16 lg:h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand / Logo */}
        <div className="flex items-center gap-3 sm:gap-5" id="header-brand">
          <div>
            <h1 className="text-[18px] font-bold tracking-tight uppercase font-display leading-tight select-none" style={{ color: "var(--text-main)" }}>
              HAIDAR ALLAM
            </h1>
            <p className="text-[9px] uppercase tracking-[0.16em] font-bold mt-0.5" style={{ color: "var(--text-muted)" }}>
              {lang === "de" ? "Datenanalytiker & BI Visualisierungsexperte" : "Data Analyst & BI Visual Specialist"}
            </p>
          </div>
        </div>

        {/* Theme + Lang Controls + Contact Actions */}
        <div className="flex items-center gap-3 sm:gap-5" id="header-actions">
          
          {/* Language Toggle */}
          <button
            id="toggle-lang-btn"
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-2 py-1.5 text-[10px] sm:text-xs font-bold tracking-wider uppercase transition-opacity cursor-pointer hover:opacity-75"
            style={{ color: "var(--text-main)" }}
            title="Switch Language"
          >
            <Languages className="h-3.5 w-3.5" />
            <span>{lang === "id" ? "ID" : lang === "en" ? "EN" : "DE"}</span>
          </button>

          {/* Theme Toggle */}
          <button
            id="toggle-theme-btn"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 cursor-pointer transition-opacity hover:opacity-75"
            style={{ color: "var(--text-main)" }}
            title="Toggle Brightness Theme"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="mailto:haidar.muhammad0311@gmail.com"
            className="hidden sm:inline-flex p-2 transition-opacity hover:opacity-75"
            style={{ color: "var(--text-muted)" }}
            title="Email Direct"
          >
            <Mail className="h-4 w-4" />
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex p-2 transition-opacity hover:opacity-75"
            style={{ color: "var(--text-muted)" }}
            title="LinkedIn Profile"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          
          <button
            id="chat-trigger-btn"
            onClick={onOpenConsultant}
            className="flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-lg shadow-sm transition-all uppercase tracking-wider cursor-pointer font-display"
            style={{ 
              backgroundColor: "var(--brand-solid)", 
              color: theme === "dark" ? "#FFFBDE" : "#ffffff",
              boxShadow: "0 4px 12px rgba(70,130,169,0.2)"
            }}
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>{lang === "id" ? "Tanya AI" : lang === "de" ? "KI Fragen" : "Ask AI"}</span>
          </button>

        </div>
      </div>
    </header>
  );
}

