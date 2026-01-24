"use client";

import { useState, useEffect, useCallback } from "react";
import { Copy, Check, RefreshCw } from "lucide-react";
import { Button } from "../ui/button";

const UuidGenerator = () => {
  const [ids, setIds] = useState<string[]>([]);
  const [count, setCount] = useState(5);
  const [copied, setCopied] = useState<number | null>(null);

  const generateUuid = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  };

  const generateMultiple = useCallback(() => {
    const newIds = Array.from({ length: count }, () => generateUuid());
    setIds(newIds);
  }, [count]);

  useEffect(() => {
    generateMultiple();
  }, [generateMultiple]);

  const handleCopy = (id: string, index: number) => {
    navigator.clipboard.writeText(id);
    setCopied(index);
    setTimeout(() => setCopied(null), 1500);
  };

  const copyAll = () => {
    navigator.clipboard.writeText(ids.join("\n"));
    setCopied(-1);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-muted/30 p-4 rounded-2xl border border-border">
        <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">Amount:</span>
            <input 
                type="number" min="1" max="20" value={count} 
                onChange={(e) => setCount(Math.min(20, Math.max(1, parseInt(e.target.value) || 1)))} 
                className="w-16 bg-background border border-border rounded-lg px-2 py-1 outline-none focus:border-primary"
            />
        </div>
        <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={copyAll} className="rounded-xl gap-2">
                {copied === -1 ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                Copy All
            </Button>
            <Button size="sm" onClick={generateMultiple} className="rounded-xl gap-2">
                <RefreshCw className="w-4 h-4" />
                Regenerate
            </Button>
        </div>
      </div>

      <div className="space-y-2">
        {ids.map((id, idx) => (
            <div 
                key={idx} 
                className="group flex items-center justify-between bg-card border border-border rounded-xl p-3 hover:border-primary/40 transition-all hover:shadow-md"
            >
                <div className="flex items-center gap-3 min-w-0">
                    <span className="text-[10px] font-bold text-muted-foreground bg-muted w-6 h-6 rounded flex items-center justify-center shrink-0">
                        {idx + 1}
                    </span>
                    <span className="font-mono text-sm truncate">{id}</span>
                </div>
                <Button 
                    variant="ghost" size="icon" onClick={() => handleCopy(id, idx)} 
                    className="shrink-0 hover:bg-primary/10 hover:text-primary transition-colors"
                >
                    {copied === idx ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 opacity-40 group-hover:opacity-100" />}
                </Button>
            </div>
        ))}
      </div>
    </div>
  );
};

export default UuidGenerator;
