import React, { useState } from "react";
import { Mail, Briefcase, Calendar, Building, CheckCircle2, Heart, ArrowRight, UserCheck } from "lucide-react";
import { LOCALIZATION } from "../data/localization";

interface RecruiterPortalProps {
  onOpenAiWithPrompt: (customGreeting: string) => void;
  lang: "id" | "en" | "de";
}

export default function RecruiterPortal({ onOpenAiWithPrompt, lang }: RecruiterPortalProps) {
  const t = LOCALIZATION[lang];
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    role: "Data Analyst",
    notes: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setSubmitted(true);

    // Build specialized personalized greeting for the AI Assistant drawer
    const personalizedPitch = `Halo! Saya dari sistem rekrutmen. Ada tamu agung bernama **${formData.name}** dari perusahaan **${formData.company || "Perusahaan Unggulan"}** yang sedang mereview portfolio Anda untuk peluang posisi **${formData.role}**. 

Catatan Tambahan dari mereka: "${formData.notes || "Sangat terkesan dengan demo Jupyter Notebook & Tableau!"}"

Tolong berikan sapaan yang sangat personal, apresiasi mereka, dan buat sebuah pitch promosi mengapa Haidar memiliki keahlian Python, SQL, dan Tableau yang tepat sasaran untuk memajukan pertumbuhan bisnis di perusahaan mereka!`;

    // Delay opening chat drawer a bit to let submit state stay on screen
    setTimeout(() => {
      onOpenAiWithPrompt(personalizedPitch);
    }, 1500);
  };

  const roles = ["Data Analyst", "Business Intelligence Analyst", "Data & Metrics Engineer", "Data Scientist", "Lainnya"];

  return (
    <div className="rounded-2xl border p-4 sm:p-6 lg:p-8" style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-color)" }} id="recruiter-portal-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Pitch left side */}
        <div className="lg:col-span-5 space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs" style={{ backgroundColor: "var(--brand-cream)", color: "var(--brand-solid)" }}>
            <UserCheck className="h-4 w-4 shrink-0" />
            <span>{t.recruiterPitchTitle}</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight" style={{ color: "var(--text-main)" }}>
            {t.recruiterPortalTitle}
          </h3>
          <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
            {t.recruiterPortalSub}
          </p>
          <div className="space-y-3.5 pt-2 text-xs sm:text-sm" style={{ color: "var(--text-main)" }}>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4.5 w-4.5 shrink-0" style={{ color: "var(--brand-solid)" }} />
              <span>{lang === "id" ? "Siap bekerja penuh waktu." : "Full-time employment ready."}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4.5 w-4.5 shrink-0" style={{ color: "var(--brand-solid)" }} />
              <span>{lang === "id" ? "Cepat beradaptasi (fast-learner)." : "Highly adaptable fast-learner."}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4.5 w-4.5 shrink-0" style={{ color: "var(--brand-solid)" }} />
              <span>{lang === "id" ? "Tersedia untuk wawancara teknis kapan saja." : "Available for technical reviews any time."}</span>
            </div>
          </div>
          <div className="rounded-xl border p-4 text-[10px] sm:text-xs" style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-color)", color: "var(--text-muted)" }}>
            {lang === "id" ? "KONTAK CEPAT:" : "FAST CHANNELS:"}<br />
            📧 <span className="font-bold text-slate-800 dark:text-white" style={{ color: "var(--text-main)" }}>haidar.muhammad0311@gmail.com</span><br />
            📍 <span className="font-bold text-slate-800 dark:text-white" style={{ color: "var(--text-main)" }}>DKI Jakarta, Indonesia</span>
          </div>
        </div>

        {/* Portal Form card */}
        <div className="lg:col-span-7">
          <div className="glow-card rounded-2xl p-5 sm:p-6 relative overflow-hidden transition-colors" style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-color)" }}>
            
            {submitted ? (
              <div className="text-center py-8 space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <UserCheck className="h-8 w-8" />
                </div>
                <h4 className="text-lg font-bold font-display" style={{ color: "var(--text-main)" }}>{t.recruiterSuccessTitle}</h4>
                <p className="text-xs max-w-sm mx-auto" style={{ color: "var(--text-muted)" }}>
                  {t.recruiterSuccessSub}
                </p>
                <div className="h-1.5 w-24 rounded mx-auto animate-pulse" style={{ backgroundColor: "var(--brand-solid)" }} />
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" id="recruiter-contact-form">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold tracking-wider uppercase" style={{ color: "var(--text-muted)" }}>{t.recruiterInputName}</label>
                    <div className="relative">
                      <input
                        id="recruiter-name-input"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={lang === "id" ? "Hiring Manager" : "Representative Name"}
                        className="w-full rounded-xl border px-3 py-2.5 text-xs sm:text-sm focus:outline-none transition-colors"
                        style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-color)", color: "var(--text-main)" }}
                      />
                    </div>
                  </div>

                  {/* Company field */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold tracking-wider uppercase" style={{ color: "var(--text-muted)" }}>{t.recruiterInputCompany}</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-500">
                        <Building className="h-3.5 w-3.5" />
                      </div>
                      <input
                        id="recruiter-company-input"
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder={lang === "id" ? "Nama Instansi" : "Organization Name"}
                        className="w-full rounded-xl border pl-9 pr-3 py-2.5 text-xs sm:text-sm focus:outline-none transition-colors"
                        style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-color)", color: "var(--text-main)" }}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email field */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold tracking-wider uppercase" style={{ color: "var(--text-muted)" }}>{t.recruiterInputEmail}</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-500">
                        <Mail className="h-3.5 w-3.5" />
                      </div>
                      <input
                        id="recruiter-email-input"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="hiring@company.com"
                        className="w-full rounded-xl border pl-9 pr-3 py-2.5 text-xs sm:text-sm focus:outline-none transition-colors"
                        style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-color)", color: "var(--text-main)" }}
                      />
                    </div>
                  </div>

                  {/* Targeted role dropdown */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold tracking-wider uppercase" style={{ color: "var(--text-muted)" }}>{t.recruiterInputRole}</label>
                    <select
                      id="recruiter-role-input"
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full rounded-xl border px-3 py-2.5 text-xs sm:text-sm focus:outline-none appearance-none cursor-pointer"
                      style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-color)", color: "var(--text-main)" }}
                    >
                      {roles.map((r, idx) => (
                        <option key={idx} value={r} className="text-slate-850 bg-white" style={{ color: "#1e293b" }}>{r}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Additional notes/questions */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold tracking-wider uppercase" style={{ color: "var(--text-muted)" }}>{t.recruiterInputNotes}</label>
                  <textarea
                    id="recruiter-notes-input"
                    rows={2}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder={lang === "id" ? "Butuh Data Analyst tangkas untuk optimalisasi penjualan" : "Brief notes on the opportunity..."}
                    className="w-full rounded-xl border px-3 py-2.5 text-xs sm:text-sm focus:outline-none resize-none transition-colors"
                    style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-color)", color: "var(--text-main)" }}
                  />
                </div>

                {/* Submit button trigger */}
                <button
                  id="btn-submit-recruiter-gateway"
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-xl text-white font-bold py-3 text-xs sm:text-sm shadow-md transition-all active:scale-95 cursor-pointer"
                  style={{ backgroundColor: "var(--brand-solid)" }}
                >
                  <span>{t.recruiterSubmitBtn}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

              </form>
            )}

            <div className="flex items-center gap-1.5 justify-center mt-4 text-[10px]" style={{ color: "var(--text-muted)" }}>
              <Heart className="h-3.5 w-3.5 text-rose-500 stroke-2" />
              <span>{lang === "id" ? "Dioptimalkan untuk Penyaringan Rekruter & Pengambilan Keputusan Cepat" : "Optimized for recruiter screening & visual analytics tracking"}</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

