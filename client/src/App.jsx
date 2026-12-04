import React, { useState, useEffect } from "react"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Experience from "./components/Experience"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import AdminLoginModal from "./components/AdminLoginModal"
import AdminPanel from "./components/AdminPanel"

const defaultPortfolioData = {
  hero: {
    firstName: "Fardin",
    lastName: "Ahmad",
    subtitle: "MERN Developer & Full-Stack Engineer",
    intro: "I build modern, scalable web applications using the MERN stack, focusing on clean architecture, seamless user experience, and efficient backend systems that perform reliably in real-world use.",
    image: "/images/mypic.jpg"
  },
  skills: [
    {
      category: "Frontend",
      items: [
        { mark: "H", name: "HTML5" },
        { mark: "J", name: "JavaScript" },
        { mark: "C", name: "CSS3" },
        { mark: "B", name: "Bootstrap" },
        { mark: "T", name: "Tailwind CSS" },
        { mark: "R", name: "React.js" }
      ]
    },
    {
      category: "Backend",
      items: [
        { mark: "N", name: "Node.js" },
        { mark: "M", name: "MongoDB" },
        { mark: "E", name: "Express.js" },
        { mark: "A", name: "REST APIs" },
        { mark: "J", name: "JWT Auth" },
        { mark: "C", name: "Clerk Auth" }
      ]
    },
    {
      category: "Tools & DevOps",
      items: [
        { mark: "G", name: "GitHub" },
        { mark: "V", name: "VS Code" },
        { mark: "P", name: "Postman" },
        { mark: "V", name: "Vite" },
        { mark: "C", name: "Cloudinary" },
        { mark: "V", name: "Vercel" }
      ]
    }
  ],
  projects: [
    {
      title: "Job Portal - CareerStack",
      description: "A full-stack job portal application where candidates can discover and apply for jobs, while recruiters can register companies, publish openings, and manage incoming applications.",
      tags: ["React", "Node.js", "MongoDB", "Express", "MERN", "Vercel"],
      liveUrl: "https://job-portal-client-three-sandy.vercel.app/",
      codeUrl: "https://github.com/fardin007n/job-portal"
    },
    {
      title: "FARDIN Portfolio Website",
      description: "A modern developer portfolio designed to showcase skills, experience, and selected projects through a clean layout, responsive sections, and smooth navigation.",
      tags: ["HTML", "CSS", "JavaScript", "Bootstrap", "UI Design"],
      liveUrl: "https://fardin007n.github.io/Brainwave_Matrix_Intern/",
      codeUrl: "https://github.com/fardin007n/Brainwave_Matrix_Intern"
    },
    {
      title: "WEATHERLY Weather App",
      description: "A responsive weather dashboard that fetches live weather data and presents temperature, humidity, wind speed, and condition details through a clean interface.",
      tags: ["Tailwind CSS", "JavaScript", "API", "Responsive UI"],
      liveUrl: "https://fardin007n.github.io/Weather_Application-main/",
      codeUrl: "https://github.com/fardin007n"
    },
    {
      title: "SPOTIFY Clone Music Player",
      description: "A Spotify-inspired music interface with playlist styling, playback controls, and interactive DOM behavior built for media handling and immersive dark UI design.",
      tags: ["HTML", "CSS", "JavaScript", "DOM", "React"],
      liveUrl: "https://github.com/fardin007n",
      codeUrl: "https://github.com/fardin007n"
    }
  ],
  experience: [
    {
      role: "Web and Mobile Development Intern",
      company: "IBMCEP",
      date: "Jun 2025 - Jul 2025",
      description: "Strengthened implementation skills across web and mobile development foundations while improving problem-solving and practical project execution.",
      tags: ["HTML", "CSS", "JavaScript", "Responsive UI"]
    },
    {
      role: "Web Development Intern",
      company: "Brainwave Matrix Solutions",
      date: "Jul 2025 - Present",
      description: "Worked on responsive layouts, interface structure, and presentation quality with focus on making web experiences more polished and professional.",
      tags: ["HTML", "CSS", "JavaScript", "Bootstrap", "UI Design"]
    },
    {
      role: "Full Stack Web Development Intern",
      company: "Future Intern",
      date: "Jul 2025 - Present",
      description: "Expanded hands-on exposure to UI thinking, development workflow, and application building across both client-side and backend-oriented tasks.",
      tags: ["Node.js", "MongoDB", "Firebase", "JavaScript"]
    }
  ]
}

export default function App() {
  const [portfolioData, setPortfolioData] = useState(() => {
    const saved = localStorage.getItem("portfolio_custom_data")
    return saved ? JSON.parse(saved) : defaultPortfolioData
  })

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false)
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)

  if (isAdminLoggedIn) {
    return (
      <AdminPanel
        portfolioData={portfolioData}
        setPortfolioData={setPortfolioData}
        onLogout={() => setIsAdminLoggedIn(false)}
      />
    )
  }

  return (
    <div className="app">
      <Navbar onOpenAdmin={() => setIsLoginModalOpen(true)} />
      <Hero data={portfolioData.hero} />
      <Skills data={portfolioData.skills} />
      <Projects data={portfolioData.projects} />
      <Experience data={portfolioData.experience} />
      <Contact />
      <Footer />

      <AdminLoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={() => setIsAdminLoggedIn(true)}
      />
    </div>
  )
}
