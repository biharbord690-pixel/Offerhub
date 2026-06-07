import { useState, useEffect } from "react";
import { Phone, ContactSubmission } from "./types";
import Header from "./components/Header";
import PhoneGrid from "./components/PhoneGrid";
import PhoneDetail from "./components/PhoneDetail";
import { ContactPage, AboutPage, PrivacyDisclaimerPage } from "./components/LegalPages";
import AdminPanel from "./components/AdminPanel";
import { ShieldCheck, Award, Sparkles } from "lucide-react";
import SupportChat from "./components/SupportChat";

// Firebase imports
import { collection, onSnapshot, doc, setDoc, deleteDoc } from "firebase/firestore";
import { signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged, User } from "firebase/auth";
import { db, auth, OperationType, handleFirestoreError } from "./utils/firebase";
import { DEFAULT_PRODUCTS } from "./data/defaultProducts";

export default function App() {
  // Client-Side Custom Browser-History Router States
  const [currentView, setCurrentView] = useState("home");
  const [activeId, setActiveId] = useState(""); // Holds specific phone ID for details
  const [comparisonIds, setComparisonIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  // System Catalog States
  const [phones, setPhones] = useState<Phone[]>([]);
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  // Administration Session States
  const [token, setToken] = useState<string | null>(localStorage.getItem("offerhub_admin_token"));

  // 1. Core Router: Parsing window locations
  const parseLocation = () => {
    const path = window.location.pathname;
    const hash = window.location.hash;
    
    // Reset search on transitions between views
    setSearchQuery("");

    if (path === "/" || path === "") {
      setCurrentView("home");
    } else if (path === "/about") {
      setCurrentView("about");
    } else if (path === "/contact") {
      setCurrentView("contact");
    } else if (path === "/privacy") {
      setCurrentView("privacy");
    } else if (path === "/compare") {
      setCurrentView("compare");
    } else if (path === "/admin") {
      // Security measure: Redirect anyone entering '/admin' back to homepage
      setCurrentView("home");
      window.history.replaceState(null, "", "/");
    } else if (path === "/internal-secure-console" || hash === "#admin-private-gate-2026") {
      // Secret Admin URL/hash gate purely for the authorized owner
      setCurrentView("admin");
    } else if (path.startsWith("/product/")) {
      const id = path.substring(9);
      setCurrentView("product");
      setActiveId(id);
    } else {
      setCurrentView("home");
    }
  };

  // Navigating Wrapper
  const handleNavigate = (view: string, params?: any) => {
    let targetPath = "/";
    if (view === "about") targetPath = "/about";
    else if (view === "contact") targetPath = "/contact";
    else if (view === "privacy") targetPath = "/privacy";
    else if (view === "compare") targetPath = "/compare";
    else if (view === "admin") targetPath = "/internal-secure-console"; // Secret unlisted routing path!
    else if (view === "product" && params?.id) targetPath = `/product/${params.id}`;

    window.history.pushState(null, "", targetPath);
    
    // Update active views
    setCurrentView(view);
    if (view === "product" && params?.id) {
      setActiveId(params.id);
    }
    if (view === "compare" && params?.ids) {
      setComparisonIds(params.ids);
    }

    // Scroll back to top smoothly
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Synchronized search state change and visual router reset
  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    if (query.trim() !== "") {
      setSelectedCategory("All"); // Reset categories to search globally across the store catalog!
      if (currentView !== "home") {
        handleNavigate("home"); // Direct user back to central home catalogue results page
      }
    }
  };

  // Initialization mounting and Firestore real-time synchronization
  useEffect(() => {
    // A. Listen to user session changes
    const unsubAuth = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        setToken(firebaseUser.uid);
        localStorage.setItem("offerhub_admin_token", firebaseUser.uid);
      } else {
        // Fallback or clear if session is invalid
        const savedToken = localStorage.getItem("offerhub_admin_token");
        if (savedToken && !savedToken.startsWith("firebase-")) {
          setToken(savedToken);
        } else {
          setToken(null);
        }
      }
    });

    // B. Real-Time Products Sync with Auto-seeding
    const phonesCollectionRef = collection(db, "phones");
    const unsubPhones = onSnapshot(phonesCollectionRef, async (snapshot) => {
      if (snapshot.empty) {
        console.log("Firestore collection empty. Performing catalog bootstrapping...");
        try {
          for (const item of DEFAULT_PRODUCTS) {
            await setDoc(doc(db, "phones", item.id), item);
          }
        } catch (e) {
          console.error("Auto-seeding products into Firestore failed:", e);
        }
      } else {
        const list: Phone[] = [];
        snapshot.forEach((docSnap) => {
          list.push({ id: docSnap.id, ...docSnap.data() } as Phone);
        });
        setPhones(list);
        setLoading(false);
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, "phones");
      setLoading(false);
    });

    // C. Listen to popstates for page routing
    parseLocation();
    window.addEventListener("popstate", parseLocation);

    return () => {
      unsubAuth();
      unsubPhones();
      window.removeEventListener("popstate", parseLocation);
    };
  }, []);

  // Sync visitor submissions when authenticated
  useEffect(() => {
    if (!token) {
      setContacts([]);
      return;
    }

    const contactsCollectionRef = collection(db, "contacts");
    const unsubContacts = onSnapshot(contactsCollectionRef, (snapshot) => {
      const list: ContactSubmission[] = [];
      snapshot.forEach((docSnap) => {
        list.push({ id: docSnap.id, ...docSnap.data() } as ContactSubmission);
      });
      list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      setContacts(list);
    }, (error) => {
      console.warn("Contacts read restricted for unauthorized users:", error.message);
    });

    return () => {
      unsubContacts();
    };
  }, [token]);

  // ========== FIREBASE / FIRESTORE CRUD ACTION HANDLERS ==========

  // Google Single Sign-On pop-up channel
  const handleGoogleLogin = async (): Promise<boolean> => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      return true;
    } catch (e) {
      console.error("Google Auth single sign-on failed:", e);
      return false;
    }
  };

  // Traditional key code sign in handler
  const handleAdminLogin = async (password: string): Promise<boolean> => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ username: "admin", password })
      });
      if (res.ok) {
        const data = await res.json();
        localStorage.setItem("offerhub_admin_token", data.token);
        setToken(data.token);
        return true;
      }
      return false;
    } catch (e) {
      console.error("Credentials database audit connection failed:", e);
      return false;
    }
  };

  // Invalidate any admin tokens and sign out of Firebase
  const handleAdminLogout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.error("Firebase Auth signout transaction failed:", e);
    }

    if (token && !token.startsWith("firebase-")) {
      await fetch("/api/auth/logout", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      }).catch(() => {});
    }

    localStorage.removeItem("offerhub_admin_token");
    setToken(null);
    setContacts([]);
    handleNavigate("home");
  };

  // Submit visitor contacts straight to Firestore (Immutable submissions)
  const handleSendMessage = async (payload: { name: string; email: string; message: string }): Promise<boolean> => {
    try {
      const contactId = "contact-" + Date.now() + "-" + Math.floor(Math.random() * 1000);
      const docRef = doc(db, "contacts", contactId);
      const submission: ContactSubmission = {
        id: contactId,
        name: payload.name,
        email: payload.email,
        message: payload.message,
        createdAt: new Date().toISOString()
      };
      await setDoc(docRef, submission);
      return true;
    } catch (e) {
      handleFirestoreError(e, OperationType.CREATE, "contacts");
      return false;
    }
  };

  // Create smartphone specs records directly into Firestore
  const handleCreatePhone = async (payload: any): Promise<boolean> => {
    try {
      const name = payload.name;
      const baseId = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      let uniqueId = baseId;
      let counter = 1;
      
      while (phones.some(p => p.id === uniqueId)) {
        uniqueId = `${baseId}-${counter}`;
        counter++;
      }

      const pPrice = parseFloat(payload.price) || 0;
      const pScore = parseInt(payload.score) || 85;
      const pRating = parseFloat(payload.rating) || 4.5;

      const newPhone: Phone = {
        id: uniqueId,
        name: payload.name,
        brand: payload.brand,
        category: payload.category || "Mobiles",
        description: payload.description || `${payload.brand} ${payload.name} premium choice.`,
        imageUrl: payload.imageUrl || "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=60",
        price: pPrice,
        amazonUrl: payload.amazonUrl || `https://www.amazon.in/s?k=${encodeURIComponent(payload.name)}&tag=abhinavkr-21`,
        flipkartUrl: payload.flipkartUrl || `https://www.flipkart.com/search?q=${encodeURIComponent(payload.name)}&utm_source=abhinavkr`,
        rating: pRating,
        reviewsCount: Math.floor(Math.random() * 120) + 10,
        specifications: [
          { label: "Display Specs", value: payload.display || "High Fidelity Display" },
          { label: "Processor Unit", value: payload.processor || "Octa-core Chipset" },
          { label: "RAM / System Memory", value: payload.ram || "12GB RAM" },
          { label: "Internal Storage", value: payload.storage || "256GB Storage" }
        ],
        pros: Array.isArray(payload.pros) ? payload.pros : ["Stellar performance", "Excellent screen brightness"],
        cons: Array.isArray(payload.cons) ? payload.cons : ["High price tag"],
        score: pScore,
        display: payload.display || "6.7-inch display",
        processor: payload.processor || "Octa-core modern chipset",
        ram: payload.ram || "12GB RAM",
        storage: payload.storage || "256GB Storage",
        rearCamera: payload.rearCamera || "50MP Triple Camera",
        frontCamera: payload.frontCamera || "12MP Front Camera",
        battery: payload.battery || "5000 mAh",
        os: payload.os || "Android OS"
      };

      const docRef = doc(db, "phones", uniqueId);
      await setDoc(docRef, newPhone);
      return true;
    } catch (e) {
      handleFirestoreError(e, OperationType.CREATE, "phones");
      return false;
    }
  };

  // Edit existing phone specs records inside Firestore
  const handleEditPhone = async (id: string, payload: any): Promise<boolean> => {
    try {
      const pPrice = parseFloat(payload.price) || 0;
      const pScore = parseInt(payload.score) || 85;
      const pRating = parseFloat(payload.rating) || 4.5;

      const updatedPhone: Partial<Phone> = {
        name: payload.name,
        brand: payload.brand,
        category: payload.category,
        description: payload.description,
        imageUrl: payload.imageUrl,
        price: pPrice,
        amazonUrl: payload.amazonUrl,
        flipkartUrl: payload.flipkartUrl,
        rating: pRating,
        score: pScore,
        display: payload.display,
        processor: payload.processor,
        ram: payload.ram,
        storage: payload.storage,
        rearCamera: payload.rearCamera,
        frontCamera: payload.frontCamera,
        battery: payload.battery,
        os: payload.os,
        pros: Array.isArray(payload.pros) ? payload.pros : [],
        cons: Array.isArray(payload.cons) ? payload.cons : [],
        specifications: [
          { label: "Display Specs", value: payload.display || "High Fidelity Display" },
          { label: "Processor Unit", value: payload.processor || "Octa-core Chipset" },
          { label: "RAM / System Memory", value: payload.ram || "12GB RAM" },
          { label: "Internal Storage", value: payload.storage || "256GB Storage" }
        ],
      };

      const docRef = doc(db, "phones", id);
      await setDoc(docRef, updatedPhone, { merge: true });
      return true;
    } catch (e) {
      handleFirestoreError(e, OperationType.UPDATE, `phones/${id}`);
      return false;
    }
  };

  // Delete phone record directly from Firestore
  const handleDeletePhone = async (id: string): Promise<boolean> => {
    try {
      const docRef = doc(db, "phones", id);
      await deleteDoc(docRef);
      return true;
    } catch (e) {
      handleFirestoreError(e, OperationType.DELETE, `phones/${id}`);
      return false;
    }
  };

  // Action: Add model to compare list from phone cards
  const handleCompareWith = (id: string) => {
    setComparisonIds((prev) => {
      if (prev.includes(id)) return prev;
      const updated = [...prev, id].slice(0, 3); // cap to 3
      handleNavigate("compare", { ids: updated });
      return updated;
    });
  };

  const handleRemoveCompareId = (id: string) => {
    setComparisonIds((prev) => {
      const updated = prev.filter(val => val !== id);
      return updated;
    });
  };

  const selectedPhoneObj = phones.find(p => p.id === activeId);

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f1f1f3] flex flex-col justify-between selection:bg-[#ebd390]/20 selection:text-[#ebd390]" id="app-viewport">
      
      {/* 1. Header Navigation Module */}
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {/* 2. Main Content Wrapper */}
      <div className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 gap-4">
            <div className="relative h-14 w-14">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#ebd390]/20"></div>
              <div className="absolute inset-0 rounded-full border-2 border-t-2 border-t-[#d4af37] border-transparent animate-spin"></div>
            </div>
            <span className="text-xs text-[#ebd390]/70 font-bold uppercase tracking-widest font-mono">Verifying Catalog Index...</span>
          </div>
        ) : (
          <div className="space-y-12">
            
            {/* VIEW: HOME PORT */}
            {currentView === "home" && (
              <main className="space-y-12" id="homepage-root">
                {/* Featured product grid displaying active phones list (Collections First) */}
                <PhoneGrid
                  phones={phones}
                  onSelectPhone={(id) => handleNavigate("product", { id })}
                  onCompareWith={() => {}}
                  searchQuery={searchQuery}
                  selectedCategory={selectedCategory as any}
                  onSelectCategory={setSelectedCategory as any}
                />

                {/* Modern Luxury Hero Area below the Collections section */}
                <section className="bg-gradient-to-b from-[#111115] to-[#0d0d10] border border-[#ebd390]/15 rounded-3xl p-8 md:p-14 text-[#f1f1f3] relative overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.6)]">
                  {/* Subtle luxurious background accent */}
                  <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-[#d4af37]/5 rounded-full blur-[120px] -mr-36 -mt-36 pointer-events-none"></div>
                  <div className="absolute bottom-0 left-10 w-[200px] h-[200px] bg-amber-500/5 rounded-full blur-[90px] pointer-events-none"></div>
                  
                  <div className="max-w-2xl space-y-6 relative z-10">
                    <div className="inline-flex items-center gap-2 bg-[#ebd390]/10 border border-[#ebd390]/25 px-4 py-1.5 rounded-full text-[10px] font-extrabold tracking-widest text-[#ebd390] uppercase">
                      <Sparkles className="h-3.5 w-3.5" />
                      PRESTIGE SPECIFICATION BENCHMARKS
                    </div>

                    <h1 className="text-4xl md:text-6xl font-serif tracking-normal leading-tight font-light">
                      Curated Specs. <br/>
                      <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-[#ebd390]">
                        Uncompromised Values.
                      </span>
                    </h1>

                    <p className="text-xs md:text-sm text-gray-400 leading-relaxed font-sans max-w-xl">
                      OfferHub maps comprehensive specifications, rates, and verified user reviews for premium Mobiles, Electronics, Footwear, Clothing, and Kitchen accessories to secure direct e-commerce bargains.
                    </p>

                    <div className="flex flex-wrap items-center gap-5 pt-3">
                      <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2.5 rounded-xl text-xs font-semibold text-gray-300">
                        <Award className="h-4 w-4 text-[#ebd390]" />
                        Metrics Verified
                      </div>
                      <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2.5 rounded-xl text-xs font-semibold text-gray-300">
                        <ShieldCheck className="h-4 w-4 text-[#ebd390]" />
                        Information Integrity
                      </div>
                    </div>
                  </div>
                </section>
              </main>
            )}

            {/* VIEW: SMARTPHONE SINGLE DETAIL SPEC TAB */}
            {currentView === "product" && selectedPhoneObj && (
              <PhoneDetail
                phone={selectedPhoneObj}
                onCompareWith={() => {}}
                onBack={() => handleNavigate("home")}
              />
            )}

            {/* ERROR fallback if product is missing */}
            {currentView === "product" && !selectedPhoneObj && (
              <div className="text-center py-20 bg-white border border-gray-200 rounded-md max-w-md mx-auto space-y-4 shadow-sm p-6">
                <p className="text-sm text-[#0f1111] font-medium">The requested product information was not found in our catalogs.</p>
                <button 
                  onClick={() => handleNavigate("home")} 
                  className="bg-gradient-to-b from-[#ffd814] to-[#f7ca00] hover:from-[#f5d78e] hover:to-[#eeb933] text-[#0f1111] px-6 py-2 rounded-full text-xs font-bold border border-[#a88734] cursor-pointer transition-all active:scale-[0.98]"
                >
                  Return to Home Page
                </button>
              </div>
            )}

            {/* VIEW: ABOUT PAGE */}
            {currentView === "about" && <AboutPage />}

            {/* VIEW: CONTACT US VIEWPORT */}
            {currentView === "contact" && (
              <ContactPage onSendMessage={handleSendMessage} />
            )}

            {/* VIEW: PRIVACY DISCLAIMER POLICY */}
            {currentView === "privacy" && <PrivacyDisclaimerPage />}

            {/* VIEW: ADMIN LOGIN & PANEL CONTROL */}
            {currentView === "admin" && (
              <AdminPanel
                phones={phones}
                contacts={contacts}
                token={token}
                onLogin={handleAdminLogin}
                onLogout={handleAdminLogout}
                onAddPhone={handleCreatePhone}
                onEditPhone={handleEditPhone}
                onDeletePhone={handleDeletePhone}
                onRefresh={() => {}}
                onGoogleLogin={handleGoogleLogin}
              />
            )}

          </div>
        )}
      </div>

      {/* 3. Footer Copyright Compliance - Fully styled like Amazon's Multi-Tier navigation footer */}
      <footer className="bg-[#232f3e] text-gray-300 font-sans" id="footer-roots">
        
        {/* Tier A: Back to top scrolling strip */}
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="w-full bg-[#37475a] hover:bg-[#485769] text-white text-xs font-semibold py-3 text-center cursor-pointer transition-colors block"
        >
          Back to top
        </button>

        {/* Tier B: Structured links grid */}
        <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
          
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm">Get to Know Us</h4>
            <ul className="space-y-2 text-xs text-[#ddd] hover:text-white">
              <li><button onClick={() => handleNavigate("about")} className="hover:underline cursor-pointer block text-left">About OfferHub</button></li>
              <li><a href="#" className="hover:underline block">Press Releases</a></li>
              <li><a href="#" className="hover:underline block">Our Design Creed</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm">Connect with Us</h4>
            <ul className="space-y-2 text-xs text-[#ddd]">
              <li><a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:underline block">Facebook</a></li>
              <li><a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:underline block">Twitter</a></li>
              <li><button onClick={() => handleNavigate("contact")} className="hover:underline cursor-pointer block text-left">Contact Helpdesk</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm">Make Money with Us</h4>
            <ul className="space-y-2 text-xs text-[#ddd]">
              <li><span className="hover:underline cursor-pointer block text-left text-gray-400">Sell on OfferHub</span></li>
              <li><span className="hover:underline cursor-pointer block text-left text-gray-400">Become an Affiliate</span></li>
              <li><span className="hover:underline cursor-pointer block text-left text-gray-400">Advertise Your Products</span></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm">Let Us Help You</h4>
            <ul className="space-y-2 text-xs text-[#ddd]">
              <li><button onClick={() => handleNavigate("privacy")} className="hover:underline cursor-pointer block text-left">Privacy Policy</button></li>
              <li><a href="#" className="hover:underline block">COVID-19 Advisory</a></li>
              <li><a href="#" className="hover:underline block">Terms of Service</a></li>
            </ul>
          </div>

        </div>

        {/* Tier C: Bottom logo and copyright summary strip */}
        <div className="bg-[#131921] py-8 text-center border-t border-gray-700/50 text-[11px] text-gray-400 space-y-3">
          <div className="flex items-center justify-center gap-1.5 flex-wrap">
            <span className="text-lg tracking-tight text-white flex items-center font-extrabold font-sans">
              Offer<span className="text-[#febd69]">hub</span>
            </span>
          </div>

          <p className="max-w-2xl mx-auto px-4 leading-normal">
            OfferHub.in operates as an independent specs index and is a registered participant in the Amazon Services LLC Associates Program, an affiliate advertising system designed to provide a means for sites to earn advertising referral fees by linking to Amazon.in / Amazon.com.
          </p>

          <p className="text-[10px] text-gray-500 pt-2 border-t border-gray-800/60 max-w-4xl mx-auto">
            &copy; 1996-2026, OfferHub.com, Inc. or its affiliates. All specifications indexed side-by-side.
          </p>
        </div>

      </footer>

      {/* Real-time Gemini AI Support Concierge Chat widget */}
      <SupportChat activeProduct={selectedPhoneObj} />

    </div>
  );
}
