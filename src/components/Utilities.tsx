"use client";

import { m, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Particles from "./magicui/particles";
import { useTheme } from "next-themes";
import Link from "next/link";
import { 
  Palette, 
  Lock, 
  Timer, 
  ArrowRight
} from "lucide-react";
import ColorPaletteGenerator from "./playground/ColorPaletteGenerator";
import PasswordGenerator from "./playground/PasswordGenerator";
import PomodoroTimer from "./playground/PomodoroTimer";

const Utilities = () => {
  const [activeTab, setActiveTab] = useState<"palette" | "pass" | "timer">("palette");
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const getParticleColor = () => {
    if (!mounted) return "#ffffff";
    const currentTheme = resolvedTheme || theme;
    return currentTheme === "dark" ? "#ffffff" : "#64748b";
  };

  const particleColor = getParticleColor();

  const tabs = [
    { id: "palette", label: "Color Palette", icon: Palette },
    { id: "pass", label: "Password Gen", icon: Lock },
    { id: "timer", label: "Pomodoro++", icon: Timer },
  ] as const;

  return (
    <m.section
      id="playground"
      className="relative w-full bg-muted/20 text-foreground py-24 px-6 md:px-20 overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      {mounted && (
        <div className="absolute inset-0 z-0">
          <Particles
            key={`playground-preview-${particleColor}-${resolvedTheme || theme}`}
            className="absolute inset-0"
            quantity={20}
            ease={85}
            color={particleColor}
            size={0.4}
            refresh
          />
        </div>
      )}

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 px-2">
            <div>
                <m.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-4 text-left"
                >
                    Dev Playground
                </m.h2>
                <p className="text-muted-foreground text-lg text-left max-w-xl">
                    A suite of interactive tools I built to speed up common developer workflows. 
                    Explore the full collection in the dedicated page.
                </p>
            </div>
            <m.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
            >
                <Link 
                    href="/playground"
                    className="group inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-4 rounded-2xl font-bold transition-all hover:gap-4 hover:shadow-[0_0_20px_rgba(45,212,191,0.3)]"
                >
                    View All Tools
                    <ArrowRight className="w-5 h-5" />
                </Link>
            </m.div>
        </div>

        <div className="bg-card border border-border shadow-2xl rounded-[2.5rem] overflow-hidden">
          {/* Tab Headers */}
          <div className="flex flex-wrap border-b border-border p-2 gap-2 bg-muted/30">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 relative flex items-center justify-center gap-2 py-4 px-4 rounded-2xl transition-all duration-300 ${
                    activeTab === tab.id ? "text-primary font-bold" : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span className="hidden sm:inline">{tab.label}</span>
                  {activeTab === tab.id && (
                    <m.div
                      layoutId="activeTabPreview"
                      className="absolute inset-0 bg-primary/10 rounded-2xl border border-primary/20"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      style={{ willChange: "transform" }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="p-8 md:p-12 min-h-[450px]">
            <AnimatePresence mode="wait">
              <m.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                style={{ willChange: "transform, opacity" }}
              >
                {activeTab === "palette" && <ColorPaletteGenerator />}
                {activeTab === "pass" && <PasswordGenerator />}
                {activeTab === "timer" && <PomodoroTimer />}
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </m.section>
  );
};

export default Utilities;
