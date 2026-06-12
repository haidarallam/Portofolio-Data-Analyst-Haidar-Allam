import React, { useState } from "react";
import { PROJECTS } from "../data/projects";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area, Cell } from "recharts";
import { Database, Filter, Layers, Share2, Award, ArrowUpRight, TrendingUp, RefreshCw } from "lucide-react";
import { TranslationDict, LOCALIZATION } from "../data/localization";

interface TableauDashboardProps {
  lang: "id" | "en" | "de";
  theme: "dark" | "light";
}

export default function TableauDashboard({ lang, theme }: TableauDashboardProps) {
  const t = LOCALIZATION[lang];
  const pData = PROJECTS.find(p => p.id === "tableau-sales-ops")?.interactiveData;

  const [selectedRegion, setSelectedRegion] = useState<"All" | "West" | "East" | "Central" | "South">("All");
  const [selectedCategory, setSelectedCategory] = useState<"All" | "Technology" | "Furniture" | "Office Supplies">("All");
  const [dashboardTab, setDashboardTab] = useState<"recharts" | "tableau-embed">("recharts");

  if (!pData) return null;

  // Derive customized metrics based on regional state and category boundaries
  const getFilteredMetrics = () => {
    let sales = pData.metrics.totalSales;
    let profit = pData.metrics.totalProfit;
    let orders = pData.metrics.totalOrders;

    if (selectedRegion !== "All") {
      const reg = pData.regionalData[selectedRegion];
      sales = reg.sales;
      profit = reg.profit;
      orders = Math.round(reg.sales / 230);
    }

    if (selectedCategory !== "All") {
      const catObj = pData.categories.find((c: any) => c.category === selectedCategory);
      if (catObj) {
        const catSales = catObj.subcategories.reduce((acc: number, val: any) => acc + val.sales, 0);
        const catProfit = catObj.subcategories.reduce((acc: number, val: any) => acc + val.profit, 0);
        
        if (selectedRegion !== "All") {
          sales = Math.round(catSales * 0.3);
          profit = Math.round(catProfit * 0.3);
          orders = Math.round(sales / 230);
        } else {
          sales = catSales;
          profit = catProfit;
          orders = Math.round(catSales / 230);
        }
      }
    }

    const margin = sales > 0 ? (profit / sales) * 100 : 0;
    return { sales, profit, margin, orders };
  };

  const currentMetrics = getFilteredMetrics();

  // Create subcategory data based on filtering criteria
  const getSubcategoryData = () => {
    let cats = pData.categories;
    if (selectedCategory !== "All") {
      cats = pData.categories.filter((c: any) => c.category === selectedCategory);
    }

    const result: any[] = [];
    cats.forEach((cat: any) => {
      cat.subcategories.forEach((sub: any) => {
        let sales = sub.sales;
        let profit = sub.profit;

        if (selectedRegion !== "All") {
          const regionalFactors: { [key: string]: number } = { West: 0.34, East: 0.29, Central: 0.21, South: 0.16 };
          const factor = regionalFactors[selectedRegion];
          sales = Math.round(sub.sales * factor);
          profit = Math.round(sub.profit * (factor + (selectedRegion === "Central" ? -0.05 : 0.02)));
        }

        result.push({
          name: sub.name,
          Category: cat.category,
          Sales: sales,
          Profit: profit,
          Margin: sales > 0 ? parseFloat(((profit / sales) * 100).toFixed(2)) : 0
        });
      });
    });

    return result.sort((a, b) => b.Sales - a.Sales);
  };

  const subcategoryList = getSubcategoryData();

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0
    }).format(num).replace("$", "$ ");
  };

  return (
    <div className="rounded-2xl border transition-colors duration-200" style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-color)" }} id="tableau-bi-section">
      
      {/* Title */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 sm:p-6 pb-6 border-b" style={{ borderColor: "var(--border-color)" }}>
        <div>
          <h2 className="text-xl sm:text-2xl font-black uppercase font-display flex items-center gap-2 text-main" style={{ color: "var(--text-main)" }}>
            <Database className="h-6 w-6" style={{ color: "var(--brand-solid)" }} />
            <span>{t.tableauTitle}</span>
          </h2>
          <p className="text-xs sm:text-sm mt-1" style={{ color: "var(--text-muted)" }}>
            {t.tableauSub}
          </p>
        </div>

        {/* Tableau View Toggle */}
        <div className="flex p-1 rounded-xl border self-start lg:self-auto" style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-color)" }}>
          <button
            id="tab-recharts-toggle"
            onClick={() => setDashboardTab("recharts")}
            className="px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase cursor-pointer transition-all"
            style={{
              backgroundColor: dashboardTab === "recharts" ? "var(--brand-solid)" : "transparent",
              color: dashboardTab === "recharts" ? "#ffffff" : "var(--text-muted)"
            }}
          >
            {t.tableauResponsive}
          </button>
          <button
            id="tab-tableau-toggle"
            onClick={() => setDashboardTab("tableau-embed")}
            className="px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase cursor-pointer transition-all"
            style={{
              backgroundColor: dashboardTab === "tableau-embed" ? "var(--brand-solid)" : "transparent",
              color: dashboardTab === "tableau-embed" ? "#ffffff" : "var(--text-muted)"
            }}
          >
            {t.tableauEmbedPortal}
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        {dashboardTab === "recharts" ? (
          <div className="space-y-6" id="interactive-analytics-board">
            
            {/* Controllers Filter Section (Adapting colors) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-xl border" style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-color)" }}>
              
              {/* Filter 1: Regions */}
              <div className="flex flex-col space-y-2">
                <label className="text-xs font-bold flex items-center gap-1.5 uppercase" style={{ color: "var(--text-main)" }}>
                  <Filter className="h-3 w-3" style={{ color: "var(--brand-solid)" }} /> 
                  {t.tableauFilterRegion}
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {(["All", "West", "East", "Central", "South"] as const).map((r) => (
                    <button
                      key={r}
                      id={`btn-reg-filter-${r}`}
                      onClick={() => setSelectedRegion(r)}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer shadow-sm"
                      style={{
                        backgroundColor: selectedRegion === r ? "var(--brand-solid)" : "var(--bg-secondary)",
                        color: selectedRegion === r ? "#ffffff" : "var(--text-muted)"
                      }}
                    >
                      {r === "All" ? (lang === "id" ? "Semua" : "All Regions") : r}
                    </button>
                  ))}
                </div>
              </div>

              {/* Filter 2: Categories */}
              <div className="flex flex-col space-y-2">
                <label className="text-xs font-bold flex items-center gap-1.5 uppercase" style={{ color: "var(--text-main)" }}>
                  <Layers className="h-3 w-3" style={{ color: "var(--brand-solid)" }} />
                  {t.tableauFilterCat}
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {(["All", "Technology", "Furniture", "Office Supplies"] as const).map((c) => (
                    <button
                      key={c}
                      id={`btn-cat-filter-${c.replace(" ", "-")}`}
                      onClick={() => setSelectedCategory(c)}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer shadow-sm"
                      style={{
                        backgroundColor: selectedCategory === c ? "var(--brand-solid)" : "var(--bg-secondary)",
                        color: selectedCategory === c ? "#ffffff" : "var(--text-muted)"
                      }}
                    >
                      {c === "All" ? (lang === "id" ? "Semua Kategori" : "All Verticals") : c}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Interactive KPI Cards Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4" id="tableau-kpi-row">
              
              <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-color)" }}>
                <p className="font-mono text-[9px] uppercase tracking-wider font-bold" style={{ color: "var(--text-muted)" }}>{t.tableauKPIRev}</p>
                <h4 className="text-lg sm:text-2xl font-black font-display mt-1.5" style={{ color: "var(--text-main)" }}>{formatIDR(currentMetrics.sales)}</h4>
                <div className="flex items-center gap-1 mt-1 font-mono text-[10px] text-emerald-500">
                  <TrendingUp className="h-3 w-3" />
                  <span>{t.tableauTargetMet}</span>
                </div>
              </div>

              <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-color)" }}>
                <p className="font-mono text-[9px] uppercase tracking-wider font-bold" style={{ color: "var(--text-muted)" }}>{t.tableauKPIProfit}</p>
                <h4 className="text-lg sm:text-2xl font-black font-display mt-1.5" style={{ color: currentMetrics.profit >= 0 ? "#10b981" : "#f43f5e" }}>
                  {formatIDR(currentMetrics.profit)}
                </h4>
                <div className="flex items-center gap-1 mt-1 font-mono text-[10px]" style={{ color: "var(--text-muted)" }}>
                  <span>E-Store conversion</span>
                </div>
              </div>

              <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-color)" }}>
                <p className="font-mono text-[9px] uppercase tracking-wider font-bold" style={{ color: "var(--text-muted)" }}>{t.tableauKPIMargin}</p>
                <h4 className="text-lg sm:text-2xl font-black font-display mt-1.5" style={{ color: "var(--text-main)" }}>{currentMetrics.margin.toFixed(2)}%</h4>
                <div className="flex items-center gap-1 mt-1 font-mono text-[10px]">
                  <span className={currentMetrics.margin > 12 ? "text-emerald-500" : "text-amber-500"}>
                    {currentMetrics.margin > 12 ? t.tableauHealthyMargin : t.tableauLowMargin}
                  </span>
                </div>
              </div>

              <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-color)" }}>
                <p className="font-mono text-[9px] uppercase tracking-wider font-bold" style={{ color: "var(--text-muted)" }}>{t.tableauKPIVolume}</p>
                <h4 className="text-lg sm:text-2xl font-black font-display mt-1.5" style={{ color: "var(--text-main)" }}>{currentMetrics.orders.toLocaleString()}</h4>
                <div className="flex items-center gap-1 mt-1 font-mono text-[10px]" style={{ color: "var(--text-muted)" }}>
                  <span>Unit deliveries</span>
                </div>
              </div>

            </div>

            {/* Core Graphical representations */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Graph: Profitability by subcategory */}
              <div className="lg:col-span-8 rounded-xl border p-4" style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-color)" }}>
                <div className="flex items-center justify-between mb-4 border-b pb-2.5" style={{ borderColor: "var(--border-color)" }}>
                  <h5 className="text-xs sm:text-sm font-bold font-display" style={{ color: "var(--text-main)" }}>{t.tableauOlapChart}</h5>
                  <span className="text-[10px] font-semibold font-mono" style={{ color: "var(--text-muted)" }}>DESCENDING BY SALES</span>
                </div>
                
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={subcategoryList}>
                      <CartesianGrid strokeDasharray="3 3" stroke={theme === "dark" ? "#1e293b" : "#e2e8f0"} />
                      <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={10} tickLine={false} />
                      <YAxis stroke="var(--text-muted)" fontSize={10} tickLine={false} />
                      <Tooltip
                        contentStyle={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-color)", borderRadius: 8 }}
                      />
                      <Legend wrapperStyle={{ fontSize: 11 }} />
                      <Area type="monotone" dataKey="Sales" stroke="#4682A9" fill="rgba(70, 130, 169, 0.15)" strokeWidth={2} name="Sales ($)" />
                      <Area type="monotone" dataKey="Profit" stroke="#10b981" fill="rgba(16, 185, 129, 0.15)" strokeWidth={2} name="Profit ($)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Right: Regional Margin analysis */}
              <div className="lg:col-span-4 rounded-xl border p-4 flex flex-col justify-between" style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-color)" }}>
                
                <div>
                  <h5 className="text-xs sm:text-sm font-bold font-display border-b pb-2.5 mb-3.5" style={{ color: "var(--text-main)", borderColor: "var(--border-color)" }}>
                    Regional Metrics Drill (OLAP)
                  </h5>
                  <div className="space-y-2.5">
                    {Object.entries(pData.regionalData).map(([key, value]: [string, any]) => {
                      const isSelected = selectedRegion === "All" || selectedRegion === key;
                      return (
                        <div
                          key={key}
                          onClick={() => setSelectedRegion(key as any)}
                          className="rounded-lg p-3 border transition-all cursor-pointer"
                          style={{
                            borderColor: isSelected ? "var(--brand-solid)" : "var(--border-color)",
                            backgroundColor: isSelected ? "var(--bg-secondary)" : "transparent",
                            opacity: isSelected ? 1 : 0.4
                          }}
                        >
                          <div className="flex justify-between items-center text-xs">
                            <span className="font-mono font-bold uppercase" style={{ color: "var(--text-main)" }}>{key} Region</span>
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold`} style={{ color: "var(--brand-solid)", backgroundColor: "var(--brand-cream)" }}>
                              Margin: {value.margin}%
                            </span>
                          </div>
                          <div className="flex justify-between items-center font-mono mt-1.5 text-[10px]" style={{ color: "var(--text-muted)" }}>
                            <span>Sales: {formatIDR(value.sales)}</span>
                            <span>Profit: {formatIDR(value.profit)}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Reset filters */}
                <button
                  id="btn-unfilter-tableau"
                  onClick={() => { setSelectedRegion("All"); setSelectedCategory("All"); }}
                  className="w-full mt-4 bg-transparent border text-xs font-bold uppercase tracking-wider py-2.5 rounded-lg cursor-pointer transition-all hover:bg-neutral-500/10"
                  style={{ borderColor: "var(--border-color)", color: "var(--text-main)" }}
                >
                  Reset Filters
                </button>

              </div>

            </div>

            {/* Strategic Insight card */}
            <div className="rounded-xl border p-4 flex items-start gap-3" style={{ backgroundColor: "var(--brand-cream)", borderColor: "var(--brand-middle)" }}>
              <div className="h-6 w-6 rounded flex items-center justify-center font-bold text-xs shrink-0 mt-0.5" style={{ backgroundColor: "rgba(70,130,169,0.15)", color: "var(--brand-solid)" }}>
                💡
              </div>
              <div>
                <p className="text-[10px] font-mono font-bold uppercase tracking-widest" style={{ color: "var(--brand-solid)" }}>{t.tableauInsightTitle}</p>
                <p className="text-xs mt-1 leading-relaxed" style={{ color: "var(--text-main)" }}>
                  {t.tableauInsightText}
                </p>
              </div>
            </div>

          </div>
        ) : (
          /* Tableau Public embed options */
          <div className="rounded-xl border p-6 space-y-6" style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-color)" }} id="tableau-embed-guide">
            
            <div className="flex flex-col md:flex-row gap-6 items-center">
              
              <div className="w-full md:w-1/3 flex justify-center">
                <div className="relative p-4 border rounded-xl max-w-[240px] text-center shadow-md" style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-color)" }}>
                  <Database className="h-16 w-16 mx-auto opacity-80 mt-4" style={{ color: "var(--brand-solid)" }} />
                  <p className="font-bold font-display mt-4 text-sm" style={{ color: "var(--text-main)" }}>Tableau JS API Integrated</p>
                  <p className="text-[10px] font-mono mt-1" style={{ color: "var(--text-muted)" }}>Cross-Origin Safe Embedding</p>
                  <div className="h-1.5 w-full rounded mt-4" style={{ backgroundColor: "var(--brand-solid)" }} />
                </div>
              </div>

              <div className="w-full md:w-2/3 space-y-3">
                <h4 className="text-base sm:text-lg font-bold font-display" style={{ color: "var(--text-main)" }}>
                  {lang === "id" ? "Dokumentasi Integrasi Tableau JS V3" : "Tableau JS SDK Integration Documentation"}
                </h4>
                <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {lang === "id" 
                    ? "Dalam skenario industri profesional, Haidar meluncurkan Visualisasi BI Tableau Desktop miliknya langsung ke Tableau Server korporat. Lembar kerja di-mount secara asynchronous menggunakan Tableau Embedding SDK V3."
                    : "In complex business environments, Haidar registers live reports to Tableau Cloud or private corporate nodes. Sheet items are asynchronously injected into customer applications using security token protocols."}
                </p>
                <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {lang === "id"
                    ? "Ini menjamin bahwa eksekutif, rekruter, dan pimpinan divisi Anda dapat menyaring data operasional multi-cabang tanpa memicu kebocoran kredensial atau lag grafis."
                    : "This guarantees internal and external users can aggregate store, product, and supply chain timelines smoothly while maintaining strict Row-Level Security configurations."}
                </p>
              </div>

            </div>

            {/* Embed snippet code block */}
            <div className="border rounded-lg p-4 font-mono text-xs space-y-2" style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-color)" }}>
              <p className="text-[10px] uppercase font-bold tracking-wider" style={{ color: "var(--brand-solid)" }}>Production code template (React.js):</p>
              <pre className="overflow-x-auto text-[11px] p-3 rounded" style={{ backgroundColor: "rgba(0,0,0,0.05)", color: "var(--text-main)" }}>
{`import React, { useEffect, useRef } from 'react';

export function TableauEmbed() {
  const ref = useRef(null);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://public.tableau.com/javascripts/api/tableau.embedding.3.latest.min.js';
    script.type = 'module';
    document.head.appendChild(script);

    return () => { document.head.removeChild(script); };
  }, []);

  return (
    <tableau-viz 
      id="tableauViz" 
      src="https://public.tableau.com/views/SuperstoreDataset/SalesDetails"
      toolbar="bottom"
      hide-tabs="true"
      style={{ width: '100%', height: '550px' }}
    />
  );
}`}
              </pre>
            </div>

          </div>
        )}
      </div>

    </div>
  );
}
