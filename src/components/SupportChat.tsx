import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, MessageCircle, AlertCircle } from "lucide-react";
import { Product } from "../types";

interface Message {
  role: "user" | "assistant";
  text: string;
}

interface SupportChatProps {
  activeProduct?: Product | null;
}

export default function SupportChat({ activeProduct }: SupportChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "नमस्ते! मैं ऑफ़रहब प्रीमियम एआई असिस्टेंट (OfferHub AI Concierge) हूँ। ✨ तकनीक, फीचर्स, या बेस्ट डील्स के बारे में कुछ भी पूछें। मैं आपकी पूरी सहायता करूँगा!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to the bottom of the chat stream
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading]);

  // When active product changes, add a gentle inline tip or notification from assistant context
  useEffect(() => {
    if (activeProduct && isOpen) {
      // Append a helpful notification suggesting to query the active model
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: `मैंने देखा कि आप अभी **${activeProduct.brand} ${activeProduct.name}** देख रहे हैं। क्या आप इस मॉडल की डिस्प्ले, कैमरा, या गेमिंग परफॉर्मेंस के बारे में चर्चा करना चाहेंगे?`,
        },
      ]);
    }
  }, [activeProduct]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: Message = { role: "user", text: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    setErrorMsg(null);

    // Prepare message history formatted for backend mapping
    const payloadMessages = [...messages, userMsg].map((m) => ({
      role: m.role,
      text: m.text,
    }));

    try {
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId: activeProduct?.id || null,
          messages: payloadMessages,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to communicate with support agent.");
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: data.reply },
      ]);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Something went wrong.");
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "माफ कीजियेगा, थोड़ा तकनीकी व्यवधान आया है। कृपया सुनिश्चित करें कि आपके सिस्टम Secrets में GEMINI_API_KEY सही तरीके से कॉन्फ़िगर हो!",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSuggestion = (suggestion: string) => {
    handleSend(suggestion);
  };

  // Generate responsive suggestion queries depending on viewing a product
  const suggestions = activeProduct
    ? [
        `इसके Pros और Cons बताएं`,
        `क्या यह gaming के लिए उत्तम है?`,
        `इसकी स्क्रीन और डिस्प्ले के फीचर्स`,
        `Is this worth buying?`,
      ]
    : [
        `सबसे बेस्ट बजट फोन कौन सा है?`,
        `iPhones की प्रीमियम विशेषताएं क्या हैं?`,
        `ऑफ़रहब के बारे में बताएं`,
        `High Score वाले फोन्स दिखाएं`,
      ];

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans" id="support-chat-widget">
      {/* Dynamic Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-r from-[#d4af37] via-[#ebd390] to-amber-500 hover:scale-105 active:scale-95 text-[#0c0c0e] font-bold p-4 rounded-full shadow-[0_10px_30px_rgba(235,211,144,0.3)] hover:shadow-[0_12px_40px_rgba(235,211,144,0.5)] transition-all duration-300 flex items-center gap-2 cursor-pointer group"
          id="chat-toggle-trigger"
        >
          <div className="relative">
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            <MessageCircle className="h-6 w-6 stroke-[2.5px]" />
          </div>
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out text-xs uppercase tracking-widest font-mono font-black whitespace-nowrap">
            Specs Assistant
          </span>
        </button>
      )}

      {/* Floating Chat Box Overlay */}
      {isOpen && (
        <div
          className="w-[calc(100vw-2rem)] sm:w-96 h-[540px] max-h-[80vh] bg-[#0f0f12] rounded-3xl border border-[#ebd390]/25 shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col transition-all duration-300"
          id="chat-window-box"
        >
          {/* Header */}
          <div className="bg-[#15151a] p-4 border-b border-[#ebd390]/15 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 bg-gradient-to-br from-amber-300 to-amber-500 rounded-xl flex items-center justify-center border border-[#ebd390]/30 shadow-md">
                <Sparkles className="h-4 w-4 text-black" />
              </div>
              <div>
                <h3 className="text-xs font-serif font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5">
                  Specs Concierge
                </h3>
                <span className="text-[9px] text-[#ebd390] font-mono tracking-widest uppercase block animate-pulse">
                  Gemini Flash Live 🚀
                </span>
              </div>
            </div>
            
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-all cursor-pointer"
              aria-label="Close Chat"
              id="close-chat-btn"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Active Product Context Bar */}
          {activeProduct && (
            <div className="bg-amber-500/10 border-b border-[#ebd390]/10 px-4 py-2 flex items-center gap-2 justify-between">
              <span className="text-[10px] text-gray-300 font-medium truncate">
                Focused context: <strong className="text-white">{activeProduct.brand} {activeProduct.name}</strong>
              </span>
              <span className="text-[9px] text-amber-300 uppercase tracking-widest font-mono font-bold bg-[#15151a] px-2 py-0.5 rounded-full shrink-0">
                Active
              </span>
            </div>
          )}

          {/* Chat Stream Viewport */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 scrollbar-thin scrollbar-thumb-white/10" id="chat-messages-container">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] text-xs rounded-2xl px-4 py-3 leading-relaxed ${
                    m.role === "user"
                      ? "bg-gradient-to-r from-[#d4af37] to-amber-500 text-black font-semibold rounded-tr-none shadow-md"
                      : "bg-[#16161c] text-gray-200 border border-[#ebd390]/10 rounded-tl-none"
                  }`}
                >
                  {/* Dynamic simple markup highlighting for readability */}
                  <p className="whitespace-pre-line">
                    {m.text.split("**").map((part, i) => (i % 2 === 1 ? <strong key={i} className="font-extrabold text-[#ebd390]">{part}</strong> : part))}
                  </p>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-[#16161c] border border-[#ebd390]/10 rounded-2xl rounded-tl-none px-4 py-3 text-xs text-gray-400 flex items-center gap-2">
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ebd390] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ebd390]"></span>
                  </span>
                  AI is analyzing specifications...
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="p-3 bg-red-950/20 border border-red-500/20 rounded-xl text-[10px] text-red-400 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-400 mt-0.5" />
                <div>
                  <strong className="block mb-0.5">API Verification Error:</strong>
                  {errorMsg}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Prompt Suggestions */}
          <div className="px-4 py-2 border-t border-[#ebd390]/5 flex items-center gap-1.5 overflow-x-auto whitespace-nowrap bg-[#0a0a0c] py-2 scrollbar-none">
            {suggestions.map((s, idx) => (
              <button
                key={idx}
                onClick={() => handleSuggestion(s)}
                className="text-[10px] bg-white/5 border border-white/10 hover:border-[#ebd390]/35 text-gray-300 hover:text-white px-3 py-1.5 rounded-full transition-all cursor-pointer font-medium"
              >
                {s}
              </button>
            ))}
          </div>

          {/* Form Input Bar */}
          <div className="p-4 bg-[#15151a] border-t border-[#ebd390]/15">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about display, cpu, camera, pros & cons..."
                className="flex-1 bg-[#0c0c0e] border border-[#ebd390]/15 rounded-xl py-2.5 px-4 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#ebd390] placeholder-gray-500"
                id="support-chat-input-field"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="bg-gradient-to-r from-[#d4af37] to-amber-500 text-black p-2.5 rounded-xl transition-all hover:opacity-90 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer shrink-0"
                id="support-chat-send-btn"
              >
                <Send className="h-4 w-4 stroke-[2.5px]" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
