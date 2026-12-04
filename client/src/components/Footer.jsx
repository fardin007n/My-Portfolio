import React, { useState } from 'react'
import { Github, Linkedin, Instagram, Mail, ArrowUp, Copy, Check, Sparkles } from 'lucide-react'

export default function Footer() {
  const [copied, setCopied] = useState(false)
  const email = 'ahmad987fardin@gmail.com'

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const scrollToTop = (e) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer-professional">
      <div className="footer-glow-bar"></div>
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: Branding & Availability */}
          <div className="footer-col footer-brand-col">
            <div className="footer-logo">
              <h3>Fardin <span>Ahmad</span></h3>
              <span className="footer-role-badge">Full-Stack MERN Developer</span>
            </div>
            <p className="footer-bio">
              Passionate about architecting responsive, scalable web applications and delivering exceptional, high-performance user experiences.
            </p>
            <div className="footer-availability">
              <span className="availability-dot"></span>
              <span>Available for Full-Time Roles & Freelance Projects</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col">
            <h4 className="footer-heading">Quick Navigation</h4>
            <ul className="footer-nav-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#skills">Skills & Stack</a></li>
              <li><a href="#projects">Featured Projects</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#contact">Get in Touch</a></li>
            </ul>
          </div>

          {/* Column 3: Connect & Contact */}
          <div className="footer-col">
            <h4 className="footer-heading">Let's Connect</h4>
            <div className="footer-social-row">
              <a 
                href="https://github.com/fardin007n" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="GitHub"
                className="footer-social-btn github"
              >
                <Github size={18} />
              </a>
              <a 
                href="https://www.linkedin.com/in/fardin-ahmad-946674251" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="LinkedIn"
                className="footer-social-btn linkedin"
              >
                <Linkedin size={18} />
              </a>
              <a 
                href="https://www.instagram.com/its_me_fardin007/" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Instagram"
                className="footer-social-btn instagram"
              >
                <Instagram size={18} />
              </a>
            </div>

            <div className="footer-email-box">
              <div className="email-label">Direct Inquiry</div>
              <div className="email-action-wrap">
                <a href={`mailto:${email}`} className="email-link">
                  <Mail size={15} />
                  <span>{email}</span>
                </a>
                <button 
                  onClick={handleCopyEmail} 
                  className="copy-email-btn"
                  title="Copy Email Address"
                  aria-label="Copy Email Address"
                >
                  {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                </button>
              </div>
              {copied && <span className="copy-toast">Copied to clipboard!</span>}
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom-bar">
          <div className="footer-copyright">
            <p>&copy; {new Date().getFullYear()} Fardin Ahmad. Crafted with <Sparkles size={14} className="inline text-amber-400 mx-1" /> React & Tailwind CSS.</p>
          </div>
          <div className="footer-bottom-right">
            <span className="footer-version-tag">v2.5 Professional</span>
            <a href="#home" onClick={scrollToTop} className="footer-back-to-top">
              <span>Back to top</span>
              <ArrowUp size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

