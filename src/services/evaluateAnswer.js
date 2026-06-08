import axios from "axios";

const API_KEY = process.env.REACT_APP_GEMINI_API_KEY;

export const evaluateAnswerWithAI = async (question, answer) => {
  try {
    const prompt = `
Evaluate this interview answer.

Question: ${question}
Answer: ${answer}

Return:
Score: (1-10)
Strengths: ...
Weaknesses: ...
Improvement: ...
`;

    const res = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
      {
        contents: [{ parts: [{ text: prompt }] }]
      }
    );

    const text =
      res?.data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

    return {
      score: parseInt(text.match(/Score:\s*(\d+)/i)?.[1] || 6),
      strengths: text.match(/Strengths:\s*(.*)/i)?.[1] || "Good attempt",
      weaknesses: text.match(/Weaknesses:\s*(.*)/i)?.[1] || "Needs improvement",
      improvement: text.match(/Improvement:\s*(.*)/i)?.[1] || "Practice more"
    };
  } catch (err) {
    return {
      score: 6,
      strengths: "Good attempt",
      weaknesses: "Incomplete answer",
      improvement: "Add more explanation"
    };
  }
};