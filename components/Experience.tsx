"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Rocket, BookOpen, Code2, FlaskConical } from "lucide-react";

const highlights = [
  {
    icon: <BookOpen className="w-5 h-5" />,
    title: "Self-Driven Learning",
    desc: "Independently mastered ML/DL frameworks, mathematical foundations, and healthcare AI concepts through structured self-study.",
  },
  {
    icon: <Code2 className="w-5 h-5" />,
    title: "Project-Based Development",
    desc: "Built end-to-end machine learning pipelines — from raw data preprocessing to model deployment with Streamlit and FastAPI.",
  },
  {
    icon: <FlaskConical className="w-5 h-5" />,
    title: "Research Focus",
    desc: "Actively exploring medical image analysis and multimodal AI as part of MS research at Dong-A University.",
  },
  {
    icon: <Rocket className="w-5 h-5" />,
    title: "Future-Oriented",
    desc: "Seeking research collaborations, internships, and opportunities in healthcare AI and medical imaging labs.",
  },
];

export default function Experience() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section id="experience" className="section-padding gradient-overlay">
      <div className="section-container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="tag mb-4 inline-block">Experience</span>
          <h2 className="section-title gradient-text-subtle">My Journey So Far</h2>
          <div className="neon-line max-w-48 mx-auto" />
        </motion.div>

        {/* Honest experience card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-3xl mx-auto mb-12"
        >
          <div className="animated-border">
            <div className="glass p-8 rounded-[15px]">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-400/20 flex items-center justify-center text-2xl">
                  🚀
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Emerging ML Researcher</h3>
                  <p className="text-cyan-400 text-sm">Self-Driven · Research-Focused · Project-Proven</p>
                </div>
              </div>

              <p className="text-slate-400 leading-relaxed mb-5">
                While I do not yet have formal industry experience, my journey in machine learning
                has been rich with hands-on project work, rigorous academic training, and
                consistent self-directed learning. Every model I have built represents a stepping stone
                toward meaningful contributions to healthcare AI research.
              </p>

              <p className="text-slate-400 leading-relaxed mb-6">
                My background in pure mathematics from University of Okara equips me with a strong
                theoretical foundation — enabling me to not just apply ML tools, but to understand
                the mathematical principles driving them. This is complemented by ongoing research
                in medical image analysis at Dong-A University, South Korea.
              </p>

              <div className="flex flex-wrap gap-2">
                {["Open to Research Positions", "Internship Ready", "Collaborative Mindset", "Global Perspective"].map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Highlight cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
          {highlights.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="glass glass-hover p-5"
            >
              <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 mb-3">
                {item.icon}
              </div>
              <h4 className="font-semibold text-white text-sm mb-2">{item.title}</h4>
              <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
