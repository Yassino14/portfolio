"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, ArrowUpRight, Search, Sparkles } from "lucide-react"
import { FaGithub, FaLink } from "react-icons/fa"
import SmartImage from "@/components/SmartImage"

type Project = {
  title: string
  description: string
  image: string
  tags: string[]
  category: "AI & Data Science" | "Web & Full-Stack" | "Tools & Mobile"
  githubLink: string
  websiteLink?: string
}

const projectsData: Project[] = [
  {
    title: "Warehouse Route and Stock Optimizer",
    description:
      "An ASP.NET Core MVC app leveraging A*, Exhaustive Research and Constraint Programming algorithms for optimal stocking layouts and routing paths, reducing picker travel time and energy consumption.",
    image: "/smart.png",
    category: "AI & Data Science",
    tags: [
      "C#",
      "ASP.NET Core",
      "Dijkstra",
      "Warehouse Optimization",
      "A* Algorithm",
      "Exhaustive Research",
      "Constraint Programming",
      "sqlserver",
      "MVC",
      "Web Development",
    ],
    githubLink: "https://github.com/Yassino14/route",
  },
  {
    title: "UML Beast",
    description:
      "A Website built with Next.js. This UML Diagram Generator is powerful, free and simple to use — take a look!",
    image: "/uml.png",
    category: "Tools & Mobile",
    tags: ["Next.js", "Web Development", "UML", "Diagram", "Generator"],
    githubLink: "https://github.com/Yassino14/umlbeast.git",
    websiteLink: "https://yassino14.github.io/umlbeast/",

  },
  {
    title: "Portfolio with Next.js",
    description:
      "A personal portfolio built with Next.js, showcasing a variety of projects and highlighting web development skills.",
    image: "/portfolio.png",
    category: "Web & Full-Stack",
    tags: ["Next.js", "Web Development", "Portfolio"],
    githubLink: "https://github.com/Yassino14/portfolio.git",
    websiteLink: "https://www.foryassinozone.tech",
  },
  {
    title: "Nerdvana",
    description:
      "A website built with Next.js, packed with powerful features for geeks and nerds.",
    image: "/nerdvana.png",
    category: "Tools & Mobile",
    tags: [
      "Next.js",
      "Web Development",
      "Geek",
      "Nerd",
      "LaTeX",
      "Software",
      "Converter",
      "Pomodoro",
      "Idea",
      "Advisor",
    ],
    githubLink: "https://github.com/Yassino14/nerdvana",
    websiteLink: "https://yassino14.github.io/Nerdvana/",

  },
  {
    title: "Islamy",
    description: "Islamic AI Chatbot for religious questions.",
    image: "/Islamy.png",
    category: "AI & Data Science",
    tags: [
      "Next.js",
      "Web Development",
      "islam",
      "chatbot",
      "ai",
      "api",
      "learn",
      "islamic",
      "gpt",
      "assistant",
    ],
    githubLink: "https://github.com/Yassino14/Islamy",
    websiteLink: "https://yassino14.github.io/Islamy-Chatbot/",

  },
  {
    title: "Photool",
    description:
      "A website built with Next.js for Photo Editing and Enhancing.",
    image: "/photool.png",
    category: "Tools & Mobile",
    tags: [
      "Next.js",
      "Web Development",
      "design",
      "photo",
      "editing",
      "effects",
      "photoshop",
      "images",
      "crop",
      "contrast",
    ],
    githubLink: "https://github.com/Yassino14/photool",
    websiteLink: "https://yassino14.github.io/Photool/",

  },
  {
    title: "MERN Habit Tracker",
    description:
      "A habit tracker built with the MERN stack that helps users keep track of their daily habits, offering a simple and user-friendly interface.",
    image: "/ht.png",
    category: "Web & Full-Stack",
    tags: ["MERN", "MongoDB", "React", "Node.js"],
    githubLink: "https://github.com/Yassino14/projet_mern.git",
    websiteLink: "https://yassino14.github.io/projet_mern/",
  },
  {
    title: "Sa77a - Sleep & Hydration Tracker (Android)",
    description:
      "An Android app designed for tracking sleep and hydration, with a focus on creating personalized reminders and health tips.",
    image: "/mob.jpg",
    category: "Tools & Mobile",
    tags: ["Android", "Java", "Sleep Tracking", "Hydration"],
    githubLink: "https://github.com/Yassino14/sa77a-android-app",
  },
  {
    title: "AI-based Diet Planner",
    description:
      "A Django-based web app that uses AI to generate personalized meal plans based on users’ weight, height, activity level, age, and gender.",
    image: "/ai.png",
    category: "AI & Data Science",
    tags: ["Django", "Python", "AI", "API"],
    githubLink: "https://github.com/Yassino14/Sa77a-DietPlanner.git",

  },
  {
    title: "Streamlit Tunisair Flight Predictor",
    description:
      "A machine learning model deployed using Streamlit that predicts Tunisair flight arrivals, analyzing data to estimate whether a flight will be on time or late.",
    image: "/stream.png",
    category: "AI & Data Science",
    tags: ["Streamlit", "Machine Learning", "Python", "Flight Prediction"],
    githubLink:
      "https://github.com/Yassino14/Streamlit-Flight-Delay-Predictor.git",

  },
  {
    title: "Emotion Detector with OpenCV & Streamlit",
    description:
      "An emotion detection app built with OpenCV and Streamlit that uses facial recognition to detect emotions in real-time from video input.",
    image: "/emo.jpg",
    category: "AI & Data Science",
    tags: ["OpenCV", "Streamlit", "Machine Learning", "Emotion Detection"],
    githubLink: "https://github.com/Yassino14/Emotion-Detector.git",

  },
  {
    title: "Chart.js Dashboards",
    description:
      "Interactive and data-driven dashboards created using Chart js, showcasing various data visualizations and analytics.",
    image: "/chartjs.png",
    category: "AI & Data Science",
    tags: ["Chart js", "Data Visualization", "Dashboards"],
    githubLink: "https://github.com/Yassino14/Dashboard-Smart-Stock",
    websiteLink: "https://yassino14.github.io/Dashboard-Smart-Stock/",
  },
  {
    title: "Zaytoun - Palestinian Identity Website",
    description:
      "Zaytoun is a lightweight website and AI chatbot that preserves Palestinian memory, culture, and truth.",
    image: "/zaytoun.png",
    category: "AI & Data Science",
    tags: ["Chatbot", "Palestine", "Gemini"],
    githubLink: "https://github.com/Yassino14/Zaytoun-",
    websiteLink: "https://yassino14.github.io/Zaytoun-",
  },
  {
    title: "ZooLand - Interactive Zoo Website",
    description:
      "This isn't just a website; it's a dynamic, interactive platform built to bring the wonders of the animal kingdom to your fingertips",
    image: "/zooland.png",
    category: "Web & Full-Stack",
    tags: ["Gemini", "Zoo", "Chatbot"],
    githubLink: "https://github.com/Yassino14/Zooland",
    websiteLink: "https://yassino14.github.io/Zooland",
  },
  {
    title: "VisionDB - SQL Query Guide",
    description:
      "a practical bridge from visual insights to the queries that create them",
    image: "/visiondb.png",
    category: "Tools & Mobile",
    tags: ["SQL", "Query", "Database"],
    githubLink: "https://github.com/Yassino14/VisionDB",
    websiteLink: "https://yassino14.github.io/VisionDB",
  },
  {
    title: "VisionMapper - The mind mapping tool",
    description: "Get a full interactive mind map in seconds.",
    image: "/visionmap.png",
    category: "Tools & Mobile",
    tags: ["MindMap", "tool", "Brainstorm"],
    githubLink: "https://github.com/Yassino14/VisionMapper",
    websiteLink: "https://yassino14.github.io/VisionMapper",
  },
  {
    title: "Local AI voice assistant",
    description: "speech with gTTS and Gemini model at the backend",
    image: "/him.png",
    category: "AI & Data Science",
    tags: ["AI", "Voice", "Assistant"],
    githubLink: "https://github.com/Yassino14/Him-Local-AI-Voice-Assistant",
  },
  {
    title: "Vision Front",
    description:
      "250+ essential, production-ready code snippets across 10 different frameworks",
    image: "/visionf.jfif",
    category: "Web & Full-Stack",
    tags: ["AI", "Voice", "Assistant", "Frontend", "Snippets"],
    githubLink: "https://github.com/Yassino14/VisionFront",
    websiteLink: "https://yassino14.github.io/VisionFront/",
  },
  {
    title: "KIKI Joke website",
    description:
      "a lightweight, mobile-friendly jokes site with JkeAPI for English/French fallback.",
    image: "/KIKI.jfif",
    category: "Web & Full-Stack",
    tags: ["Jokes", "API", "Web Development"],
    githubLink: "https://github.com/Yassino14/KIKI-Jokes",
    websiteLink: "https://yassino14.github.io/KIKI-Jokes/",
  },
]

