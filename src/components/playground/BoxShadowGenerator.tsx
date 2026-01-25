"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "../ui/button";

const BoxShadowGenerator = () => {
  const [hOffset, setHOffset] = useState(0);
  const [vOffset, setVOffset] = useState(10);
  const [blur, setBlur] = useState(25);
  const [spread, setSpread] = useState(-5);
  const [color, setColor] = useState("#000000");
  const [opacity, setOpacity] = useState(0.1);
  const [copied, setCopied] = useState(false);

  // Convert hex to rgb for opacity support
  const hexToRgb = (hex: string) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `${r}, ${g}, ${b}`;
  };

  const shadowString = `${hOffset}px ${vOffset}px ${blur}px ${spread}px rgba(${hexToRgb(color)}, ${opacity})`;

  const handleCopy = () => {
    navigator.clipboard.writeText(`box-shadow: ${shadowString};`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="space-y-8">
            <div className="grid gap-6">
                <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="font-medium text-muted-foreground">Horizontal Offset</span>
                        <span className="text-primary font-mono">{hOffset}px</span>
                    </div>
                    <input type="range" min="-50" max="50" value={hOffset} onChange={(e) => setHOffset(parseInt(e.target.value))} className="w-full h-1.5 bg-muted rounded-lg appearance-none cursor-pointer accent-primary" />
                </div>
                <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="font-medium text-muted-foreground">Vertical Offset</span>
                        <span className="text-primary font-mono">{vOffset}px</span>
                    </div>
                    <input type="range" min="-50" max="50" value={vOffset} onChange={(e) => setVOffset(parseInt(e.target.value))} className="w-full h-1.5 bg-muted rounded-lg appearance-none cursor-pointer accent-primary" />
                </div>
                <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="font-medium text-muted-foreground">Blur Radius</span>
                        <span className="text-primary font-mono">{blur}px</span>
                    </div>
                    <input type="range" min="0" max="100" value={blur} onChange={(e) => setBlur(parseInt(e.target.value))} className="w-full h-1.5 bg-muted rounded-lg appearance-none cursor-pointer accent-primary" />
                </div>
                <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="font-medium text-muted-foreground">Spread Radius</span>
                        <span className="text-primary font-mono">{spread}px</span>
                    </div>
                    <input type="range" min="-50" max="50" value={spread} onChange={(e) => setSpread(parseInt(e.target.value))} className="w-full h-1.5 bg-muted rounded-lg appearance-none cursor-pointer accent-primary" />
                </div>
                <div className="flex gap-8">
                    <div className="flex-1 space-y-2">
                        <span className="text-sm font-medium text-muted-foreground block">Color</span>
                        <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="w-full h-10 rounded-xl cursor-pointer bg-transparent border-0" />
                    </div>
                    <div className="flex-1 space-y-2">
                        <span className="text-sm font-medium text-muted-foreground block">Opacity</span>
                        <input type="range" min="0" max="1" step="0.01" value={opacity} onChange={(e) => setOpacity(parseFloat(e.target.value))} className="w-full h-1.5 bg-muted mt-4 rounded-lg appearance-none cursor-pointer accent-primary" />
                    </div>
                </div>
            </div>

            <div className="bg-muted/30 p-4 rounded-2xl border border-border">
                <code className="text-xs font-mono break-all text-foreground/80">
                    box-shadow: {shadowString};
                </code>
                <Button onClick={handleCopy} variant="outline" size="sm" className="w-full mt-4 rounded-xl gap-2">
                    {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                    Copy CSS
                </Button>
            </div>
        </div>

        <div className="flex items-center justify-center bg-muted/20 rounded-3xl border border-dashed border-border min-h-[250px] lg:min-h-[300px]">
            <div 
                className="w-40 h-40 md:w-48 md:h-48 bg-card rounded-3xl border border-border flex items-center justify-center text-center p-6"
                style={{ boxShadow: shadowString }}
            >
                <span className="text-xs md:text-sm font-bold text-muted-foreground">Shadow Preview</span>
            </div>
        </div>
    </div>
  );
};

export default BoxShadowGenerator;
