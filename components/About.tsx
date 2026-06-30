"use client";
import { motion } from "framer-motion";

const stats = [
  { value: "10K+", label: "Daily Scans Processed" },
  { value: "195+", label: "LeetCode Solved" },
  { value: "3", label: "Production SaaS Apps" },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-32 px-8 md:px-16 max-w-7xl mx-auto"
    >
      <div className="grid md:grid-cols-2 gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-xs tracking-[0.25em] text-gray-500">ABOUT</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 leading-tight">
            Engineering meets
            <span className="gradient-text"> research.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="space-y-6"
        >
          <p className="text-gray-400 text-lg leading-relaxed">
            I'm a B.Tech student at NIT Srinagar who builds full-stack SaaS
            platforms — from distributed job queues processing thousands of
            daily tasks to AI-powered automation pipelines. My work spans both
            production software and applied research.
          </p>
          <p className="text-gray-500 leading-relaxed">
            I've worked on drift-correction systems for nanoscale imaging at the
            National Institute for Materials Science in Japan, and thermal
            mapping systems at IIT Delhi — experience that shapes how I approach
            precision and reliability in software too.
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="grid grid-cols-3 gap-6 mt-24 border-t border-[var(--color-edge)] pt-12"
      >
        {stats.map((s) => (
          <div key={s.label}>
            <p className="font-display text-4xl md:text-5xl font-bold gradient-text">
              {s.value}
            </p>
            <p className="text-gray-500 text-sm mt-2 tracking-wide">
              {s.label}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
