"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import Particles from "./magicui/particles";
import { useTheme } from "next-themes";

interface HeroProps {
  data: {
    greeting: string;
    name: string;
    title: string;
    location: string;
    description: string;
    techStack: string[];
    socialLinks: {
      github: string;
      linkedin: string;
      email: string;
    };
    profileImage: string;
  };
}

const Hero = ({ data }: HeroProps) => {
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
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        type: "spring" as const,
        stiffness: 120,
        damping: 15,
      },
    },
  };

  return (
    <motion.section
      id="home"
      className="w-full min-h-screen bg-background text-foreground flex items-center justify-center px-6 md:px-20 overflow-hidden relative"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Hero Section Particles */}
      {mounted && (
        <div className="absolute inset-0 z-0">
          <Particles
            key={`${particleColor}-${resolvedTheme || theme}`}
            className="absolute inset-0"
            quantity={60}
            ease={90}
            color={particleColor}
            size={0.6}
            refresh
          />
        </div>
      )}

      {/* Hero Content */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Content */}
        <motion.div
          variants={itemVariants}
          className="text-center lg:text-left"
        >
          {/* Greeting */}
          <motion.p
            variants={itemVariants}
            className="text-lg text-primary font-medium mb-4 relative"
          >
            <motion.span
              animate={{ rotate: [0, 14, -8, 14, -4, 10, 0, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatDelay: 2,
                times: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 1],
              }}
              className="inline-block origin-bottom-right"
            >
              👋
            </motion.span>{" "}
            {data.greeting}
          </motion.p>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4"
          >
            <motion.span
              className="text-foreground inline-block"
              style={{ color: "hsl(var(--foreground))" }}
              whileHover={{
                scale: 1.05,
                color: "hsl(var(--primary))",
                transition: { duration: 0.3 },
              }}
              animate={{ color: "hsl(var(--foreground))" }}
              transition={{ duration: 0.2 }}
            >
              {data.name}
            </motion.span>
          </motion.h1>

          {/* Title */}
          <motion.h2
            variants={itemVariants}
            className="text-xl md:text-2xl font-semibold mb-6"
          >
            A <span className="text-primary font-semibold">{data.title}</span>{" "}
            From{" "}
            <motion.span
              className="text-primary inline-block"
              whileHover={{ scale: 1.1 }}
            >
              {data.location}
            </motion.span>
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-muted-foreground mb-8 max-w-lg text-lg leading-relaxed"
          >
            {data.description.split(data.techStack[0])[0]}
            {data.techStack.map((tech, index) => (
              <span key={tech}>
                <motion.span
                  className="text-primary font-semibold"
                  whileHover={{ scale: 1.05 }}
                >
                  {tech}
                </motion.span>
                {index < data.techStack.length - 1 &&
                  (index === data.techStack.length - 2 ? ", and " : ", ")}
              </span>
            ))}
            . Passionate about clean code, scalability, and modern web
            development.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-full relative overflow-hidden group"
              >
                <motion.span
                  className="absolute inset-0 bg-white/20"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.6 }}
                />
                About Me
              </Button>
            </motion.div>
            <div className="flex space-x-4">
              <Link href={data.socialLinks.github} target="_blank">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Button
                    variant="ghost"
                    size="icon"
                    className="hover:bg-primary/10 hover:text-primary relative"
                  >
                    <motion.div
                      animate={{ y: [-10, 10, -10] }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute inset-0 bg-primary/5 rounded-full"
                    />
                    <svg
                      className="w-6 h-6 relative z-10"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  </Button>
                </motion.div>
              </Link>
              <Link href={data.socialLinks.linkedin} target="_blank">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: -5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Button
                    variant="ghost"
                    size="icon"
                    className="hover:bg-primary/10 hover:text-primary relative"
                  >
                    <motion.div
                      animate={{ y: [-10, 10, -10] }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.5,
                      }}
                      className="absolute inset-0 bg-primary/5 rounded-full"
                    />
                    <svg
                      className="w-6 h-6 relative z-10"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </Button>
                </motion.div>
              </Link>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          variants={itemVariants}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative">
            {/* Animated Background Shape */}
            <motion.div
              className="absolute inset-0 bg-primary/10 rounded-full blur-3xl scale-110"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Floating Circles */}
            <motion.div
              className="absolute -top-8 -left-8 w-4 h-4 bg-primary/30 rounded-full"
              animate={{
                y: [-20, 20, -20],
                x: [-10, 10, -10],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="absolute -bottom-8 -right-8 w-6 h-6 bg-primary/20 rounded-full"
              animate={{
                y: [20, -20, 20],
                x: [10, -10, 10],
                scale: [1, 0.8, 1],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
            />

            {/* Main Image Container */}
            <div className="relative w-80 h-80 md:w-96 md:h-96 lg:w-[450px] lg:h-[450px]">
              {/* Animated Decorative Elements */}
              <motion.div
                className="absolute -top-4 -right-4 w-16 h-16 bg-primary rounded-lg flex items-center justify-center z-10"
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                  scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                }}
                whileHover={{ scale: 1.2 }}
              >
                <motion.svg
                  className="w-8 h-8 text-primary-foreground"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  animate={{ rotate: [0, -360] }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </motion.svg>
              </motion.div>

              <motion.div
                className="absolute -bottom-4 -left-4 w-12 h-12 bg-secondary rounded-full flex items-center justify-center z-10"
                animate={{ y: [-10, 10, -10] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={{ scale: 1.2 }}
              >
                <motion.div
                  className="w-6 h-6 bg-primary rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>

              {/* Image with enhanced animations */}
              <motion.div
                className="w-full h-full rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl"
                animate={{ y: [-10, 10, -10] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                  borderColor: "hsl(var(--primary))",
                  transition: { duration: 0.3 },
                }}
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Image
                    src={`/profile-image-2.jpeg`}
                    alt={`${data.name} - ${data.title}`}
                    width={450}
                    height={450}
                    className="w-full h-full object-cover"
                    priority
                  />
                </motion.div>
              </motion.div>

              {/* Additional floating elements */}
              <motion.div
                className="absolute top-1/4 -left-6 w-8 h-8 border-2 border-primary/40 rounded-full"
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.3, 1],
                }}
                transition={{
                  rotate: { duration: 15, repeat: Infinity, ease: "linear" },
                  scale: {
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5,
                  },
                }}
              />
              <motion.div
                className="absolute bottom-1/4 -right-6 w-6 h-6 bg-primary/30 rounded-square rotate-45"
                animate={{
                  rotate: [45, 405],
                  y: [-10, 10, -10],
                }}
                transition={{
                  rotate: { duration: 12, repeat: Infinity, ease: "linear" },
                  y: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1.5,
                  },
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Hero;
