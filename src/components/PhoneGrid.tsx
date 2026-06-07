import { useState } from "react";
import { Phone } from "../types";
import { Star, ShieldAlert, ExternalLink, Filter, Grid, Laptop, Smartphone, Shirt, Footprints, Flame, Info, Check, Sparkles, Award } from "lucide-react";
import { formatLocalPrice } from "../utils/currency";

interface PhoneGridProps {
  phones: Phone[];
  onSelectPhone: (id: string) => void;
  onCompareWith: (id: string) => void; // Maintained signature to keep App.tsx compiles safe
  searchQuery: string;
  selectedCategory?: CategoryType;
  onSelectCategory?: (category: CategoryType) => void;
}

type CategoryType = "All" | "Mobiles" | "Electronics" | "Clothing" | "Footwear" | "Home & Kitchen";

export default function PhoneGrid({ 
  phones, 
  onSelectPhone, 
  searchQuery,
  selectedCategory: propCategory,
  onSelectCategory
}: PhoneGridProps) {
  const [localCategory, setLocalCategory] = useState<CategoryType>("All");

  const selectedCategory = propCategory !== undefined ? propCategory : localCategory;
  const setSelectedCategory = (cat: CategoryType) => {
    if (onSelectCategory) {
      onSelectCategory(cat);
    } else {
      setLocalCategory(cat);
    }
  };

  // Filter based on both category tab and search query
  const filteredProducts = phones.filter((product) => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    
    const term = searchQuery.toLowerCase();
    const matchesSearch = 
      product.name.toLowerCase().includes(term) ||
      product.brand.toLowerCase().includes(term) ||
      (product.description && product.description.toLowerCase().includes(term));
      
    return matchesCategory && matchesSearch;
  });

  const categoriesList: CategoryType[] = ["Mobiles", "Electronics", "Clothing", "Footwear", "Home & Kitchen"];

  const categoryIcons = {
    "All": <Grid className="h-4 w-4" />,
    "Mobiles": <Smartphone className="h-4 w-4" />,
    "Electronics": <Laptop className="h-4 w-4" />,
    "Clothing": <Shirt className="h-4 w-4" />,
    "Footwear": <Footprints className="h-4 w-4" />,
    "Home & Kitchen": <Flame className="h-4 w-4" />
  };

  return (
    <div className="space-y-8 font-sans" id="product-catalog-root">
      
      {/* Category Navigation Bar - Exquisite Gold Framed Dark Glass Row */}
      <div className="bg-gradient-to-r from-[#0d0d11] to-[#121218] p-4 rounded-2xl border border-[#ebd390]/15 shadow-2xl flex flex-wrap gap-2.5 items-center">
        <span className="text-[10px] font-extrabold text-[#ebd390] px-3 py-1.5 bg-[#ebd390]/10 rounded-lg flex items-center gap-1.5 uppercase tracking-widest">
          <Filter className="h-3.5 w-3.5 text-[#ebd390]" />
          SPECS DIRECTORY
        </span>
        
        {(["All", "Mobiles", "Electronics", "Clothing", "Footwear", "Home & Kitchen"] as CategoryType[]).map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`flex items-center gap-2 py-2 px-5 rounded-full text-xs font-bold cursor-pointer transition-all duration-300 relative overflow-hidden ${
                isSelected
                  ? "bg-gradient-to-r from-[#bf953f] via-[#fcf6ba] to-[#aa771c] text-neutral-950 font-black shadow-[0_4px_15px_rgba(212,175,55,0.3)] hover:scale-105 active:scale-95"
                  : "bg-white/5 text-gray-300 hover:text-white hover:bg-white/10 border border-white/5 hover:border-white/10"
              }`}
              id={`category-tab-${category.replace(/[^a-zA-Z0-9]/g, "-")}`}
            >
              <span className={isSelected ? "text-neutral-900" : "text-[#ebd390]"}>
                {categoryIcons[category]}
              </span>
              <span className="tracking-wide">{category}</span>
            </button>
          );
        })}
      </div>

      {/* Main Shelves Layout */}
      {filteredProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 px-4 bg-gradient-to-b from-[#111115] to-[#09090b] rounded-2xl border border-[#ebd390]/10 shadow-2xl text-center max-w-lg mx-auto">
          <ShieldAlert className="h-10 w-10 text-amber-500 mb-4 opacity-80" />
          <p className="text-sm font-bold text-[#ebd390] mb-1">No matching specifications found</p>
          <p className="text-xs text-gray-400 max-w-xs">We encountered no matched products for your search query. Try searching another category or model name.</p>
        </div>
      ) : (
        <div className="space-y-10">
          
          {/* If looking at a specific category or searching, display direct flat grid */}
          {selectedCategory !== "All" || searchQuery ? (
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#ebd390]" />
                  Displaying {selectedCategory} ({filteredProducts.length} premium entries found)
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-6" id="compact-grid">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} onSelect={onSelectPhone} />
                ))}
              </div>
            </div>
          ) : (
            // If viewing ALL, show boutique department shelves mimicking premium marketplace layout
            categoriesList.map((catKey) => {
              const catProducts = filteredProducts.filter(p => p.category === catKey);
              if (catProducts.length === 0) return null;
              
              return (
                <div key={catKey} className="bg-gradient-to-b from-[#101014] to-[#0b0b0e] p-6 rounded-2xl border border-[#ebd390]/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] space-y-5" id={`shelf-${catKey.replace(/[^a-zA-Z0-9]/g, "-")}`}>
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <h3 className="text-md font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-200 flex items-center gap-2.5 font-serif">
                      <span className="bg-[#ebd390]/10 p-2 rounded-lg text-[#ebd390] shrink-0 border border-[#ebd390]/15">{categoryIcons[catKey]}</span>
                      Exquisite Deals in {catKey}
                    </h3>
                    <button 
                      onClick={() => setSelectedCategory(catKey)}
                      className="text-xs text-[#ebd390] hover:text-white font-extrabold uppercase tracking-wider flex items-center gap-1.5 transition-all group cursor-pointer"
                    >
                      Explore All 
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-6">
                    {catProducts.slice(0, 4).map((product) => (
                      <ProductCard key={product.id} product={product} onSelect={onSelectPhone} />
                    ))}
                  </div>
                </div>
              );
            })
          )}
          
        </div>
      )}
    </div>
  );
}

