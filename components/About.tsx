"use client"

import { motion } from "framer-motion"
import { FaHandsHelping, FaBuilding, FaBriefcase } from "react-icons/fa"
import { SiCalibreweb, SiGoogle } from "react-icons/si"
import { Code2, Cpu, Sparkles, Compass, Calendar, ArrowUpRight, Database } from "lucide-react"

const aboutItems = [
  {
    number: "01",
    title: "Innovative Developer",
    content: "Passionate about building intelligent systems and enhancing user experiences.",
    icon: Code2,
    accent: "from-[#e5c185]/20 to-transparent",
    tag: "Engineering",
  },
  {
    number: "02",
    title: "Problem Solver & Optimizer",
    content: "Enjoys tackling complex challenges with algorithmic rigor and efficiency.",
    icon: Compass,
    accent: "from-indigo-500/20 to-transparent",
    tag: "Algorithms",
  },
  {
    number: "03",
    title: "AI & Data Science Engineer",
    content: "From machine learning models to data-driven insights, always exploring the power of AI.",
    icon: Cpu,
    accent: "from-emerald-500/20 to-transparent",
    tag: "Intelligence",
  },
  {
    number: "04",
    title: "Business Intelligence Specialist",
    content: "Translating complex operational data into actionable dashboards and strategic value.",
    icon: Database,
    accent: "from-amber-500/20 to-transparent",
    tag: "Analytics",
  },
]

const clubItems = [
  {
    name: "InnovLab Tekup",
    subtitle: "Member",
    icon: FaHandsHelping,
    badge: "Innovation Lab",
  },
  {
    name: "Tunisian Red Crescent",
    subtitle: "Volunteer",
    icon: FaHandsHelping,
    badge: "Humanitarian",
  },
  {
    name: "Enactus ISG Bizerte",
    subtitle: "Member",
    icon: SiCalibreweb,
    badge: "Social Impact",
  },
  {
    name: "Google Developer Club",
    subtitle: "Active Member",
    icon: SiGoogle,
    badge: "Tech Community",
  },
]

const internshipItems = [
  {
    company: "Yazaki",
    role: "Summer Intern",
    duration: "July 2024",
    icon: FaBuilding,
    domain: "Automotive Systems & IT",
  },
  {
    company: "SCSI.TN",
    role: "Web and AI algorithms Development Intern",
    duration: "Feb 2025 - June 2025",
    icon: FaBriefcase,
    domain: "ERP & AI Optimization",
  },
  {
    company: "Wic Mic Group",
    role: "Web and AI algorithms Development Intern",
    duration: "Feb 2025 - June 2025",
    icon: FaBriefcase,
    domain: "Smart Manufacturing & Web",
  },
]

export default function AboutPage() {
  return (
    <>
      {/* SECTION 1: ABOUT ME */}
      <section id="about" className="py-24 md:py-32 relative">
        <div className="container mx-auto px-4 md:px-6">
          {/* Editorial Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#e5c185] mb-3">
                <span>01</span>
                <span className="w-8 h-[1px] bg-[#e5c185]/50" />
                <span>Identity &amp; Vision</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
                About{" "}
                <span className="font-serif italic font-normal text-[#f5dfb8]">
                  Me
                </span>
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-white/55 text-sm md:text-base max-w-md"
            >
              Bridging rigorous algorithmic thinking, modern web engineering, and
              creative storytelling across every discipline I touch.
            </motion.p>
          </div>

          {/* 4-Card Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aboutItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group glass-card glass-card-hover rounded-3xl p-7 flex flex-col justify-between relative overflow-hidden"
              >
                {/* Top subtle gradient glow */}
                <div
                  className={`absolute -top-20 -right-20 w-44 h-44 rounded-full bg-gradient-to-br ${item.accent} blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-700`}
                />

                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 group-hover:border-[#e5c185]/40 flex items-center justify-center text-[#e5c185] transition-colors">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs text-white/30 group-hover:text-[#e5c185] transition-colors">
                      /{item.number}
                    </span>
                  </div>

                  <span className="inline-block text-[10px] font-mono uppercase tracking-[0.2em] text-[#e5c185]/80 mb-2">
                    {item.tag}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-white mb-3 group-hover:text-[#f5dfb8] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/60 leading-relaxed">
                    {item.content}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-white/35">
                  <span>CORE PILLAR</span>
                  <Sparkles className="w-3.5 h-3.5 text-[#e5c185]/60 group-hover:rotate-45 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: INTERNSHIPS */}
      <section id="internships" className="py-24 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#e5c185] mb-3">
                <span>02</span>
                <span className="w-8 h-[1px] bg-[#e5c185]/50" />
                <span>Professional Journey</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
                Selected{" "}
                <span className="font-serif italic font-normal text-[#f5dfb8]">
                  Internships
                </span>
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-white/55 text-sm md:text-base max-w-md"
            >
              Real-world engineering experience delivering web platforms and AI
              optimization algorithms for industry leaders.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {internshipItems.map((internship, index) => (
              <motion.div
                key={internship.company}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="group glass-card glass-card-hover rounded-3xl p-7 relative overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#e5c185]/10 border border-[#e5c185]/25 flex items-center justify-center text-[#e5c185]">
                      <internship.icon className="w-5 h-5" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-white/[0.04] border border-white/10 text-[#f5dfb8]">
                      <Calendar className="w-3 h-3 text-[#e5c185]" />
                      {internship.duration}
                    </span>
                  </div>

                  <span className="text-[11px] font-mono uppercase tracking-widest text-white/40 block mb-1">
                    {internship.domain}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white mb-2 group-hover:text-[#e5c185] transition-colors">
                    {internship.company}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    {internship.role}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-white/35">
                    EXP // 0{index + 1}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-[#e5c185] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: CLUBS & COMMUNITY INVOLVEMENT */}
      <section id="clubs" className="py-24 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#e5c185] mb-3">
                <span>03</span>
                <span className="w-8 h-[1px] bg-[#e5c185]/50" />
                <span>Leadership &amp; Impact</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
                Clubs &amp;{" "}
                <span className="font-serif italic font-normal text-[#f5dfb8]">
                  Community Involvement
                </span>
              </h2>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {clubItems.map((club, index) => (
              <motion.div
                key={club.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group glass-card glass-card-hover rounded-3xl p-6 flex flex-col items-start justify-between"
              >
                <div className="w-full flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 group-hover:border-[#e5c185]/40 flex items-center justify-center text-[#e5c185] transition-all">
                    <club.icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/[0.04] text-white/50 border border-white/[0.06]">
                    {club.badge}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-lg font-semibold text-white mb-1 group-hover:text-[#f5dfb8] transition-colors">
                    {club.name}
                  </h3>
                  <p className="text-sm text-[#e5c185]/80 font-mono">
                    {club.subtitle}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
