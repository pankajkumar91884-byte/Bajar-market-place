/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { 
  Send, 
  ShieldCheck, 
  ChevronRight, 
  UserPlus, 
  MessageSquare, 
  CircleDollarSign, 
  MapPin, 
  CheckCheck, 
  AlertCircle,
  HelpCircle,
  Clock,
  ExternalLink,
  ShieldAlert,
  FolderLock
} from "lucide-react";
import { Chat, Message, User, Product } from "../types";

interface ChatScreenProps {
  chats: Chat[];
  allProducts: Product[];
  allUsers: User[];
  currentUser: User;
  onSendMessage: (chatId: string, text: string, offerPrice?: number) => void;
  onUpdateOfferStatus: (chatId: string, messageId: string, status: "accepted" | "declined") => void;
  onTriggerCheckout: (product: Product, price: number) => void;
  onReportUser: (userId: string, reason: string) => void;
  t: (key: string) => string;
}

export default function ChatScreen({
  chats,
  allProducts,
  allUsers,
  currentUser,
  onSendMessage,
  onUpdateOfferStatus,
  onTriggerCheckout,
  onReportUser,
  t
}: ChatScreenProps) {
  const [selectedChatId, setSelectedChatId] = useState<string | null>(chats[0]?.id || null);
  const [typingMessageText, setTypingMessageText] = useState("");
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [offerValueString, setOfferValueString] = useState("");
  
  // Reporting state
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportReason, setReportReason] = useState("Potential Fraud / Scammer");
  const [reportDetails, setReportDetails] = useState("");
  const [reportSuccess, setReportSuccess] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Focus bottom of chat logs
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selectedChatId, chats]);

  const activeChat = chats.find(c => c.id === selectedChatId);
  const activeProduct = activeChat ? allProducts.find(p => p.id === activeChat.productId) : null;
  
  // Decide who is the other peer
  const peerUser = activeChat 
    ? allUsers.find(u => u.id === (activeChat.buyerId === currentUser.id ? activeChat.sellerId : activeChat.buyerId))
    : null;

  const handleSendTextOnly = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedChatId || !typingMessageText.trim()) return;

    onSendMessage(selectedChatId, typingMessageText);
    setTypingMessageText("");

    // Simulate smart responder trigger
    triggerBotAutomaticReply(selectedChatId, typingMessageText, undefined);
  };

  const handleSendBargainingOffer = () => {
    const offerNum = parseFloat(offerValueString);
    if (!selectedChatId || isNaN(offerNum) || offerNum <= 0) return;

    onSendMessage(selectedChatId, `Offered price negotiation check: ₹${offerNum.toLocaleString("en-IN")}`, offerNum);
    setShowOfferModal(false);
    setOfferValueString("");

    // Trigger responder model to review offer
    triggerBotAutomaticReply(selectedChatId, "", offerNum);
  };

  // Simulated AI Seller Responder bot
  const triggerBotAutomaticReply = (chatId: string, userText: string, offerNum?: number) => {
    if (!activeProduct) return;
    
    setTimeout(() => {
      let replyText = "Hello! Thanks for writing. Let me look up your query and respond shortly.";
      let autoOfferStatus: "accepted" | "declined" | undefined = undefined;

      if (offerNum) {
        const discountRate = offerNum / activeProduct.price;
        if (discountRate < 0.70) {
          replyText = `Sorry, ₹${offerNum.toLocaleString("en-IN")} is too low for this item. Lowball bids will not be accepted as listing condition is pristine.`;
          autoOfferStatus = "declined";
        } else if (discountRate < 0.88) {
          const counterPrice = Math.round(activeProduct.price * 0.9);
          replyText = `I appreciate your interest! However, I can't let it go for that low. Can you meet me at ₹${counterPrice.toLocaleString("en-IN")} instead?`;
          autoOfferStatus = "declined";
        } else {
          replyText = `That sounds reasonable! I accept your negotiate offer of ₹${offerNum.toLocaleString("en-IN")}. Go ahead and click 'Buy Now Secure Escrow' to make the payment!`;
          autoOfferStatus = "accepted";
        }
      } else {
        const txt = userText.toLowerCase();
        if (txt.includes("available") || txt.includes("still")) {
          replyText = `Yes, it is still available for pickup or rapid safe courier. Are you located nearby?`;
        } else if (txt.includes("price") || txt.includes("last") || txt.includes("negoti") || txt.includes("cheap")) {
          replyText = `The listing price represents great value, but I am open to a slight discount if you make an official system offer by clicking the "Bargain" button!`;
        } else if (txt.includes("condition") || txt.includes("scratch") || txt.includes("working")) {
          replyText = `It is fully tested, runs optimally and has all components mentioned in specifications. You will not find better!`;
        } else {
          replyText = `That sounds interesting! Let's negotiate standard logistics. Do you prefer pickup at my verified location, or escrow postal shipment?`;
        }
      }

      onSendMessage(chatId, replyText);

      // If they sent a system offer pill, register the Bot's response in the model state
      if (offerNum && autoOfferStatus) {
        // Find the newly sent offer message and update its status
        const chatStore = chats.find(c => c.id === chatId);
        if (chatStore) {
          const sentMsg = [...chatStore.messages].reverse().find(m => m.offerPrice === offerNum);
          if (sentMsg) {
            onUpdateOfferStatus(chatId, sentMsg.id, autoOfferStatus);
          }
        }
      }

    }, 1800);
  };

  const submitReport = () => {
    if (!peerUser) return;
    onReportUser(peerUser.id, `${reportReason}: ${reportDetails}`);
    setReportSuccess(true);
    setReportDetails("");
    setTimeout(() => {
      setReportSuccess(false);
      setShowReportModal(false);
    }, 2000);
  };

  return (
    <div className="flex h-full bg-slate-50 dark:bg-slate-950 overflow-hidden" id="in-app-chats-canvas">
      
      {/* 1. Left side: Chat List (Only shown on Desktop, or when no chat selected in mobile) */}
      <div className={`w-full sm:w-64 border-r border-slate-200 dark:border-slate-850 flex-col bg-white dark:bg-slate-900 shrink-0 ${
        selectedChatId ? "hidden sm:flex" : "flex"
      }`}>
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 shrink-0">
          <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-100 font-display flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-indigo-600" />
            <span>{t("negotiateOffers")}</span>
          </h3>
          <p className="text-[10px] text-slate-400 mt-0.5">Talk and finalize selling rates</p>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1.5" id="chat-threads-rail">
          {chats.length === 0 ? (
            <div className="text-center py-10">
              <MessageSquare className="w-10 h-10 text-slate-200 mx-auto" />
              <p className="text-[10px] text-slate-400 mt-2">No conversations started yet</p>
            </div>
          ) : (
            chats.map((c) => {
              const productRef = allProducts.find(p => p.id === c.productId);
              const otherUserObj = allUsers.find(
                u => u.id === (c.buyerId === currentUser.id ? c.sellerId : c.buyerId)
              );
              const isActive = c.id === selectedChatId;
              const lastText = c.messages[c.messages.length - 1]?.text || "No messages";

              return (
                <button
                  key={c.id}
                  id={`chat-thread-btn-${c.id}`}
                  onClick={() => setSelectedChatId(c.id)}
                  className={`w-full p-2.5 rounded-xl border text-left transition-all flex items-center gap-2 cursor-pointer ${
                    isActive 
                      ? "bg-indigo-50 border-indigo-200/50 dark:bg-indigo-950/30 dark:border-indigo-850" 
                      : "border-transparent bg-slate-50/50 dark:bg-slate-900/40 hover:bg-slate-100/70"
                  }`}
                >
                  <img
                    src={otherUserObj?.avatar}
                    alt={otherUserObj?.name}
                    className="w-10 h-10 rounded-full object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate pr-1">
                        {otherUserObj?.name}
                      </h4>
                      {otherUserObj?.isVerified && <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0" title="Verified" />}
                    </div>
                    <span className="text-[9px] font-semibold text-indigo-600 dark:text-indigo-400 truncate block mt-0.5">
                      {productRef?.title || "Product Listing"}
                    </span>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate mt-0.5">
                      {lastText}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* 2. Middle/Right: Chat Logger (Only seen if active thread) */}
      <div className={`flex-1 flex flex-col h-full bg-slate-50 dark:bg-slate-950 relative ${
        !selectedChatId ? "hidden sm:flex items-center justify-center" : "flex"
      }`}>
        
        {activeChat && peerUser && activeProduct ? (
          <>
            {/* Header / Product Reference strip */}
            <div className="flex items-center justify-between p-3 border-b border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-900 shrink-0 select-none">
              <div className="flex items-center gap-2 min-w-0">
                {/* Back button for mobile view */}
                <button 
                  id="btn-back-chatlist-mobile"
                  onClick={() => setSelectedChatId(null)}
                  className="sm:hidden text-slate-500 hover:text-slate-800 py-1 pr-1 font-bold text-xs shrink-0 cursor-pointer"
                >
                  ← Back
                </button>
                <img
                  src={peerUser.avatar}
                  alt={peerUser.name}
                  className="w-8 h-8 rounded-full object-cover border border-slate-200 dark:border-slate-800 shrink-0"
                />
                <div className="min-w-0">
                  <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                    <span className="truncate">{peerUser.name}</span>
                    {peerUser.isVerified && <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />}
                  </h4>
                  <span className="text-[9.5px] text-slate-400 flex items-center gap-1">
                    <MapPin className="w-2.5 h-2.5 text-slate-400 shrink-0" />
                    <span className="truncate">{peerUser.location}</span>
                  </span>
                </div>
              </div>

              {/* Spam Reporting pill */}
              <button
                id="btn-trigger-report-modal"
                onClick={() => setShowReportModal(true)}
                className="text-[9px] font-bold text-slate-400 hover:text-rose-500 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1 bg-slate-50/50 dark:bg-slate-900 cursor-pointer shrink-0"
              >
                Report User
              </button>
            </div>

            {/* Product contextual trading ribbon */}
            <div className="p-2.5 bg-indigo-50/35 dark:bg-indigo-950/20 border-b border-slate-200 dark:border-slate-850 shrink-0 flex items-center justify-between">
              <div className="flex items-center gap-2 min-w-0">
                <img
                  src={activeProduct.images[0]}
                  alt={activeProduct.title}
                  className="w-10 h-10 object-cover rounded-md bg-slate-100 shrink-0"
                />
                <div className="min-w-0">
                  <span className="text-[10px] font-bold text-slate-700 dark:text-slate-350 line-clamp-1 truncate block leading-tight">
                    {activeProduct.title}
                  </span>
                  <div className="flex items-center gap-2 mt-0.5 text-[10px]">
                    <span className="text-indigo-600 dark:text-indigo-400 font-extrabold">
                      ₹{activeProduct.price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-slate-400 font-mono">({activeProduct.condition})</span>
                  </div>
                </div>
              </div>

              {/* Action: Place a bargaining offer */}
              <button
                id="btn-open-bargain-offers"
                onClick={() => setShowOfferModal(true)}
                className="flex items-center gap-1 py-1.5 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold uppercase tracking-wider shadow-sm transition-all shrink-0 cursor-pointer"
              >
                <CircleDollarSign className="w-3.5 h-3.5" />
                <span>Bargain Price</span>
              </button>
            </div>

            {/* Message streams area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3" id="message-container-canvas">
              {activeChat.messages.map((msg) => {
                const isMe = msg.senderId === currentUser.id;
                
                return (
                  <div
                    key={msg.id}
                    id={`message-bubble-${msg.id}`}
                    className={`flex flex-col max-w-[85%] ${
                      isMe ? "ml-auto items-end" : "mr-auto items-start"
                    }`}
                  >
                    {/* Offer specification bubble */}
                    {msg.offerPrice ? (
                      <div className={`p-3 rounded-xl border shadow-xs text-xs mb-1.5 ${
                        isMe 
                          ? "bg-slate-900 border-slate-900 text-white" 
                          : "bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800 text-slate-800 dark:text-slate-100"
                      }`}>
                        <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[9px] text-amber-500 mb-1.5">
                          <CircleDollarSign className="w-3.5 h-3.5 animate-pulse" />
                          <span>Negotiated Counter Offer</span>
                        </div>
                        <p className="text-xs mb-2">
                          Proposed Value: <b className="text-sm font-extrabold">₹{msg.offerPrice.toLocaleString("en-IN")}</b>
                        </p>
                        
                        {/* Status elements */}
                        <div className="flex items-center justify-between border-t border-slate-700 dark:border-slate-800 pt-2 gap-3 mt-1 text-[10px]">
                          <span className="flex items-center gap-1 text-[9px] text-slate-400">
                            <Clock className="w-3 h-3" />
                            Status: <strong className="uppercase font-bold">{msg.offerStatus || 'pending'}</strong>
                          </span>

                          {/* If Accepted, displays payment checkout button */}
                          {msg.offerStatus === "accepted" ? (
                            <button
                              id={`checkout-trigger-btn-${msg.id}`}
                              onClick={() => onTriggerCheckout(activeProduct, msg.offerPrice!)}
                              className="py-1 px-3 bg-emerald-500 hover:bg-emerald-600 text-white text-[9px] font-bold uppercase rounded-lg shadow cursor-pointer transition-colors"
                            >
                              Pay Securely Now
                            </button>
                          ) : msg.offerStatus === "declined" ? (
                            <span className="text-rose-450 dark:text-rose-400 font-bold uppercase text-[9px]">Declined</span>
                          ) : (
                            !isMe && (
                              <div className="flex gap-1.5 shrink-0">
                                <button
                                  id={`offer-accept-btn-${msg.id}`}
                                  onClick={() => onUpdateOfferStatus(activeChat.id, msg.id, "accepted")}
                                  className="px-2 py-0.5 bg-emerald-500 text-white text-[9.5px] rounded hover:bg-emerald-600 cursor-pointer font-semibold"
                                >
                                  Accept
                                </button>
                                <button
                                  id={`offer-decline-btn-${msg.id}`}
                                  onClick={() => onUpdateOfferStatus(activeChat.id, msg.id, "declined")}
                                  className="px-2 py-0.5 bg-slate-200 text-slate-700 text-[9.5px] rounded hover:bg-slate-350 cursor-pointer font-semibold"
                                >
                                  Decline
                                </button>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    ) : (
                      // Text message bubble
                      <div className={`p-3 rounded-2xl text-xs font-sans shadow-xs ${
                        isMe 
                          ? "bg-indigo-600 text-white rounded-tr-none" 
                          : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 text-slate-800 dark:text-slate-100 rounded-tl-none"
                      }`}>
                        {msg.text}
                      </div>
                    )}

                    <span className="text-[8.5px] text-slate-400 font-mono mt-1">
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Input bar */}
            <form onSubmit={handleSendTextOnly} className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-850 flex gap-2 shrink-0">
              <input
                id="message-input-textbox"
                type="text"
                placeholder="Ask about bills, condition, transport..."
                value={typingMessageText}
                onChange={(e) => setTypingMessageText(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 font-sans"
              />
              <button
                id="btn-send-text-message"
                type="submit"
                className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow transition-all cursor-pointer select-none"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-slate-50 dark:bg-slate-950">
            <MessageSquare className="w-12 h-12 text-slate-300 dark:text-slate-700 animate-bounce" />
            <h4 className="text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-widest mt-3">Select a conversation thread</h4>
            <p className="text-[10px] text-slate-400 mt-1 max-w-xs leading-normal">
              Talk and bargain prices directly using the client panel or initiate new chats from the product feed!
            </p>
          </div>
        )}

        {/* --- Bargaining Modal --- */}
        {showOfferModal && activeProduct && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 max-w-sm w-full p-4 shadow-2xl animate-in fade-in zoom-in-95 duration-200 select-none">
              <h4 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider border-b border-slate-100 dark:border-slate-800 pb-2 flex items-center gap-1.5">
                <CircleDollarSign className="w-4 h-4 text-emerald-500" />
                <span>Propose Bargain Offer</span>
              </h4>
              
              <div className="my-4 space-y-3">
                <div className="text-[10.5px] text-slate-500 justify-between flex leading-normal">
                  <span>Product Listing Price:</span>
                  <b className="font-extrabold text-slate-800 dark:text-white">₹{activeProduct.price.toLocaleString("en-IN")}</b>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-305 mb-1" htmlFor="offer-price-input">
                    Suggest Negotiable Limit:
                  </label>
                  <div className="relative mt-1">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-xs font-bold text-slate-400">₹</span>
                    <input
                      id="offer-price-input"
                      type="number"
                      placeholder="e.g. 64000"
                      value={offerValueString}
                      onChange={(e) => setOfferValueString(e.target.value)}
                      className="block w-full pl-6 pr-3 py-2 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-950 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                  <span className="text-[9px] text-slate-400 block mt-1.5 leading-normal">
                    * Bids under 75% of original cost will automatically clear as too low. Suggest reasonable fractions.
                  </span>
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  id="btn-close-bargain-offers-modal"
                  onClick={() => setShowOfferModal(false)}
                  className="px-3.5 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-semibold hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  id="btn-submit-negotiate-offer"
                  onClick={handleSendBargainingOffer}
                  className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold shadow-sm cursor-pointer"
                >
                  Send Counter Offer
                </button>
              </div>
            </div>
          </div>
        )}

        {/* --- Fraud Reporting Modal --- */}
        {showReportModal && peerUser && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-rose-100 dark:border-slate-800 max-w-sm w-full p-4 shadow-2xl animate-in fade-in duration-200">
              <h4 className="text-xs font-bold text-rose-700 dark:text-rose-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-rose-500 animate-pulse" />
                <span>Report & Flag {peerUser.name}</span>
              </h4>

              {reportSuccess ? (
                <div className="my-6 text-center">
                  <CheckCheck className="w-10 h-10 text-emerald-500 mx-auto" />
                  <p className="text-xs font-bold text-emerald-600 mt-2">Report registered. Team reviewing within 12 hours.</p>
                </div>
              ) : (
                <div className="my-4 space-y-3">
                  <div>
                    <label className="block text-[10.5px] font-bold text-slate-700 dark:text-slate-300" htmlFor="report-reason-select">Select Reason Category:</label>
                    <select
                      id="report-reason-select"
                      value={reportReason}
                      onChange={(e) => setReportReason(e.target.value)}
                      className="mt-1 block w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-950 text-xs"
                    >
                      <option value="Potential Fraud / Scammer">Potential Fraud / Scammer</option>
                      <option value="Inappropriate language/abuse">Inappropriate language/abuse</option>
                      <option value="Listing counterfeit/stolen products">Listing counterfeit/stolen products</option>
                      <option value="Suspicious external links/phishing">Suspicious external links/phishing</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10.5px] font-bold text-slate-700 dark:text-slate-300" htmlFor="report-details-textarea">Specific Details:</label>
                    <textarea
                      id="report-details-textarea"
                      rows={2}
                      placeholder="Specify conversations, timings, bad behavior claims..."
                      value={reportDetails}
                      onChange={(e) => setReportDetails(e.target.value)}
                      className="mt-1 block w-full px-2.5 py-1.5 border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-950 text-xs"
                      required
                    />
                  </div>
                </div>
              )}

              {!reportSuccess && (
                <div className="flex gap-2 justify-end pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    id="btn-close-report-modal"
                    onClick={() => setShowReportModal(false)}
                    className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    id="btn-submit-fraud-report"
                    onClick={submitReport}
                    className="px-4 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-bold cursor-pointer"
                  >
                    Submit File Report
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
