import React, { useEffect } from "react"
import { Github, Linkedin, Mail, ArrowRight, FileText, Sparkles, Code2, Terminal } from "lucide-react"

export default function Hero({ data }) {
  useEffect(() => {
    if (window.particlesJS) {
      window.particlesJS("particles-js", {
        "particles": {
          "number": { "value": 45, "density": { "enable": true, "value_area": 1000 } },
          "color": { "value": ["#ff8f1f", "#38bdf8", "#34d399", "#a855f7"] },
          "shape": { "type": "circle" },
          "opacity": { "value": 0.5, "random": true },
          "size": { "value": 4, "random": true },
          "line_linked": { "enable": true, "distance": 150, "color": "#38bdf8", "opacity": 0.2, "width": 1 },
          "move": { "enable": true, "speed": 1.8, "random": true }
        },
        "interactivity": {
          "detect_on": "canvas",
          "events": { "onhover": { "enable": true, "mode": "grab" }, "onclick": { "enable": true, "mode": "push" }, "resize": true }
        },
        "retina_detect": true
      });
    }
  }, [])

  return (
    <section id="home" className="hero-section" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", padding: "10rem 2rem 6rem", overflow: "hidden" }}>
      <div id="particles-js"></div>
      
      <div style={{ position: "absolute", top: "15%", left: "10%", width: "350px", height: "350px", background: "radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%)", borderRadius: "50%", filter: "blur(60px)", pointerEvents: "none" }}></div>
      <div style={{ position: "absolute", bottom: "10%", right: "10%", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)", borderRadius: "50%", filter: "blur(70px)", pointerEvents: "none" }}></div>

      <div className="container hero-stage" style={{ position: "relative", zIndex: 2 }}>
        <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "4rem", alignItems: "center" }}>
          
          <div className="hero-content">
            <div className="hero-chip" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(56, 189, 248, 0.12)", color: "#38bdf8", padding: "0.5rem 1.2rem", borderRadius: "50px", fontSize: "0.9rem", fontWeight: 600, marginBottom: "1.8rem", border: "1px solid rgba(56, 189, 248, 0.3)", boxShadow: "0 0 25px rgba(56,189,248,0.15)" }}>
              <Sparkles size={16} /> Welcome to my Portfolio
            </div>

            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "4rem", fontWeight: 800, lineHeight: 1.1, marginBottom: "1.2rem", letterSpacing: "-1.5px" }}>
              {data.firstName} <span className="hero-name-accent">{data.lastName}</span>
            </h1>

            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "1.5rem" }}>
              <Terminal size={22} style={{ color: "#ff8f1f" }} />
              <h2 style={{ fontSize: "1.5rem", fontWeight: 600, color: "var(--text-main)" }}>{data.subtitle}</h2>
            </div>

            <p className="hero-intro" style={{ color: "var(--text-muted)", fontSize: "1.12rem", marginBottom: "2.5rem", lineHeight: "1.8", maxWidth: "620px" }}>
              {data.intro}
            </p>

            <div className="hero-actions" style={{ display: "flex", gap: "1.2rem", marginBottom: "3rem", flexWrap: "wrap" }}>
              <a href="#contact" className="btn-primary-custom" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "linear-gradient(135deg, #ff8f1f 0%, #f59e0b 100%)", color: "#fff", padding: "0.9rem 2.2rem", borderRadius: "14px", fontWeight: 600, boxShadow: "0 10px 30px rgba(255, 143, 31, 0.4)", transition: "all 0.3s ease" }}>
                Get In Touch <ArrowRight size={18} />
              </a>
              <a href="#projects" className="btn-outline-custom" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(22, 32, 50, 0.7)", backdropFilter: "blur(10px)", color: "#fff", border: "1px solid rgba(56, 189, 248, 0.3)", padding: "0.9rem 2.2rem", borderRadius: "14px", fontWeight: 600, transition: "all 0.3s ease" }}>
                View Work
              </a>
              <a href={data.resumeUrl || "/assets/resume.pdf"} target="_blank" rel="noopener noreferrer" download="Fardin-Ahmad-Resume.pdf" className="btn-outline-custom" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(22, 32, 50, 0.7)", backdropFilter: "blur(10px)", color: "#fff", border: "1px solid rgba(168, 85, 247, 0.3)", padding: "0.9rem 2.2rem", borderRadius: "14px", fontWeight: 600, transition: "all 0.3s ease" }}>
                <FileText size={18} /> Resume
              </a>
            </div>

            <div className="hero-socials" style={{ display: "flex", gap: "1.2rem" }}>
              <a href="https://github.com/fardin007n" target="_blank" rel="noopener noreferrer" aria-label="GitHub" style={{ width: "48px", height: "48px", borderRadius: "14px", background: "#162032", border: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#94a3b8", transition: "all 0.3s ease" }}>
                <Github size={22} />
              </a>
              <a href="https://www.linkedin.com/in/fardin-ahmad-946674251" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" style={{ width: "48px", height: "48px", borderRadius: "14px", background: "#162032", border: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#94a3b8", transition: "all 0.3s ease" }}>
                <Linkedin size={22} />
              </a>
              <a href="mailto:ahmad987fardin@gmail.com" aria-label="Email" style={{ width: "48px", height: "48px", borderRadius: "14px", background: "#162032", border: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#94a3b8", transition: "all 0.3s ease" }}>
                <Mail size={22} />
              </a>
            </div>
          </div>

          <div className="hero-visual" style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
            <div className="hero-portrait-shell" style={{ position: "relative", width: "360px", height: "440px", borderRadius: "32px", background: "linear-gradient(135deg, rgba(255,143,31,0.4), rgba(56,189,248,0.4), rgba(168,85,247,0.4))", padding: "4px", boxShadow: "0 25px 60px rgba(0,0,0,0.7), 0 0 40px rgba(56,189,248,0.25)" }}>
              
              <div className="hero-portrait-card" style={{ width: "100%", height: "100%", borderRadius: "30px", overflow: "hidden", background: "#162032" }}>
                <img 
                  className="hero-portrait-image" 
                  src={data.image} 
                  alt="Fardin Ahmad portrait" 
                  style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s ease" }}
                />
              </div>

              <div className="hero-tag hero-tag-top" style={{ position: "absolute", top: "-22px", right: "-25px", background: "rgba(17, 24, 39, 0.95)", backdropFilter: "blur(12px)", border: "1px solid rgba(56, 189, 248, 0.4)", padding: "0.65rem 1.3rem", borderRadius: "50px", fontSize: "0.88rem", fontWeight: 700, color: "#38bdf8", boxShadow: "0 15px 30px rgba(0,0,0,0.5)", display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#38bdf8", boxShadow: "0 0 10px #38bdf8" }}></span> Open to Work
              </div>

              <div className="hero-tag hero-tag-bottom" style={{ position: "absolute", bottom: "-22px", left: "-25px", background: "rgba(17, 24, 39, 0.95)", backdropFilter: "blur(12px)", border: "1px solid rgba(255, 143, 31, 0.4)", padding: "0.65rem 1.3rem", borderRadius: "50px", fontSize: "0.88rem", fontWeight: 700, color: "#ff8f1f", boxShadow: "0 15px 30px rgba(0,0,0,0.5)", display: "flex", alignItems: "center", gap: "6px" }}>
                <Code2 size={16} /> MERN Developer
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
