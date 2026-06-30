// 'use client'
// import { motion } from 'framer-motion'

// const projects = [
//   { n: '01', title: 'Nebula Commerce', desc: 'Full-stack storefront with real-time inventory & 3D product previews.', tags: ['Next.js', 'Three.js', 'Stripe'] },
//   { n: '02', title: 'Pulse Dashboard', desc: 'Real-time analytics dashboard with WebSocket data streams.', tags: ['React', 'Node.js', 'Redis'] },
//   { n: '03', title: 'Aether Studio', desc: 'Interactive 3D configurator for a furniture brand.', tags: ['WebGL', 'R3F', 'TypeScript'] },
// ]

// export default function Projects() {
//   return (
//     <section id="work" className="relative py-32 px-8 md:px-16 max-w-7xl mx-auto">
//       <motion.h2
//         initial={{ opacity: 0, y: 30 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         className="font-display text-4xl md:text-6xl font-bold mb-20"
//       >
//         Selected <span className="gradient-text">Work</span>
//       </motion.h2>

//       <div className="flex flex-col">
//         {projects.map((p, i) => (
//           <motion.a
//             href="#"
//             key={p.n}
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6, delay: i * 0.1 }}
//             className="group grid md:grid-cols-[80px_1fr_auto] items-center gap-6 py-10 border-t border-[var(--color-edge)] last:border-b hover:bg-white/[0.02] transition-colors px-4 -mx-4"
//           >
//             <span className="font-display text-gray-600 text-lg">{p.n}</span>
//             <div>
//               <h3 className="font-display text-3xl md:text-4xl font-semibold group-hover:text-[var(--color-accent)] transition-colors">
//                 {p.title}
//               </h3>
//               <p className="text-gray-500 mt-2 max-w-md">{p.desc}</p>
//               <div className="flex gap-2 mt-4">
//                 {p.tags.map((t) => (
//                   <span key={t} className="text-xs px-3 py-1 rounded-full border border-white/10 text-gray-400">{t}</span>
//                 ))}
//               </div>
//             </div>
//             <span className="hidden md:flex items-center justify-center w-14 h-14 rounded-full border border-white/15 group-hover:bg-[var(--color-accent)] group-hover:border-[var(--color-accent)] group-hover:text-black transition-all -rotate-45 group-hover:rotate-0">
//               →
//             </span>
//           </motion.a>
//         ))}
//       </div>
//     </section>
//   )
// }




'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { ArrowUpRight, Plus } from 'lucide-react'

const projects = [
  {
    n: '01',
    title: 'Visual QA Monitor',
    desc: 'Enterprise B2B SaaS for automated pixel-perfect UI regression testing.',
    tags: ['Next.js', 'Node.js', 'Redis', 'BullMQ'],
    problem: 'QA teams were spending 20+ hours weekly manually checking UI changes across releases, with no automated way to catch pixel-level visual regressions at scale.',
    role: 'Solo architect and developer — designed the distributed processing system and full monetization pipeline.',
    decisions: 'Built a Redis-backed BullMQ queue to handle 50+ concurrent jobs and scale to 10,000+ daily scans. Used Puppeteer for sub-4-second pixel-perfect image diffing, and designed a state-aware NextAuth flow for enterprise workspaces that hit a 98+ Lighthouse score while cutting Time-to-Interactive by 35%.',
    outcome: 'Eliminated manual UI testing entirely for QA teams, saving 20+ hours per week, with a secure Lemon Squeezy webhook pipeline automating 100% of subscription provisioning at under 500ms latency.',
    live: 'https://example.com',
    code: 'https://github.com/pp9555',
  },
  {
    n: '02',
    title: 'AI Therapist Helper',
    desc: 'SaaS platform that drastically cuts clinical documentation time using RAG.',
    tags: ['Next.js', 'MongoDB', 'Pinecone', 'Gemini'],
    problem: 'Clinicians were spending up to 45 minutes per session on documentation, taking time away from patient care.',
    role: 'Solo developer — architected the full SaaS platform and AI pipeline.',
    decisions: 'Engineered a Pinecone RAG pipeline using Gemini embeddings to dynamically mimic each clinician\'s writing style, and designed a Human-in-the-Loop AI workflow across 4 clinical documentation formats with zero-data-retention privacy guarantees.',
    outcome: 'Reduced clinical documentation time by 80%, from 45 minutes down to just 5 minutes per session.',
    live: 'https://example.com',
    code: 'https://github.com/pp9555',
  },
  {
    n: '03',
    title: 'CheckLift',
    desc: 'MERN-stack SaaS for real-time website uptime and performance monitoring.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
    problem: 'Small teams needed an affordable, reliable way to monitor website uptime with intelligent alerting instead of generic ping checks.',
    role: 'Solo developer — built the backend, dashboard, and billing system end to end.',
    decisions: 'Integrated Google Gemini AI for automated downtime diagnostics paired with instant email alerts, and architected tiered subscription plans using Stripe billing and webhooks for scalable monetization.',
    outcome: 'Shipped a fully functional monitoring SaaS with AI-assisted diagnostics and automated billing from day one.',
    live: 'https://example.com',
    code: 'https://github.com/pp9555',
  },
]

