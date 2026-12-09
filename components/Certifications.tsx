"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Award, ExternalLink, X, ShieldCheck } from "lucide-react"
import SmartImage from "@/components/SmartImage"

type Certification = {
  title: string
  issuer: string
  image: string
  url?: string
  fit?: "cover" | "contain"
}

const certifications: Certification[] = [
  {
    title: "Oracle Database SQL Certified Associate",
    issuer: "Oracle",
    image: "/oracle.png",
    url: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=59D99408370195A79547E2DC2FA723E6B87508983AD21DECD393A355A6D1663D"
  },
  {
    title: "PCAP™ – Certified Associate Python Programmer",
    issuer: "Python Institute (OpenEDG)",
    image: "/pcap.png",
    url: "https://www.credly.com/badges/2251bf51-9b48-4266-9e91-3a41a3fb959e/public_url",
  },
  {
    title: "Professional Scrum Master I",
    issuer: "Scrum.org",
    image: "/psm.jfif",
    url: "https://www.credly.com/badges/4cb32abe-7fb0-42c5-ab76-cc8880c36a9e/public_url",
  },
  {
    title: "Professional Scrum Master II (PSM II)",
    issuer: "Scrum.org",
    image: "/psm2.png",
    fit: "contain",
  },
  {
    title: "Professional Scrum Master – AI Essentials (PSM-AIE)",
    issuer: "Scrum.org",
    image: "/psm-ai.png",
    fit: "contain",
  },
  {
    title: "Professional Scrum Product Owner I (PSPO I)",
    issuer: "Scrum.org",
    image: "/pspo1.png",
    url: "https://www.scrum.org/certificates/1370429",
    fit: "contain",
  },
  {
    title: "Agile Project Management From HP",
    issuer: "HP LIFE",
    image: "/hp.jfif",
  },
  {
    title: "Introduction to Prompt Engineering with GitHub Copilot",
    issuer: "GitHub & Microsoft",
    image: "/gitcopilot.jfif",
  },
  {
    title: "Artificial Intelligence for Business",
    issuer: "AI Business Specialization",
    image: "/aibusiness.jfif",
  },
  {
    title: "Gemini for Google Workspace",
    issuer: "Google Cloud",
    image: "/gemini.jfif",
  },
  {
    title: "Online Freelancing Strategies and AI",
    issuer: "Digital Freelancing & AI",
    image: "/aifreelance.jfif",
  },
]

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null)

  return (
    <section id="certifications" className="py-24 md:py-32 relative">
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
              <span>05</span>
              <span className="w-8 h-[1px] bg-[#e5c185]/50" />
              <span>Verified Credentials</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Licenses &amp;{" "}
              <span className="font-serif italic font-normal text-[#f5dfb8]">
                Certifications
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
            Continuous learning and industry-recognized certifications in Oracle
            SQL, Python programming, Prompt Engineering, Generative AI, and Agile leadership.
          </motion.p>
        </div>

        {/* 3-Column Chic Grid for Certifications */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              onClick={() => setSelectedCert(cert)}
              className="group glass-card glass-card-hover rounded-3xl overflow-hidden cursor-pointer flex flex-col justify-between"
            >
              {/* Certificate Visual Area */}
              <div className="relative h-52 w-full overflow-hidden border-b border-white/[0.06]">
                <SmartImage
                  src={cert.image}
                  alt={cert.title}
                  category="certificate"
                  subtitle={cert.issuer}
                  badge="Certified"
                  accentIndex={i}
                  className="w-full h-full group-hover:scale-105 transition-transform duration-700"
                  imgClassName={cert.fit === "contain" ? "object-contain p-5" : "object-cover"}
                />

                {/* Hover Overlay Pill */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#07070a]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#f5dfb8] bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-[#e5c185]/30">
                    Inspect Credential
                  </span>
                  {cert.url && (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="w-8 h-8 rounded-full bg-[#e5c185] text-[#07070a] flex items-center justify-center hover:scale-110 transition-transform"
                      title="Verify on Credly"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#e5c185]">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {cert.issuer}
                    </span>
                    <span className="font-mono text-xs text-white/25">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-white group-hover:text-[#f5dfb8] transition-colors leading-snug">
                    {cert.title}
                  </h3>
                </div>

                {cert.url && (
                  <div className="mt-5 pt-3 border-t border-white/[0.06] flex items-center justify-between">
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[#e5c185] hover:underline"
                    >
                      <span>Verify Public Badge</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Certificate Inspection */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card rounded-3xl max-w-2xl w-full overflow-hidden border border-white/15 shadow-2xl"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <Award className="w-5 h-5 text-[#e5c185]" />
                  <div>
                    <h3 className="font-display font-semibold text-white text-base">
                      {selectedCert.title}
                    </h3>
                    <p className="text-xs font-mono text-white/50">
                      {selectedCert.issuer}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/15 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="h-80 sm:h-[440px] w-full bg-black/40 p-2">
                <SmartImage
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  category="certificate"
                  subtitle={selectedCert.issuer}
                  badge="Official Certificate"
                  className="w-full h-full rounded-xl"
                  imgClassName="object-contain"
                />
              </div>

              {selectedCert.url && (
                <div className="px-6 py-4 bg-white/[0.02] border-t border-white/10 flex justify-end">
                  <a
                    href={selectedCert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#e5c185] text-[#07070a] font-display font-semibold text-xs hover:bg-[#f5dfb8] transition-colors"
                  >
                    <span>Verify Official Credential</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
