"use client";

import { m } from "framer-motion";
import { useEffect, useState } from "react";
import Particles from "./magicui/particles";
import { useTheme } from "next-themes";

interface EducationProps {
  data: {
    degree: string;
    institution: string;
    period: string;
    details: string;
  }[];
}

const Education = ({ data }: EducationProps) => {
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
    hidden: { opacity: 0, x: 40, scale: 0.95 },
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
    y: [-8, 10, -8],
    rotate: [0, 3, -3, 0],
    transition: {
      duration: 7,
      repeat: Infinity,
    },
  };

  return (
    <m.section
      id="education"
      className="relative w-full bg-muted/30 text-foreground py-20 px-6 md:px-20 overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      {/* Education Section Particles */}
      {mounted && (
        <div className="absolute inset-0 z-0">
          <Particles
            key={`education-${particleColor}-${resolvedTheme || theme}`}
            className="absolute inset-0"
            quantity={25}
            ease={85}
            color={particleColor}
            size={0.3}
            refresh
          />
        </div>
      )}

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <m.div
          className="absolute top-20 right-12 w-80 h-80 bg-primary/7 rounded-full blur-3xl"
          animate={floatingAnimation}
          style={{ willChange: "transform" }}
        />
        <m.div
          className="absolute bottom-20 left-12 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
          animate={{
            y: [-16, 20, -16],
            rotate: [0, -8, 8, 0],
            transition: {
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut" as const,
              delay: 5,
            },
          }}
          style={{ willChange: "transform" }}
        />
        <m.div
          className="absolute top-1/2 left-1/3 w-72 h-72 bg-primary/6 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.3, 0.7, 0.3],
            x: [-20, 20, -20],
          }}
          transition={{
            duration: 16,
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
            Education
          </m.h2>
          <m.div
            className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-transparent"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ willChange: "transform" }}
          />
        </m.div>

        {/* Education Timeline */}
        <div className="space-y-10">
          {data.map((edu, index) => (
            <m.div
              key={index}
              variants={itemVariants}
              whileHover={{
                scale: 1.02,
                y: -6,
                boxShadow: "0 25px 50px rgba(0,0,0,0.1)",
              }}
              className="group relative bg-card border border-border rounded-3xl shadow-xl p-8 hover:border-primary/30 transition-all duration-500 cursor-pointer overflow-hidden"
            >
              {/* Card Background Effects */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/4 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Academic Icon Badge */}
              <m.div
                className="absolute top-6 right-6 w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20 shadow-lg"
                initial={{ scale: 0, rotate: -90 }}
                whileInView={{ scale: 1, rotate: 0 }}
                transition={{
                  delay: index * 0.2 + 0.5,
                  type: "spring",
                  stiffness: 200,
                }}
              >
                <m.svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-primary"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.8 }}
                >
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </m.svg>
              </m.div>

              {/* Timeline Dot */}
              <m.div
                className="absolute -left-4 top-10 w-8 h-8 bg-primary rounded-full border-4 border-background shadow-xl"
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
                  className="absolute -left-2 top-18 w-1 h-20 bg-gradient-to-b from-primary/60 to-transparent rounded-full"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  transition={{ delay: index * 0.2 + 0.8, duration: 0.8 }}
                />
              )}

              {/* Decorative Corner Element */}
              <m.div
                className="absolute -top-3 -left-3 w-20 h-20 bg-gradient-to-br from-primary/15 to-transparent rounded-full blur-sm"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.4, 0.8, 0.4],
                  rotate: [0, 90, 180, 270, 360],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  delay: index * 1,
                }}
                style={{ willChange: "transform, opacity" }}
              />

              <div className="relative z-10">
                {/* Degree Title */}
                <m.h3
                  className="text-2xl md:text-3xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300 pr-16"
                  whileHover={{ x: 5 }}
                >
                  {edu.degree}
                </m.h3>

                {/* Institution */}
                <m.p
                  className="text-lg font-semibold text-primary mb-2"
                  whileHover={{ x: 5 }}
                >
                  {edu.institution}
                </m.p>

                {/* Period */}
                <m.p
                  className="text-sm text-muted-foreground mb-6 font-medium bg-secondary/50 px-4 py-2 rounded-full inline-block"
                  whileHover={{ scale: 1.05 }}
                >
                  {edu.period}
                </m.p>

                {/* Details */}
                <m.div
                  className="bg-primary/5 border border-primary/10 rounded-2xl p-4"
                  whileHover={{ scale: 1.01, x: 3 }}
                >
                  <p className="text-card-foreground group-hover:text-foreground transition-colors duration-300 leading-relaxed text-lg">
                    {edu.details}
                  </p>
                </m.div>

                {/* Academic Achievement Indicator */}
                <m.div
                  className="mt-4 flex items-center text-primary/70 text-sm"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: index * 0.2 + 1 }}
                >
                  <m.div
                    className="w-2 h-2 bg-primary rounded-full mr-2"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.5,
                    }}
                    style={{ willChange: "transform, opacity" }}
                  />
                  <span className="font-medium">Academic Achievement</span>
                </m.div>
              </div>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/3 via-transparent to-primary/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />
            </m.div>
          ))}
        </div>
      </div>
    </m.section>
  );
};

export default Education;
