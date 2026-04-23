"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Brain, Calculator, Microscope, Layers, Cpu, Network } from "lucide-react";

const interests = [
  { icon: <Microscope className="w-5 h-5" />, label: "Medical Imaging & Healthcare AI" },
  { icon: <Brain className="w-5 h-5" />, label: "Deep Learning for Image Analysis" },
  { icon: <Layers className="w-5 h-5" />, label: "Multimodal Learning (Image + Text)" },
  { icon: <Network className="w-5 h-5" />, label: "Representation Learning" },
  { icon: <Cpu className="w-5 h-5" />, label: "AI System Design" },
  { icon: <Calculator className="w-5 h-5" />, label: "Mathematical Foundations" },
];

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="about" className="section-padding gradient-overlay">
      <div className="section-container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="tag mb-4 inline-block">About Me</span>
          <h2 className="section-title gradient-text-subtle">
            The Mind Behind the Models
          </h2>
          <div className="neon-line max-w-48 mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-5"
          >
            <div className="glass p-7">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-400/20 flex items-center justify-center">
                  <Brain className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Muhammad Irfan</h3>
                  <p className="text-xs text-slate-500">Full-Stack ML Engineer</p>
                </div>
              </div>

              <p className="text-slate-400 leading-relaxed mb-4">
                I am a passionate Machine Learning Engineer and researcher with a deep commitment
                to advancing healthcare through artificial intelligence. Currently pursuing an{" "}
                <span className="text-cyan-400 font-medium">MS in Data Science Convergence</span>{" "}
                at Dong-A University, South Korea, I focus on Medical Image Analysis and the
                intersection of mathematics with intelligent systems.
              </p>
              <p className="text-slate-400 leading-relaxed mb-4">
                My academic journey began with a{" "}
                <span className="text-slate-200 font-medium">BS in Mathematics</span> from the
                University of Okara, which gave me a rigorous foundation in linear algebra,
                calculus, statistics, and numerical analysis — the bedrock of modern ML research.
              </p>
              <p className="text-slate-400 leading-relaxed">
                I believe in{" "}
                <span className="text-cyan-400 font-medium">first-principles thinking</span>:
                understanding problems from the ground up before building solutions. My drive
                is self-motivated, research-oriented, and aimed at creating real-world impact
                in healthcare AI.
              </p>
            </div>

            {/* Quote */}
            <div className="glass p-5 border-l-2 border-cyan-400">
              <p className="text-slate-300 italic text-sm leading-relaxed">
                &ldquo;The goal is not just to build models that work, but to understand why they work —
                and where they fail.&rdquo;
              </p>
              <p className="text-cyan-400 text-xs mt-2 font-medium">— Muhammad Irfan</p>
            </div>
          </motion.div>

          {/* Interests */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold text-slate-200 mb-5">
              Key Research Interests
            </h3>
            <div className="grid grid-cols-1 gap-3">
              {interests.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.07 }}
                  className="glass glass-hover p-4 flex items-center gap-4"
                >
                  <div className="w-9 h-9 rounded-lg bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 flex-shrink-0">
                    {item.icon}
                  </div>
                  <span className="text-slate-300 text-sm font-medium">{item.label}</span>
                  <div className="ml-auto w-2 h-2 rounded-full bg-cyan-400/40" />
                </motion.div>
              ))}
            </div>

            {/* Location badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="mt-5 glass p-4 flex items-center gap-3"
            >
              <span className="text-2xl">🇰🇷</span>
              <div>
                <p className="text-slate-200 text-sm font-medium">Based in South Korea</p>
                <p className="text-slate-500 text-xs">Busan, South Korea · Open to remote opportunities</p>
              </div>
              <div className="ml-auto flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-emerald-400 pulse-glow" />
                <span className="text-emerald-400 text-xs">Available</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
