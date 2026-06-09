/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Plus, 
  MapPin, 
  AlertCircle, 
  Trash2, 
  FileText, 
  Coins, 
  PhoneCall, 
  Tag, 
  Sparkles,
  Layers,
  Sparkles as SparkleIcon
} from "lucide-react";
import { Category, Condition, Product } from "../types";

// Premium Unsplash default mocks matching listing categories
const PRESETS = [
  { url: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=600&auto=format&fit=crop&q=80", label: "Luxury Smart Watch" },
  { url: "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?w=600&auto=format&fit=crop&q=80", label: "Model Vehicle Red" },
  { url: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&auto=format&fit=crop&q=80", label: "Minimalist Furniture" },
  { url: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=80", label: "Stylish Sneakers" },
  { url: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=600&auto=format&fit=crop&q=80", label: "Modern Luxury Villa" },
  { url: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=600&auto=format&fit=crop&q=80", label: "Tech Textbook Pile" },
];

interface ListProductFormProps {
  onAddProduct: (product: Omit<Product, "id" | "createdAt" | "views" | "favoritesCount">) => void;
  t: (key: string) => string;
}

export default function ListProductForm({ onAddProduct, t }: ListProductFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState<Category>(Category.ELECTRONICS);
  const [condition, setCondition] = useState<Condition>(Condition.USED_LIKE_NEW);
  const [location, setLocation] = useState("MG Road, Bengaluru");
  const [contactNumber, setContactNumber] = useState("+91 99999 88888");
  const [videoUrl, setVideoUrl] = useState("");
  const [selectedUrls, setSelectedUrls] = useState<string[]>([]);
  const [manuallyTypedUrl, setManuallyTypedUrl] = useState("");
  const [errorText, setErrorText] = useState("");
  const [success, setSuccess] = useState(false);

  // Geographic coordinates mapped to common presets for nearby calculation logic
  const locationCoordinatesMap: { [key: string]: { lat: number; lng: number } } = {
    "Connaught Place, New Delhi": { lat: 28.6304, lng: 77.2177 },
    "Andheri West, Mumbai": { lat: 19.1197, lng: 72.8468 },
    "MG Road, Bengaluru": { lat: 12.9716, lng: 77.5946 },
    "Sector 62, Noida, UP": { lat: 28.6139, lng: 77.3588 },
  };

  const handleToggleUrl = (url: string) => {
    if (selectedUrls.includes(url)) {
      setSelectedUrls(selectedUrls.filter((item) => item !== url));
    } else {
      setSelectedUrls([...selectedUrls, url]);
    }
  };

  const handleAddManualUrl = () => {
    if (!manuallyTypedUrl) return;
    if (manuallyTypedUrl.startsWith("http://") || manuallyTypedUrl.startsWith("https://")) {
      setSelectedUrls([...selectedUrls, manuallyTypedUrl]);
      setManuallyTypedUrl("");
      setErrorText("");
    } else {
      setErrorText("Please provide a valid image URL (starting with http/https)");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !price || !location || !contactNumber) {
      setErrorText("Please fill out all required fields (*)");
      return;
    }

    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum <= 0) {
      setErrorText("Please enter a valid positive numerical price");
      return;
    }

    if (selectedUrls.length === 0) {
      setErrorText("Please select at least 1 image for your product listing");
      return;
    }

    const coords = locationCoordinatesMap[location] || { lat: 12.9716, lng: 77.5946 };

    onAddProduct({
      title,
      description,
      price: priceNum,
      category,
      condition,
      location,
      latitude: coords.lat,
      longitude: coords.lng,
      images: selectedUrls,
      videoUrl: videoUrl || undefined,
      contactNumber,
      isFeatured: false,
      isSponsored: false,
      sellerId: "user_developer" // Listed by our developer account
    });

    setSuccess(true);
    setErrorText("");

    // Reset Form
    setTitle("");
    setDescription("");
    setPrice("");
    setVideoUrl("");
    setSelectedUrls([]);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 overflow-y-auto pb-10" id="sell-product-form-container">
      {/* Banner */}
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 p-4 shrink-0 text-white shadow-md relative overflow-hidden">
        <div className="absolute -right-3 -bottom-5 text-indigo-400 opacity-20">
          <Layers className="w-24 h-24 rotate-12" />
        </div>
        <h3 className="text-sm font-bold uppercase tracking-wider font-display">{t("sellProduct")}</h3>
        <p className="text-[11px] text-indigo-100 mt-1 leading-normal">
          List your items globally. Enter precise condition details, pricing, and upload multiple cover images.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-4 space-y-4">
        
        {success && (
          <div className="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 p-3 rounded-xl border border-emerald-200/50 flex items-center gap-2 text-xs">
            <SparkleIcon className="w-4 h-4 fill-current text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>Listing added successfully! Checked and synced to local catalog.</span>
          </div>
        )}

        {errorText && (
          <div className="bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 p-3 rounded-xl border border-rose-200/50 flex items-center gap-2 text-xs">
            <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
            <span>{errorText}</span>
          </div>
        )}

        {/* Title & Description */}
        <div className="space-y-3.5 bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
          <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200/60 dark:border-slate-800 pb-1">
            <FileText className="w-3.5 h-3.5 text-indigo-500" />
            <span>Basic Listing Specs</span>
          </h4>
          
          <div>
            <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-350" htmlFor="listing-title">
              {t("title")} *
            </label>
            <input
              type="text"
              id="listing-title"
              placeholder="e.g. MacBook Pro 16 Inch 2023 M2 Max"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 block w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 font-sans"
              required
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-350" htmlFor="listing-description">
              {t("description")} *
            </label>
            <textarea
              id="listing-description"
              rows={3}
              placeholder="Provide technical attributes, age, billing documents, and flaws if any..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1 block w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 font-sans"
              required
            />
          </div>
        </div>

        {/* Pricing, Category & Condition */}
        <div className="grid grid-cols-2 gap-3 bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
          <div className="col-span-2">
            <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200/60 dark:border-slate-800 pb-1">
              <Coins className="w-3.5 h-3.5 text-amber-500" />
              <span>Commercials & Tags</span>
            </h4>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-350" htmlFor="listing-price">
              {t("price")} *
            </label>
            <div className="relative mt-1">
              <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-xs font-bold text-slate-400">₹</span>
              <input
                type="number"
                id="listing-price"
                placeholder="45000"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="block w-full pl-6 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 font-semibold"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-350" htmlFor="listing-category">
              {t("category")} *
            </label>
            <select
              id="listing-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              className="mt-1 block w-full px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
            >
              {Object.values(Category).map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="col-span-2">
            <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-350" htmlFor="listing-condition">
              {t("condition")} *
            </label>
            <div className="grid grid-cols-2 gap-2 mt-1">
              {Object.values(Condition).map((cond) => {
                const isSelected = condition === cond;
                return (
                  <button
                    key={cond}
                    id={`cond-opt-${cond.replace(/ /g, '_')}`}
                    type="button"
                    onClick={() => setCondition(cond)}
                    className={`p-2 rounded-lg border text-[10px] font-semibold text-center transition-all cursor-pointer ${
                      isSelected 
                        ? "bg-indigo-600 border-indigo-600 text-white" 
                        : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    {cond}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Media Upload (Predefined Unsplash + custom URLs) */}
        <div className="space-y-3 bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
          <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200/60 dark:border-slate-800 pb-1">
            <Plus className="w-3.5 h-3.5 text-pink-500" />
            <span>Select Product Images *</span>
          </h4>
          
          <p className="text-[10px] text-slate-500">
            For rapid catalog setup, pick highly crafted Unsplash placeholders instantly, or type a custom image link below!
          </p>

          {/* Quick presets picker */}
          <div className="grid grid-cols-3 gap-2">
            {PRESETS.map((p, index) => {
              const isSelected = selectedUrls.includes(p.url);
              return (
                <button
                  key={index}
                  id={`preset-img-btn-${index}`}
                  type="button"
                  onClick={() => handleToggleUrl(p.url)}
                  className={`relative aspect-video rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${
                    isSelected ? "border-indigo-600 ring-2 ring-indigo-600/30" : "border-slate-200 dark:border-slate-800"
                  }`}
                >
                  <img src={p.url} alt={p.label} className="w-full h-full object-cover" />
                  <div className="absolute inset-x-0 bottom-0 bg-black/60 text-white text-[7.5px] p-0.5 truncate text-center">
                    {p.label}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Custom image URL text-fields */}
          <div className="space-y-1.5 pt-2">
            <label className="block text-[10px] font-bold text-slate-500" htmlFor="manual-img-url">Or paste image URL:</label>
            <div className="flex gap-2">
              <input
                id="manual-img-url"
                type="text"
                placeholder="https://images.unsplash.com/..."
                value={manuallyTypedUrl}
                onChange={(e) => setManuallyTypedUrl(e.target.value)}
                className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white focus:outline-none"
              />
              <button
                id="btn-add-img-url"
                type="button"
                onClick={handleAddManualUrl}
                className="py-1.5 px-3 bg-slate-800 dark:bg-slate-750 text-white rounded-lg text-xs font-semibold hover:bg-slate-950 transition-colors cursor-pointer"
              >
                Insert
              </button>
            </div>
            {selectedUrls.length > 0 && (
              <div className="flex items-center gap-1.5 flex-wrap pt-1.5">
                <span className="text-[10px] font-medium text-slate-500">Selected Count ({selectedUrls.length}):</span>
                {selectedUrls.map((url, i) => (
                  <div key={i} className="flex items-center gap-1 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 px-2 py-0.5 rounded-full border border-indigo-200/30 text-[9.5px]">
                    <span className="max-w-20 truncate">Cover #{i+1}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedUrls(selectedUrls.filter((u) => u !== url))}
                      className="text-rose-500 hover:text-rose-700 cursor-pointer font-bold"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-350" htmlFor="listing-video">
              Demo Video Link (Optional)
            </label>
            <input
              type="text"
              id="listing-video"
              placeholder="e.g. mp4 CDN link/YouTube"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              className="mt-1 block w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 font-sans"
            />
          </div>
        </div>

        {/* Contact info & geographic tags */}
        <div className="grid grid-cols-2 gap-3 bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
          <div className="col-span-2">
            <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200/60 dark:border-slate-800 pb-1">
              <PhoneCall className="w-3.5 h-3.5 text-blue-500" />
              <span>Location & Contact Credentials</span>
            </h4>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-350" htmlFor="listing-phone">
              {t("contactDetails")} *
            </label>
            <input
              type="text"
              id="listing-phone"
              placeholder="+91 99999 88888"
              value={contactNumber}
              onChange={(e) => setContactNumber(e.target.value)}
              className="mt-1 block w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
              required
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-350" htmlFor="listing-location">
              {t("location")} *
            </label>
            <select
              id="listing-location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="mt-1 block w-full px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
            >
              <option value="Connaught Place, New Delhi">Connaught Place, New Delhi</option>
              <option value="Andheri West, Mumbai">Andheri West, Mumbai</option>
              <option value="MG Road, Bengaluru">MG Road, Bengaluru</option>
              <option value="Sector 62, Noida, UP">Sector 62, Noida, UP</option>
            </select>
          </div>
        </div>

        {/* Submit Listing Button */}
        <button
          id="btn-submit-listing"
          type="submit"
          className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all cursor-pointer"
        >
          Publish Listing To Bazaar Feed
        </button>
      </form>
    </div>
  );
}
