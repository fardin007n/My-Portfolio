import React, { useState } from "react"
import { Phone, Mail, Github, Linkedin, Send, MessageSquare } from "lucide-react"

export default function Contact() {
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = (e) => {
    setSubmitting(true)
  }

  return (
    <section id="contact" className="section" style={{ padding: "4rem 2rem", position: "relative" }}>
      <div style={{ position: "absolute", bottom: "10%", right: "10%", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(14,165,233,0.05) 0%, transparent 70%)", filter: "blur(80px)", pointerEvents: "none" }}></div>

      <div className="container" style={{ maxWidth: "1050px" }}>
        <div className="section-header" style={{ marginBottom: "2.5rem" }}>
          <span className="section-kicker" style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "0.78rem" }}>
            <MessageSquare size={13} /> Get In Touch
          </span>
          <h2 style={{ fontSize: "2.3rem", marginBottom: "0.4rem" }}>Project in mind? <span className="gradient-text">Let us talk.</span></h2>
          <p style={{ fontSize: "1rem" }}>Have an internship, freelance project, or MERN stack idea? Send a message and I will get back to you.</p>
        </div>

        <div className="contact-layout" style={{ display: "grid", gridTemplateColumns: "1fr 1.15fr", gap: "2rem", alignItems: "start" }}>
          
          <div className="contact-aside" style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
            <div className="contact-intro-card" style={{ background: "linear-gradient(145deg, #162032 0%, #0d131f 100%)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "18px", padding: "1.8rem", boxShadow: "0 10px 25px rgba(0,0,0,0.3)" }}>
              <span className="panel-chip" style={{ background: "rgba(20, 184, 166, 0.15)", color: "#14b8a6", padding: "0.25rem 0.8rem", borderRadius: "50px", fontSize: "0.75rem", fontWeight: 600, marginBottom: "0.8rem", display: "inline-block", border: "1px solid rgba(20, 184, 166, 0.3)" }}>
                Available For Work
              </span>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", marginBottom: "0.6rem", lineHeight: "1.3" }}>
                Let us turn your idea into a clean, responsive web experience.
              </h3>
              <p style={{ color: "var(--text-muted)", marginBottom: "1rem", fontSize: "0.88rem" }}>
                I am open to internships, freelance collaborations, and modern MERN projects where UI polish and reliable code matter.
              </p>
              <div className="contact-pulse-row" style={{ display: "flex", alignItems: "center", gap: "0.6rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#14b8a6", boxShadow: "0 0 8px #14b8a6" }}></span>
                <strong>Usually replies within 24 hours</strong>
              </div>
            </div>

            <div className="contact-info-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "0.85rem" }}>
              <div className="contact-info-card" style={{ background: "linear-gradient(145deg, #162032 0%, #0d131f 100%)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "14px", padding: "1.1rem" }}>
                <Phone size={18} color="#ff8f1f" style={{ marginBottom: "0.4rem" }} />
                <h4 style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginBottom: "0.15rem" }}>Phone</h4>
                <p><a href="tel:+917070645386" style={{ fontWeight: 600, fontSize: "0.85rem" }}>+91 7070645386</a></p>
              </div>
              <div className="contact-info-card" style={{ background: "linear-gradient(145deg, #162032 0%, #0d131f 100%)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "14px", padding: "1.1rem" }}>
                <Mail size={18} color="#ff8f1f" style={{ marginBottom: "0.4rem" }} />
                <h4 style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginBottom: "0.15rem" }}>Email</h4>
                <p><a href="mailto:ahmad987fardin@gmail.com" style={{ fontWeight: 600, fontSize: "0.8rem", wordBreak: "break-all" }}>ahmad987fardin@gmail.com</a></p>
              </div>
              <div className="contact-info-card" style={{ background: "linear-gradient(145deg, #162032 0%, #0d131f 100%)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "14px", padding: "1.1rem" }}>
                <Github size={18} color="#ff8f1f" style={{ marginBottom: "0.4rem" }} />
                <h4 style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginBottom: "0.15rem" }}>GitHub</h4>
                <p><a href="https://github.com/fardin007n" target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600, fontSize: "0.85rem" }}>fardin007n</a></p>
              </div>
              <div className="contact-info-card" style={{ background: "linear-gradient(145deg, #162032 0%, #0d131f 100%)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "14px", padding: "1.1rem" }}>
                <Linkedin size={18} color="#ff8f1f" style={{ marginBottom: "0.4rem" }} />
                <h4 style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginBottom: "0.15rem" }}>LinkedIn</h4>
                <p><a href="https://www.linkedin.com/in/fardin-ahmad-946674251" target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600, fontSize: "0.85rem" }}>Connect</a></p>
              </div>
            </div>
          </div>

          <div className="contact-form-shell" style={{ background: "linear-gradient(145deg, #162032 0%, #0d131f 100%)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "18px", padding: "2.2rem", boxShadow: "0 15px 35px rgba(0,0,0,0.3)" }}>
            <div className="form-heading" style={{ marginBottom: "1.4rem" }}>
              <span style={{ fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", color: "#f59e0b", letterSpacing: "1.5px" }}>Message Form</span>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", marginTop: "0.1rem" }}>Send a direct message</h3>
            </div>
            
            <form 
              action="https://formsubmit.co/ahmad987fardin@gmail.com" 
              method="POST" 
              onSubmit={handleSubmit}
            >
              <div className="form-group" style={{ marginBottom: "1rem" }}>
                <label htmlFor="contact-name" style={{ display: "block", fontSize: "0.82rem", fontWeight: 500, marginBottom: "0.3rem", color: "var(--text-muted)" }}>Name</label>
                <input id="contact-name" type="text" className="form-control" name="name" placeholder="Your Name" required style={{ width: "100%", background: "#0b0f19", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "9px", padding: "0.7rem 0.9rem", color: "#fff", fontSize: "0.9rem" }} />
              </div>
              <div className="form-group" style={{ marginBottom: "1rem" }}>
                <label htmlFor="contact-email" style={{ display: "block", fontSize: "0.82rem", fontWeight: 500, marginBottom: "0.3rem", color: "var(--text-muted)" }}>Email</label>
                <input id="contact-email" type="email" className="form-control" name="email" placeholder="Your Email" required style={{ width: "100%", background: "#0b0f19", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "9px", padding: "0.7rem 0.9rem", color: "#fff", fontSize: "0.9rem" }} />
              </div>
              <div className="form-group" style={{ marginBottom: "1.2rem" }}>
                <label htmlFor="contact-message" style={{ display: "block", fontSize: "0.82rem", fontWeight: 500, marginBottom: "0.3rem", color: "var(--text-muted)" }}>Message</label>
                <textarea id="contact-message" rows="3" className="form-control" name="message" placeholder="Tell me about your idea or project" required style={{ width: "100%", background: "#0b0f19", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "9px", padding: "0.7rem 0.9rem", color: "#fff", fontSize: "0.9rem", resize: "vertical" }}></textarea>
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <button type="submit" className="contact-submit" disabled={submitting} style={{ width: "100%", background: "linear-gradient(135deg, #ff8f1f, #f59e0b)", color: "#fff", padding: "0.85rem", borderRadius: "9px", fontWeight: 600, fontSize: "0.95rem", boxShadow: "0 5px 18px rgba(255, 143, 31, 0.35)", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.6rem", cursor: "pointer" }}>
                  <Send size={16} />
                  <span>{submitting ? "Sending..." : "Send Message"}</span>
                </button>
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_subject" value="New portfolio message for Fardin" />
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  )
}
