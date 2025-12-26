import express from "express";
import Student from "../models/student.js";
import User from "../models/user.js";
import StudentPerformance from "../models/Performance.js";

const router = express.Router();

// Extract name from message (e.g., "future plan of Aman Sharma")
function extractName(msg) {
  const words = msg.split(" ");
  const index = words.indexOf("of");

  if (index !== -1 && words[index + 1]) {
    return words.slice(index + 1).join(" ").trim();
  }
  return null;
}

// AI ROUTE (NAME BASED)
router.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;
    const msg = message.toLowerCase();

    // 1️⃣ GREETINGS
    if (["hi", "hello", "hey", "hii"].includes(msg.trim())) {
      return res.json({
        reply: `Hii, this is ASTRA AI 🤖. How can I help you?`
      });
    }

    // 2️⃣ Extract student name from message
    const extractedName = extractName(message);

    if (extractedName) {
      console.log("Extracted Name →", extractedName);

      // Find user by name
      const user = await User.findOne({
        name: { $regex: extractedName, $options: "i" }
      });

      if (!user) {
        return res.json({ reply: `No student found named "${extractedName}".` });
      }

      const student = await Student.findOne({ userId: user._id });

      if (!student) {
        return res.json({ reply: `No student profile found for "${extractedName}".` });
      }

      // Handle "future plan"
      if (msg.includes("future")) {
        return res.json({
          reply: `Based on ${user.name}'s current performance (${student.performanceScore} score), a suitable future plan could be:

🌟 **Recommended Path:** Continue developing strong academic habits.
📘 **Focus Area:** ${student.riskLevel === "low" ? "Advanced subjects" : "Foundation strengthening"}
🎯 **Goal:** Improve consistency & career readiness.

Want detailed guidance for ${user.name}?`
        });
      }
    }

    // 3️⃣ GENERAL FALLBACK
    return res.json({
      reply: `I got your message: "${message}".  
Ask me about *future plan of <name>*, attendance, marks, behaviour, or risk level.`
    });

  } catch (err) {
    console.error(err);
    return res.json({ reply: "Offline AI Error." });
  }
});

export default router;
