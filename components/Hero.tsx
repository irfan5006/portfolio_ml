"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ExternalLink, Github } from "lucide-react";
import dynamic from "next/dynamic";

const BrainScene = dynamic(() => import("./three/BrainScene"), {
  ssr: false,
  loading: () => null,
});

const roles = [
  "Full-Stack ML Engineer",
  "Healthcare AI Researcher",
  "Medical Imaging Specialist",
  "Deep Learning Practitioner",
];

function TypewriterEffect() {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const role = roles[currentRole];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && charIndex < role.length) {
      timeout = setTimeout(() => {
        setDisplayText(role.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
      }, 80);
    } else if (!isDeleting && charIndex === role.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setDisplayText(role.slice(0, charIndex - 1));
        setCharIndex((c) => c - 1);
      }, 40);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setCurrentRole((r) => (r + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, currentRole]);

  return (
    <span className="text-cyan-400">
      {displayText}
      <span className="cursor-blink text-cyan-400">|</span>
    </span>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Hero() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* 3D Background */}
      <BrainScene />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/70 via-transparent to-[#020617]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#020617]/80 via-transparent to-[#020617]/30" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,212,255,0.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,212,255,0.8) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="section-container relative z-10 w-full pt-24">
        <div className="max-w-3xl">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="mb-6">
              <span className="tag text-xs px-4 py-2">
                🧠 MS Data Science · Dong-A University, South Korea
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={itemVariants}
              className="font-[var(--font-space)] text-5xl md:text-7xl font-bold mb-4 leading-tight"
            >
              Muhammad{" "}
              <span className="gradient-text text-glow">Irfan</span>
            </motion.h1>

            {/* Typewriter role */}
            <motion.div
              variants={itemVariants}
              className="text-xl md:text-2xl font-medium mb-6 h-8"
            >
              <TypewriterEffect />
            </motion.div>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="text-slate-400 text-lg md:text-xl mb-4 max-w-xl leading-relaxed"
            >
              Building scalable AI systems for healthcare through{" "}
              <span className="text-slate-200">rigorous mathematical thinking</span> and{" "}
              <span className="text-slate-200">first-principles engineering</span>.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-slate-500 text-sm mb-10 max-w-lg"
            >
              Specializing in Medical Imaging • Deep Learning • Multimodal AI • Healthcare AI Systems
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4"
            >
              <motion.button
                onClick={() => scrollToSection("projects")}
                className="btn-primary"
                id="hero-view-projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ExternalLink className="w-4 h-4" />
                View Projects
              </motion.button>

              <motion.button
                onClick={() => scrollToSection("contact")}
                className="btn-outline"
                id="hero-contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Let&apos;s Connect
              </motion.button>

              <motion.a
                href="https://github.com/irfan-mlengineer"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
                id="hero-github"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github className="w-4 h-4" />
                GitHub
              </motion.a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              variants={itemVariants}
              className="mt-14 flex flex-wrap gap-8"
            >
              {[
                { value: "2+", label: "AI Projects" },
                { value: "MS", label: "Data Science" },
                { value: "BS", label: "Mathematics" },
                { value: "∞", label: "Curiosity" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-bold gradient-text font-[var(--font-space)]">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <span className="text-xs text-slate-600 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-5 h-5 text-cyan-400/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
