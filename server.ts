import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());
const PORT = 3000;

// Initialize Gemini Client with correct User-Agent rules
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    // Return null to allow peaceful mock fallback
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
};

// API evaluate endpoint proxy
app.post("/api/evaluate", async (req, res) => {
  const { question, answer, category } = req.body;

  if (!question || !answer) {
    return res.status(400).json({ error: "Question and answer are required parameters." });
  }

  const ai = getGeminiClient();

  if (!ai) {
    // Graceful offline fallback with helpful custom diagnostic feedback when API is missing
    const wordsCount = answer.trim().split(/\s+/).length;
    const placeholderCorrection = {
      score: Math.min(10, Math.max(4, Math.round(wordsCount / 12) + 2)),
      corrections: [
        "Ensure spelling is reviewable",
        "Tip: Maintain focus on structural grammar (In, On, At prepositions)",
        "Look into avoiding repetitive words like 'basically' or 'like'"
      ],
      suggestion: `Your typed statement: "${answer}" shows a solid baseline. Try starting with: "I'd love to share my experience with ${category === 'UI/UX' ? 'UI designs' : 'cloud setups'}..."`,
      pronunciationTips: "Note on key terms: Pronounce 'infrastructure' as in-fra-struc-ture (focus on 'struc' stress). Since you are offline/local, set up your GEMINI_API_KEY in the Secrets panel in AI Studio for absolute precision evaluations!",
      isOffline: true
    };
    return res.json(placeholderCorrection);
  }

  try {
    const prompt = `
You are Arun's Corporate Spoken English Coach. Arun is an MCA graduate, switching from digital marketing to UI/UX and Cloud engineering who has a Tamil Medium background. 
He is practicing spoken English directly via text-to-speech writing.

Please evaluate his answer to the following technical/behavioral interview question.
[Category]: ${category}
[Question]: ${question}
[Arun's Answer]: ${answer}

Provide constructive, compassionate feedback. Focus on fixing common Tamil-to-English grammar mistakes (e.g., subject-verb agreement or incorrect prepositions), corporate sentence rewrites, and specific phonetic tips to improve pronounciation of tech terms.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a professional, motivating mentor for Tamil-medium developers transitioning to foreign IT interviews. Return precise structured review evaluations.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: {
              type: Type.INTEGER,
              description: "Communication confidence score out of 10."
            },
            corrections: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Array of sentence grammar corrections or improvements."
            },
            suggestion: {
              type: Type.STRING,
              description: "A highly polished, alternate Corporate IT-matured style version of his raw answer."
            },
            pronunciationTips: {
              type: Type.STRING,
              description: "Clear phonetic phonetic suggestions for technical words used in his statement (e.g. AWS, Figma, Architecture)."
            }
          },
          required: ["score", "corrections", "suggestion", "pronunciationTips"]
        }
      }
    });

    const data = JSON.parse(response.text?.trim() || "{}");
    res.json(data);
  } catch (error: any) {
    console.error("Gemini Evaluation Failed", error);
    res.status(500).json({ error: "Gemini AI assessment is temporarily unavailable. Please retry shortly." });
  }
});

async function startServer() {
  // Vite Dev integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server launched successfully on port ${PORT}`);
  });
}

startServer();
