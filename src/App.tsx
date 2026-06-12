/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Hero from "./components/Hero";
import PythonWorkflow from "./components/PythonWorkflow";
import TableauDashboard from "./components/TableauDashboard";
import Skills from "./components/Skills";
import RecruiterPortal from "./components/RecruiterPortal";
import AiAssistant from "./components/AiAssistant";
import { motion, AnimatePresence } from "motion/react";
import { Bot, Terminal, Library, AlertCircle, FileSpreadsheet, Sparkles, Send } from "lucide-react";

export default function App() {
  const [lang, setLang] = useState<"id" | "en" | "de">("en");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [activeTab, setActiveTab] = useState<string>("overview");
  const [isAiOpen, setIsAiOpen] = useState<boolean>(false);
  const [customPrompt, setCustomPrompt] = useState<string>("");
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  const handleOpenAiWithPrompt = (prompt: string) => {
    setCustomPrompt(prompt);
    setIsAiOpen(true);
  };

  return (
    <div className={`min-h-screen flex font-sans dot-grid selection:bg-indigo-600 selection:text-white app-${theme}`} style={{ backgroundColor: "var(--bg-primary)", color: "var(--text-main)", transition: "all 0.25s ease" }} id="applet-viewport">
      
      {/* Collapsible Left Sidebar */}
      <Sidebar 
        isExpanded={isSidebarOpen} 
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        lang={lang} 
      />

      {/* Main Right Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        {/* Navigation Header */}
        <Header
          onOpenConsultant={() => setIsAiOpen(true)}
          lang={lang}
          setLang={setLang}
          theme={theme}
          setTheme={setTheme}
        />

        {/* Main Content Arena */}
        <main className="flex-grow">
        <AnimatePresence mode="wait">
          {activeTab === "overview" && (
            <motion.div
              key="overview-panel"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="space-y-12 pb-24"
            >
              {/* Introduction Profile */}
              <Hero
                onStartWorkflow={() => setActiveTab("python")}
                onStartTableau={() => setActiveTab("tableau")}
                lang={lang}
                theme={theme}
              />

              {/* Recruitment Sourcing Portal and Fast-Track Form */}
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <RecruiterPortal onOpenAiWithPrompt={handleOpenAiWithPrompt} lang={lang} />
              </div>

              {/* Brief Quick Career Features Cards bento */}
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  
                  <div className="glow-card rounded-2xl p-6 space-y-3" style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-color)" }}>
                    <div className="h-10 w-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: "var(--brand-cream)", color: "var(--brand-solid)" }}>
                      <Terminal className="h-5 w-5" />
                    </div>
                    <h4 className="text-base font-bold font-display" style={{ color: "var(--text-main)" }}>
                      {lang === "id" ? "Interactive Jupyter Labs" : lang === "de" ? "Interaktive Jupyter-Labore" : "Live Jupyter Sandbox"}
                    </h4>
                    <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      {lang === "id" 
                        ? "Lakukan demonstrasi prapemrosesan data mentah, modeling klasifikasi XGBoost, dan plot exploratory data secara terstruktur layaknya berkas ilmiah IPYNB."
                        : lang === "de"
                        ? "Führen Sie strukturierte Demonstrationen der Rohdaten-Vorverarbeitung, der XGBoost-Klassifizierungsmodellierung und der explorativen Datendiagramme durch."
                        : "Walk through step-by-step data cleaning, statistical plotting, and XGBoost machine learning modeling within a virtual interactive IPYNB workbook."}
                    </p>
                    <button
                      id="lnk-workflow-quick"
                      onClick={() => setActiveTab("python")}
                      className="text-xs font-bold flex items-center gap-1 group pt-2 cursor-pointer"
                      style={{ color: "var(--brand-solid)" }}
                    >
                      <span>{lang === "id" ? "Eksplorasi cell Jupyter Lab" : lang === "de" ? "Jupyter Lab durchsuchen" : "Explore Jupyter Notebook"}</span>
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                  </div>

                  <div className="glow-card rounded-2xl p-6 space-y-3" style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-color)" }}>
                    <div className="h-10 w-10 rounded-lg flex items-center justify-center text-amber-500" style={{ backgroundColor: "rgba(245,158,11,0.1)" }}>
                      <FileSpreadsheet className="h-5 w-5" />
                    </div>
                    <h4 className="text-base font-bold font-display" style={{ color: "var(--text-main)" }}>
                      {lang === "id" ? "OLAP Tableau BI Engine" : lang === "de" ? "Tableau BI System" : "Tableau Store Intelligence"}
                    </h4>
                    <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      {lang === "id"
                        ? "Modulasi subkategori penjualan dan margins keuntungan multi-demografi dengan saringan Filter interaktif guna merekayasa performa operasional bisnis retail."
                        : lang === "de"
                        ? "Filtern und analysieren Sie dynamisch Geschäftsdaten, um kritische Margenverluste über Regionen und Marktdomänen hinweg zu untersuchen."
                        : "Filter and analyze over $2.2M store records dynamically. Inspect critical margin leakages across states, subcategories, and market domains."}
                    </p>
                    <button
                      id="lnk-tableau-quick"
                      onClick={() => setActiveTab("tableau")}
                      className="text-xs font-bold flex items-center gap-1 group pt-2 cursor-pointer text-amber-600 dark:text-amber-500 hover:opacity-80"
                    >
                      <span>{lang === "id" ? "Buka Tableau BI Center" : lang === "de" ? "Tableau Zentrum öffnen" : "Open Tableau Hub"}</span>
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                  </div>

                  <div className="glow-card rounded-2xl p-6 space-y-3" style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-color)" }}>
                    <div className="h-10 w-10 rounded-lg flex items-center justify-center text-violet-500" style={{ backgroundColor: "rgba(139,92,246,0.1)" }}>
                      <Bot className="h-5 w-5" />
                    </div>
                    <h4 className="text-base font-bold font-display" style={{ color: "var(--text-main)" }}>
                      {lang === "id" ? "Kualifikasi AI Verification" : lang === "de" ? "KI-Karriereassistent" : "Career Smart AI Agent"}
                    </h4>
                    <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      {lang === "id" 
                        ? "Gunakan rujukan asisten karir AI terpadu untuk menyring kemampuan Haidar secara real-time seperti uji kasus bisnis, data pipelines, and hiring requirements."
                        : lang === "de"
                        ? "Nutzen Sie den integrierten KI-Karriereassistenten, um Fachkenntnisse in Echtzeit zu überprüfen, einschließlich Fallstudien und Datenpipelines."
                        : "Interview my dedicated career assistant agent regarding case studies, technical query details, custom credentials, and real-time hiring fit."}
                    </p>
                    <button
                      id="lnk-ai-quick"
                      onClick={() => setIsAiOpen(true)}
                      className="text-xs font-bold flex items-center gap-1 group pt-2 cursor-pointer text-violet-600 dark:text-violet-400 hover:opacity-80"
                    >
                      <span>{lang === "id" ? "Panggil Asisten AI" : lang === "de" ? "KI konsultieren" : "Initiate Agent Chat"}</span>
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                  </div>

                </div>
              </div>

            </motion.div>
          )}

          {activeTab === "python" && (
            <motion.div
              key="python-panel"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 pb-24"
            >
              <PythonWorkflow lang={lang} />
            </motion.div>
          )}

          {activeTab === "tableau" && (
            <motion.div
              key="tableau-panel"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 pb-24"
            >
              <TableauDashboard lang={lang} theme={theme} />
            </motion.div>
          )}

          {activeTab === "skills" && (
            <motion.div
              key="skills-panel"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 pb-24"
            >
              <Skills lang={lang} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Floating Global Chat Companion Trigger Widget for comfort */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:block" id="floating-bubble-trigger">
        <button
          id="btn-floating-career-ai"
          onClick={() => setIsAiOpen(true)}
          className="flex items-center gap-2 rounded-full text-white px-5 py-3.5 shadow-xl hover:scale-105 active:scale-95 transition-all text-sm font-semibold cursor-pointer"
          style={{ backgroundColor: "var(--brand-solid)" }}
        >
          <Bot className="h-5 w-5 animate-pulse" />
          <span>{lang === "id" ? "Tanya Karir AI" : lang === "de" ? "Karriere-KI" : "Consult Career AI"}</span>
        </button>
      </div>

      {/* AI Assistant Chat Drawer Viewport overlay */}
      <AiAssistant
        isOpen={isAiOpen}
        onClose={() => setIsAiOpen(false)}
        customPrompt={customPrompt}
        setCustomPrompt={setCustomPrompt}
        lang={lang}
      />

      {/* Elegant Standard corporate Footer footer */}
      <footer className="border-t py-8 bg-black/5 dark:bg-black/40" style={{ borderColor: "var(--border-color)" }} id="corporate-footer">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-medium" style={{ color: "var(--text-muted)" }}>
          <div>
            <p>© 2026 Haidar Allam. All Rights Reserved.</p>
            <p className="mt-1">{lang === "id" ? "Digabungkan menggunakan React, TypeScript, Express, dan Google Gemini API." : lang === "de" ? "Entwickelt mit React, TypeScript, Express & Google Gemini API." : "Engineered using React, TypeScript, Express, & Google Gemini API."}</p>
          </div>
          <div className="flex gap-4">
            <span>Portfolio Status: <strong className="text-emerald-500">PROD_LIVE</strong></span>
            <span>Locale: {lang === "id" ? "ID-id" : lang === "de" ? "DE-de" : "EN-us"}</span>
          </div>
        </div>
      </footer>

      </div>

    </div>
  );
}