const categories = [
  "All",
  "AI & Data Science",
  "Web & Full-Stack",
  "Tools & Mobile",
] as const

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [activeCategory, setActiveCategory] = useState<string>("All")
  const [searchQuery, setSearchQuery] = useState<string>("")

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchesCategory =
        activeCategory === "All" || project.category === activeCategory
      const matchesSearch =
        !searchQuery.trim() ||
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tags.some((t) =>
          t.toLowerCase().includes(searchQuery.toLowerCase())
        )
      return matchesCategory && matchesSearch
    })
  }, [activeCategory, searchQuery])

  return (
    <section id="projects" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#e5c185] mb-3">
              <span>07</span>
              <span className="w-8 h-[1px] bg-[#e5c185]/50" />
              <span>Selected Works</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Featured{" "}
              <span className="font-serif italic font-normal text-[#f5dfb8]">
                Projects
              </span>
            </h2>
          </motion.div>

          {/* Search Input */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative w-full lg:w-72"
          >
            <Search className="w-4 h-4 text-white/40 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects or stack..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white/[0.04] border border-white/10 focus:border-[#e5c185]/50 focus:outline-none text-xs text-white placeholder:text-white/35 transition-colors"
            />
          </motion.div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-12">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-mono transition-all duration-300 ${isSelected
                  ? "bg-[#e5c185] text-[#07070a] font-semibold shadow-[0_0_20px_rgba(229,193,133,0.35)]"
                  : "bg-white/[0.04] text-white/65 border border-white/10 hover:text-white hover:border-white/25"
                  }`}
              >
                {cat}
              </button>
            )
          })}
          <span className="ml-auto text-xs font-mono text-white/35 hidden sm:inline">
            Showing {filteredProjects.length} of {projectsData.length} builds
          </span>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: (idx % 6) * 0.05 }}
                onClick={() => setSelectedProject(project)}
                className="group glass-card glass-card-hover rounded-3xl overflow-hidden cursor-pointer flex flex-col justify-between"
              >
                {/* Project Visual Cover */}
                <div className="relative h-56 w-full overflow-hidden border-b border-white/[0.06]">
                  <SmartImage
                    src={project.image}
                    alt={project.title}
                    category="project"
                    subtitle={project.category}
                    badge={project.category}
                    accentIndex={idx}
                    className="w-full h-full group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* Quick Hover Action Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07070a]/90 via-[#07070a]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#f5dfb8] bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-[#e5c185]/30">
                      <Sparkles className="w-3 h-3 text-[#e5c185]" />
                      View Case Details
                    </span>
                    <div className="w-8 h-8 rounded-full bg-[#e5c185] text-[#07070a] flex items-center justify-center">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#e5c185]">
                        {project.category}
                      </span>
                      <span className="font-mono text-xs text-white/25">
                        #{String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-white mb-2.5 group-hover:text-[#f5dfb8] transition-colors line-clamp-1">
                      {project.title}
                    </h3>

                    <p className="text-sm text-white/60 leading-relaxed mb-5 line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tags.slice(0, 4).map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/[0.04] text-white/70 border border-white/[0.07]"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 4 && (
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-[#e5c185]/10 text-[#e5c185] border border-[#e5c185]/20">
                          +{project.tags.length - 4}
                        </span>
                      )}
                    </div>

                    {/* Footer Links */}
                    <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {project.githubLink && (
                          <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 text-xs font-mono text-white/65 hover:text-[#e5c185] transition-colors"
                            title="GitHub Repository"
                          >
                            <FaGithub size={15} />
                            <span>Code</span>
                          </a>
                        )}
                        {project.websiteLink && (
                          <a
                            href={project.websiteLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#e5c185] hover:text-[#f5dfb8] transition-colors"
                            title="Live Demo"
                          >
                            <FaLink size={14} />
                            <span>Live</span>
                          </a>
                        )}
                      </div>

                      <span className="text-[11px] font-mono text-white/35 group-hover:text-white/70 transition-colors">
                        Inspect &rarr;
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* MODAL DETAIL VIEW */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-xl flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ y: 24, scale: 0.95, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 24, scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="glass-card rounded-3xl max-w-2xl w-full overflow-hidden border border-white/15 shadow-2xl max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#e5c185]">
                    {selectedProject.category}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/15 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="overflow-y-auto p-6 space-y-6">
                <div className="h-64 sm:h-72 w-full rounded-2xl overflow-hidden border border-white/10">
                  <SmartImage
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    category="project"
                    subtitle={selectedProject.category}
                    badge={selectedProject.category}
                    className="w-full h-full"
                  />
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-2">
                    Overview
                  </h4>
                  <p className="text-white/80 leading-relaxed text-sm sm:text-base">
                    {selectedProject.description}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-2.5">
                    Technologies &amp; Keywords
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="bg-white/[0.05] border border-white/10 text-xs font-mono text-[#f5dfb8] px-3 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Action Footer */}
              <div className="px-6 py-4 bg-white/[0.02] border-t border-white/10 flex flex-wrap items-center gap-3">
                {selectedProject.githubLink && (
                  <a
                    href={selectedProject.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] text-white text-xs font-display font-semibold border border-white/10 transition-colors"
                  >
                    <FaGithub size={16} />
                    <span>Source Code</span>
                  </a>
                )}
                {selectedProject.websiteLink && (
                  <a
                    href={selectedProject.websiteLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#e5c185] hover:bg-[#f5dfb8] text-[#07070a] text-xs font-display font-semibold transition-colors"
                  >
                    <FaLink size={14} />
                    <span>Visit Live Site</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