export default function Projects() {
  const [open, setOpen] = useState<string | null>(null)

  return (
    <section id="work" className="relative py-32 px-8 md:px-16 max-w-7xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-display text-4xl md:text-6xl font-bold mb-20"
      >
        Selected <span className="gradient-text">Work</span>
      </motion.h2>

      <div className="flex flex-col">
        {projects.map((p, i) => {
          const isOpen = open === p.n
          return (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="border-t border-[var(--color-edge)] last:border-b"
            >
              <button
                onClick={() => setOpen(isOpen ? null : p.n)}
                className="w-full grid md:grid-cols-[80px_1fr_auto] items-center gap-6 py-10 text-left hover:bg-white/[0.02] transition-colors px-4 -mx-4"
              >
                <span className="font-display text-gray-600 text-lg">{p.n}</span>
                <div>
                  <h3 className={`font-display text-3xl md:text-4xl font-semibold transition-colors ${isOpen ? 'text-[var(--color-accent)]' : ''}`}>
                    {p.title}
                  </h3>
                  <p className="text-gray-500 mt-2 max-w-md">{p.desc}</p>
                  <div className="flex gap-2 mt-4">
                    {p.tags.map((t) => (
                      <span key={t} className="text-xs px-3 py-1 rounded-full border border-white/10 text-gray-400">{t}</span>
                    ))}
                  </div>
                </div>
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="hidden md:flex items-center justify-center w-14 h-14 rounded-full border border-white/15"
                >
                  <Plus size={20} />
                </motion.span>
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-12 grid md:grid-cols-2 gap-10 md:pl-[104px]">
                      <div className="space-y-6">
                        <div>
                          <h4 className="text-xs tracking-[0.2em] text-gray-500 mb-2">THE PROBLEM</h4>
                          <p className="text-gray-300 leading-relaxed">{p.problem}</p>
                        </div>
                        <div>
                          <h4 className="text-xs tracking-[0.2em] text-gray-500 mb-2">MY ROLE</h4>
                          <p className="text-gray-300 leading-relaxed">{p.role}</p>
                        </div>
                      </div>
                      <div className="space-y-6">
                        <div>
                          <h4 className="text-xs tracking-[0.2em] text-gray-500 mb-2">KEY DECISIONS</h4>
                          <p className="text-gray-300 leading-relaxed">{p.decisions}</p>
                        </div>
                        <div>
                          <h4 className="text-xs tracking-[0.2em] text-gray-500 mb-2">OUTCOME</h4>
                          <p className="text-gray-300 leading-relaxed">{p.outcome}</p>
                        </div>
                        <div className="flex gap-4 pt-2">
                          <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-[var(--color-accent-2)] hover:underline">
                            Live site <ArrowUpRight size={14} />
                          </a>
                          <a href={p.code} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors">
                            Source code <ArrowUpRight size={14} />
                          </a>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}