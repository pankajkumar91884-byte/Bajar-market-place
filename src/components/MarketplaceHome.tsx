/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Search, 
  MapPin, 
  SlidersHorizontal, 
  TrendingUp, 
  Sparkles, 
  Compass, 
  Crown, 
  Flame, 
  Heart, 
  X,
  Languages,
  Check,
  Plus
} from "lucide-react";
import { Product, Category, Condition } from "../types";

// Haversine method to calculate actual distance between coordinates in KM
export function calculateHaversineDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth constant radius in KM
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

interface MarketplaceHomeProps {
  products: Product[];
  currentLocationName: string;
  onChangeLocation: (locationName: string) => void;
  favorites: Product[];
  onToggleFavorite: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  t: (key: string) => string;
}

export default function MarketplaceHome({
  products,
  currentLocationName,
  onChangeLocation,
  favorites,
  onToggleFavorite,
  onSelectProduct,
  t
}: MarketplaceHomeProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  
  // Advanced filters popup toggles
  const [showFiltersModal, setShowFiltersModal] = useState(false);
  const [filterMaxPrice, setFilterMaxPrice] = useState("200000");
  const [filterRadiusKM, setFilterRadiusKM] = useState("100"); // 100km default
  const [filterCondition, setFilterCondition] = useState<Condition | null>(null);

  // Mapped geographic positions for location search engine
  const locationCoordinatesMap: { [key: string]: { lat: number; lng: number } } = {
    "Connaught Place, New Delhi": { lat: 28.6304, lng: 77.2177 },
    "Andheri West, Mumbai": { lat: 19.1197, lng: 72.8468 },
    "MG Road, Bengaluru": { lat: 12.9716, lng: 77.5946 },
    "Sector 62, Noida, UP": { lat: 28.6139, lng: 77.3588 },
  };

  const currentCoords = locationCoordinatesMap[currentLocationName] || { lat: 28.6304, lng: 77.2177 };

  // Coordinates list available
  const citiesPresetList = Object.keys(locationCoordinatesMap);

  // Filter products by all parameters
  const filteredProducts = products.filter((p) => {
    // 1. Matches text search query
    const matchesSearch = 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    // 2. Matches category tab click
    const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
    
    // 3. Matches condition tag
    const matchesCondition = filterCondition ? p.condition === filterCondition : true;
    
    // 4. Matches commercial price range limits
    const maxP = parseFloat(filterMaxPrice);
    const matchesPrice = !isNaN(maxP) ? p.price <= maxP : true;

    // 5. Matches location radius limit (Haversine distance calculations!)
    const dist = calculateHaversineDistance(currentCoords.lat, currentCoords.lng, p.latitude, p.longitude);
    const matchesRadius = dist <= parseFloat(filterRadiusKM);

    return matchesSearch && matchesCategory && matchesCondition && matchesPrice && matchesRadius;
  });

  const featuredAndSponsored = products.filter((p) => p.isFeatured || p.isSponsored);

  return (
    <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-950 overflow-y-auto pb-10" id="marketplace-home-scr flex-1">
      
      {/* 1. Sticky search & location header box */}
      <div className="p-4 bg-white dark:bg-slate-900 border-b border-slate-250 dark:border-slate-850 space-y-3 sticky top-0 z-30">
        
        {/* Top brand header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 select-none text-slate-900 dark:text-white">
            <h1 className="text-sm font-black tracking-tighter text-indigo-600 dark:text-indigo-400 uppercase">
              BAZAAR.
            </h1>
          </div>

          {/* Location picker dropdown */}
          <div className="flex items-center gap-1 bg-slate-50 dark:bg-slate-950 py-1.5 px-2.5 border border-slate-200 dark:border-slate-800 rounded-md max-w-44 truncate">
            <MapPin className="w-3.5 h-3.5 text-slate-550 dark:text-slate-400 shrink-0" />
            <select
              id="top-location-picker"
              value={currentLocationName}
              onChange={(e) => onChangeLocation(e.target.value)}
              className="text-[10px] font-bold text-slate-700 dark:text-slate-350 bg-transparent border-none outline-none focus:ring-0 max-w-32 cursor-pointer"
            >
              {citiesPresetList.map((city) => (
                <option key={city} value={city}>
                  {city.split(",")[0]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Dynamic Search + Slider Filters */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
            <input
              id="product-search-input"
              type="text"
              placeholder={`${t("search")} ${t("electronics")}, ${t("vehicles")}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 border border-slate-200 dark:border-slate-800 rounded-md bg-slate-100 dark:bg-slate-950 text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          <button
            id="btn-advanced-filters"
            onClick={() => setShowFiltersModal(true)}
            className="p-2 border border-slate-200 dark:border-slate-800 rounded-md bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-center cursor-pointer relative"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            {(filterCondition !== null || filterRadiusKM !== "100" || filterMaxPrice !== "200000") && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-indigo-600 rounded-full border border-white" />
            )}
          </button>
        </div>
      </div>

      {/* 2. Horizontal categories list slider */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-850 py-2.5 shrink-0 flex gap-2 overflow-x-auto px-4 scrollbar-none scroll-smooth">
        <button
          id="cat-tab-all"
          onClick={() => setSelectedCategory(null)}
          className={`px-3 py-1.5 rounded-md text-[10.5px] font-semibold uppercase whitespace-nowrap transition-all cursor-pointer border ${
            selectedCategory === null 
              ? "bg-indigo-600 hover:bg-indigo-700 text-white border-indigo-600" 
              : "bg-slate-50 dark:bg-slate-850 hover:bg-slate-100 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800"
          }`}
        >
          {t("all")}
        </button>
        {Object.values(Category).map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              id={`cat-tab-${cat}`}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-md text-[10.5px] font-semibold uppercase whitespace-nowrap transition-all cursor-pointer border ${
                isSelected 
                  ? "bg-indigo-600 hover:bg-indigo-700 text-white border-indigo-600" 
                  : "bg-slate-50 dark:bg-slate-850 hover:bg-slate-100 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* 3. Featured & Sponsored Promo Carousel section */}
      {!selectedCategory && searchQuery === "" && (
        <div className="py-4 shrink-0 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-900 overflow-hidden">
          <div className="flex items-center gap-1.5 px-4 mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 font-display">
              {t("featured")} & {t("sponsored")}
            </span>
          </div>

          <div className="flex gap-3 overflow-x-auto px-4 pb-1 scroll-smooth scrollbar-none" id="promo-rail">
            {featuredAndSponsored.map((prod) => (
              <div
                key={prod.id}
                id={`featured-card-${prod.id}`}
                className="w-44 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs flex-shrink-0 flex flex-col justify-between overflow-hidden relative"
              >
                {/* Promo Badge overlay */}
                <div className="absolute top-1 right-1 bg-white dark:bg-slate-950 text-slate-500 dark:text-slate-400 text-[8px] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-800 font-bold z-10 select-none uppercase tracking-wider">
                  AD
                </div>
                
                <div 
                  id={`promo-img-ref-${prod.id}`}
                  onClick={() => onSelectProduct(prod)}
                  className="aspect-video w-full bg-slate-100 dark:bg-slate-800 overflow-hidden shrink-0 cursor-pointer"
                >
                  <img src={prod.images[0]} alt={prod.title} className="w-full h-full object-cover" />
                </div>

                <div className="p-2.5 flex-1 flex flex-col justify-between">
                  <div className="cursor-pointer" onClick={() => onSelectProduct(prod)}>
                    <h5 className="text-[11px] font-semibold text-slate-800 dark:text-slate-100 truncate line-clamp-1 leading-tight font-sans">
                      {prod.title}
                    </h5>
                    <p className="text-[9.5px] text-slate-400 mt-1 max-w-full truncate">{prod.location.split(",")[0]}</p>
                  </div>

                  <div className="flex justify-between items-center mt-2.5 border-t border-slate-100 dark:border-slate-800 pt-2">
                    <span className="text-xs font-bold text-indigo-650 dark:text-indigo-400">
                      ₹{prod.price.toLocaleString("en-IN")}
                    </span>

                    {/* Quick Add Wishlist */}
                    <button
                      id={`promo-fav-${prod.id}`}
                      onClick={() => onToggleFavorite(prod)}
                      className={`p-1 text-slate-300 hover:text-rose-500 transition-colors cursor-pointer shrink-0 ${
                        favorites.some(f => f.id === prod.id) ? "text-rose-500" : ""
                      }`}
                    >
                      <Heart className="w-3.5 h-3.5 fill-current" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Core feed body listing */}
      <div className="p-4 flex-1">
        
        {/* Dynamic header row metadata */}
        <div className="flex items-center justify-between mb-3.5 select-none">
          <div className="flex items-center gap-1 text-slate-800 dark:text-slate-100 font-display">
            <Flame className="w-4 h-4 text-rose-500 animate-pulse" />
            <h3 className="text-xs font-extrabold uppercase tracking-wide">
              {selectedCategory ? `${selectedCategory} listings` : t("trending")}
            </h3>
          </div>
          
          <span className="text-[10.5px] font-mono text-slate-400 bg-slate-100 dark:bg-slate-900 font-semibold border-slate-200/50 dark:border-slate-850 px-2 py-0.5 rounded">
            MATCHES: {filteredProducts.length} items
          </span>
        </div>        {/* Catalog list grid rendering */}
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6">
            <SlidersHorizontal className="w-10 h-10 text-slate-400 dark:text-slate-600 mb-3" />
            <h5 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-widest">No match found</h5>
            <p className="text-[10px] text-slate-450 mt-1 max-w-xs leading-relaxed">
              We couldn't locate anything in {currentLocationName} matching your budget limit or location slider.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3.5" id="marketplace-grid">
            {filteredProducts.map((p) => {
              const isFav = favorites.some((f) => f.id === p.id);
              // Calculate actual distance to display in the cover card!
              const distanceKM = Math.round(calculateHaversineDistance(currentCoords.lat, currentCoords.lng, p.latitude, p.longitude));

              return (
                <div
                  key={p.id}
                  id={`product-card-${p.id}`}
                  className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-sm transition-all flex flex-col group overflow-hidden relative shrink-0"
                >
                  
                  {/* Floating Top Heart Icon uploader */}
                  <button
                    id={`btn-fav-toggle-${p.id}`}
                    onClick={() => onToggleFavorite(p)}
                    className={`absolute top-2.5 right-2.5 p-1.5 rounded-full bg-white/95 dark:bg-slate-900/95 shadow-xs border border-slate-100 dark:border-slate-800 transition-colors cursor-pointer z-10 ${
                      isFav ? "text-rose-500" : "text-slate-400 hover:text-rose-500"
                    }`}
                  >
                    <Heart className="w-3.5 h-3.5" fill={isFav ? "currentColor" : "none"} />
                  </button>

                  {/* Distance display tag */}
                  <span className="absolute top-2.5 left-2.5 bg-slate-900/90 text-white text-[8px] font-medium tracking-wider uppercase px-2 py-0.5 rounded border border-slate-800 backdrop-blur-xs select-none z-10 font-mono">
                    {distanceKM === 0 ? "Local" : `${distanceKM} km`}
                  </span>

                  {/* Thumbnail */}
                  <div
                    id={`img-click-details-${p.id}`}
                    onClick={() => onSelectProduct(p)}
                    className="relative aspect-video bg-slate-50 dark:bg-slate-800 overflow-hidden cursor-pointer shrink-0"
                  >
                    <img
                      src={p.images[0]}
                      alt={p.title}
                      className="w-full h-full object-cover"
                    />
                    {p.isFeatured && (
                      <span className="absolute bottom-2 right-2 bg-indigo-600 text-white text-[7.5px] font-bold tracking-wider uppercase px-1.5 py-0.5 rounded shadow-xs">
                        {t("featured")}
                      </span>
                    )}
                  </div>

                  {/* Text descriptions block */}
                  <div className="p-3 flex-1 flex flex-col justify-between">
                    <div className="cursor-pointer" onClick={() => onSelectProduct(p)}>
                      <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-100 line-clamp-1 leading-tight group-hover:text-indigo-650 dark:group-hover:text-indigo-400 font-sans">
                        {p.title}
                      </h4>
                      <p className="text-[9.5px] text-slate-400 dark:text-slate-500 truncate block mt-1">
                        {p.location.split(",")[0]}
                      </p>
                    </div>

                    {/* Price and condition strip */}
                    <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 mt-3 pt-2.5">
                      <span className="text-xs font-bold text-slate-900 dark:text-slate-100 font-sans">
                        ₹{p.price.toLocaleString("en-IN")}
                      </span>
                      <span className="text-[8.5px] px-1.5 py-0.5 font-bold uppercase rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400">
                        {p.condition.split(" ")[0]}
                      </span>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* --- Filter Modal Popup --- */}
      {showFiltersModal && (
        <div className="absolute inset-0 bg-black/50 flex items-end justify-center z-50 p-4 select-none">
          <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-t-3xl rounded-b-xl border border-slate-200 dark:border-slate-800 p-4 shadow-2xl animate-in fade-in slide-in-from-bottom duration-250 select-none">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-850 pb-2.5">
              <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-800 dark:text-white flex items-center gap-1.5">
                <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
                <span>Advanced Search Filter</span>
              </h4>
              <button
                id="btn-close-filters-modal"
                onClick={() => setShowFiltersModal(false)}
                className="p-1 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form list parameters */}
            <div className="my-4 space-y-4">
              
              {/* Distance Slider (Location Based Discovery) */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-[11px] font-bold">
                  <span className="text-slate-700 dark:text-slate-300">Geo Location Radius:</span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-mono">{filterRadiusKM} KM Limit</span>
                </div>
                
                <input
                  id="geolocation-radius-slider"
                  type="range"
                  min="10"
                  max="2000"
                  step="10"
                  value={filterRadiusKM}
                  onChange={(e) => setFilterRadiusKM(e.target.value)}
                  className="w-full h-1.5 bg-slate-250 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />

                <span className="text-[9.5px] text-slate-400 block leading-tight">
                  Calculates absolute coordinate bounding box distance using Haversine equations from {currentLocationName.split(",")[0]}.
                </span>
              </div>

              {/* Price Limits Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-[11px] font-bold">
                  <span className="text-slate-700 dark:text-slate-300">Maximum Budget:</span>
                  <span className="text-emerald-600 font-sans">₹{parseFloat(filterMaxPrice).toLocaleString("en-IN")}</span>
                </div>

                <input
                  id="budget-filter-slider"
                  type="range"
                  min="1000"
                  max="200000"
                  step="5000"
                  value={filterMaxPrice}
                  onChange={(e) => setFilterMaxPrice(e.target.value)}
                  className="w-full h-1.5 bg-slate-250 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>

              {/* Condition Filters */}
              <div className="space-y-2">
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300" htmlFor="filter-condition-options">Filter by Condition:</label>
                <div className="grid grid-cols-2 gap-2" id="filter-condition-options">
                  <button
                    id="filter-cond-btn-all"
                    type="button"
                    onClick={() => setFilterCondition(null)}
                    className={`p-1.5 rounded-lg border text-[10px] font-bold text-center transition-all cursor-pointer ${
                      filterCondition === null 
                        ? "bg-indigo-600 border-indigo-600 text-white" 
                        : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600"
                    }`}
                  >
                    Any Condition
                  </button>
                  {Object.values(Condition).slice(0, 3).map((cond) => {
                    const isSel = filterCondition === cond;
                    return (
                      <button
                        key={cond}
                        id={`filter-cond-btn-${cond.replace(/ /g, '_')}`}
                        type="button"
                        onClick={() => setFilterCondition(cond)}
                        className={`p-1.5 rounded-lg border text-[10px] font-bold text-center transition-all cursor-pointer ${
                          isSel 
                            ? "bg-indigo-600 border-indigo-600 text-white" 
                            : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600"
                        }`}
                      >
                        {cond.split(" ")[0]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Footer Reset buttons */}
            <div className="flex gap-2 justify-end border-t border-slate-100 dark:border-slate-850 pt-2.5">
              <button
                id="btn-filters-reset-all"
                onClick={() => {
                  setFilterMaxPrice("200000");
                  setFilterRadiusKM("1500");
                  setFilterCondition(null);
                }}
                className="px-3.5 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-705 dark:text-slate-300 rounded-lg text-xs font-semibold hover:bg-slate-200 transition-colors cursor-pointer"
              >
                Reset All
              </button>
              
              <button
                id="btn-apply-filters-and-close"
                onClick={() => setShowFiltersModal(false)}
                className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold shrink-0 cursor-pointer"
              >
                Apply Criteria
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
