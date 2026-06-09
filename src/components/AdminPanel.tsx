/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Users, 
  ShoppingBag, 
  ShieldAlert, 
  BarChart3, 
  Trash2, 
  Check, 
  X, 
  UserX,
  Sparkles,
  ToggleLeft,
  DollarSign
} from "lucide-react";
import { Product, User, Report } from "../types";

interface AdminPanelProps {
  products: Product[];
  users: User[];
  reports: Report[];
  onDeleteProduct: (productId: string) => void;
  onBanUser: (userId: string) => void;
  onResolveReport: (reportId: string) => void;
  t: (key: string) => string;
}

export default function AdminPanel({
  products,
  users,
  reports,
  onDeleteProduct,
  onBanUser,
  onResolveReport,
  t
}: AdminPanelProps) {
  const [activeSegment, setActiveSegment] = useState<"stats" | "listings" | "reports">("stats");

  // Multi-tier calculations from datasets
  const activeReports = reports.filter(r => r.status === 'pending');
  const totalRevenueMock = products.reduce((acc, p) => acc + (p.isSponsored ? 1800 : 0) + (p.isFeatured ? 450 : 0), 24500);

  return (
    <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-900 rounded-2xl overflow-hidden shadow-inner" id="admin-panel-container">
      
      {/* Admin header rail */}
      <div className="p-4 bg-slate-900 text-white shrink-0 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 px-2.5 rounded bg-amber-500/20 border border-amber-500 font-mono text-[9px] uppercase tracking-widest text-amber-500 font-bold">
              SYSOP PORTAL
            </span>
          </div>
          <h2 className="text-base font-bold font-display mt-1">Platform Admin Moderation Dashboard</h2>
          <p className="text-[10.5px] text-slate-400">Control active products, review scam alerts, and explore ledger stats.</p>
        </div>

        {/* Tab triggers */}
        <div className="flex gap-1.5 bg-slate-800 p-1 rounded-xl w-full sm:w-auto overflow-x-auto shrink-0 scrollbar-none">
          <button
            id="admin-tab-stats"
            onClick={() => setActiveSegment("stats")}
            className={`flex-1 py-1 px-3 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap transition-all ${
              activeSegment === "stats" 
                ? "bg-indigo-600 text-white" 
                : "text-slate-400 hover:text-white"
            }`}
          >
            Analytics & Stats
          </button>
          
          <button
            id="admin-tab-listings"
            onClick={() => setActiveSegment("listings")}
            className={`flex-1 py-1 px-3 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap transition-all ${
              activeSegment === "listings" 
                ? "bg-indigo-600 text-white" 
                : "text-slate-400 hover:text-white"
            }`}
          >
            Moderate Listings ({products.length})
          </button>

          <button
            id="admin-tab-reports"
            onClick={() => setActiveSegment("reports")}
            className={`flex-1 py-1 px-3 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap transition-all ${
              activeSegment === "reports" 
                ? "bg-indigo-600 text-white" 
                : "text-slate-400 hover:text-white-counter relative"
            }`}
          >
            Report Queue ({activeReports.length})
            {activeReports.length > 0 && (
              <span className="ml-1 px-1 bg-rose-500 text-white rounded text-[8.5px] scale-90 inline-block font-extrabold animate-pulse">
                {activeReports.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Main Body viewports */}
      <div className="flex-1 p-5 overflow-y-auto">
        
        {/* STATS VIEWPORT */}
        {activeSegment === "stats" && (
          <div className="space-y-6 max-w-4xl mx-auto" id="admin-stats-view">
            
            {/* Cards bento grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              
              <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-850 p-4 rounded-2xl shadow-sm">
                <Users className="w-5 h-5 text-indigo-500" />
                <h4 className="text-[11px] font-bold text-slate-400 uppercase mt-2">Registered Users</h4>
                <p className="text-xl font-black text-slate-900 dark:text-white mt-1">{users.length}</p>
                <span className="text-[9.5px] text-emerald-500 font-bold block mt-1">↑ 100% active</span>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-850 p-4 rounded-2xl shadow-sm">
                <ShoppingBag className="w-5 h-5 text-emerald-500" />
                <h4 className="text-[11px] font-bold text-slate-400 uppercase mt-2">Product Listings</h4>
                <p className="text-xl font-black text-slate-900 dark:text-white mt-1">{products.length}</p>
                <span className="text-[9.5px] font-mono text-slate-400 block mt-1">
                  Featured: {products.filter(p => p.isFeatured).length}
                </span>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-850 p-4 rounded-2xl shadow-sm">
                <DollarSign className="w-5 h-5 text-amber-500" />
                <h4 className="text-[11px] font-bold text-slate-400 uppercase mt-2">Platform Revenue</h4>
                <p className="text-xl font-black text-slate-900 dark:text-white mt-1">₹{totalRevenueMock.toLocaleString("en-IN")}</p>
                <span className="text-[9.5px] text-slate-400 block mt-1">Premium sponsors & Ads</span>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-850 p-4 rounded-2xl shadow-sm">
                <ShieldAlert className="w-5 h-5 text-rose-500 animate-pulse" />
                <h4 className="text-[11px] font-bold text-slate-400 uppercase mt-2">User Fraud Reports</h4>
                <p className="text-xl font-black text-slate-905 dark:text-white mt-1">{reports.length}</p>
                <span className="text-[9.5px] text-rose-500 font-bold block mt-1">
                  Active Alerts: {activeReports.length}
                </span>
              </div>

            </div>

            {/* Simulated Chart visual using premium HTML cards */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-2xl p-4 shadow-sm">
              <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-850 pb-2 mb-4">
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-widest font-display flex items-center gap-1.5">
                  <BarChart3 className="w-4 h-4 text-indigo-500" />
                  <span>Trade volume and analytics</span>
                </h4>
                <span className="text-[10px] text-indigo-600 font-bold uppercase">Escrow volume matched</span>
              </div>

              {/* Grid representation */}
              <div className="h-44 flex items-end gap-3 pt-4 px-2" id="chart-bars-group">
                {[30, 45, 60, 40, 85, 70, 95].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                    <span className="text-[9px] font-mono text-slate-400 font-bold">{h * 5}k</span>
                    <div 
                      style={{ height: `${h}%` }}
                      className="w-full bg-indigo-600 dark:bg-indigo-500 rounded-t-lg transition-all duration-500 hover:bg-pink-500 shadow-inner" 
                    />
                    <span className="text-[9.5px] font-semibold text-slate-500">Day {i+1}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick tips */}
            <div className="p-3.5 bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-150 rounded-2xl">
              <span className="text-xs font-bold text-indigo-900 dark:text-indigo-300 block mb-1">Administrative Note:</span>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                As system admin, you have security privileges to lock listings that violate safety limits. Flagged profiles can be locked or banned permanently, which deletes their products in real time across the buyer feed.
              </p>
            </div>
          </div>
        )}

        {/* MODERATE LISTINGS */}
        {activeSegment === "listings" && (
          <div className="space-y-3 max-w-4xl mx-auto" id="admin-listings-view">
            {products.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">No catalog listings currently active on the feed.</p>
            ) : (
              products.map((p) => (
                <div
                  key={p.id}
                  id={`admin-item-row-${p.id}`}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 p-3.5 border border-slate-200 dark:border-slate-850 rounded-xl"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img src={p.images[0]} alt={p.title} className="w-12 h-12 rounded-lg object-cover shrink-0" />
                    <div className="min-w-0">
                      <strong className="text-xs text-slate-800 dark:text-white line-clamp-1 truncate block font-display leading-tight">{p.title}</strong>
                      <span className="text-[10px] text-slate-400 block mt-1 truncate">ID: {p.id} • Seller ID: {p.sellerId} • {p.location}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0 sm:self-center self-end border-t sm:border-t-0 border-slate-100 pt-2 sm:pt-0">
                    <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 font-semibold font-sans">
                      ₹{p.price.toLocaleString("en-IN")}
                    </span>

                    <button
                      id={`btn-admin-del-${p.id}`}
                      onClick={() => onDeleteProduct(p.id)}
                      className="p-1.5 rounded-lg border border-rose-250 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                      title="Delete / Take down listing"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* FRAUD REPORTS QUEUE */}
        {activeSegment === "reports" && (
          <div className="space-y-3 max-w-4xl mx-auto" id="admin-reports-view">
            {reports.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">Excellent! Security queues are completely empty.</p>
            ) : (
              reports.map((rep) => {
                const reportedUser = users.find(u => u.id === rep.reportedUserId);
                const reporterUser = users.find(u => u.id === rep.reporterId);
                const isPending = rep.status === 'pending';

                return (
                  <div
                    key={rep.id}
                    id={`admin-report-card-${rep.id}`}
                    className={`p-4 rounded-xl border flex flex-col justify-between gap-3 ${
                      isPending 
                        ? "bg-rose-50/50 border-rose-200/50 dark:bg-rose-950/10 dark:border-rose-900/40" 
                        : "bg-white border-slate-200 dark:bg-slate-900"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-bold text-xs uppercase font-display">
                        <ShieldAlert className="w-4 h-4 text-rose-500 animate-pulse-ring rounded-full shrink-0" />
                        <span>{rep.reason}</span>
                      </div>
                      
                      <span className="text-[10px] text-slate-400 font-semibold uppercase">{rep.status}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400 block font-semibold uppercase">Claim Filed By</span>
                        <div className="flex items-center gap-1.5 mt-1 font-medium">
                          {reporterUser ? (
                            <>
                              <img src={reporterUser.avatar} className="w-5 h-5 rounded-full object-cover shrink-0" />
                              <span className="truncate">{reporterUser.name}</span>
                            </>
                          ) : (
                            <span>Unknown ({rep.reporterId})</span>
                          )}
                        </div>
                      </div>

                      <div>
                        <span className="text-[10px] text-slate-400 block font-semibold uppercase mr-1">Reported Malicious Profile</span>
                        <div className="flex items-center gap-1.5 mt-1 font-extrabold text-slate-805 dark:text-slate-200">
                          {reportedUser ? (
                            <>
                              <img src={reportedUser.avatar} className="w-5 h-5 rounded-full object-cover shrink-0" />
                              <span className="truncate">{reportedUser.name}</span>
                            </>
                          ) : (
                            <span>Banned / Unknown ({rep.reportedUserId})</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed font-sans bg-white dark:bg-slate-950 p-2.5 rounded-lg border border-slate-100 dark:border-slate-850">
                      <b>Reporter Description:</b> "{rep.details}"
                    </div>

                    {isPending && (
                      <div className="flex gap-2 justify-end pt-2 border-t border-slate-100 dark:border-slate-850">
                        {reportedUser && (
                          <button
                            id={`btn-admin-ban-user-${rep.id}`}
                            onClick={() => onBanUser(rep.reportedUserId)}
                            className="flex items-center gap-1 py-1 px-3 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-bold cursor-pointer"
                          >
                            <UserX className="w-3.5 h-3.5" />
                            <span>Ban & Block User</span>
                          </button>
                        )}
                        
                        <button
                          id={`btn-admin-resolve-report-${rep.id}`}
                          onClick={() => onResolveReport(rep.id)}
                          className="flex items-center gap-1 py-1 px-3 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-semibold cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                          <span>Resolve Claim</span>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}

      </div>
    </div>
  );
}
