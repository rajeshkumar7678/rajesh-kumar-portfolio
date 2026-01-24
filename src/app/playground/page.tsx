"use client";

import { m, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback, useMemo } from "react";
import Particles from "@/components/magicui/particles";
import { useTheme } from "next-themes";
import Link from "next/link";
import { 
  Palette, 
  Lock, 
  Timer, 
  ArrowLeft,
  Settings,
  Braces,
  Box,
  Hash,
  Search,
  Globe,
  StickyNote,
  HelpCircle,
  LayoutGrid,
  GitCommit,
  Sparkles,
  Zap
} from "lucide-react";

// Tool Components
import ColorPaletteGenerator from "@/components/playground/ColorPaletteGenerator";
import PasswordGenerator from "@/components/playground/PasswordGenerator";
import PomodoroTimer from "@/components/playground/PomodoroTimer";
import JsonFormatter from "@/components/playground/JsonFormatter";
import BoxShadowGenerator from "@/components/playground/BoxShadowGenerator";
import UuidGenerator from "@/components/playground/UuidGenerator";
import RegexTester from "@/components/playground/RegexTester";
import ApiTester from "@/components/playground/ApiTester";
import DevScratchpad from "@/components/playground/DevScratchpad";
import HttpCheatSheet from "@/components/playground/HttpCheatSheet";
import PxToRem from "@/components/playground/PxToRem";
import CommitMessageGenerator from "@/components/playground/CommitMessageGenerator";
import ComplexityVisualizer from "@/components/playground/ComplexityVisualizer";
import CodeExplainer from "@/components/playground/CodeExplainer";

