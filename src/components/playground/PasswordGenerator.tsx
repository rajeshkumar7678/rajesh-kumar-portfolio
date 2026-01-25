"use client";

import { useState, useCallback, useEffect } from "react";
import { RefreshCw, Copy, Check } from "lucide-react";
import { Button } from "../ui/button";

const PasswordGenerator = () => {
  const [length, setLength] = useState(12);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const generatePassword = useCallback(() => {
    const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" + 
                    (includeNumbers ? "0123456789" : "") + 
                    (includeSymbols ? "!@#$%^&*()_+-=[]{}|;:,.<>?" : "");
    let retVal = "";
    for (let i = 0; i < length; ++i) {
      retVal += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    setPassword(retVal);
  }, [length, includeNumbers, includeSymbols]);

  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  const handleCopy = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Password strength calculation
  const getStrength = () => {
    let strength = 0;
    if (length > 12) strength += 25;
    if (length > 16) strength += 15;
    if (includeNumbers) strength += 20;
    if (includeSymbols) strength += 40;
    return Math.min(strength, 100);
  };

  const strength = getStrength();

  return (
    <div className="space-y-6">
      <div className="bg-background border border-border rounded-2xl p-3 md:p-4 flex items-center justify-between gap-2 md:gap-4">
        <span className="text-base md:text-lg font-mono text-foreground truncate">{password}</span>
        <div className="flex gap-1 md:gap-2 shrink-0">
          <Button size="icon" variant="ghost" className="w-8 h-8 md:w-10 md:h-10" onClick={generatePassword}>
            <RefreshCw className="w-4 h-4" />
          </Button>
          <Button size="icon" variant="ghost" className="w-8 h-8 md:w-10 md:h-10" onClick={handleCopy}>
            {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
          </Button>
        </div>
      </div>
      
      <div className="space-y-6">
        {/* Strength Bar */}
        <div className="space-y-2">
            <div className="flex justify-between text-xs font-medium">
                <span className="text-muted-foreground uppercase tracking-wider">Strength</span>
                <span className={strength > 75 ? "text-green-500" : strength > 40 ? "text-yellow-500" : "text-red-500"}>
                    {strength > 75 ? "Strong" : strength > 40 ? "Medium" : "Weak"}
                </span>
            </div>
            <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                <div 
                    className={`h-full transition-all duration-500 ${strength > 75 ? "bg-green-500" : strength > 40 ? "bg-yellow-500" : "bg-red-500"}`}
                    style={{ width: `${strength}%` }}
                />
            </div>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between text-sm font-medium">
            <span className="text-muted-foreground">Length: {length}</span>
          </div>
          <input 
            type="range" min="8" max="32" value={length} 
            onChange={(e) => setLength(parseInt(e.target.value))}
            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
          />
          
          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input 
                type="checkbox" checked={includeNumbers} 
                onChange={(e) => setIncludeNumbers(e.target.checked)}
                className="w-4 h-4 border-primary rounded"
              />
              <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">Numbers</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer group">
              <input 
                type="checkbox" checked={includeSymbols} 
                onChange={(e) => setIncludeSymbols(e.target.checked)}
                className="w-4 h-4 border-primary rounded"
              />
              <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">Symbols</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PasswordGenerator;
