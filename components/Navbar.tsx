"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa"
import { FaSquareUpwork } from "react-icons/fa6"
import { Menu, X, ArrowUpRight } from "lucide-react"
import Link from "next/link"

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#internships" },
  { name: "Education", href: "#education" },
  { name: "Certifications", href: "#certifications" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
]

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/yassine-louati-9629a219a/",
    icon: FaLinkedin,
  },
  {
    name: "GitHub",
    href: "https://github.com/Yassino14",
    icon: FaGithub,
  },
  {
    name: "Upwork",
    href: "https://www.upwork.com/freelancers/~01ff93ad493d0f6467",
    icon: FaSquareUpwork,
  },
  {
    name: "Email",
    href: "mailto:louati.yessine1@gmail.com",
    icon: FaEnvelope,
  },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("#home")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30)

      const sections = navItems.map((item) => item.href)
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.querySelector(sections[i])
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 160) {
            setActiveSection(sections[i])
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMobileMenuOpen(false)
    setActiveSection(href)
    const element = document.querySelector(href)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div
            className={`flex items-center justify-between rounded-full px-4 md:px-6 py-2.5 transition-all duration-500 ${
              scrolled
                ? "bg-[#0b0b12]/80 backdrop-blur-2xl border border-white/[0.1] shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
                : "bg-white/[0.02] backdrop-blur-md border border-white/[0.06]"
            }`}
          >
            {/* Brand Logo */}
            <Link
              href="#home"
              onClick={(e) => scrollToSection(e, "#home")}
              className="flex items-center gap-3 group"
            >
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#f5dfb8] via-[#e5c185] to-[#b88644] flex items-center justify-center text-[#07070a] font-display font-bold text-sm tracking-tighter shadow-[0_0_20px_rgba(229,193,133,0.3)] group-hover:scale-105 transition-transform">
                YL
              </div>
              <div className="flex flex-col">
                <span className="font-display font-semibold text-base tracking-tight text-white group-hover:text-[#e5c185] transition-colors">
                  Yassine Louati
                </span>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/45 hidden sm:block">
                  AI & Data Engineer
                </span>
              </div>
            </Link>

            {/* Desktop Nav Items */}
            <nav className="hidden lg:flex items-center gap-1 bg-white/[0.03] border border-white/[0.06] rounded-full p-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.href
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => scrollToSection(e, item.href)}
                    className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors duration-300 ${
                      isActive ? "text-[#07070a]" : "text-white/70 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#f5dfb8] to-[#e5c185] shadow-[0_0_16px_rgba(229,193,133,0.4)]"
                      />
                    )}
                    <span className="relative z-10">{item.name}</span>
                  </a>
                )
              })}
            </nav>

            {/* Right Socials + CTA */}
            <div className="hidden md:flex items-center gap-2">
              <div className="flex items-center gap-1 pr-2 border-r border-white/10">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target={social.href.startsWith("mailto") ? undefined : "_blank"}
                    rel={social.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    aria-label={social.name}
                    title={social.name}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white/60 hover:text-[#e5c185] hover:bg-white/[0.06] transition-all duration-200"
                  >
                    <social.icon size={15} />
                  </a>
                ))}
              </div>
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, "#contact")}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-white/[0.07] hover:bg-[#e5c185] text-white hover:text-[#07070a] border border-white/10 hover:border-[#e5c185] transition-all duration-300"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-10 h-10 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-white hover:text-[#e5c185] transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-20 z-50 lg:hidden rounded-3xl bg-[#0d0e16]/95 backdrop-blur-2xl border border-white/10 p-6 shadow-2xl"
          >
            <div className="flex flex-col space-y-2">
              {navItems.map((item, idx) => {
                const isActive = activeSection === item.href
                return (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    onClick={(e) => scrollToSection(e, item.href)}
                    className={`flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
                      isActive
                        ? "bg-gradient-to-r from-[#e5c185]/20 to-transparent text-[#e5c185] border border-[#e5c185]/30"
                        : "text-white/75 hover:bg-white/[0.04] hover:text-white"
                    }`}
                  >
                    <span>{item.name}</span>
                    <span className="font-mono text-[10px] text-white/30">0{idx + 1}</span>
                  </motion.a>
                )
              })}
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target={social.href.startsWith("mailto") ? undefined : "_blank"}
                    rel={social.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    aria-label={social.name}
                    className="w-9 h-9 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-white/70 hover:text-[#e5c185] hover:border-[#e5c185]/40 transition-all"
                  >
                    <social.icon size={16} />
                  </a>
                ))}
              </div>
              <a
                href="/cv.pdf"
                download
                className="px-4 py-2 rounded-full text-xs font-semibold bg-[#e5c185] text-[#07070a]"
              >
                Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
