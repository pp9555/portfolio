'use client'
import { motion } from 'framer-motion'

const groups = [
  { label: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'C'] },
  { label: 'Web Dev', items: ['React', 'Next.js', 'Node.js', 'Express.js', 'Tailwind CSS'] },
  { label: 'AI / Automation', items: ['RAG Pipelines', 'Google Gemini API', 'OpenCV', 'Puppeteer'] },
  { label: 'Database & Tools', items: ['MongoDB', 'Redis', 'PostgreSQL', 'Docker', 'BullMQ'] },
]

export default function Stack() {
  return (
    <section className="py-32 px-8 md:px-16 max-w-7xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-display text-4xl md:text-5xl font-bold mb-16"
      >
        My <span className="gradient-text">Toolkit</span>
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-10">
        {groups.map((g, gi) => (
          <motion.div
            key={g.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: gi * 0.1 }}
          >
            <h3 className="text-sm tracking-[0.2em] text-gray-500 mb-5">{g.label.toUpperCase()}</h3>
            <ul className="space-y-3">
              {g.items.map((item) => (
                <li key={item} className="flex items-center gap-3 text-lg text-gray-300 hover:text-white transition-colors group">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] group-hover:scale-150 transition-transform" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}