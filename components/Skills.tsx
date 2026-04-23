"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect, useRef, useState } from "react";

const skillGroups = [
  {
    category: "Machine Learning & AI",
    emoji: "🧠",
    color: "cyan",
    skills: [
      { name: "Machine Learning", level: 80 },
      { name: "Deep Learning", level: 72 },
    ],
  },
  {
    category: "Programming",
    emoji: "💻",
    color: "blue",
    skills: [
      { name: "Python", level: 85 },
    ],
  },
  {
    category: "Frameworks & Tools",
    emoji: "⚙️",
    color: "purple",
    skills: [
      { name: "TensorFlow", level: 70 },
      { name: "FastAPI", level: 68 },
      { name: "Streamlit", level: 75 },
      { name: "Microsoft Excel", level: 80 },
    ],
  },
  {
    category: "Version Control",
    emoji: "🔧",
    color: "emerald",
    skills: [
      { name: "Git", level: 82 },
      { name: "GitHub", level: 82 },
    ],
  },
  {
    category: "Backend Development",
    emoji: "🚀",
    color: "orange",
    skills: [
      { name: "FastAPI", level: 68 },
    ],
  },
];

const colorMap: Record<string, { bar: string; glow: string; text: string; bg: string; border: string }> = {
  cyan: {
    bar: "from-cyan-400 to-blue-500",
    glow: "rgba(0,212,255,0.4)",
    text: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "border-cyan-400/20",
  },
  blue: {
    bar: "from-blue-400 to-indigo-500",
    glow: "rgba(59,130,246,0.4)",
    text: "text-blue-400",
    bg: "bg-blue-400/10",
    border: "border-blue-400/20",
  },
  purple: {
    bar: "from-purple-400 to-pink-500",
    glow: "rgba(168,85,247,0.4)",
    text: "text-purple-400",
    bg: "bg-purple-400/10",
    border: "border-purple-400/20",
  },
  emerald: {
    bar: "from-emerald-400 to-teal-500",
    glow: "rgba(52,211,153,0.4)",
    text: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/20",
  },
  orange: {
    bar: "from-orange-400 to-red-500",
    glow: "rgba(251,146,60,0.4)",
    text: "text-orange-400",
    bg: "bg-orange-400/10",
    border: "border-orange-400/20",
  },
};

function AnimatedBar({ level, color, animated }: { level: number; color: string; animated: boolean }) {
  const colors = colorMap[color];
  return (
    <div className="skill-bar">
      <motion.div
        className={`skill-bar-fill bg-gradient-to-r ${colors.bar}`}
        initial={{ width: 0 }}
        animate={animated ? { width: `${level}%` } : { width: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        style={animated ? { boxShadow: `0 0 8px ${colors.glow}` } : {}}
      />
    </div>
  );
}

export default function Skills() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="skills" className="section-padding">
      <div className="section-container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="tag mb-4 inline-block">Skills</span>
          <h2 className="section-title gradient-text-subtle">Technical Arsenal</h2>
          <div className="neon-line max-w-48 mx-auto" />
          <p className="section-subtitle mt-4">
            Tools and technologies I use to build intelligent systems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {skillGroups.map((group, gi) => {
            const colors = colorMap[group.color];
            return (
              <motion.div
                key={gi}
                initial={{ opacity: 0, y: 25 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: gi * 0.1 }}
                className="glass glass-hover p-6"
              >
                {/* Category header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className={`w-10 h-10 rounded-xl ${colors.bg} border ${colors.border} flex items-center justify-center text-lg`}>
                    {group.emoji}
                  </div>
                  <h3 className={`font-semibold text-sm ${colors.text}`}>{group.category}</h3>
                </div>

                {/* Skills */}
                <div className="space-y-4">
                  {group.skills.map((skill, si) => (
                    <div key={si}>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-slate-300 text-sm font-medium">{skill.name}</span>
                        <span className={`text-xs font-bold ${colors.text}`}>{skill.level}%</span>
                      </div>
                      <AnimatedBar level={skill.level} color={group.color} animated={inView} />
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}

          {/* Currently Learning card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: skillGroups.length * 0.1 }}
            className="glass p-6 border border-dashed border-cyan-400/20"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-lg">
                📚
              </div>
              <h3 className="font-semibold text-sm text-cyan-400">Currently Learning</h3>
            </div>
            <div className="space-y-2">
              {[
                "Medical Image Segmentation",
                "Vision Transformers (ViT)",
                "Multimodal Learning",
                "MONAI & SimpleITK",
                "PyTorch Advanced",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-slate-400 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400/60 flex-shrink-0" />
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-slate-800">
              <p className="text-slate-600 text-xs italic">
                Continuously expanding through MS research & self-study
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
