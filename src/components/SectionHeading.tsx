"use client"

import { motion } from "framer-motion"

export default function SectionHeading({
  pill,
  icon,
  title,
  highlight,
  sub,
}: {
  pill: string
  icon: React.ReactNode
  title: string
  highlight: string
  sub: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="max-w-3xl mx-auto text-center mb-12 sm:mb-16 relative"
    >
      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#121416]/80 border border-[#25272A] backdrop-blur text-[11px] font-medium tracking-[0.18em] uppercase text-[#929397] shadow-[0_0_24px_rgba(255,106,0,0.08)]">
        <span className="text-[#FF8A35]">{icon}</span> {pill}
      </span>
      <h2 className="mt-5 font-serif font-semibold tracking-[-0.02em] text-4xl sm:text-5xl md:text-[48px] leading-[1.08] text-[#F5F3F0] text-balance">
        {title} <span className="gradient-text drop-shadow-[0_0_28px_rgba(255,106,0,0.22)]">{highlight}</span>
      </h2>
      <p className="mt-4 text-[#929397] leading-relaxed text-balance max-w-xl mx-auto">{sub}</p>
      <div className="mt-6 flex items-center justify-center gap-2" aria-hidden="true">
        <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#FF6A00]/60" />
        <span className="w-1.5 h-1.5 rounded-full bg-[#FF8A35] shadow-[0_0_12px_rgba(255,106,0,0.8)]" />
        <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#FF8A35]/50" />
      </div>
    </motion.div>
  )
}
