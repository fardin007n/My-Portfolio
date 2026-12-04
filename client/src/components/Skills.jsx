import React from "react"
import { Code2, Server, Wrench, Cpu } from "lucide-react"

export default function Skills({ data }) {
  const getSkillIcon = (name) => {
    const lower = name.toLowerCase()
    if (lower.includes("html")) return { bg: "rgba(234, 88, 12, 0.15)", color: "#fb923c", text: "HTML" }
    if (lower.includes("css")) return { bg: "rgba(37, 99, 235, 0.15)", color: "#60a5fa", text: "CSS" }
    if (lower.includes("javascript") || lower.includes("js")) return { bg: "rgba(234, 179, 8, 0.15)", color: "#facc15", text: "JS" }
    if (lower.includes("react")) return { bg: "rgba(6, 182, 212, 0.15)", color: "#22d3ee", text: "?" }
    if (lower.includes("tailwind")) return { bg: "rgba(14, 165, 233, 0.15)", color: "#38bdf8", text: "TW" }
    if (lower.includes("bootstrap")) return { bg: "rgba(168, 85, 247, 0.15)", color: "#c084fc", text: "BS" }
    if (lower.includes("node")) return { bg: "rgba(34, 197, 94, 0.15)", color: "#4ade80", text: "NODE" }
    if (lower.includes("mongo")) return { bg: "rgba(22, 163, 74, 0.15)", color: "#86efac", text: "DB" }
    if (lower.includes("express")) return { bg: "rgba(148, 163, 184, 0.15)", color: "#cbd5e1", text: "EX" }
    if (lower.includes("api")) return { bg: "rgba(244, 63, 94, 0.15)", color: "#fb7185", text: "API" }
    if (lower.includes("jwt") || lower.includes("auth")) return { bg: "rgba(249, 115, 22, 0.15)", color: "#fdba74", text: "JWT" }
    if (lower.includes("clerk")) return { bg: "rgba(129, 140, 248, 0.15)", color: "#818cf8", text: "CLK" }
    if (lower.includes("git")) return { bg: "rgba(239, 68, 68, 0.15)", color: "#f87171", text: "GIT" }
    if (lower.includes("vscode") || lower.includes("code")) return { bg: "rgba(59, 130, 246, 0.15)", color: "#93c5fd", text: "VS" }
    if (lower.includes("postman")) return { bg: "rgba(249, 115, 22, 0.15)", color: "#fb923c", text: "POST" }
    if (lower.includes("vite")) return { bg: "rgba(168, 85, 247, 0.15)", color: "#e879f9", text: "VITE" }
    if (lower.includes("vercel")) return { bg: "rgba(255, 255, 255, 0.1)", color: "#fff", text: "?" }
    if (lower.includes("cloud")) return { bg: "rgba(6, 182, 212, 0.15)", color: "#67e8f9", text: "CLD" }
    return { bg: "rgba(168, 85, 247, 0.15)", color: "#c084fc", text: name.charAt(0).toUpperCase() }
  }

  return (
    <section id="skills" className="section skills-section" style={{ position: "relative", overflow: "hidden", padding: "5.5rem 2rem" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "550px", height: "550px", background: "radial-gradient(circle, rgba(14,165,233,0.07) 0%, transparent 70%)", filter: "blur(80px)", pointerEvents: "none" }}></div>

      <div className="container" style={{ position: "relative", zIndex: 2, maxWidth: "1250px" }}>
        <div className="section-header" style={{ marginBottom: "3.5rem" }}>
          <span className="section-kicker" style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "0.82rem" }}>
            <Cpu size={14} /> Expertise & Stack
          </span>
          <h2 style={{ fontSize: "2.6rem" }}>Knowledge <span className="gradient-text">&amp; Skills</span></h2>
          <p style={{ fontSize: "1.1rem" }}>Technologies, frameworks, and modern tools I use to build scalable products.</p>
        </div>

        <div className="knowledge-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))", gap: "2.5rem" }}>
          {data.map((group, idx) => {
            let GroupIcon = Code2
            if (group.category.toLowerCase().includes("backend")) GroupIcon = Server
            if (group.category.toLowerCase().includes("tool") || group.category.toLowerCase().includes("devops")) GroupIcon = Wrench

            return (
              <div key={idx} className="knowledge-card" style={{ background: "linear-gradient(145deg, #162032 0%, #0d131f 100%)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "26px", padding: "2.6rem 2.2rem", boxShadow: "0 20px 45px rgba(0,0,0,0.35)" }}>
                <div className="knowledge-head" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2.2rem", paddingBottom: "1.2rem", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                  <div className="knowledge-title-wrap" style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <div style={{ width: "42px", height: "42px", borderRadius: "12px", background: "rgba(56, 189, 248, 0.12)", color: "#38bdf8", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid rgba(56, 189, 248, 0.3)" }}>
                      <GroupIcon size={20} />
                    </div>
                    <h4 style={{ fontFamily: "var(--font-display)", fontSize: "1.35rem", fontWeight: 700 }}>{group.category}</h4>
                  </div>
                  <span className="knowledge-dot" style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#38bdf8", boxShadow: "0 0 12px #38bdf8" }}></span>
                </div>

                <div className="knowledge-items" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1rem" }}>
                  {group.items.map((item, iIdx) => {
                    const badge = getSkillIcon(item.name)
                    return (
                      <div key={iIdx} className="knowledge-item" style={{ display: "flex", alignItems: "center", gap: "0.85rem", background: "rgba(11, 15, 25, 0.8)", padding: "0.85rem 1.1rem", borderRadius: "14px", border: "1px solid rgba(255,255,255,0.06)", transition: "all 0.3s ease" }}>
                        <div className="knowledge-mark" style={{ width: "32px", height: "32px", borderRadius: "9px", background: badge.bg, color: badge.color, fontWeight: 700, fontSize: "0.8rem", display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${badge.color}40`, flexShrink: 0 }}>
                          {badge.text}
                        </div>
                        <p style={{ fontSize: "0.92rem", fontWeight: 600, color: "#f8fafc" }}>{item.name}</p>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
