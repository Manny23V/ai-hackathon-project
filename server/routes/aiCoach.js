import express from "express";
import dotenv from "dotenv";
import { InferenceClient } from "@huggingface/inference";

dotenv.config();

const router = express.Router();

// Initialize Hugging Face Inference client
const client = new InferenceClient(process.env.HF_TOKEN);

router.post("/", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) return res.status(400).json({ error: "Message is required" });

    // Prepare messages for multi-turn chat
    // history should be an array of { role: "user" | "assistant", content: "..." }
    const messages = [
    {
        role: "system",
        content: "You are a friendly, gamified savings coach. Give short, concise advice in 2-3 sentences max. Use emojis and keep it positive."
    },
    ...(Array.isArray(history) ? history : []),
    { role: "user", content: message },
    ];


    // Call the DeepSeek-V3 model via Novita provider
    const chatCompletion = await client.chatCompletion({
      provider: "novita",
      model: "deepseek-ai/DeepSeek-V3",
      messages,
      parameters: {
        max_new_tokens: 60, // try 50-80 for short responses
        temperature: 0.8,
      },
    });

    // Get the assistant's reply
    const reply =
      chatCompletion.choices?.[0]?.message?.content ||
      "Sorry, I couldn’t generate a response.";

    res.json({ reply });
  } catch (err) {
    console.error("Error in AI route:", err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
