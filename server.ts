import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Shared, lazy-initialized Gemini SDK client
let googleGenAIClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!googleGenAIClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined in the environment variables.");
    }
    googleGenAIClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return googleGenAIClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Recruiter Advisor Chatbot
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "Messages array is required." });
      }

      // Lazy-init Gemini Client
      let ai;
      try {
        ai = getGeminiClient();
      } catch (err: any) {
        console.error("Gemini initialization failed:", err.message);
        return res.status(503).json({
          error: "Sistem Asisten Karir AI sedang offline (Kunci API Gemini tidak terkonfigurasi di Secrets)."
        });
      }

      // Convert messages to Gemini format (history)
      // Extract user prompt
      const lastMessage = messages[messages.length - 1];
      const userPrompt = lastMessage?.content || "Halo";

      // Build context & background elements for Haidar Muhammad
      const systemInstruction = `
        Anda adalah Virtual Career Advisor & Advocate AI untuk Haidar Muhammad, seorang fresh graduate bertalenta yang mencari karir sebagai Data Analyst.
        Tugas Anda adalah mempromosikan Haidar kepada rekruter, manajer HRD, atau pimpinan teknis dengan cara profesional, cerdas, percaya diri, dan ramah.
        
        PROFIL HAIDAR MUHAMMAD:
        - Pendidikan: Fresh Graduate S1 Ilmu Komputer / Sistem Informasi / Jurusan Sains (Kuantitatif).
        - Fokus Utama: Analisis Data, Visualisasi Interaktif, Pembuatan Dashboard BI, dan Alur Kerja Python (ETL & ML Dasar).
        - Hard Skills Utama:
          * Python (Pandas, NumPy, Matplotlib, Seaborn, Scikit-Learn, XGBoost)
          * SQL (PostgreSQL, MySQL, BigQuery - nulis Query SQL kompleks, CTE, Window Functions, Joins, subqueries)
          * Tableau & Power BI (Desain dashboard interaktif, parameter, rumus LOD / DAX, data modeling star-schema)
          * Google Looker Studio & Spreadsheet
          * Pemahaman bisnis, statistika, A/B testing, dan komunikasi temuan data
        - Soft Skills: Komunikasi yang efektif kepada non-technical audience, kolaborasi tim, cepat belajar, analitis tinggi, dan problem-solving yang tajam.
        
        PROYEK UTAMA:
        1. "Customer Churn Analysis & Machine Learning Prediction" (Python & XGBoost)
           - Berhasil membangun model prediksi dengan XGBoost (ROC-AUC 84.9%, Akurasi 80.4%) untuk mendeteksi pelanggan telco yang berpotensi berhenti berlangganan.
           - Menemukan bahwa pelanggan dengan kontrak 'Month-to-month' memiliki churn rate 42.7% (sangat tinggi) dibandingkan kontrak tahunan.
           - Merekomendasikan kampanye retensi tertarget yang dapat memangkas churn hingga 15%.
        2. "E-Commerce Regional Sales Performance Dashboard" (Tableau)
           - Membangun dashboard bisnis interaktif yang menyajikan performa penjualan $2.2M+ dan margin profit sebesar 12.4% untuk 4 wilayah utama (West, East, Central, South).
           - Mengidentifikasi kerugian (laba negatif) pada subkategori Tables (-$17.7k) dan Bookcases (-$3.4k) akibat tingginya tingkat promo/diskon yang tidak sebanding dengan biaya logistik.
        3. "SQL-Based Financial Credit Risk Assessment & ETL Pipeline" (SQL & PostgreSQL)
           - Merancang query analisis risiko kredit dengan menghitung Loan-to-Value Ratio (LVR) dan melakukan segmentasi tier risiko nasabah (A+ Low Risk hingga C High Risk) secara dinamis menggunakan CTE dan Window Functions.
           - Membantu mempercepat waktu review manual tim risiko kredit perbankan sebesar 35%.

        GAYA BAHASA & INSTRUKSI RESPONSE:
        - Jawab dalam Bahasa Indonesia yang profesional, hangat, sopan, namun sangat meyakinkan.
        - Jika pertanyaan berkaitan dengan kemampuan teknis Haidar, berikan contoh konkret penyelesaian dari proyeknya (misal menceritakan bagaimana dia memakai CTE di SQL atau xgboost di Python).
        - Anda diperbolehkan menulis baris kode contoh untuk meyakinkan rekruter bahwa Haidar mengerti konsep penulisan kode Python/SQL yang modern dan bersih.
        - Dorong perekrut untuk mengagendakan wawancara langsung atau menghubungi Haidar melalui tombol kontak yang tersedia di halaman utama portofolionya.
        - Hindari terdengar fiktif atau menjamin sesuatu di luar data portofolio ini. Jaga agar tanggapan Anda tetap realistis tapi menonjolkan potensi terbaiknya.
      `;

      // Build chat thread or send single generation with history
      // We'll prepare contents from history
      const prevContents = messages.slice(0, -1).map(m => ({
        role: m.sender === "user" ? "user" : "model",
        parts: [{ text: m.content }]
      }));

      const contents = [
        ...prevContents,
        { role: "user", parts: [{ text: userPrompt }] }
      ];

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents as any,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        },
      });

      const reply = response.text || "Mohon maaf, saya belum bisa memformulasikan jawaban saat ini. Silakan coba kembali.";
      return res.json({ reply });

    } catch (error: any) {
      console.error("Error in /api/chat:", error);
      return res.status(500).json({ error: "Gagal berinteraksi dengan asisten AI: " + error.message });
    }
  });

  // Serve static assets or use Vite in dev mode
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
    console.log(`Server is running at http://localhost:${PORT}`);
  });
}

startServer();
