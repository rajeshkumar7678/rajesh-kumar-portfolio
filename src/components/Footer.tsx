"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import Particles from "./magicui/particles";

const Footer = () => {
  const { theme, resolvedTheme } = useTheme();
  const [particleColor, setParticleColor] = useState("#ffffff");

  useEffect(() => {
    const getParticleColor = () => {
      return resolvedTheme === "dark" ? "#ffffff" : "#64748b";
    };
    setParticleColor(getParticleColor());
  }, [theme, resolvedTheme]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
      },
    },
  };

  const linkVariants = {
    hover: {
      scale: 1.05,
      y: -1,
      transition: {
        duration: 0.2,
      },
    },
  };

  const floatingAnimation = {
    animate: {
      y: [0, -12, 0],
      x: [0, 6, 0],
      rotate: [0, 360],
      scale: [1, 1.05, 1],
    },
    transition: {
      duration: 6,
      repeat: Infinity,
    },
  };

  const navigationLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#education", label: "Education" },
    { href: "#contact", label: "Contact" },
  ];

  const socialLinks = [
    {
      href: "mailto:rajeshkumar@example.com",
      label: "Email",
      icon: (
        <motion.svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          whileHover={{ scale: 1.2, rotate: 10 }}
        >
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-10 5L2 7" />
        </motion.svg>
      ),
    },
    {
      href: "https://linkedin.com/in/rajeshkumar",
      label: "LinkedIn",
      target: "_blank",
      icon: (
        <motion.svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          whileHover={{ scale: 1.2, rotate: -10 }}
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </motion.svg>
      ),
    },
    {
      href: "https://github.com/rajeshkumar",
      label: "GitHub",
      target: "_blank",
      icon: (
        <motion.svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          whileHover={{ scale: 1.2, rotate: 5 }}
        >
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 4 5 4 5 4c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 11c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </motion.svg>
      ),
    },
  ];

  return (
    <motion.footer
      className="relative w-full bg-muted/50 border-t border-border/50 py-16 px-6 md:px-20 overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={containerVariants}
    >
      {/* Particles Background */}
      <Particles
        className="absolute inset-0"
        quantity={20}
        ease={85}
        color={particleColor}
        refresh
        key={`footer-${particleColor}-${resolvedTheme || theme}`}
      />

      {/* Floating Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating Orbs */}
        <motion.div
          className="absolute top-10 left-10 w-32 h-32 rounded-full bg-primary/5 blur-xl"
          {...floatingAnimation}
          transition={{ duration: 6, repeat: Infinity, delay: 0 }}
        />
        <motion.div
          className="absolute top-20 right-20 w-24 h-24 rounded-full bg-primary/10 blur-lg"
          {...floatingAnimation}
          transition={{ duration: 6, repeat: Infinity, delay: 1 }}
        />
        <motion.div
          className="absolute bottom-10 left-1/3 w-20 h-20 rounded-full bg-primary/8 blur-lg"
          {...floatingAnimation}
          transition={{ duration: 6, repeat: Infinity, delay: 2 }}
        />

        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/3 to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Main Footer Content */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12"
          variants={containerVariants}
        >
          {/* Brand Section */}
          <motion.div
            className="text-center md:text-left"
            variants={itemVariants}
          >
            <motion.h3
              className="text-2xl font-bold text-primary mb-4"
              whileHover={{ scale: 1.05 }}
            >
              Rajesh Kumar
            </motion.h3>
            <motion.p
              className="text-muted-foreground mb-6 leading-relaxed"
              variants={itemVariants}
            >
              Full Stack Web Developer passionate about creating modern,
              scalable web applications with clean code and exceptional user
              experiences.
            </motion.p>

            {/* Social Links */}
            <motion.div
              className="flex justify-center md:justify-start space-x-4"
              variants={itemVariants}
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target={social.target}
                  className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary transition-all duration-300 group"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            className="text-center md:text-left"
            variants={itemVariants}
          >
            <motion.h4
              className="text-lg font-semibold text-foreground mb-6"
              variants={itemVariants}
            >
              Quick Links
            </motion.h4>
            <motion.div
              className="grid grid-cols-2 gap-2"
              variants={containerVariants}
            >
              {navigationLinks.map((link, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm block py-1"
                  >
                    <motion.span
                      variants={linkVariants}
                      whileHover="hover"
                      className="inline-block"
                    >
                      {link.label}
                    </motion.span>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            className="text-center md:text-left"
            variants={itemVariants}
          >
            <motion.h4
              className="text-lg font-semibold text-foreground mb-6"
              variants={itemVariants}
            >
              Get In Touch
            </motion.h4>
            <motion.div className="space-y-4" variants={containerVariants}>
              <motion.div
                className="flex items-center justify-center md:justify-start space-x-3"
                variants={itemVariants}
              >
                <div className="w-5 h-5 text-primary">
                  <svg
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-10 5L2 7" />
                  </svg>
                </div>
                <span className="text-muted-foreground text-sm">
                  mr.rajeshkumar7678@gmail.com
                </span>
              </motion.div>
              <motion.div
                className="flex items-center justify-center md:justify-start space-x-3"
                variants={itemVariants}
              >
                <div className="w-5 h-5 text-primary">
                  <svg
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                  >
                    <path d="M3 5a2 2 0 0 1 2-2h3.28a1 1 0 0 1 .948.684l1.498 4.493a1 1 0 0 1-.502 1.21l-2.257 1.13a11.042 11.042 0 0 0 5.516 5.516l1.13-2.257a1 1 0 0 1 1.21-.502l4.493 1.498a1 1 0 0 1 .684.949V19a2 2 0 0 1-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <span className="text-muted-foreground text-sm">
                  +91 7678215319
                </span>
              </motion.div>
              <motion.div
                className="flex items-center justify-center md:justify-start space-x-3"
                variants={itemVariants}
              >
                <div className="w-5 h-5 text-primary">
                  <svg
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <span className="text-muted-foreground text-sm">
                  New Delhi, India
                </span>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          className="pt-8 border-t border-border/50"
          variants={itemVariants}
        >
          <motion.div
            className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0"
            variants={containerVariants}
          >
            <motion.p
              className="text-sm text-muted-foreground"
              variants={itemVariants}
            >
              © {new Date().getFullYear()} Rajesh Kumar. All rights reserved.
            </motion.p>
            <motion.div
              className="flex space-x-6 text-sm"
              variants={containerVariants}
            >
              <motion.a
                href="#privacy"
                className="text-muted-foreground hover:text-primary transition-colors duration-300"
                variants={linkVariants}
                whileHover="hover"
              >
                Privacy Policy
              </motion.a>
              <motion.a
                href="#terms"
                className="text-muted-foreground hover:text-primary transition-colors duration-300"
                variants={linkVariants}
                whileHover="hover"
              >
                Terms of Service
              </motion.a>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll to Top Indicator */}
        <motion.div
          className="flex justify-center mt-8"
          variants={itemVariants}
        >
          <motion.a
            href="#home"
            className="w-12 h-12 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary transition-all duration-300 group"
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <path d="m18 15-6-6-6 6" />
            </motion.svg>
          </motion.a>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
