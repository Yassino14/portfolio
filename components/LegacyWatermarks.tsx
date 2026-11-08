"use client"

export default function LegacyWatermarks() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
    >
      {/* 1. Hero Area Whisper */}
      <div className="absolute top-[11vh] right-[4%] text-right">
        <p className="font-serif italic text-3xl md:text-5xl text-white/[0.025] tracking-widest">
          i&apos;m going to make my bloodline proud
        </p>
      </div>

      <div className="absolute top-[52vh] -left-8 md:left-[2%]">
        <p className="font-display font-bold text-6xl md:text-9xl uppercase tracking-[0.28em] text-[#e5c185]/[0.018]">
          LEGACY
        </p>
      </div>

      {/* Vertical Margin Engraving — Left */}
      <div className="hidden lg:block fixed left-3 top-1/2 -translate-y-1/2 -rotate-90 origin-left">
        <span className="font-mono text-[10px] uppercase tracking-[0.55em] text-white/[0.03] whitespace-nowrap">
          I&apos;M GOING TO MAKE MY BLOODLINE PROUD &bull; LEGACY OVER EVERYTHING
        </span>
      </div>

      {/* Vertical Margin Engraving — Right */}
      <div className="hidden lg:block fixed right-3 top-1/2 -translate-y-1/2 rotate-90 origin-right">
        <span className="font-mono text-[10px] uppercase tracking-[0.55em] text-[#e5c185]/[0.028] whitespace-nowrap">
          THE LOUATI LEGACY &bull; BUILT TO OUTLAST TIME
        </span>
      </div>

      {/* 2. About Section Whisper */}
      <div className="absolute top-[16%] left-1/2 -translate-x-1/2 w-full text-center">
        <p className="font-display font-extrabold text-5xl sm:text-7xl md:text-8xl uppercase tracking-[0.22em] text-white/[0.016] whitespace-nowrap">
          MAKE MY BLOODLINE PROUD
        </p>
      </div>

      <div className="absolute top-[22%] right-[6%]">
        <p className="font-mono text-xs uppercase tracking-[0.45em] text-[#e5c185]/[0.032]">
          // 001 : ETERNAL LEGACY IN MOTION
        </p>
      </div>

      {/* 3. Experience & Internships Area */}
      <div className="absolute top-[31%] left-[5%]">
        <p className="font-serif italic text-4xl md:text-6xl text-white/[0.022] tracking-wider">
          building a name they will never forget
        </p>
      </div>

      <div className="absolute top-[38%] right-[-2%]">
        <p className="font-display font-black text-7xl md:text-[10rem] uppercase tracking-[0.2em] text-white/[0.014]">
          BLOODLINE
        </p>
      </div>

      {/* 4. Education & Certifications Area */}
      <div className="absolute top-[47%] left-[8%]">
        <p className="font-mono text-xs uppercase tracking-[0.5em] text-white/[0.028]">
          I&apos;M GOING TO MAKE MY BLOODLINE PROUD
        </p>
      </div>

      <div className="absolute top-[55%] right-[10%] text-right">
        <p className="font-serif italic text-3xl md:text-5xl text-[#e5c185]/[0.025] tracking-widest">
          relentless ambition &bull; timeless legacy
        </p>
      </div>

      {/* 5. Skills Section Area */}
      <div className="absolute top-[64%] left-1/2 -translate-x-1/2 w-full text-center">
        <p className="font-display font-black text-6xl sm:text-8xl md:text-[9rem] uppercase tracking-[0.3em] text-white/[0.015] whitespace-nowrap">
          LEGACY
        </p>
      </div>

      {/* 6. Projects Gallery Area */}
      <div className="absolute top-[74%] left-[4%]">
        <p className="font-serif italic text-3xl md:text-5xl text-white/[0.024] tracking-wider">
          i&apos;m going to make my bloodline proud
        </p>
      </div>

      <div className="absolute top-[81%] right-[5%] text-right">
        <p className="font-mono text-[11px] uppercase tracking-[0.45em] text-[#e5c185]/[0.03]">
          DESTINED FOR GREATNESS // NO PLAN B // LEGACY
        </p>
      </div>

      {/* 7. Testimonials & Contact Area */}
      <div className="absolute top-[89%] left-1/2 -translate-x-1/2 w-full text-center">
        <p className="font-display font-bold text-4xl sm:text-6xl md:text-8xl uppercase tracking-[0.25em] text-white/[0.016] whitespace-nowrap">
          BLOODLINE PROUD
        </p>
      </div>

      <div className="absolute bottom-[3%] left-1/2 -translate-x-1/2 text-center">
        <p className="font-serif italic text-xl md:text-2xl text-[#e5c185]/[0.035] tracking-[0.2em]">
          &ldquo;i&apos;m going to make my bloodline proud&rdquo;
        </p>
      </div>
    </div>
  )
}

