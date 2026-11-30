"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight, Download, Sparkles, Database, Cpu, Code2 } from "lucide-react"

const marqueeItems = [
  "Data Science & AI Engineering",
  "Machine Learning & Computer Vision",
  "Full-Stack Web Architecture",
  "Optimization & Heuristics",
  "Business Intelligence & Analytics",
  "Deep Learning & Neural Networks",
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 md:pt-40 md:pb-28 flex flex-col justify-between overflow-hidden"
    >
      {/* Ambient Luxury Lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 w-[520px] h-[520px] rounded-full bg-[#e5c185]/12 blur-[140px] animate-pulse-glow" />
        <div className="absolute top-1/3 -right-24 w-[450px] h-[450px] rounded-full bg-rose-500/10 blur-[140px] animate-pulse-glow" />
        <div className="absolute bottom-0 left-10 w-[400px] h-[400px] rounded-full bg-indigo-500/10 blur-[140px]" />
        <div className="absolute inset-0 bg-luxury-grid opacity-80" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Editorial Typography & CTAs */}
          <div className="lg:col-span-7 text-left">
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-[#e5c185]/25 backdrop-blur-xl mb-7"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#f5dfb8]">
                Available for Innovation &bull; Tunisia &amp; Worldwide
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <p className="font-serif italic text-2xl md:text-3xl text-[#e5c185] mb-2">
                Hello, I&apos;m
              </p>
              <h1 className="font-display text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-bold tracking-tight leading-[1.02] mb-6">
                <span className="text-white">Yassine </span>
                <span className="text-gradient-gold">Louati</span>
                <span className="text-[#e5c185]">.</span>
              </h1>
            </motion.div>

            {/* Role Subtitle */}
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-xl sm:text-2xl md:text-3xl font-display font-medium text-white/90 leading-snug mb-6 max-w-2xl"
            >
              Data Science and AI Engineer,{" "}
              <span className="font-serif italic font-normal text-[#f5dfb8]">
                Full-Stack Developer
              </span>{" "}
              and Machine Learning Enthusiast
            </motion.h2>

            {/* Bio Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-base md:text-lg text-white/65 leading-relaxed mb-9 max-w-xl"
            >
              A creative problem-solver who combines technical expertise with innovative
              thinking to craft elegant solutions for complex challenges.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-wrap items-center gap-4 mb-12"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-gradient-to-r from-[#f5dfb8] via-[#e5c185] to-[#d49b54] text-[#07070a] font-display font-semibold text-sm tracking-wide shadow-[0_10px_35px_rgba(229,193,133,0.3)] hover:shadow-[0_15px_45px_rgba(229,193,133,0.5)] hover:scale-[1.02] transition-all duration-300"
              >
                <span>Get in Touch</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full glass-card text-white hover:text-[#e5c185] hover:border-[#e5c185]/40 font-display font-medium text-sm transition-all duration-300"
              >
                <Sparkles className="w-4 h-4 text-[#e5c185]" />
                <span>Explore Projects</span>
              </a>

              <a
                href="/cv.pdf"
                download
                className="inline-flex items-center gap-2 px-5 py-4 rounded-full text-xs font-mono uppercase tracking-wider text-white/65 hover:text-white transition-colors"
              >
                <Download className="w-4 h-4 text-[#e5c185]" />
                <span>Resume / CV</span>
              </a>
            </motion.div>

            {/* Quick Metrics Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="grid grid-cols-3 gap-4 max-w-lg pt-8 border-t border-white/10"
            >
              <div>
                <p className="font-display text-2xl md:text-3xl font-bold text-white">
                  20<span className="text-[#e5c185]">+</span>
                </p>
                <p className="text-xs text-white/50 font-mono uppercase tracking-wider mt-1">
                  Projects Shipped
                </p>
              </div>
              <div>
                <p className="font-display text-2xl md:text-3xl font-bold text-white">
                  10<span className="text-[#e5c185]">+</span>
                </p>
                <p className="text-xs text-white/50 font-mono uppercase tracking-wider mt-1">
                  Certifications
                </p>
              </div>
              <div>
                <p className="font-display text-2xl md:text-3xl font-bold text-white">
                  3<span className="text-[#e5c185]">+</span>
                </p>
                <p className="text-xs text-white/50 font-mono uppercase tracking-wider mt-1">
                  AI &amp; Web Internships
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Luxury Orbital Portrait */}
          <div className="lg:col-span-5 flex items-center justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-80 h-80 sm:w-96 sm:h-96 flex items-center justify-center"
            >
              {/* Outer Rotating Orbital Ring */}
              <div className="absolute inset-0 rounded-full border border-dashed border-[#e5c185]/30 animate-spin-slow" />

              {/* Second Counter-Rotating Ring */}
              <motion.div
                animate={{ rotate: [360, 0] }}
                transition={{ duration: 28, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="absolute inset-5 rounded-full border border-white/10"
              >
                <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#e5c185] shadow-[0_0_15px_#e5c185]" />
                <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-rose-400 shadow-[0_0_12px_#fb7185]" />
              </motion.div>

              {/* Soft Glow Backdrop */}
              <div className="absolute inset-10 rounded-full bg-gradient-to-tr from-[#e5c185]/25 via-rose-400/15 to-indigo-500/20 blur-2xl animate-pulse" />

              {/* Portrait Frame */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full p-2 bg-gradient-to-b from-[#f5dfb8]/40 via-[#e5c185]/15 to-white/5 shadow-[0_25px_70px_rgba(0,0,0,0.85)]">
                <div className="relative w-full h-full rounded-full overflow-hidden bg-[#0c0d14] border border-white/15">
                  <Image
                    src="/ppp.png"
                    alt="Yassine Louati"
                    fill
                    priority
                    className="object-cover rounded-full scale-105 hover:scale-110 transition-transform duration-700"
                  />
                </div>
              </div>

              {/* Floating Glass Badge 1: AI & Data Science */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                className="absolute -top-2 -left-2 sm:left-0 glass-card px-3.5 py-2.5 rounded-2xl flex items-center gap-2.5 shadow-xl"
              >
                <div className="w-8 h-8 rounded-xl bg-[#e5c185]/15 border border-[#e5c185]/30 flex items-center justify-center text-[#e5c185]">
                  <Cpu className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-white/45">
                    Specialty
                  </p>
                  <p className="text-xs font-display font-semibold text-white">
                    AI &amp; Data Science
                  </p>
                </div>
              </motion.div>

              {/* Floating Glass Badge 2: Business Intelligence & Data */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: 0.6,
                }}
                className="absolute bottom-4 -left-4 sm:-left-6 glass-card px-3.5 py-2.5 rounded-2xl flex items-center gap-2.5 shadow-xl"
              >
                <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-400">
                  <Database className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-white/45">
                    Analytics
                  </p>
                  <p className="text-xs font-display font-semibold text-white">
                    Data &amp; BI Solutions
                  </p>
                </div>
              </motion.div>

              {/* Floating Glass Badge 3: Full-Stack & ML */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 5,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: 1.2,
                }}
                className="absolute top-1/2 -right-4 sm:-right-8 glass-card px-3.5 py-2.5 rounded-2xl flex items-center gap-2.5 shadow-xl"
              >
                <div className="w-8 h-8 rounded-xl bg-indigo-500/15 border border-indigo-400/30 flex items-center justify-center text-indigo-300">
                  <Code2 className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-white/45">
                    Builder
                  </p>
                  <p className="text-xs font-display font-semibold text-white">
                    Full-Stack &amp; ML
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Infinite Editorial Marquee */}
      <div className="relative z-10 mt-16 border-y border-white/[0.07] bg-white/[0.015] backdrop-blur-sm py-3.5 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, index) => (
            <div key={index} className="flex items-center mx-6">
              <span className="text-xs font-mono uppercase tracking-[0.22em] text-white/55">
                {item}
              </span>
              <span className="ml-12 text-[#e5c185] text-xs">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
