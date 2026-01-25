"use client";

import { useState, useEffect } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";
import { m } from "framer-motion";
import { Button } from "../ui/button";

const PomodoroTimer = () => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<"study" | "short" | "long">("study");
  
  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const toggle = () => setIsActive(!isActive);
  const reset = () => {
    setIsActive(false);
    const times = { study: 25 * 60, short: 5 * 60, long: 15 * 60 };
    setTimeLeft(times[mode]);
  };

  const setTimerMode = (newMode: "study" | "short" | "long") => {
    setMode(newMode);
    setIsActive(false);
    const times = { study: 25 * 60, short: 5 * 60, long: 15 * 60 };
    setTimeLeft(times[newMode]);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const initialTime = mode === "study" ? 25 * 60 : mode === "short" ? 5 * 60 : 15 * 60;
  const progress = (1 - timeLeft / initialTime) * 100;

  return (
    <div className="flex flex-col items-center justify-center space-y-6 md:space-y-8 py-2 md:py-4">
      <div className="relative w-48 h-48 md:w-56 md:h-56 flex items-center justify-center">
        {/* Progress Background */}
        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 224 224">
          <circle 
            cx="112" cy="112" r="104" stroke="currentColor" strokeWidth="8" fill="transparent" 
            className="text-muted/30"
          />
          <m.circle 
            cx="112" cy="112" r="104" stroke="currentColor" strokeWidth="8" fill="transparent"
            strokeDasharray={653}
            animate={{ strokeDashoffset: 653 - (653 * progress) / 100 }}
            className="text-primary"
            style={{ willChange: "stroke-dashoffset" }}
          />
        </svg>
        <div className="flex flex-col items-center">
            <span className="text-sm font-bold text-primary uppercase tracking-widest mb-1">
                {mode === "study" ? "Focus" : "Break"}
            </span>
            <span className="text-5xl font-mono font-bold text-foreground">
            {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
            </span>
        </div>
      </div>
      
      <div className="flex gap-4">
        <Button onClick={toggle} size="lg" className="rounded-full w-14 h-14 p-0 shadow-lg hover:shadow-primary/20 transition-all">
          {isActive ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
        </Button>
        <Button onClick={reset} variant="outline" size="lg" className="rounded-full w-14 h-14 p-0">
          <RotateCcw className="w-5 h-5" />
        </Button>
      </div>

      <div className="flex gap-2 bg-muted/50 p-1.5 rounded-2xl">
        <Button 
            variant={mode === "study" ? "default" : "ghost"} 
            size="sm" 
            className="rounded-xl px-4"
            onClick={() => setTimerMode("study")}
        >Study</Button>
        <Button 
            variant={mode === "short" ? "default" : "ghost"} 
            size="sm" 
            className="rounded-xl px-4"
            onClick={() => setTimerMode("short")}
        >Short Break</Button>
        <Button 
            variant={mode === "long" ? "default" : "ghost"} 
            size="sm" 
            className="rounded-xl px-4"
            onClick={() => setTimerMode("long")}
        >Long Break</Button>
      </div>
    </div>
  );
};

export default PomodoroTimer;
