"use client";

import { useState } from "react";
import { Send, Globe, Database, Settings2, CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { Button } from "../ui/button";

const ApiTester = () => {
  const [url, setUrl] = useState("https://jsonplaceholder.typicode.com/posts/1");
  const [method, setMethod] = useState("GET");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<any>(null);
  const [status, setStatus] = useState<number | null>(null);

  const handleSend = async () => {
    setLoading(true);
    setResponse(null);
    setStatus(null);
    try {
      const res = await fetch(url, { method });
      setStatus(res.status);
      const data = await res.json();
      setResponse(data);
    } catch (e: any) {
      setResponse({ error: e.message });
      setStatus(0);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-3">
        <select 
            value={method} 
            onChange={(e) => setMethod(e.target.value)}
            className="sm:w-32 bg-muted/50 border border-border rounded-xl px-4 py-3 font-bold text-primary outline-none focus:border-primary transition-colors appearance-none cursor-pointer"
        >
            <option>GET</option>
            <option>POST</option>
            <option>PUT</option>
            <option>DELETE</option>
        </select>
        <div className="flex-1 relative group">
            <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <input 
                type="text" 
                value={url} 
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://api.example.com/data"
                className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-3 outline-none focus:border-primary transition-colors font-mono text-sm"
            />
        </div>
        <Button onClick={handleSend} disabled={loading} className="rounded-xl h-auto py-3 gap-2 px-6">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            Send
        </Button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Request Details Placeholder (Simple version) */}
        <div className="bg-muted/20 border border-border border-dashed rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-3">
            <Settings2 className="w-8 h-8 text-muted-foreground opacity-30" />
            <div>
                <p className="font-bold text-sm text-foreground/60">Headers & Body</p>
                <p className="text-xs text-muted-foreground">Standard Content-Type: application/json is used by default in this preview.</p>
            </div>
        </div>

        {/* Response Area */}
        <div className="bg-background border border-border rounded-2xl flex flex-col overflow-hidden min-h-[300px]">
            <div className="bg-muted/30 border-b border-border p-3 md:p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Database className="w-3.5 h-3.5 md:w-4 md:h-4 text-primary" />
                    <span className="text-[11px] md:text-sm font-bold text-foreground">Response</span>
                </div>
                {status !== null && (
                    <div className={`flex items-center gap-1 px-2 md:px-3 py-1 rounded-full text-[9px] md:text-[10px] font-bold uppercase ${status >= 200 && status < 300 ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                        {status >= 200 && status < 300 ? <CheckCircle2 className="w-2.5 h-2.5 md:w-3 md:h-3" /> : <XCircle className="w-2.5 h-2.5 md:w-3 md:h-3" />}
                        Status: {status}
                    </div>
                )}
            </div>
            <div className="flex-1 p-4 md:p-6 overflow-auto max-h-[400px]">
                {loading ? (
                    <div className="h-full flex flex-col items-center justify-center text-muted-foreground gap-3">
                        <Loader2 className="w-6 h-6 md:w-8 md:h-8 animate-spin text-primary" />
                        <p className="text-xs md:text-sm font-medium animate-pulse">Fetching data...</p>
                    </div>
                ) : response ? (
                    <pre className="font-mono text-[10px] md:text-[11px] text-foreground/80 leading-relaxed whitespace-pre-wrap break-all">
                        {JSON.stringify(response, null, 2)}
                    </pre>
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-muted-foreground opacity-40 text-center">
                        <Globe className="w-10 h-10 md:w-12 md:h-12 mb-4" />
                        <p className="text-xs md:text-sm">Click SEND to see the API response</p>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default ApiTester;
