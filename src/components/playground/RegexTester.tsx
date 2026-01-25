"use client";

import { useState, useEffect } from "react";
import { Search, Info, AlertCircle } from "lucide-react";

const RegexTester = () => {
  const [regex, setRegex] = useState("([a-zA-Z0-9._-]+)@([a-zA-Z0-9._-]+)\\.([a-zA-Z]{2,5})");
  const [flags, setFlags] = useState("g");
  const [testString, setTestString] = useState("My email is hello@world.com and info@rajeshkumar.dev");
  const [matches, setMatches] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!regex) {
        setMatches([]);
        setError(null);
        return;
    }
    try {
      const re = new RegExp(regex, flags);
      const m = Array.from(testString.matchAll(re));
      setMatches(m);
      setError(null);
    } catch (e: any) {
      setError(e.message);
      setMatches([]);
    }
  }, [regex, flags, testString]);

  return (
    <div className="space-y-8">
      <div className="grid gap-6">
        <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 space-y-2">
                <label className="text-sm font-medium text-muted-foreground ml-1">Pattern</label>
                <div className="relative group">
                    <div className="absolute inset-y-0 left-3 md:left-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
                        <span className="font-mono text-base md:text-lg">/</span>
                    </div>
                    <input 
                        type="text" 
                        value={regex} 
                        onChange={(e) => setRegex(e.target.value)}
                        placeholder="your-regex-here"
                        className="w-full bg-background border border-border rounded-xl pl-7 md:pl-8 pr-10 md:pr-12 py-2.5 md:py-3 font-mono text-xs md:text-sm outline-none focus:border-primary transition-colors"
                    />
                    <div className="absolute inset-y-0 right-3 md:right-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
                        <span className="font-mono text-base md:text-lg">/</span>
                    </div>
                </div>
            </div>
            <div className="sm:w-32 space-y-2">
                <label className="text-sm font-medium text-muted-foreground ml-1">Flags</label>
                <input 
                    type="text" 
                    value={flags} 
                    onChange={(e) => setFlags(e.target.value)}
                    placeholder="gim"
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 font-mono text-sm outline-none focus:border-primary transition-colors"
                />
            </div>
        </div>

        <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground ml-1">Test String</label>
            <textarea 
                value={testString} 
                onChange={(e) => setTestString(e.target.value)}
                placeholder="String to test against..."
                className="w-full min-h-[150px] bg-background border border-border rounded-2xl p-6 font-mono text-sm outline-none focus:border-primary transition-colors resize-none"
            />
        </div>
      </div>

      {error ? (
        <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-2xl flex items-start gap-3">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <div className="text-sm">
                <p className="font-bold mb-1">Invalid Regular Expression</p>
                <p className="opacity-80">{error}</p>
            </div>
        </div>
      ) : (
        <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-2">
                <div className="flex items-center gap-2">
                    <Search className="w-4 h-4 text-primary" />
                    <h4 className="font-bold text-foreground">Matches ({matches.length})</h4>
                </div>
                <div className="flex gap-2">
                    {flags.split('').map(f => (
                        <span key={f} className="text-[10px] bg-primary/10 text-primary font-bold px-2 py-0.5 rounded-full uppercase">{f}</span>
                    ))}
                </div>
            </div>

            <div className="grid gap-3">
                {matches.length > 0 ? (
                    matches.slice(0, 10).map((m, idx) => (
                        <div key={idx} className="bg-muted/30 border border-border rounded-xl p-4 space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Match {idx + 1}</span>
                                <span className="text-[10px] font-mono text-muted-foreground bg-background px-2 py-0.5 rounded border border-border">index: {m.index}</span>
                            </div>
                            <p className="font-mono text-sm break-all">
                                <span className="bg-primary/20 text-primary px-1 rounded">{m[0]}</span>
                            </p>
                            {m.length > 1 && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                                    {Array.from(m).slice(1).map((group: any, gIdx) => (
                                        group && (
                                            <div key={gIdx} className="flex items-center gap-2 bg-background border border-border rounded-lg px-2 py-1">
                                                <span className="text-[10px] font-bold text-muted-foreground">gr {gIdx + 1}:</span>
                                                <span className="font-mono text-[11px] truncate">{group}</span>
                                            </div>
                                        )
                                    ))}
                                </div>
                            )}
                        </div>
                    ))
                ) : (
                    <div className="text-center py-8 text-muted-foreground">
                        <Info className="w-8 h-8 mx-auto mb-2 opacity-20" />
                        <p className="text-sm">No matches found in the test string.</p>
                    </div>
                )}
                {matches.length > 10 && (
                    <p className="text-center text-xs text-muted-foreground opacity-60 italic">...and {matches.length - 10} more matches</p>
                )}
            </div>
        </div>
      )}
    </div>
  );
};

export default RegexTester;
