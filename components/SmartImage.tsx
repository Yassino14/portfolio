"use client"

import { useState } from "react"
import { Sparkles, Award, Code2, Cpu, Layers } from "lucide-react"

interface SmartImageProps {
  src: string
  alt: string
  category?: "project" | "certificate"
  subtitle?: string
  badge?: string
  className?: string
  imgClassName?: string
  accentIndex?: number
}

const gradients = [
  "from-[#1b1626] via-[#12131f] to-[#231915]",
  "from-[#131b24] via-[#11121a] to-[#1f1624]",
  "from-[#1e1815] via-[#101218] to-[#142024]",
  "from-[#171526] via-[#121118] to-[#261720]",
  "from-[#141e1d] via-[#11131a] to-[#211a14]",
]

export default function SmartImage({
  src,
  alt,
  category = "project",
  subtitle,
  badge,
  className = "",
  imgClassName = "object-cover",
  accentIndex = 0,
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  const grad = gradients[accentIndex % gradients.length]
  const cleanFileName = src?.replace(/^\//, "") || "media"

  const IconComponent =
    category === "certificate"
      ? Award
      : accentIndex % 3 === 0
      ? Cpu
      : accentIndex % 3 === 1
      ? Code2
      : Layers

  if (hasError || !src) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br ${grad} flex flex-col justify-between p-5 select-none group ${className}`}
      >
        {/* Architectural grid & ambient glow */}
        <div className="absolute inset-0 bg-dot-matrix opacity-40 pointer-events-none" />
        <div className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-[#e5c185]/15 blur-2xl group-hover:bg-[#e5c185]/25 transition-all duration-700 pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-36 h-36 rounded-full bg-rose-400/10 blur-2xl group-hover:bg-rose-400/20 transition-all duration-700 pointer-events-none" />

        {/* Top row */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-white/[0.06] text-[#e5c185] border border-[#e5c185]/20 backdrop-blur-md">
            <Sparkles className="w-3 h-3 text-[#e5c185]" />
            {badge || (category === "certificate" ? "Verified Credential" : "Featured Build")}
          </span>
          <span className="text-[10px] font-mono text-white/35 bg-black/30 px-2 py-0.5 rounded border border-white/[0.06]">
            {cleanFileName}
          </span>
        </div>

        {/* Center ornamental monogram / icon */}
        <div className="relative z-10 my-auto py-3 flex flex-col items-center justify-center text-center">
          <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-[#e5c185]/25 flex items-center justify-center mb-2.5 shadow-inner group-hover:scale-110 group-hover:border-[#e5c185]/50 transition-all duration-500">
            <IconComponent className="w-5 h-5 text-[#e5c185]" />
          </div>
          <p className="font-display font-semibold text-sm md:text-base text-white/90 line-clamp-2 px-2 tracking-tight">
            {alt}
          </p>
          {subtitle && (
            <p className="text-[11px] font-serif italic text-[#e5c185]/80 mt-0.5 line-clamp-1">
              {subtitle}
            </p>
          )}
        </div>

        {/* Bottom decorative line */}
        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-white/30">
          <span>YASSINE.LOUATI</span>
          <span className="w-12 h-[1px] bg-gradient-to-r from-transparent via-[#e5c185]/40 to-transparent" />
          <span>{category === "certificate" ? "CERT" : "PROJ"}</span>
        </div>
      </div>
    )
  }

  return (
    <div className={`relative overflow-hidden bg-[#0e0f17] ${className}`}>
      {!isLoaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-[#161722] to-[#0c0d14] animate-pulse flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-[#e5c185]/30 border-t-[#e5c185] animate-spin" />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full ${imgClassName} transition-all duration-700 ${
          isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105"
        }`}
      />
    </div>
  )
}