const PlaygroundPage = () => {
  const [activeTool, setActiveTool] = useState("palette");
  const [category, setCategory] = useState<"all" | "design" | "dev" | "productivity">("all");
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const tools = useMemo(() => [
    { id: "palette", label: "Color Palette", icon: Palette, category: "design", component: ColorPaletteGenerator, desc: "Pick a color and generate harmonious shades." },
    { id: "pxtorem", label: "PX to REM", icon: Settings, category: "dev", component: PxToRem, desc: "Quick unit conversion for responsive layouts." },
    { id: "json", label: "JSON Formatter", icon: Braces, category: "dev", component: JsonFormatter, desc: "Beautify or minify JSON with validation." },
    { id: "shadow", label: "Box Shadow", icon: Box, category: "design", component: BoxShadowGenerator, desc: "Interactive CSS box-shadow generator." },
    { id: "pass", label: "Password Gen", icon: Lock, category: "dev", component: PasswordGenerator, desc: "Generate secure passwords with strength meter." },
    { id: "uuid", label: "UUID Gen", icon: Hash, category: "dev", component: UuidGenerator, desc: "Generate RFC4122 v4 UUIDs for your project." },
    { id: "regex", label: "Regex Tester", icon: Search, category: "dev", component: RegexTester, desc: "Test regular expressions against strings." },
    { id: "api", label: "API Tester", icon: Globe, category: "dev", component: ApiTester, desc: "Simple client-side REST API requester." },
    { id: "timer", label: "Pomodoro++", icon: Timer, category: "productivity", component: PomodoroTimer, desc: "Focus timer with custom intervals." },
    { id: "commit", label: "Commit Gen", icon: GitCommit, category: "dev", component: CommitMessageGenerator, desc: "Draft clean git commit messages instantly." },
    { id: "complexity", label: "Big-O Visuals", icon: Zap, category: "dev", component: ComplexityVisualizer, desc: "Interactive complexity reference for algorithms." },
    { id: "ai", label: "Code Explainer", icon: Sparkles, category: "productivity", component: CodeExplainer, desc: "AI-Lite pattern analysis for your code snippets." },
    { id: "note", label: "Scratchpad", icon: StickyNote, category: "productivity", component: DevScratchpad, desc: "Browser-saved notes for temporary snippets." },
    { id: "http", label: "HTTP Status", icon: HelpCircle, category: "dev", component: HttpCheatSheet, desc: "Interactive REST API status code reference." },
  ], []);

  useEffect(() => {
    setMounted(true);
    // Deep linking: Initial hash check
    const hash = window.location.hash.replace("#", "");
    if (hash && tools.some(t => t.id === hash)) {
        setActiveTool(hash);
    }
  }, [tools]);

  // Update hash and title when tool changes
  useEffect(() => {
    if (mounted) {
        window.location.hash = activeTool;
        const tool = tools.find(t => t.id === activeTool);
        if (tool) {
            document.title = `${tool.label} | Dev Playground | Rajesh Kumar`;
        }
    }
  }, [activeTool, mounted, tools]);

  if (!mounted) {
    return (
        <div className="min-h-screen bg-background flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
    );
  }

  const filteredTools = category === "all" ? tools : tools.filter(t => t.category === category);
  const currentTool = tools.find(t => t.id === activeTool) || tools[0];
  const CurrentComponent = currentTool.component;

  const getParticleColor = () => {
    const currentTheme = resolvedTheme || theme;
    return currentTheme === "dark" ? "#ffffff" : "#64748b";
  };

  const particleColor = getParticleColor();

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      {/* Background Particles */}
      <div className="fixed inset-0 pointer-events-none">
        <Particles
          key={`playground-full-${particleColor}`}
          className="absolute inset-0"
          quantity={30}
          ease={80}
          color={particleColor}
          size={0.4}
          refresh
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {/* Navigation */}
        <div className="flex items-center justify-between mb-12">
            <Link 
                href="/" 
                className="group flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-bold"
            >
                <div className="w-10 h-10 rounded-xl bg-muted group-hover:bg-primary/10 flex items-center justify-center transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                </div>
                Back to Portfolio
            </Link>

            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <LayoutGrid className="w-5 h-5 text-primary" />
                </div>
                <h1 className="text-xl font-black uppercase tracking-tighter">Dev Playground</h1>
            </div>
        </div>

        <div className="grid lg:grid-cols-[300px_1fr] gap-12 items-start">
            {/* Sidebar */}
            <aside className="space-y-8 sticky top-24">
                <div className="space-y-2">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-2">Categories</p>
                    <div className="flex flex-wrap gap-2">
                        {["all", "design", "dev", "productivity"].map(cat => (
                            <button
                                key={cat}
                                onClick={() => setCategory(cat as any)}
                                className={`px-4 py-2 rounded-xl text-xs font-bold capitalize transition-all ${
                                    category === cat 
                                    ? "bg-primary text-primary-foreground shadow-lg" 
                                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="space-y-2">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-2">Utilities</p>
                    <nav className="grid gap-1 overflow-y-auto max-h-[60vh] pr-2 custom-scrollbar">
                        {filteredTools.map(tool => {
                            const Icon = tool.icon;
                            return (
                                <button
                                    key={tool.id}
                                    onClick={() => setActiveTool(tool.id)}
                                    className={`group flex items-center gap-3 px-4 py-3 rounded-2xl transition-all text-left ${
                                        activeTool === tool.id 
                                        ? "bg-card border border-primary/20 text-primary shadow-sm" 
                                        : "hover:bg-muted text-muted-foreground hover:text-foreground"
                                    }`}
                                >
                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                                        activeTool === tool.id ? "bg-primary text-primary-foreground" : "bg-muted group-hover:bg-card"
                                    }`}>
                                        <Icon className="w-4 h-4" />
                                    </div>
                                    <span className="text-sm font-bold truncate">{tool.label}</span>
                                </button>
                            );
                        })}
                    </nav>
                </div>
            </aside>

            {/* Main Area */}
            <main className="min-h-[700px]">
                <m.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={activeTool}
                    className="bg-card border border-border rounded-[2.5rem] shadow-2xl p-8 md:p-12"
                >
                    <header className="mb-12 border-b border-border pb-8">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-2xl flex items-center justify-center text-primary">
                                <currentTool.icon className="w-6 h-6" />
                            </div>
                            <div>
                                <h2 className="text-2xl md:text-3xl font-black text-foreground">{currentTool.label}</h2>
                                <p className="text-sm text-muted-foreground font-medium uppercase tracking-[0.2em]">{currentTool.category}</p>
                            </div>
                        </div>
                        <p className="text-muted-foreground text-lg italic">&quot;{currentTool.desc}&quot;</p>
                    </header>

                    <div className="relative">
                        <AnimatePresence mode="wait">
                            <m.div
                                key={activeTool}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.4 }}
                            >
                                <CurrentComponent />
                            </m.div>
                        </AnimatePresence>
                    </div>
                </m.div>
            </main>
        </div>
      </div>
    </div>
  );
};

export default PlaygroundPage;
