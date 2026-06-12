import React, { useState, useEffect } from "react";
import { TECHNICAL_SKILLS_ID, TECHNICAL_SKILLS_EN } from "../data/projects";
import { Award, CheckCircle, Flame, Star, BookOpen, Cpu } from "lucide-react";
import { LOCALIZATION } from "../data/localization";

interface SkillsProps {
  lang: "id" | "en" | "de";
}

export default function Skills({ lang }: SkillsProps) {
  const t = LOCALIZATION[lang];
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const TECHNICAL_SKILLS = lang === "id" ? TECHNICAL_SKILLS_ID : TECHNICAL_SKILLS_EN;

  // Reset selected category to "All" when language switches so that category filter matches
  useEffect(() => {
    setSelectedCategory("All");
  }, [lang]);

  const categories = ["All", ...TECHNICAL_SKILLS.map(s => s.category)];

  const filteredSkills = selectedCategory === "All"
    ? TECHNICAL_SKILLS
    : TECHNICAL_SKILLS.filter(s => s.category === selectedCategory);

  return (
    <div className="rounded-2xl border p-4 sm:p-6 lg:p-8" style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-color)" }} id="skills-section">
      
      {/* Title */}
      <div className="pb-6 mb-8 border-b" style={{ borderColor: "var(--border-color)" }}>
        <h2 className="text-xl sm:text-2xl font-bold font-display flex items-center gap-2" style={{ color: "var(--text-main)" }}>
          <Award className="h-6 w-6 text-solid" style={{ color: "var(--brand-solid)" }} />
          <span>{t.skillsTitle}</span>
        </h2>
        <p className="text-xs sm:text-sm mt-1" style={{ color: "var(--text-muted)" }}>
          {t.skillsSub}
        </p>
      </div>

      {/* Category selector */}
      <div className="flex flex-wrap gap-1.5 mb-8" id="skills-nav">
        {categories.map((cat, idx) => (
          <button
            key={idx}
            id={`btn-skill-cat-${idx}`}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              selectedCategory === cat
                ? "text-white"
                : "border"
            }`}
            style={{
              backgroundColor: selectedCategory === cat ? "var(--brand-solid)" : "transparent",
              borderColor: selectedCategory === cat ? "var(--brand-solid)" : "var(--border-color)",
              color: selectedCategory === cat ? "#ffffff" : "var(--text-muted)"
            }}
          >
            {cat === "All" ? (lang === "id" ? "Semua Keterampilan" : "All Competences") : cat}
          </button>
        ))}
      </div>

      {/* Skills list cards layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="skills-grid">
        {filteredSkills.map((categoryGroup, grpIdx) => (
          <div key={grpIdx} className="rounded-xl border p-5 space-y-4" style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-color)" }}>
            <h4 className="text-xs font-bold uppercase tracking-widest border-b pb-2 flex items-center gap-2" style={{ color: "var(--brand-solid)", borderColor: "var(--border-color)" }}>
              <Cpu className="h-4 w-4" />
              <span>{categoryGroup.category}</span>
            </h4>

            <div className="space-y-4">
              {categoryGroup.items.map((skill, sIdx) => (
                <div key={sIdx} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="font-bold" style={{ color: "var(--text-main)" }}>{skill.name}</span>
                    <span className="font-mono font-bold" style={{ color: "var(--brand-solid)" }}>{skill.proficiency}%</span>
                  </div>
                  
                  {/* Glowing progress slider bar visual representation */}
                  <div className="h-2 w-full rounded-full overflow-hidden border" style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-color)" }}>
                    <div
                      className="h-full rounded-full"
                      style={{ 
                        width: `${skill.proficiency}%`,
                        backgroundColor: "var(--brand-solid)"
                      }}
                    />
                  </div>

                  {/* Skills details checklist */}
                  <p className="text-[11px] leading-relaxed font-medium" style={{ color: "var(--text-muted)" }}>
                    {skill.details}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Theoretical/Soft Skills Section bento row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8" id="soft-skills-matriks">
        
        <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-color)" }}>
          <BookOpen className="h-5 w-5 mb-2" style={{ color: "var(--brand-solid)" }} />
          <h5 className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--text-main)" }}>
            {lang === "id" ? "Konteks Analis Bisnis" : "Business Analyst Context"}
          </h5>
          <p className="text-[11px] mt-1 leading-relaxed" style={{ color: "var(--text-muted)" }}>
            {lang === "id" 
              ? "Mampu menerjemahkan KPI bisnis e-commerce (LVR, Churn rate, total GMV, Cohorts) langsung menjadi visualisasi visual yang mudah dicerna non-teknis."
              : "Capable of translating e-commerce business KPIs (LVR, Churn rate, total GMV, Cohorts) straight into visual visualizations easy for non-technical digest."}
          </p>
        </div>

        <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-color)" }}>
          <Star className="h-5 w-5 mb-2 text-amber-500" />
          <h5 className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--text-main)" }}>
            {lang === "id" ? "Optimasi Basis Data" : "Database Optimization"}
          </h5>
          <p className="text-[11px] mt-1 leading-relaxed" style={{ color: "var(--text-muted)" }}>
            {lang === "id"
              ? "Menulis penulisan query optimal yang menghindari query lambat (avoiding FULL JOINs / Cartesian products), pengindeksan, serta teknik partisi tabel relasional."
              : "Writing optimal queries that prevent slow query actions (avoiding FULL JOINs / Cartesian products), indexes, and relational database partitioning."}
          </p>
        </div>

        <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-color)" }}>
          <Flame className="h-5 w-5 mb-2 text-rose-500" />
          <h5 className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--text-main)" }}>
            {lang === "id" ? "Pola Pikir Problem-Solving" : "Problem-Solving Mindset"}
          </h5>
          <p className="text-[11px] mt-1 leading-relaxed" style={{ color: "var(--text-muted)" }}>
            {lang === "id" 
              ? "Fokus tinggi mencari anomali data (outliers detection) dan data kosong untuk diubah menjadi kesimpulan taktis manajemen komersial pemasaran."
              : "Highly focused on discovering data anomalies (outliers detection) and null values to convert them into commercial marketing management directives."}
          </p>
        </div>

      </div>

    </div>
  );
}

