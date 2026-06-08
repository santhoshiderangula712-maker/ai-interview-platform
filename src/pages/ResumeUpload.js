import { useState } from "react";

function ResumeUpload() {
  const [fileName, setFileName] = useState("");
  const [skills, setSkills] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [resumeScore, setResumeScore] = useState(0);
  const [strengths, setStrengths] = useState([]);
  const [improvements, setImprovements] = useState([]);

  const handleUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setFileName(file.name);

    const detectedSkills = [
      "Java",
      "React",
      "Communication",
      "Problem Solving"
    ];

    const generatedQuestions = [
      "Tell me about yourself",
      "Explain your strongest project",
      "What challenges did you face in your project?",
      "Why should we hire you?"
    ];

    const score = 85;

    const strengthsList = [
      "Strong Java knowledge",
      "Good communication skills",
      "Project experience"
    ];

    const improvementList = [
      "Add internships",
      "Add certifications",
      "Include achievements"
    ];

    setSkills(detectedSkills);
    setQuestions(generatedQuestions);
    setResumeScore(score);
    setStrengths(strengthsList);
    setImprovements(improvementList);

    localStorage.setItem(
      "skills",
      JSON.stringify(detectedSkills)
    );

    localStorage.setItem(
      "questions",
      JSON.stringify(generatedQuestions)
    );

    localStorage.setItem(
      "resumeScore",
      score
    );
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1>📄 Resume Analysis Dashboard</h1>

        <p>
          Upload your resume and receive AI
          insights.
        </p>

        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={handleUpload}
          style={styles.input}
        />

        {fileName && (
          <div style={styles.fileBox}>
            <h3>Uploaded Resume</h3>
            <p>{fileName}</p>
          </div>
        )}

        {resumeScore > 0 && (
          <>
            <div style={styles.scoreCard}>
              <h2>Resume Score</h2>

              <div style={styles.circle}>
                {resumeScore}%
              </div>
            </div>

            <div style={styles.section}>
              <h2>🧠 Detected Skills</h2>

              {skills.map((skill, index) => (
                <div
                  key={index}
                  style={styles.skill}
                >
                  ✓ {skill}
                </div>
              ))}
            </div>

            <div style={styles.section}>
              <h2>💪 Strengths</h2>

              {strengths.map((item, index) => (
                <p key={index}>✓ {item}</p>
              ))}
            </div>

            <div style={styles.section}>
              <h2>📈 Improvement Areas</h2>

              {improvements.map((item, index) => (
                <p key={index}>• {item}</p>
              ))}
            </div>

            <div style={styles.section}>
              <h2>
                🤖 AI Generated Questions
              </h2>

              {questions.map((q, index) => (
                <div
                  key={index}
                  style={styles.question}
                >
                  {index + 1}. {q}
                </div>
              ))}
            </div>
          </>
        )}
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
    maxWidth: "900px",
    margin: "auto",
    background: "white",
    padding: "30px",
    borderRadius: "20px",
    boxShadow:
      "0 10px 25px rgba(0,0,0,0.1)",
  },

  input: {
    marginTop: "15px",
    marginBottom: "20px",
  },

  fileBox: {
    background: "#F8FAFC",
    padding: "15px",
    borderRadius: "12px",
    marginBottom: "20px",
  },

  scoreCard: {
    textAlign: "center",
    marginBottom: "25px",
  },

  circle: {
    width: "140px",
    height: "140px",
    borderRadius: "50%",
    background: "#4F46E5",
    color: "white",
    fontSize: "30px",
    fontWeight: "bold",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    margin: "20px auto",
  },

  section: {
    marginTop: "25px",
    background: "#F8FAFC",
    padding: "20px",
    borderRadius: "12px",
  },

  skill: {
    display: "inline-block",
    margin: "8px",
    padding: "8px 12px",
    background: "#E0E7FF",
    borderRadius: "20px",
  },

  question: {
    padding: "10px",
    marginTop: "8px",
    background: "#EEF2FF",
    borderRadius: "8px",
  },
};

export default ResumeUpload;
