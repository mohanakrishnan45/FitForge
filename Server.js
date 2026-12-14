
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { GoogleGenAI } = require("@google/genai");

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

// HOME ROUTE
app.get("/", (req, res) => {
  res.send("FitForge AI Backend is running!");
});

// CHAT ROUTE
app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        error: "Message is required"
      });
    }

    let response;
    const attempts = 3;

    for (let i = 1; i <= attempts; i++) {
      try {
        console.log(`Gemini request - Attempt ${i}`);

        response = await ai.models.generateContent({
         model: "gemini-3.6-flash",
          contents: message,
          config: {
            systemInstruction:
              "You are FitForge AI, a friendly nutrition and fitness assistant. Answer questions about calories, protein, food, weight loss, muscle gain and healthy eating. Give simple, clear answers. Never encourage extreme diets. Explain that calorie values are estimates."
          }
        });

        break;

      } catch (error) {
        console.log(`Attempt ${i} failed:`, error.message);

        if (i === attempts) {
          throw error;
        }

        const delay = 2000 * Math.pow(2, i - 1);

        console.log(
          `Retrying after ${delay / 1000} seconds...`
        );

        await new Promise(resolve =>
          setTimeout(resolve, delay)
        );
      }
    }

    res.json({
      reply: response.text
    });

  } catch (error) {
    console.error("Gemini error:", error.message);

    res.status(503).json({
      error: "FitForge AI is temporarily busy. Please try again in a few seconds."
    });
  }
});

// SERVER
app.listen(5000, () => {
  console.log("FitForge AI server running on port 5000");
});
