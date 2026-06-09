/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Database, 
  Code, 
  ShieldCheck, 
  FolderGit2, 
  CloudLightning, 
  Copy, 
  Check, 
  Search,
  BookOpen
} from "lucide-react";
import { 
  docsDbDesign, 
  docsApiStructure, 
  docsSecurityFeatures, 
  docsAndroidStructure, 
  docsDeployment 
} from "../data";

export default function DevDocs() {
  const [activeTab, setActiveTab] = useState<"database" | "api" | "security" | "android" | "deploy">("database");
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(id);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const getDocContent = () => {
    switch (activeTab) {
      case "database": return docsDbDesign;
      case "api": return docsApiStructure;
      case "security": return docsSecurityFeatures;
      case "android": return docsAndroidStructure;
      case "deploy": return docsDeployment;
    }
  };

  const tabs = [
    { id: "database" as const, label: "Database Design", icon: Database, color: "text-blue-500 bg-blue-50 dark:bg-blue-950/40" },
    { id: "api" as const, label: "API Blueprint", icon: Code, color: "text-emerald-500 bg-emerald-50 dark:bg-emerald-950/40" },
    { id: "security" as const, label: "Security & Rules", icon: ShieldCheck, color: "text-purple-500 bg-purple-50 dark:bg-purple-950/40" },
    { id: "android" as const, label: "Android Native Client", icon: FolderGit2, color: "text-amber-500 bg-amber-50 dark:bg-amber-950/40" },
    { id: "deploy" as const, label: "Cloud Deployment", icon: CloudLightning, color: "text-pink-500 bg-pink-50 dark:bg-pink-950/40" },
  ];

  const renderContentWithCodeFormatting = (text: string) => {
    const lines = text.split("\n");
    let inCodeBlock = false;
    let codeBlockContent: string[] = [];
    let codeBlockLanguage = "";
    
    return lines.map((line, index) => {
      if (line.startsWith("```")) {
        if (inCodeBlock) {
          inCodeBlock = false;
          const fullCode = codeBlockContent.join("\n");
          const blockId = `code_${activeTab}_${index}`;
          const currentCode = fullCode;
          
          const codeBlockElement = (
            <div key={index} className="relative my-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-900/95 overflow-hidden shadow-md font-mono text-xs text-slate-100">
              <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800 bg-slate-950 font-sans text-xs text-slate-400">
                <span>{codeBlockLanguage || "Source Code"}</span>
                <button
                  id={`copy-btn-${blockId}`}
                  onClick={() => handleCopy(currentCode, blockId)}
                  className="flex items-center gap-1 hover:text-white transition-colors py-1 px-2 rounded hover:bg-slate-800 cursor-pointer"
                >
                  {copiedSection === blockId ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400 font-medium">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-4 overflow-x-auto leading-relaxed whitespace-pre font-mono">
                <code>{fullCode}</code>
              </pre>
            </div>
          );
          codeBlockContent = [];
          return codeBlockElement;
        } else {
          inCodeBlock = true;
          codeBlockLanguage = line.substring(3).trim();
          return null;
        }
      }

      if (inCodeBlock) {
        codeBlockContent.push(line);
        return null;
      }

      // Format markdown titles
      if (line.startsWith("#### ")) {
        return <h4 key={index} className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-5 mb-2 font-display">{line.replace("#### ", "")}</h4>;
      }
      if (line.startsWith("### ")) {
        return <h3 key={index} className="text-base font-bold text-slate-900 dark:text-white mt-6 mb-3 border-b border-slate-100 dark:border-slate-800 pb-1 font-display">{line.replace("### ", "")}</h3>;
      }
      if (line.startsWith("## ")) {
        return <h2 key={index} className="text-lg font-bold text-slate-900 dark:text-white mt-8 mb-4 font-display border-l-4 border-indigo-500 pl-3">{line.replace("## ", "")}</h2>;
      }

      // Format bullet keys
      if (line.startsWith("* ")) {
        const parts = line.replace("* ", "").split(" - ");
        if (parts.length > 1) {
          return (
            <li key={index} className="ml-5 list-disc text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-1.5">
              <strong className="text-slate-800 dark:text-slate-200">{parts[0]}</strong>: {parts.slice(1).join(" - ")}
            </li>
          );
        }
        return <li key={index} className="ml-5 list-disc text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-1.5">{line.replace("* ", "")}</li>;
      }

      if (line.trim() === "") return <div key={index} className="h-2" />;

      return <p key={index} className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-2">{line}</p>;
    });
  };

  const handleExportAll = () => {
    const fullContent = `BAZAAR MARKETPLACE ARCHITECTURE BLUEPRINTS\n============================================\n\n${docsDbDesign}\n\n${docsApiStructure}\n\n${docsSecurityFeatures}\n\n${docsAndroidStructure}\n\n${docsDeployment}`;
    const blob = new Blob([fullContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Bazaar_Marketplace_Backend_And_Android_Architecture.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-900 rounded-2xl overflow-hidden transition-colors shadow-inner" id="dev-docs-container">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 gap-3">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-1 px-2.5 rounded bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 font-mono text-[10px] uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-semibold shadow-sm">
              developer kit
            </div>
          </div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-1 font-display">
            Architecture Blueprint & Native Android Hub
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Production-ready specifications, database design configurations, security rules, and Android packaging configurations.
          </p>
        </div>
        <button
          id="btn-export-all-docs"
          onClick={handleExportAll}
          className="flex items-center gap-1.5 py-1.5 px-3.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-sm hover:shadow-md transition-all self-end sm:self-center cursor-pointer"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Download Dev Spec</span>
        </button>
      </div>

      {/* Workspace Split */}
      <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
        {/* Navigation Rail */}
        <div className="w-full md:w-64 bg-slate-50 dark:bg-slate-950 border-r border-slate-200 dark:border-slate-900 p-3 overflow-y-auto flex md:flex-col gap-2 md:gap-1.5 shrink-0 scrollbar-none scroll-smooth">
          <div className="hidden md:block py-1.5 px-3 mb-2 font-mono text-[10px] text-slate-400 uppercase tracking-widest font-bold">
            Spec Directories
          </div>
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`dev-tab-trigger-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 w-full text-left p-2.5 rounded-xl transition-all cursor-pointer select-none border whitespace-nowrap md:whitespace-normal shrink-0 ${
                  isActive 
                    ? "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white shadow-sm font-semibold" 
                    : "border-transparent text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/50 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
              >
                <div className={`p-1.5 rounded-lg ${tab.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-xs">{tab.label}</span>
              </button>
            );
          })}

          <div className="hidden md:block mt-auto p-3.5 bg-indigo-50/50 dark:bg-indigo-950/20 rounded-xl border border-indigo-100 dark:border-indigo-900/40">
            <h5 className="text-[11px] font-bold text-indigo-950 dark:text-indigo-300 font-display">Looking for Native Code?</h5>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 leading-normal">
              Go to the <b>Android Native Client</b> section to inspect local Jetpack Compose wrappers, DTO classes, and file bindings.
            </p>
          </div>
        </div>

        {/* Content View */}
        <div className="flex-1 bg-white dark:bg-slate-900 flex flex-col overflow-hidden">
          {/* Subheading / Search */}
          <div className="px-5 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Database className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono">
                SPEC_VIEWER // {activeTab.toUpperCase()}_SCHEMA
              </span>
            </div>
            
            <div className="relative max-w-44 sm:max-w-64">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400 dark:text-slate-500" />
              <input
                type="text"
                id="dev-search-input"
                placeholder="Lookup variables..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-8 pr-3 py-1 text-xs border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Reader Canvas */}
          <div className="flex-1 p-5 overflow-y-auto" id="dev-docs-scroll-region">
            <div className="max-w-3xl mx-auto space-y-2">
              {renderContentWithCodeFormatting(getDocContent())}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
