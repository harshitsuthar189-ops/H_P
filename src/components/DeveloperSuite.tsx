import React from 'react';
import { Server, Code, Cpu, FileCode, Wind, Terminal as TerminalIcon } from 'lucide-react';

interface DeveloperSuiteProps {
  selectedFile: string;
  setSelectedFile: (file: any) => void;
  terminalInput: string;
  setTerminalInput: (val: string) => void;
  terminalHistory: string[];
  handleTerminalSubmit: (e: React.FormEvent) => void;
  terminalBottomRef: React.RefObject<HTMLDivElement | null>;
  IDE_FILES: Record<string, string>;
}

export const DeveloperSuite: React.FC<DeveloperSuiteProps> = ({
  selectedFile,
  setSelectedFile,
  terminalInput,
  setTerminalInput,
  terminalHistory,
  handleTerminalSubmit,
  terminalBottomRef,
  IDE_FILES
}) => {
  return (
    <div className="bg-[#111] border border-white/10 rounded-none overflow-hidden shadow-2xl glowing-card-cyan transition-all duration-300">
      
      {/* IDE Top Bar */}
      <div className="bg-[#080808] px-6 py-4 border-b border-white/5 flex justify-between items-center">
        <div className="flex items-center gap-3">
          {/* Traffic Light Dots */}
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/60 inline-block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60 inline-block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/60 inline-block"></span>
          </div>
          <span className="text-xs font-mono text-slate-400 ml-2 border-l border-white/5 pl-4 flex items-center gap-2">
            <Cpu size={12} className="text-[#00f2ff]" />
            <span className="tracking-wide uppercase text-[11px]">Harshit.N.Suthar_IDE — microservice_node</span>
          </span>
        </div>
        <div>
          <span className="text-[10px] font-mono bg-black text-[#00f2ff] px-3 py-1 border border-[#00f2ff]/30 rounded-none flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00f2ff] animate-pulse"></span>
            SYSTEM ONLINE
          </span>
        </div>
      </div>

      {/* IDE Layout: Sidebar + Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        
        {/* File Explorer (3 columns) */}
        <div className="lg:col-span-3 bg-[#0d0d0d] border-r border-white/5 p-4 space-y-4">
          <div>
            <h4 className="text-[9px] font-mono text-slate-500 font-bold uppercase tracking-widest mb-3">Workspace Files</h4>
            <div className="space-y-1">
              {Object.keys(IDE_FILES).map((filename) => {
                const fileIcons: Record<string, React.ReactNode> = {
                  'server.js': <Server size={13} className="text-yellow-500" />,
                  'main.js': <Code size={13} className="text-[#00f2ff]" />,
                  'style.css': <Wind size={13} className="text-[#adff2f]" />,
                  'index.html': <FileCode size={13} className="text-orange-500" />
                };

                const isSelected = selectedFile === filename;

                return (
                  <button
                    key={filename}
                    onClick={() => setSelectedFile(filename)}
                    className={`w-full text-left font-mono text-xs px-3 py-2.5 rounded-none flex items-center justify-between transition-all ${
                      isSelected
                        ? 'bg-[#181818] text-white border-l-2 border-[#00f2ff]'
                        : 'text-slate-400 hover:text-white hover:bg-[#121212]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {fileIcons[filename]}
                      {filename}
                    </span>
                    {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#00f2ff] shadow-[0_0_8px_#00f2ff]"></span>}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-white/5">
            <h4 className="text-[9px] font-mono text-slate-500 font-bold uppercase tracking-widest mb-3">Core Tech Engine</h4>
            <div className="space-y-1.5 text-[11px] font-mono">
              <div className="bg-black/60 p-2 border border-white/5 flex items-center justify-between">
                <span className="text-slate-500">RUNTIME:</span>
                <span className="text-yellow-500 font-bold">Node.js ES6</span>
              </div>
              <div className="bg-black/60 p-2 border border-white/5 flex items-center justify-between">
                <span className="text-slate-500">FRAMEWORK:</span>
                <span className="text-[#00f2ff] font-bold">React + Vite</span>
              </div>
              <div className="bg-black/60 p-2 border border-white/5 flex items-center justify-between">
                <span className="text-slate-500">INDICATORS:</span>
                <span className="text-[#adff2f] font-bold">Systematic API</span>
              </div>
            </div>
          </div>
        </div>

        {/* Code Editor Viewport (9 columns) */}
        <div className="lg:col-span-9 flex flex-col bg-black">
          
          {/* Filename Header bar */}
          <div className="bg-[#0e0e0e] px-6 py-2.5 border-b border-white/5 flex justify-between items-center font-mono text-[10px] text-slate-500 uppercase tracking-wider">
            <span>{selectedFile} — Edited Real Time</span>
            <span>UTF-8 / LF / JavaScript</span>
          </div>

          {/* Code viewport block */}
          <div className="p-6 overflow-x-auto font-mono text-xs leading-relaxed max-h-[420px] overflow-y-auto bg-black/40 scanline-effect min-h-[350px]">
            <pre className="text-slate-300">
              <code>
                {IDE_FILES[selectedFile].split('\n').map((line, idx) => (
                  <div key={idx} className="table-row hover:bg-white/5 px-4">
                    <span className="table-cell text-slate-600 pr-6 text-right select-none text-[10px] w-8 font-mono">
                      {idx + 1}
                    </span>
                    <span className="table-cell whitespace-pre">{line}</span>
                  </div>
                ))}
              </code>
            </pre>
          </div>
        </div>

      </div>

      {/* Terminal Area */}
      <div className="border-t border-white/5 bg-[#080808] p-6">
        <div className="flex items-center gap-2 mb-3 text-[#00f2ff] font-mono text-xs">
          <TerminalIcon size={14} />
          <span className="font-bold">harshit@suthar-os-terminal: ~</span>
          <span className="text-slate-500 font-normal hidden sm:inline">(Interactive shell. Type &quot;help&quot;, &quot;skills&quot;, &quot;projects&quot; or &quot;contact&quot;)</span>
        </div>

        <div className="bg-black rounded-none p-4 border border-white/5 font-mono text-xs text-slate-300 space-y-1.5 h-[180px] overflow-y-auto">
          {terminalHistory.map((line, idx) => (
            <div key={idx} className="whitespace-pre-wrap">
              {line}
            </div>
          ))}
          <div ref={terminalBottomRef}></div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleTerminalSubmit} className="mt-3 flex gap-2">
          <span className="font-mono text-[#00f2ff] text-xs flex items-center pl-2">harshit$</span>
          <input
            type="text"
            value={terminalInput}
            onChange={(e) => setTerminalInput(e.target.value)}
            placeholder="Enter command (e.g. sysinfo, skills, contact, clear)..."
            className="flex-1 bg-black border border-white/5 px-4 py-2.5 font-mono text-xs text-white placeholder-slate-700 focus:outline-none focus:border-[#00f2ff]/40 rounded-none"
          />
          <button
            type="submit"
            className="px-6 py-2.5 bg-[#00f2ff] hover:bg-[#00f2ff]/80 active:scale-[0.98] text-black font-display font-black tracking-widest text-xs uppercase transition-all rounded-none"
          >
            RUN
          </button>
        </form>
      </div>

    </div>
  );
};
