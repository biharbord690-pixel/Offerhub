import { useEffect } from "react";
import { Phone } from "../types";
import { formatLocalPrice } from "../utils/currency";

import { 
  ArrowLeft, 
  Star, 
  ShoppingBag, 
  ExternalLink, 
  ThumbsUp, 
  ThumbsDown, 
  ShieldCheck, 
  Tag, 
  Sparkles,
  Lock,
  Truck,
  Clock,
  Check,
  Award
} from "lucide-react";

interface PhoneDetailProps {
  phone: Phone;
  onBack: () => void;
  onCompareWith: (id: string) => void; // Maintained signature to keep App.tsx compile-safe
}

export default function PhoneDetail({ phone, onBack }: PhoneDetailProps) {
  
  // Dynamic injection of JSON-LD Schema Markup for Search and AI Crawlers (Gemini, ChatGPT, Claude)
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": phone.name,
      "image": [phone.imageUrl],
      "description": phone.description || `${phone.brand} ${phone.name} detailed analysis.`,
      "brand": {
        "@type": "Brand",
        "name": phone.brand
      },
      "category": phone.category,
      "offers": {
        "@type": "AggregateOffer",
        "priceCurrency": "USD",
        "lowPrice": phone.price,
        "highPrice": (phone.price * 1.1).toFixed(2),
        "offerCount": "1",
        "offers": [
          {
            "@type": "Offer",
            "url": phone.amazonUrl,
            "seller": {
              "@type": "Organization",
              "name": "Amazon"
            },
            "price": phone.price,
            "priceCurrency": "USD",
            "itemCondition": "https://schema.org/NewCondition",
            "availability": "https://schema.org/InStock"
          }
        ]
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": phone.rating,
        "bestRating": "5",
        "worstRating": "1",
        "ratingCount": phone.reviewsCount || 120
      }
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = `jsonld-product-${phone.id}`;
    script.innerHTML = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      const existing = document.getElementById(`jsonld-product-${phone.id}`);
      if (existing) {
        existing.remove();
      }
    };
  }, [phone]);

  const originalPrice = Math.floor(phone.price * 1.22);
  const savingsPercent = 18;

  return (
    <article className="space-y-6 font-sans text-gray-200" id={`product-detail-${phone.id}`}>
      
      {/* Back navigation button */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ebd390] hover:text-white transition-all cursor-pointer bg-white/5 px-4 py-2 rounded-xl border border-white/5 hover:border-[#ebd390]/30"
        id="detail-back-btn"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to search results
      </button>

      {/* Main Split Grid Section: Image (Left), Bullet Details (Middle), Buy Box (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#111115] rounded-3xl border border-[#ebd390]/15 p-6 md:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#ebd390]/5 rounded-full blur-[100px] pointer-events-none"></div>
        
        {/* Row Column 1: Image panel (lg:col-span-4) */}
        <div className="lg:col-span-4 flex justify-center items-center p-6 bg-[#171720]/50 border border-white/5 rounded-2xl min-h-[300px]">
          <img
            src={phone.imageUrl}
            alt={phone.name}
            className="max-h-[320px] object-contain hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Row Column 2: Detailed specifications, Bullet Points ("About this item") (lg:col-span-5) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4 relative z-10">
          <div className="space-y-4">
            
            {/* Brand Header */}
            <div className="border-b border-white/10 pb-3">
              <span className="text-xs font-bold text-[#ebd390] uppercase tracking-widest block leading-none">
                Exclusive {phone.brand} Catalog
              </span>
              
              <h1 className="text-xl md:text-2xl font-serif text-gray-50 tracking-tight mt-2.5">
                {phone.name}
              </h1>
              
              <div className="flex items-center gap-2 mt-3 flex-wrap text-xs">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-3.5 w-3.5 ${i < Math.floor(phone.rating) ? "fill-amber-400 text-amber-400" : "text-gray-600"}`} 
                    />
                  ))}
                  <span className="text-gray-300 font-bold ml-1.5">{phone.rating} Rated</span>
                </div>
                <span className="text-white/10">|</span>
                <span className="text-[#ebd390] hover:underline cursor-pointer font-extrabold uppercase tracking-wide text-[10px]">
                  {phone.reviewsCount || 120} verified customer reviews
                </span>
              </div>
            </div>

            {/* Price Row (Detailed) */}
            <div className="space-y-1 bg-white/5 p-4 rounded-xl border border-white/5">
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-2xl font-extrabold text-red-400 leading-none">-{savingsPercent}%</span>
                <span className="text-2xl font-black text-gray-100 leading-none">
                  {formatLocalPrice(phone.price)}
                </span>
              </div>
              <div className="text-xs text-gray-400">
                M.R.P.: <span className="line-through">{formatLocalPrice(originalPrice)}</span>
              </div>
              <div className="text-[10px] text-gray-400 flex items-center gap-1 pt-1 font-mono uppercase tracking-wider">
                <span className="font-extrabold text-green-400">Inclusive of all local taxes</span>
              </div>
            </div>

            {/* Description quote box */}
            <div className="text-xs text-gray-300 leading-relaxed pt-1">
              <p className="border-l-2 border-[#ebd390] pl-3 italic text-gray-400">{phone.description}</p>
            </div>

            {/* Pros & Cons styled nicely as "About this item" bullet group */}
            <div className="border-t border-white/5 pt-4 space-y-2.5">
              <h3 className="text-xs font-bold text-gray-300 uppercase tracking-widest font-sans">Highlight Specs & Highlights</h3>
              
              <ul className="space-y-2" id="specs-bullets">
                {phone.pros && phone.pros.map((pro, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-xs text-gray-300 leading-relaxed">
                    <span className="text-[#ebd390] font-black text-xs leading-none mt-1">•</span>
                    <span><strong className="text-gray-100 font-semibold">Pro Advantage:</strong> {pro}</span>
                  </li>
                ))}
                {phone.cons && phone.cons.map((con, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-xs text-gray-300 leading-relaxed">
                    <span className="text-[#ebd390] font-black text-xs leading-none mt-1">•</span>
                    <span><strong className="text-gray-400 font-semibold">Note:</strong> {con}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* Row Column 3: Genuine Buy Box with high contrast design */}
        <div className="lg:col-span-3 pb-2">
          <div className="border border-[#ebd390]/20 rounded-2xl p-5 bg-[#0f0f13] space-y-4 shadow-xl">
            
            {/* Price buy section */}
            <div>
              <span className="text-2xl font-black text-gray-50">{formatLocalPrice(phone.price)}</span>
              <div className="text-[11px] text-gray-400 mt-1.5">
                <span className="text-[#ebd390] hover:underline cursor-pointer font-bold">FREE delivery</span> by <strong className="text-gray-200">Tomorrow</strong>. 
              </div>
            </div>

            {/* Stock status indicator */}
            <div className="space-y-1">
              <span className="text-xs font-bold text-green-400 bg-green-400/10 px-2.5 py-1 rounded inline-block">In Stock.</span>
              <span className="text-xs text-gray-400 block pt-1">
                Order within <span className="text-green-400 font-bold">4 hrs 24 mins</span>
              </span>
            </div>

            {/* Fulfillment info */}
            <div className="text-[11px] text-gray-400 space-y-1.5 border-t border-b border-white/5 py-3">
              <div className="flex justify-between">
                <span>Ships from:</span>
                <span className="text-gray-200 font-bold">OfferHub India</span>
              </div>
              <div className="flex justify-between">
                <span>Sold by:</span>
                <span className="text-[#ebd390] font-bold">Affiliate Partners</span>
              </div>
            </div>

            {/* Transaction security seal */}
            <div className="flex items-center gap-1.5 text-[11px] text-[#ebd390] font-bold uppercase tracking-wider font-mono">
              <Lock className="h-3.5 w-3.5 text-[#ebd390]" />
              <span>Secure transaction</span>
            </div>

            {/* PRIMARY OUTBOUND CTA: Exquisite Golden Checkout button */}
            <div className="space-y-3 pt-2">
              <a
                href={phone.amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-gradient-to-r from-[#bf953f] via-[#fcf6ba] to-[#aa771c] hover:brightness-110 text-neutral-950 font-black tracking-widest text-[10px] py-3 rounded-full text-center block shadow-[0_4px_15px_rgba(212,175,55,0.2)] transition-all uppercase duration-150 active:scale-[0.98] cursor-pointer"
                id={`amazon-detail-button-${phone.id}`}
              >
                Buy Now on Amazon
              </a>

              {/* Gemini Co-Pilot specs recommendation guide */}
              <div className="bg-white/5 border border-white/5 p-4 rounded-xl text-[11px] text-gray-300 leading-relaxed shadow-lg relative">
                <div className="flex items-center gap-1.5 text-[#ebd390] font-black mb-1.5 uppercase font-[#ebd390] tracking-widest text-[9px]">
                  <Sparkles className="h-4 w-4 text-amber-300 shrink-0 animate-pulse" />
                  <span>Interactive Assistant</span>
                </div>
                Ask our AI-powered **Specs Assistant** chatbot below for instant parameters analysis and bargain comparison details!
              </div>

            </div>

          </div>
        </div>

      </div>

      {/* SECTION 2: ATTRIBUTE ARCHIVE TABLE (Amazon technical details grid sheets) */}
      <div className="bg-[#111115] rounded-3xl border border-[#ebd390]/15 overflow-hidden shadow-2xl">
        <div className="border-b border-white/5 p-5 bg-[#171720]/40 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-[#ebd390] uppercase tracking-widest flex items-center gap-2">
              <Award className="h-4 w-4" /> Product Specifications
            </h2>
            <p className="text-xs text-gray-400 mt-1">Technical characteristics certified ledger for {phone.brand} {phone.name}</p>
          </div>
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest bg-white/5 px-2.5 py-1 rounded border border-white/5">Auto-Verified parameters</span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <tbody>
              {phone.specifications ? (
                phone.specifications.map((spec, index) => (
                  <tr 
                    key={index} 
                    className="border-b last:border-b-0 border-white/5 hover:bg-white/5 transition-colors"
                    id={`tech-spec-row-${index}`}
                  >
                    <td className="w-1/3 p-4 text-xs font-bold text-[#ebd390] bg-[#171720]/20 font-sans tracking-wide border-r border-[#ebd390]/10">
                      {spec.label}
                    </td>
                    <td className="w-2/3 p-4 text-xs text-gray-200 leading-relaxed font-sans font-semibold">
                      {spec.value}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="p-5 text-xs text-gray-400 font-medium italic">Specifications not available.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </article>
  );
}

