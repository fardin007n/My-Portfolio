import React, { useState } from "react"
import { Lock, LogOut, LayoutDashboard, User, Code2, Briefcase, FolderGit2, Save, Plus, Trash2, CheckCircle2, ShieldCheck, Eye, X, Upload, Loader2, Image as ImageIcon, FileText, Pencil, ArrowUp, ArrowDown } from "lucide-react"

export default function AdminPanel({ portfolioData, setPortfolioData, onLogout }) {
  const [activeTab, setActiveTab] = useState("hero")
  const [saveMessage, setSaveMessage] = useState("")
  const [uploading, setUploading] = useState(false)
  const [resumeUploading, setResumeUploading] = useState(false)
  const [projectUploadingIdx, setProjectUploadingIdx] = useState(null)

  // Modal states for adding items in a single form
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalType, setModalType] = useState("") // "skill", "project", "experience"
  const [selectedCatIdx, setSelectedCatIdx] = useState(0)
  const [editingProjIdx, setEditingProjIdx] = useState(null)
  const [editingExpIdx, setEditingExpIdx] = useState(null)

  // Form states
  const [formInput, setFormInput] = useState({
    name: "",
    mark: "",
    title: "",
    description: "",
    tags: "",
    liveUrl: "",
    codeUrl: "",
    image: "",
    role: "",
    company: "",
    date: ""
  })

  const CLOUD_NAME = "djqrdcya1"
  const UPLOAD_PRESET = "ml_default"

  const handleSave = () => {
    localStorage.setItem("portfolio_custom_data", JSON.stringify(portfolioData))
    setSaveMessage("Changes saved successfully!")
    setTimeout(() => setSaveMessage(""), 3000)
  }

  // Direct Cloudinary Auto-Upload for Hero Image
  const handleImageUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    setUploading(true)
    const formData = new FormData()
    formData.append("file", file)
    formData.append("upload_preset", UPLOAD_PRESET)

    try {
      const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
        method: "POST",
        body: formData
      })
      const data = await res.json()
      if (data.secure_url) {
        setPortfolioData({
          ...portfolioData,
          hero: { ...portfolioData.hero, image: data.secure_url }
        })
      } else {
        alert("Upload failed. Please check Cloudinary settings.")
      }
    } catch (err) {
      console.error(err)
      alert("Error uploading image to Cloudinary.")
    } finally {
      setUploading(false)
    }
  }

  // Upload PDFs as Cloudinary image assets. This is Cloudinary's delivery type
  // for browser-viewable PDFs; storing a data URL in localStorage is unreliable.
  const handleResumeUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    if (file.type !== "application/pdf") {
      alert("Please select a PDF file. Word documents cannot be previewed as a PDF.")
      e.target.value = ""
      return
    }

    setResumeUploading(true)
    const formData = new FormData()
    formData.append("file", file)
    formData.append("upload_preset", UPLOAD_PRESET)

    try {
      const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
        method: "POST",
        body: formData
      })
      const data = await res.json()

      if (!res.ok || !data.secure_url) {
        throw new Error(data.error?.message || "Cloudinary did not return a file URL.")
      }

      setPortfolioData({
        ...portfolioData,
        hero: { ...portfolioData.hero, resumeUrl: data.secure_url }
      })
      alert("Resume uploaded to Cloudinary. Click 'Save All Changes' to publish it.")
    } catch (err) {
      console.error(err)
      alert(`Resume upload failed: ${err.message}`)
    } finally {
      setResumeUploading(false)
      e.target.value = ""
    }
  }

  // Direct Cloudinary Auto-Upload for Project (Add & Update)
  const handleProjectImageUpload = async (e, projIdx = null) => {
    const file = e.target.files[0]
    if (!file) return

    if (projIdx !== null) {
      setProjectUploadingIdx(projIdx)
    } else {
      setUploading(true)
    }

    const formData = new FormData()
    formData.append("file", file)
    formData.append("upload_preset", UPLOAD_PRESET)

    try {
      const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
        method: "POST",
        body: formData
      })
      const data = await res.json()
      if (data.secure_url) {
        if (projIdx !== null) {
          const updated = [...portfolioData.projects]
          updated[projIdx].image = data.secure_url
          setPortfolioData({ ...portfolioData, projects: updated })
        } else {
          setFormInput({ ...formInput, image: data.secure_url })
        }
      } else {
        alert("Project image upload failed.")
      }
    } catch (err) {
      console.error(err)
      alert("Error uploading project image.")
    } finally {
      setUploading(false)
      setProjectUploadingIdx(null)
    }
  }

  const openAddModal = (type, catIdx = 0) => {
    setModalType(type)
    setSelectedCatIdx(catIdx)
    setEditingProjIdx(null)
    setEditingExpIdx(null)
    setFormInput({
      name: "",
      mark: "",
      title: "",
      description: "",
      tags: "",
      liveUrl: "",
      codeUrl: "",
      image: "",
      role: "",
      company: "",
      date: ""
    })
    setIsModalOpen(true)
  }

  const openEditProjectModal = (proj, idx) => {
    setModalType("project")
    setEditingProjIdx(idx)
    setEditingExpIdx(null)
    setFormInput({
      name: "",
      mark: "",
      title: proj.title || "",
      description: proj.description || "",
      tags: Array.isArray(proj.tags) ? proj.tags.join(", ") : (proj.tags || ""),
      liveUrl: proj.liveUrl || "",
      codeUrl: proj.codeUrl || "",
      image: proj.image || "",
      role: "",
      company: "",
      date: ""
    })
    setIsModalOpen(true)
  }

  const openEditExperienceModal = (exp, idx) => {
    setModalType("experience")
    setEditingExpIdx(idx)
    setEditingProjIdx(null)
    setFormInput({
      name: "",
      mark: "",
      title: "",
      description: exp.description || "",
      tags: Array.isArray(exp.tags) ? exp.tags.join(", ") : (exp.tags || ""),
      liveUrl: "",
      codeUrl: "",
      image: "",
      role: exp.role || "",
      company: exp.company || "",
      date: exp.date || ""
    })
    setIsModalOpen(true)
  }

  const handleMoveProject = (index, direction) => {
    const newIdx = direction === "up" ? index - 1 : index + 1
    if (newIdx < 0 || newIdx >= portfolioData.projects.length) return
    const updated = [...portfolioData.projects]
    const temp = updated[index]
    updated[index] = updated[newIdx]
    updated[newIdx] = temp
    setPortfolioData({ ...portfolioData, projects: updated })
  }

  const handleMoveExperience = (index, direction) => {
    const newIdx = direction === "up" ? index - 1 : index + 1
    if (newIdx < 0 || newIdx >= portfolioData.experience.length) return
    const updated = [...portfolioData.experience]
    const temp = updated[index]
    updated[index] = updated[newIdx]
    updated[newIdx] = temp
    setPortfolioData({ ...portfolioData, experience: updated })
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    if (modalType === "skill") {
      if (!formInput.name || !formInput.mark) return
      const updated = [...portfolioData.skills]
      updated[selectedCatIdx].items.push({
        mark: formInput.mark.toUpperCase(),
        name: formInput.name
      })
      setPortfolioData({ ...portfolioData, skills: updated })
    } else if (modalType === "project") {
      if (!formInput.title || !formInput.description) return
      const projData = {
        title: formInput.title,
        description: formInput.description,
        tags: formInput.tags ? formInput.tags.split(",").map(t => t.trim()) : ["React"],
        liveUrl: formInput.liveUrl || "#",
        codeUrl: formInput.codeUrl || "#",
        image: formInput.image || ""
      }
      if (editingProjIdx !== null) {
        const updated = [...portfolioData.projects]
        updated[editingProjIdx] = projData
        setPortfolioData({
          ...portfolioData,
          projects: updated
        })
      } else {
        setPortfolioData({
          ...portfolioData,
          projects: [projData, ...portfolioData.projects]
        })
      }
    } else if (modalType === "experience") {
      if (!formInput.role || !formInput.company) return
      const expData = {
        role: formInput.role,
        company: formInput.company,
        date: formInput.date || "Present",
        description: formInput.description || "",
        tags: formInput.tags ? formInput.tags.split(",").map(t => t.trim()) : ["React"]
      }
      if (editingExpIdx !== null) {
        const updated = [...portfolioData.experience]
        updated[editingExpIdx] = expData
        setPortfolioData({
          ...portfolioData,
          experience: updated
        })
      } else {
        setPortfolioData({
          ...portfolioData,
          experience: [expData, ...portfolioData.experience]
        })
      }
    }
    setIsModalOpen(false)
  }

  return (
    <div className="admin-wrapper" style={{
      minHeight: "100vh",
      background: "#07090e",
      color: "#f8fafc",
      fontFamily: "var(--font-sans)",
      display: "flex"
    }}>
      {/* Sidebar */}
      <aside style={{
        width: "280px",
        background: "#0d131f",
        borderRight: "1px solid rgba(255,255,255,0.08)",
        padding: "2rem 1.5rem",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        position: "fixed",
        height: "100vh",
        zIndex: 100
      }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "2.5rem" }}>
            <div style={{
              width: "40px",
              height: "40px",
              borderRadius: "10px",
              background: "linear-gradient(135deg, #ff8f1f, #f59e0b)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontWeight: 700
            }}>
              FA
            </div>
            <div>
              <h3 style={{ fontSize: "1.1rem", fontFamily: "var(--font-display)" }}>Admin Studio</h3>
              <p style={{ fontSize: "0.75rem", color: "#34d399", display: "flex", alignItems: "center", gap: "4px" }}>
                <ShieldCheck size={12} /> Secure Access
              </p>
            </div>
          </div>

          <nav style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {[
              { id: "hero", label: "Hero & Profile", icon: User },
              { id: "skills", label: "Skills & Knowledge", icon: Code2 },
              { id: "projects", label: "Projects", icon: FolderGit2 },
              { id: "experience", label: "Experience", icon: Briefcase }
            ].map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.85rem",
                    width: "100%",
                    padding: "0.85rem 1rem",
                    borderRadius: "12px",
                    background: isActive ? "linear-gradient(135deg, rgba(255,143,31,0.15), rgba(245,158,11,0.15))" : "transparent",
                    color: isActive ? "#ffaa33" : "#94a3b8",
                    border: isActive ? "1px solid rgba(255,143,31,0.3)" : "1px solid transparent",
                    fontWeight: 600,
                    fontSize: "0.92rem",
                    textAlign: "left",
                    cursor: "pointer",
                    transition: "all 0.2s ease"
                  }}
                >
                  <Icon size={18} /> {tab.label}
                </button>
              )
            })}
          </nav>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
              padding: "0.75rem",
              borderRadius: "10px",
              background: "rgba(6, 182, 212, 0.1)",
              color: "#06b6d4",
              border: "1px solid rgba(6, 182, 212, 0.3)",
              fontWeight: 600,
              fontSize: "0.9rem",
              textAlign: "center"
            }}
          >
            <Eye size={16} /> View Live Site
          </a>
          <button
            onClick={onLogout}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
              padding: "0.75rem",
              borderRadius: "10px",
              background: "rgba(239, 68, 68, 0.1)",
              color: "#ef4444",
              border: "1px solid rgba(239, 68, 68, 0.3)",
              fontWeight: 600,
              fontSize: "0.9rem",
              cursor: "pointer"
            }}
          >
            <LogOut size={16} /> Logout Admin
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main style={{ marginLeft: "280px", flex: 1, padding: "3rem", maxWidth: "calc(100% - 280px)" }}>
        <header style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "2.5rem",
          background: "#131b2e",
          padding: "1.5rem 2rem",
          borderRadius: "16px",
          border: "1px solid rgba(255,255,255,0.08)"
        }}>
          <div>
            <h1 style={{ fontSize: "1.8rem", fontFamily: "var(--font-display)", textTransform: "capitalize" }}>
              {activeTab} Management
            </h1>
            <p style={{ color: "#94a3b8", fontSize: "0.95rem" }}>
              Customize and update your portfolio live content instantly.
            </p>
          </div>
          <button
            onClick={handleSave}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.6rem",
              background: "linear-gradient(135deg, #10b981, #059669)",
              color: "#fff",
              padding: "0.8rem 1.8rem",
              borderRadius: "12px",
              fontWeight: 600,
              boxShadow: "0 4px 20px rgba(16, 185, 129, 0.35)",
              cursor: "pointer"
            }}
          >
            <Save size={18} /> Save All Changes
          </button>
        </header>

        {saveMessage && (
          <div style={{
            background: "rgba(16, 185, 129, 0.15)",
            border: "1px solid rgba(16, 185, 129, 0.4)",
            color: "#34d399",
            padding: "1rem 1.5rem",
            borderRadius: "12px",
            marginBottom: "2rem",
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            fontWeight: 600
          }}>
            <CheckCircle2 size={20} /> {saveMessage}
          </div>
        )}

        {/* Tab 1: Hero & Profile */}
        {activeTab === "hero" && (
          <div style={{ background: "#131b2e", padding: "2.5rem", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", marginBottom: "0.5rem" }}>Edit Hero & Profile Details</h3>
            
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
              <div>
                <label style={{ display: "block", fontSize: "0.9rem", color: "#94a3b8", marginBottom: "0.5rem" }}>First Name</label>
                <input
                  type="text"
                  value={portfolioData.hero.firstName}
                  onChange={(e) => setPortfolioData({
                    ...portfolioData,
                    hero: { ...portfolioData.hero, firstName: e.target.value }
                  })}
                  style={{ width: "100%", background: "#0b0f19", border: "1px solid rgba(255,255,255,0.1)", padding: "0.9rem 1.2rem", borderRadius: "10px", color: "#fff" }}
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "0.9rem", color: "#94a3b8", marginBottom: "0.5rem" }}>Last Name Accent</label>
                <input
                  type="text"
                  value={portfolioData.hero.lastName}
                  onChange={(e) => setPortfolioData({
                    ...portfolioData,
                    hero: { ...portfolioData.hero, lastName: e.target.value }
                  })}
                  style={{ width: "100%", background: "#0b0f19", border: "1px solid rgba(255,255,255,0.1)", padding: "0.9rem 1.2rem", borderRadius: "10px", color: "#fff" }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.9rem", color: "#94a3b8", marginBottom: "0.5rem" }}>Subtitle / Designation</label>
              <input
                type="text"
                value={portfolioData.hero.subtitle}
                onChange={(e) => setPortfolioData({
                  ...portfolioData,
                  hero: { ...portfolioData.hero, subtitle: e.target.value }
                })}
                style={{ width: "100%", background: "#0b0f19", border: "1px solid rgba(255,255,255,0.1)", padding: "0.9rem 1.2rem", borderRadius: "10px", color: "#fff" }}
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.9rem", color: "#94a3b8", marginBottom: "0.5rem" }}>Introduction Bio</label>
              <textarea
                rows="4"
                value={portfolioData.hero.intro}
                onChange={(e) => setPortfolioData({
                  ...portfolioData,
                  hero: { ...portfolioData.hero, intro: e.target.value }
                })}
                style={{ width: "100%", background: "#0b0f19", border: "1px solid rgba(255,255,255,0.1)", padding: "0.9rem 1.2rem", borderRadius: "10px", color: "#fff", resize: "vertical" }}
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.9rem", color: "#94a3b8", marginBottom: "0.5rem" }}>Profile Image (Auto-upload to Cloudinary)</label>
              <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                <input
                  type="text"
                  value={portfolioData.hero.image}
                  onChange={(e) => setPortfolioData({
                    ...portfolioData,
                    hero: { ...portfolioData.hero, image: e.target.value }
                  })}
                  style={{ flex: 1, background: "#0b0f19", border: "1px solid rgba(255,255,255,0.1)", padding: "0.9rem 1.2rem", borderRadius: "10px", color: "#fff" }}
                />
                <label style={{
                  background: "linear-gradient(135deg, #ff8f1f, #f59e0b)",
                  color: "#fff",
                  padding: "0.9rem 1.5rem",
                  borderRadius: "10px",
                  fontWeight: 600,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  whiteSpace: "nowrap"
                }}>
                  {uploading ? <Loader2 className="animate-spin" size={18} /> : <Upload size={18} />}
                  {uploading ? "Uploading..." : "Select & Upload"}
                  <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: "none" }} />
                </label>
              </div>
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.9rem", color: "#94a3b8", marginBottom: "0.5rem" }}>Resume Document (PDF auto-upload to Cloudinary)</label>
              <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                <input
                  type="text"
                  value={portfolioData.hero.resumeUrl || "/assets/resume.pdf"}
                  onChange={(e) => setPortfolioData({
                    ...portfolioData,
                    hero: { ...portfolioData.hero, resumeUrl: e.target.value }
                  })}
                  style={{ flex: 1, background: "#0b0f19", border: "1px solid rgba(255,255,255,0.1)", padding: "0.9rem 1.2rem", borderRadius: "10px", color: "#fff" }}
                />
                <label style={{
                  background: "linear-gradient(135deg, #3b82f6, #2563eb)",
                  color: "#fff",
                  padding: "0.9rem 1.5rem",
                  borderRadius: "10px",
                  fontWeight: 600,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  whiteSpace: "nowrap"
                }}>
                  {resumeUploading ? <Loader2 className="animate-spin" size={18} /> : <FileText size={18} />}
                  {resumeUploading ? "Uploading Resume..." : "Upload Resume PDF"}
                  <input type="file" accept="application/pdf,.pdf" onChange={handleResumeUpload} style={{ display: "none" }} />
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Skills */}
        {activeTab === "skills" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            {portfolioData.skills.map((categoryGroup, catIdx) => (
              <div key={catIdx} style={{ background: "#131b2e", padding: "2.5rem", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.08)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem" }}>{categoryGroup.category}</h3>
                  <button
                    onClick={() => openAddModal("skill", catIdx)}
                    style={{
                      background: "rgba(56, 189, 248, 0.15)",
                      color: "#38bdf8",
                      border: "1px solid rgba(56, 189, 248, 0.3)",
                      padding: "0.5rem 1rem",
                      borderRadius: "8px",
                      fontWeight: 600,
                      fontSize: "0.85rem",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      cursor: "pointer"
                    }}
                  >
                    <Plus size={16} /> Add Skill
                  </button>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" }}>
                  {categoryGroup.items.map((skill, sIdx) => (
                    <div key={sIdx} style={{ background: "#0b0f19", padding: "1rem", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                        <span style={{ width: "28px", height: "28px", borderRadius: "8px", background: "rgba(56,189,248,0.15)", color: "#38bdf8", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.8rem" }}>{skill.mark}</span>
                        <span style={{ fontSize: "0.95rem", fontWeight: 500 }}>{skill.name}</span>
                      </div>
                      <button
                        onClick={() => {
                          const updated = [...portfolioData.skills]
                          updated[catIdx].items.splice(sIdx, 1)
                          setPortfolioData({ ...portfolioData, skills: updated })
                        }}
                        style={{ color: "#ef4444", background: "none", border: "none", cursor: "pointer" }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Projects */}
        {activeTab === "projects" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button
                onClick={() => openAddModal("project")}
                style={{
                  background: "linear-gradient(135deg, #3b82f6, #2563eb)",
                  color: "#fff",
                  padding: "0.75rem 1.5rem",
                  borderRadius: "10px",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  cursor: "pointer"
                }}
              >
                <Plus size={18} /> Add New Project
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "1.5rem" }}>
              {portfolioData.projects.map((proj, idx) => (
                <div key={idx} style={{ background: "#131b2e", padding: "2rem", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.08)", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "2rem" }}>
                  <div style={{ display: "flex", gap: "1.5rem", alignItems: "flex-start", flex: 1 }}>
                    {proj.image ? (
                      <img src={proj.image} alt={proj.title} style={{ width: "120px", height: "80px", objectFit: "cover", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.1)" }} />
                    ) : (
                      <div style={{ width: "120px", height: "80px", background: "#0b0f19", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", color: "#94a3b8", fontSize: "0.8rem", border: "1px solid rgba(255,255,255,0.1)" }}>
                        No Image
                      </div>
                    )}
                    <div style={{ flex: 1 }}>
                      <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", marginBottom: "0.5rem" }}>{proj.title}</h3>
                      <p style={{ color: "#94a3b8", fontSize: "0.95rem", marginBottom: "1rem" }}>{proj.description}</p>
                      
                      <div style={{ marginBottom: "1rem", display: "flex", alignItems: "center", gap: "1rem" }}>
                        <label style={{
                          background: "rgba(56, 189, 248, 0.15)",
                          color: "#38bdf8",
                          border: "1px solid rgba(56, 189, 248, 0.3)",
                          padding: "0.4rem 0.9rem",
                          borderRadius: "8px",
                          fontSize: "0.8rem",
                          fontWeight: 600,
                          cursor: "pointer",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "5px"
                        }}>
                          {projectUploadingIdx === idx ? <Loader2 className="animate-spin" size={14} /> : <ImageIcon size={14} />}
                          {projectUploadingIdx === idx ? "Uploading..." : proj.image ? "Change Image" : "Add Image"}
                          <input type="file" accept="image/*" onChange={(e) => handleProjectImageUpload(e, idx)} style={{ display: "none" }} />
                        </label>
                      </div>

                      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1rem" }}>
                        {proj.tags.map((t, tIdx) => (
                          <span key={tIdx} style={{ background: "rgba(59,130,246,0.15)", color: "#60a5fa", padding: "0.25rem 0.75rem", borderRadius: "6px", fontSize: "0.75rem", fontWeight: 600 }}>{t}</span>
                        ))}
                      </div>
                      <div style={{ display: "flex", gap: "1rem", fontSize: "0.85rem", color: "#06b6d4" }}>
                        <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer">Live: {proj.liveUrl}</a>
                        <a href={proj.codeUrl} target="_blank" rel="noopener noreferrer">Code: {proj.codeUrl}</a>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", justifyContent: "flex-end" }}>
                    {idx > 0 && (
                      <button
                        onClick={() => handleMoveProject(idx, "up")}
                        title="Move Up"
                        style={{
                          background: "rgba(245, 158, 11, 0.15)",
                          color: "#f59e0b",
                          border: "1px solid rgba(245, 158, 11, 0.3)",
                          padding: "0.6rem 0.8rem",
                          borderRadius: "10px",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          gap: "0.3rem",
                          fontWeight: 600
                        }}
                      >
                        <ArrowUp size={16} />
                      </button>
                    )}
                    {idx < portfolioData.projects.length - 1 && (
                      <button
                        onClick={() => handleMoveProject(idx, "down")}
                        title="Move Down"
                        style={{
                          background: "rgba(245, 158, 11, 0.15)",
                          color: "#f59e0b",
                          border: "1px solid rgba(245, 158, 11, 0.3)",
                          padding: "0.6rem 0.8rem",
                          borderRadius: "10px",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          gap: "0.3rem",
                          fontWeight: 600
                        }}
                      >
                        <ArrowDown size={16} />
                      </button>
                    )}
                    <button
                      onClick={() => openEditProjectModal(proj, idx)}
                      style={{
                        background: "rgba(59, 130, 246, 0.15)",
                        color: "#60a5fa",
                        border: "1px solid rgba(59, 130, 246, 0.3)",
                        padding: "0.6rem 1rem",
                        borderRadius: "10px",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        fontWeight: 600
                      }}
                    >
                      <Pencil size={16} /> Edit
                    </button>
                    <button
                      onClick={() => {
                        const updated = portfolioData.projects.filter((_, i) => i !== idx)
                        setPortfolioData({ ...portfolioData, projects: updated })
                      }}
                      style={{
                        background: "rgba(239, 68, 68, 0.15)",
                        color: "#ef4444",
                        border: "1px solid rgba(239, 68, 68, 0.3)",
                        padding: "0.6rem 1rem",
                        borderRadius: "10px",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        fontWeight: 600
                      }}
                    >
                      <Trash2 size={16} /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Experience */}
        {activeTab === "experience" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button
                onClick={() => openAddModal("experience")}
                style={{
                  background: "linear-gradient(135deg, #3b82f6, #2563eb)",
                  color: "#fff",
                  padding: "0.75rem 1.5rem",
                  borderRadius: "10px",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  cursor: "pointer"
                }}
              >
                <Plus size={18} /> Add New Experience
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              {portfolioData.experience.map((exp, idx) => (
                <div key={idx} style={{ background: "#131b2e", padding: "2rem", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.08)", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "2rem" }}>
                  <div>
                    <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", marginBottom: "0.25rem" }}>{exp.role}</h3>
                    <h4 style={{ color: "#f59e0b", fontSize: "1rem", fontWeight: 600, marginBottom: "0.5rem" }}>{exp.company} &bull; <span style={{ color: "#94a3b8", fontSize: "0.9rem" }}>{exp.date}</span></h4>
                    <p style={{ color: "#94a3b8", fontSize: "0.95rem", marginBottom: "1rem" }}>{exp.description}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                      {exp.tags.map((t, tIdx) => (
                        <span key={tIdx} style={{ background: "rgba(20,184,166,0.15)", color: "#14b8a6", padding: "0.25rem 0.75rem", borderRadius: "6px", fontSize: "0.75rem", fontWeight: 600 }}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", justifyContent: "flex-end" }}>
                    {idx > 0 && (
                      <button
                        onClick={() => handleMoveExperience(idx, "up")}
                        title="Move Up"
                        style={{
                          background: "rgba(245, 158, 11, 0.15)",
                          color: "#f59e0b",
                          border: "1px solid rgba(245, 158, 11, 0.3)",
                          padding: "0.6rem 0.8rem",
                          borderRadius: "10px",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          gap: "0.3rem",
                          fontWeight: 600
                        }}
                      >
                        <ArrowUp size={16} />
                      </button>
                    )}
                    {idx < portfolioData.experience.length - 1 && (
                      <button
                        onClick={() => handleMoveExperience(idx, "down")}
                        title="Move Down"
                        style={{
                          background: "rgba(245, 158, 11, 0.15)",
                          color: "#f59e0b",
                          border: "1px solid rgba(245, 158, 11, 0.3)",
                          padding: "0.6rem 0.8rem",
                          borderRadius: "10px",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          gap: "0.3rem",
                          fontWeight: 600
                        }}
                      >
                        <ArrowDown size={16} />
                      </button>
                    )}
                    <button
                      onClick={() => openEditExperienceModal(exp, idx)}
                      style={{
                        background: "rgba(59, 130, 246, 0.15)",
                        color: "#60a5fa",
                        border: "1px solid rgba(59, 130, 246, 0.3)",
                        padding: "0.6rem 1rem",
                        borderRadius: "10px",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        fontWeight: 600
                      }}
                    >
                      <Pencil size={16} /> Edit
                    </button>
                    <button
                      onClick={() => {
                        const updated = portfolioData.experience.filter((_, i) => i !== idx)
                        setPortfolioData({ ...portfolioData, experience: updated })
                      }}
                      style={{
                        background: "rgba(239, 68, 68, 0.15)",
                        color: "#ef4444",
                        border: "1px solid rgba(239, 68, 68, 0.3)",
                        padding: "0.6rem 1rem",
                        borderRadius: "10px",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        fontWeight: 600
                      }}
                    >
                      <Trash2 size={16} /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Beautiful Add Item Modal Form */}
      {isModalOpen && (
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
            padding: "2.5rem",
            width: "100%",
            maxWidth: "500px",
            position: "relative",
            boxShadow: "0 25px 50px rgba(0,0,0,0.8)",
            maxHeight: "90vh",
            overflowY: "auto"
          }}>
            <button
              onClick={() => setIsModalOpen(false)}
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

            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", marginBottom: "1.5rem", textTransform: "capitalize" }}>
              {editingProjIdx !== null ? "Edit Project" : editingExpIdx !== null ? "Edit Experience" : `Add New ${modalType}`}
            </h2>

            <form onSubmit={handleFormSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
              {modalType === "skill" && (
                <>
                  <div>
                    <label style={{ display: "block", fontSize: "0.88rem", color: "#94a3b8", marginBottom: "0.4rem" }}>Skill Name</label>
                    <input
                      type="text"
                      value={formInput.name}
                      onChange={(e) => setFormInput({ ...formInput, name: e.target.value })}
                      placeholder="e.g. Next.js"
                      required
                      style={{ width: "100%", background: "#0b0f19", border: "1px solid rgba(255,255,255,0.1)", padding: "0.8rem 1rem", borderRadius: "10px", color: "#fff" }}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.88rem", color: "#94a3b8", marginBottom: "0.4rem" }}>Icon Mark (Single letter e.g. N)</label>
                    <input
                      type="text"
                      maxLength={2}
                      value={formInput.mark}
                      onChange={(e) => setFormInput({ ...formInput, mark: e.target.value })}
                      placeholder="N"
                      required
                      style={{ width: "100%", background: "#0b0f19", border: "1px solid rgba(255,255,255,0.1)", padding: "0.8rem 1rem", borderRadius: "10px", color: "#fff" }}
                    />
                  </div>
                </>
              )}

              {modalType === "project" && (
                <>
                  <div>
                    <label style={{ display: "block", fontSize: "0.88rem", color: "#94a3b8", marginBottom: "0.4rem" }}>Project Title</label>
                    <input
                      type="text"
                      value={formInput.title}
                      onChange={(e) => setFormInput({ ...formInput, title: e.target.value })}
                      placeholder="e.g. E-Commerce Platform"
                      required
                      style={{ width: "100%", background: "#0b0f19", border: "1px solid rgba(255,255,255,0.1)", padding: "0.8rem 1rem", borderRadius: "10px", color: "#fff" }}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.88rem", color: "#94a3b8", marginBottom: "0.4rem" }}>Description</label>
                    <textarea
                      rows="3"
                      value={formInput.description}
                      onChange={(e) => setFormInput({ ...formInput, description: e.target.value })}
                      placeholder="Brief description of your project..."
                      required
                      style={{ width: "100%", background: "#0b0f19", border: "1px solid rgba(255,255,255,0.1)", padding: "0.8rem 1rem", borderRadius: "10px", color: "#fff" }}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.88rem", color: "#94a3b8", marginBottom: "0.4rem" }}>Project Preview Image</label>
                    <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
                      <input
                        type="text"
                        value={formInput.image}
                        onChange={(e) => setFormInput({ ...formInput, image: e.target.value })}
                        placeholder="Image URL or upload"
                        style={{ flex: 1, background: "#0b0f19", border: "1px solid rgba(255,255,255,0.1)", padding: "0.7rem 1rem", borderRadius: "10px", color: "#fff", fontSize: "0.9rem" }}
                      />
                      <label style={{
                        background: "rgba(56, 189, 248, 0.15)",
                        color: "#38bdf8",
                        border: "1px solid rgba(56, 189, 248, 0.3)",
                        padding: "0.7rem 1rem",
                        borderRadius: "10px",
                        fontSize: "0.85rem",
                        fontWeight: 600,
                        cursor: "pointer",
                        whiteSpace: "nowrap"
                      }}>
                        Upload
                        <input type="file" accept="image/*" onChange={(e) => handleProjectImageUpload(e, null)} style={{ display: "none" }} />
                      </label>
                    </div>
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.88rem", color: "#94a3b8", marginBottom: "0.4rem" }}>Tags (comma separated)</label>
                    <input
                      type="text"
                      value={formInput.tags}
                      onChange={(e) => setFormInput({ ...formInput, tags: e.target.value })}
                      placeholder="React, Node.js, MongoDB"
                      style={{ width: "100%", background: "#0b0f19", border: "1px solid rgba(255,255,255,0.1)", padding: "0.8rem 1rem", borderRadius: "10px", color: "#fff" }}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.88rem", color: "#94a3b8", marginBottom: "0.4rem" }}>Live Demo URL</label>
                    <input
                      type="text"
                      value={formInput.liveUrl}
                      onChange={(e) => setFormInput({ ...formInput, liveUrl: e.target.value })}
                      placeholder="https://myproject.vercel.app"
                      style={{ width: "100%", background: "#0b0f19", border: "1px solid rgba(255,255,255,0.1)", padding: "0.8rem 1rem", borderRadius: "10px", color: "#fff" }}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.88rem", color: "#94a3b8", marginBottom: "0.4rem" }}>GitHub Code URL</label>
                    <input
                      type="text"
                      value={formInput.codeUrl}
                      onChange={(e) => setFormInput({ ...formInput, codeUrl: e.target.value })}
                      placeholder="https://github.com/username/repo"
                      style={{ width: "100%", background: "#0b0f19", border: "1px solid rgba(255,255,255,0.1)", padding: "0.8rem 1rem", borderRadius: "10px", color: "#fff" }}
                    />
                  </div>
                </>
              )}

              {modalType === "experience" && (
                <>
                  <div>
                    <label style={{ display: "block", fontSize: "0.88rem", color: "#94a3b8", marginBottom: "0.4rem" }}>Role / Position</label>
                    <input
                      type="text"
                      value={formInput.role}
                      onChange={(e) => setFormInput({ ...formInput, role: e.target.value })}
                      placeholder="e.g. Frontend Intern"
                      required
                      style={{ width: "100%", background: "#0b0f19", border: "1px solid rgba(255,255,255,0.1)", padding: "0.8rem 1rem", borderRadius: "10px", color: "#fff" }}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.88rem", color: "#94a3b8", marginBottom: "0.4rem" }}>Company Name</label>
                    <input
                      type="text"
                      value={formInput.company}
                      onChange={(e) => setFormInput({ ...formInput, company: e.target.value })}
                      placeholder="e.g. Google"
                      required
                      style={{ width: "100%", background: "#0b0f19", border: "1px solid rgba(255,255,255,0.1)", padding: "0.8rem 1rem", borderRadius: "10px", color: "#fff" }}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.88rem", color: "#94a3b8", marginBottom: "0.4rem" }}>Duration / Date</label>
                    <input
                      type="text"
                      value={formInput.date}
                      onChange={(e) => setFormInput({ ...formInput, date: e.target.value })}
                      placeholder="Jun 2025 - Present"
                      style={{ width: "100%", background: "#0b0f19", border: "1px solid rgba(255,255,255,0.1)", padding: "0.8rem 1rem", borderRadius: "10px", color: "#fff" }}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.88rem", color: "#94a3b8", marginBottom: "0.4rem" }}>Description</label>
                    <textarea
                      rows="3"
                      value={formInput.description}
                      onChange={(e) => setFormInput({ ...formInput, description: e.target.value })}
                      placeholder="What did you do during this role..."
                      style={{ width: "100%", background: "#0b0f19", border: "1px solid rgba(255,255,255,0.1)", padding: "0.8rem 1rem", borderRadius: "10px", color: "#fff" }}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.88rem", color: "#94a3b8", marginBottom: "0.4rem" }}>Tags (comma separated)</label>
                    <input
                      type="text"
                      value={formInput.tags}
                      onChange={(e) => setFormInput({ ...formInput, tags: e.target.value })}
                      placeholder="React, JavaScript, UI Design"
                      style={{ width: "100%", background: "#0b0f19", border: "1px solid rgba(255,255,255,0.1)", padding: "0.8rem 1rem", borderRadius: "10px", color: "#fff" }}
                    />
                  </div>
                </>
              )}

              <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  style={{
                    flex: 1,
                    background: "rgba(255,255,255,0.08)",
                    color: "#fff",
                    padding: "0.9rem",
                    borderRadius: "10px",
                    fontWeight: 600,
                    cursor: "pointer"
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    flex: 1,
                    background: "linear-gradient(135deg, #ff8f1f, #f59e0b)",
                    color: "#fff",
                    padding: "0.9rem",
                    borderRadius: "10px",
                    fontWeight: 600,
                    boxShadow: "0 4px 15px rgba(255, 143, 31, 0.4)",
                    cursor: "pointer"
                  }}
                >
                  {editingProjIdx !== null ? "Update Project" : editingExpIdx !== null ? "Update Experience" : "Add Now"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
