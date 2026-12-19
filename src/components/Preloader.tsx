"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Check, Loader2, FastForward } from "lucide-react"

const STEPS = [
  { label: "Loading assets", at: 28 },
  { label: "Composing interface", at: 62 },
  { label: "Igniting visuals", at: 92 },
]

function statusFor(progress: number) {
  if (progress >= 100) return "Ready"
  if (progress >= 62) return "Refining details"
  if (progress >= 28) return "Composing layout"
  return "Preparing experience"
}

const RING = 66
const CIRC = 2 * Math.PI * RING

export default function Preloader() {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)
  const finished = useRef(false)

  const tipAngle = (progress / 100) * Math.PI * 2 - Math.PI / 2
  const tipX = 80 + RING * Math.cos(tipAngle)
  const tipY = 80 + RING * Math.sin(tipAngle)

  const finish = useCallback(() => {
    if (finished.current) return
    finished.current = true
    setProgress(100)
    setVisible(false)
    document.body.style.overflow = ""
    ;(window as unknown as { __portfolioReady?: boolean }).__portfolioReady = true
    window.dispatchEvent(new Event("preloader:done"))
  }, [])

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false
    if (reduced) {
      const t = window.setTimeout(finish, 200)
      return () => clearTimeout(t)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    let value = 0
    const tick = window.setInterval(() => {
      // fast start, gentle finish — feels alive, never stalls
      value += Math.max(1.6, (100 - value) * 0.08) + Math.random() * 2.4
      if (value >= 100) {
        window.clearInterval(tick)
        window.setTimeout(finish, 420)
      } else {
        setProgress(Math.floor(value))
      }
    }, 90)
    // hard cap: never trap the visitor (best practice)
    const cap = window.setTimeout(finish, 6000)
    return () => {
      window.clearInterval(tick)
      window.clearTimeout(cap)
      document.body.style.overflow = prevOverflow
    }
  }, [finish])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#08090B]"
          exit={{ opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          role="status"
          aria-live="polite"
          aria-label="Loading"
        >
          {/* Ambient warm depth */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(900px_500px_at_50%_-10%,rgba(255,106,0,0.10),transparent_62%)]" />
            <div className="absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,106,0,0.07),transparent_65%)] blur-2xl" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_75%_at_50%_50%,transparent_50%,rgba(0,0,0,0.5)_100%)]" />
          </div>

          {/* Refined centred panel */}
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-4 w-full max-w-[420px] overflow-hidden rounded-[32px] border border-[#25272A] bg-gradient-to-b from-[#16181B]/95 to-[#101214]/95 px-7 py-9 sm:px-9 sm:py-10 shadow-[0_32px_100px_rgba(0,0,0,0.6),0_0_70px_rgba(255,106,0,0.06)] backdrop-blur-xl"
          >
            <div className="absolute inset-x-14 top-0 h-px bg-gradient-to-r from-transparent via-[#FF6A00]/80 to-transparent" />
            <div className="absolute -top-24 -right-20 h-56 w-56 rounded-full bg-[#FF6A00]/10 blur-[60px] pointer-events-none" />

            <div className="relative flex flex-col items-center text-center">
              {/* Overline */}
              <span className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.3em] text-[#929397]">
                <span className="h-1 w-1 rounded-full bg-[#FF6A00] shadow-[0_0_8px_rgba(255,106,0,0.8)]" />
                Portfolio
              </span>

              {/* Monogram + delicate progress ring */}
              <div className="relative mt-7 h-40 w-40">
                <div className="absolute inset-4 rounded-full bg-[#FF6A00]/[0.07] blur-xl" aria-hidden="true" />
                {/* slow dashed halo */}
                <div className="absolute inset-0 animate-[border-spin_40s_linear_infinite] rounded-full border border-dashed border-white/[0.08]" aria-hidden="true" />

                {/* orbiting accent dot */}
                <motion.span
                  className="absolute inset-0"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
                  aria-hidden="true"
                >
                  <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#FF8A35] shadow-[0_0_10px_rgba(255,106,0,0.9)]" />
                </motion.span>

                {/* progress ring */}
                <svg viewBox="0 0 160 160" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
                  <defs>
                    <linearGradient id="lux-arc" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFB067" />
                      <stop offset="55%" stopColor="#FF8A35" />
                      <stop offset="100%" stopColor="#FF6A00" />
                    </linearGradient>
                  </defs>
                  <circle cx="80" cy="80" r={RING} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="2.5" />
                  <circle
                    cx="80"
                    cy="80"
                    r={RING}
                    fill="none"
                    stroke="url(#lux-arc)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray={CIRC}
                    strokeDashoffset={CIRC * (1 - progress / 100)}
                    style={{ filter: "drop-shadow(0 0 5px rgba(255,106,0,0.55))", transition: "stroke-dashoffset 0.15s ease-out" }}
                  />
                  <circle cx={tipX} cy={tipY} r="3.5" fill="#FF8A35" style={{ filter: "drop-shadow(0 0 6px rgba(255,106,0,0.9))" }} />
                  <circle cx={tipX} cy={tipY} r="1.4" fill="#ffffff" />
                </svg>

                {/* monogram core */}
                <div className="absolute inset-[26px] flex flex-col items-center justify-center rounded-full border border-[#25272A] bg-[#0D0F11]/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.05),inset_0_0_30px_rgba(255,106,0,0.05)]">
                  <span className="font-serif text-[46px] font-semibold leading-none gradient-text">V</span>
                  <span className="mt-1.5 h-px w-6 bg-gradient-to-r from-transparent via-[#FF8A35]/70 to-transparent" aria-hidden="true" />
                </div>
              </div>

              {/* Name + role */}
              <h1 className="mt-7 font-serif text-[26px] font-semibold tracking-tight text-[#F5F3F0] leading-none">
                Vishnu <span className="gradient-text">A.S</span>
              </h1>
              <p className="mt-2.5 text-[10px] font-medium uppercase tracking-[0.3em] text-[#66686C]">
                Full Stack Developer
              </p>

              {/* Linear progress + status */}
              <div className="mt-8 w-full max-w-[280px]">
                <div className="relative h-[3px] overflow-hidden rounded-full bg-[#25272A]/80">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#FF6A00] via-[#FF8A35] to-[#FFB067] shadow-[0_0_12px_rgba(255,106,0,0.5)] transition-[width] duration-150"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#929397]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF6A00] shadow-[0_0_8px_rgba(255,106,0,0.8)]" />
                    {statusFor(progress)}
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#66686C]">
                    {progress < 100 ? "Loading" : "Ready"}
                  </span>
                </div>
              </div>

              {/* Minimal checklist */}
              <ul className="mt-7 w-full max-w-[280px] space-y-2.5 border-t border-[#25272A] pt-6 text-left">
                {STEPS.map(({ label, at }) => {
                  const done = progress >= at
                  const active = !done && progress >= at - 28
                  return (
                    <li key={label} className="flex items-center gap-2.5 text-[12px]">
                      <span
                        className={`grid h-[18px] w-[18px] place-items-center rounded-full border transition-all duration-300 ${
                          done
                            ? "border-[#FF6A00]/45 bg-[#FF6A00]/10 text-[#FF8A35]"
                            : "border-[#25272A] bg-white/[0.02] text-transparent"
                        }`}
                      >
                        {done ? <Check className="h-2.5 w-2.5" /> : active ? <Loader2 className="h-2.5 w-2.5 animate-spin text-[#FF8A35]" /> : null}
                      </span>
                      <span className={`transition-colors ${done ? "text-[#F5F3F0]/85" : active ? "text-[#F5F3F0]/60" : "text-[#66686C]"}`}>
                        {label}
                      </span>
                    </li>
                  )
                })}
              </ul>

              {/* Skip */}
              <button
                onClick={finish}
                className="mt-7 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[10px] font-medium uppercase tracking-[0.24em] text-[#929397] transition-colors hover:text-[#FF8A35] focus-ring"
              >
                <FastForward className="h-3.5 w-3.5" /> Skip intro
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
