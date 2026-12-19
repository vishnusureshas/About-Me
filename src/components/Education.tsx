"use client"

import { motion } from "framer-motion"
import { GraduationCap, Calendar, MapPin, ShieldCheck } from "lucide-react"
import { education } from "@/lib/data"
import SectionHeading from "@/components/SectionHeading"

export default function Education() {
  return (
    <section className="relative py-20 sm:py-28 bg-[#08090B] overflow-hidden" id="education">
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[640px] h-[260px] bg-[#FF6A00]/[0.07] blur-[80px] rounded-full pointer-events-none" />
      <div className="container mx-auto px-6 relative">
        <SectionHeading
          pill="Education"
          icon={<GraduationCap className="w-3.5 h-3.5" />}
          title="Academic"
          highlight="foundation"
          sub="Strong CS fundamentals fused with hands-on product engineering."
        />

        <div className="max-w-4xl mx-auto grid gap-6">
          {education.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              whileHover={{ y: -5 }}
              className="group relative rounded-[28px] opaque-glass protrude p-7 sm:p-9 overflow-hidden"
            >
              <div className="absolute inset-x-12 top-0 h-[2px] bg-gradient-to-r from-[#FF6A00] via-[#FF8A35] to-transparent opacity-80" />
              <div className="absolute -top-20 -right-20 w-72 h-72 bg-gradient-to-br from-[#FF6A00]/10 to-[#FF8A35]/10 blur-3xl rounded-full pointer-events-none" />
              <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_80%_at_80%_0%,black,transparent)]" />

              <div className="relative flex flex-col sm:flex-row sm:items-center gap-6">
                <div className="relative flex-shrink-0">
                  <div className="absolute -inset-1.5 rounded-[1.4rem] bg-gradient-to-br from-[#FF6A00]/40 to-[#FF8A35]/20 blur-md opacity-50 group-hover:opacity-80 transition-opacity" />
                  <div className="relative w-16 h-16 rounded-[1.2rem] bg-gradient-to-br from-[#FF6A00] to-[#C24E00] grid place-items-center border border-[#FF8A35]/30 shadow-[0_12px_30px_rgba(255,106,0,0.22)]">
                    <GraduationCap className="w-8 h-8 text-[#0B0B0C]" />
                  </div>
                </div>
                <div className="flex-1 min-w-0 text-center sm:text-left">
                  <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#FF8A35]/90">Bachelor&apos;s Degree</p>
                  <h3 className="mt-1 font-serif font-bold text-xl sm:text-2xl tracking-tight text-[#F5F3F0]">{edu.degree}</h3>
                  <div className="mt-3 flex flex-wrap justify-center sm:justify-start items-center gap-2 text-sm">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.03] border border-[#25272A] text-[#F5F3F0]/85 text-[13px]">
                      <MapPin className="w-3.5 h-3.5 text-[#FF8A35]" /> {edu.institution}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FF6A00]/10 border border-[#FF6A00]/25 text-[#FF8A35] text-[13px]">
                      <Calendar className="w-3.5 h-3.5" /> {edu.year}
                    </span>
                  </div>
                </div>
                <div className="flex sm:flex-col items-center gap-2 justify-center">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FF6A00]/10 border border-[#FF6A00]/25 text-[#FF8A35] text-xs font-medium">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#FF6A00] animate-pulse shadow-[0_0_12px_rgba(255,106,0,0.8)]" />
                </div>
              </div>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="rounded-[24px] border border-dashed border-[#25272A] bg-[#121416]/50 px-6 py-5 text-center text-sm text-[#929397]"
          >
            Continuous learning — <span className="text-[#F5F3F0] font-medium">System Design • Cloud • AI-driven development</span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
