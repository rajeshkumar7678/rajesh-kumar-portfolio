"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Particles from "./magicui/particles";
import { useTheme } from "next-themes";

interface ContactProps {
  data: {
    title: string;
    description: string;
    email: string;
    phone: string;
    linkedin: string;
    github: string;
  };
}

const Contact = ({ data }: ContactProps) => {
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
    hidden: { opacity: 0, y: 20, scale: 0.95 },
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
    y: [-6, 10, -6],
    x: [-3, 3, -3],
    transition: {
      duration: 6,
      repeat: Infinity,
    },
  };

  const contactMethods = [
    {
      icon: (
        <motion.svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-primary"
          whileHover={{ scale: 1.2, rotate: 10 }}
        >
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-10 5L2 7" />
        </motion.svg>
      ),
      label: "Email",
      value: data.email,
      href: `mailto:${data.email}`,
      color: "from-blue-500/20 to-cyan-500/20",
    },
    {
      icon: (
        <motion.svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-primary"
          whileHover={{ scale: 1.2, rotate: -10 }}
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </motion.svg>
      ),
      label: "Phone",
      value: data.phone,
      href: `tel:${data.phone.replace(/\s+/g, "")}`,
      color: "from-green-500/20 to-emerald-500/20",
    },
    {
      icon: (
        <motion.svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-primary"
          whileHover={{ scale: 1.2, rotate: 5 }}
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </motion.svg>
      ),
      label: "LinkedIn",
      value: "LinkedIn Profile",
      href: data.linkedin,
      target: "_blank",
      color: "from-blue-600/20 to-indigo-600/20",
    },
    {
      icon: (
        <motion.svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-primary"
          whileHover={{ scale: 1.2, rotate: -5 }}
        >
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 4 5 4 5 4c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 11c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </motion.svg>
      ),
      label: "GitHub",
      value: "GitHub Profile",
      href: data.github,
      target: "_blank",
      color: "from-gray-600/20 to-slate-600/20",
    },
  ];

  return (
    <motion.section
      id="contact"
      className="relative w-full bg-background text-foreground py-20 px-6 md:px-20 overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      {/* Contact Section Particles */}
      {mounted && (
        <div className="absolute inset-0 z-0">
          <Particles
            key={`contact-${particleColor}-${resolvedTheme || theme}`}
            className="absolute inset-0"
            quantity={35}
            ease={85}
            color={particleColor}
            size={0.4}
            refresh
          />
        </div>
      )}

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-16 left-20 w-64 h-64 bg-primary/8 rounded-full blur-3xl"
          animate={floatingAnimation}
        />
        <motion.div
          className="absolute bottom-16 right-20 w-80 h-80 bg-primary/6 rounded-full blur-3xl"
          animate={{
            y: [-10, 8, -10],
            x: [3, -3, 3],
            transition: {
              duration: 7,
              repeat: Infinity,
              delay: 2,
            },
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-radial from-primary/4 via-transparent to-transparent rounded-full"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
            rotate: [0, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut" as const,
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Enhanced Heading */}
        <motion.div
          variants={sectionVariants}
          className="text-center mb-16 relative"
        >
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-primary"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            {data.title}
          </motion.h2>
          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-primary to-primary/50 mx-auto rounded-full mb-8"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 1, delay: 0.5 }}
          />
          <motion.p
            className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            {data.description}
          </motion.p>
        </motion.div>

        {/* Contact Methods Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {contactMethods.map((method, index) => (
            <motion.div
              key={method.label}
              variants={itemVariants}
              whileHover={{
                scale: 1.05,
                y: -8,
              }}
              className="group relative"
            >
              <Link
                href={method.href}
                target={method.target}
                className="block relative bg-card border border-border rounded-3xl shadow-xl p-8 hover:border-primary/40 transition-all duration-500 overflow-hidden"
              >
                {/* Card Background Effects */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${method.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                {/* Icon Container */}
                <motion.div
                  className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 mx-auto border border-primary/20 shadow-lg"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  transition={{
                    delay: index * 0.1 + 0.5,
                    type: "spring",
                    stiffness: 200,
                  }}
                >
                  {method.icon}
                </motion.div>

                {/* Content */}
                <div className="relative z-10 text-center">
                  <motion.h3
                    className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300"
                    whileHover={{ scale: 1.05 }}
                  >
                    {method.label}
                  </motion.h3>

                  <motion.p
                    className="text-muted-foreground group-hover:text-foreground transition-colors duration-300 font-medium break-all"
                    whileHover={{ scale: 1.02 }}
                  >
                    {method.value}
                  </motion.p>

                  {/* Hover Indicator */}
                  <motion.div
                    className="mt-4 text-primary/70 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={{ y: 10 }}
                    whileHover={{ y: 0 }}
                  >
                    Click to{" "}
                    {method.label === "Email"
                      ? "send email"
                      : method.label === "Phone"
                      ? "call"
                      : "visit profile"}
                  </motion.div>
                </div>

                {/* Decorative Corner Element */}
                <motion.div
                  className="absolute -top-2 -right-2 w-12 h-12 bg-gradient-to-br from-primary/20 to-transparent rounded-full blur-sm"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0.8, 0.5],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.3,
                  }}
                />

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div variants={sectionVariants} className="text-center mt-16">
          <motion.div
            className="bg-primary/5 border border-primary/20 rounded-3xl p-8 max-w-2xl mx-auto"
            whileHover={{ scale: 1.02 }}
          >
            <motion.h3
              className="text-2xl font-bold text-foreground mb-4"
              whileHover={{ scale: 1.05 }}
            >
              Let&apos;s Build Something Amazing Together!
            </motion.h3>
            <motion.p
              className="text-muted-foreground text-lg"
              whileHover={{ scale: 1.02 }}
            >
              Ready to discuss your next project? I&apos;m always excited to
              collaborate on innovative solutions.
            </motion.p>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Contact;
