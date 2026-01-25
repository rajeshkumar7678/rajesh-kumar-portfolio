"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "../ui/button";

const PxToRem = () => {
  const [px, setPx] = useState<string>("16");
  const [base, setBase] = useState<string>("16");
  const [copied, setCopied] = useState(false);

  const rem = parseFloat(px) / parseFloat(base) || 0;

  const handleCopy = () => {
    navigator.clipboard.writeText(`${rem}rem`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">Pixels (px)</label>
          <input
            type="number"
            value={px}
            onChange={(e) => setPx(e.target.value)}
            className="w-full bg-background border border-border rounded-xl px-4 py-3 outline-none focus:border-primary transition-colors"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">Base Size (px)</label>
          <input
            type="number"
            value={base}
            onChange={(e) => setBase(e.target.value)}
            className="w-full bg-background border border-border rounded-xl px-4 py-3 outline-none focus:border-primary transition-colors"
          />
        </div>
      </div>
      <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4 md:p-6 flex flex-col items-center justify-center text-center">
        <span className="text-xs md:text-sm text-primary font-bold uppercase tracking-wider mb-2">Result</span>
        <div className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          {rem % 1 === 0 ? rem : rem.toFixed(3)}rem
        </div>
        <Button onClick={handleCopy} variant="outline" className="rounded-full gap-2 transition-all">
          {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
          {copied ? "Copied!" : "Copy REM"}
        </Button>
      </div>
    </div>
  );
};

export default PxToRem;
