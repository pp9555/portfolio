'use client'

import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'

const Scene3D = dynamic(() => import('./Scene3D'), { ssr: false })

const skills = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'OpenCV', 'MongoDB', 'Docker']

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden flex flex-col">
      <div className="mesh-glow" />

      <nav className="relative z-20 flex items-center justify-between px-8 md:px-16 py-8">
        <span className="font-display text-sm tracking-[0.3em]">PRANSHU PAL</span>
        <div className="hidden md:flex gap-10 text-sm text-gray-400">
          <a href="#work" className="hover:text-white transition-colors">Work</a>
          <a href="#experience" className="hover:text-white transition-colors">Experience</a>
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>
      </nav>

      <div className="relative flex-1 grid md:grid-cols-2 items-center px-8 md:px-16">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-2 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent-2)] animate-pulse" />
            <span className="text-xs tracking-[0.25em] text-gray-400">AVAILABLE FOR WORK</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="font-display text-[13vw] md:text-7xl font-bold leading-[0.95] tracking-tight"
          >
            Building
            <br />
            <span className="gradient-text">scalable systems</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-7 text-gray-400 max-w-md text-lg leading-relaxed"
          >
            I'm a full-stack developer and researcher building production-grade SaaS platforms
  and automation pipelines — from distributed job queues to AI-driven workflows.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-10 flex gap-4"
          >
            <a href="#work" className="group relative px-7 py-3.5 rounded-full bg-white text-black font-medium overflow-hidden">
              <span className="relative z-10">View Work</span>
              <span className="absolute inset-0 bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-2)] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>
            <a href="#contact" className="px-7 py-3.5 rounded-full border border-white/15 hover:border-white/40 transition-colors">
              Let's Talk
            </a>
          </motion.div>
        </div>

        <div className="relative h-[55vh] md:h-[80vh] z-0">
          <Scene3D />
        </div>
      </div>

      {/* marquee strip */}
      <div className="relative z-10 border-t border-[var(--color-edge)] py-5 overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}
          className="flex gap-12 whitespace-nowrap text-gray-500 text-sm tracking-widest"
        >
          {[...skills, ...skills, ...skills].map((s, i) => (
            <span key={i} className="flex items-center gap-12">
              {s} <span className="text-[var(--color-accent)]">✦</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}