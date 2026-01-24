"use client";

import { m } from "framer-motion";
import { useEffect, useState } from "react";
import Particles from "./magicui/particles";
import { useTheme } from "next-themes";

interface ExperienceProps {
  data: {
    role: string;
    company: string;
    period: string;
    responsibilities: string[];
  }[];
}

const Experience = ({ data }: ExperienceProps) => {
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
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30, scale: 0.95 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        type: "spring" as const,
        stiffness: 120,
        damping: 18,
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
    y: [-8, 8, -8],
    transition: {
      duration: 6,
      repeat: Infinity,
    },
  };

  return (
    <m.section
      id="experience"
      className="relative w-full bg-background text-foreground py-20 px-6 md:px-20 overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      {/* Experience Section Particles */}
      {mounted && (
        <div className="absolute inset-0 z-0">
          <Particles
            key={`experience-${particleColor}-${resolvedTheme || theme}`}
            className="absolute inset-0"
            quantity={25}
            ease={85}
            color={particleColor}
            size={0.5}
            refresh
          />
        </div>
      )}

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <m.div
          className="absolute top-32 right-10 w-80 h-80 bg-primary/8 rounded-full blur-3xl"
          animate={floatingAnimation}
          style={{ willChange: "transform" }}
        />
        <m.div
          className="absolute bottom-32 left-10 w-80 h-80 bg-primary/5 rounded-full blur-3xl"
          animate={{
            y: [-12, 12, -12],
            transition: {
              duration: 7,
              repeat: Infinity,
              delay: 2,
            },
          }}
          style={{ willChange: "transform" }}
        />
        <m.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-radial from-primary/3 via-transparent to-transparent rounded-full"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut" as const,
          }}
          style={{ willChange: "transform, opacity" }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Enhanced Heading */}
        <m.div variants={sectionVariants} className="mb-16 relative">
          <m.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-primary text-left"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            Experience
          </m.h2>
          <m.div
            className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-transparent"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ willChange: "transform" }}
          />
        </m.div>

        {/* Experience Timeline */}
        <div className="space-y-12">
          {data.map((exp, index) => (
            <m.div
              key={index}
              variants={itemVariants}
              whileHover={{
                scale: 1.02,
                y: -5,
                boxShadow: "0 25px 50px rgba(0,0,0,0.1)",
              }}
              className="group relative bg-card border border-border rounded-2xl shadow-lg p-8 hover:border-primary/30 transition-all duration-500 cursor-pointer overflow-hidden"
            >
              {/* Card Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/3 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Timeline Dot */}
              <m.div
                className="absolute -left-3 top-8 w-6 h-6 bg-primary rounded-full border-4 border-background shadow-lg"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{
                  delay: index * 0.2 + 0.5,
                  type: "spring",
                  stiffness: 200,
                }}
              />

              {/* Timeline Line */}
              {index < data.length - 1 && (
                <m.div
                  className="absolute -left-1 top-14 w-0.5 h-24 bg-gradient-to-b from-primary/50 to-transparent"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  transition={{ delay: index * 0.2 + 0.8, duration: 0.8 }}
                />
              )}

              <div className="relative z-10">
                {/* Role Title */}
                <m.h3
                  className="text-2xl md:text-3xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300"
                  whileHover={{ x: 5 }}
                >
                  {exp.role}
                </m.h3>

                {/* Company */}
                <m.p
                  className="text-lg font-semibold text-primary mb-1"
                  whileHover={{ x: 5 }}
                >
                  {exp.company}
                </m.p>

                {/* Period */}
                <m.p
                  className="text-sm text-muted-foreground mb-6 font-medium"
                  whileHover={{ x: 5 }}
                >
                  {exp.period}
                </m.p>

                {/* Responsibilities */}
                <m.ul className="space-y-3">
                  {exp.responsibilities.map((task, i) => (
                    <m.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.2 + i * 0.1 + 0.5 }}
                      className="flex items-start text-card-foreground group-hover:text-foreground transition-colors duration-300"
                    >
                      <m.div
                        className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"
                        whileHover={{ scale: 1.5 }}
                      />
                      <span className="leading-relaxed">{task}</span>
                    </m.li>
                  ))}
                </m.ul>
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </m.section>
  );
};

export default Experience;
