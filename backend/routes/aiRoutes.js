import express from "express";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();
const router = express.Router();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// temporary mock DB
const userDB = {
  user123: {
    name: "Nandini",
    semester: 4,
    attendance: {
      OS: 85,
      OOP: 92,
      Automata: 88,
    },
  },
};

// POST /api/ai/chat
router.post("/chat", async (req, res) => {
  try {
    const { user_id, message } = req.body;
    const user = userDB[user_id] || {};

    // 1️⃣ Rule-based attendance check
    if (message.toLowerCase().includes("attendance")) {
      for (let subject in user.attendance) {
        if (message.toLowerCase().includes(subject.toLowerCase())) {
          return res.json({
            reply: `Your ${subject} attendance is ${user.attendance[subject]}%.`,
          });
        }
      }
      return res.json({ reply: "Attendance data not found!" });
    }

    // 2️⃣ AI (OpenAI) Fallback
    const prompt = `You are UEI AI assistant. User data: ${JSON.stringify(
      user
    )}. User question: ${message}`;

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are a helpful education AI assistant." },
        { role: "user", content: prompt },
      ],
    });

    return res.json({ reply: response.choices[0].message.content });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ reply: "AI Engine Error" });
  }
});

export default router;
