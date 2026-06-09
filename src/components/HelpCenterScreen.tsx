/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  ArrowLeft, 
  ShieldAlert, 
  HelpCircle, 
  CheckCircle2, 
  LifeBuoy, 
  PhoneCall, 
  Lock,
  UserCheck,
  AlertOctagon
} from "lucide-react";
import { User } from "../types";

interface HelpCenterScreenProps {
  onBack: () => void;
  allUsers: User[];
  onReportUser: (userId: string, details: string) => void;
  t: (key: string) => string;
}

export default function HelpCenterScreen({
  onBack,
  allUsers,
  onReportUser,
  t
}: HelpCenterScreenProps) {
  const [targetUserId, setTargetUserId] = useState(allUsers.find(u => u.id !== "user_developer")?.id || "");
  const [complaintReason, setComplaintReason] = useState("Attempted payment outside security escrow");
  const [complaintText, setComplaintText] = useState("");
  const [formSuccess, setFormSuccess] = useState(false);

  const handleSubmitComplaint = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetUserId || !complaintText.trim()) return;

    onReportUser(targetUserId, `[SUPPORT PORTAL] ${complaintReason}: ${complaintText}`);
    setFormSuccess(true);
    setComplaintText("");

    setTimeout(() => {
      setFormSuccess(false);
    }, 3500);
  };

  const supportFaqs = [
    {
      q: "What is Bazaar Escrow Protection?",
      a: "When you agree a price and click checkout, Bazaar locks payment securely in trust cloud contract. Monies are only transferred to the publisher after you scan their delivery pickup QR code, protecting you from upfront deposit scams."
    },
    {
      q: "Are voice calls secure and private?",
      a: "Yes! When clicking 'Call Seller', Bazaar utilizes secure routing in-app. Your private personal SIM phone number is hidden and never shared with the counterparty."
    },
    {
      q: "How do I deal with fraudulent posters?",
      a: "Do not send direct UPI deposits outside the checkout app window. If a user asks for direct WhatsApp transfers, block them instantly via Chat header and file a complaint here to Ban their ID."
    }
  ];

  return (
    <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-900 overflow-y-auto pb-8" id="help-safety-screen-wrapper">
      {/* Sticky header */}
      <div className="p-3 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2 sticky top-0 z-10 shrink-0">
        <button
          onClick={onBack}
          className="p-1 px-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 rounded-lg text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center gap-1 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back</span>
        </button>
        <span className="text-xs font-extrabold text-slate-800 dark:text-white uppercase tracking-wider">
          Safety & Fraud Shield
        </span>
      </div>

      <div className="p-4 space-y-4">
        {/* Banner */}
        <div className="bg-gradient-to-r from-rose-50 to-amber-50 dark:from-slate-950 dark:to-rose-950/20 border border-rose-250/50 rounded-2xl p-4 space-y-2">
          <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400">
            <ShieldAlert className="w-5 h-5 shrink-0 animate-pulse" />
            <h3 className="text-xs font-black uppercase tracking-wider">Anti-Scam Consumer Warning</h3>
          </div>
          <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-normal leading-relaxed">
            Protect your funds! <b>Never pay sellers offline or via direct phone UPI transfers</b>. Legitimate sellers will always accept standard Bazaar secure Escrow.
          </p>
        </div>

        {/* FAQs */}
        <div className="bg-white dark:bg-slate-950 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 space-y-3">
          <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-indigo-500" />
            <span>Frequently Safety Questions</span>
          </h4>

          <div className="space-y-3 divide-y divide-slate-100 dark:divide-slate-850">
            {supportFaqs.map((faq, index) => (
              <div key={index} className={`pt-2.5 ${index === 0 ? 'pt-0' : ''}`}>
                <h5 className="text-xs font-bold text-slate-800 dark:text-slate-200 leading-snug">{faq.q}</h5>
                <p className="text-[10px] text-slate-500 leading-normal dark:text-slate-400 mt-1 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Fraud ID Complaint File Form */}
        <div className="bg-white dark:bg-slate-950 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-850 pb-2.5">
            <AlertOctagon className="w-4 h-4 text-rose-500 animate-bounce" />
            <h4 className="text-[10.5px] font-bold text-slate-800 dark:text-white uppercase tracking-wider">
              File ID Scam/Fraud Complaint
            </h4>
          </div>

          <p className="text-[10px] text-slate-400 leading-relaxed">
            Report fraudulent accounts here. Administrative moderators will analyze records in active inboxes, and click **Ban ID** to permanently terminate their listings and access.
          </p>

          {formSuccess ? (
            <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-250 p-4 rounded-xl text-center space-y-1">
              <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
              <strong className="text-xs text-emerald-800 dark:text-emerald-300 block">Incident Lodged Successfully</strong>
              <p className="text-[10px] text-emerald-650 dark:text-emerald-400">
                Administrative moderators are investigating this account and listing logs immediately.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmitComplaint} className="space-y-3 font-sans">
              <div>
                <label className="block text-[10px] font-bold text-slate-600 dark:text-slate-350" htmlFor="help-reported-user">Select Fraud Representative ID:</label>
                <select
                  id="help-reported-user"
                  value={targetUserId}
                  onChange={(e) => setTargetUserId(e.target.value)}
                  className="mt-1 block w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs text-slate-800 dark:text-slate-200"
                >
                  {allUsers.filter(u => u.id !== "user_developer").map(u => (
                    <option key={u.id} value={u.id}>{u.name} (ID: {u.id.substring(0,8)}...)</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-600 dark:text-slate-350" htmlFor="help-complaint-type">Reason Category:</label>
                <select
                  id="help-complaint-type"
                  value={complaintReason}
                  onChange={(e) => setComplaintReason(e.target.value)}
                  className="mt-1 block w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs text-slate-800 dark:text-slate-200"
                >
                  <option value="Attempted payment outside security escrow">Attempted payment outside security escrow</option>
                  <option value="Offered fake/counterfeit item details">Offered fake/counterfeit item details</option>
                  <option value="Using abusive and aggressive language">Using abusive and aggressive language</option>
                  <option value="Sellers profile is duplicated/phishing">Sellers profile is duplicated/phishing</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-600 dark:text-slate-350" htmlFor="help-complaint-details">Detailed Infraction Proof:</label>
                <textarea
                  id="help-complaint-details"
                  rows={2}
                  placeholder="Tell us what occurred, timing links, or messages links..."
                  value={complaintText}
                  onChange={(e) => setComplaintText(e.target.value)}
                  className="mt-1 block w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs"
                  required
                />
              </div>

              <button
                type="submit"
                id="btn-help-submit-incident"
                className="w-full py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-[11px] uppercase tracking-wider rounded-xl cursor-pointer shadow-sm transition-colors"
              >
                Lodge Support Complaint Shield
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
