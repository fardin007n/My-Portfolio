import React from "react"
import { Calendar } from "lucide-react"

export default function Experience({ data }) {
  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Professional Experience</span>
          <h2>Professional <span className="gradient-text">Experience</span></h2>
          <p>My journey through internships and practical development roles.</p>
        </div>

        <div className="experience-timeline">
          {data.map((exp, idx) => (
            <div key={idx} className="experience-card">
              <div className="experience-top">
                <div>
                  <h3>{exp.role}</h3>
                  <h4>{exp.company}</h4>
                </div>
                <div className="experience-date">
                  <Calendar size={14} />
                  <span>{exp.date}</span>
                </div>
              </div>
              <p>{exp.description}</p>
              <div className="experience-tags">
                {exp.tags.map((tag, tIdx) => (
                  <span key={tIdx}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
