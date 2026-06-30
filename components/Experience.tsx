'use client'
import { motion } from 'framer-motion'

const experience = [
  {
    org: 'National Institute for Materials Science',
    role: 'Research and Automation Intern',
    location: 'Tsukuba, Japan',
    period: 'Jan 2026 – Mar 2026',
    points: [
      'Developed a desktop application using Python and OpenCV to calculate and correct drift correlation in STM images with sub-nanometer precision.',
      'Built an ORB-algorithm based image processing pipeline to analyze surface topography and drift.',
    ],
    tags: ['Python', 'OpenCV', 'Image Processing'],
  },
  {
    org: 'Indian Institute of Technology Delhi',
    role: 'Research Intern',
    location: 'Delhi, India',
    period: 'Jul 2025 – Aug 2025',
    points: [
      'Developed a Python-based thermal mapping system using OpenCV and Flirpy, enabling real-time pixel-wise temperature tracking via bolometer interfacing.',
    ],
    tags: ['Python', 'OpenCV', 'Flirpy'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="relative py-32 px-8 md:px-16 max-w-7xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-display text-4xl md:text-6xl font-bold mb-20"
      >
        Research <span className="gradient-text">Experience</span>
      </motion.h2>

      <div className="relative pl-8 md:pl-12">
        {/* vertical line */}
        <div className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-[var(--color-accent)] via-white/10 to-transparent" />

        <div className="flex flex-col gap-16">
          {experience.map((exp, i) => (
            <motion.div
              key={exp.org}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative"
            >
              <span className="absolute -left-[39px] md:-left-[55px] top-1.5 w-3 h-3 rounded-full bg-[var(--color-accent)] ring-4 ring-black" />

              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-3">
                <h3 className="font-display text-2xl md:text-3xl font-semibold">{exp.role}</h3>
                <span className="text-sm text-gray-500 tracking-wide">{exp.period}</span>
              </div>

              <p className="text-[var(--color-accent-2)] font-medium mb-1">{exp.org}</p>
              <p className="text-sm text-gray-500 mb-5">{exp.location}</p>

              <ul className="space-y-2.5 max-w-2xl">
                {exp.points.map((pt, pi) => (
                  <li key={pi} className="text-gray-400 leading-relaxed flex gap-3">
                    <span className="text-[var(--color-accent)] mt-1.5">▸</span>
                    {pt}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mt-5">
                {exp.tags.map((t) => (
                  <span key={t} className="text-xs px-3 py-1 rounded-full border border-white/10 text-gray-400">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}