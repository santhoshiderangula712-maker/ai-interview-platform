function Report() {
  const resumeScore =
    Number(localStorage.getItem("resumeScore")) || 0;

  const interviewScore =
    Number(localStorage.getItem("interviewScore")) || 0;

  const attempts =
    Number(localStorage.getItem("attemptCount")) || 0;

  const skills =
    JSON.parse(localStorage.getItem("skills")) || [];

  const finalScore = Math.round(
    resumeScore * 0.4 + interviewScore * 0.6
  );

  let performance = "Needs Improvement";
  let color = "#EF4444";

  if (finalScore >= 80) {
    performance = "Excellent";
    color = "#22C55E";
  } else if (finalScore >= 60) {
    performance = "Good";
    color = "#F59E0B";
  }

  const recommendations = [];

  if (resumeScore < 70)
    recommendations.push(
      "Improve resume quality and add more projects."
    );

  if (interviewScore < 70)
    recommendations.push(
      "Practice answering interview questions in detail."
    );

  if (recommendations.length === 0)
    recommendations.push(
      "Great work! Continue practicing consistently."
    );

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1>📊 Performance Report</h1>

        <div style={styles.scoreSection}>
          <div
            style={{
              ...styles.scoreCircle,
              background: color
            }}
          >
            {finalScore}%
          </div>

          <h2 style={{ color }}>
            {performance}
          </h2>

          <p>Overall Interview Readiness Score</p>
        </div>

        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <h3>📄 Resume Score</h3>
            <h2>{resumeScore}%</h2>
          </div>

          <div style={styles.statCard}>
            <h3>🎤 Interview Score</h3>
            <h2>{interviewScore}%</h2>
          </div>

          <div style={styles.statCard}>
            <h3>🔄 Attempts</h3>
            <h2>{attempts}</h2>
          </div>
        </div>

        <div style={styles.section}>
          <h2>🧠 Skills Detected</h2>

          {skills.length > 0 ? (
            skills.map((skill, index) => (
              <span
                key={index}
                style={styles.skill}
              >
                {skill}
              </span>
            ))
          ) : (
            <p>No skills detected</p>
          )}
        </div>

        <div style={styles.section}>
          <h2>💡 Recommendations</h2>

          {recommendations.map((item, index) => (
            <p key={index}>✓ {item}</p>
          ))}
        </div>

        <div style={styles.section}>
          <h2>🏆 Performance Summary</h2>

          <p>
            Resume contributes <b>40%</b> of
            the final score.
          </p>

          <p>
            Interview contributes <b>60%</b>{" "}
            of the final score.
          </p>

          <p>
            Final Readiness Score:{" "}
            <b>{finalScore}%</b>
          </p>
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
    fontFamily: "Segoe UI, sans-serif"
  },

  card: {
    maxWidth: "1000px",
    margin: "auto",
    background: "white",
    padding: "30px",
    borderRadius: "20px",
    boxShadow:
      "0 10px 25px rgba(0,0,0,0.1)"
  },

  scoreSection: {
    textAlign: "center",
    marginBottom: "30px"
  },

  scoreCircle: {
    width: "170px",
    height: "170px",
    borderRadius: "50%",
    color: "white",
    fontSize: "40px",
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "auto"
  },

  statsGrid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "20px",
    marginBottom: "30px"
  },

  statCard: {
    width: "250px",
    padding: "20px",
    background: "#F8FAFC",
    borderRadius: "15px",
    textAlign: "center"
  },

  section: {
    marginTop: "25px",
    background: "#F8FAFC",
    padding: "20px",
    borderRadius: "15px"
  },

  skill: {
    display: "inline-block",
    background: "#E0E7FF",
    padding: "8px 14px",
    margin: "6px",
    borderRadius: "20px"
  }
};

export default Report;
