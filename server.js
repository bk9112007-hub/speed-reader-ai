require("dotenv").config();
const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

app.post("/summarize", async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ summary: "No text provided." });
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "Summarize the following text clearly and concisely." },
        { role: "user", content: text }
      ]
    });

    res.json({
      summary: completion.choices[0].message.content
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ summary: "Error generating summary." });
  }
});

app.listen(3000, () => {
  console.log("🚀 Server running at http://localhost:3000");
});
