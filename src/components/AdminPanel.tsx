import { useState, useEffect, FormEvent } from "react";
import { Phone, ContactSubmission } from "../types";
import { Lock, LogOut, PlusCircle, Trash2, Edit2, Bookmark, CheckCircle, ChevronRight, Inbox, RefreshCw, Layers } from "lucide-react";
import { formatLocalPrice } from "../utils/currency";

interface AdminPanelProps {
  phones: Phone[];
  contacts: ContactSubmission[];
  token: string | null;
  onLogin: (password: string) => Promise<boolean>;
  onLogout: () => void;
  onAddPhone: (phone: any) => Promise<boolean>;
  onEditPhone: (id: string, phone: any) => Promise<boolean>;
  onDeletePhone: (id: string) => Promise<boolean>;
  onRefresh: () => void;
  onGoogleLogin?: () => Promise<boolean>;
}

export default function AdminPanel({
  phones,
  contacts,
  token,
  onLogin,
  onLogout,
  onAddPhone,
  onEditPhone,
  onDeletePhone,
  onRefresh,
  onGoogleLogin
}: AdminPanelProps) {
  // Authentication states
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Tab state
  const [activeTab, setActiveTab] = useState<"list" | "form" | "contacts">("list");

  // Form states (Used for both Create and Update)
  const [editId, setEditId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [price, setPrice] = useState("799");
  const [imageUrl, setImageUrl] = useState("");
  const [amazonUrl, setAmazonUrl] = useState("");
  const [flipkartUrl, setFlipkartUrl] = useState("");
  
  // Specs categories
  const [display, setDisplay] = useState("");
  const [processor, setProcessor] = useState("");
  const [ram, setRam] = useState("");
  const [storage, setStorage] = useState("");
  const [rearCamera, setRearCamera] = useState("");
  const [frontCamera, setFrontCamera] = useState("");
  const [battery, setBattery] = useState("");
  const [os, setOs] = useState("");
  const [score, setScore] = useState("90");
  const [rating, setRating] = useState("4.6");

  // comma-separated pros/cons
  const [prosText, setProsText] = useState("");
  const [consText, setConsText] = useState("");

  const [formSuccess, setFormSuccess] = useState("");
  const [formError, setFormError] = useState("");

  const handleLoginSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!password) return;
    setSubmitting(true);
    setLoginError("");
    const success = await onLogin(password);
    setSubmitting(false);
    if (!success) {
      setLoginError("Invalid Administrator Key code. Check your database seeds.");
    } else {
      setPassword("");
    }
  };

  const handleEditClick = (phone: Phone) => {
    setEditId(phone.id);
    setName(phone.name);
    setBrand(phone.brand);
    setPrice(phone.price.toString());
    setImageUrl(phone.imageUrl);
    setAmazonUrl(phone.amazonUrl);
    setFlipkartUrl(phone.flipkartUrl);
    setDisplay(phone.display || "");
    setProcessor(phone.processor || "");
    setRam(phone.ram || "");
    setStorage(phone.storage || "");
    setRearCamera(phone.rearCamera || "");
    setFrontCamera(phone.frontCamera || "");
    setBattery(phone.battery || "");
    setOs(phone.os || "");
    setScore((phone.score || 90).toString());
    setRating(phone.rating.toString());
    setProsText(phone.pros.join(", "));
    setConsText(phone.cons.join(", "));
    
    setFormSuccess("");
    setFormError("");
    setActiveTab("form");
  };

  const resetForm = () => {
    setEditId(null);
    setName("");
    setBrand("");
    setPrice("799");
    setImageUrl("");
    setAmazonUrl("");
    setFlipkartUrl("");
    setDisplay("");
    setProcessor("");
    setRam("");
    setStorage("");
    setRearCamera("");
    setFrontCamera("");
    setBattery("");
    setOs("");
    setScore("90");
    setRating("4.6");
    setProsText("");
    setConsText("");
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormSuccess("");
    setFormError("");

    if (!name || !brand || !price) {
      setFormError("Product Title, Brand, and Price are non-optional parameters.");
      return;
    }

    const payload = {
      name,
      brand,
      price: parseFloat(price) || 0,
      imageUrl: imageUrl || "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=60",
      amazonUrl,
      flipkartUrl,
      display: display || "6.7-inch display",
      processor: processor || "Octa-core flagship processor",
      ram: ram || "12GB RAM",
      storage: storage || "256GB Storage",
      rearCamera: rearCamera || "50MP Primary OIS Cam",
      frontCamera: frontCamera || "32MP Dual Pixel Selfie",
      battery: battery || "5000 mAh Capacity",
      os: os || "Android OS platform",
      score: parseInt(score) || 90,
      rating: parseFloat(rating) || 4.5,
      pros: prosText ? prosText.split(",").map(p => p.trim()).filter(Boolean) : ["High specs density", "Compact frame"],
      cons: consText ? consText.split(",").map(c => c.trim()).filter(Boolean) : ["Slightly expensive retail price"]
    };

    setSubmitting(true);
    let ok = false;
    if (editId) {
      ok = await onEditPhone(editId, payload);
    } else {
      ok = await onAddPhone(payload);
    }
    setSubmitting(false);

    if (ok) {
      setFormSuccess(editId ? "Smartphone spec sheets updated successfully!" : "New smartphone catalog record created!");
      if (!editId) {
        resetForm();
      }
    } else {
      setFormError("Encountered connection server fault while saving record.");
    }
  };

  const handleDeleteClick = async (id: string, name: string) => {
    if (confirm(`Are you sure you want to completely erase "${name}" spec logs?`)) {
      const ok = await onDeletePhone(id);
      if (ok) {
        onRefresh();
      } else {
        alert("Delete failed.");
      }
    }
  };

  // Secure login prompt if token is absent
  if (!token) {
    return (
      <div className="max-w-md mx-auto py-12" id="admin-login-screen">
        <div className="bg-[#111114] rounded-3xl border border-[#ebd390]/15 p-6 md:p-8 shadow-[0_15px_30px_rgba(0,0,0,0.5)]">
          <div className="flex flex-col items-center mb-6">
            <div className="bg-[#ebd390]/10 p-3 rounded-xl text-[#ebd390] mb-3 border border-[#ebd390]/20">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-serif text-white tracking-widest uppercase font-bold text-center">OfferHub Console</h2>
            <p className="text-[10px] text-gray-400 font-mono tracking-widest mt-1.5 text-center uppercase">CONCENTRATE CONTROL CREDENTIALS</p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="text-[9px] font-extrabold text-[#ebd390] uppercase tracking-widest block mb-1.5 font-mono">Username</label>
              <input
                type="text"
                disabled
                value="admin"
                className="w-full bg-[#18181c] border border-[#ebd390]/10 rounded-lg py-2 px-3 text-xs text-gray-400 font-mono scale-100 cursor-not-allowed"
              />
            </div>
            <div>
              <label className="text-[9px] font-extrabold text-[#ebd390] uppercase tracking-widest block mb-1.5 font-mono">Security Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password..."
                className="w-full bg-[#18181c] border border-[#ebd390]/15 rounded-lg py-2 px-3 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#ebd390]"
                id="admin-password-input"
              />
              <span className="text-[9px] text-gray-500 mt-2 block tracking-wider uppercase font-mono">Credentials Reference: <strong className="text-gray-300">admin123</strong></span>
            </div>

            {loginError && (
              <span className="text-xs font-semibold text-red-400 block bg-red-950/20 p-2.5 rounded-lg border border-red-500/20 font-mono">
                {loginError}
              </span>
            )}

            <button
              type="submit"
              disabled={submitting}
              className={`w-full py-3.5 px-4 rounded-xl font-extrabold text-[10px] tracking-widest uppercase transition-all duration-300 ${
                submitting ? "bg-gray-800 text-gray-500 cursor-not-allowed" : "bg-gradient-to-r from-[#d4af37] to-amber-500 hover:from-amber-400 hover:to-amber-700 text-black cursor-pointer shadow-md"
              }`}
              id="admin-login-submit"
            >
              {submitting ? "Authenticating Authority..." : "Request Authorisation"}
            </button>
          </form>

          {onGoogleLogin && (
            <div className="pt-5 mt-5 border-t border-[#ebd390]/10 flex flex-col gap-3">
              <span className="text-[9px] text-[#ebd390]/50 font-mono text-center tracking-widest uppercase block">
                OR SIGN IN WITH FIREBASE IDENTITY
              </span>
              <button
                type="button"
                onClick={async () => {
                  setSubmitting(true);
                  setLoginError("");
                  const success = await onGoogleLogin();
                  setSubmitting(false);
                  if (!success) {
                    setLoginError("Failed to authenticate Google identity. Ensure popup flow is supported.");
                  }
                }}
                disabled={submitting}
                className="w-full py-3 px-4 bg-[#18181c] hover:bg-[#ebd390]/10 text-white border border-[#ebd390]/15 rounded-xl font-bold text-[9px] tracking-widest uppercase flex items-center justify-center gap-2.5 transition-all duration-300 disabled:opacity-50 cursor-pointer"
                id="google-identity-submit"
              >
                <svg className="w-4 h-4 text-[#ebd390]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.24 10.285V13.4h6.887C18.2 15.614 15.645 18 12.24 18c-3.86 0-7-3.14-7-7s3.14-7 7-7c1.8 0 3.42.68 4.67 1.815l2.422-2.422C17.653 1.95 15.11 1 12.24 1 6.58 1 2 5.58 2 11.24s4.58 10.24 10.24 10.24c5.91 0 9.833-4.148 9.833-10.015 0-.67-.06-1.3-.173-1.898H12.24z"/>
                </svg>
                Identify via Google account
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6" id="admin-dashboard-screen">
      {/* Sidebar navigation */}
      <aside className="lg:col-span-1 bg-white rounded-2xl border border-gray-150 p-5 shadow-sm space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Authorized Console</span>
          </div>
          <h2 className="text-base font-bold text-gray-800 line-clamp-1">Account: Admin</h2>
        </div>

        <nav className="flex flex-col gap-1">
          <button
            onClick={() => setActiveTab("list")}
            className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center justify-between ${
              activeTab === "list"
                ? "bg-[#2874F0]/10 text-[#2874F0]"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            }`}
          >
            <span className="flex items-center gap-2">
              <Layers className="h-4 w-4" />
              View Phone Inventory
            </span>
            <span className="bg-gray-100 font-mono text-[10px] text-gray-500 px-1.5 py-0.5 rounded">
              {phones.length}
            </span>
          </button>

          <button
            onClick={() => {
              resetForm();
              setActiveTab("form");
            }}
            className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === "form" && !editId
                ? "bg-[#2874F0]/10 text-[#2874F0]"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            }`}
          >
            <PlusCircle className="h-4 w-4" />
            Add New Smartphone
          </button>

          <button
            onClick={() => setActiveTab("contacts")}
            className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center justify-between ${
              activeTab === "contacts"
                ? "bg-[#2874F0]/10 text-[#2874F0]"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            }`}
          >
            <span className="flex items-center gap-2">
              <Inbox className="h-4 w-4" />
              Customer Inquiries
            </span>
            <span className="bg-gray-100 font-mono text-[10px] text-gray-500 px-1.5 py-0.5 rounded">
              {contacts.length}
            </span>
          </button>
        </nav>

        <div className="border-t border-gray-100 pt-4">
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 border border-gray-200 hover:border-red-200 text-gray-600 hover:text-red-500 hover:bg-red-50/20 text-xs font-semibold rounded-lg transition-all cursor-pointer"
            id="admin-logout-btn"
          >
            <LogOut className="h-4 w-4" />
            Log Out Console
          </button>
        </div>
      </aside>

      {/* Main panel displays */}
      <main className="lg:col-span-3 space-y-6">
        {/* Tab 1: LIST PHONES */}
        {activeTab === "list" && (
          <div className="bg-white rounded-2xl border border-gray-150 p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-gray-900">Manage Catalog Database</h3>
                <p className="text-[11px] text-gray-400">CRUD operations database tracking phone entries.</p>
              </div>
              <button
                onClick={onRefresh}
                title="Refresh Database content"
                className="p-1.5 border hover:bg-gray-50 rounded-lg text-gray-500 cursor-pointer"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-150 text-gray-500 font-semibold">
                    <th className="p-3">Device Name</th>
                    <th className="p-3">Brand</th>
                    <th className="p-3">Price</th>
                    <th className="p-3">Score</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {phones.map((phone) => (
                    <tr key={phone.id} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/50" id={`admin-inv-row-${phone.id}`}>
                      <td className="p-3 font-semibold text-gray-800 flex items-center gap-2">
                        <img src={phone.imageUrl} alt="" className="h-7 w-7 object-contain rounded bg-gray-50 border" referrerPolicy="no-referrer" />
                        {phone.name}
                      </td>
                      <td className="p-3 text-gray-600 uppercase font-bold text-[10px]">{phone.brand}</td>
                      <td className="p-3 font-bold text-[#2874F0] font-mono">{formatLocalPrice(phone.price)}</td>
                      <td className="p-3 text-gray-600 font-mono font-bold">{phone.score || 90}</td>
                      <td className="p-3 text-right">
                        <div className="inline-flex gap-2.5">
                          <button
                            onClick={() => handleEditClick(phone)}
                            className="p-1 text-blue-500 hover:bg-blue-50 rounded-lg cursor-pointer transition-all"
                            title="Edit Device"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteClick(phone.id, phone.name)}
                            className="p-1 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer transition-all"
                            title="Delete Device"
                            id={`del-btn-${phone.id}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: ADD/EDIT PHONE FORM */}
        {activeTab === "form" && (
          <div className="bg-white rounded-2xl border border-gray-150 p-6 shadow-sm space-y-4">
            <div className="border-b border-gray-100 pb-3 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-gray-900">
                  {editId ? "Edit Smartphone Specs Sheets" : "Add New Smartphone Product Card"}
                </h3>
                <p className="text-[11px] text-gray-400">
                  {editId ? `Updating parameters for device ID: ${editId}` : "Establish a new indexed device spec."}
                </p>
              </div>

              {editId && (
                <button
                  onClick={() => {
                    resetForm();
                  }}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-650 px-3 py-1 rounded text-xs font-semibold cursor-pointer"
                >
                  Cancel Edit Mode
                </button>
              )}
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              
              {/* Messages alerts */}
              {formSuccess && (
                <div className="flex items-center gap-2 p-3 bg-green-50 text-green-800 border border-green-150 rounded text-xs font-bold">
                  <CheckCircle className="h-4.5 w-4.5 shrink-0" />
                  {formSuccess}
                </div>
              )}

              {formError && (
                <div className="flex items-center gap-2 p-3 bg-red-50 text-red-800 border border-red-150 rounded text-xs font-bold">
                  {formError}
                </div>
              )}

              {/* Grid Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Phone Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. iPhone 15 Pro Max, Galaxy S24 Ultra"
                    className="w-full bg-gray-55/60 border border-gray-200 rounded-lg py-1.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#2874F0]"
                    id="form-phone-name"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Brand Name</label>
                  <input
                    type="text"
                    required
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="e.g. Apple, Samsung, Google"
                    className="w-full bg-gray-55/60 border border-gray-200 rounded-lg py-1.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#2874F0]"
                    id="form-phone-brand"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Launch Price ($ USD)</label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="e.g. 999"
                    className="w-full bg-gray-55/60 border border-gray-200 rounded-lg py-1.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#2874F0] font-mono"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">OfferHub Score (1-100)</label>
                  <input
                    type="number"
                    required
                    min={1}
                    max={100}
                    value={score}
                    onChange={(e) => setScore(e.target.value)}
                    className="w-full bg-gray-55/60 border border-gray-200 rounded-lg py-1.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#2874F0] font-mono"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Amazon Star Rating (0-5.0)</label>
                  <input
                    type="text"
                    required
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    placeholder="e.g. 4.7"
                    className="w-full bg-gray-55/60 border border-gray-200 rounded-lg py-1.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#2874F0] font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Image URL path</label>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="Insert secure unsplash or photographic link URL..."
                  className="w-full bg-gray-55/60 border border-gray-200 rounded-lg py-1.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#2874F0]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Amazon Product URL</label>
                  <input
                    type="text"
                    value={amazonUrl}
                    onChange={(e) => setAmazonUrl(e.target.value)}
                    placeholder="https://www.amazon.com/..."
                    className="w-full bg-gray-55/60 border border-gray-200 rounded-lg py-1.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#2874F0]"
                    id="form-phone-amazon"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Flipkart Product URL</label>
                  <input
                    type="text"
                    value={flipkartUrl}
                    onChange={(e) => setFlipkartUrl(e.target.value)}
                    placeholder="https://www.flipkart.com/..."
                    className="w-full bg-gray-55/60 border border-gray-200 rounded-lg py-1.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#2874F0]"
                  />
                </div>
              </div>

              {/* SPECIFICATION CATEGORIES */}
              <div className="border-t border-gray-100 pt-4 space-y-3">
                <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider">Smartphone Specs Categorization</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Display Specs</label>
                    <input
                      type="text"
                      required
                      value={display}
                      onChange={(e) => setDisplay(e.target.value)}
                      placeholder='e.g. 6.7" OLED, 120Hz LTPO'
                      className="w-full bg-gray-55/60 border border-gray-200 rounded-lg py-1.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#2874F0]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Processor Chipset</label>
                    <input
                      type="text"
                      required
                      value={processor}
                      onChange={(e) => setProcessor(e.target.value)}
                      placeholder="e.g. Apple A17 Pro (3nm)"
                      className="w-full bg-gray-55/60 border border-gray-200 rounded-lg py-1.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#2874F0]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div className="sm:col-span-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">RAM Size</label>
                    <input
                      type="text"
                      required
                      value={ram}
                      onChange={(e) => setRam(e.target.value)}
                      placeholder="e.g. 8GB LPDDR5X"
                      className="w-full bg-gray-55/60 border border-gray-200 rounded-lg py-1.5 px-3 text-xs focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Storage Sizes</label>
                    <input
                      type="text"
                      required
                      value={storage}
                      onChange={(e) => setStorage(e.target.value)}
                      placeholder="e.g. 256GB / 512GB"
                      className="w-full bg-gray-55/60 border border-gray-200 rounded-lg py-1.5 px-3 text-xs focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Battery Power Capacities</label>
                    <input
                      type="text"
                      required
                      value={battery}
                      onChange={(e) => setBattery(e.target.value)}
                      placeholder="e.g. 4,441 mAh (25W Power Delivery)"
                      className="w-full bg-gray-55/60 border border-gray-200 rounded-lg py-1.5 px-3 text-xs focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Rear Cameras</label>
                    <input
                      type="text"
                      required
                      value={rearCamera}
                      onChange={(e) => setRearCamera(e.target.value)}
                      placeholder="e.g. 48MP (f/1.78) Triple"
                      className="w-full bg-gray-55/60 border border-gray-200 rounded-lg py-1.5 px-3 text-xs focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Front Camera</label>
                    <input
                      type="text"
                      required
                      value={frontCamera}
                      onChange={(e) => setFrontCamera(e.target.value)}
                      placeholder="e.g. 12MP TrueDepth (f/1.9)"
                      className="w-full bg-gray-55/60 border border-gray-200 rounded-lg py-1.5 px-3 text-xs focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">OS Platform</label>
                    <input
                      type="text"
                      required
                      value={os}
                      onChange={(e) => setOs(e.target.value)}
                      placeholder="e.g. iOS 17 (Upgradable)"
                      className="w-full bg-gray-55/60 border border-gray-200 rounded-lg py-1.5 px-3 text-xs focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* PROS & CONS */}
              <div className="border-t border-gray-100 pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase block mb-0.5">Pros list (Comma Separated)</label>
                  <span className="text-[9px] text-gray-450 block mb-1.5">Delimited by commas</span>
                  <textarea
                    rows={3}
                    value={prosText}
                    onChange={(e) => setProsText(e.target.value)}
                    placeholder="Aerospace Titanium frame, Action Button, 5x camera zoom"
                    className="w-full bg-gray-55/60 border border-gray-200 rounded-lg py-1.5 px-3 text-xs focus:outline-none"
                    id="form-phone-pros"
                  ></textarea>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase block mb-0.5">Cons list (Comma Separated)</label>
                  <span className="text-[9px] text-gray-450 block mb-1.5">Delimited by commas</span>
                  <textarea
                    rows={3}
                    value={consText}
                    onChange={(e) => setConsText(e.target.value)}
                    placeholder="Slow wired charging speeds, Premium price hikes"
                    className="w-full bg-gray-55/60 border border-gray-200 rounded-lg py-1.5 px-3 text-xs focus:outline-none"
                    id="form-phone-cons"
                  ></textarea>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 bg-[#FF9900] hover:bg-[#E08800] text-[#111111] font-bold text-xs rounded-xl shadow-sm transition-colors cursor-pointer block border border-[#EAA21D]"
                id="form-submit-btn"
              >
                {submitting ? "Saving specs..." : editId ? "Save specs changes" : "Deploy new item specs"}
              </button>

            </form>
          </div>
        )}

        {/* Tab 3: CUSTOMER INBOX */}
        {activeTab === "contacts" && (
          <div className="bg-white rounded-2xl border border-gray-150 p-6 shadow-sm space-y-4">
            <div className="border-b border-gray-100 pb-3 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-gray-900">Inbound Contact Messages</h3>
                <p className="text-[11px] text-gray-400">Direct questions and spec change feedback from visitors.</p>
              </div>
            </div>

            {contacts.length === 0 ? (
              <div className="text-center py-12 text-gray-400 text-xs font-semibold">
                Inbox has zero user messages.
              </div>
            ) : (
              <div className="space-y-3">
                {contacts.map((msg) => (
                  <div key={msg.id} className="p-4 bg-gray-50 rounded-xl border border-gray-100 space-y-2">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
                      <h4 className="font-bold text-gray-800 text-sm">{msg.name}</h4>
                      <span className="text-[10px] text-gray-450 font-mono">
                        {new Date(msg.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-[#2874F0]">{msg.email}</p>
                    <p className="text-xs text-gray-600 leading-relaxed pt-1.5 border-t border-gray-150">{msg.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
