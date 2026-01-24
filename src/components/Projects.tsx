"use client";

import { m } from "framer-motion";
import { useEffect, useState } from "react";
import Particles from "./magicui/particles";
import { useTheme } from "next-themes";

interface ProjectsProps {
  data: {
    name: string;
    period: string;
    description: string;
    techStack: string;
    responsibilities: string[];
  }[];
}

const Projects = ({ data }: ProjectsProps) => {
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
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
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
    y: [-8, 12, -8],
    x: [-5, 5, -5],
    transition: {
      duration: 7,
      repeat: Infinity,
    },
  };

  return (
    <m.section
      id="projects"
      className="relative w-full bg-muted/30 text-foreground py-20 px-6 md:px-20 overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      {/* Projects Section Particles */}
      {mounted && (
        <div className="absolute inset-0 z-0">
          <Particles
            key={`projects-${particleColor}-${resolvedTheme || theme}`}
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
          className="absolute top-24 left-16 w-72 h-72 bg-primary/6 rounded-full blur-3xl"
          animate={floatingAnimation}
          style={{ willChange: "transform" }}
        />
        <m.div
          className="absolute bottom-24 right-16 w-96 h-96 bg-primary/4 rounded-full blur-3xl"
          animate={{
            y: [-18, 12, -18],
            x: [8, -8, 8],
            transition: {
              duration: 11,
              repeat: Infinity,
              ease: "easeInOut" as const,
              delay: 4,
            },
          }}
          style={{ willChange: "transform" }}
        />
        <m.div
          className="absolute top-1/3 right-1/4 w-64 h-64 bg-primary/7 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut" as const,
          }}
          style={{ willChange: "transform, opacity, rotate" }}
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
            Projects
          </m.h2>
          <m.div
            className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-transparent"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ willChange: "transform" }}
          />
        </m.div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {data.map((project, index) => (
            <m.div
              key={index}
              variants={itemVariants}
              whileHover={{
                scale: 1.03,
                y: -8,
                boxShadow: "0 30px 60px rgba(0,0,0,0.12)",
              }}
              className="group relative bg-card border border-border rounded-3xl shadow-xl p-8 hover:border-primary/40 transition-all duration-500 cursor-pointer overflow-hidden"
            >
              {/* Card Background Effects */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Project Number Badge */}
              <m.div
                className="absolute top-6 right-6 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-lg border border-primary/20"
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                transition={{
                  delay: index * 0.2 + 0.5,
                  type: "spring",
                  stiffness: 200,
                }}
              />

              {/* Decorative Corner Element */}
              <m.div
                className="absolute -top-2 -left-2 w-16 h-16 bg-gradient-to-br from-primary/20 to-transparent rounded-full blur-sm"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: index * 0.5,
                }}
                style={{ willChange: "transform, opacity" }}
              />

              <div className="relative z-10">
                {/* Project Name */}
                <m.h3
                  className="text-2xl md:text-3xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300"
                  whileHover={{ x: 5 }}
                >
                  {project.name}
                </m.h3>

                {/* Period */}
                <m.p
                  className="text-sm text-muted-foreground mb-4 font-medium bg-secondary/50 px-3 py-1 rounded-full inline-block"
                  whileHover={{ scale: 1.05 }}
                >
                  {project.period}
                </m.p>

                {/* Description */}
                <m.p
                  className="text-card-foreground mb-6 leading-relaxed text-lg group-hover:text-foreground transition-colors duration-300"
                  whileHover={{ x: 3 }}
                >
                  {project.description}
                </m.p>

                {/* Tech Stack */}
                <m.div className="mb-6">
                  <m.p
                    className="text-sm text-muted-foreground mb-2"
                    whileHover={{ x: 3 }}
                  >
                    <span className="font-bold text-primary text-base">
                      Tech Stack:
                    </span>
                  </m.p>
                  <m.div
                    className="bg-primary/10 border border-primary/20 rounded-xl p-3"
                    whileHover={{ scale: 1.02 }}
                  >
                    <p className="text-primary font-semibold text-sm">
                      {project.techStack}
                    </p>
                  </m.div>
                </m.div>

                {/* Responsibilities */}
                <m.div>
                  <m.p
                    className="text-base font-bold text-foreground mb-4"
                    whileHover={{ x: 3 }}
                  >
                    Key Achievements:
                  </m.p>
                  <m.ul className="space-y-3">
                    {project.responsibilities.map((task, i) => (
                      <m.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.2 + i * 0.1 + 0.6 }}
                        className="flex items-start text-card-foreground group-hover:text-foreground transition-colors duration-300"
                      >
                        <m.div
                          className="w-2 h-2 bg-primary rounded-full mt-2.5 mr-4 flex-shrink-0"
                          whileHover={{ scale: 1.5 }}
                        />
                        <span className="leading-relaxed">{task}</span>
                      </m.li>
                    ))}
                  </m.ul>
                </m.div>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </m.section>
  );
};

export default Projects;
