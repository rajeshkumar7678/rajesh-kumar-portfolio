"use client";

import { useState } from "react";
import { Copy, Check, RefreshCw } from "lucide-react";
import { Button } from "../ui/button";

const ColorPaletteGenerator = () => {
  const [baseColor, setBaseColor] = useState("#2dd4bf");
  const [copied, setCopied] = useState<string | null>(null);

  const generateShades = (hex: string) => {
    // Basic HSL manipulation for shades
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);

    const shades = [];
    for (let i = 0.2; i <= 1.8; i += 0.2) {
        const nr = Math.min(255, Math.max(0, Math.round(r * i)));
        const ng = Math.min(255, Math.max(0, Math.round(g * i)));
        const nb = Math.min(255, Math.max(0, Math.round(b * i)));
        const nhex = `#${((1 << 24) + (nr << 16) + (ng << 8) + nb).toString(16).slice(1)}`;
        shades.push(nhex);
    }
    return shades;
  };

  const shades = generateShades(baseColor);

  const handleCopy = (color: string) => {
    navigator.clipboard.writeText(color.toUpperCase());
    setCopied(color);
    setTimeout(() => setCopied(null), 1500);
  };

  const randomColor = () => {
    const col = "#" + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    setBaseColor(col);
  };

  return (
    <div className="space-y-6 md:space-y-8">
      <div className="flex flex-col sm:flex-row items-center gap-4 md:gap-6 bg-muted/30 p-4 md:p-6 rounded-[1.5rem] md:rounded-[2rem] border border-border">
        <div className="relative group">
            <input 
                type="color" 
                value={baseColor}
                onChange={(e) => setBaseColor(e.target.value)}
                className="w-20 h-20 md:w-24 md:h-24 rounded-2xl md:rounded-3xl cursor-pointer bg-transparent border-0 transition-transform group-hover:scale-105"
            />
            <div className="absolute inset-0 pointer-events-none rounded-2xl md:rounded-3xl border-4 border-white/20" />
        </div>
        
        <div className="flex-1 space-y-3 md:space-y-4 text-center sm:text-left">
            <div>
                <h4 className="text-[10px] md:text-sm font-bold text-muted-foreground uppercase tracking-widest mb-1">Base Color</h4>
                <div className="text-2xl md:text-3xl font-mono font-bold text-foreground">
                    {baseColor.toUpperCase()}
                </div>
            </div>
            <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                <Button variant="outline" size="sm" onClick={() => handleCopy(baseColor)} className="h-8 md:h-9 rounded-lg md:rounded-xl gap-2 font-mono text-xs md:text-sm">
                    {copied === baseColor ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
                    Copy HEX
                </Button>
                <Button variant="outline" size="sm" onClick={randomColor} className="h-8 md:h-9 rounded-lg md:rounded-xl gap-2 text-xs md:text-sm">
                    <RefreshCw className="w-3 h-3" />
                    Random
                </Button>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-4 md:grid-cols-8 gap-2 md:gap-3">
        {shades.map((shade, idx) => (
            <button
                key={idx}
                onClick={() => handleCopy(shade)}
                className="group relative flex flex-col items-center gap-2"
            >
                <div 
                    className="w-full aspect-square rounded-2xl shadow-sm border border-black/5 transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg group-hover:-translate-y-1"
                    style={{ backgroundColor: shade }}
                />
                <span className="text-[10px] font-mono font-bold text-muted-foreground group-hover:text-primary transition-colors">
                    {shade.toUpperCase()}
                </span>
                {copied === shade && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-2xl animate-in fade-in duration-200">
                        <Check className="w-6 h-6 text-white" />
                    </div>
                )}
            </button>
        ))}
      </div>
    </div>
  );
};

export default ColorPaletteGenerator;
