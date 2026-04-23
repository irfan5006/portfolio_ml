"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";
import { GitBranch, ExternalLink, TrendingUp, ChevronDown, ChevronUp } from "lucide-react";

const projects = [
  {
    id: "insurance",
    title: "Insurance Charges Prediction",
    subtitle: "Regression · Data Analysis",
    emoji: "💊",
    description:
      "End-to-end predictive model using Linear Regression to estimate insurance charges from patient demographics. Includes thorough data preprocessing, exploratory data analysis, and feature engineering.",
    tech: ["Python", "Scikit-learn", "Pandas", "Matplotlib", "Seaborn"],
    metrics: [
      { label: "R² Score", value: "80.4%" },
      { label: "Adjusted R²", value: "79.9%" },
      { label: "Algorithm", value: "Linear Regression" },
    ],
    highlights: [
      "Comprehensive EDA with visualization",
      "Feature engineering pipeline",
      "Outlier detection and handling",
      "Model evaluation and validation",
    ],
    github: "https://github.com/irfan-mlengineer",
    color: "cyan",
    gradient: "from-cyan-500/10 to-blue-600/10",
    border: "border-cyan-400/20",
    hoverBorder: "hover:border-cyan-400/50",
    accentText: "text-cyan-400",
    accentBg: "bg-cyan-400/10",
    tag: "Regression",
  },
  {
    id: "cardio",
    title: "Cardio-AI: Heart Disease Prediction",
    subtitle: "Classification · Healthcare AI",
    emoji: "❤️",
    description:
      "Multi-model classification system for heart disease prediction, comparing Logistic Regression, Decision Tree, Random Forest, SVM, and KNN. Deployed as a Streamlit web application for real-time predictions.",
    tech: ["Python", "Scikit-learn", "Streamlit", "Pandas", "NumPy"],
    metrics: [
      { label: "Best Model", value: "KNN" },
      { label: "Accuracy", value: "88.6%" },
      { label: "F1-Score", value: "89.8%" },
    ],
    highlights: [
      "5 ML models benchmarked & compared",
      "Streamlit web app deployment",
      "Hyperparameter tuning",
      "Confusion matrix & ROC analysis",
    ],
    github: "https://github.com/irfan-mlengineer",
    color: "rose",
    gradient: "from-rose-500/10 to-purple-600/10",
    border: "border-rose-400/20",
    hoverBorder: "hover:border-rose-400/50",
    accentText: "text-rose-400",
    accentBg: "bg-rose-400/10",
    tag: "Healthcare AI",
  },
];

const colorMap: Record<string, { badge: string; glow: string }> = {
  cyan: { badge: "bg-cyan-400/10 text-cyan-400 border-cyan-400/30", glow: "rgba(0,212,255,0.15)" },
  rose: { badge: "bg-rose-400/10 text-rose-400 border-rose-400/30", glow: "rgba(251,113,133,0.15)" },
};

function ProjectCard({ project, index, inView }: { project: typeof projects[0]; index: number; inView: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const c = colorMap[project.color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      className={`glass glass-hover p-7 border ${project.border} ${project.hoverBorder} transition-all duration-300 group cursor-pointer`}
      style={{ background: `linear-gradient(135deg, ${project.gradient.replace("from-", "").replace("to-", ",")})` }}
      onClick={() => setExpanded(!expanded)}
    >
      {/* Top row */}
      <div className="flex items-start justify-between mb-5">
        <div className="flex items-start gap-3">
          <div className={`w-13 h-13 rounded-2xl ${project.accentBg} border ${project.border} flex items-center justify-center text-2xl`}
            style={{ width: "52px", height: "52px" }}>
            {project.emoji}
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-xs px-2.5 py-0.5 rounded-full border font-medium ${c.badge}`}>
                {project.tag}
              </span>
            </div>
            <h3 className="font-bold text-white text-lg leading-tight">{project.title}</h3>
            <p className={`text-xs font-medium mt-0.5 ${project.accentText}`}>{project.subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0 ml-2">
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="w-8 h-8 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-white transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title="View on GitHub"
          >
            <GitBranch className="w-4 h-4" />
          </motion.a>
          <button
            className="w-8 h-8 rounded-lg glass flex items-center justify-center text-slate-400"
            onClick={(e) => { e.stopPropagation(); setExpanded(!expanded); }}
          >
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Description */}
      <p className="text-slate-400 text-sm leading-relaxed mb-5">
        {project.description}
      </p>

      {/* Metrics */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {project.metrics.map((m) => (
          <div key={m.label} className={`rounded-xl p-3 ${project.accentBg} border ${project.border} text-center`}>
            <div className={`text-base font-bold ${project.accentText} font-[var(--font-space)]`}>
              {m.value}
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5">{m.label}</div>
          </div>
        ))}
      </div>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.tech.map((t) => (
          <span key={t} className="tag">{t}</span>
        ))}
      </div>

      {/* Expandable highlights */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className={`pt-4 border-t ${project.border}`}>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wide mb-3">
                Key Highlights
              </p>
              <ul className="space-y-2">
                {project.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                    <TrendingUp className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${project.accentText}`} />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={`text-xs ${project.accentText} mt-3 opacity-50 group-hover:opacity-100 transition-opacity`}>
        {expanded ? "Click to collapse" : "Click to expand details"}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="projects" className="section-padding gradient-overlay">
      <div className="section-container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="tag mb-4 inline-block">Projects</span>
          <h2 className="section-title gradient-text-subtle">Featured Work</h2>
          <div className="neon-line max-w-48 mx-auto" />
          <p className="section-subtitle mt-4">
            End-to-end ML pipelines solving real-world healthcare challenges.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 max-w-5xl mx-auto">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} inView={inView} />
          ))}
        </div>

        {/* More coming soon */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <div className="glass p-6 max-w-md mx-auto border border-dashed border-slate-700">
            <p className="text-2xl mb-2">🔬</p>
            <p className="text-slate-400 text-sm">
              More projects in progress as part of MS research at Dong-A University.
            </p>
            <a
              href="https://github.com/irfan-mlengineer"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-cyan-400 text-sm mt-3 hover:text-cyan-300 transition-colors"
            >
              <GitBranch className="w-4 h-4" />
              Follow on GitHub
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
