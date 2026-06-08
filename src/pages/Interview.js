import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Interview() {
  const navigate = useNavigate();

  const questions =
    JSON.parse(localStorage.getItem("questions")) || [
      "Tell me about yourself",
      "What are your strengths?",
      "Why should we hire you?",
      "Explain your strongest project"
    ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [questionScore, setQuestionScore] = useState(null);
  const [totalScore, setTotalScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(120);

  useEffect(() => {
    if (timeLeft <= 0) {
      submitAnswer();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const evaluateAnswer = (text) => {
    const words = text.trim().split(/\s+/).length;

    if (words > 80) {
      return {
        score: 9,
        feedback:
          "Excellent answer. Detailed and well explained."
      };
    }

    if (words > 40) {
      return {
        score: 7,
        feedback:
          "Good answer. Try adding more examples."
      };
    }

    if (words > 15) {
      return {
        score: 5,
        feedback:
          "Average answer. More details are needed."
      };
    }

    return {
      score: 3,
      feedback:
        "Very short answer. Explain your thoughts clearly."
    };
  };

  const submitAnswer = () => {
    if (!answer.trim()) {
      alert("Please enter your answer");
      return;
    }

    const result = evaluateAnswer(answer);

    setQuestionScore(result.score);
    setFeedback(result.feedback);

    const updatedScore =
      totalScore + result.score;

    setTotalScore(updatedScore);
  };

  const nextQuestion = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);

      setAnswer("");
      setFeedback("");
      setQuestionScore(null);
      setTimeLeft(120);
    } else {
      const finalPercentage = Math.round(
        ((totalScore / (questions.length * 10)) *
          100)
      );

      localStorage.setItem(
        "interviewScore",
        finalPercentage
      );

      const attempts =
        Number(
          localStorage.getItem("attemptCount")
        ) || 0;

      localStorage.setItem(
        "attemptCount",
        attempts + 1
      );

      navigate("/report");
    }
  };

  const progress =
    ((currentQuestion + 1) / questions.length) *
    100;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1>🎤 AI Mock Interview</h1>

        <div style={styles.progressBar}>
          <div
            style={{
              ...styles.progressFill,
              width: `${progress}%`
            }}
          />
        </div>

        <p>
          Question {currentQuestion + 1} of{" "}
          {questions.length}
        </p>

        <h3 style={styles.question}>
          {questions[currentQuestion]}
        </h3>

        <div style={styles.timer}>
          ⏳ Time Left: {timeLeft}s
        </div>

        <textarea
          rows="8"
          placeholder="Type your answer..."
          value={answer}
          onChange={(e) =>
            setAnswer(e.target.value)
          }
          style={styles.textarea}
        />

        <p>
          Words:{" "}
          {answer.trim()
            ? answer.trim().split(/\s+/).length
            : 0}
        </p>

        <button
          onClick={submitAnswer}
          style={styles.submitBtn}
        >
          Submit Answer
        </button>

        {questionScore !== null && (
          <div style={styles.feedbackCard}>
            <h3>
              Score: {questionScore}/10
            </h3>

            <p>{feedback}</p>

            <button
              onClick={nextQuestion}
              style={styles.nextBtn}
            >
              {currentQuestion + 1 ===
              questions.length
                ? "Finish Interview"
                : "Next Question"}
            </button>
          </div>
        )}

        <div style={styles.scoreBox}>
          Current Total Score: {totalScore}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background:
      "linear-gradient(135deg,#EEF2FF,#F8FAFC)",
    padding: "30px",
    fontFamily: "Segoe UI, sans-serif",
  },

  card: {
    maxWidth: "850px",
    margin: "auto",
    background: "white",
    padding: "30px",
    borderRadius: "20px",
    boxShadow:
      "0 10px 25px rgba(0,0,0,0.1)",
  },

  progressBar: {
    height: "12px",
    background: "#E5E7EB",
    borderRadius: "10px",
    marginBottom: "15px",
  },

  progressFill: {
    height: "100%",
    background: "#4F46E5",
    borderRadius: "10px",
  },

  question: {
    color: "#1E293B",
    marginBottom: "20px",
  },

  timer: {
    fontWeight: "bold",
    color: "#EF4444",
    marginBottom: "15px",
  },

  textarea: {
    width: "100%",
    padding: "15px",
    borderRadius: "12px",
    border: "1px solid #D1D5DB",
    fontSize: "15px",
    boxSizing: "border-box",
  },

  submitBtn: {
    marginTop: "15px",
    background: "#4F46E5",
    color: "white",
    border: "none",
    padding: "12px 25px",
    borderRadius: "10px",
    cursor: "pointer",
  },

  feedbackCard: {
    marginTop: "20px",
    background: "#F8FAFC",
    padding: "20px",
    borderRadius: "15px",
  },

  nextBtn: {
    marginTop: "10px",
    background: "#22C55E",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "10px",
    cursor: "pointer",
  },

  scoreBox: {
    marginTop: "25px",
    fontWeight: "bold",
    color: "#4F46E5",
  },
};

export default Interview;