'use client'
import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'
import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6'

const socials = [
  { icon: FaGithub, href: 'https://github.com/pp9555', label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/pranshu-pal-9477b82a3', label: 'LinkedIn' },
]
export default function Contact() {
  return (
    <section id="contact" className="relative py-32 px-8 md:px-16 max-w-7xl mx-auto">
      <div className="relative rounded-3xl border border-[var(--color-edge)] overflow-hidden px-8 md:px-16 py-20 text-center">
        <div className="mesh-glow opacity-60" />

        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-10 text-xs tracking-[0.25em] text-gray-500"
        >
          LET'S CONNECT
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="relative z-10 font-display text-4xl md:text-6xl font-bold mt-5 leading-tight"
        >
          Got an idea?
          <br />
          <span className="gradient-text">Let's build it.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="relative z-10 text-gray-400 mt-6 max-w-md mx-auto"
        >
          Open to freelance projects, collaborations, and full-time roles.
          I usually reply within a day.
        </motion.p>

        <motion.a
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          href="mailto:copytheater@gmail.com"
          className="relative z-10 inline-flex items-center gap-2 mt-10 px-8 py-4 rounded-full bg-white text-black font-medium hover:scale-105 transition-transform"
        >
          <Mail size={18} />
          copytheater@gmail.com
        </motion.a>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="relative z-10 flex justify-center gap-5 mt-12"
        >
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 flex items-center justify-center rounded-full border border-white/15 text-gray-400 hover:text-white hover:border-white/40 transition-colors"
            >
              <Icon size={18} />
            </a>
          ))}
        </motion.div>
      </div>

      <footer className="text-center text-gray-600 text-sm mt-16">
        © {new Date().getFullYear()} Pranshu Pal. Built with Next.js & Three.js.
      </footer>
    </section>
  )
}