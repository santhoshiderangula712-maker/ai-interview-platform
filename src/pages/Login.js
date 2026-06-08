import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    localStorage.setItem("userEmail", email);

    navigate("/dashboard");
  };

  return (
    <div style={styles.container}>
      <div style={styles.overlay}></div>

      <div style={styles.card}>
        <div style={styles.logo}>🚀</div>

        <h1 style={styles.title}>AI Interview Platform</h1>

        <p style={styles.subtitle}>
          Prepare smarter. Practice interviews with AI-powered feedback.
        </p>

        <input
          type="email"
          placeholder="📧 Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="🔒 Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button onClick={handleLogin} style={styles.button}>
          Login
        </button>

        <p style={styles.registerText}>
          Don't have an account?{" "}
          <Link to="/register" style={styles.link}>
            Register
          </Link>
        </p>

        <div style={styles.features}>
          <div style={styles.feature}>📄 Resume Analysis</div>
          <div style={styles.feature}>🎤 AI Mock Interview</div>
          <div style={styles.feature}>📊 Performance Reports</div>
          <div style={styles.feature}>🏆 Interview Readiness Score</div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg,#4F46E5,#7C3AED)",
    fontFamily: "Segoe UI, sans-serif",
    position: "relative",
    overflow: "hidden"
  },

  overlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    background:
      "radial-gradient(circle at top right, rgba(255,255,255,0.2), transparent 40%)"
  },

  card: {
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(15px)",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "25px",
    padding: "40px",
    width: "420px",
    textAlign: "center",
    color: "white",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
    zIndex: 1
  },

  logo: {
    fontSize: "50px",
    marginBottom: "10px"
  },

  title: {
    marginBottom: "10px"
  },

  subtitle: {
    marginBottom: "25px",
    opacity: 0.9
  },

  input: {
    width: "100%",
    padding: "14px",
    marginBottom: "15px",
    borderRadius: "12px",
    border: "none",
    outline: "none",
    fontSize: "15px",
    boxSizing: "border-box"
  },

  button: {
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: "none",
    cursor: "pointer",
    background: "#22C55E",
    color: "white",
    fontWeight: "bold",
    fontSize: "16px",
    transition: "0.3s"
  },

  registerText: {
    marginTop: "18px"
  },

  link: {
    color: "#FFD700",
    textDecoration: "none",
    fontWeight: "bold"
  },

  features: {
    marginTop: "25px",
    textAlign: "left"
  },

  feature: {
    marginBottom: "10px",
    fontSize: "14px"
  }
};

export default Login;