/* COMPACT PRODUCT CARD SUB-COMPONENT (ULTRA PRESTIGE BOUTIQUE LUXURY) */
function ProductCard({ product, onSelect }: { product: Phone; onSelect: (id: string) => void; key?: string }) {
  const savingsPercent = 18;
  const originalPrice = Math.floor(product.price * (1 + savingsPercent / 100));
  const isBestSeller = product.score && product.score >= 90;

  return (
    <article
      className="bg-[#121218] rounded-2xl border border-[#ebd390]/10 overflow-hidden hover:border-[#ebd390]/40 transition-all duration-300 flex flex-col justify-between group relative shadow-xl hover:shadow-[0_12px_24px_rgba(0,0,0,0.5)]"
      id={`product-card-${product.id}`}
    >
      {/* 1. Best Seller / Deal Gold Flag Accent */}
      {isBestSeller && (
        <span className="absolute top-3.5 left-0 bg-gradient-to-r from-[#aa771c] to-[#bf953f] text-neutral-950 text-[8.5px] font-black px-2.5 py-0.5 rounded-r-md uppercase tracking-widest z-10 shadow-md">
          Best Seller
        </span>
      )}

      {/* 2. Brand badge on top-right */}
      <span className="absolute top-3 right-3 text-[8.5px] text-[#ebd390]/50 font-bold uppercase tracking-wider font-mono">
        {product.brand}
      </span>

      {/* 3. Top Image panel with interactive zoom */}
      <div 
        onClick={() => onSelect(product.id)}
        className="p-6 flex justify-center items-center h-48 bg-[#171720]/45 hover:bg-[#1c1c28]/45 cursor-pointer relative transition-all duration-300"
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-36 object-contain group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121218] via-transparent to-transparent opacity-80" />
      </div>

      {/* 4. Product Info Block */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4 border-t border-[#ebd390]/5">
        
        <div className="space-y-2">
          {/* Star ratings and certification icon */}
          <div className="flex items-center justify-between gap-1">
            <div className="flex items-center gap-1" title={`${product.rating} over 5`}>
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
              <span className="text-xs font-bold text-gray-200">{product.rating}</span>
              <span className="text-[10px] text-gray-400">({product.reviewsCount || 105})</span>
            </div>
            <div className="flex items-center gap-1 bg-[#ebd390]/5 px-2 py-0.5 rounded border border-[#ebd390]/10 text-[#ebd390] text-[8.5px] font-mono uppercase tracking-widest">
              <Award className="h-2.5 w-2.5" /> Checked
            </div>
          </div>

          {/* Title - Soft golden hover highlight */}
          <h4 
            onClick={() => onSelect(product.id)}
            className="text-xs sm:text-sm font-semibold text-gray-100 hover:text-[#ebd390] cursor-pointer line-clamp-2 leading-relaxed transition-colors tracking-wide h-10"
            title={product.name}
          >
            {product.name}
          </h4>

          {/* Amazon Classic Price Structure */}
          <div className="space-y-0.5 pt-1">
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="text-sm font-bold text-red-400">-{savingsPercent}%</span>
              <span className="text-md sm:text-lg font-bold text-gray-200">
                {formatLocalPrice(product.price)}
              </span>
            </div>
            
            <div className="text-[11px] text-gray-500 font-medium">
              M.R.P: <span className="line-through">{formatLocalPrice(originalPrice)}</span>
            </div>
          </div>

          {/* Golden Prime delivery indicator */}
          <div className="flex items-center gap-1.5 pt-0.5 select-none">
            <span className="text-[8.5px] font-black italic bg-[#ebd390]/10 border border-[#ebd390]/25 text-[#ebd390] rounded px-1.5 py-[1px] leading-tight flex items-center gap-0.5">
              <Check className="h-2.5 w-2.5 stroke-[3.5]" /> prime
            </span>
            <span className="text-[10px] text-gray-400 font-semibold leading-none">
              FREE delivery tomorrow
            </span>
          </div>
        </div>

        {/* Action Buttons Suite */}
        <div className="space-y-2 pt-2 border-t border-white/5">
          
          {/* BUTTON 1: Tech specifications / details (Luxurious Transparent Gold Button) */}
          <button
            onClick={() => onSelect(product.id)}
            className="w-full flex items-center justify-center gap-1.5 bg-white/5 hover:bg-[#ebd390]/10 border border-[#ebd390]/20 hover:border-[#ebd390]/50 text-[#ebd390] hover:text-white text-[10px] font-bold uppercase tracking-wider py-2 px-3 rounded-full shadow-sm cursor-pointer transition-all duration-300"
          >
            <Info className="h-3 w-3" />
            Specifications & Details
          </button>

          {/* BUTTON 2: External retail bridge (Exquisite Gold Gradient Button) */}
          <a
            href={product.amazonUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="w-full bg-gradient-to-r from-[#bf953f] via-[#fcf6ba] to-[#aa771c] hover:brightness-110 text-neutral-950 text-[10px] font-black uppercase tracking-widest py-2 px-3 rounded-full shadow-[0_4px_10px_rgba(212,175,55,0.15)] text-center block transition-all active:scale-[0.98] select-none cursor-pointer"
            title="Check Price on Amazon Store"
          >
            <span className="flex items-center justify-center gap-1.5">
              Buy on Amazon
              <ExternalLink className="h-3 w-3 shrink-0" />
            </span>
          </a>

        </div>

      </div>
    </article>
  );
}

