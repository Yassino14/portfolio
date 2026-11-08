"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react"

const testimonials = [
  {
    name: "Yazaki Tunisia",
    position: "Global automotive parts supplier",
    content:
      "With a deep understanding of technical issues and a strategic mindset, Yessine excels in crafting innovative solutions",
    tag: "Automotive Industry",
  },
  {
    name: "SCSI.tn",
    position: "a leading ERP integrator since 2001.",
    content:
      "Yessine stands out for his ability to combine creativity and technical skills to design solutions tailored to the most complex challenges.",
    tag: "Enterprise ERP & AI",
  },
  {
    name: "WIC MIC Group",
    position: "Leading denim garment manufacturer in Tunisia",
    content:
      "Yassine tackled every challenge brilliantly, achieved well-deserved success, and delivered an amazing project with outstanding performance.",
    tag: "Industrial Innovation",
  },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    )
  }

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    )
  }

  return (
    <section id="testimonials" className="py-24 md:py-32 relative overflow-hidden">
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
              <span>08</span>
              <span className="w-8 h-[1px] bg-[#e5c185]/50" />
              <span>Endorsements</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Industry{" "}
              <span className="font-serif italic font-normal text-[#f5dfb8]">
                Testimonials
              </span>
            </h2>
          </motion.div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevTestimonial}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-full glass-card flex items-center justify-center text-white/75 hover:text-[#e5c185] hover:border-[#e5c185]/40 transition-all"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={nextTestimonial}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-full glass-card flex items-center justify-center text-white/75 hover:text-[#e5c185] hover:border-[#e5c185]/40 transition-all"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Featured Editorial Spotlight Card */}
        <div className="max-w-4xl mx-auto">
          <div className="glass-card rounded-3xl p-8 sm:p-12 md:p-14 relative overflow-hidden">
            {/* Decorative Watermark Quote */}
            <Quote className="w-28 h-28 text-[#e5c185]/[0.07] absolute -top-4 -right-4 pointer-events-none" />

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45 }}
                className="relative z-10"
              >
                <div className="flex items-center justify-between gap-4 mb-8">
                  <span className="px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-widest bg-[#e5c185]/15 text-[#f5dfb8] border border-[#e5c185]/30">
                    {testimonials[currentIndex].tag}
                  </span>
                  <div className="flex items-center gap-1 text-[#e5c185]">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>

                <blockquote className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-white/95 leading-relaxed mb-10">
                  &ldquo;{testimonials[currentIndex].content}&rdquo;
                </blockquote>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-white/10">
                  <div>
                    <p className="font-display text-xl font-bold text-[#e5c185]">
                      {testimonials[currentIndex].name}
                    </p>
                    <p className="text-sm text-white/55">
                      {testimonials[currentIndex].position}
                    </p>
                  </div>

                  {/* Interactive Partner Pills */}
                  <div className="flex items-center gap-2">
                    {testimonials.map((item, index) => (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => setCurrentIndex(index)}
                        className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all ${
                          index === currentIndex
                            ? "bg-[#e5c185] text-[#07070a] font-semibold"
                            : "bg-white/[0.05] text-white/50 hover:text-white"
                        }`}
                      >
                        0{index + 1}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
