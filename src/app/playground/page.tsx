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
  Zap,
  ChevronDown,
  Sparkles,
  Volume2
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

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
import PollinationsImageGenerator from "@/components/playground/PollinationsImageGenerator";
import TextToSpeechGenerator from "@/components/playground/TextToSpeechGenerator";
import PxToRem from "@/components/playground/PxToRem";
import CommitMessageGenerator from "@/components/playground/CommitMessageGenerator";
import ComplexityVisualizer from "@/components/playground/ComplexityVisualizer";

const PlaygroundPage = () => {
  const [activeTool, setActiveTool] = useState("palette");
  const [category, setCategory] = useState<"all" | "design" | "dev" | "productivity">("all");
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const tools = useMemo(() => [
    { id: "palette", label: "Color Palette", icon: Palette, category: "design", component: ColorPaletteGenerator, desc: "Pick a color and generate harmonious shades." },
    { id: "ai-image", label: "AI Image Gen", icon: Sparkles, category: "design", component: PollinationsImageGenerator, desc: "Generate free, high-quality images with style presets." },
    { id: "tts", label: "Speech AI Reader", icon: Volume2, category: "dev", component: TextToSpeechGenerator, desc: "Native keyless text-to-speech voice synthesizer." },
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

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-12">
        {/* Navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8 md:mb-12">
            <Link 
                href="/" 
                className="group flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-bold text-sm md:text-base"
            >
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-muted group-hover:bg-primary/10 flex items-center justify-center transition-colors">
                    <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" />
                </div>
                Back to Portfolio
            </Link>

            <div className="flex items-center gap-3">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <LayoutGrid className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                </div>
                <h1 className="text-lg md:text-xl font-black uppercase tracking-tighter">Dev Playground</h1>
            </div>
        </div>

        <div className="grid lg:grid-cols-[260px_1fr] gap-6 lg:gap-12 items-start">
            {/* Sidebar / Top Nav on Mobile */}
            <aside className="space-y-6 lg:space-y-8 lg:sticky lg:top-24">
                <div className="space-y-3">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-2">Categories</p>
                    <div className="flex flex-wrap lg:flex-wrap gap-2">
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

                <div className="space-y-3">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-2">Utilities</p>
                    
                    {/* Desktop Utility Grid */}
                    <nav className="hidden lg:grid gap-1 overflow-y-auto max-h-[60vh] pr-2 custom-scrollbar">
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

                    {/* Mobile Utility Dropdown */}
                    <div className="lg:hidden w-full">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" className="w-full justify-between h-12 px-4 rounded-xl border-border bg-card hover:bg-muted group transition-all">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0">
                                            <currentTool.icon className="w-4 h-4" />
                                        </div>
                                        <span className="font-bold text-sm">{currentTool.label}</span>
                                    </div>
                                    <ChevronDown className="w-4 h-4 text-muted-foreground transition-transform duration-300 group-data-[state=open]:rotate-180" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start" className="w-[calc(100vw-2rem)] max-w-[350px] max-h-[60vh] overflow-y-auto rounded-2xl border-border bg-card p-2 shadow-2xl z-50">
                                {filteredTools.map(tool => {
                                    const Icon = tool.icon;
                                    return (
                                        <DropdownMenuItem
                                            key={tool.id}
                                            onClick={() => setActiveTool(tool.id)}
                                            className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-colors outline-none ${
                                                activeTool === tool.id 
                                                ? "bg-primary/10 text-primary" 
                                                : "text-muted-foreground hover:bg-muted hover:text-foreground focus:bg-muted"
                                            }`}
                                        >
                                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                                                activeTool === tool.id ? "bg-primary text-primary-foreground" : "bg-muted"
                                            }`}>
                                                <Icon className="w-4 h-4" />
                                            </div>
                                            <span className="font-bold text-sm">{tool.label}</span>
                                        </DropdownMenuItem>
                                    );
                                })}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
            </aside>

            {/* Main Area */}
            <main className="min-h-[500px] lg:min-h-[700px]">
                <m.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={activeTool}
                    className="bg-card border border-border rounded-2xl md:rounded-3xl lg:rounded-[2.5rem] shadow-xl md:shadow-2xl p-4 sm:p-6 md:p-12"
                >
                    <header className="mb-8 lg:mb-12 border-b border-border pb-6 lg:pb-8">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
                            <div className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-2xl flex items-center justify-center text-primary shrink-0">
                                <currentTool.icon className="w-6 h-6" />
                            </div>
                            <div>
                                <h2 className="text-xl md:text-2xl lg:text-3xl font-black text-foreground">{currentTool.label}</h2>
                                <p className="text-[10px] md:text-sm text-muted-foreground font-medium uppercase tracking-[0.2em]">{currentTool.category}</p>
                            </div>
                        </div>
                        <p className="text-muted-foreground text-base md:text-lg italic leading-relaxed">&quot;{currentTool.desc}&quot;</p>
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
