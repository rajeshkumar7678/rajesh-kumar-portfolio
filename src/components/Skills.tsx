"use client";

import { m } from "framer-motion";
import { useEffect, useState } from "react";
import Particles from "./magicui/particles";
import { useTheme } from "next-themes";

interface SkillsProps {
  data: {
    title: string;
    technical: string[];
    ai: string[];
    soft: string[];
  };
}

const Skills = ({ data }: SkillsProps) => {
  const { title, technical, ai, soft } = data;
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Get particle color based on current theme
  const getParticleColor = () => {
    if (!mounted) return "#ffffff";
    const currentTheme = resolvedTheme || theme;
    return currentTheme === "dark" ? "#ffffff" : "#64748b";
  };

  const particleColor = getParticleColor();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.4,
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        type: "spring" as const,
        stiffness: 120,
        damping: 15,
      },
    },
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  const floatingAnimation = {
    y: [-5, 5, -5],
    transition: {
      duration: 4,
      repeat: Infinity,
    },
  };

  return (
    <m.section
      id="skills"
      className="relative w-full bg-muted/30 text-foreground py-20 px-6 md:px-20 overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      {/* Skills Section Particles */}
      {mounted && (
        <div className="absolute inset-0 z-0">
          <Particles
            key={`skills-${particleColor}-${resolvedTheme || theme}`}
            className="absolute inset-0"
            quantity={30}
            ease={85}
            color={particleColor}
            size={0.4}
            refresh
          />
        </div>
      )}

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <m.div
          className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"
          animate={floatingAnimation}
          style={{ willChange: "transform" }}
        />
        <m.div
          className="absolute bottom-20 right-10 w-80 h-80 bg-primary/5 rounded-full blur-3xl"
          animate={{
            y: [-8, 8, -8],
            transition: {
              duration: 5,
              repeat: Infinity,
              delay: 1.5,
            },
          }}
          style={{ willChange: "transform" }}
        />
        <m.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-radial from-primary/5 via-transparent to-transparent rounded-full"
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.3, 0.4, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
          }}
          style={{ willChange: "transform, opacity" }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Heading with enhanced styling */}
        <m.div variants={sectionVariants} className="mb-16 relative">
          <m.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-primary text-left"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            {title}
          </m.h2>
          <m.div
            className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-transparent"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ willChange: "transform" }}
          />
        </m.div>

        <div className="space-y-20">
          {/* Technical Skills */}
          <m.div variants={sectionVariants} className="relative">
            <m.h3
              className="text-2xl md:text-3xl font-bold mb-10 text-left text-foreground"
              whileHover={{ scale: 1.02 }}
            >
              <span className="relative">
                Technical Skills
                <m.div
                  className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-transparent"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  style={{ willChange: "transform" }}
                />
              </span>
            </m.h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {technical.map((skill, index) => (
                <m.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{
                    scale: 1.1,
                    y: -5,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative bg-card border border-border rounded-2xl shadow-lg p-6 text-center font-semibold hover:border-primary/50 transition-all duration-300 cursor-pointer overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative z-10">
                    <div className="text-sm text-card-foreground group-hover:text-primary transition-colors duration-300">
                      {skill}
                    </div>
                  </div>
                </m.div>
              ))}
            </div>
          </m.div>

          {/* AI & Productivity Tools */}
          {ai && ai.length > 0 && (
            <m.div variants={sectionVariants} className="relative">
              <m.h3
                className="text-2xl md:text-3xl font-bold mb-10 text-left text-foreground"
                whileHover={{ scale: 1.02 }}
              >
                <span className="relative">
                  AI & Productivity Tools
                  <m.div
                    className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-transparent"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    style={{ willChange: "transform" }}
                  />
                </span>
              </m.h3>
              <div className="flex flex-wrap justify-start gap-6">
                {ai.map((skill, index) => (
                  <m.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{
                      scale: 1.1,
                      y: -3,
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="relative group px-8 py-4 rounded-full border-2 border-primary/40 text-primary font-semibold shadow-lg hover:shadow-xl hover:border-primary/70 transition-all duration-300 cursor-pointer overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <span className="relative z-10">{skill}</span>
                  </m.div>
                ))}
              </div>
            </m.div>
          )}

          {/* Soft Skills */}
          <m.div variants={sectionVariants} className="relative">
            <m.h3
              className="text-2xl md:text-3xl font-bold mb-10 text-left text-foreground"
              whileHover={{ scale: 1.02 }}
            >
              <span className="relative">
                Soft Skills
                <m.div
                  className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-transparent"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  style={{ willChange: "transform" }}
                />
              </span>
            </m.h3>
            <div className="flex flex-wrap justify-start gap-6">
              {soft.map((skill, index) => (
                <m.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{
                    scale: 1.1,
                    y: -3,
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="relative group px-8 py-4 rounded-full bg-secondary text-secondary-foreground font-semibold shadow-lg hover:shadow-xl hover:bg-secondary/80 transition-all duration-300 cursor-pointer overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="relative z-10">{skill}</span>
                </m.div>
              ))}
            </div>
          </m.div>
        </div>
      </div>
    </m.section>
  );
};

export default Skills;
