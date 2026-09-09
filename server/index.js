import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import multer from "multer";
import { GoogleGenAI } from "@google/genai";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Serve static frontend assets built by Vite
const distPath = path.join(__dirname, "../dist");
app.use(express.static(distPath));

const upload = multer({
  storage: multer.memoryStorage(),
});

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error("❌ GEMINI_API_KEY is missing in .env file");
  process.exit(1);
}

const ai = new GoogleGenAI({
  apiKey,
});

app.post(
  "/api/analyze-crop",
  upload.single("image"),
  async (req, res) => {
    console.log("📥 Crop analysis request received");

    try {
      if (!req.file) {
        console.log("❌ No image uploaded");

        return res.status(400).json({
          success: false,
          message: "No crop image uploaded.",
        });
      }

      console.log(
        `📷 Image received: ${req.file.originalname} (${req.file.mimetype})`
      );

      const base64Image = req.file.buffer.toString("base64");

      const prompt = `
You are AgriSathi, an AI agriculture assistant helping Indian farmers.

Analyze the uploaded crop/plant image carefully.

Return ONLY valid JSON.
Do not use markdown.
Do not use code fences.
Do not write any explanation outside the JSON.

Use exactly this JSON structure:

{
  "disease": "Most likely disease or plant problem name",
  "problem": "Short description of the problem detected",
  "confidence": 0,
  "symptoms": [
    "Visible symptom 1",
    "Visible symptom 2",
    "Visible symptom 3"
  ],
  "cause": "Most likely possible cause",
  "treatment": [
    "Recommended action 1",
    "Recommended action 2"
  ],
  "prevention": [
    "Prevention tip 1",
    "Prevention tip 2"
  ],
  "uncertain": false
}

IMPORTANT RULES:

1. Analyze ONLY what is visible in the image.
2. Do not claim 100% certainty.
3. confidence must be a number between 0 and 100.
4. If the image is unclear, confidence should be low.
5. If you cannot confidently identify a disease, say "Uncertain crop health issue".
6. Set uncertain to true when confidence is below 70.
7. symptoms must contain short, practical visible symptoms.
8. treatment must contain practical management steps.
9. prevention must contain practical prevention tips.
10. Keep language simple and useful for an Indian farmer.
11. Do not recommend dangerous chemical use without appropriate caution.
12. If no disease or problem is clearly visible, say so.
13. Return valid JSON only.
`;

      const modelsToTry = ["gemini-3.6-flash", "gemini-flash-latest", "gemini-3.5-flash"];
      let response;
      let lastError;

      for (const modelName of modelsToTry) {
        try {
          console.log(`🤖 Sending image to Gemini (${modelName})...`);

          const geminiRequest = ai.models.generateContent({
            model: modelName,
            contents: [
              {
                inlineData: {
                  mimeType: req.file.mimetype,
                  data: base64Image,
                },
              },
              {
                text: prompt,
              },
            ],
          });

          const timeout = new Promise((_, reject) => {
            setTimeout(() => {
              reject(
                new Error(
                  "Gemini API request timed out after 60 seconds."
                )
              );
            }, 60000);
          });

          response = await Promise.race([
            geminiRequest,
            timeout,
          ]);

          console.log(`✅ Gemini (${modelName}) response received`);
          break;
        } catch (err) {
          console.warn(`⚠️ Gemini model ${modelName} failed:`, err.message);
          lastError = err;
        }
      }

      if (!response) {
        throw lastError || new Error("All Gemini models failed to respond.");
      }

      let analysisText = response.text?.trim();

      if (!analysisText) {
        console.log("❌ Gemini returned empty response");

        return res.status(500).json({
          success: false,
          message: "Gemini returned an empty analysis.",
        });
      }

      console.log("🧠 Raw Gemini response:");
      console.log(analysisText);

      // Remove accidental markdown code fences if Gemini adds them
      analysisText = analysisText
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/i, "")
        .replace(/\s*```$/i, "")
        .trim();

      let analysis;

      try {
        analysis = JSON.parse(analysisText);
      } catch (parseError) {
        console.error("❌ Could not parse Gemini JSON:");
        console.error(parseError);

        return res.status(500).json({
          success: false,
          message:
            "Gemini returned an invalid analysis format.",
          rawAnalysis: analysisText,
        });
      }

      // Make sure frontend always receives safe values
      const cleanAnalysis = {
        disease:
          typeof analysis.disease === "string"
            ? analysis.disease
            : "Uncertain crop health issue",

        problem:
          typeof analysis.problem === "string"
            ? analysis.problem
            : "A possible crop health issue was detected.",

        confidence:
          typeof analysis.confidence === "number"
            ? Math.max(
                0,
                Math.min(100, analysis.confidence)
              )
            : 0,

        symptoms: Array.isArray(analysis.symptoms)
          ? analysis.symptoms
          : [],

        cause:
          typeof analysis.cause === "string"
            ? analysis.cause
            : "The exact cause could not be determined from the image alone.",

        treatment: Array.isArray(analysis.treatment)
          ? analysis.treatment
          : [],

        prevention: Array.isArray(analysis.prevention)
          ? analysis.prevention
          : [],

        uncertain:
          typeof analysis.uncertain === "boolean"
            ? analysis.uncertain
            : true,
      };

      console.log("🌱 Crop analysis completed successfully");

      return res.json({
        success: true,
        analysis: cleanAnalysis,
      });
    } catch (error) {
      console.error("❌ Gemini analysis error:");
      console.error(error);

      return res.status(500).json({
        success: false,
        message: error?.message || "Crop analysis failed.",
        error:
          error?.message ||
          "Unknown Gemini API error occurred.",
      });
    }
  }
);

// Fallback for Single Page Application routing (serves index.html)
app.use((req, res, next) => {
  if (req.method !== "GET") return next();
  if (req.path.startsWith("/api/")) {
    return res.status(404).json({ success: false, message: "API endpoint not found" });
  }
  res.sendFile(path.join(distPath, "index.html"));
});

app.listen(PORT, () => {
  console.log(
    `🌱 AgriSathi backend running on http://localhost:${PORT}`
  );
});