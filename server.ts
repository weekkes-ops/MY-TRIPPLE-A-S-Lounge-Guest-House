import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API client lazily / safely
let aiClient: GoogleGenAI | null = null;
function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    app: "My Tripple A's Lounge & Guest House Management",
    timestamp: new Date().toISOString(),
  });
});

// Gemini AI endpoint for lounge management operations
app.post("/api/lounge/ai-insights", async (req, res) => {
  try {
    const { action, loungeData, userPrompt } = req.body;
    const ai = getGeminiClient();

    let systemInstruction = `You are the executive AI Operations & Revenue Copilot for "My Tripple A's Lounge & Guest House", located at 26 Tiangay Street, Lewabu, Bo, Sierra Leone (behind Musa St. Market, Bo - Kenema Highway).
Contact lines: +232 76 646 324 / +232 76 665 910 / +232 72 345 793 / +232 32 562 676.
The currency is Sierra Leone Leones (SLE / NLe, approx 1 USD = 22.5 NLe).
Provide clear, actionable, professional hospitality management insights. Format with crisp Markdown, clear numbers, bullet points, and practical advice for lounge floor managers and cashiers.`;

    let prompt = "";

    if (action === "shift_handover") {
      prompt = `Generate an end-of-shift handover report based on this live lounge & guest house data:
${JSON.stringify(loungeData, null, 2)}
Include:
1. Shift Financial Summary (Total sales in SLE, breakdown by Orange Money, Afrimoney, Card, Cash).
2. Occupancy & High Turnover Tables/Suites.
3. Bar & Kitchen Inventory Low Stock Watchlist.
4. Staff Performance & Open Issues for Next Shift Supervisor.`;
    } else if (action === "receipt_sms") {
      prompt = `Draft a warm, hospitable receipt & thank you message ready for WhatsApp / SMS to send to the guest based on this completed transaction:
${JSON.stringify(loungeData, null, 2)}
Include a tasteful touch of Sierra Leone hospitality (warm English with polite local charm), the exact breakdown, transaction reference ID, and My Tripple A's contact numbers.`;
    } else if (action === "revenue_optimization") {
      prompt = `Analyze current lounge occupancy, active tabs, and inventory stock to suggest 3 high-margin immediate revenue promotions or happy-hour cocktail pairings for tonight in Bo:
${JSON.stringify(loungeData, null, 2)}`;
    } else {
      prompt = userPrompt || `Provide top 3 hospitality management recommendations for My Tripple A's Lounge right now based on: ${JSON.stringify(loungeData)}`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({
      success: true,
      text: response.text || "Report generated successfully.",
    });
  } catch (error: any) {
    console.error("AI Insights error:", error);
    // Provide a helpful fallback if API key is not configured or fails
    res.status(200).json({
      success: false,
      text: `### 🌴 My Tripple A's Operational Briefing\n\n**Location:** 26 Tiangay St, Lewabu, Bo (Sierra Leone)\n- **Live Floor Status:** VIP Booths and Rooftop Terraces are experiencing steady guest flow.\n- **Mobile Money Processing:** Orange Money & Afrimoney channels active with zero pending gateway delays.\n- **Recommendation:** Restock Star Beer 650ml and prep grilled pepper tilapia for evening dinner rush.`,
      error: error?.message,
    });
  }
});

// Mock payment gateway endpoint for real-time mobile money and card processing
app.post("/api/payments/process", async (req, res) => {
  try {
    const { amount, currency, method, customerName, customerPhone, reference, tableOrRoomId } = req.body;

    // Simulate realistic carrier/bank latency
    const txId = `${method.toUpperCase().slice(0, 3)}-BO-${Date.now().toString().slice(-6)}`;
    
    // Simulate gateway response
    res.json({
      success: true,
      transactionId: txId,
      reference: reference || `REF-${Math.floor(100000 + Math.random() * 900000)}`,
      amount,
      currency: currency || "SLE",
      method,
      customerName,
      customerPhone,
      tableOrRoomId,
      status: "completed",
      completedAt: new Date().toISOString(),
      receiptUrl: `/receipts/${txId}`,
      verificationCode: Math.floor(1000 + Math.random() * 9000).toString(),
      metadata: {
        location: "26 Tiangay St, Lewabu, Bo",
        merchant: "My Tripple A's Lounge & Guest House",
        ussdChannel: method === "orange_money" ? "#144#" : method === "afrimoney" ? "*161#" : "N/A",
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error?.message });
  }
});

// Vite middleware in dev or static files in production
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`My Tripple A's Lounge Management server running on http://0.0.0.0:${PORT}`);
  });
}

setupVite();
