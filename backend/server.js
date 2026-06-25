const express = require("express");
const cors = require("cors");
const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

const app = express();

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend Running Successfully");
});
app.post("/generate", async (req, res) => {
    console.log("Generate API Hit");
  try {
    const { role } = req.body;

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
    });

    const prompt = `
Generate 5 interview questions for a ${role}.
Return only the questions, one per line.
`;

    const result = await model.generateContent(prompt);
    const response = result.response.text();

    const questions = response
      .split("\n")
      .filter((q) => q.trim() !== "");

    res.json(questions);
  } 
catch (error) {
  console.log("FULL ERROR:");
  console.log(error);

  res.status(500).json({
    message: error.message,
  });
}
});
app.post("/feedback", async (req, res) => {
    res.json({ feedback: "Backend Connected Successfully" });
return;
     console.log("Feedback API Hit");
  try {
    const { question, answer } = req.body;

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
    });

    const prompt = `
Question: ${question}

Candidate Answer: ${answer}

Give:
1. Score out of 10
2. Strengths
3. Improvements

Keep response short and clear.
`;

    const result = await model.generateContent(prompt);
    const feedback = result.response.text();

    res.json({ feedback });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Error generating feedback",
    });
  }
});
app.listen(5000, () => {
  console.log("Server Started on Port 5000");
});