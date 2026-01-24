// components/Navbar.tsx
"use client";

import Link from "next/link";
import { AnimatedThemeToggler } from "./ui/animated-theme-toggler";
import { useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SparklesText } from "./ui/sparkles-text";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleDownloadResume = () => {
    // Google Drive file ID
    const fileId = "1MdltY69a3CFfmW8uX5odxQUE8jgPXc7z";

    // Option 1: Direct download link (works if file is publicly accessible)
    const directDownloadUrl = `https://drive.google.com/uc?export=download&id=${fileId}`;

    // Option 2: View link (opens in Google Drive viewer)
    const viewUrl = `https://drive.google.com/file/d/${fileId}/view?usp=sharing`;

    // Try direct download first, fallback to view if needed
    try {
      // Create a temporary link for download
      const link = document.createElement("a");
      link.href = directDownloadUrl;
      link.download = "Rajesh-Kumar-Resume.pdf";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      // Fallback: open in new tab
      window.open(viewUrl, "_blank", "noopener,noreferrer");
    }
  };

  const navLinks = [
    { href: "/#home", label: "Home" },
    { href: "/#about", label: "About" },
    { href: "/#skills", label: "Skills" },
    { href: "/#experience", label: "Experience" },
    { href: "/#projects", label: "Projects" },
    { href: "/playground", label: "Playground" },
    { href: "/#education", label: "Education" },
    { href: "/#contact", label: "Contact" },
  ];

  return (
    <nav className="w-full bg-background border-b border-border shadow-sm fixed top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo / Name */}
          <div className="text-xl md:text-2xl font-bold text-foreground">
            <Link href="/" className="hover:text-primary transition-colors">
              <SparklesText
                className="text-xl md:text-2xl font-bold text-foreground"
                sparklesCount={5}
              >
                Rajesh Kumar
              </SparklesText>
              {/* Rajesh Kumar */}
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Button
              onClick={handleDownloadResume}
              variant="outline"
              size="sm"
              className="ml-4 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Download size={16} className="mr-2" />
              Resume
            </Button>
          </div>

          {/* Desktop Theme Toggler */}
          <div className="hidden md:block">
            <AnimatedThemeToggler />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <AnimatedThemeToggler />
            <button
              onClick={toggleMenu}
              className="text-foreground hover:text-primary focus:outline-none transition-colors p-2"
              aria-label="Toggle mobile menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden transition-all duration-300 ease-in-out ${
            isMenuOpen
              ? "max-h-96 opacity-100"
              : "max-h-0 opacity-0 overflow-hidden"
          }`}
        >
          <div className="py-4 space-y-2 border-t border-border">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="block px-4 py-2 text-foreground hover:text-primary hover:bg-accent rounded-md transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="px-4 py-2">
              <Button
                onClick={() => {
                  handleDownloadResume();
                  closeMenu();
                }}
                variant="outline"
                size="sm"
                className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                <Download size={16} className="mr-2" />
                Download Resume
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
