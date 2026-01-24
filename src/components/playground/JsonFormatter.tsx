"use client";

import { useState } from "react";
import { Copy, Check, Braces, FileWarning } from "lucide-react";
import { Button } from "../ui/button";

const JsonFormatter = () => {
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const formatJson = (pretty: boolean) => {
    if (!input.trim()) return;
    try {
      const parsed = JSON.parse(input);
      const formatted = pretty 
        ? JSON.stringify(parsed, null, 2) 
        : JSON.stringify(parsed);
      setInput(formatted);
      setError(null);
    } catch (e: any) {
      setError(e.message);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(input);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="relative">
        <textarea
            value={input}
            onChange={(e) => {
                setInput(e.target.value);
                if (error) setError(null);
            }}
            placeholder='Paste your JSON here... e.g. {"name": "Rajesh", "role": "Dev"}'
            className="w-full min-h-[300px] bg-background border border-border rounded-2xl p-6 font-mono text-sm outline-none focus:border-primary transition-colors resize-none"
        />
        {error && (
            <div className="absolute bottom-4 left-4 right-4 bg-red-500/10 border border-red-500/20 text-red-500 p-3 rounded-xl flex items-center gap-2 text-xs">
                <FileWarning className="w-4 h-4 shrink-0" />
                {error}
            </div>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        <Button onClick={() => formatJson(true)} className="rounded-xl gap-2">
            <Braces className="w-4 h-4" />
            Beautify
        </Button>
        <Button variant="outline" onClick={() => formatJson(false)} className="rounded-xl">
            Minify
        </Button>
        <Button variant="outline" onClick={handleCopy} disabled={!input || !!error} className="rounded-xl gap-2 ml-auto">
            {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            Copy
        </Button>
        <Button variant="ghost" onClick={() => setInput("")} className="rounded-xl text-muted-foreground">
            Clear
        </Button>
      </div>
    </div>
  );
};

export default JsonFormatter;
