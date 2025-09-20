"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Particles from "./magicui/particles";
import { useTheme } from "next-themes";
import { HighlightText } from "./ui/highlight-text";

interface AboutProps {
  data: {
    title: string;
    content: string;
    keywords?: {
      primary?: string[];
      bold?: string[];
    };
  };
}

const About = ({ data }: AboutProps) => {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <motion.section
      id="about"
      className="w-full bg-muted/30 text-foreground py-20 px-6 md:px-20 relative overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      {/* About Section Particles */}
      {mounted && (
        <div className="absolute inset-0 z-0">
          <Particles
            key={`about-${particleColor}-${resolvedTheme || theme}`}
            className="absolute inset-0"
            quantity={35}
            ease={85}
            color={particleColor}
            size={0.5}
            refresh
          />
        </div>
      )}

      {/* About Content */}
      <div className="max-w-5xl mx-auto text-center lg:text-left relative z-10">
        {/* Heading */}
        <motion.div className="relative mb-6" variants={itemVariants}>
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-6 text-primary"
            variants={itemVariants}
          >
            {data.title}
          </motion.h2>
          <motion.div
            className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-transparent"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </motion.div>

        {/* Content with automatic keyword highlighting */}
        {data.content.split("\n\n").map((paragraph, index) => (
          <motion.p
            key={index}
            className="text-muted-foreground mb-4 leading-relaxed text-lg last:mb-0"
            variants={itemVariants}
          >
            <HighlightText text={paragraph.trim()} keywords={data.keywords} />
          </motion.p>
        ))}
      </div>
    </motion.section>
  );
};

export default About;
