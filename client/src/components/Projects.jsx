import React from "react"

export default function Projects({ data }) {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Featured Projects</span>
          <h2>My <span className="gradient-text">Projects</span></h2>
          <p>A curated selection of things I&apos;ve built and deployed.</p>
        </div>

        <div className="project-grid">
          {data.map((proj, idx) => (
            <article key={idx} className="project-card-v2">
              <div className="project-preview">
                {proj.image ? (
                  <img className="project-image" src={proj.image} alt={`${proj.title} project preview`} />
                ) : (
                  <div className="preview-window">
                    <div className="preview-browser">
                      <span></span><span></span><span></span>
                    </div>
                    <div className="preview-layout">
                      <div className="preview-bar short"></div>
                      <div className="preview-bar"></div>
                    </div>
                  </div>
                )}
              </div>
              <div className="project-body-v2">
                <h3>{proj.title}</h3>
                <p>{proj.description}</p>
                <div className="project-tags-v2">
                  {proj.tags.map((tag, tIdx) => (
                    <span key={tIdx}>{tag}</span>
                  ))}
                </div>
                <div className="project-actions-v2">
                  <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="project-btn live-btn">
                    Live Demo
                  </a>
                  <a href={proj.codeUrl} target="_blank" rel="noopener noreferrer" className="project-btn code-btn">
                    GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
