import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, Bot, User, Trash2, HelpCircle, X, ShieldAlert, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Message {
  id: string;
  sender: "user" | "bot";
  content: string;
  timestamp: Date;
}

interface AiAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  lang: "id" | "en" | "de";
  customPrompt?: string;
  setCustomPrompt?: (prompt: string) => void;
}

export default function AiAssistant({ isOpen, onClose, lang, customPrompt, setCustomPrompt }: AiAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [offlineWarning, setOfflineWarning] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const presetQuestions = lang === "id" ? [
    { text: "Mengapa Haidar Allam cocok sebagai Data Analyst?", label: "Kesesuaian Profil" },
    { text: "Tunjukkan contoh Query SQL buatan Haidar Allam", label: "SQL Queries" },
    { text: "Rekomendasi taktis model Churn Pelanggan", label: "ML & Churn" },
    { text: "Bagaimana cara merekrut/wawancara Haidar Allam?", label: "Jadwalkan Wawancara" }
  ] : [
    { text: "Why is Haidar Allam a perfect fit as a Data Analyst?", label: "Profile Fit" },
    { text: "Show me dynamic SQL query examples constructed by Haidar Allam", label: "SQL Queries" },
    { text: "What is his strategy on Customer Churn modeling?", label: "ML & Churn" },
    { text: "How can I schedule an interview or hire Haidar Allam?", label: "Schedule Interview" }
  ];

  // Initialize welcome message whenever language toggle switches
  useEffect(() => {
    setMessages([
      {
        id: "welcome",
        sender: "bot",
        content: lang === "id"
          ? "Halo! Saya adalah **Asisten Karir Digital Haidar Allam**. \n\nSaya ditenagai oleh model AI Gemini 3.5 untuk menjelaskan semua pengalaman praktis pelaporan, portofolio Tableau, rekayasa Python, dan kualifikasi teknis Haidar Allam kepada Anda secara langsung.\n\nSilakan pilih beberapa pertanyaan rekomendasi di bawah ini, atau ketik pertanyaan khusus Anda di kolom chat! Bagaimana saya bisa membantu Anda menilai kesesuaian profil Haidar Allam hari ini? 💼📈"
          : "Hello! I am **Haidar Allam's Digital Career Assistant**. \n\nI am powered by the Gemini 3.5 AI model to explain all of Haidar Allam's practical reporting, Tableau portfolio, Python engineering, and technical qualifications to you directly.\n\nPlease select some of the recommended questions below, or type your custom inquiry in the chat bar! How can I help you evaluate Haidar Allam's profile fit today? 💼📈",
        timestamp: new Date()
      }
    ]);
    setOfflineWarning(null);
  }, [lang]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Handle custom prompt injection from other boards (like recruiter entry form)
  useEffect(() => {
    if (isOpen && customPrompt && customPrompt.trim().length > 0) {
      handleSendMessage(customPrompt);
      if (setCustomPrompt) {
        setCustomPrompt("");
      }
    }
  }, [isOpen, customPrompt]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: Message = {
      id: `usr-${Date.now()}`,
      sender: "user",
      content: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue("");
    setLoading(true);
    setOfflineWarning(null);

    // Prepare message structures for history
    const payloadMessages = [...messages, userMsg].map(msg => ({
      sender: msg.sender,
      content: msg.content
    }));

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payloadMessages })
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || "Gagal menghubungi server.");
      }

      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        content: data.reply,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMsg]);

    } catch (err: any) {
      console.error("Chat communication failure:", err);
      // Fallback message indicating offline warning status
      const fallbackReply = lang === "id" ? `⚠️ **Asisten Karir AI sedang offline**
      
Sistem tidak dapat terhubung langsung ke API Gemini (Kunci API mungkin belum diaktifkan di panel Secrets atau server sedang bersiap).

Namun, jangan khawatir! Berikut adalah jawaban ringkas resmi Haidar Allam untuk pertanyaan Anda:

*   **Pendidikan:** Sarjana Ilmu Kelautan (Bachelor of Fisheries Science - S.Pi.), Universitas Padjadjaran, IPK 3.82 / 4.00. Terlatih secara mendalam dalam korelasi data statistik dan analisis kuantitatif.
*   **Pengalaman Utama:** 
    1. *Business Intelligence & Operational Data Analyst* di Turtle Conservation (Bali), mengelola 100+ mingguan datasets, menjaga akurasi 98%, serta meningkatkan efisiensi pelaporan sebesar 30%.
    2. *Research Data Analyst* di Turtle Conservation (Bali), membersihkan dan menganalisis 50+ dataset riset data lapangan harian.
    3. *Data Reporting Coordinator* di Student Association UNPAD, memimpin digitalisasi repositori data program kerja organisasi.
*   **Sertifikasi Kunci:** Microsoft Power BI Data Analyst Associate PL-300, Google Data Analytics Professional, IBM Data Analyst Professional, Tableau Desktop Specialist.
*   **Keahlian Inti:** Python (Pandas/Scikit-learn/XGBoost), Tableau Desktop, PostgreSQL, Power BI Desktop, ETL pipelines, Advanced Excel Spreadsheets.
*   **Kontak Segera:** haidar.muhammad0311@gmail.com | +62 812 1443 4036.

Anda dapat menghubungi Haidar Allam secara langsung melalui email untuk mengadakan diskusi teknis atau wawancara kerja!` : `⚠️ **Career AI Assistant is offline**
      
The system cannot connect directly to the Gemini API (the API Key might not be configured in the Secrets panel or the server is initializing).

However, don't worry! Here is Haidar Allam's official concise answers to your inquiry:

*   **Education:** Bachelor of Fisheries Science (S.Pi.), Universitas Padjadjaran, GPA 3.82 / 4.00. Highly trained in statistical data relationships and quantitative analytics.
*   **Core Experience:**
    1. *Business Intelligence & Operational Data Analyst* at Turtle Conservation (Bali), managing 100+ weekly datasets, keeping 98% accuracy, and securing 30% reporting workflow efficiency gains.
    2. *Research Data Analyst* at Turtle Conservation (Bali), processing, cleaning, and validating over 50+ research database records daily.
    3. *Data Reporting & Analytics Coordinator* at UNPAD Student Association, building structured data reporting vaults.
*   **Professional Certifications:** Microsoft Power BI Data Analyst PL-300, Google Data Analytics Professional, IBM Data Analyst Professional, Tableau Desktop Specialist.
*   **Core Technical Skills:** Python (Pandas/Scikit-learn/XGBoost), Tableau Desktop, PostgreSQL, Power BI, ETL pipelines, Advanced Excel Spreadsheets.
*   **Direct Contact Details:** haidar.muhammad0311@gmail.com | +62 812 1443 4036.

You can contact Haidar Allam directly via email or phone to hold a technical discussion or a work interview!`;
      
      setMessages(prev => [...prev, {
        id: `err-${Date.now()}`,
        sender: "bot",
        content: fallbackReply,
        timestamp: new Date()
      }]);
      setOfflineWarning(lang === "id" ? "Kunci API Gemini tidak terkonfigurasi di Secrets portofolio." : "Gemini API Key is not configured in the portfolio secrets.");
    } finally {
      setLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: "welcome",
        sender: "bot",
        content: lang === "id"
          ? "Sesi obrolan telah disetel ulang. Bagaimana saya bisa membantu Anda menilai kemahiran teknis Haidar Allam saat ini? 🔎📊"
          : "Chat session has been reset. How can I help you evaluate Haidar Allam's technical proficiency today? 🔎📊",
        timestamp: new Date()
      }
    ]);
    setOfflineWarning(null);
  };

  const renderFormatting = (text: string) => {
    return text.split("\n").map((line, i) => {
      // Bold rendering
      let parts = [line];
      const boldRegex = /\*\*(.*?)\*\*/g;
      
      // Basic markdown processor
      let lineNode: React.ReactNode = line;
      if (line.match(boldRegex)) {
        const subParts: any[] = [];
        let rIdx = 0;
        let match;
        boldRegex.lastIndex = 0;
        while ((match = boldRegex.exec(line)) !== null) {
          const textBefore = line.substring(rIdx, match.index);
          const boldText = match[1];
          if (textBefore) subParts.push(textBefore);
          subParts.push(<strong key={match.index} className="text-white font-bold">{boldText}</strong>);
          rIdx = boldRegex.lastIndex;
        }
        const textAfter = line.substring(rIdx);
        if (textAfter) subParts.push(textAfter);
        lineNode = <>{subParts}</>;
      }

      // Check list items
      if (line.trim().startsWith("* ") || line.trim().startsWith("- ")) {
        // Strip the selector bullet
        const cleanLine = line.trim().substring(2);
        let cleanNode: React.ReactNode = cleanLine;
        if (cleanLine.match(boldRegex)) {
          const subParts: any[] = [];
          let rIdx = 0;
          let match;
          boldRegex.lastIndex = 0;
          while ((match = boldRegex.exec(cleanLine)) !== null) {
            const textBefore = cleanLine.substring(rIdx, match.index);
            const boldText = match[1];
            if (textBefore) subParts.push(textBefore);
            subParts.push(<strong key={match.index} className="text-white font-bold">{boldText}</strong>);
            rIdx = boldRegex.lastIndex;
          }
          const textAfter = cleanLine.substring(rIdx);
          if (textAfter) subParts.push(textAfter);
          cleanNode = <>{subParts}</>;
        }
        return <li key={i} className="ml-4 list-disc pl-1 mt-1 text-slate-300">{cleanNode}</li>;
      }

      return <p key={i} className="min-h-[1.2rem] mt-1 text-slate-300">{lineNode}</p>;
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" id="ai-chat-drawer-backdrop">
          {/* Backdrop glass click closes */}
          <div onClick={onClose} className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs" />

          {/* Chat drawer panels */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="relative flex h-full w-full max-w-lg flex-col border-l border-slate-800 bg-slate-950 shadow-2xl z-10"
            id="ai-chat-drawer"
          >
            {/* Drawer Header */}
            <div className="flex h-16 items-center justify-between border-b border-slate-850 px-6 bg-slate-950">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 shadow-md shadow-indigo-600/20 text-white">
                  <Bot className="h-5 w-5 animate-bounce" />
                </div>
                <div>
                  <h3 className="text-sm font-bold font-display text-white flex items-center gap-1">
                    <span>{lang === "id" ? "Asisten Karir AI" : "Career AI Assistant"}</span>
                    <Sparkles className="h-3 w-3 text-amber-400 fill-amber-400" />
                  </h3>
                  <div className="flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-mono text-slate-400">{lang === "id" ? "Ditenagai Mesin Utama Gemini 3.5" : "Gemini 3.5 Core Engine"}</span>
                  </div>
                </div>
              </div>

              {/* Header actions */}
              <div className="flex items-center gap-1">
                <button
                  id="btn-clear-chat-history"
                  onClick={handleClearChat}
                  className="rounded p-2 text-slate-400 hover:text-rose-400 hover:bg-slate-900 transition-colors"
                  title={lang === "id" ? "Diset ulang obrolan" : "Reset Chat History"}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
                <button
                  id="btn-close-chat-drawer"
                  onClick={onClose}
                  className="rounded p-2 text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Offline notification banner if any */}
            {offlineWarning && (
              <div className="bg-amber-600/10 border-b border-amber-500/20 px-4 py-2.5 flex items-start gap-2 text-xs">
                <ShieldAlert className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
                <span className="text-amber-300 font-medium font-sans">
                  {lang === "id"
                    ? "Tersambung dalam mode profil lokal. Asisten tetap memegang seluruh rangkuman portofolio terverifikasi Haidar Allam!"
                    : "Connected in local profile mode. The assistant still holds Haidar Allam's complete verified portfolio details!"}
                </span>
              </div>
            )}

            {/* Messages body scrolling container */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 scroll-behavior-smooth dot-grid bg-[#0d1117]">
              {messages.map((msg) => {
                const isBot = msg.sender === "bot";
                return (
                  <div key={msg.id} className={`flex items-start gap-3 ${!isBot ? "flex-row-reverse" : ""}`}>
                    
                    {/* Avatar Icon */}
                    <div className={`flex h-8 w-8 items-center justify-center rounded-lg border text-xs shrink-0 ${
                      isBot 
                        ? "bg-indigo-950 border-indigo-800 text-indigo-400" 
                        : "bg-slate-800 border-slate-700 text-slate-300"
                    }`}>
                      {isBot ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                    </div>

                    {/* Speech Bubbles */}
                    <div className={`rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed max-w-[82%] border shadow-sm ${
                      isBot
                        ? "bg-slate-900/40 border-slate-850 text-slate-300 rounded-tl-none"
                        : "bg-indigo-600 border-indigo-500 text-white rounded-tr-none font-medium"
                    }`}>
                      <div className="space-y-1 select-text">
                        {renderFormatting(msg.content)}
                      </div>
                      
                      <span className="font-mono text-[9px] text-slate-500 block text-right mt-1.5 uppercase">
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                  </div>
                );
              })}

              {/* Typing Dot Loader indicator */}
              {loading && (
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border bg-indigo-950 border-indigo-800 text-indigo-400 shrink-0">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="rounded-2xl rounded-tl-none border border-slate-850 bg-slate-900/50 px-4 py-3 max-w-[80%] flex items-center gap-1.5 h-[42px]">
                    <span className="font-mono text-xs text-slate-400 mr-1.5">
                      {lang === "id" ? "Memformulasikan jawaban..." : "Formulating response..."}
                    </span>
                    <span className="h-1.5 w-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="h-1.5 w-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="h-1.5 w-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Floating Suggestions chips list */}
            {messages.length === 1 && (
              <div className="px-6 py-3 border-t border-slate-900 bg-slate-950/60 transition-all">
                <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1 font-bold">
                  <HelpCircle className="h-3 w-3" /> {lang === "id" ? "Rekomendasi Pertanyaan Teknis:" : "Recommended Technical Inquiries:"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {presetQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      id={`btn-preset-q-${idx}`}
                      onClick={() => handleSendMessage(q.text)}
                      className="border border-indigo-500/20 bg-indigo-500/5 hover:bg-indigo-600/10 hover:border-indigo-400/40 text-[11px] text-indigo-300 font-medium px-2.5 py-1.5 rounded-lg text-left transition-all max-w-[210px] truncate cursor-pointer"
                      title={q.text}
                    >
                      {q.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Form Bar */}
            <div className="border-t border-slate-850 px-6 py-4 bg-slate-950/95">
              <form
                id="ai-chat-input-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(inputValue);
                }}
                className="flex items-center gap-2"
              >
                <input
                  id="ai-chat-text-input"
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={lang === "id" ? "Ketik pertanyaan khusus untuk Haidar Allam di sini..." : "Ask customized questions to Haidar Allam here..."}
                  disabled={loading}
                  className="flex-1 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none disabled:opacity-50"
                />
                <button
                  id="btn-send-chat"
                  type="submit"
                  disabled={!inputValue.trim() || loading}
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg hover:bg-indigo-500 disabled:opacity-40 transition-all cursor-pointer"
                >
                  <Send className="h-4.5 w-4.5" />
                </button>
              </form>
              <div className="flex justify-between items-center text-[10px] text-slate-500 mt-2 font-mono">
                <span>{lang === "id" ? "Tekan enter untuk kirim pesan" : "Press enter to send message"}</span>
                <span>{lang === "id" ? "Portofolio Haidar Allam" : "Haidar Allam Portfolio"}</span>
              </div>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
