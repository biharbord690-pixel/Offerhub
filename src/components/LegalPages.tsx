import { useState, FormEvent } from "react";
import { Mail, Check, AlertTriangle, ShieldCheck, MailOpen, Compass, Scale, Sparkles } from "lucide-react";

interface ContactFormProps {
  onSendMessage: (data: { name: string; email: string; message: string }) => Promise<boolean>;
}

export function ContactPage({ onSendMessage }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setStatus("submitting");
    const success = await onSendMessage({ name, email, message });
    if (success) {
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } else {
      setStatus("error");
    }
  };

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8" id="contact-page">
      {/* Contact Form Link */}
      <div className="md:col-span-7 space-y-6">
        <div className="border-b border-[#ebd390]/15 pb-4">
          <h1 className="text-xl font-serif text-white tracking-wide flex items-center gap-2.5 uppercase font-bold">
            <MailOpen className="h-5 w-5 text-[#ebd390]" />
            SPECIFICATIONS INQUIRY DUCHESS
          </h1>
          <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">
            Have an inquiry, feedback, or a verified product details update request? Initiate a formal correspondence.
          </p>
        </div>

        <div className="bg-[#111114] rounded-3xl border border-[#ebd390]/15 p-6 md:p-8 shadow-[0_15px_35px_rgba(0,0,0,0.5)]">
          {status === "success" ? (
            <div className="text-center py-10 space-y-4">
              <div className="mx-auto w-12 h-12 bg-[#ebd390]/10 text-[#ebd390] rounded-full border border-[#ebd390]/30 flex items-center justify-center">
                <Check className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-white font-bold text-lg">Correspondence Dispatched</h3>
              <p className="text-xs text-gray-400 max-w-xs mx-auto">
                Our support team will evaluate your specifications query and follow up through standard protocols shortly.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="mt-6 bg-gradient-to-r from-[#d4af37] to-amber-500 hover:from-amber-400 hover:to-amber-600 text-black font-extrabold text-[10px] py-2 px-5 rounded-lg uppercase tracking-wider cursor-pointer font-mono"
              >
                Send Another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-extrabold text-[#ebd390] uppercase tracking-widest block mb-2 font-mono">Your Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter elegant name"
                    className="w-full bg-[#18181c] border border-[#ebd390]/15 rounded-xl py-2.5 px-4 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#ebd390] focus:border-[#ebd390]"
                    id="contact-form-name"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-extrabold text-[#ebd390] uppercase tracking-widest block mb-2 font-mono">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@premium.com"
                    className="w-full bg-[#18181c] border border-[#ebd390]/15 rounded-xl py-2.5 px-4 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#ebd390] focus:border-[#ebd390]"
                    id="contact-form-email"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-extrabold text-[#ebd390] uppercase tracking-widest block mb-2 font-mono">Suggestion Details</label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about product spec corrections, premium audits, or brand relationships..."
                  className="w-full bg-[#18181c] border border-[#ebd390]/15 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#ebd390] focus:border-[#ebd390]"
                  id="contact-form-message"
                ></textarea>
              </div>

              {status === "error" && (
                <div className="flex items-center gap-2 p-3 bg-red-950/20 border border-red-500/20 rounded-xl text-xs text-red-400">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  Dispatched error occurred. Please verify connectivity.
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className={`w-full py-3.5 px-5 rounded-xl font-extrabold text-[10px] tracking-widest uppercase transition-all duration-300 ${
                  status === "submitting"
                    ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                    : "bg-gradient-to-r from-[#d4af37] to-amber-500 hover:from-amber-400 hover:to-amber-600 text-black shadow-md cursor-pointer"
                }`}
                id="contact-form-submit-btn"
              >
                {status === "submitting" ? "Dispatching Query..." : "Dispatch Message"}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Support Details Column */}
      <div className="md:col-span-5 space-y-6">
        <div className="bg-gradient-to-b from-[#111115] to-[#0c0c0e] border border-[#ebd390]/15 text-[#f1f1f3] rounded-3xl p-6 md:p-8 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-[10px] font-extrabold text-[#ebd390] tracking-widest uppercase font-mono">
            <Sparkles className="h-4 w-4" />
            DIRECT ASSISTANCE
          </div>
          <p className="text-xs text-gray-300 leading-relaxed font-light">
            If you need direct assistance regarding product listings, luxury catalog partnerships, or spec disputes, please email our support address.
          </p>
          <div className="pt-4 border-t border-[#ebd390]/10 whitespace-normal">
            <span className="text-[9px] uppercase font-bold text-gray-400 tracking-wider block font-mono">Official Support Address</span>
            <a href="mailto:abhinavkr256@gmail.com" className="font-mono text-xs leading-tight font-extrabold text-[#ebd390] hover:underline block break-all pt-1">
              abhinavkr256@gmail.com
            </a>
          </div>
        </div>

        <div className="bg-[#111114] border border-[#ebd390]/15 rounded-3xl p-6 shadow-sm space-y-4">
          <h4 className="font-mono text-[10px] text-[#ebd390] font-extrabold uppercase tracking-widest">Prestige Categories Checked</h4>
          <p className="text-xs text-gray-400 leading-relaxed">
            Our curators routinely monitor absolute specifications guidelines:
          </p>
          <ul className="text-xs text-gray-300 space-y-2.5 font-medium">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ebd390]"></span>
              Mobiles & Premium Accessories
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ebd390]"></span>
              Professional Laptops & Electronics
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ebd390]"></span>
              High-Friction Footwear & Custom Leather
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ebd390]"></span>
              Bespoke Apparel & High Fashion
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ebd390]"></span>
              Smart Culinary Devices & Hardware
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6" id="about-page">
      <div className="border-b border-[#ebd390]/15 pb-4">
        <h1 className="text-xl font-serif text-white tracking-wide flex items-center gap-2.5 uppercase font-bold">
          <Compass className="h-5 w-5 text-[#ebd390]" />
          About OfferHub 비교
        </h1>
        <p className="text-xs text-gray-450 mt-1.5 leading-relaxed">
          Our creed, design objective, and commitment to precision benchmarks.
        </p>
      </div>

      <div className="bg-[#111114] rounded-3xl border border-[#ebd390]/15 p-8 space-y-5 text-xs text-gray-300 leading-relaxed shadow-xl">
        <p>
          Welcome to <strong className="text-[#ebd390]">OfferHub</strong>, your primary authority in technical specification analysis, hardware performance ratios, and smart shopping audits. Our objective is to simplify complex hardware parameters, giving customers verified facts before they invest in any technology.
        </p>
        <p>
          OfferHub operates as a purely metrics-driven premium indices platform. We coordinate dimensions, screens, processors, hardware components, and material traits to ensure standard and high-fidelity specifications.
        </p>
        <p>
          We coordinate dynamic retail price specifications directly with international checkout avenues like <strong>Amazon</strong> to enable streamlined checkouts on Amazon immediately. This keeps specifications extremely clear and transparent.
        </p>
      </div>
    </div>
  );
}

