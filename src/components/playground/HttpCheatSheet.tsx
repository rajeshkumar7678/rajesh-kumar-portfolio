"use client";

import { useState } from "react";
import { Search, Info, HelpCircle, CheckCircle2, AlertTriangle, AlertCircle, ShieldAlert } from "lucide-react";

const HttpCheatSheet = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const statusCodes = [
    { code: 200, title: "OK", type: "Success", desc: "The request has succeeded.", useCase: "Standard GET success response.", icon: CheckCircle2, color: "text-green-500", bg: "bg-green-500/10" },
    { code: 201, title: "Created", type: "Success", desc: "The request has been fulfilled and has resulted in one or more new resources being created.", useCase: "POST request creates a new user.", icon: CheckCircle2, color: "text-green-500", bg: "bg-green-500/10" },
    { code: 204, title: "No Content", type: "Success", desc: "The server successfully processed the request and is not returning any content.", useCase: "DELETE request success.", icon: CheckCircle2, color: "text-green-500", bg: "bg-green-500/10" },
    { code: 400, title: "Bad Request", type: "Client Error", desc: "The server cannot or will not process the request due to something that is perceived to be a client error.", useCase: "Malformed JSON or missing fields.", icon: AlertTriangle, color: "text-yellow-500", bg: "bg-yellow-500/10" },
    { code: 401, title: "Unauthorized", type: "Client Error", desc: "The request has not been applied because it lacks valid authentication credentials for the target resource.", useCase: "Missing or invalid access token.", icon: ShieldAlert, color: "text-yellow-600", bg: "bg-yellow-600/10" },
    { code: 403, title: "Forbidden", type: "Client Error", desc: "The server understood the request but refuses to authorize it.", useCase: "User doesn't have required permissions.", icon: ShieldAlert, color: "text-yellow-700", bg: "bg-yellow-700/10" },
    { code: 404, title: "Not Found", type: "Client Error", desc: "The server can not find the requested resource.", useCase: "Route doesn't exist.", icon: HelpCircle, color: "text-orange-500", bg: "bg-orange-500/10" },
    { code: 500, title: "Internal Server Error", type: "Server Error", desc: "The server encountered an unexpected condition that prevented it from fulfilling the request.", useCase: "Unhandled exception in backend.", icon: AlertCircle, color: "text-red-500", bg: "bg-red-500/10" },
    { code: 502, title: "Bad Gateway", type: "Server Error", desc: "The server, while acting as a gateway or proxy, received an invalid response from the upstream server.", useCase: "Backend is down or crashing.", icon: AlertCircle, color: "text-red-600", bg: "bg-red-600/10" },
    { code: 503, title: "Service Unavailable", type: "Server Error", desc: "The server is currently unable to handle the request due to a temporary overload or scheduled maintenance.", useCase: "Backend maintenance.", icon: AlertCircle, color: "text-red-700", bg: "bg-red-700/10" },
  ];

  const filtered = statusCodes.filter(item => 
    item.code.toString().includes(searchTerm) || 
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="relative group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
        <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search status code or name... (e.g. 404, Unauthorized)"
            className="w-full bg-background border border-border rounded-2xl pl-12 pr-4 py-4 outline-none focus:border-primary transition-all font-medium"
        />
      </div>

      <div className="grid gap-4">
        {filtered.map((item) => {
            const Icon = item.icon;
            return (
                <div key={item.code} className="group relative bg-card border border-border rounded-2xl p-4 md:p-6 hover:border-primary/30 transition-all hover:shadow-lg">
                    <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
                        <div className={`w-14 h-14 md:w-16 md:h-16 ${item.bg} ${item.color} rounded-2xl flex flex-col items-center justify-center shrink-0`}>
                            <span className="text-lg md:text-xl font-bold leading-none">{item.code}</span>
                            <Icon className="w-3 h-3 md:w-4 md:h-4 mt-1" />
                        </div>
                        <div className="flex-1 space-y-1">
                            <div className="flex items-center gap-2">
                                <h4 className="text-base md:text-lg font-bold text-foreground">{item.title}</h4>
                                <span className={`text-[10px] font-bold uppercase tracking-widest ${item.color} opacity-80`}>{item.type}</span>
                            </div>
                            <p className="text-xs md:text-sm text-muted-foreground leading-relaxed italic">&quot;{item.desc}&quot;</p>
                        </div>
                        <div className="p-3 md:p-4 bg-muted/30 rounded-xl">
                            <h5 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1 flex items-center gap-1">
                                <Info className="w-3 h-3" />
                                Use Case
                            </h5>
                            <p className="text-[11px] font-medium text-foreground/80">{item.useCase}</p>
                        </div>
                    </div>
                </div>
            );
        })}
      </div>
    </div>
  );
};

export default HttpCheatSheet;
