import React from "react";
import { Menu, Database, FileText, Terminal, Code } from "lucide-react";
import { LOCALIZATION } from "../data/localization";

interface SidebarProps {
  isExpanded: boolean;
  onToggle: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  lang: "id" | "en" | "de";
}

export default function Sidebar({
  isExpanded,
  onToggle,
  activeTab,
  setActiveTab,
  lang,
}: SidebarProps) {
  const t = LOCALIZATION[lang];

  const navItems = [
    { id: "overview", label: t.navOverview, icon: FileText },
    { id: "python", label: t.navWorkflow, icon: Terminal },
    { id: "tableau", label: t.navTableau, icon: Database },
    { id: "skills", label: t.navSkills, icon: Code },
  ];

  return (
    <aside
      className={`sticky top-0 h-screen shrink-0 flex flex-col transition-all duration-300 relative z-20 border-r ${
        isExpanded ? "w-64" : "w-[60px]"
      }`}
      style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-color)" }}
    >
      {/* Target logo/header height consistency */}
      <div className={`h-16 lg:h-20 flex items-center shrink-0 ${isExpanded ? "px-6" : "justify-center"}`}>
        <button 
          onClick={onToggle}
          className="p-2 transition-opacity cursor-pointer hover:opacity-75 flex items-center justify-center"
          style={{ color: "var(--text-main)" }}
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      <nav className={`flex-1 flex flex-col gap-4 py-6 overflow-y-auto overflow-x-hidden ${isExpanded ? "px-4" : "px-0"}`}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              title={isExpanded ? undefined : item.label}
              className={`flex items-center transition-all duration-300 cursor-pointer overflow-hidden ${
                isExpanded ? "px-4 py-2" : "py-2 justify-center"
              }`}
              style={{
                color: isActive ? "var(--brand-solid)" : "var(--text-muted)",
              }}
            >
              <div className={`flex shrink-0 items-center justify-center transition-transform duration-300 ${isActive ? "scale-110" : "scale-100"}`}>
                <Icon className="h-5 w-5" strokeWidth={isActive ? 2.5 : 2} />
              </div>

              {/* Text Label */}
              <div
                className={`text-left whitespace-nowrap text-[11px] uppercase tracking-wider transition-all duration-300 overflow-hidden ${
                  isExpanded ? "flex-1 opacity-100 w-auto ml-4" : "flex-none opacity-0 w-0 ml-0"
                } ${isActive ? "font-bold" : "font-semibold"}`}
              >
                {item.label}
              </div>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