export function PrivacyDisclaimerPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6" id="privacy-page">
      <div className="border-b border-[#ebd390]/15 pb-4">
        <h1 className="text-xl font-serif text-white tracking-wide flex items-center gap-2.5 uppercase font-bold">
          <Scale className="h-5 w-5 text-[#ebd390]" />
          Disclaimer & Privacy Disclosures
        </h1>
        <p className="text-xs text-gray-450 mt-1.5 leading-relaxed">
          Full compliance with consumer laws, strict transparency guidelines, and the Amazon Services Associates framework.
        </p>
      </div>

      <div className="bg-[#111114] rounded-3xl border border-[#ebd390]/15 p-8 space-y-6 text-xs text-gray-300 leading-relaxed shadow-xl">
        
        {/* Amazon Associate compliance */}
        <section className="space-y-2.5">
          <h2 className="text-xs font-mono font-extrabold text-[#ebd390] flex items-center gap-2 uppercase tracking-wide">
            <ShieldCheck className="h-4.5 w-4.5 text-[#ebd390]" />
            1. Amazon Associates Program Disclosure
          </h2>
          <p className="text-gray-300">
            OfferHub is a proud participant in high-caliber global systems, principally the index of <strong>Amazon Associates Program</strong>. 
          </p>
          <p className="text-gray-300">
            Throughout our technical databases, specification lists, and individual card screens, our system renders refined luxury checkout connections (e.g. <em>"Check on Amazon"</em>). If a visitor follows these customized URLs and secures a verified purchase with Amazon within the cookies lifespan window, our platform receives a small percentage reward from the partner merchant. 
          </p>
          <p className="text-amber-300 font-bold font-mono">
            CRITICAL NOTE: This referral payout is disbursed exclusively by the partner merchant. It incurs absolutely zero premium inflation or secondary billing fees onto you.
          </p>
        </section>

        {/* Dynamic Cookie storage disclosures */}
        <section className="space-y-2.5 border-t border-[#ebd390]/10 pt-5">
          <h2 className="text-xs font-mono font-extrabold text-[#ebd390] flex items-center gap-2 uppercase tracking-wide">
            <Mail className="h-4.5 w-4.5 text-[#ebd390]" />
            2. Cookies and Data Analytics
          </h2>
          <p className="text-gray-300">
            To coordinate specification retention values and compile navigation data, we leverage local micro-cache directories (localStorage) as well as secure browser cookies. 
          </p>
          <p className="text-gray-300">
            When clicking our outbound Amazon tags, the browser applies standard referrals logic so that the host can recognize our platform as the technical source of the introduction. This keeps your specification session secure and preserves privacy attributes perfectly.
          </p>
        </section>

        <section className="space-y-2.5 border-t border-[#ebd390]/10 pt-5">
          <h2 className="text-xs font-mono font-extrabold text-[#ebd390] flex items-center gap-2 uppercase tracking-wide">
            <Scale className="h-4.5 w-4.5 text-[#ebd390]" />
            3. Transparency & Non-Sponsored Standards
          </h2>
          <p className="text-gray-300">
            Although we partner with Amazon checkout routes to ensure valid and streamlined specifications purchasing, our metrics scores and product analyses are wholly objective, computer-indexed, and standardized. We never alter features in exchange for seller sponsorship.
          </p>
        </section>

      </div>
    </div>
  );
}
