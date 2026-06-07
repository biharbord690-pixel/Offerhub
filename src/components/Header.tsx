import { Search, Menu, X, Landmark, FileText, MapPin, User, ChevronDown, Award, Sparkles } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string, params?: any) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory?: string;
  onCategoryChange?: (category: string) => void;
}

export default function Header({ 
  currentView, 
  onNavigate, 
  searchQuery, 
  onSearchChange,
  selectedCategory,
  onCategoryChange
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Nav categories matching premium sub-bar links
  const navItems = [
    { label: "Mobiles", view: "home" },
    { label: "Electronics", view: "home" },
    { label: "Clothing", view: "home" },
    { label: "Footwear", view: "home" },
    { label: "Home & Kitchen", view: "home" },
    { label: "Specs Inquiry", view: "contact" },
    { label: "About Us", view: "about" },
    { label: "Privacy Policies", view: "privacy" }
  ];

  return (
    <header className="sticky top-0 z-50 flex flex-col font-sans select-none shadow-2xl">
      
      {/* SECTION 1: BLACK OBSIDIAN & GOLD GILDED BAR */}
      <div className="bg-[#0b0b0e] text-white py-2.5 px-4 border-b border-[#ebd390]/15 shadow-xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 h-14">
          
          {/* Logo with Metallic Golden Gradient and Custom Glow */}
          <div 
            onClick={() => onNavigate("home")} 
            className="flex flex-col cursor-pointer shrink-0 py-1.5 px-3 rounded-xl border border-transparent hover:border-[#ebd390]/30 hover:bg-white/5 transition-all duration-300 group"
            id="logo-brand"
          >
            <div className="flex items-baseline leading-none">
              <span className="text-xl font-bold tracking-tight text-gray-100 uppercase font-sans">
                offer<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#bf953f] via-[#fcf6ba] to-[#aa771c] font-black italic">hub</span>
              </span>
              <span className="text-[10px] text-[#ebd390] font-black tracking-widest uppercase ml-1 block">
                .in
              </span>
            </div>
            {/* Custom Golden Signature Smile Under Logo */}
            <div className="h-1.5 w-full relative -mt-0.5 overflow-hidden">
              <div className="absolute left-1 right-2 h-8 border-b-[2px] border-gradient border-[#ebd390] rounded-b-full shadow-[0_1px_5px_rgba(212,175,55,0.4)]"></div>
              {/* Little smile arrow head */}
              <div className="absolute right-0.5 bottom-[-1px] w-0 h-0 border-t-[3.5px] border-t-transparent border-l-[6.5px] border-l-[#ebd390] border-b-[3.5px] border-b-transparent transform rotate-[15deg]"></div>
            </div>
          </div>

          {/* Delivery Location Widget - Gilded Icon */}
          <div className="hidden lg:flex items-center gap-2 cursor-pointer py-1.5 px-3 rounded-xl border border-transparent hover:border-[#ebd390]/25 hover:bg-white/5 transition-all">
            <MapPin className="h-4 w-4 text-[#ebd390] shrink-0" />
            <div className="flex flex-col text-left">
              <span className="text-[10px] text-gray-400 uppercase tracking-wider leading-none font-mono">Deliver to</span>
              <span className="text-xs font-bold leading-none mt-1 text-gray-200">India</span>
            </div>
          </div>

          {/* Large Consolidated Premium Rounded Search Bar */}
          <div className="flex-1 max-w-2xl hidden md:flex items-stretch h-11 shadow-inner rounded-full overflow-hidden bg-white/5 border border-white/10 focus-within:border-[#ebd390]/60 focus-within:ring-2 focus-within:ring-[#ebd390]/20 transition-all duration-300">
            {/* Department Label Pre-filter */}
            <div className="bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white px-4 flex items-center gap-1.5 text-xs cursor-pointer border-r border-white/10 transition-colors font-semibold">
              <Sparkles className="h-3.5 w-3.5 text-[#ebd390]" />
              <span>Catalog Index</span>
              <ChevronDown className="h-3 w-3 text-[#ebd390]" />
            </div>

            {/* Input field */}
            <div className="flex-1 relative flex items-center">
              <input
                type="text"
                placeholder="Search smartphone specs, clothing, footwear and premium appliances..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onClick={() => {
                  if (currentView !== "home") onNavigate("home");
                }}
                className="w-full h-full bg-transparent text-white placeholder-gray-400 font-medium px-4 text-xs focus:outline-none focus:ring-0 focus:border-transparent"
                id="global-search-desktop"
              />
              {searchQuery && (
                <button 
                  onClick={() => onSearchChange("")}
                  className="absolute right-3 text-gray-400 hover:text-white font-black uppercase text-[9px] tracking-widest cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Luxurious Golden Gradient Search Trigger button */}
            <button 
              onClick={() => {
                if (currentView !== "home") onNavigate("home");
              }}
              className="bg-gradient-to-r from-[#bf953f] via-[#fcf6ba] to-[#aa771c] hover:brightness-110 text-[#0f1111] w-14 flex items-center justify-center transition-all cursor-pointer border-none scale-100 hover:scale-102 active:scale-95"
              title="Search Directory"
            >
              <Search className="h-4.5 w-4.5 text-neutral-900 stroke-[3]" />
            </button>
          </div>

          {/* Right Action Units: Spec inquiry, returns, about */}
          <div className="flex items-center gap-1.5">
            
            {/* Indian Flag Decor Link */}
            <div className="hidden lg:flex items-center gap-1 cursor-pointer py-1.5 px-2.5 rounded-lg text-xs font-bold hover:bg-white/5">
              <span className="text-[13px] leading-none">🇮🇳</span>
              <span className="text-gray-300">IND</span>
              <ChevronDown className="h-3 w-3 text-[#ebd390]/70" />
            </div>

            {/* Returns & Specs Inquiry Button */}
            <div 
              onClick={() => onNavigate("contact")}
              className="hidden sm:flex flex-col text-left cursor-pointer py-1.5 px-3 rounded-xl border border-transparent hover:border-[#ebd390]/25 hover:bg-white/5 transition-all"
            >
              <span className="text-[9px] text-gray-400 font-mono uppercase tracking-wider leading-none">Verify Specs</span>
              <span className="text-xs font-bold leading-none mt-1 text-gray-200">Self Inquiry</span>
            </div>

            {/* Spec Index Quick Back Nav */}
            <div 
              onClick={() => {
                if (onCategoryChange) onCategoryChange("All");
                onNavigate("home");
              }}
              className="flex items-center gap-1.5 cursor-pointer py-1.5 px-3.5 rounded-xl border border-[#ebd390]/20 hover:border-[#ebd390]/50 bg-[#ebd390]/5 text-[#ebd390] font-black tracking-widest text-[10px] uppercase transition-all duration-300"
            >
              <Award className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">Verified List</span>
            </div>

          </div>

          {/* Mobile Hamburg Toggle */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1.5 px-2.5 border border-[#ebd390]/20 rounded-xl text-[#ebd390] hover:text-white hover:bg-white/5 transition-all"
              id="mobile-menu-toggle"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* SECTION 2: SUB-HEADER CATEGORY BAR (Deep Slate Navy #101014) */}
      <div className="bg-[#101014] text-white flex items-center px-4 h-10 overflow-x-auto whitespace-nowrap scrollbar-none border-b border-white/5 shadow-md">
        <div className="max-w-7xl mx-auto w-full flex items-center gap-5 text-xs font-semibold">
          
          {/* Main hamburger menu activator with gold bullet style */}
          <button 
            onClick={() => {
              if (onCategoryChange) {
                onCategoryChange("All");
              }
              onNavigate("home");
            }}
            className="flex items-center gap-1.5 py-1 px-2.5 rounded-lg bg-white/5 text-gray-200 hover:text-white transition-all text-xs border border-white/5 font-bold"
          >
            <Menu className="h-4 w-4 text-[#ebd390]" />
            Quick Catalogue
          </button>
          
          {/* Dynamic Category Navigation Links */}
          {navItems.map((item, idx) => (
            <button
              key={idx}
              onClick={() => {
                if (item.view === "home" && onCategoryChange) {
                  onCategoryChange(item.label);
                }
                onNavigate(item.view);
              }}
              className={`py-1.5 px-2.5 rounded-lg font-bold tracking-wide transition-all ${
                selectedCategory === item.label 
                  ? "text-[#ebd390] bg-[#ebd390]/10 font-bold" 
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {item.label}
            </button>
          ))}

          {/* Verification Promo Marker */}
          <span className="ml-auto text-xs font-extrabold text-[#ebd390] hidden lg:flex items-center gap-1.5 py-1 px-3 bg-[#ebd390]/5 rounded-lg border border-[#ebd390]/10">
            <Sparkles className="h-4 w-4 text-amber-300 shrink-0" />
            <span>100% Certified Direct specifications & MRP Check</span>
          </span>

        </div>
      </div>

      {/* Mobile Search input - only visible on small displays */}
      <div className="bg-[#0b0b0e] px-4 pb-3.5 pt-1 md:hidden select-none border-t border-white/5 flex gap-2 shadow-inner">
        <div className="relative flex-grow">
          <input
            type="text"
            placeholder="Search smartphones, specs, styles..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-400 rounded-xl py-3 pl-4 pr-10 text-[11px] focus:ring-1 focus:ring-[#ebd390]/50 focus:outline-none"
            id="global-search-mobile"
          />
          {searchQuery && (
            <button 
              onClick={() => onSearchChange("")} 
              className="absolute right-10 top-3 text-[11px] text-gray-400 hover:text-white font-bold"
            >
              ✕
            </button>
          )}
          <div className="absolute right-3.5 top-3">
            <Search className="h-4 w-4 text-[#ebd390]" />
          </div>
        </div>
      </div>

      {/* Mobile drawer / Menu dropdown list */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#101014] text-white px-4 py-4 border-t border-white/10 flex flex-col gap-2 shadow-2xl">
          <div className="text-[10px] font-extrabold text-[#ebd390] uppercase tracking-widest pb-1 border-b border-white/5 flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5" /> DEPARTMENTS INDEX
          </div>
          {navItems.map((item, idx) => (
            <button
              key={idx}
              onClick={() => {
                setIsMobileMenuOpen(false);
                if (item.view === "home" && onCategoryChange) {
                  onCategoryChange(item.label);
                }
                onNavigate(item.view);
              }}
              className="w-full flex items-center justify-between py-2.5 px-3 text-xs font-semibold text-left rounded-xl bg-white/5 text-gray-300 hover:text-white hover:bg-white/10 transition-all border border-transparent hover:border-white/5"
            >
              <span>{item.label}</span>
              <span className="text-[9px] text-[#ebd390] uppercase tracking-widest font-black">Inspect →</span>
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
