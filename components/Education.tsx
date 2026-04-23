"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { GraduationCap, BookOpen, Calendar, MapPin } from "lucide-react";

const educationData = [
  {
    degree: "MS Data Science Convergence",
    institution: "Dong-A University",
    location: "Busan, South Korea",
    period: "2025 – Present",
    focus: "Medical Image Analysis",
    courses: [
      "Mathematics for Data Science",
      "Medical Statistics",
      "Machine Learning",
      "Medical Image Analysis",
      "AI for Healthcare",
    ],
    icon: "🎓",
    color: "from-cyan-500/20 to-blue-600/20",
    borderColor: "border-cyan-400/30",
    accentColor: "text-cyan-400",
    glowColor: "rgba(0, 212, 255, 0.3)",
    status: "In Progress",
  },
  {
    degree: "BS Mathematics",
    institution: "University of Okara",
    location: "Okara, Pakistan",
    period: "2019 – 2023",
    focus: "Pure & Applied Mathematics",
    courses: [
      "Linear Algebra",
      "Calculus I, II & III",
      "Statistics & Probability",
      "Numerical Analysis",
      "Differential Equations",
    ],
    icon: "📐",
    color: "from-purple-500/20 to-blue-600/20",
    borderColor: "border-purple-400/30",
    accentColor: "text-purple-400",
    glowColor: "rgba(124, 58, 237, 0.3)",
    status: "Completed",
  },
];

export default function Education() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section id="education" className="section-padding">
      <div className="section-container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="tag mb-4 inline-block">Education</span>
          <h2 className="section-title gradient-text-subtle">Academic Journey</h2>
          <div className="neon-line max-w-48 mx-auto" />
          <p className="section-subtitle mt-4">
            A foundation built on mathematics, sharpened by data science.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/50 via-purple-400/30 to-transparent" />

          {educationData.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.2 + 0.2 }}
              className={`relative flex flex-col md:flex-row items-start mb-12 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-cyan-400 bg-[#020617] z-10"
                style={{ boxShadow: `0 0 12px ${edu.glowColor}` }}
              />

              {/* Card */}
              <div className={`ml-10 md:ml-0 w-full md:w-[45%] ${i % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"}`}>
                <div
                  className={`glass p-6 border ${edu.borderColor} glass-hover`}
                  style={{ boxShadow: `0 0 0 0 transparent` }}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-3">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${edu.color} border ${edu.borderColor} flex items-center justify-center text-xl flex-shrink-0`}>
                        {edu.icon}
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-sm leading-tight mb-1">
                          {edu.degree}
                        </h3>
                        <p className={`${edu.accentColor} text-xs font-semibold`}>
                          {edu.institution}
                        </p>
                      </div>
                    </div>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium flex-shrink-0 ${
                      edu.status === "In Progress"
                        ? "bg-cyan-400/10 text-cyan-400 border border-cyan-400/30"
                        : "bg-emerald-400/10 text-emerald-400 border border-emerald-400/30"
                    }`}>
                      {edu.status}
                    </span>
                  </div>

                  {/* Meta */}
                  <div className="flex flex-col gap-1.5 mb-4 text-xs text-slate-500">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3 h-3" />
                      <span>{edu.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3 h-3" />
                      <span>{edu.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-3 h-3" />
                      <span>Focus: {edu.focus}</span>
                    </div>
                  </div>

                  {/* Courses */}
                  <div>
                    <p className="text-xs text-slate-500 font-medium mb-2 uppercase tracking-wide">Key Coursework</p>
                    <div className="flex flex-wrap gap-1.5">
                      {edu.courses.map((course) => (
                        <span key={course} className="tag text-[11px] px-2.5 py-1">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Year badge (desktop) */}
              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 mt-1 items-center justify-center">
                <div className="mt-8 glass px-3 py-1 border border-cyan-400/20 text-xs text-slate-400 whitespace-nowrap" style={{ marginTop: "60px" }}>
                  {edu.period.split("–")[0].trim()}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
