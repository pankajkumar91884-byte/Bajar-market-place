/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Heart, 
  MapPin, 
  Phone, 
  Coins, 
  Calendar, 
  User, 
  ShieldCheck, 
  Star, 
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Truck,
  Store,
  Video,
  ExternalLink,
  Lock,
  Share2
} from "lucide-react";
import { Product, User as UserType, Review } from "../types";

interface ProductDetailsProps {
  product: Product;
  seller: UserType;
  reviews: Review[];
  isFavorited: boolean;
  onToggleFavorite: () => void;
  onBack: () => void;
  onStartChat: (product: Product) => void;
  onBuyNow: (product: Product, price: number) => void;
  t: (key: string) => string;
}

export default function ProductDetails({
  product,
  seller,
  reviews,
  isFavorited,
  onToggleFavorite,
  onBack,
  onStartChat,
  onBuyNow,
  t
}: ProductDetailsProps) {
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [isCopiedPhone, setIsCopiedPhone] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  const prevImg = () => {
    setActiveImgIndex((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
  };

  const nextImg = () => {
    setActiveImgIndex((prev) => (prev === product.images.length - 1 ? 0 : prev + 1));
  };

  const copyPhoneNumber = () => {
    navigator.clipboard.writeText(product.contactNumber);
    setIsCopiedPhone(true);
    setTimeout(() => setIsCopiedPhone(null as any), 2200);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-950 overflow-y-auto pb-16 relative" id="product-detail-screen">
      
      {/* Absolute top back + favorite overlay bar */}
      <div className="absolute top-4 inset-x-4 flex items-center justify-between z-20">
        <button
          id="btn-detail-back"
          onClick={onBack}
          className="p-2 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-850 dark:text-white shadow-md hover:bg-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <div className="flex gap-2">
          <button
            id="btn-detail-favorite"
            onClick={onToggleFavorite}
            className={`p-2 rounded-full bg-white/90 dark:bg-slate-900/90 shadow-md cursor-pointer transition-colors ${
              isFavorited ? "text-rose-500" : "text-slate-500 hover:text-rose-500"
            }`}
          >
            <Heart className="w-4 h-4" fill={isFavorited ? "currentColor" : "none"} />
          </button>
        </div>
      </div>

      {/* Multi-photo Slideshow Container */}
      <div className="relative aspect-square w-full bg-slate-100 dark:bg-slate-900 shrink-0">
        {showVideo && product.videoUrl ? (
          <div className="relative w-full h-full">
            <video
              src={product.videoUrl}
              className="w-full h-full object-cover"
              controls
              autoPlay
              muted
              referrerPolicy="no-referrer"
            />
            <button
              id="btn-toggle-video-off"
              onClick={() => setShowVideo(false)}
              className="absolute bottom-4 right-4 bg-slate-900/85 text-white px-3 py-1 text-[10px] font-bold rounded-lg cursor-pointer"
            >
              Show Photos
            </button>
          </div>
        ) : (
          <img
            src={product.images[activeImgIndex]}
            alt={product.title}
            className="w-full h-full object-cover origin-center"
          />
        )}

        {/* Carousel buttons */}
        {!showVideo && product.images.length > 1 && (
          <>
            <button
              id="btn-prev-image"
              onClick={prevImg}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/40 hover:bg-black/60 text-white cursor-pointer select-none"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              id="btn-next-image"
              onClick={nextImg}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/40 hover:bg-black/60 text-white cursor-pointer select-none"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        {/* Floating Sponsored Badge */}
        {(product.isFeatured || product.isSponsored) && (
          <div className="absolute bottom-3 left-3 bg-indigo-600/90 border border-indigo-400 text-white text-[9.5px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full shadow-lg">
            ★ PROMOTION
          </div>
        )}

        {/* Media Toggle Switch (if video exists) */}
        {!showVideo && product.videoUrl && (
          <button
            id="btn-toggle-video-on"
            onClick={() => setShowVideo(true)}
            className="absolute bottom-3 right-3 bg-slate-900/85 text-white px-3 py-1.5 text-[10px] font-bold uppercase rounded-lg shadow flex items-center gap-1 cursor-pointer hover:bg-slate-950 transition-colors"
          >
            <Video className="w-3.5 h-3.5 text-pink-400" />
            <span>Play Video</span>
          </button>
        )}

        {/* Bullet indicator */}
        {!showVideo && product.images.length > 1 && (
          <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-1.5">
            {product.images.map((_, i) => (
              <span
                key={i}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  i === activeImgIndex ? "bg-indigo-600 scale-125 w-3" : "bg-white/40"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Main Core Specifications */}
      <div className="p-4 bg-white dark:bg-slate-900 space-y-4 border-b border-slate-200/50 dark:border-slate-800">
        
        {/* Category & Date Details */}
        <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium">
          <span className="bg-slate-100 dark:bg-slate-850 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded font-bold uppercase border border-slate-250/20">
            {product.category}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            Listed on {new Date(product.createdAt).toLocaleDateString()}
          </span>
        </div>

        {/* Title & Pricing Block */}
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white leading-tight font-display">
            {product.title}
          </h2>
          <div className="flex items-baseline justify-between mt-2.5">
            <span className="text-xl font-extrabold text-indigo-600 dark:text-indigo-400 font-sans">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full font-bold uppercase bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border border-indigo-200/20">
              {product.condition}
            </span>
          </div>
        </div>

        {/* Geographic location and delivery details */}
        <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100 dark:border-slate-800 text-[10.5px]">
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-350">
            <MapPin className="w-4 h-4 text-pink-500 flex-shrink-0 animate-pulse" />
            <span className="truncate font-semibold">{product.location}</span>
          </div>
          
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-350 justify-end">
            <Truck className="w-4 h-4 text-indigo-500 flex-shrink-0" />
            <span className="font-semibold">{t("delivery")} & {t("pickup")} Available</span>
          </div>
        </div>
      </div>

      {/* Description Writeup */}
      <div className="p-4 bg-white dark:bg-slate-900 border-b border-slate-200/50 dark:border-slate-800 space-y-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-display">
          {t("description")}
        </h3>
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans whitespace-pre-line">
          {product.description}
        </p>
      </div>

      {/* Seller & Verification credentials */}
      <div className="p-4 bg-white dark:bg-slate-900 border-b border-slate-200/50 dark:border-slate-800 space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-display">
          Publisher Credentials
        </h4>
        
        <div className="flex items-center justify-between bg-slate-50 dark:bg-slate-950 p-3 rounded-2xl border border-slate-100 dark:border-slate-850">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={seller.avatar}
                alt={seller.name}
                className="w-11 h-11 rounded-full object-cover border border-slate-200 dark:border-slate-800"
              />
              {seller.isVerified && (
                <div className="absolute -bottom-1 -right-0.5 bg-emerald-500 text-white p-0.5 rounded-full border border-white dark:border-slate-950 shadow-sm">
                  <ShieldCheck className="w-2.5 h-2.5" />
                </div>
              )}
            </div>
            <div>
              <h5 className="text-xs font-bold text-slate-800 dark:text-slate-250 flex items-center gap-1 leading-none font-display">
                {seller.name}
                {seller.isVerified && <span className="text-[8px] bg-emerald-500/10 text-emerald-600 font-bold px-1 rounded">Shield</span>}
              </h5>
              <p className="text-[10px] text-slate-400 font-medium mt-1">Listed products from New Delhi</p>
            </div>
          </div>

          <div className="text-right shrink-0">
            <div className="flex items-center gap-0.5 text-amber-500 font-bold text-xs bg-amber-50 dark:bg-amber-950/20 px-1.5 py-0.5 rounded border border-amber-200/20">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>{seller.rating}</span>
            </div>
            <span className="text-[9.5px] text-slate-400 mt-1 block">({seller.reviewsCount} reviews)</span>
          </div>
        </div>

        {/* Action: Reveal credentials */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <button
            id="btn-reveal-phone"
            onClick={copyPhoneNumber}
            className="flex items-center justify-center gap-2 py-2 px-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-850 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-350 font-bold rounded-xl transition-all cursor-pointer border border-slate-200/40 dark:border-slate-800"
          >
            <Phone className="w-4 h-4 text-indigo-500" />
            <span>{isCopiedPhone ? "Copied!" : "Call Seller"}</span>
          </button>

          <button
            id="btn-share"
            onClick={() => alert("Copied dynamic link: https://bazaar.marketplace/listing/" + product.id)}
            className="flex items-center justify-center gap-2 py-2 px-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-850 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-350 font-bold rounded-xl transition-all cursor-pointer border border-slate-200/40 dark:border-slate-800"
          >
            <Share2 className="w-4 h-4 text-emerald-500" />
            <span>Share Listing</span>
          </button>
        </div>
      </div>

      {/* Review Section */}
      <div className="p-4 bg-white dark:bg-slate-900 border-b border-slate-200/50 dark:border-slate-800 space-y-3.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-display">
          Product Reviews & Feedbacks ({reviews.length})
        </h3>

        {reviews.length === 0 ? (
          <p className="text-[11px] text-slate-400 leading-normal">
            No dynamic ratings submitted for this listing yet. Buy this item and leave an honest feedback!
          </p>
        ) : (
          <div className="space-y-3" id="details-reviews-list">
            {reviews.map((rev) => (
              <div key={rev.id} className="p-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-850 space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={rev.reviewerAvatar}
                      alt={rev.reviewerName}
                      className="w-6.5 h-6.5 rounded-full object-cover shrink-0"
                    />
                    <strong className="text-[11px] font-bold text-slate-700 dark:text-slate-300 font-display truncate max-w-32">{rev.reviewerName}</strong>
                  </div>

                  <div className="flex gap-0.5 text-amber-500 fill-current shrink-0">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${i < rev.rating ? "fill-current text-amber-500" : "text-slate-200 dark:text-slate-800"}`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed pl-9">
                  {rev.comment}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Buying / Negotiating footer action strip */}
      <div className="absolute bottom-0 inset-x-0 p-3 bg-white/95 dark:bg-slate-900/95 border-t border-slate-200 dark:border-slate-800/80 z-20 flex gap-2.5 items-center backdrop-blur-md">
        <button
          id="btn-bottom-chat"
          onClick={() => onStartChat(product)}
          className="flex-1 py-2.5 rounded-xl border border-indigo-600 font-bold text-xs uppercase tracking-wider text-indigo-600 hover:bg-slate-50 dark:hover:bg-slate-850 flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Chat & Bargain</span>
        </button>

        <button
          id="btn-bottom-buy"
          onClick={() => onBuyNow(product, product.price)}
          className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Lock className="w-3.5 h-3.5" />
          <span>Buy Now (Escrow)</span>
        </button>
      </div>

    </div>
  );
}
