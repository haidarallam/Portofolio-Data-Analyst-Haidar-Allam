import React, { useState } from "react";
import { PROJECTS, Project, PythonCell } from "../data/projects";
import { Terminal, Play, CheckCircle2, AlertCircle, RefreshCw, Layers, Database } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { TranslationDict, LOCALIZATION } from "../data/localization";

interface PythonWorkflowProps {
  lang: "id" | "en" | "de";
}

export default function PythonWorkflow({ lang }: PythonWorkflowProps) {
  const t = LOCALIZATION[lang];
  const pythonProjects = PROJECTS.filter(p => p.pythonWorkflow && p.pythonWorkflow.length > 0);
  const [selectedProject, setSelectedProject] = useState<Project>(pythonProjects[0]);
  const [executionState, setExecutionState] = useState<{ [key: string]: "idle" | "running" | "success" }>({});
  const [activeCell, setActiveCell] = useState<string>(selectedProject.pythonWorkflow?.[0]?.id || "");

  const handleRunCell = (cellId: string) => {
    setExecutionState(prev => ({ ...prev, [cellId]: "running" }));
    setTimeout(() => {
      setExecutionState(prev => ({ ...prev, [cellId]: "success" }));
    }, 700);
  };

  const handleRunAll = () => {
    if (!selectedProject.pythonWorkflow) return;
    selectedProject.pythonWorkflow.forEach((cell, index) => {
      setTimeout(() => {
        handleRunCell(cell.id);
      }, index * 400);
    });
  };

  const handleReset = () => {
    setExecutionState({});
  };

  // Switch projects
  const handleProjectChange = (project: Project) => {
    setSelectedProject(project);
    setExecutionState({});
    setActiveCell(project.pythonWorkflow?.[0]?.id || "");
  };

  // Syntax highlighting mock parser
  const renderHighlightedCode = (code: string) => {
    return code.split("\n").map((line, i) => {
      const parts = line.split(/(\s+)/);
      const highlightedLine = parts.map((part, pIdx) => {
        if (/^(def|class|return|if|else|elif|for|while|try|except|with|import|as|from|print|in)$/.test(part)) {
          return <span key={pIdx} className="syntax-keyword">{part}</span>;
        } else if (/^(['"].*?['"])$/.test(part)) {
          return <span key={pIdx} className="syntax-string">{part}</span>;
        } else if (/^(#.*)$/.test(part)) {
          return <span key={pIdx} className="syntax-comment">{part}</span>;
        } else if (/^[0-9]+(\.[0-9]+)?$/.test(part)) {
          return <span key={pIdx} className="syntax-number">{part}</span>;
        } else if (/^(pd|np|plt|sns|xgb|df|df_encoded|X|y|X_train|X_test|y_train|y_test|model|y_pred)$/.test(part)) {
          return <span key={pIdx} className="font-semibold text-blue-400">{part}</span>;
        }
        return part;
      });
      return <div key={i} className="min-h-[1.2rem]">{highlightedLine}</div>;
    });
  };

  // Dynamic project summary translation
  const getProjectSummary = (projId: string) => {
    if (projId === "churn-prediction") {
      return lang === "id"
        ? "Sebuah analisis komprehensif menggunakan Python (Pandas, Logistic Regression, XGBoost) untuk memprediksi churn pelanggan telekomunikasi, menghasilkan penurunan rasio churn sebesar 15% melalui kampanye penahanan yang ditargetkan."
        : "A comprehensive predictive analysis using Python (Pandas, Logistic Regression, XGBoost) to model telecommunications customer churn, achieving a 15% churn reduction via targeted marketing campaigns.";
    } else {
      return lang === "id"
        ? "Pengembangan query database SQL kompleks (PostgreSQL) untuk menyusun model kredit scoring dan otomatisasi ETL data keuangan harian untuk mempercepat persetujuan kredit pinjaman hingga 35%."
        : "Development of complex database SQL schema and queries (PostgreSQL CTEs) to compile credit risk score indicators and automate daily ETL pipeline streams, reducing loan processing timeline by 35%.";
    }
  };

  // Cell elements helper translation mapping
  const getCellTranslations = (cellId: string) => {
    const maps: { [key: string]: { title: string; desc: string; findings: string } } = {
      step1: {
        title: lang === "id" ? "1. Data Loading & Cleaning (Pra-pemrosesan)" : "1. Data Loading & Cleaning (Preprocessing)",
        desc: lang === "id" 
          ? "Langkah awal pembacaan data, menangani nilai kosong pada kolom 'TotalCharges' dengan nilai 'MonthlyCharges', serta mengonversi variabel target 'Churn' menjadi biner (0 dan 1)."
          : "Initial phase of reading dataset, handling empty rows in 'TotalCharges' with logical replacement, and mapping targets.",
        findings: lang === "id"
          ? "Berhasil membersihkan data. Terdapat 11 baris kosong pada TotalCharges yang telah terimputasi secara logis. Ukuran dataset akhir adalah 7,043 baris."
          : "Dataset successfully cleaned. Handled 11 missing entries in TotalCharges via median substitution. Final shape is 7,043 rows."
      },
      step2: {
        title: lang === "id" ? "2. Exploratory Data Analysis (EDA Visual)" : "2. Exploratory Data Analysis (Visual EDA)",
        desc: lang === "id"
          ? "Menganalisis hubungan antara jenis kontrak (Contract) dan rasio kehilangan pelanggan (Churn) untuk menentukan pemicu utama."
          : "Analyzing structural core triggers by grouping contracts against average churn rates to observe customer behavior.",
        findings: lang === "id"
          ? "Pelanggan dengan kontrak bulanan (Month-to-month) memiliki churn rate ekstrem tinggi (42.7%) dibandingkan kontrak satu tahun (11.2%) dan dua tahun (2.8%)."
          : "Month-to-month customers show a highly elevated churn rate (42.7%) compared to long-term commitments. Migrating customers to yearly options is critical."
      },
      step3: {
        title: lang === "id" ? "3. Feature Engineering & Selection" : "3. Feature Engineering & Selection",
        desc: lang === "id"
          ? "Mengonversi variabel kategorikal menjadi numerikal dengan One-Hot Encoding serta menghitung korelasi Pearson untuk memilih fitur yang paling berpengaruh."
          : "Converting nominal strings into binary vectors via dummy encoding and computing Pearson's r statistical coefficients.",
        findings: lang === "id"
          ? "Fitur 'Contract_Month-to-month' adalah prediktor churn positif terkuat. Kebalikan dari itu, Tenure (masa berlangganan) memiliki korelasi negatif yang kuat."
          : "Month-to-month contracts are the strongest positive churn predictor. Conversely, Tenure maintains a strong negative correlation coefficient."
      },
      step4: {
        title: lang === "id" ? "4. Model Training & Evaluation (XGBoost)" : "4. Model Training & Evaluation (XGBoost Classifier)",
        desc: lang === "id"
          ? "Membagi dataset menjadi Data Latih (80%) dan Data Uji (20%), lalu melatih model algoritma XGBoost Classifier dan mengukur performanya menggunakan metrik Akurasi dan ROC-AUC."
          : "Splitting database into Train (80%) & Test (20%) subsets, training a robust XGBoost tree classifier, and reporting metrics.",
        findings: lang === "id"
          ? "Model XGBoost menghasilkan performa paling optimal dengan nilai ROC-AUC 84.9%. Sistem ini dapat mendeteksi pelanggan potensial churn dengan akurasi 80.4%."
          : "XGBoost algorithm achieves the highest ROC-AUC of 84.9%. Real-time inference models predict churn candidates with 80.4% testing accuracy."
      },
      sql1: {
        title: lang === "id" ? "1. Advanced SQL CTE for Credit Risk Evaluation" : "1. Advanced SQL CTE for Credit Risk Stratification",
        desc: lang === "id"
          ? "Query di atas mendemonstrasikan penguasaan SQL tingkat lanjut, mencakup Common Table Expressions (CTE), fungsi agregasi terkondisi, penanganan pembagian dengan nol menggunakan NULLIF, serta Window Functions (RANK()) untuk merancang segmentasi risiko kredit nasabah secara otomatis."
          : "This query leverages multiple CTE stages, NULLIF division guards, aggregate filters, and RANK() window functions to categorize risk indices.",
        findings: lang === "id"
          ? "Dengan mengimplementasikan pengelompokan risiko otomatis ini secara real-time di database, waktu persetujuan kredit dipangkas dari rata-rata 3 hari menjadi kurang dari 1 jam untuk kategori risiko rendah."
          : "Deploying this automated segmentation directly trims credit approval lifecycles from 3 working days down to under 50 minutes for pre-approved cohorts."
      }
    };

    return maps[cellId] || { title: "Cell", desc: "No description", findings: "Executed" };
  };

  return (
    <div className="rounded-2xl border transition-colors duration-200" style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-color)" }} id="python-workflow-section">
      
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 sm:p-6 pb-6 border-b" style={{ borderColor: "var(--border-color)" }}>
        <div>
          <h2 className="text-xl sm:text-2xl font-black uppercase font-display flex items-center gap-2" style={{ color: "var(--text-main)" }}>
            <Terminal className="h-6 w-6" style={{ color: "var(--brand-solid)" }} />
            <span>{t.jupyterTitle}</span>
          </h2>
          <p className="text-xs sm:text-sm mt-1" style={{ color: "var(--text-muted)" }}>
            {t.jupyterSub}
          </p>
        </div>

        {/* Project Selector Tab buttons */}
        <div className="flex p-1 rounded-xl border self-start md:self-auto" style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-color)" }}>
          {pythonProjects.map((p) => (
            <button
              key={p.id}
              id={`btn-pj-select-${p.id}`}
              onClick={() => handleProjectChange(p)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold uppercase transition-all cursor-pointer ${
                selectedProject.id === p.id
                  ? "shadow-sm text-white"
                  : ""
              }`}
              style={{
                backgroundColor: selectedProject.id === p.id ? "var(--brand-solid)" : "transparent",
                color: selectedProject.id === p.id ? "#ffffff" : "var(--text-muted)"
              }}
            >
              {p.id === "churn-prediction" ? "Python (Prediction)" : "SQL (Credit Risk)"}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Overview Box */}
        <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-color)" }}>
          <h3 className="text-[10px] font-bold uppercase tracking-widest mb-1 font-mono" style={{ color: "var(--brand-solid)" }}>
            {t.jupyterObj}
          </h3>
          <p className="text-sm leading-relaxed" style={{ color: "var(--text-main)" }}>
            {getProjectSummary(selectedProject.id)}
          </p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {selectedProject.skills.map((skill, sIdx) => (
              <span key={sIdx} className="border px-2 py-0.5 rounded text-[10px] font-mono" style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-color)", color: "var(--text-muted)" }}>
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Control Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="text-[10px] font-bold font-mono uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
            KERNEL: <span style={{ color: "var(--brand-solid)" }}>● ONLINE (IPYTHON 3.10)</span>
          </div>
          <div className="flex gap-2">
            <button
              id="btn-run-all-jupyter"
              onClick={handleRunAll}
              className="flex items-center gap-1.5 text-white text-xs font-bold uppercase font-mono px-3.5 py-2 rounded-lg cursor-pointer transition-colors shadow-sm"
              style={{ backgroundColor: "var(--brand-solid)" }}
            >
              <Play className="h-3 w-3 fill-white" />
              <span>{t.jupyterRunAll}</span>
            </button>
            <button
              id="btn-reset-jupyter"
              onClick={handleReset}
              className="flex items-center gap-1.5 border text-xs font-bold uppercase font-mono px-3.5 py-2 rounded-lg cursor-pointer transition-colors"
              style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-color)", color: "var(--text-muted)" }}
            >
              <RefreshCw className="h-3 w-3" />
              <span>{t.jupyterReset}</span>
            </button>
          </div>
        </div>

        {/* Notebook layout */}
        <div className="space-y-6" id="jupyter-notebook">
          {selectedProject.pythonWorkflow?.map((cell, idx) => {
            const state = executionState[cell.id] || "idle";
            const isActive = activeCell === cell.id;
            const meta = getCellTranslations(cell.id);
            const cellCode = (lang === "en" && cell.code_en) ? cell.code_en : ((lang === "id" && cell.code_id) ? cell.code_id : cell.code);
            const cellOutput = (lang === "en" && cell.output_en) ? cell.output_en : ((lang === "id" && cell.output_id) ? cell.output_id : cell.output);

            return (
              <div
                key={cell.id}
                onClick={() => setActiveCell(cell.id)}
                className="rounded-xl border transition-all overflow-hidden"
                style={{
                  borderColor: isActive ? "var(--brand-solid)" : "var(--border-color)",
                  backgroundColor: isActive ? "var(--bg-primary)" : "transparent",
                  boxShadow: isActive ? "0 4px 20px -2px rgba(70,130,169,0.1)" : "none"
                }}
              >
                {/* Cell Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b" style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-color)" }}>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>In [{state === "idle" ? " " : state === "running" ? "*" : idx + 1}]:</span>
                    <p className="text-xs sm:text-sm font-bold font-display" style={{ color: "var(--text-main)" }}>{meta.title}</p>
                  </div>
                  
                  {/* Run cell buttons */}
                  <button
                    id={`btn-run-cell-${cell.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRunCell(cell.id);
                    }}
                    disabled={state === "running"}
                    className="flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[10px] font-mono font-bold uppercase select-none cursor-pointer transition-all border"
                    style={{
                      backgroundColor: state === "success" ? "rgba(16, 185, 129, 0.15)" : "var(--bg-primary)",
                      color: state === "success" ? "#10b981" : "var(--brand-solid)",
                      borderColor: state === "success" ? "#10b981" : "var(--border-color)"
                    }}
                  >
                    <Play className={`h-2.5 w-2.5 ${state === "running" ? "animate-spin" : ""}`} />
                    <span>{state === "running" ? "RUNNING" : state === "success" ? "SUCCESS" : "RUN CELL"}</span>
                  </button>
                </div>

                {/* Cell Code Block */}
                <div className="p-4 font-mono text-xs overflow-x-auto relative" style={{ backgroundColor: "rgba(0,0,0,0.03)", color: "var(--text-main)" }}>
                  {renderHighlightedCode(cellCode)}
                  <div className="text-right text-[9px] border-t mt-3 pt-2 font-semibold tracking-wider font-mono uppercase" style={{ borderColor: "var(--border-color)", color: "var(--text-muted)" }}>
                    {selectedProject.id === "churn-prediction" ? t.jupyterKernel : "Engine: PostgreSQL Enterprise"}
                  </div>
                </div>

                {/* Cell Output */}
                {state !== "idle" && (
                  <div className="p-4 border-t" style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-color)" }}>
                    <span className="font-mono text-xs block mb-2" style={{ color: "var(--text-muted)" }}>Out [{idx + 1}]:</span>
                    
                    {state === "running" ? (
                      <div className="flex items-center gap-3 py-6 justify-center">
                        <RefreshCw className="h-5 w-5 animate-spin" style={{ color: "var(--brand-solid)" }} />
                        <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>Loading kernel sandbox...</span>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        
                        {/* Detailed Table Render */}
                        {cell.outputType === "table" && (
                          <div className="overflow-x-auto border rounded-lg" style={{ borderColor: "var(--border-color)", backgroundColor: "var(--bg-primary)" }}>
                            <table className="w-full text-left font-mono text-xs border-collapse">
                              <thead>
                                <tr className="border-b" style={{ borderColor: "var(--border-color)", backgroundColor: "rgba(0,0,0,0.02)" }}>
                                  {Object.keys((cellOutput as any[])[0] || {}).map((header, hIdx) => (
                                    <th key={hIdx} className="px-3 py-2 font-bold uppercase tracking-wider" style={{ color: "var(--text-main)" }}>{header}</th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {(cellOutput as any[]).map((row, rIdx) => (
                                  <tr key={rIdx} className="border-b" style={{ borderColor: "var(--border-color)" }}>
                                    {Object.values(row).map((val: any, vIdx) => (
                                      <td key={vIdx} className="px-3 py-2" style={{ color: "var(--text-muted)" }}>{String(val)}</td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}

                        {/* Detailed Chart Render */}
                        {cell.outputType === "chart" && (
                          <div className="p-4 rounded-lg border flex flex-col md:flex-row items-center gap-6" style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-color)" }}>
                            <div className="w-full md:w-3/5 h-48">
                              <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={cellOutput as any[]}>
                                  <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} />
                                  <YAxis stroke="#64748b" fontSize={10} tickFormatter={(v) => `${v}%`} tickLine={false} />
                                  <Tooltip
                                    contentStyle={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-color)" }}
                                  />
                                  <Bar dataKey="ChurnRate" radius={[6, 6, 0, 0]}>
                                    {(cellOutput as any[]).map((entry, index) => {
                                      const col = entry.name.toLowerCase().includes("month") ? "#f43f5e" : "#4682A9";
                                      return <Cell key={`cell-${index}`} fill={col} />;
                                    })}
                                  </Bar>
                                </BarChart>
                              </ResponsiveContainer>
                            </div>

                            <div className="w-full md:w-2/5 p-2 space-y-1">
                              <p className="font-mono text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: "var(--text-main)" }}>{lang === "id" ? "Rasio Churn:" : "Churn Rates:"}</p>
                              {(cellOutput as any[]).map((entry, eIdx) => (
                                <div key={eIdx} className="flex justify-between items-center text-xs">
                                  <span style={{ color: "var(--text-muted)" }}>{entry.name}:</span>
                                  <span className="font-bold font-mono" style={{ color: entry.ChurnRate > 30 ? "#f43f5e" : "#10b981" }}>
                                    {entry.label}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Findings Panel with custom borders */}
                        <div className="rounded-lg border p-3 flex items-start gap-2.5" style={{ backgroundColor: "var(--brand-cream)", borderColor: "var(--brand-middle)" }}>
                          <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" style={{ color: "var(--brand-solid)" }} />
                          <div>
                            <p className="text-[10px] font-mono font-bold uppercase tracking-widest" style={{ color: "var(--brand-solid)" }}>{t.jupyterInsights}</p>
                            <p className="text-xs mt-1 leading-relaxed" style={{ color: "var(--text-main)" }}>{meta.findings}</p>
                          </div>
                        </div>

                      </div>
                    )}
                  </div>
                )}
                
                {/* Cell Footer Note */}
                <div className="px-4 py-2 border-t text-[11px]" style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-color)", color: "var(--text-muted)" }}>
                  {meta.desc}
                </div>

              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}

