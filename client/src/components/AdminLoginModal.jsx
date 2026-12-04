import React, { useState } from "react"
import { Lock, ShieldCheck, X } from "lucide-react"

export default function AdminLoginModal({ isOpen, onClose, onLoginSuccess }) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  if (!isOpen) return null

  const handleLogin = (e) => {
    e.preventDefault()
    // Secure credentials check for Fardin
    if (username === "admin" && password === "fardin007") {
      onLoginSuccess()
      onClose()
    } else {
      setError("Invalid admin credentials. Access restricted.")
    }
  }

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "rgba(7, 9, 14, 0.85)",
      backdropFilter: "blur(12px)",
      zIndex: 2000,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "1rem"
    }}>
      <div style={{
        background: "#131b2e",
        border: "1px solid rgba(255, 143, 31, 0.3)",
        borderRadius: "24px",
        padding: "3rem",
        width: "100%",
        maxWidth: "420px",
        position: "relative",
        boxShadow: "0 25px 50px rgba(0,0,0,0.8)"
      }}>
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "1.5rem",
            right: "1.5rem",
            background: "transparent",
            color: "#94a3b8",
            cursor: "pointer"
          }}
        >
          <X size={20} />
        </button>

        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{
            width: "60px",
            height: "60px",
            borderRadius: "50%",
            background: "rgba(255, 143, 31, 0.15)",
            color: "#ff8f1f",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 1rem",
            border: "1px solid rgba(255, 143, 31, 0.3)"
          }}>
            <Lock size={26} />
          </div>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", marginBottom: "0.4rem" }}>Admin Gateway</h2>
          <p style={{ color: "#94a3b8", fontSize: "0.9rem" }}>Authorized personnel only</p>
        </div>

        {error && (
          <div style={{
            background: "rgba(239, 68, 68, 0.15)",
            border: "1px solid rgba(239, 68, 68, 0.3)",
            color: "#ef4444",
            padding: "0.8rem",
            borderRadius: "10px",
            fontSize: "0.88rem",
            marginBottom: "1.5rem",
            textAlign: "center"
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
          <div>
            <label style={{ display: "block", fontSize: "0.88rem", color: "#94a3b8", marginBottom: "0.4rem" }}>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              required
              style={{ width: "100%", background: "#0b0f19", border: "1px solid rgba(255,255,255,0.1)", padding: "0.9rem 1.2rem", borderRadius: "10px", color: "#fff" }}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: "0.88rem", color: "#94a3b8", marginBottom: "0.4rem" }}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
              style={{ width: "100%", background: "#0b0f19", border: "1px solid rgba(255,255,255,0.1)", padding: "0.9rem 1.2rem", borderRadius: "10px", color: "#fff" }}
            />
          </div>

          <button
            type="submit"
            style={{
              background: "linear-gradient(135deg, #ff8f1f, #f59e0b)",
              color: "#fff",
              padding: "1rem",
              borderRadius: "10px",
              fontWeight: 600,
              fontSize: "1rem",
              boxShadow: "0 4px 20px rgba(255, 143, 31, 0.4)",
              cursor: "pointer",
              marginTop: "0.5rem"
            }}
          >
            Authenticate & Login
          </button>
        </form>
      </div>
    </div>
  )
}
