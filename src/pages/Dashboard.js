import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const email =
    localStorage.getItem("userEmail") || "Student";

  const handleLogout = () => {
    localStorage.removeItem("userEmail");
    navigate("/");
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>🚀 AI Interview Platform</h1>
        <p>
          Welcome, <b>{email}</b>
        </p>
      </div>

      <div style={styles.welcomeCard}>
        <h2>Welcome 👋</h2>
        <p>
          Choose an option to continue your preparation.
        </p>
      </div>

      <div style={styles.cardsContainer}>
        <div
          style={styles.card}
          onClick={() => navigate("/interview")}
        >
          <div style={styles.icon}>🎤</div>
          <h3>Start Interview</h3>
          <p>
            Begin AI-powered mock interview session
          </p>
        </div>

        <div
          style={styles.card}
          onClick={() => navigate("/resume")}
        >
          <div style={styles.icon}>📄</div>
          <h3>Upload Resume</h3>
          <p>
            Upload and analyze your resume
          </p>
        </div>

        <div
          style={styles.card}
          onClick={() => navigate("/report")}
        >
          <div style={styles.icon}>📊</div>
          <h3>View Report</h3>
          <p>
            Check your interview performance
          </p>
        </div>
      </div>

      <div style={styles.statsContainer}>
        <div style={styles.statCard}>
          <h2>
            {localStorage.getItem("attemptCount") || 0}
          </h2>
          <p>Interviews Completed</p>
        </div>

        <div style={styles.statCard}>
          <h2>
            {localStorage.getItem("resumeScore") || 0}%
          </h2>
          <p>Resume Score</p>
        </div>

        <div style={styles.statCard}>
          <h2>
            {localStorage.getItem("interviewScore") || 0}%
          </h2>
          <p>Interview Score</p>
        </div>
      </div>

      <button
        onClick={handleLogout}
        style={styles.logoutButton}
      >
        Logout
      </button>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    padding: "30px",
    background:
      "linear-gradient(135deg,#EEF2FF,#F8FAFC)",
    fontFamily: "Segoe UI, sans-serif",
  },

  header: {
    textAlign: "center",
    marginBottom: "25px",
  },

  welcomeCard: {
    background: "white",
    padding: "25px",
    borderRadius: "20px",
    textAlign: "center",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    marginBottom: "30px",
  },

  cardsContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "25px",
    flexWrap: "wrap",
    marginBottom: "35px",
  },

  card: {
    width: "280px",
    background: "white",
    borderRadius: "20px",
    padding: "25px",
    textAlign: "center",
    cursor: "pointer",
    transition: "0.3s",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
  },

  icon: {
    fontSize: "50px",
    marginBottom: "15px",
  },

  statsContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
    marginTop: "20px",
  },

  statCard: {
    width: "220px",
    background: "white",
    padding: "20px",
    borderRadius: "15px",
    textAlign: "center",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
  },

  logoutButton: {
    display: "block",
    margin: "40px auto",
    background: "#EF4444",
    color: "white",
    border: "none",
    padding: "12px 30px",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
  },
};

export default Dashboard;
