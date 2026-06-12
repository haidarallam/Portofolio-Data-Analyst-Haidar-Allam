import React, { useState } from "react";
import { Download, FileText, Mail, Calendar, MapPin, Award, CheckCircle, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { LOCALIZATION } from "../data/localization";

interface HeroProps {
  onStartWorkflow: () => void;
  onStartTableau: () => void;
  lang: "id" | "en" | "de";
  theme: "dark" | "light";
}

export default function Hero({ onStartWorkflow, onStartTableau, lang, theme }: HeroProps) {
  const t = LOCALIZATION[lang];
  const [showCVModal, setShowCVModal] = useState(false);
  const [cvDownloaded, setCvDownloaded] = useState(false);

  const stats = [
    { value: "3+", label: t.statsProj },
    { value: "5k+", label: t.statsSQL },
    { value: "98%", label: lang === "id" ? "Akurasi Data Dijaga" : "Data Accuracy Kept" },
    { value: "30%", label: lang === "id" ? "Efisiensi Pelaporan" : "Reporting Efficiency" }
  ];

  const handleDownloadCV = () => {
    setCvDownloaded(true);
    const cvText = `
HAIDAR ALLAM - BUSINESS INTELLIGENCE & DATA ANALYST
Bekasi, West Java, Indonesia | +62 812 1443 4036
Email: haidar.muhammad0311@gmail.com
LinkedIn: linkedin.com/in/haidarallam4
Situs Portofolio: https://ai.studio/build/haidar-data-analyst

PENDIDIKAN
S1 Universitas Padjadjaran (UNPAD) | Lulus 2025
Gelar: Bachelor of Fisheries Science (S.Pi.) | IPK: 3.82 / 4.00
Fokus Utama: Analisis Kuantitatif, Pemrosesan Data Riset Konservasi Lingkungan, Desain Statistik Deskriptif, Field Survey Analytics.

RINGKASAN EKSEKUTIF / PROFESSIONAL SUMMARY
Mempunyai keahlian kuat dalam Business Intelligence & Analisis Data komersial menggunakan Advanced Excel, SQL, Python, Power BI, serta Tableau. Terbukti berpengalaman mengelola 100+ dataset mingguan, memelihara akurasi pengintegrasian data hingga 98%, memotong kesalahan interpretasi data pelaporan sebesar 20%, serta mengoptimalkan efisiensi workflows pelaporan operasional harian hingga 30%. Berdedikasi menyuplai analisis mendalam berbasis visualisasi storytelling interaktif untuk mendukung keputusan strategis jajaran pimpinan.

CORE SKILLS & COMPETENCIES
- Analisis Data: Pembersihan Data (Data Cleaning), Validasi Data, Analisis Tren, Eksploratori Analisis (EDA), Outliers Detection, Root-Cause Analysis.
- Business Intelligence: Microsoft Power BI Desktop (DAX), Tableau Desktop, Google Looker Studio, KPIs Dashboards, Structured Reporting Templates.
- Teknis & Database: SQL Querying (CTEs, Window Functions, Joins, PostgreSQL, BigQuery, ETL Pipelines), Python (Pandas, NumPy, Scikit-Learn, XGBoost, Seaborn).

PENGALAMAN KERJA / WORK EXPERIENCE
1. Turtle Conservation and Education Center, Bali, Indonesia
   Business Intelligence & Operational Data Analyst | Sep 2024 – Agt 2025
   - Mengelola, memvalidasi, dan menganalisis 100+ repositori dataset mingguan untuk pelaporan KPIs pelestarian dan efisiensi logistik.
   - Menjaga rasio akurasi entri data hingga 98% melalui skema audit terstruktur dan standardisasi data quality-control.
   - Memotong eror pelaporan sebesar 20% serta mendongkrak efisiensi penyajian laporan sebesar 30% dengan mendesain standard template laporan dan pemodelan database baru.
   - Merumuskan business insights taktis bagi dewan manajemen guna perencanaan operasional lintas divisi.

2. Turtle Conservation and Education Center, Bali, Indonesia
   Research Data Analyst | Mei 2023 – Agt 2023
   - Mengurus, membersihkan, dan menginspeksi lebih dari 50+ dataset riset data lapangan harian.
   - Mentransformasi data mentah survei konservasi menjadi indikator kuantitatif terstruktur yang siap disajikan untuk pihak eksternal.

3. Student Association, Padjadjaran University, West Java, Indonesia
   Data Reporting & Analytics Coordinator | Jan 2021 – Des 2021
   - Menyusun database digital pelaporan program kerja organisasi guna meningkatkan akuntabilitas internal.
   - Mengolah 100+ dokumentasi digital kepengurusan serta menyuplai laporan berbasis kualitatif dan kuantitatif bagi pimpinan asiasi untuk monitoring evaluasi berkala.

SERTIFIKASI PROFESIONAL
- Microsoft Certified: Power BI Data Analyst Associate (PL-300) | 2026
- Google Data Analytics Professional Certificate | 2025
- IBM Data Analyst Professional Certificate | 2025
- Tableau Desktop Specialist | 2026
- SQL for Data Analysis – DataCamp / Mode Analytics | 2025
- Python for Data Analysis – freeCodeCamp / Coursera | 2026
`;
    const blob = new Blob([cvText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "CV_Haidar_Allam_Data_Analyst.txt");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => {
      setCvDownloaded(false);
    }, 4000);
  };

  return (
    <section className="relative overflow-hidden py-12 md:py-16" id="overview-hero">
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t pointer-events-none" style={{ backgroundImage: "linear-gradient(to top, var(--bg-primary), transparent)" }} />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Visual/Hero Bio */}
          <div className="lg:col-span-7 flex flex-col space-y-6" id="hero-pitch">
            
            {/* Tag Badge */}
            <div className="inline-flex self-start items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold" style={{ backgroundColor: "var(--brand-cream)", color: "var(--brand-solid)" }}>
              <span className="flex h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: "var(--brand-solid)" }} />
              <span>{t.availableBadge}</span>
            </div>

            {/* Display Headings */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight font-display" style={{ color: "var(--text-main)" }}>
              {lang === "id" ? "Sajikan Data Jadi" : "Transform Data Into"} <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(to right, var(--brand-solid), var(--brand-middle))" }}>
                {lang === "id" ? "Langkah Strategis" : "Strategic Decisions"}
              </span> {lang === "id" ? "Bisnis" : ""}
            </h1>

            <div className="space-y-4">
              <p className="text-base leading-relaxed max-w-2xl font-sans" id="hero-sub" style={{ color: "var(--text-muted)" }}>
                {t.heroSub}
              </p>

              <p className="text-base leading-relaxed max-w-2xl font-sans" style={{ color: "var(--text-muted)" }}>
                {t.bioIntro}
              </p>
            </div>

            {/* Micro details block */}
            <div className="grid grid-cols-2 gap-4 text-[10px] sm:text-xs font-bold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" style={{ color: "var(--brand-solid)" }} />
                <span>Bekasi (Bandung/Jakarta Hybrid)</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" style={{ color: "var(--brand-solid)" }} />
                <span>Full-Time Professional</span>
              </div>
            </div>

            {/* Actions CTA */}
            <div className="flex flex-wrap items-center gap-4 pt-2" id="hero-actions-container">
              <button
                id="btn-learn-workflow"
                onClick={onStartWorkflow}
                className="flex items-center gap-2 text-white font-bold px-6 py-3.5 rounded-xl transition-all text-xs sm:text-sm uppercase tracking-wider group cursor-pointer"
                style={{ backgroundColor: "var(--brand-solid)" }}
              >
                <span>{t.viewWorkflows}</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="btn-open-cv-modal"
                onClick={() => setShowCVModal(true)}
                className="flex items-center gap-2 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-xs sm:text-sm uppercase tracking-wider font-bold px-6 py-3.5 rounded-xl transition-all cursor-pointer"
                style={{ color: "var(--text-main)" }}
              >
                <FileText className="h-4 w-4" style={{ color: "var(--brand-solid)" }} />
                <span>{t.previewCv}</span>
              </button>
            </div>

          </div>

          {/* Interactive Bento Dashboard Mockup representation */}
          <div className="lg:col-span-5" id="hero-card-display">
            <div className="relative rounded-2xl p-6 shadow-xl dot-grid overflow-hidden transition-colors" style={{ backgroundColor: "var(--bg-secondary)" }}>
              
              {/* Card Header Panel decorative */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b" style={{ borderColor: "var(--border-color)" }}>
                <div className="flex items-center gap-1.5 text-xs font-mono">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-400/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-400/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-400/20" />
                  <span className="ml-2 font-mono font-bold" style={{ color: "var(--text-muted)" }}>haidar_metrics.ipynb</span>
                </div>
                <div className="rounded px-2.5 py-0.5 text-[9px] font-bold" style={{ backgroundColor: "var(--brand-cream)", color: "var(--brand-solid)" }}>
                  ONLINE PIPELINE
                </div>
              </div>

              {/* Grid Metrics */}
              <div className="grid grid-cols-2 gap-4 pb-4">
                {stats.map((stat, idx) => (
                  <div key={idx} className="rounded-xl p-4 bg-black/5 dark:bg-white/5" style={{ color: "var(--text-main)" }}>
                    <p className="text-[9px] uppercase tracking-wider font-bold" style={{ color: "var(--text-muted)" }}>{stat.label}</p>
                    <p className="text-lg sm:text-xl font-black mt-1" style={{ color: "var(--text-main)" }}>{stat.value}</p>
                  </div>
                ))}
              </div>

              {/* Bio summary block list representation */}
              <div className="space-y-3 mt-2 text-xs" style={{ color: "var(--text-muted)" }}>
                <div className="flex gap-2 items-start">
                  <CheckCircle className="h-4 w-4 shrink-0 mt-0.5" style={{ color: "var(--brand-solid)" }} />
                  <span>
                    {lang === "id"
                      ? "Menguasai Power BI (PL-300), Tableau Desktop & Advanced Excel."
                      : "Proficient in Power BI (PL-300), Tableau Desktop & Advanced Excel."}
                  </span>
                </div>
                <div className="flex gap-2 items-start">
                  <CheckCircle className="h-4 w-4 shrink-0 mt-0.5" style={{ color: "var(--brand-solid)" }} />
                  <span>
                    {lang === "id"
                      ? "Pembersihan & standardisasi ETL pipeline dengan database relasional SQL."
                      : "ETL pipeline cleaning & standardization with SQL database engines."}
                  </span>
                </div>
                <div className="flex gap-2 items-start">
                  <CheckCircle className="h-4 w-4 shrink-0 mt-0.5" style={{ color: "var(--brand-solid)" }} />
                  <span>
                    {lang === "id"
                      ? "Meraih akurasi operasional 98% di Turtle Conservation (Bali)."
                      : "Achieved 98% data tracking accuracy at Turtle Conservation (Bali)."}
                  </span>
                </div>
              </div>

              {/* CTA call to direct action */}
              <button
                id="cta-tableau-shortcut"
                onClick={onStartTableau}
                className="w-full mt-6 flex items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold cursor-pointer transition-colors shadow-sm"
                style={{ backgroundColor: "var(--bg-primary)", color: "var(--text-main)" }}
              >
                <span>{t.interactiveDemoShortcut}</span>
                <ArrowRight className="h-3 w-3" style={{ color: "var(--brand-solid)" }} />
              </button>

            </div>
          </div>

        </div>
      </div>

      {/* Modal Profile / CV Preview wrapper */}
      <AnimatePresence>
        {showCVModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs" id="cv-preview-modal">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl p-6 md:p-8 shadow-2xl"
              style={{ backgroundColor: "var(--bg-secondary)" }}
            >
              {/* Modal controls */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b" style={{ borderColor: "var(--border-color)" }}>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold font-display" style={{ color: "var(--text-main)" }}>
                    {lang === "id" ? "Curriculum Vitae Pratinjau Resmi" : "Official Curriculum Vitae Preview"}
                  </h3>
                  <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                    {lang === "id" ? "Berkas verifikasi kelayakan karir untuk HRD / Rekruter" : "Technical verification record for HR & Recruiters"}
                  </p>
                </div>
                <button
                  id="close-modal-cv"
                  onClick={() => setShowCVModal(false)}
                  className="rounded-lg p-2 text-xs font-bold uppercase transition-colors cursor-pointer"
                  style={{ color: "var(--brand-solid)", backgroundColor: "var(--brand-cream)" }}
                >
                  {lang === "id" ? "TUTUP [X]" : "CLOSE [X]"}
                </button>
              </div>

              {/* CV Body mock */}
              <div className="rounded-xl p-6 font-sans text-xs sm:text-sm leading-relaxed space-y-6" style={{ backgroundColor: "var(--bg-primary)", color: "var(--text-main)" }}>
                
                {/* CV Header */}
                <div className="text-center pb-6 border-b border-dashed" style={{ borderColor: "var(--border-color)" }}>
                  <h4 className="text-xl sm:text-2xl font-black tracking-wide" style={{ color: "var(--text-main)" }}>HAIDAR ALLAM</h4>
                  <p className="text-xs mt-1" style={{ color: "var(--brand-solid)" }}>
                    BEKASI, INDONESIA | haidar.muhammad0311@gmail.com | +62 812 1443 4036 | linkedin.com/in/haidarallam4
                  </p>
                  <p className="mt-3 text-xs text-justify" style={{ color: "var(--text-muted)" }}>
                    {lang === "id" 
                      ? "Business Intelligence & Data Analyst terampil menguasai Advanced Excel, SQL, Python, Power BI, dan Tableau. Berpengalaman mengelola 100+ dataset mingguan, menjaga akurasi data operasional hingga 98%, memotong kesalahan pelaporan sebesar 20%, serta mendongkrak efisiensi pelaporan harian hingga 30%. Memiliki hasrat mengonversi basis data kompleks menjadi visual dashboards interaktif penyuplai keputusan taktis bisnis."
                      : "Business Intelligence & Data Analyst highly skilled in Advanced Excel, SQL, Python, Power BI, and Tableau. Experienced in managing 100+ weekly operational datasets, keeping 98% data tracking accuracy, cutting report discrepancy rates by 20%, and improving reporting turnaround efficiency by 30%. Driven to engineer complex transactional datasets into clean, impactful visual dashboards."}
                  </p>
                </div>

                {/* CV Section: Education */}
                <div>
                  <h5 className="text-[10px] font-mono font-bold uppercase tracking-wider mb-2" style={{ color: "var(--brand-solid)" }}>
                    {lang === "id" ? "Pendidikan" : "Education"}
                  </h5>
                  <div className="p-4 rounded-lg bg-black/5 dark:bg-white/5 relative select-text">
                    <div className="flex justify-between font-bold text-xs sm:text-sm">
                      <span style={{ color: "var(--text-main)" }}>Universitas Padjadjaran (UNPAD)</span>
                      <span style={{ color: "var(--brand-solid)" }}>Lulus 2025</span>
                    </div>
                    <p className="text-xs mt-0.5 font-medium" style={{ color: "var(--text-muted)" }}>
                      {lang === "id"
                        ? "Sarjana Ilmu Kelautan (Bachelor of Fisheries Science - S.Pi.) | IPK: 3.82 / 4.00"
                        : "Bachelor of Fisheries Science (S.Pi.) | Cumulative GPA: 3.82 / 4.00"}
                    </p>
                    <p className="text-[11px] mt-1 text-slate-400" tyle={{ color: "var(--text-muted)" }}>
                      {lang === "id"
                        ? "Fokus Utama: Desain Analisis Kuantitatif, Pemrosesan Data Lapangan Kompleks, Pengenalan Statistik Inferensial & Deskriptif."
                        : "Key Focus: Quantitative Analysis Fieldwork, Scientific Research Preprocessing, Inferential & Modeling Core Statistics."}
                    </p>
                  </div>
                </div>

                {/* CV Section: Technical Skills */}
                <div>
                  <h5 className="text-[10px] font-mono font-bold uppercase tracking-wider mb-2" style={{ color: "var(--brand-solid)" }}>
                    {lang === "id" ? "Kerangka Keahlian Teknis" : "Competencies & Tech Stack"}
                  </h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-3 rounded-lg bg-black/5 dark:bg-white/5">
                      <p className="text-[10px] font-mono font-bold mb-1 uppercase" style={{ color: "var(--text-main)" }}>
                        {lang === "id" ? "DATA & PROGRAMMING" : "DATA & PROGRAMMING"}
                      </p>
                      <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                        Python (Pandas, NumPy, Scikit-Learn, XGBoost, Seaborn), SQL (PostgreSQL, BigQuery, CTEs, Window Functions, ETL Pipelines), R Language.
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-black/5 dark:bg-white/5">
                      <p className="text-[10px] font-mono font-bold mb-1 uppercase" style={{ color: "var(--text-main)" }}>
                        {lang === "id" ? "BI, EXCEL & VISUALIZATION" : "BI, EXCEL & VISUALIZATION"}
                      </p>
                      <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                        Tableau Desktop Specialist, Microsoft Power BI Desktop (DAX formulas, PL-300 Associate), Google Looker Studio, Advanced Excel (Power Query, Pivot Tables).
                      </p>
                    </div>
                  </div>
                </div>

                {/* CV Section: Experience */}
                <div>
                  <h5 className="text-[10px] font-bold uppercase tracking-wider mb-3" style={{ color: "var(--brand-solid)" }}>
                    {lang === "id" ? "Pengalaman Kerja Profesional" : "Professional Work Experience"}
                  </h5>
                  <div className="space-y-4 select-text">
                    
                    <div className="p-4 rounded-lg bg-black/5 dark:bg-white/5">
                      <div className="flex justify-between font-bold text-xs sm:text-sm">
                        <span style={{ color: "var(--text-main)" }}>Turtle Conservation and Education Center, Bali</span>
                        <span className="text-xs text-slate-400">Sep 2024 – Aug 2025</span>
                      </div>
                      <p className="text-xs font-mono font-bold" style={{ color: "var(--brand-solid)" }}>
                        Business Intelligence & Operational Data Analyst
                      </p>
                      <ul className="list-disc pl-4 mt-2 text-xs space-y-1 text-slate-300">
                        {lang === "id" ? (
                          <>
                            <li>Mengelola, membersihkan, dan memvalidasi 100+ dataset operasional mingguan untuk pelaporan KPI dan analisis efektivitas program.</li>
                            <li>Menjaga akurasi data entri hingga 98% melalui rangkaian quality control standardisasi data.</li>
                            <li>Mengurangi tingkat kesalahan laporan operasional sebesar 20% dan mempersingkat waktu pelaporan harian hingga 30% menggunakan penyusunan template visual otomatis.</li>
                            <li>Menyiapkan infografis analitis interaktif untuk dewan direksi guna penentuan alokasi sumber daya bulanan.</li>
                          </>
                        ) : (
                          <>
                            <li>Managed and audited over 100+ weekly database tables for monthly operational KPI tracking.</li>
                            <li>Maintained a rigorous 98% data ingestion accuracy record by implementing structured template controls.</li>
                            <li>Reduced general reporting discrepancies by 20% and boosted weekly cycle speeds by 30% via automated Power BI/Tableau workflows.</li>
                            <li>Prepared dynamic dashboards for senior leadership, identifying process friction and logistical cost savings.</li>
                          </>
                        )}
                      </ul>
                    </div>

                    <div className="p-4 rounded-lg bg-black/5 dark:bg-white/5">
                      <div className="flex justify-between font-bold text-xs sm:text-sm">
                        <span style={{ color: "var(--text-main)" }}>Turtle Conservation and Education Center, Bali</span>
                        <span className="text-xs text-slate-400">May 2023 – Aug 2023</span>
                      </div>
                      <p className="text-xs font-mono font-bold" style={{ color: "var(--brand-solid)" }}>
                        Research Data Analyst
                      </p>
                      <ul className="list-disc pl-4 mt-2 text-xs space-y-1 text-slate-300">
                        {lang === "id" ? (
                          <>
                            <li>Memproses dan mengevaluasi 50+ dataset riset lapangan harian guna kevalidan statistik hasil konservasi.</li>
                            <li>Mengonversi log mentah survei menjadi dataset terstruktur rapi untuk kajian ilmiah berkelanjutan.</li>
                          </>
                        ) : (
                          <>
                            <li>Processed, integrated, and statistically evaluated over 50+ research logs generated daily in field surveys.</li>
                            <li>Engineered structural environmental indicators used directly in reporting published scientific briefs.</li>
                          </>
                        )}
                      </ul>
                    </div>

                  </div>
                </div>

                {/* CV Section: Certifications */}
                <div>
                  <h5 className="text-[10px] font-mono font-bold uppercase tracking-wider mb-2" style={{ color: "var(--brand-solid)" }}>
                    {lang === "id" ? "Sertifikasi Kompetensi Resmi" : "Professional Certifications"}
                  </h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs font-medium" style={{ color: "var(--text-main)" }}>
                    <div className="flex items-center gap-2 p-1.5 rounded bg-slate-900/40 border" style={{ borderColor: "var(--border-color)" }}>
                      <Award className="h-4 w-4 text-amber-500 shrink-0" />
                      <span>Microsoft Certified: Power BI Data Analyst (PL-300)</span>
                    </div>
                    <div className="flex items-center gap-2 p-1.5 rounded bg-slate-900/40 border" style={{ borderColor: "var(--border-color)" }}>
                      <Award className="h-4 w-4 text-blue-400 shrink-0" />
                      <span>Tableau Desktop Specialist (Tableau)</span>
                    </div>
                    <div className="flex items-center gap-2 p-1.5 rounded bg-slate-900/40 border" style={{ borderColor: "var(--border-color)" }}>
                      <Award className="h-4 w-4 text-teal-400 shrink-0" />
                      <span>Google Data Analytics Professional (Coursera / Google)</span>
                    </div>
                    <div className="flex items-center gap-2 p-1.5 rounded bg-slate-900/40 border" style={{ borderColor: "var(--border-color)" }}>
                      <Award className="h-4 w-4 text-indigo-400 shrink-0" />
                      <span>IBM Data Analyst Professional (Coursera / IBM)</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* CV Action tools footer */}
              <div className="flex flex-wrap items-center justify-between gap-4 mt-6 pt-4 border-t" style={{ borderColor: "var(--border-color)" }}>
                <p className="text-slate-500 text-xs" style={{ color: "var(--text-muted)" }}>
                  {lang === "id" ? "Mengunduh berkas berisi lembar CV teks interaktif penuh." : "Initiates standard plain-text TXT CV transcript download."}
                </p>
                <div className="flex gap-3">
                  <button
                    id="btn-download-cv-interactive"
                    onClick={handleDownloadCV}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold uppercase cursor-pointer transition-all text-white shadow-md active:scale-95"
                    style={{ backgroundColor: cvDownloaded ? "#10b981" : "var(--brand-solid)" }}
                  >
                    <Download className="h-4 w-4" />
                    <span>{cvDownloaded ? (lang === "id" ? "Telah Diunduh!" : "Downloaded!") : (lang === "id" ? "Unduh Berkas TXT" : "Download TXT File")}</span>
                  </button>
                  <button
                    id="btn-close-cv-bottom"
                    onClick={() => setShowCVModal(false)}
                    className="bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 px-5 py-2.5 rounded-lg text-sm font-bold uppercase cursor-pointer transition-all active:scale-95"
                    style={{ color: "var(--text-main)" }}
                  >
                    {lang === "id" ? "BATAL" : "CLOSE"}
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
