"use client";
import React, { useState, useEffect, useRef } from 'react';

export default function Home() {
  const [booting, setBooting] = useState(true);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'info', text: 'System: ShadowwOS v1.0.2 ready.' },
    { type: 'info', text: 'Type "help" to see available commands.' }
  ]);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  useEffect(() => {
    const handleKeyPress = () => {
      if (booting) setBooting(false);
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [booting]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.toLowerCase().trim();
    let newHistory = [...history, { type: 'cmd', text: `➜ ~ ${input}` }];

    if (cmd === 'help') {
      newHistory.push({ type: 'info', text: 'Available commands: help, whoami, projects, friends, clear, exit' });
    } else if (cmd === 'whoami') {
      newHistory.push({ type: 'info', text: 'User: ShadowwHex' });
      newHistory.push({ type: 'info', text: 'Age: 16' });
      newHistory.push({ type: 'info', text: 'Role: Roblox Studio Builder, Python Developer' });
      newHistory.push({ type: 'info', text: 'Skills: Lua (Roblox), Python, Web Dev' });
    } else if (cmd === 'projects') {
      newHistory.push({ type: 'info', text: '--- ACTIVE PROJECTS ---' });
      newHistory.push({ type: 'info', text: '> BORDEAUX RP - Professional Roblox Roleplay Experience' });
      newHistory.push({ type: 'info', text: '> ERA - Advanced System' });
      newHistory.push({ type: 'info', text: '> HEX TOOLS - Development Utilities' });
    } else if (cmd === 'friends') {
      newHistory.push({ type: 'info', text: 'Trusted connections: Skand, Ans' });
    } else if (cmd === 'clear') {
      newHistory = [];
    } else if (cmd === 'exit') {
      setBooting(true);
      return;
    } else if (cmd !== '') {
      newHistory.push({ type: 'error', text: `Command not found: ${cmd}. Type "help" for assistance.` });
    }

    setHistory(newHistory);
    setInput('');
  };

  if (booting) {
    return (
      <div style={{ backgroundColor: '#02040a', color: '#00d0ff', height: '100vh', width: '100vw', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', fontFamily: 'monospace', position: 'fixed', top: 0, left: 0 }}>
        <div style={{ display: 'flex', gap: '60px', alignItems: 'center' }}>
          
          <pre style={{ fontSize: '11px', lineHeight: '1.1', color: '#0088ff', textShadow: '0 0 10px rgba(0, 136, 255, 0.4)' }}>
{`
⠀⠀⠀⠀⢀⡠⠤⠔⢲⢶⡖⠒⠤⢄⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⣠⡚⠁⢀⠀⠀⢄⢻⣿⠀⠀⠀⡙⣷⢤⡀⠀⠀⠀⠀⠀⠀
⠀⡜⢱⣇⠀⣧⢣⡀⠀⡀⢻⡇⠀⡄⢰⣿⣷⡌⣢⡀⠀⠀⠀⠀
⠸⡇⡎⡿⣆⠹⣷⡹⣄⠙⣽⣿⢸⣧⣼⣿⣿⣿⣶⣼⣆⠀⠀⠀
⣷⡇⣷⡇⢹⢳⡽⣿⡽⣷⡜⣿⣾⢸⣿⣿⣿⣿⣿⣿⣿⣷⣄⠀
⣿⡇⡿⣿⠀⠣⠹⣾⣿⣮⠿⣞⣿⢸⣿⣛⢿⣿⡟⠯⠉⠙⠛⠓
⣿⣇⣷⠙⡇⠀⠁⠀⠉⣽⣷⣾⢿⢸⣿⠀⢸⣿⢿⠀⠀⠀⠀⠀
⡟⢿⣿⣷⣾⣆⠀⠀⠘⠘⠿⠛⢸⣼⣿⢖⣼⣿⠘⡆⠀⠀⠀⠀
⠃⢸⣿⣿⡘⠋⠀⠀⠀⠀⠀⠀⣸⣿⣿⣿⣿⣿⡆⠇⠀⠀⠀⠀
⠀⢸⡿⣿⣇⠀⠈⠀⠤⠀⠀⢀⣿⣿⣿⣿⣿⣿⣧⢸⠀⠀⠀⠀
⠀⠈⡇⣿⣿⣷⣤⣀⠀⣀⠔⠋⣿⣿⣿⣿⣿⡟⣿⡞⡄⠀⠀⠀
⠀⠀⢿⢸⣿⣿⣿⣿⣿⡇⠀⢠⣿⡏⢿⣿⣿⡇⢸⣇⠇⠀⠀⠀
⠀⠀⢸⡏⣿⣿⣿⠟⠋⣀⠠⣾⣿⠡⠀⢉⢟⠷⢼⣿⣿⠀⠀⠀
⠀⠀⠈⣷⡏⡱⠁⠀⠊⠀⠀⣿⣏⣀⡠⢣⠃⠀⠀⢹⣿⡄⠀⠀
⠀⠀⠘⢼⣿⠀⢠⣤⣀⠉⣹⡿⠀⠁⠀⡸⠀⠀⠀⠈⣿⡇⠀⠀
`}
          </pre>

          <div style={{ fontSize: '13px', lineHeight: '2', color: '#00d0ff' }}>
            <p>SYSTEM      : ShadowwOS (16-bit-arch)</p>
            <p>USER        : ShadowwHex (Age: 16)</p>
            <p>CORE        : Builder_Module_Initialized</p>
            <p>COMPILER    : Python 3.10 / Lua-U</p>
            <p>PROJECTS    : Bordeaux_RP, ERA, Hex_Tools</p>
            <p>FRIENDS     : Skand, Ans</p>
            <p>STATUS      : <span style={{color: '#00ff88'}}>READY_TO_BUILD</span></p>
          </div>
        </div>

        <div style={{ position: 'absolute', bottom: '60px', animation: 'blink 1.5s infinite', letterSpacing: '2px', color: '#0088ff' }}>
          PRESS ANY KEY TO INTERFACE WITH SHADOWW_OS
        </div>

        <style jsx global>{`
          @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
          body { margin: 0; overflow: hidden; background: #010205; }
        `}</style>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#010205', color: '#00d0ff', height: '100vh', padding: '30px', fontFamily: 'monospace', overflowY: 'auto' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ marginBottom: '20px', color: '#0066ff' }}>
          [ ShadowwOS Virtual Terminal - Build: 1555 ]<br />
          Current user: ShadowwHex (Python & Roblox Builder)<br />
          Type 'help' to begin.
        </div>
        
        {history.map((line, i) => (
          <div key={i} style={{ marginBottom: '5px', color: line.type === 'error' ? '#ff4444' : line.type === 'cmd' ? '#fff' : '#00d0ff' }}>
            {line.text}
          </div>
        ))}

        <form onSubmit={handleCommand} style={{ display: 'flex', marginTop: '10px' }}>
          <span style={{ color: '#00ff88', marginRight: '10px' }}>➜ ~</span>
          <input
            autoFocus
            style={{ backgroundColor: 'transparent', border: 'none', color: '#fff', outline: 'none', fontFamily: 'monospace', fontSize: '16px', width: '100%' }}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </form>
        <div ref={terminalEndRef} />
      </div>
    </div>
  );
}