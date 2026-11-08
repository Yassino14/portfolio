"use client"

import { motion } from "framer-motion"
import { GraduationCap, Calendar, MapPin } from "lucide-react"

const educationData = [
  {
    degree: "Engineering’s Degree in Data Science and Artificial Intelligence",
    school: "TEK-UP University Of Digital Sciences",
    year: "2025 - 2028",
    status: "In Progress",
    focus: "Deep Learning, Big Data Architecture & AI Systems",
  },
  {
    degree: "Bachelor’s Degree in Management Information System (MIS) (Business Intelligence)",
    school: "Higher Institute of Management Bizerte",
    year: "2022 - 2025",
    status: "Graduated",
    focus: "Business Intelligence, Enterprise Systems & Data Analytics",
  },
  {
    degree: "Baccalaureate in Computer Science",
    school: "Habib Thameur High School, Bizerte",
    year: "2021 - 2022",
    status: "Completed",
    focus: "Algorithmics, Programming Fundamentals & Mathematics",
  },
]

export default function Education() {
  return (
    <section id="education" className="py-24 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#e5c185] mb-3">
              <span>04</span>
              <span className="w-8 h-[1px] bg-[#e5c185]/50" />
              <span>Academic Foundation</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Academic{" "}
              <span className="font-serif italic font-normal text-[#f5dfb8]">
                Education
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
            A progressive academic trajectory from Computer Science foundations to
            Business Intelligence and advanced AI Engineering.
          </motion.p>
        </div>

        {/* Luxury Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Spine */}
          <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-[1px] md:-translate-x-1/2 bg-gradient-to-b from-[#e5c185] via-white/15 to-transparent" />

          <div className="space-y-10">
            {educationData.map((edu, index) => {
              const isEven = index % 2 === 0
              return (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.12 }}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline Node */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 top-7 z-20 flex items-center justify-center">
                    <span className="w-4 h-4 rounded-full bg-[#07070a] border-2 border-[#e5c185] shadow-[0_0_16px_rgba(229,193,133,0.8)]" />
                  </div>

                  {/* Card Column */}
                  <div
                    className={`w-full md:w-1/2 pl-16 md:pl-0 ${
                      isEven ? "md:pr-12" : "md:pl-12"
                    }`}
                  >
                    <div className="group glass-card glass-card-hover rounded-3xl p-7 relative overflow-hidden">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-[#e5c185]/15 text-[#f5dfb8] border border-[#e5c185]/30">
                          <Calendar className="w-3 h-3 text-[#e5c185]" />
                          {edu.year}
                        </span>
                        <span className="text-[10px] font-mono uppercase tracking-widest text-white/40 px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.06]">
                          {edu.status}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-white mb-2 leading-snug group-hover:text-[#f5dfb8] transition-colors">
                        {edu.degree}
                      </h3>

                      <div className="flex items-center gap-2 text-sm text-[#e5c185] font-medium mb-3">
                        <GraduationCap className="w-4 h-4 shrink-0" />
                        <span>{edu.school}</span>
                      </div>

                      <p className="text-xs text-white/50 leading-relaxed pt-3 border-t border-white/[0.06]">
                        {edu.focus}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
