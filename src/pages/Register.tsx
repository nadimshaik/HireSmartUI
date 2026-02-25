import { useState } from "react";
import { registerUser } from "../api/authApi";
import { useNavigate } from "react-router-dom";
import { validateEmail, validatePassword } from "../utils/validation";

// interface RegisterProps {
//   onSwitchToLogin: () => void;
// }

const Register = () => {
  const [success, setSuccess] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [nameError, setNameError] = useState("");
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value });

    if (name === "email") {
      setEmailError(validateEmail(value));
    }

    if (name === "password") {
      setPasswordError(validatePassword(value));
    }

    if (name === "name") {
      setNameError(value ? "" : "Name is required");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await registerUser(form);

    if (res.user) {
      setError(""); // clear errors
      setSuccess("Registered successfully! Redirecting to login...");
      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } else {
      setError(res.error);
    }
  };

  const isFormValid =
    form.name &&
    form.email &&
    form.password &&
    !emailError &&
    !passwordError &&
    !nameError;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>HireSmartAI 🚀</h2>
        <p style={styles.subtitle}>Create your account</p>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            style={styles.input}
          />
          {nameError && <p style={styles.validation}>{nameError}</p>}

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            style={styles.input}
          />
          {emailError && <p style={styles.validation}>{emailError}</p>}

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            style={styles.input}
          />
          {passwordError && <p style={styles.validation}>{passwordError}</p>}

          <button
            type="submit"
            style={{
              ...styles.button,
              opacity: isFormValid ? 1 : 0.5,
              cursor: isFormValid ? "pointer" : "not-allowed",
            }}
            disabled={!isFormValid}
          >
            Register
          </button>
        </form>
        <p style={styles.switchText}>
          Already have an account?{" "}
          <span style={styles.link} onClick={() => navigate("/login")}>
            Login
          </span>
        </p>
        {success && (
          <div style={{ ...styles.error, background: "#065f46" }}>
            {success}
          </div>
        )}
      </div>
    </div>
  );
};

export default Register;

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #1f2937, #111827)",
  },
  card: {
    width: "350px",
    padding: "30px",
    borderRadius: "12px",
    background: "#1f2937",
    boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
    color: "white",
  },
  title: {
    textAlign: "center",
    marginBottom: "5px",
  },
  subtitle: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#9ca3af",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #374151",
    background: "#111827",
    color: "white",
  },
  button: {
    padding: "10px",
    borderRadius: "6px",
    border: "none",
    background: "#10b981",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
  },
  error: {
    background: "#7f1d1d",
    padding: "10px",
    borderRadius: "6px",
    marginBottom: "15px",
  },
  switchText: {
    marginTop: "15px",
    textAlign: "center",
    fontSize: "14px",
  },
  link: {
    color: "#3b82f6",
    cursor: "pointer",
    fontWeight: "bold",
  },
  validation: {
    color: "#f87171",
    fontSize: "12px",
    marginTop: "-10px",
  },
};
