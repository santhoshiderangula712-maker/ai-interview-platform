export const evaluateAnswerWithAI = async (question, answer) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const length = answer.trim().length;

      let score = 0;
      let feedback = "";

      if (length < 20) {
        score = 4;
        feedback = "Answer is too short. Try adding more details.";
      } else if (length < 60) {
        score = 6;
        feedback = "Good attempt. Add examples to improve.";
      } else {
        score = 9;
        feedback = "Excellent answer! Well structured and clear.";
      }

      resolve({ score, feedback });
    }, 800);
  });
};