import React, { useState, useEffect } from "react"
import { Menu, X, ShieldAlert } from "lucide-react"

export default function Navbar({ onOpenAdmin }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav className={`navbar-custom ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-container">
        <a href="#home" className="navbar-brand">
          Fardin <span>Ahmad</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact" className="nav-cta">Hire Me</a>
          <button
            onClick={onOpenAdmin}
            style={{
              background: "rgba(139, 92, 246, 0.15)",
              color: "#a78bfa",
              border: "1px solid rgba(139, 92, 246, 0.3)",
              padding: "0.5rem 1rem",
              borderRadius: "50px",
              fontSize: "0.85rem",
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: "5px",
              cursor: "pointer"
            }}
            title="Admin Panel Login"
          >
            <ShieldAlert size={14} /> Admin
          </button>
        </div>

        <button 
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div style={{
          position: "absolute",
          top: "100%",
          left: 0,
          width: "100%",
          background: "var(--bg-secondary)",
          borderBottom: "1px solid var(--border-color)",
          padding: "1.5rem 2rem",
          display: "flex",
          flexDirection: "column",
          gap: "1rem"
        }}>
          <a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a>
          <a href="#skills" onClick={() => setMobileMenuOpen(false)}>Skills</a>
          <a href="#projects" onClick={() => setMobileMenuOpen(false)}>Projects</a>
          <a href="#experience" onClick={() => setMobileMenuOpen(false)}>Experience</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} style={{ color: "var(--accent-orange)" }}>Hire Me</a>
          <button
            onClick={() => { setMobileMenuOpen(false); onOpenAdmin(); }}
            style={{
              background: "rgba(139, 92, 246, 0.15)",
              color: "#a78bfa",
              border: "1px solid rgba(139, 92, 246, 0.3)",
              padding: "0.6rem",
              borderRadius: "10px",
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              cursor: "pointer"
            }}
          >
            <ShieldAlert size={16} /> Admin Portal
          </button>
        </div>
      )}
    </nav>
  )
}
