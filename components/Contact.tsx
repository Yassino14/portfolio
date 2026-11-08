"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { toast } from "@/components/ui/use-toast"
import { Send, Download, ArrowUpRight, Sparkles, CheckCircle2, AlertCircle } from "lucide-react"
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa"
import { FaSquareUpwork } from "react-icons/fa6"

const contactChannels = [
  {
    name: "LinkedIn",
    handle: "Yassine Louati",
    href: "https://www.linkedin.com/in/yassine-louati-9629a219a/",
    icon: FaLinkedin,
  },
  {
    name: "GitHub",
    handle: "@Yassino14",
    href: "https://github.com/Yassino14",
    icon: FaGithub,
  },
  {
    name: "Upwork",
    handle: "Freelance Profile",
    href: "https://www.upwork.com/freelancers/~01ff93ad493d0f6467",
    icon: FaSquareUpwork,
  },
  {
    name: "Email",
    handle: "louati.yessine1@gmail.com",
    href: "mailto:louati.yessine1@gmail.com",
    icon: FaEnvelope,
  },
]

export default function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errorText, setErrorText] = useState<string | null>(null)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    setErrorText(null)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error || "Failed to send message.")
      }

      if (data.mode === "mailto-fallback") {
        // Open user's email client pre-filled as immediate fallback while SMTP_PASS is placeholder
        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`)
        const body = encodeURIComponent(
          `Hi Yassine,\n\n${message}\n\n---\nFrom: ${name}\nEmail: ${email}`
        )
        window.location.href = `mailto:${data.recipient || "louati.yessine1@gmail.com"}?subject=${subject}&body=${body}`
      }

      setSubmitted(true)
      setName("")
      setEmail("")
      setMessage("")

      toast({
        title: "Message sent!",
        description:
          data.mode === "smtp"
            ? "Thank you for your message! It has been delivered directly to my inbox."
            : "Your message was logged and your mail client has been opened to complete delivery.",
      })

      setTimeout(() => setSubmitted(false), 5000)
    } catch (err: any) {
      const msg = err?.message || "Something went wrong while sending your message."
      setErrorText(msg)
      toast({
        title: "Could not send message",
        description: msg,
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="pt-24 pb-12 md:pt-32 md:pb-16 relative overflow-hidden">
      {/* Ambient Footer Glow */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] rounded-full bg-[#e5c185]/10 blur-[150px]" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#e5c185] mb-3">
              <span>09</span>
              <span className="w-8 h-[1px] bg-[#e5c185]/50" />
              <span>Initiate Collaboration</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Contact{" "}
              <span className="font-serif italic font-normal text-[#f5dfb8]">
                Me
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <a
              href="/cv.pdf"
              download
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white/[0.05] hover:bg-[#e5c185] text-white hover:text-[#07070a] border border-white/15 hover:border-[#e5c185] font-display font-semibold text-xs tracking-wide transition-all duration-300"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Channels & Availability */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="glass-card rounded-3xl p-7 mb-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Open for Opportunities</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white mb-2">
                Let&apos;s build something extraordinary together.
              </h3>
              <p className="text-sm text-white/60 leading-relaxed">
                Whether you have an AI &amp; Data Science challenge, a full-stack
                product to launch, or a creative collaboration in mind, reach out
                directly below.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {contactChannels.map((channel) => (
                <a
                  key={channel.name}
                  href={channel.href}
                  target={channel.href.startsWith("mailto") ? undefined : "_blank"}
                  rel={channel.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  className="group glass-card glass-card-hover rounded-2xl p-4 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 group-hover:border-[#e5c185]/40 flex items-center justify-center text-[#e5c185] shrink-0 transition-colors">
                      <channel.icon size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-mono uppercase tracking-wider text-white/45">
                        {channel.name}
                      </p>
                      <p className="text-sm font-display font-medium text-white truncate group-hover:text-[#f5dfb8] transition-colors">
                        {channel.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-[#e5c185] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Luxury Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="glass-card rounded-3xl p-8 sm:p-10">
              <h3 className="font-display text-2xl font-bold text-white mb-2">
                Send a Direct Message
              </h3>
              <p className="text-sm text-white/55 mb-8">
                Fill out the form below and it will be sent straight to{" "}
                <span className="text-[#f5dfb8] font-mono text-xs">
                  louati.yessine1@gmail.com
                </span>
                .
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-widest text-white/60 block">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                      required
                      className="w-full px-4 py-3.5 rounded-2xl bg-white/[0.03] border border-white/10 focus:border-[#e5c185]/60 focus:bg-white/[0.05] focus:outline-none text-sm text-white placeholder:text-white/30 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-widest text-white/60 block">
                      Your Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@example.com"
                      required
                      className="w-full px-4 py-3.5 rounded-2xl bg-white/[0.03] border border-white/10 focus:border-[#e5c185]/60 focus:bg-white/[0.05] focus:outline-none text-sm text-white placeholder:text-white/30 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-widest text-white/60 block">
                    Your Message
                  </label>
                  <textarea
                    name="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your project, idea, or opportunity..."
                    required
                    rows={5}
                    className="w-full px-4 py-3.5 rounded-2xl bg-white/[0.03] border border-white/10 focus:border-[#e5c185]/60 focus:bg-white/[0.05] focus:outline-none text-sm text-white placeholder:text-white/30 transition-all resize-none"
                  />
                </div>

                {errorText && (
                  <div className="flex items-center gap-2 text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-xl px-4 py-3">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorText}</span>
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#f5dfb8] via-[#e5c185] to-[#d49b54] text-[#07070a] font-display font-semibold text-sm tracking-wide shadow-[0_10px_30px_rgba(229,193,133,0.3)] hover:shadow-[0_15px_40px_rgba(229,193,133,0.5)] hover:scale-[1.02] disabled:opacity-60 transition-all duration-300"
                  >
                    {submitted ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Message Sent!</span>
                      </>
                    ) : (
                      <>
                        <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <a
                    href="/cv.pdf"
                    download
                    className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-[#e5c185]/35 text-[#f5dfb8] hover:bg-[#e5c185]/10 font-display font-medium text-xs uppercase tracking-wider transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Resume</span>
                  </a>
                </div>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Bottom Editorial Footer */}
        <div className="mt-24 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-white/40">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#e5c185]" />
            <span>&copy; {new Date().getFullYear()} Yassine Louati (Yassino). All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#home" className="hover:text-[#e5c185] transition-colors">
              Back to Top &uarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
