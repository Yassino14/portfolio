"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Kanban } from "lucide-react"
import {
  FaReact,
  FaPython,
  FaDatabase,
  FaJira,
  FaBrain,
  FaAndroid,
  FaHtml5,
  FaCss3,
  FaJs,
  FaStar,
  FaPhp,
  FaWindows,
  FaRProject,
  FaChartBar,
  FaUsers,
  FaHandsHelping,
  FaGit,
  FaGithub,
  FaCode,
  FaWind,
  FaJava,
  FaFileExcel,
  FaFilePowerpoint,
} from "react-icons/fa"
import {
  SiNumpy,
  SiKeras,
  SiPandas,
  SiStreamlit,
  SiCanva,
  SiSharp,
  SiDotnet,
  SiMysql,
  SiSwagger,
} from "react-icons/si"

const skillsData = [
  {
    category: "Programming Languages",
    icon: FaCode,
    skills: [
      { name: "Python", icon: FaPython, color: "#4B8BBE" },
      { name: "JavaScript", icon: FaJs, color: "#F7DF1E" },
      { name: "Java", icon: FaJava, color: "#5382A1" },
      { name: "C#", icon: SiSharp, color: "#B166CC" },
      { name: "HTML", icon: FaHtml5, color: "#E34F26" },
      { name: "CSS", icon: FaCss3, color: "#2965F1" },
      { name: "PHP", icon: FaPhp, color: "#8993BE" },
      { name: "VB.NET", icon: FaWindows, color: "#7B61FF" },
      { name: "R", icon: FaRProject, color: "#4D8FD6" },
    ],
  },
  {
    category: "Frameworks & Libraries",
    icon: FaReact,
    skills: [
      { name: "React", icon: FaReact, color: "#61DAFB" },
      { name: "ASP.NET", icon: SiDotnet, color: "#8A6FE8" },
      { name: "NumPy", icon: SiNumpy, color: "#4DABCF" },
      { name: "Matplotlib", icon: FaPython, color: "#3898EC" },
      { name: "Seaborn", icon: FaPython, color: "#5BC0BE" },
      { name: "Keras", icon: SiKeras, color: "#FF4D4D" },
      { name: "Pandas", icon: SiPandas, color: "#8C7AE6" },
      { name: "YOLO", icon: FaBrain, color: "#FFAA00" },
      { name: "Streamlit", icon: SiStreamlit, color: "#FF4B4B" },
      { name: "Django", icon: FaPython, color: "#44B78B" },
      { name: "Tailwind", icon: FaWind, color: "#38BDF8" },
    ],
  },
  {
    category: "Databases",
    icon: FaDatabase,
    skills: [
      { name: "Oracle SQL", icon: FaDatabase, color: "#F80000" },
      { name: "SQL", icon: FaDatabase, color: "#5CA4EA" },
      { name: "MySQL", icon: SiMysql, color: "#00A3C4" },
      { name: "PostgreSQL", icon: FaDatabase, color: "#5A9BD5" },
      { name: "MongoDB", icon: FaDatabase, color: "#47A248" },
    ],
  },
  {
    category: "Tools & Technologies",
    icon: FaCode,
    skills: [
      { name: "Jira", icon: FaJira, color: "#2684FF" },
      { name: "Kanban", icon: Kanban, color: "#38BDF8" },
      { name: "Swagger", icon: SiSwagger, color: "#85EA2D" },
      { name: "StarUML", icon: FaStar, color: "#F97316" },
      { name: "Android Studio", icon: FaAndroid, color: "#3DDC84" },
      { name: "Gemini", icon: FaStar, color: "#60A5FA" },
      { name: "Power BI", icon: FaChartBar, color: "#F2C811" },
      { name: "Git", icon: FaGit, color: "#F05032" },
      { name: "GitHub", icon: FaGithub, color: "#E5E7EB" },
      { name: "VS Code", icon: FaCode, color: "#22A6F2" },
      { name: "Excel", icon: FaFileExcel, color: "#33C481" },
      { name: "PowerPoint", icon: FaFilePowerpoint, color: "#F25F3A" },
      { name: "Canva", icon: SiCanva, color: "#00C4CC" },
    ],
  },
  {
    category: "Soft Skills",
    icon: FaUsers,
    skills: [
      { name: "Leadership", icon: FaUsers, color: "#F59E0B" },
      { name: "Teamwork", icon: FaHandsHelping, color: "#34D399" },
    ],
  },
]

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>("All")

  const filteredCategories =
    activeCategory === "All"
      ? skillsData
      : skillsData.filter((c) => c.category === activeCategory)

  return (
    <section id="skills" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#e5c185] mb-3">
              <span>06</span>
              <span className="w-8 h-[1px] bg-[#e5c185]/50" />
              <span>Technical Arsenal</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Skills &amp;{" "}
              <span className="font-serif italic font-normal text-[#f5dfb8]">
                Technologies
              </span>
            </h2>
          </motion.div>

          {/* Interactive Filter Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-wrap gap-2"
          >
            {["All", ...skillsData.map((s) => s.category)].map((tab) => {
              const isSelected = activeCategory === tab
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveCategory(tab)}
                  className={`px-4 py-2 rounded-full text-xs font-mono transition-all duration-300 ${
                    isSelected
                      ? "bg-[#e5c185] text-[#07070a] font-semibold shadow-[0_0_20px_rgba(229,193,133,0.35)]"
                      : "bg-white/[0.04] text-white/65 border border-white/10 hover:text-white hover:border-white/25"
                  }`}
                >
                  {tab}
                </button>
              )
            })}
          </motion.div>
        </div>

        {/* Category Bento Blocks */}
        <div className="space-y-8">
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.category}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, delay: categoryIndex * 0.05 }}
                className="glass-card rounded-3xl p-6 sm:p-8"
              >
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/[0.06]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#e5c185]/15 border border-[#e5c185]/30 flex items-center justify-center text-[#e5c185]">
                      <category.icon size={18} />
                    </div>
                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                        {category.category}
                      </h3>
                      <p className="text-xs font-mono text-white/40">
                        {category.skills.length}{" "}
                        {category.skills.length === 1 ? "Skill" : "Skills"}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-white/25 hidden sm:inline">
                    // 0{categoryIndex + 1}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ y: -4, scale: 1.02 }}
                      className="group relative rounded-2xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.06] hover:border-[#e5c185]/40 p-4 flex flex-col items-center justify-center text-center transition-all duration-300"
                    >
                      <div className="w-11 h-11 rounded-xl bg-black/30 border border-white/[0.05] flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform duration-300">
                        <skill.icon size={24} color={skill.color} />
                      </div>
                      <span className="text-xs sm:text-sm font-medium text-white/80 group-hover:text-white transition-colors">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
