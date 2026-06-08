import axios from "axios";

const API_KEY = process.env.REACT_APP_GEMINI_API_KEY;

export const analyzeResumeAI = async (resumeText) => {
  try {
    const prompt = `
Extract skills and generate 4 interview questions.

Return ONLY in this format:
Skills: Java, React
Questions:
- question 1
- question 2
- question 3
- question 4

Resume:
${resumeText}
`;

    const res = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
      {
        contents: [{ parts: [{ text: prompt }] }]
      }
    );

    const text =
      res?.data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

    const skillsMatch = text.match(/Skills:(.*)/i);
    const questionMatches = text.match(/-\s(.+)/g);

    return {
      skills: skillsMatch
        ? skillsMatch[1].split(",").map(s => s.trim())
        : ["Java", "Communication"],

      questions: questionMatches
        ? questionMatches.map(q => q.replace("- ", ""))
        : [
            "Tell me about yourself",
            "Explain your project",
            "Why should we hire you?",
            "What are your strengths?"
          ]
    };
  } catch (err) {
    return {
      skills: ["Java", "Communication"],
      questions: [
        "Tell me about yourself",
        "Explain your project",
        "Why should we hire you?",
        "What are your strengths?"
      ]
    };
  }
};