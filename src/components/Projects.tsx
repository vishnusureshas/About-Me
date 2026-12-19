"use client"

import { motion } from "framer-motion"
import { BookOpen, Bot, Globe, ShoppingCart, ArrowUpRight, Box, DatabaseZap, Sparkles, CheckCircle2 } from "lucide-react"
import { miniProjects, mainProject } from "@/lib/data"
import DottedWaves from "@/components/DottedWaves"
import SectionHeading from "@/components/SectionHeading"

const iconMap: Record<string, React.ElementType> = { BookOpen, Bot, ShoppingCart, Globe }

export default function Projects() {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden bg-[#08090B]" id="projects">
      <DottedWaves className="opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-[#0B0C0E]/60 to-background pointer-events-none" />

      <div className="container mx-auto px-6 relative">
        <SectionHeading
          pill="Selected work"
          icon={<Box className="w-3.5 h-3.5" />}
          title="Featured"
          highlight="projects"
          sub="Enterprise flagship plus small focused builds — crafted with modern stacks and clean UX."
        />

        <div className="max-w-5xl mx-auto">
          {/* Featured ERP — full width */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -5 }}
            className="group relative rounded-[28px] opaque-glass protrude overflow-hidden p-7 sm:p-9"
          >
            <div className="absolute inset-x-12 top-0 h-[2px] bg-gradient-to-r from-[#FF6A00] via-[#FF8A35] to-transparent opacity-80" />
            <div className="absolute -top-24 -right-24 w-80 h-80 bg-gradient-to-br from-[#FF6A00]/10 to-[#FF8A35]/10 blur-3xl rounded-full pointer-events-none" />

            <div className="relative flex flex-col sm:flex-row sm:items-start gap-5">
              <span className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF6A00] to-[#C24E00] grid place-items-center shadow-[0_12px_32px_rgba(255,106,0,0.22)] border border-[#FF8A35]/30 flex-shrink-0 group-hover:scale-105 group-hover:-rotate-3 transition-transform duration-300">
                <DatabaseZap className="w-6 h-6 text-[#0B0B0C]" />
              </span>
              <div className="flex-1 min-w-0">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1 rounded-full bg-[#FF6A00]/10 border border-[#FF6A00]/25 text-[#FF8A35]">
                  <Sparkles className="w-3 h-3" /> FEATURED • ENTERPRISE
                </span>
                <h3 className="mt-3 font-serif font-bold text-2xl sm:text-[28px] tracking-tight text-[#F5F3F0] leading-tight">
                  {mainProject.title}
                </h3>
                <p className="text-sm font-medium text-[#FF8A35]/90 mt-1">{mainProject.subtitle}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#929397]">{mainProject.description}</p>
              </div>
            </div>

            <ul className="relative mt-6 grid sm:grid-cols-2 gap-3">
              {mainProject.features.map((f) => (
                <li key={f} className="flex gap-2.5 rounded-2xl bg-[#0E1012]/70 border border-[#25272A] p-3.5 text-[13px] leading-relaxed text-[#F5F3F0]/85">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#FF8A35]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <div className="relative mt-5 flex flex-wrap gap-2">
              {mainProject.techStack.map((t) => (
                <span key={t} className="px-3 py-1.5 rounded-full bg-white/[0.03] border border-[#25272A] text-xs font-medium text-[#929397] hover:text-[#F5F3F0] hover:border-[#FF6A00]/35 transition-colors cursor-default">
                  {t}
                </span>
              ))}
            </div>
          </motion.article>

          {/* Previous-style grid */}
          <div className="mt-6 grid sm:grid-cols-2 gap-5">
            {miniProjects.map((project, index) => {
              const Icon = iconMap[project.icon] || Globe
              return (
                <motion.article
                  key={project.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (index % 2) * 0.08, duration: 0.55 }}
                  whileHover={{ y: -6 }}
                  className="group relative rounded-[26px] opaque-glass protrude p-7 overflow-hidden flex flex-col min-h-[210px] hover:border-[#FF6A00]/25 transition-colors"
                >
                  <div className={`absolute inset-x-10 top-0 h-[2px] bg-gradient-to-r ${project.color} opacity-70`} />
                  <div className={`absolute -top-20 -right-20 w-44 h-44 bg-gradient-to-br ${project.color} opacity-[0.10] blur-3xl rounded-full pointer-events-none group-hover:opacity-[0.18] transition-opacity`} />

                  <div className="relative flex-1">
                    <div className={`w-13 h-13 p-3.5 rounded-2xl bg-gradient-to-br ${project.color} grid place-items-center shadow-[0_10px_28px_rgba(255,106,0,0.16)] border border-[#FF8A35]/30 mb-4 w-fit group-hover:scale-105 group-hover:-rotate-3 transition-transform duration-300`}>
                      <Icon className="w-6 h-6 text-[#0B0B0C]" />
                    </div>
                    <h4 className="font-serif font-bold text-[18px] leading-tight text-[#F5F3F0] group-hover:text-[#FF8A35] transition-colors">
                      {project.title}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#929397]">{project.description}</p>
                  </div>
                  <div className="relative mt-6 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.03] border border-[#25272A] text-xs font-medium tracking-wide text-[#929397] group-hover:bg-[#FF6A00] group-hover:text-[#0B0B0C] group-hover:border-[#FF6A00] transition-all">
                      Explore <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                    <span className="ml-auto text-[11px] font-medium text-[#66686C]">0{index + 1}</span>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
