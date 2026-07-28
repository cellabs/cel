"use client";

import React, { useState } from "react";
import { Terminal as TerminalIcon, Copy, Check, Play, CornerDownLeft } from "lucide-react";

export default function Terminal({
  title = "terminal",
  code,
  language = "bash",
  allowRun = true,
  onRun,
  className = "",
  interactive = false,
}) {
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState([
    { type: "output", text: "CyberForge Interactive Lab Terminal v2.4 [Target IP: 10.10.10.14]" },
    { type: "output", text: "Type 'help' to see available commands or run nmap scan.\n" },
  ]);
  const [inputVal, setInputVal] = useState("");

  const handleCopy = () => {
    if (code) {
      navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleCommandSubmit = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const cmd = inputVal.trim();
    const newHistory = [...history, { type: "input", text: `$ ${cmd}` }];

    const lower = cmd.toLowerCase();
    let responseText = "";

    if (lower === "help") {
      responseText = `Available Commands:
  nmap -sV 10.10.10.14    - Scan target host services
  gobuster dir            - Directory brute-force scan
  cat /etc/passwd         - Inspect system users
  cat /root/flag.txt      - Read target root flag
  whoami                  - Display current effective user
  clear                   - Clear terminal screen`;
    } else if (lower.includes("nmap")) {
      responseText = `Starting Nmap 7.94 ( https://nmap.org ) at 2026-07-28 01:15 UTC
Nmap scan report for target.cyberforge.local (10.10.10.14)
Host is up (0.024s latency).
PORT     STATE SERVICE VERSION
22/tcp   open  ssh     OpenSSH 8.9p1 Ubuntu
80/tcp   open  http    Apache httpd 2.4.52 ((Ubuntu))
3306/tcp open  mysql   MySQL 8.0.32
Service Info: OS: Linux; CPE: cpe:/o:linux:linux_kernel

Service detection performed. Please report any incorrect results.`;
    } else if (lower.includes("gobuster")) {
      responseText = `===============================================================
Gobuster v3.6 - Directory Brute Forcing
===============================================================
[+] Url:                     http://10.10.10.14/
[+] Threads:                 10
===============================================================
/images               (Status: 301) [Size: 312]
/admin                (Status: 200) [Size: 4521]  <-- INTERESTING!
/uploads              (Status: 301) [Size: 315]
/api                  (Status: 200) [Size: 120]
===============================================================`;
    } else if (lower.includes("whoami")) {
      responseText = "www-data (Target: 10.10.10.14)";
    } else if (lower === "cat /etc/passwd") {
      responseText = `root:x:0:0:root:/root:/bin/bash
daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin
www-data:x:33:33:www-data:/var/www:/bin/bash
alex:x:1000:1000:Alex Mercer:/home/alex:/bin/bash`;
    } else if (lower === "cat /root/flag.txt" || lower.includes("flag.txt")) {
      responseText = "🎉 FLAG CAPTURED: CYBERFORGE{p3n_t3st_m4st3r_2026_x89}";
    } else if (lower === "clear") {
      setHistory([]);
      setInputVal("");
      return;
    } else {
      responseText = `bash: command not found: ${cmd}. Type 'help' for available commands.`;
    }

    newHistory.push({ type: "output", text: responseText });
    setHistory(newHistory);
    setInputVal("");
  };

  return (
    <div
      className={`rounded-xl border border-slate-800 bg-[#0d1117] overflow-hidden shadow-xl transition-all ${className}`}
    >
      {/* Top Header Bar */}
      <div className="flex items-center justify-between bg-[#161b22] px-4 py-2.5 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="flex space-x-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
          </div>
          <div className="flex items-center space-x-2 text-xs font-mono text-slate-400 border-l border-slate-700/60 pl-3">
            <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
            <span>{title}</span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-[11px] font-mono text-slate-500 uppercase px-2 py-0.5 rounded bg-slate-800/80">
            {language}
          </span>

          {code && (
            <button
              onClick={handleCopy}
              className="flex items-center space-x-1 text-xs text-slate-400 hover:text-cyan-400 bg-slate-800/80 hover:bg-slate-800 px-2.5 py-1 rounded border border-slate-700/50 transition-colors"
              title="Copy code"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          )}

          {allowRun && onRun && (
            <button
              onClick={onRun}
              className="flex items-center space-x-1 text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 px-2.5 py-1 rounded transition-colors shadow-[0_0_10px_rgba(0,240,255,0.2)]"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>Run in Lab</span>
            </button>
          )}
        </div>
      </div>

      {/* Terminal Body */}
      <div className="p-4 font-mono text-xs md:text-sm text-slate-300 overflow-x-auto leading-relaxed max-h-[400px]">
        {!interactive && code && (
          <pre className="whitespace-pre-wrap font-mono">
            <code>{code}</code>
          </pre>
        )}

        {interactive && (
          <div className="space-y-2">
            {history.map((item, index) => (
              <div key={index}>
                {item.type === "input" ? (
                  <div className="text-cyan-400 font-semibold">{item.text}</div>
                ) : (
                  <div className="text-slate-300 whitespace-pre-wrap">{item.text}</div>
                )}
              </div>
            ))}

            <form onSubmit={handleCommandSubmit} className="flex items-center mt-3 pt-2 border-t border-slate-800">
              <span className="text-cyan-400 font-bold mr-2">$</span>
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="type command (e.g. nmap -sV 10.10.10.14)..."
                className="flex-1 bg-transparent text-cyan-300 font-mono outline-none focus:ring-0 text-xs md:text-sm"
                autoFocus
              />
              <button type="submit" className="text-slate-500 hover:text-cyan-400 p-1">
                <CornerDownLeft className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
