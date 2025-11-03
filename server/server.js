import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { ChatOpenAI } from "@langchain/openai";

dotenv.config();
const model = new ChatOpenAI({
  openAIApiKey: process.env.OPENAI_API_KEY,
  modelName: "gpt-4o-mini", // or "gpt-4o"
});

const PORT = process.env.PORT || 3001;

const app = express();
app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.status(200).send("<p >financial guru api</p>");
});

// Specify api path to use, and router
import aiCoachRouter from "./routes/aiCoach.js";
app.use("/api/coach", aiCoachRouter);

app.post("/api/simulate", async (req, res) => {
  try {
    const { portfolio, marketData } = req.body;

    if (!portfolio || !marketData) {
      return res.status(400).json({ error: "Missing portfolio or marketData" });
    }

    // Construct prompt for LangChain
    const prompt = `
      You are a financial analyst. Analyze this portfolio based on the market data provided.
      Portfolio: ${JSON.stringify(portfolio)}
      Market Data: ${JSON.stringify(marketData)}

      Simulate the current total value, provide short insights about performance, 
      and give one recommendation for portfolio adjustment.
    `;

    const response = await model.invoke(prompt);

    // Compute raw portfolio value
    const totalValue = portfolio.reduce(
      (sum, asset) => sum + asset.amount * (marketData[asset.symbol] || 0),
      0
    );

    res.json({
      portfolioValue: `$${totalValue.toFixed(2)}`,
      aiAnalysis: response.content,
    });
  } catch (error) {
    console.error("❌ Simulation error:", error);
    res.status(500).json({ error: "Simulation failed." });
  }
});


app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
