/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  UserRound, 
  Phone, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  Calendar, 
  Star, 
  Heart, 
  ShoppingBag, 
  ExternalLink,
  ChevronRight,
  Package,
  PhoneCall,
  Lock,
  LifeBuoy,
  ShieldAlert,
  Unlock
} from "lucide-react";
import { User, Product, Order, CallRecord } from "../types";

interface UserProfileProps {
  user: User;
  userListings: Product[];
  favorites: Product[];
  orders: Order[];
  callsList: CallRecord[];
  blockedUserIds: string[];
  onUnblockUser: (userId: string) => void;
  onToggleVerification: () => void;
  onSelectProduct: (product: Product) => void;
  onNavigateToHelp: () => void;
  t: (key: string) => string;
}

export default function UserProfile({
  user,
  userListings,
  favorites,
  orders,
  callsList,
  blockedUserIds,
  onUnblockUser,
  onToggleVerification,
  onSelectProduct,
  onNavigateToHelp,
  t
}: UserProfileProps) {
  const [activeTab, setActiveTab] = useState<"listings" | "wishlist" | "orders" | "calls">("listings");

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 overflow-y-auto pb-8" id="profile-screen-container">
      {/* Top Hero Card */}
      <div className="relative pt-6 px-4 pb-5 bg-gradient-to-b from-indigo-50/70 to-white dark:from-slate-950 dark:to-slate-900 border-b border-indigo-100/40 dark:border-slate-800">
        
        {/* Verification Toggle Accent */}
        <div className="absolute top-4 right-4 flex items-center gap-1.5 p-1 bg-white/80 dark:bg-slate-800/80 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm">
          <button
            id="btn-toggle-verification"
            type="button"
            onClick={onToggleVerification}
            className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full flex items-center gap-1 transition-all cursor-pointer ${
              user.isVerified 
                ? "bg-emerald-500 text-white" 
                : "bg-slate-200 text-slate-700 hover:bg-indigo-600 hover:text-white"
            }`}
          >
            <ShieldCheck className="w-3 h-3" />
            <span>{user.isVerified ? t("verified") : t("getVerified")}</span>
          </button>
        </div>

        {/* User Badge Info */}
        <div className="flex items-center gap-4 mt-4">
          <div className="relative">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-indigo-600 shadow-md"
            />
            {user.isVerified && (
              <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-1 rounded-full border border-white dark:border-slate-900 shadow">
                <ShieldCheck className="w-3.5 h-3.5" />
              </div>
            )}
          </div>
          
          <div>
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5 font-display">
              {user.name}
              {user.isVerified && (
                <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-1.5 py-0.5 rounded font-sans font-medium uppercase">
                  Shield Enabled
                </span>
              )}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{user.email}</p>
            
            <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-0.5">
                <Calendar className="w-3.5 h-3.5" />
                Joined {user.memberSince}
              </span>
              <span className="flex items-center gap-0.5 text-amber-500 font-semibold bg-amber-50 dark:bg-amber-950/30 px-1.5 py-0.5 rounded border border-amber-200/40">
                <Star className="w-3 h-3 fill-current" />
                {user.rating} ({user.reviewsCount})
              </span>
            </div>
          </div>
        </div>

        {/* Credentials detail fields */}
        <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 font-sans text-[11px] text-slate-600 dark:text-slate-300">
          <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-880">
            <Phone className="w-3.5 h-3.5 text-blue-500" />
            <span className="truncate">{user.phone}</span>
          </div>
          <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-880">
            <MapPin className="w-3.5 h-3.5 text-pink-500 animate-pulse-ring" />
            <span className="truncate">{user.location}</span>
          </div>
        </div>

        {/* Help & Scam Complaint Banner Link */}
        <button
          id="btn-navigate-safety-help"
          type="button"
          onClick={onNavigateToHelp}
          className="mt-3.5 w-full bg-rose-50 hover:bg-rose-100 border border-rose-200 dark:bg-slate-950 dark:border-rose-900/40 text-rose-700 dark:text-rose-400 rounded-xl p-2.5 flex items-center justify-between text-xs font-bold transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <LifeBuoy className="w-4 h-4 text-rose-500 animate-spin-slow" />
            <span>Help, Safety & Anti-Scam Shield Center</span>
          </div>
          <ChevronRight className="w-4 h-4" />
        </button>

      </div>

      {/* Tabs list */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 sticky top-0 z-10 overflow-x-auto scrollbar-none">
        <button
          id="profile-tab-listings"
          onClick={() => setActiveTab("listings")}
          className={`flex-1 min-w-[75px] py-3 text-center text-[10px] font-bold uppercase tracking-wider relative flex items-center justify-center gap-1 cursor-pointer ${
            activeTab === "listings" 
              ? "text-indigo-600 dark:text-indigo-400 font-extrabold" 
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>Listing ({userListings.length})</span>
          {activeTab === "listings" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />}
        </button>

        <button
          id="profile-tab-wishlist"
          onClick={() => setActiveTab("wishlist")}
          className={`flex-1 min-w-[85px] py-3 text-center text-[10px] font-bold uppercase tracking-wider relative flex items-center justify-center gap-1 cursor-pointer ${
            activeTab === "wishlist" 
              ? "text-indigo-600 dark:text-indigo-400 font-extrabold" 
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <Heart className="w-3.5 h-3.5" />
          <span>Wishlist ({favorites.length})</span>
          {activeTab === "wishlist" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />}
        </button>

        <button
          id="profile-tab-orders"
          onClick={() => setActiveTab("orders")}
          className={`flex-1 min-w-[70px] py-3 text-center text-[10px] font-bold uppercase tracking-wider relative flex items-center justify-center gap-1 cursor-pointer ${
            activeTab === "orders" 
              ? "text-indigo-600 dark:text-indigo-400 font-extrabold" 
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <Package className="w-3.5 h-3.5" />
          <span>Escrow ({orders.length})</span>
          {activeTab === "orders" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />}
        </button>

        <button
          id="profile-tab-calls"
          onClick={() => setActiveTab("calls")}
          className={`flex-1 min-w-[80px] py-3 text-center text-[10px] font-bold uppercase tracking-wider relative flex items-center justify-center gap-1 cursor-pointer ${
            activeTab === "calls" 
              ? "text-indigo-600 dark:text-indigo-400 font-extrabold" 
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <PhoneCall className="w-3.5 h-3.5" />
          <span>Calls ({callsList.length})</span>
          {activeTab === "calls" && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />}
        </button>
      </div>

      {/* Dynamic Tab Body content */}
      <div className="p-4 flex-1">
        
        {/* Listings Tab */}
        {activeTab === "listings" && (
          userListings.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-dashed border-slate-200 dark:border-slate-850">
              <ShoppingBag className="w-10 h-10 text-slate-300 dark:text-slate-700" />
              <p className="text-xs font-medium text-slate-500 mt-2">{t("noListings")}</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3" id="listings-grid">
              {userListings.map((prod) => (
                <div
                  key={prod.id}
                  id={`user-listing-item-${prod.id}`}
                  onClick={() => onSelectProduct(prod)}
                  className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800/80 overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col group shrink-0"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-900 shrink-0">
                    <img
                      src={prod.images[0]}
                      alt={prod.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {prod.isFeatured && (
                      <span className="absolute top-1 max-w-20 truncate left-1 bg-amber-500 text-white text-[8px] font-bold uppercase px-1.5 py-0.5 rounded shadow">
                        {t("featured")}
                      </span>
                    )}
                  </div>
                  <div className="p-2.5 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 line-clamp-1 truncate leading-tight">
                        {prod.title}
                      </h4>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">{prod.location}</p>
                    </div>
                    <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-900 mt-2 pt-1.5">
                      <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">
                        ₹{prod.price.toLocaleString("en-IN")}
                      </span>
                      <span className="text-[9px] px-1.5 py-0.5 font-bold rounded uppercase bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border border-indigo-200/20">
                        {prod.condition.split(" ")[0]}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        {/* Wishlist Favorites */}
        {activeTab === "wishlist" && (
          favorites.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-dashed border-slate-200 dark:border-slate-850">
              <Heart className="w-10 h-10 text-slate-300 dark:text-slate-700" />
              <p className="text-xs font-medium text-slate-500 mt-2">{t("noWishlist")}</p>
            </div>
          ) : (
            <div className="space-y-2.5" id="wishlist-grid">
              {favorites.map((prod) => (
                <div
                  key={prod.id}
                  id={`wishlist-item-${prod.id}`}
                  onClick={() => onSelectProduct(prod)}
                  className="flex items-center gap-3 bg-white dark:bg-slate-950 p-2 border border-slate-200 dark:border-slate-800 rounded-xl hover:shadow-sm transition-all cursor-pointer group"
                >
                  <img
                    src={prod.images[0]}
                    alt={prod.title}
                    className="w-16 h-16 object-cover rounded-lg bg-slate-100 dark:bg-slate-900 shrink-0"
                  />
                  <div className="flex-1 min-w-0 pr-1">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 line-clamp-1 truncate leading-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {prod.title}
                    </h4>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 block truncate mt-0.5">{prod.location}</span>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-sm font-extrabold text-indigo-600 dark:text-indigo-400">
                        ₹{prod.price.toLocaleString("en-IN")}
                      </span>
                      <span className="text-[9px] bg-slate-100 dark:bg-slate-850 text-slate-500 dark:text-slate-400 px-1.5 py-0.5 rounded font-semibold border border-slate-250/20">
                        {prod.category}
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300 select-none shrink-0" />
                </div>
              ))}
            </div>
          )
        )}

        {/* Orders Tracking */}
        {activeTab === "orders" && (
          orders.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-dashed border-slate-200 dark:border-slate-850">
              <Package className="w-10 h-10 text-slate-300 dark:text-slate-700" />
              <p className="text-xs font-medium text-slate-500 mt-2">{t("noOrders")}</p>
            </div>
          ) : (
            <div className="space-y-3" id="orders-list">
              {orders.map((ord) => (
                <div
                  key={ord.id}
                  id={`order-card-row-${ord.id}`}
                  className="bg-white dark:bg-slate-950 p-3 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xs"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-855 pb-2 mb-2">
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 uppercase">ID: {ord.id}</span>
                      <p className="text-[9.5px] text-slate-500 dark:text-slate-400 font-medium">Placed on {new Date(ord.createdAt).toLocaleDateString()}</p>
                    </div>
                    <span className={`text-[9px] px-2 py-0.5 font-bold uppercase rounded-full ${
                      ord.status === 'completed' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200/30' :
                      ord.status === 'paid_escrow' ? 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-355 border border-amber-200/30' :
                      'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 border border-indigo-200/30'
                    }`}>
                      {ord.status.replace('_', ' ')}
                    </span>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <span className="text-xs text-slate-500 dark:text-slate-400">{t("paymentMethod")}</span>
                        <strong className="text-xs text-slate-800 dark:text-slate-200 uppercase">{ord.paymentMethod.replace(/_/g, ' ')}</strong>
                      </div>
                      
                      <div className="flex justify-between items-start mt-1">
                        <span className="text-xs text-slate-500 dark:text-slate-400">{t("deliveryOption")}</span>
                        <strong className="text-xs text-slate-800 dark:text-slate-200 capitalize">{ord.deliveryOption}</strong>
                      </div>

                      {ord.address && (
                        <div className="mt-1.5 pt-1.5 border-t border-dashed border-slate-100 dark:border-slate-855 text-[10px] text-slate-500 dark:text-slate-400">
                          <span className="font-semibold block">{t("shippingAddress")}:</span>
                          {ord.address}
                        </div>
                      )}

                      <div className="flex justify-between items-center mt-2.5 pt-2.5 border-t border-slate-100 dark:border-slate-855">
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Total Charged</span>
                        <span className="text-sm font-extrabold text-indigo-600 dark:text-indigo-400">₹{ord.price.toLocaleString("en-IN")}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        {/* Secure Calls Log & Blocked List Tab */}
        {activeTab === "calls" && (
          <div className="space-y-4" id="calls-tab-content">
            {/* Real Call record list */}
            <div>
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2.5 flex items-center gap-1">
                <PhoneCall className="w-3 h-3 text-indigo-500" />
                <span>Call history (Privacy logs masked)</span>
              </h4>

              {callsList.length === 0 ? (
                <p className="text-[10.5px] text-slate-405 text-center py-6">No call records found on this device.</p>
              ) : (
                <div className="space-y-2">
                  {callsList.map((call) => (
                    <div
                      key={call.id}
                      className="p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2">
                        <img
                          src={call.userAvatar}
                          alt={call.userName}
                          className="w-8 h-8 rounded-full object-cover border border-slate-300"
                        />
                        <div>
                          <strong className="text-xs text-slate-800 dark:text-slate-200 block leading-tight">{call.userName}</strong>
                          <span className="text-[9.5px] text-slate-450 uppercase flex items-center gap-1 mt-1">
                            <span className={call.type === 'incoming' ? 'text-blue-500' : 'text-emerald-500'}>
                              {call.type === 'incoming' ? '↙ Inward' : '↗ Outward'}
                            </span>
                            •
                            <span className={call.status === 'missed' ? 'text-rose-500 font-bold' : 'text-slate-500'}>
                              {call.status}
                            </span>
                            {call.duration && ` • ${call.duration}`}
                          </span>
                        </div>
                      </div>

                      <span className="text-[8.5px] text-slate-400 font-mono">
                        {new Date(call.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Blocked List manager */}
            <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2.5 flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5 text-rose-500" />
                <span>Blocked Members ({blockedUserIds.length})</span>
              </h4>

              {blockedUserIds.length === 0 ? (
                <p className="text-[10.5px] text-slate-405 text-center py-4 bg-slate-50 dark:bg-slate-950/20 rounded-xl">You haven't blocked any accounts.</p>
              ) : (
                <div className="space-y-2">
                  {blockedUserIds.map((bid) => {
                    return (
                      <div
                        key={bid}
                        className="p-2.5 bg-rose-50/50 dark:bg-rose-950/10 border border-rose-100 dark:border-rose-900/20 rounded-xl flex items-center justify-between"
                      >
                        <span className="text-xs text-slate-700 dark:text-slate-300 font-semibold font-mono">
                          ID: {bid.substring(0,14)}...
                        </span>
                        
                        <button
                          type="button"
                          onClick={() => onUnblockUser(bid)}
                          className="px-2.5 py-1 bg-white hover:bg-slate-50 text-rose-600 dark:bg-slate-950 dark:text-rose-400 border border-current hover:border-rose-700 rounded-lg text-[9px] font-bold uppercase transition-colors cursor-pointer"
                        >
                          Unblock User
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
