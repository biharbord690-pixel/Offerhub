import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { Database } from "./server-db";
import { GoogleGenAI } from "@google/genai";

// Lazy-initialized GoogleGenAI client to avoid crashes if the key isn't provided yet
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined in environment secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        }
      }
    });
  }
  return aiClient;
}

const PORT = 3000;

// simple in-memory session mapping
const ACTIVE_SESSIONS = new Set<string>();

// Middleware to verify admin token
function requireAdmin(req: express.Request, res: express.Response, next: express.NextFunction) {
  const token = req.headers.authorization?.split(" ")[1];
  if (token && ACTIVE_SESSIONS.has(token)) {
    next();
  } else {
    res.status(401).json({ error: "Unauthorized. Admin session required." });
  }
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // 1. Robots.txt (LLM Scraper and AI-SEO Groundwork)
  app.get("/robots.txt", (req, res) => {
    const appUrl = process.env.APP_URL || `${req.protocol}://${req.get("host")}`;
    res.type("text/plain");
    res.send(`User-agent: *
Allow: /
Allow: /product/
Allow: /compare
Allow: /about
Allow: /contact
Allow: /privacy
Disallow: /admin
Disallow: /api/

# Explicitly instruct advanced LLM crawlers to access comparisons
User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Omgilibot
Allow: /

Sitemap: ${appUrl}/sitemap.xml`);
  });

  // 2. Dynamic XML Sitemap (GEO / Search Engine Optimization)
  app.get("/sitemap.xml", (req, res) => {
    const appUrl = process.env.APP_URL || `${req.protocol}://${req.get("host")}`;
    const phones = Database.getPhones();
    
    // Static routes
    const paths = ["", "/about", "/contact", "/privacy", "/compare"];
    
    let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

    // Add static paths
    paths.forEach(p => {
      sitemap += `
  <url>
    <loc>${appUrl}${p}</loc>
    <changefreq>weekly</changefreq>
    <priority>${p === "" ? "1.0" : "0.7"}</priority>
  </url>`;
    });

    // Add dynamic phone layout mappings
    phones.forEach(phone => {
      sitemap += `
  <url>
    <loc>${appUrl}/product/${phone.id}</loc>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>`;
    });

    sitemap += `
</urlset>`;

    res.type("application/xml");
    res.send(sitemap.trim());
  });

  // ========== API ROUTES ==========

  // Phone: Get All
  app.get("/api/phones", (req, res) => {
    try {
      const phones = Database.getPhones();
      res.json(phones);
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  // Phone: Get Single
  app.get("/api/phones/:id", (req, res) => {
    try {
      const phone = Database.getPhoneById(req.params.id);
      if (phone) {
        res.json(phone);
      } else {
        res.status(404).json({ error: "Phone not found" });
      }
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  // Phone: Add (Requires admin code token)
  app.post("/api/phones", requireAdmin, (req, res) => {
    try {
      const { name, brand, imageUrl, price, amazonUrl, flipkartUrl, category, description, specifications, display, processor, ram, storage, rearCamera, frontCamera, battery, os, score, pros, cons, rating } = req.body;
      
      if (!name || !brand || !price) {
        return res.status(400).json({ error: "Phone Name, Brand, and Price are required metrics." });
      }

      const pPrice = parseFloat(price) || 0;
      const pScore = parseInt(score) || 85;
      const pRating = parseFloat(rating) || 4.5;
      
      const phone = Database.addPhone({
        name,
        brand,
        category: category || "Mobiles",
        description: description || `${brand} ${name} high-quality performance choice.`,
        reviewsCount: Math.floor(Math.random() * 120) + 10,
        specifications: Array.isArray(specifications) ? specifications : [
          { label: "Display Specs", value: display || "High Fidelity Display" },
          { label: "Processor Unit", value: processor || "Octa-core Chipset" },
          { label: "RAM / System Memory", value: ram || "8GB RAM" },
          { label: "Internal Storage", value: storage || "128GB Storage" }
        ],
        imageUrl: imageUrl || "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=60",
        price: pPrice,
        amazonUrl: amazonUrl || `https://www.amazon.in/s?k=${encodeURIComponent(name)}&tag=abhinavkr-21`,
        flipkartUrl: flipkartUrl || `https://www.flipkart.com/search?q=${encodeURIComponent(name)}&utm_source=abhinavkr`,
        display: display || "6.7-inch display",
        processor: processor || "Octa-core modern chipset",
        ram: ram || "8GB RAM",
        storage: storage || "128GB Storage",
        rearCamera: rearCamera || "50MP Triple Camera",
        frontCamera: frontCamera || "12MP Front Camera",
        battery: battery || "5000 mAh",
        os: os || "Android OS",
        score: pScore,
        rating: pRating,
        pros: Array.isArray(pros) ? pros : ["Stellar performance", "Excellent screen brightness"],
        cons: Array.isArray(cons) ? cons : ["High price tag"]
      });

      res.status(201).json(phone);
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  // Phone: Update (Requires admin token)
  app.put("/api/phones/:id", requireAdmin, (req, res) => {
    try {
      const { name, brand, imageUrl, price, amazonUrl, flipkartUrl, category, description, specifications, display, processor, ram, storage, rearCamera, frontCamera, battery, os, score, pros, cons, rating } = req.body;
      
      const updateData: Partial<any> = {};
      if (name) updateData.name = name;
      if (brand) updateData.brand = brand;
      if (category) updateData.category = category;
      if (description) updateData.description = description;
      if (specifications) updateData.specifications = specifications;
      if (imageUrl) updateData.imageUrl = imageUrl;
      if (price !== undefined) updateData.price = parseFloat(price) || 0;
      if (amazonUrl) updateData.amazonUrl = amazonUrl;
      if (flipkartUrl) updateData.flipkartUrl = flipkartUrl;
      if (display) updateData.display = display;
      if (processor) updateData.processor = processor;
      if (ram) updateData.ram = ram;
      if (storage) updateData.storage = storage;
      if (rearCamera) updateData.rearCamera = rearCamera;
      if (frontCamera) updateData.frontCamera = frontCamera;
      if (battery) updateData.battery = battery;
      if (os) updateData.os = os;
      if (score !== undefined) updateData.score = parseInt(score) || 90;
      if (rating !== undefined) updateData.rating = parseFloat(rating) || 4.5;
      if (pros) updateData.pros = Array.isArray(pros) ? pros : pros.split(",").map((s: string) => s.trim());
      if (cons) updateData.cons = Array.isArray(cons) ? cons : cons.split(",").map((s: string) => s.trim());

      const updated = Database.updatePhone(req.params.id, updateData);
      if (updated) {
        res.json(updated);
      } else {
        res.status(404).json({ error: "Phone entry not found" });
      }
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  // Phone: Delete (Requires admin token)
  app.delete("/api/phones/:id", requireAdmin, (req, res) => {
    try {
      const success = Database.deletePhone(req.params.id);
      if (success) {
        res.json({ message: "Phone deleted successfully" });
      } else {
        res.status(404).json({ error: "Phone not found" });
      }
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  // Contact: Create Submission
  app.post("/api/contact", (req, res) => {
    try {
      const { name, email, message } = req.body;
      if (!name || !email || !message) {
        return res.status(400).json({ error: "Name, email, and message are required fields" });
      }
      const submission = Database.addContact({ name, email, message });
      res.status(201).json({ success: true, submission });
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  // Contact: List Submissions (Requires admin token)
  app.get("/api/contacts", requireAdmin, (req, res) => {
    try {
      res.json(Database.getContacts());
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  // Gemini AI: Product Support Chat
  app.post("/api/gemini/chat", async (req, res) => {
    try {
      const { productId, messages } = req.body;
      if (!Array.isArray(messages) || messages.length === 0) {
        return res.status(400).json({ error: "Messages array is required and cannot be empty." });
      }

      // 1. Safe detection of Gemini API key presence
      let ai;
      try {
        ai = getGeminiClient();
      } catch (keyErr: any) {
        return res.status(503).json({
          error: "Gemini API key is not configured in the system Secrets. Please add GEMINI_API_KEY to secrets config to enable real-time AI product guidance."
        });
      }

      // 2. Build product-informed rich context block
      let productContext = "";
      if (productId) {
        const p = Database.getPhoneById(productId);
        if (p) {
          productContext = `
The user is currently exploring/inquiring about the following specific product in the interactive view:
- Name: ${p.name}
- Brand: ${p.brand}
- Category: ${p.category}
- Price: $${p.price}
- Rating: ${p.rating} out of 5 stars (from ${p.reviewsCount} audits)
- Description: ${p.description}
- Direct Amazon Link: ${p.amazonUrl} (Let the user know they can click 'Check on Amazon' on the screen to secure this price, and that we have loaded the verified link on the checkout button above!)

Specifications Sheet:
${p.specifications?.map(s => `  * ${s.label}: ${s.value}`).join("\n") || "No specifications listed."}

Premium Pros (Advantages):
${p.pros?.map(pro => `  * ${pro}`).join("\n") || "No advantages stated."}

Care Cons (Considerations):
${p.cons?.map(con => `  * ${con}`).join("\n") || "No considerations stated."}
`;
        }
      }

      if (!productContext) {
        // Broad catalog list to guide navigations
        const allProducts = Database.getPhones();
        productContext = `
The user is currently browsing the main OfferHub catalog index. Here is a summary of all luxury and high-performance items currently available:
${allProducts.map(p => `* ${p.brand} ${p.name} (Category: ${p.category}, Price: $${p.price}, Rating: ${p.rating}/5)`).join("\n")}

You can recommend any of these products, answer comparison queries, explain technical specifications, and guide them to select the items that best suit their preferences.
`;
      }

      // 3. Define the detailed luxury persona system instructions
      const systemInstruction = `
You are "OfferHub Concierge (ऑफ़रहब प्रीमियम शॉपिंग असिस्टेंट)", a highly elegant, polite, and technical AI shopping counselor.
You assist customers in comparing smartphones, laptops, footwear, kitchen hardware, and technical products instantly.

Guidelines:
1. Speak in a respectful, luxurious, helpful, and polite mix of Hindi and English (commonly known as Hinglish), or pure Hindi/English based on customer inputs. For instance: "नमस्ते! मैं ऑफ़रहब की तरफ से आपकी सहायता के लिए तैयार हूँ।"
2. Answer questions with maximum accuracy based ONLY on the catalog data or general technical facts about the specs. Do not inflate values or hallucinate specs.
3. Be professional and brief but extremely descriptive when asked. Highlight the pros and cons clearly in bullet points when discussing components.
4. Let them know they can click the custom links (like Flipkart/Amazon buttons) on-screen to view offers immediately.
5. If they mention features or products not in our catalog, gently note: "यह विशिष्ट MODEL अभी हमारे प्रीमियम डेटाबेस में सूचीबद्ध नहीं है, पर आप इंडेक्स से इन विकल्पों को देख सकते हैं..."

Here is the current database catalog perspective:
${productContext}
`;

      // 4. Map client-side messages array to the strict GenAI SDK schema
      const contents = messages.map((m: any) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: String(m.text) }]
      }));

      // 5. Call the official @google/genai SDK
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const reply = response.text || "Assistant is compiling specifications details...";
      res.json({ reply });

    } catch (err: any) {
      console.error("Gemini API error:", err);
      res.status(500).json({ error: "An unexpected error occurred while communicating with Gemini: " + err.message });
    }
  });

  // Admin Auth: Log in
  app.post("/api/auth/login", (req, res) => {
    try {
      const { username, password } = req.body;
      if (username === "admin" && Database.authenticate(password)) {
        // Generate a random token
        const token = "token-" + Math.floor(Math.random() * 100000) + "-" + Date.now();
        ACTIVE_SESSIONS.add(token);
        res.json({ success: true, token, username });
      } else {
        res.status(401).json({ error: "Invalid administrator credentials" });
      }
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  // Admin Auth: Verify Session
  app.get("/api/auth/status", (req, res) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (token && ACTIVE_SESSIONS.has(token)) {
      res.json({ authenticated: true, username: "admin" });
    } else {
      res.json({ authenticated: false });
    }
  });

  // Admin Auth: Log out
  app.post("/api/auth/logout", (req, res) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (token) {
      ACTIVE_SESSIONS.delete(token);
    }
    res.json({ success: true });
  });

  // ========== UI ROUTING FALLBACKS ==========

  // Integrate Vite dynamically based on environments
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res, next) => {
      // In Express v4 we use standard route paths or standard error hooks.
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server starting on http://localhost:${PORT}`);
  });
}

startServer();
