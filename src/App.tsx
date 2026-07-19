import React, { useState, useEffect, useRef } from 'react';
import { 
  Server, 
  Code, 
  Cpu, 
  Wind, 
  TrendingUp, 
  Activity, 
  Layout, 
  Smartphone, 
  Zap, 
  Phone, 
  Mail, 
  Instagram, 
  Github, 
  ArrowUpRight, 
  Check, 
  Send, 
  ChevronRight, 
  X, 
  Briefcase,
  Layers
} from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, SKILLS, INITIAL_TICKERS } from './data';
import { MarketTicker, Trade } from './types';

// Import our modularized high-performance components
import { DeveloperSuite } from './components/DeveloperSuite';
import { TradingDeck } from './components/TradingDeck';

// Mock files content for the Developer IDE Suite
const IDE_FILES = {
  'server.js': `/**
 * @license SPDX-License-Identifier: MIT
 * @file server.js - Harshit's Trading Signal API Router
 * Built with Node.js & Express
 */
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Market metrics state analyzer
let recentSignals = [];

// API Endpoint to process technical analysis triggers
app.post('/api/signals/webhook', (req, res) => {
  const { symbol, timeframe, rsi, macd, action, price } = req.body;
  
  if (!symbol || !action || !price) {
    return res.status(400).json({ error: 'Invalid metrics packet' });
  }

  const signal = {
    id: \`sig_\${Date.now()}\`,
    symbol,
    timeframe: timeframe || '15m',
    indicators: { rsi, macd },
    action: action.toUpperCase(), // BUY or SELL
    price: parseFloat(price),
    timestamp: new Date().toISOString()
  };

  recentSignals.unshift(signal);
  if (recentSignals.length > 50) recentSignals.pop();

  console.log(\`[NODE-ALGO] New signal processed for \${symbol}: \${action} @ \${price}\`);
  res.status(201).json({ success: true, signal });
});

// Get latest quantified trading metrics
app.get('/api/signals/latest', (req, res) => {
  res.json({
    developer: 'Harshit N. Suthar',
    status: 'ACTIVE',
    signalCount: recentSignals.length,
    data: recentSignals.slice(0, 5)
  });
});

app.listen(PORT, () => {
  console.log(\`[SERVER] Harshit's Webhook Engine running on port \${PORT}\`);
});`,

  'main.js': `/**
 * @file main.js - High-Frequency Pricing WebSocket Client
 * Bridges Node.js signals to interactive clients
 */
class MarketSocketClient {
  constructor(endpoint) {
    this.endpoint = endpoint;
    this.socket = null;
    this.listeners = new Set();
    this.reconnectInterval = 3000;
  }

  connect() {
    console.log(\`[WEBSOCKET] Initiating pipeline stream to \${this.endpoint}\`);
    try {
      this.socket = new WebSocket(this.endpoint);
      
      this.socket.onopen = () => {
        console.log('[WEBSOCKET] Stream connection established safely.');
      };

      this.socket.onmessage = (event) => {
        const payload = JSON.parse(event.data);
        this.listeners.forEach(callback => callback(payload));
      };

      this.socket.onclose = () => {
        console.warn('[WEBSOCKET] Connection disconnected. Re-engaging...');
        setTimeout(() => this.connect(), this.reconnectInterval);
      };
    } catch (err) {
      console.error('[WEBSOCKET] Pipeline error:', err);
    }
  }

  onTick(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }
}

// Instantiate socket broker for high-speed charts
const liveTicker = new MarketSocketClient('wss://api.harshitsuthar.dev/prices');
export default liveTicker;`,

  'style.css': `/* CSS 3D perspectives for modern interactive layouts */
.portfolio-3d-deck {
  perspective: 1200px;
  transform-style: preserve-3d;
}

.isometric-card {
  transform: rotateX(20deg) rotateY(-15deg) rotateZ(5deg);
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: -10px 20px 40px rgba(0, 0, 0, 0.5);
}

.isometric-card:hover {
  transform: rotateX(5deg) rotateY(-5deg) rotateZ(0deg) translateZ(10px);
  box-shadow: -5px 10px 20px rgba(0, 0, 0, 0.3);
}

.neon-border-glow {
  border: 1px solid rgba(6, 182, 212, 0.4);
  box-shadow: 0 0 15px rgba(6, 182, 212, 0.15),
              inset 0 0 15px rgba(6, 182, 212, 0.05);
}`,

  'index.html': `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Harshit N. Suthar - Full Stack Dev & Trader</title>
  <link rel="stylesheet" href="style.css">
</head>
<body class="bg-slate-950 text-slate-100 font-sans antialiased">
  <div id="app">
    <!-- UI components render here -->
  </div>
  <script type="module" src="main.js"></script>
</body>
</html>`
};

export default function App() {
  // Navigation / Tab States
  const [activeTab, setActiveTab] = useState<'developer' | 'trading'>('developer');
  
  // Developer IDE State
  const [selectedFile, setSelectedFile] = useState<keyof typeof IDE_FILES>('server.js');
  
  // Bash Terminal state
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalHistory, setTerminalHistory] = useState<string[]>([
    'Welcome to Harshit N. Suthar System OS v1.0.4',
    'Type "help" to view list of available core console commands.',
    ''
  ]);
  const terminalBottomRef = useRef<HTMLDivElement>(null);

  // Trading States
  const [tickers, setTickers] = useState<MarketTicker[]>(INITIAL_TICKERS);
  const [selectedTicker, setSelectedTicker] = useState<MarketTicker>(INITIAL_TICKERS[0]);
  const [virtualBalance, setVirtualBalance] = useState<number>(10000.00);
  const [trades, setTrades] = useState<Trade[]>([]);
  const [positions, setPositions] = useState<{ [symbol: string]: { amount: number; avgEntryPrice: number } }>({});
  const [tradeAmount, setTradeAmount] = useState<string>('0.1');
  const [notification, setNotification] = useState<{ text: string; type: 'success' | 'error' | 'info' } | null>(null);

  // 3D Tilt Cards effect calculations
  const [tiltCoords, setTiltCoords] = useState<{ [key: string]: { x: number; y: number } }>({});

  // Contact form simulated logic
  const [contactMessage, setContactMessage] = useState({ name: '', email: '', message: '' });
  const [isSending, setIsSending] = useState(false);
  const [isSentSuccess, setIsSentSuccess] = useState(false);

  // Auto-update price tickers (simulation)
  useEffect(() => {
    const interval = setInterval(() => {
      setTickers(prevTickers => {
        const updated = prevTickers.map(ticker => {
          // Add a random small percentage drift (-1.2% to +1.5%)
          const drift = (Math.random() * 2.7 - 1.2) / 100;
          const currentPrice = ticker.price;
          const newPrice = Number((currentPrice * (1 + drift)).toFixed(ticker.category === 'forex' ? 4 : 2));
          const change = Number((newPrice - currentPrice).toFixed(ticker.category === 'forex' ? 5 : 2));
          const changePercent = Number(((change / currentPrice) * 100).toFixed(2));
          
          // Rotate history values
          const updatedHistory = [...ticker.history.slice(1), newPrice];

          return {
            ...ticker,
            price: newPrice,
            change: Number((ticker.change + change).toFixed(ticker.category === 'forex' ? 4 : 2)),
            changePercent: Number((ticker.changePercent + changePercent).toFixed(2)),
            history: updatedHistory
          };
        });

        // Also update the selected ticker with the latest price reference
        const currentSelected = updated.find(t => t.symbol === selectedTicker.symbol);
        if (currentSelected) {
          setSelectedTicker(currentSelected);
        }

        return updated;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [selectedTicker]);

  // Live calculation of open positions P&L based on simulated ticker price changes
  const calculateTotalPnL = () => {
    let openPnL = 0;
    Object.keys(positions).forEach(symbol => {
      const pos = positions[symbol];
      if (pos.amount > 0) {
        const currentTicker = tickers.find(t => t.symbol === symbol);
        if (currentTicker) {
          const valueDifference = currentTicker.price - pos.avgEntryPrice;
          openPnL += valueDifference * pos.amount;
        }
      }
    });
    return openPnL;
  };

  // Scroll terminal to bottom
  useEffect(() => {
    if (terminalBottomRef.current) {
      terminalBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalHistory]);

  // Handle Terminal input commands
  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = terminalInput.trim().toLowerCase();
    if (!cmd) return;

    let response: string[] = [];
    response.push(`$ ${terminalInput}`);

    switch (cmd) {
      case 'help':
        response.push(
          'Available commands:',
          '  about       - Get a quick bio of Harshit Suthar',
          '  skills      - Draw skills graphical matrix report',
          '  projects    - List active development portfolios',
          '  contact     - Print Harshit\'s encrypted direct reach routes',
          '  clear       - Wipe console buffer logs',
          '  trade       - Hot-wire terminal mode to the Trading Deck',
          '  sysinfo     - View system core hardware allocation metrics'
        );
        break;
      case 'about':
        response.push(
          `Candidate Name: ${PERSONAL_INFO.name}`,
          `Role Profile:   Full-Stack Web Architect & Systematic Trader`,
          `Location:       ${PERSONAL_INFO.location}`,
          'Bio:            Innovative builder specialized in writing robust',
          '                Node.js high-concurrency routers, modern visual UX,',
          '                and scripting custom pricing technical indicators.'
        );
        break;
      case 'skills':
        response.push('=== DETAILED SKILLS MATRIX ===');
        SKILLS.forEach(s => {
          const barLength = Math.round(s.proficiency / 10);
          const bar = '█'.repeat(barLength) + '░'.repeat(10 - barLength);
          response.push(`[${s.category.toUpperCase()}] ${s.name.padEnd(20)} ${bar} ${s.proficiency}%`);
        });
        break;
      case 'projects':
        response.push('=== ACTIVE PORTFOLIOS & BUILDS ===');
        PROJECTS.forEach((p, idx) => {
          response.push(
            `[${idx + 1}] ${p.title}`,
            `    Tech:   ${p.tech.join(', ')}`,
            `    Access: ${p.url}`
          );
        });
        break;
      case 'contact':
        response.push(
          '--- DIRECT CONTACT HANDLERS ---',
          `  - EMAIL:     ${PERSONAL_INFO.email}`,
          `  - HOTLINE:   +91 ${PERSONAL_INFO.phone}`,
          `  - INSTAGRAM: @${PERSONAL_INFO.instagram}`,
          `  - GITHUB:    github.com/${PERSONAL_INFO.github}`
        );
        break;
      case 'clear':
        setTerminalHistory([]);
        setTerminalInput('');
        return;
      case 'trade':
        setActiveTab('trading');
        response.push('Redirecting protocol to Trading simulator suite...');
        break;
      case 'sysinfo':
        response.push(
          '--- SYSTEM TELEMETRY STATE ---',
          '  CPU Core:  Intel Xeon Platinum (8 vCPUs @ 3.4GHz)',
          '  RAM:       16.00 GB ECC Memory allocated',
          '  VRAM:      NVIDIA Tesla T4 (Active Pipeline)',
          `  Port Node: Standard Nginx proxy on Port 3000`,
          '  Status:    Highly Responsive'
        );
        break;
      default:
        response.push(`Command not found: "${cmd}". Type "help" for a list of active commands.`);
    }

    setTerminalHistory(prev => [...prev, ...response, '']);
    setTerminalInput('');
  };

  // Trade simulation logic
  const handleExecuteTrade = (type: 'BUY' | 'SELL') => {
    const qty = parseFloat(tradeAmount);
    if (isNaN(qty) || qty <= 0) {
      triggerNotification('Please specify a valid trade position quantity.', 'error');
      return;
    }

    const price = selectedTicker.price;
    const totalCost = price * qty;

    if (type === 'BUY') {
      if (virtualBalance < totalCost) {
        triggerNotification('Insufficient buying power (virtual margin) for this trade.', 'error');
        return;
      }

      setVirtualBalance(prev => Number((prev - totalCost).toFixed(2)));

      setPositions(prev => {
        const existing = prev[selectedTicker.symbol] || { amount: 0, avgEntryPrice: 0 };
        const newAmount = existing.amount + qty;
        const newAvgPrice = ((existing.amount * existing.avgEntryPrice) + (qty * price)) / newAmount;
        return {
          ...prev,
          [selectedTicker.symbol]: {
            amount: Number(newAmount.toFixed(4)),
            avgEntryPrice: Number(newAvgPrice.toFixed(2))
          }
        };
      });

      const newTrade: Trade = {
        id: `tr_${Date.now()}`,
        symbol: selectedTicker.symbol,
        type: 'BUY',
        entryPrice: price,
        currentPrice: price,
        amount: qty,
        pnl: 0,
        pnlPercent: 0,
        timestamp: new Date().toLocaleTimeString()
      };
      setTrades(prev => [newTrade, ...prev]);
      triggerNotification(`Successfully bought ${qty} ${selectedTicker.symbol} at $${price}`, 'success');
    } else {
      const existing = positions[selectedTicker.symbol];
      if (!existing || existing.amount < qty) {
        triggerNotification('Insufficient owned contract quantity to sell.', 'error');
        return;
      }

      const revenue = price * qty;
      const profit = (price - existing.avgEntryPrice) * qty;

      setVirtualBalance(prev => Number((prev + revenue).toFixed(2)));

      setPositions(prev => {
        const currentPos = prev[selectedTicker.symbol];
        const remainingAmount = Number((currentPos.amount - qty).toFixed(4));
        const updated = { ...prev };
        if (remainingAmount <= 0) {
          delete updated[selectedTicker.symbol];
        } else {
          updated[selectedTicker.symbol] = {
            ...currentPos,
            amount: remainingAmount
          };
        }
        return updated;
      });

      const newTrade: Trade = {
        id: `tr_${Date.now()}`,
        symbol: selectedTicker.symbol,
        type: 'SELL',
        entryPrice: existing.avgEntryPrice,
        currentPrice: price,
        amount: qty,
        pnl: Number(profit.toFixed(2)),
        pnlPercent: Number(((profit / (existing.avgEntryPrice * qty)) * 100).toFixed(2)),
        timestamp: new Date().toLocaleTimeString()
      };
      setTrades(prev => [newTrade, ...prev]);
      triggerNotification(`Successfully sold ${qty} ${selectedTicker.symbol} at $${price}. PnL: $${profit.toFixed(2)}`, 'success');
    }
  };

  const triggerNotification = (text: string, type: 'success' | 'error' | 'info') => {
    setNotification({ text, type });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  const resetSimulator = () => {
    setVirtualBalance(10000.00);
    setPositions({});
    setTrades([]);
    triggerNotification('Trading simulator portfolio parameters reset safely.', 'info');
  };

  // Card perspective tilt handlers
  const handleMouseMove = (id: string, e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((rect.height / 2 - y) / (rect.height / 2)) * 12;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 12;

    setTiltCoords(prev => ({
      ...prev,
      [id]: { x: rotateX, y: rotateY }
    }));
  };

  const handleMouseLeave = (id: string) => {
    setTiltCoords(prev => ({
      ...prev,
      [id]: { x: 0, y: 0 }
    }));
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactMessage.name || !contactMessage.email || !contactMessage.message) {
      triggerNotification('Please fill in all details before sending.', 'error');
      return;
    }
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setIsSentSuccess(true);
      setContactMessage({ name: '', email: '', message: '' });
      triggerNotification('Message transmitted successfully! Harshit will get back to you shortly.', 'success');
      setTimeout(() => setIsSentSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 font-sans antialiased relative selection:bg-[#00f2ff] selection:text-[#0a0a0a] bg-dot-pattern">
      
      {/* Dynamic Background Overlay text for Artistic Flair Theme */}
      <div className="absolute top-36 left-0 right-0 text-center text-[11vw] font-black tracking-tighter uppercase text-white/[0.015] select-none pointer-events-none font-display italic leading-none z-0">
        {activeTab === 'developer' ? 'FULLSTACK DEV' : 'QUANT TRADER'}
      </div>

      {/* Global Notifications system */}
      {notification && (
        <div className={`fixed top-6 right-6 z-50 p-4 rounded-none flex items-center gap-3 shadow-2xl border backdrop-blur-md animate-bounce ${
          notification.type === 'success' 
            ? 'bg-black border-[#adff2f]/50 text-[#adff2f]' 
            : notification.type === 'error'
            ? 'bg-black border-red-500/50 text-red-400'
            : 'bg-black border-[#00f2ff]/50 text-[#00f2ff]'
        }`}>
          <div className="w-1.5 h-1.5 bg-current animate-ping" />
          <p className="text-xs font-mono font-bold tracking-wide uppercase">{notification.text}</p>
          <button onClick={() => setNotification(null)} className="ml-2 hover:opacity-80">
            <X size={14} />
          </button>
        </div>
      )}

      {/* Top Professional HUD Navigation Bar */}
      <nav className="border-b border-white/10 bg-[#0a0a0a]/95 backdrop-blur-md sticky top-0 z-40 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Logo and metadata info */}
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-none bg-white flex items-center justify-center font-display font-black text-[#0a0a0a] text-lg tracking-tight border border-white shadow-[3px_3px_0px_rgba(0,242,255,1)]">
              HN
            </div>
            <div>
              <span className="uppercase tracking-[0.3em] text-[9px] text-[#00f2ff]/80 font-mono block mb-0.5 font-bold">PORTFOLIO V2.4</span>
              <div className="flex items-center gap-2.5">
                <h1 className="text-xl font-black font-display tracking-tighter italic uppercase text-white leading-none">
                  {PERSONAL_INFO.name}
                </h1>
                <span className="text-[9px] bg-white/5 border border-white/10 text-slate-400 px-2 py-0.5 rounded-none font-mono">
                  @{PERSONAL_INFO.instagram}
                </span>
              </div>
            </div>
          </div>

          {/* Core Interactive Tabs Switchers */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('developer')}
              id="tab-dev"
              className={`px-5 py-3 rounded-none font-display text-[10px] font-black tracking-widest uppercase flex items-center gap-2 transition-all duration-300 border ${
                activeTab === 'developer'
                  ? 'bg-white text-black border-white shadow-[4px_4px_0px_#00f2ff]'
                  : 'bg-transparent text-slate-400 border-white/10 hover:text-white hover:border-white/30'
              }`}
            >
              <Cpu size={12} />
              DEVELOPER SUITE
            </button>
            <button
              onClick={() => setActiveTab('trading')}
              id="tab-trade"
              className={`px-5 py-3 rounded-none font-display text-[10px] font-black tracking-widest uppercase flex items-center gap-2 transition-all duration-300 border ${
                activeTab === 'trading'
                  ? 'bg-white text-black border-white shadow-[4px_4px_0px_#adff2f]'
                  : 'bg-transparent text-slate-400 border-white/10 hover:text-white hover:border-white/30'
              }`}
            >
              <TrendingUp size={12} />
              TRADING DECK
            </button>
          </div>

        </div>
      </nav>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-6 py-12 relative z-10 space-y-20">
        
        {/* Dynamic Dual Hero Section */}
        <section className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Bio Section */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-none text-[10px] font-mono uppercase tracking-wider text-[#00f2ff]">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00f2ff] opacity-75"></span>
                  <span className="relative inline-flex rounded-none h-2 w-2 bg-[#00f2ff]"></span>
                </span>
                STATUS: AVAILABLE FOR COLLABORATION & CONTRACTS
              </div>

              <h2 className="text-5xl md:text-6xl lg:text-7xl font-black font-display tracking-tighter uppercase italic leading-[0.95] text-white">
                CRAFTING <span className="text-[#00f2ff] underline decoration-1 decoration-dashed underline-offset-8">INTERACTIVE CODE</span> & <span className="text-[#adff2f]">MARKET ALPHA</span>
              </h2>

              <p className="text-slate-400 text-base leading-relaxed max-w-2xl font-sans">
                {PERSONAL_INFO.bio} Specialized in writing highly concurrent <strong className="text-white border-b border-[#00f2ff]">Node.js</strong> routers, responsive CSS layout architectures, and backtesting quantitative trading algorithms.
              </p>
              
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a 
                  href={`mailto:${PERSONAL_INFO.email}`} 
                  id="hero-contact-email"
                  className="px-8 py-4 bg-[#00f2ff] hover:bg-transparent hover:text-[#00f2ff] text-black font-display font-black tracking-widest text-xs uppercase transition-all duration-300 rounded-none shadow-[0_0_20px_rgba(0,242,255,0.15)] border border-[#00f2ff] flex items-center gap-2"
                >
                  <Mail size={14} />
                  EMAIL HARSHIT
                </a>
                <a 
                  href="#projects" 
                  className="px-8 py-4 border border-white/20 text-white font-mono uppercase text-xs tracking-widest hover:border-[#adff2f] hover:text-[#adff2f] transition-all duration-300 rounded-none"
                >
                  <Layers size={14} className="inline mr-1" />
                  EXPLORE WORKS
                </a>
              </div>
            </div>

            {/* Right Mini Stats Isometric Card */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div 
                className="w-full max-w-[390px] bg-[#111] border border-white/10 rounded-none p-6 relative backdrop-blur-md isometric-card preserve-3d shadow-2xl overflow-hidden group hover:border-[#00f2ff]/30 transition-all duration-300"
                style={{
                  transform: `perspective(1000px) rotateX(${tiltCoords['hero']?.x || 10}deg) rotateY(${tiltCoords['hero']?.y || -12}deg)`
                }}
                onMouseMove={(e) => handleMouseMove('hero', e)}
                onMouseLeave={() => handleMouseLeave('hero')}
              >
                {/* Visual Glow Line */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#00f2ff] via-white to-[#adff2f]"></div>
                
                <div className="flex justify-between items-start mb-6">
                  <div className="space-y-0.5">
                    <span className="text-[9px] font-mono text-[#00f2ff] uppercase tracking-widest font-black">CORE CORE STATUS</span>
                    <h3 className="text-lg font-black font-display italic uppercase tracking-tight text-white group-hover:text-[#00f2ff] transition-colors">OS MODULE V2</h3>
                  </div>
                  <div className="w-8 h-8 rounded-none bg-black flex items-center justify-center text-[#00f2ff] border border-white/10">
                    <Code size={15} />
                  </div>
                </div>

                <div className="space-y-3 font-mono text-[11px]">
                  <div className="bg-black border border-white/5 p-3 rounded-none flex justify-between items-center">
                    <span className="text-slate-500 uppercase">SYS_ENGINE</span>
                    <span className="text-[#adff2f] flex items-center gap-1.5 font-bold">
                      <span className="w-1.5 h-1.5 bg-[#adff2f] rounded-full animate-ping"></span>
                      ONLINE
                    </span>
                  </div>
                  <div className="bg-black border border-white/5 p-3 rounded-none flex justify-between items-center">
                    <span className="text-slate-500 uppercase">DEV PORTFOLIOS</span>
                    <span className="text-white font-bold">4 Live Systems</span>
                  </div>
                  <div className="bg-black border border-white/5 p-3 rounded-none flex justify-between items-center">
                    <span className="text-slate-500 uppercase">INDICATOR WIN-RATE</span>
                    <span className="text-[#00f2ff] font-bold">78.4% (Backtested)</span>
                  </div>
                  <div className="bg-black border border-white/5 p-3 rounded-none flex justify-between items-center">
                    <span className="text-slate-500 uppercase">LEDGER VALUE</span>
                    <span className="text-[#adff2f] font-bold">${virtualBalance.toLocaleString()}</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-500 font-mono uppercase tracking-wide">
                  <span>PH: 9978157260</span>
                  <span>harshitsuthar189@gmail</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ========================================================================= */}
        {/* INTERACTIVE WORKSPACE TABS AREA */}
        {/* ========================================================================= */}
        <section id="interactive-deck" className="scroll-mt-24">
          {activeTab === 'developer' ? (
            <DeveloperSuite
              selectedFile={selectedFile}
              setSelectedFile={setSelectedFile}
              terminalInput={terminalInput}
              setTerminalInput={setTerminalInput}
              terminalHistory={terminalHistory}
              handleTerminalSubmit={handleTerminalSubmit}
              terminalBottomRef={terminalBottomRef}
              IDE_FILES={IDE_FILES}
            />
          ) : (
            <TradingDeck
              tickers={tickers}
              selectedTicker={selectedTicker}
              setSelectedTicker={setSelectedTicker}
              virtualBalance={virtualBalance}
              trades={trades}
              positions={positions}
              tradeAmount={tradeAmount}
              setTradeAmount={setTradeAmount}
              handleExecuteTrade={handleExecuteTrade}
              resetSimulator={resetSimulator}
              calculateTotalPnL={calculateTotalPnL}
            />
          )}
        </section>

        {/* ========================================================================= */}
        {/* INTERACTIVE 3D PROJECTS BENTO GRID */}
        {/* ========================================================================= */}
        <section id="projects" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-white/10 pb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-none text-[9px] font-mono text-[#00f2ff] tracking-widest uppercase font-bold mb-3">
                <Briefcase size={10} />
                Work Credentials
              </div>
              <h3 className="text-3xl md:text-4xl font-black font-display tracking-tighter uppercase italic text-white">
                Interactive Showcase & Portfolios
              </h3>
              <p className="text-slate-400 text-xs font-mono mt-1 uppercase">
                Hover over cards to trigger the responsive 3D parallax tilt coordinates
              </p>
            </div>

            <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 bg-[#00f2ff] rounded-none"></span>
              Full Stack
              <span className="w-1.5 h-1.5 bg-[#adff2f] rounded-none ml-3"></span>
              Visual Landing
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROJECTS.map((project, idx) => {
              const tiltX = tiltCoords[project.id]?.x || 0;
              const tiltY = tiltCoords[project.id]?.y || 0;
              const num = String(idx + 1).padStart(2, '0');

              return (
                <div
                  key={project.id}
                  className="bg-[#111] rounded-none border border-white/5 overflow-hidden group hover:border-[#00f2ff]/40 transition-all duration-300 relative shadow-xl perspective-1000 flex flex-col justify-between p-6"
                  style={{
                    transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateZ(0px)`,
                    transformStyle: 'preserve-3d',
                  }}
                  onMouseMove={(e) => handleMouseMove(project.id, e)}
                  onMouseLeave={() => handleMouseLeave(project.id)}
                >
                  <div className="space-y-6">
                    {/* Top row */}
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-xs tracking-widest text-[#00f2ff]/80 uppercase font-bold">
                        {num} / {project.category === 'development' ? 'FULL-STACK SUITE' : 'UI CONCEPT'}
                      </span>
                      
                      <a 
                        href={project.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-2 bg-black border border-white/10 text-slate-400 hover:text-[#00f2ff] hover:border-[#00f2ff]/50 transition-all shadow-md"
                        title="Launch Application"
                      >
                        <ArrowUpRight size={14} />
                      </a>
                    </div>

                    {/* Image showcase wrapper */}
                    <div className="h-[180px] w-full bg-black rounded-none overflow-hidden relative border border-white/5">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-102 transition-all duration-500"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent"></div>
                    </div>

                    {/* Info */}
                    <div className="space-y-2">
                      <h4 className="text-xl font-black font-display italic tracking-tighter uppercase text-white group-hover:text-[#00f2ff] transition-all duration-300">
                        {project.title}
                      </h4>
                      <p className="text-xs text-slate-400 leading-relaxed font-sans">
                        {project.description}
                      </p>
                    </div>

                    {/* Technical badges list */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.tech.map((tag) => (
                        <span key={tag} className="text-[9px] font-mono bg-black text-slate-400 px-2 py-1 border border-white/5 rounded-none uppercase">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Project URL display bar */}
                  <div className="bg-black p-4 mt-6 border border-white/5 flex items-center justify-between text-[10px] font-mono text-slate-500 group-hover:text-[#00f2ff]/80 transition-colors">
                    <span className="truncate max-w-[200px] sm:max-w-[280px] font-mono lowercase">{project.url}</span>
                    <span className="flex items-center gap-1 text-[9px] uppercase font-black text-slate-400 group-hover:text-[#00f2ff]">
                      DEPLOYED
                      <ChevronRight size={12} />
                    </span>
                  </div>

                </div>
              );
            })}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SKILLS MATRIX SECTION */}
        {/* ========================================================================= */}
        <section id="skills" className="scroll-mt-24 space-y-8">
          <div className="border-b border-white/10 pb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-none text-[9px] font-mono text-[#adff2f] tracking-widest uppercase font-bold mb-3">
              <Zap size={10} />
              Quantified Abilities
            </div>
            <h3 className="text-3xl md:text-4xl font-black font-display tracking-tighter uppercase italic text-white">
              Skills Inventory & Competency Index
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Dev Stack Column */}
            <div className="bg-[#111] border border-white/5 rounded-none p-6 space-y-6 hover:border-[#00f2ff]/20 transition-colors">
              <div className="flex items-center gap-3 pb-3 border-b border-white/5">
                <div className="w-8 h-8 bg-black text-[#00f2ff] border border-white/10 flex items-center justify-center">
                  <Cpu size={15} />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-white font-display">Full-Stack Development</h4>
                  <span className="text-[9px] font-mono text-slate-500 uppercase">Node, ES6, Microservices</span>
                </div>
              </div>

              <div className="space-y-4">
                {SKILLS.filter(s => s.category === 'development').map((skill) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-slate-300 font-bold">{skill.name}</span>
                      <span className="text-[#00f2ff] font-bold">{skill.proficiency}%</span>
                    </div>
                    <div className="h-2 w-full bg-black rounded-none overflow-hidden border border-white/5">
                      <div 
                        className="h-full bg-[#00f2ff] rounded-none transition-all duration-1000"
                        style={{ width: `${skill.proficiency}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Trading Column */}
            <div className="bg-[#111] border border-white/5 rounded-none p-6 space-y-6 hover:border-[#adff2f]/20 transition-colors">
              <div className="flex items-center gap-3 pb-3 border-b border-white/5">
                <div className="w-8 h-8 bg-black text-[#adff2f] border border-white/10 flex items-center justify-center">
                  <TrendingUp size={15} />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-white font-display">Quantitative Trading</h4>
                  <span className="text-[9px] font-mono text-slate-500 uppercase">Technical Indicators, Risk</span>
                </div>
              </div>

              <div className="space-y-4">
                {SKILLS.filter(s => s.category === 'trading').map((skill) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-slate-300 font-bold">{skill.name}</span>
                      <span className="text-[#adff2f] font-bold">{skill.proficiency}%</span>
                    </div>
                    <div className="h-2 w-full bg-black rounded-none overflow-hidden border border-white/5">
                      <div 
                        className="h-full bg-[#adff2f] rounded-none transition-all duration-1000"
                        style={{ width: `${skill.proficiency}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* UI/UX Design Column */}
            <div className="bg-[#111] border border-white/5 rounded-none p-6 space-y-6 hover:border-white/20 transition-colors">
              <div className="flex items-center gap-3 pb-3 border-b border-white/5">
                <div className="w-8 h-8 bg-black text-white border border-white/10 flex items-center justify-center">
                  <Layout size={15} />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-white font-display">UI/UX Design</h4>
                  <span className="text-[9px] font-mono text-slate-500 uppercase">Interactivity, Layouts</span>
                </div>
              </div>

              <div className="space-y-4">
                {SKILLS.filter(s => s.category === 'design').map((skill) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-slate-300 font-bold">{skill.name}</span>
                      <span className="text-white font-bold">{skill.proficiency}%</span>
                    </div>
                    <div className="h-2 w-full bg-black rounded-none overflow-hidden border border-white/5">
                      <div 
                        className="h-full bg-white rounded-none transition-all duration-1000"
                        style={{ width: `${skill.proficiency}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* ========================================================================= */}
        {/* ENCRYPTED CONTACT PANEL */}
        {/* ========================================================================= */}
        <section id="contact" className="scroll-mt-24 space-y-8">
          <div className="border-b border-white/10 pb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-none text-[9px] font-mono text-white tracking-widest uppercase font-bold mb-3">
              <Smartphone size={10} />
              Contact Node
            </div>
            <h3 className="text-3xl md:text-4xl font-black font-display tracking-tighter uppercase italic text-white">
              Direct Communication Pipeline
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left Column: Social channels list */}
            <div className="lg:col-span-5 space-y-3 flex flex-col justify-between">
              <div className="mb-4">
                <p className="text-slate-400 text-sm leading-relaxed font-sans">
                  Feel free to establish direct line communication. Let&apos;s engineer state-of-the-art websites, quantitative applications, and responsive visual layout interfaces.
                </p>
              </div>

              <div className="space-y-3 font-mono text-xs">
                {/* Phone Card */}
                <a 
                  href={`tel:${PERSONAL_INFO.phone}`} 
                  id="contact-phone"
                  className="p-4 bg-[#111] hover:bg-[#151515] border border-white/5 rounded-none flex items-center justify-between group transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-none bg-black text-slate-400 flex items-center justify-center border border-white/10 group-hover:border-[#00f2ff]/40 group-hover:text-[#00f2ff] transition-all">
                      <Phone size={14} />
                    </div>
                    <div>
                      <div className="text-[9px] text-slate-500 uppercase tracking-wider font-bold">CELLPHONE SUITE</div>
                      <div className="text-slate-200 font-bold font-mono">+91 {PERSONAL_INFO.phone}</div>
                    </div>
                  </div>
                  <span className="text-[9px] text-slate-500 group-hover:text-[#00f2ff] transition-colors uppercase font-bold">DIAL →</span>
                </a>

                {/* Email Card */}
                <a 
                  href={`mailto:${PERSONAL_INFO.email}`} 
                  id="contact-email"
                  className="p-4 bg-[#111] hover:bg-[#151515] border border-white/5 rounded-none flex items-center justify-between group transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-none bg-black text-slate-400 flex items-center justify-center border border-white/10 group-hover:border-[#00f2ff]/40 group-hover:text-[#00f2ff] transition-all">
                      <Mail size={14} />
                    </div>
                    <div>
                      <div className="text-[9px] text-slate-500 uppercase tracking-wider font-bold">EMAIL ADDRESS</div>
                      <div className="text-slate-200 font-bold font-mono">{PERSONAL_INFO.email}</div>
                    </div>
                  </div>
                  <span className="text-[9px] text-slate-500 group-hover:text-[#00f2ff] transition-colors uppercase font-bold">MAIL →</span>
                </a>

                {/* Instagram Card */}
                <a 
                  href={`https://instagram.com/${PERSONAL_INFO.instagram}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  id="contact-instagram"
                  className="p-4 bg-[#111] hover:bg-[#151515] border border-white/5 rounded-none flex items-center justify-between group transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-none bg-black text-slate-400 flex items-center justify-center border border-white/10 group-hover:border-[#00f2ff]/40 group-hover:text-[#00f2ff] transition-all">
                      <Instagram size={14} />
                    </div>
                    <div>
                      <div className="text-[9px] text-slate-500 uppercase tracking-wider font-bold">INSTAGRAM SUITE</div>
                      <div className="text-slate-200 font-bold font-mono">@{PERSONAL_INFO.instagram}</div>
                    </div>
                  </div>
                  <span className="text-[9px] text-slate-500 group-hover:text-[#00f2ff] transition-colors uppercase font-bold">FOLLOW →</span>
                </a>

                {/* GitHub Card */}
                <a 
                  href={`https://github.com/${PERSONAL_INFO.github}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  id="contact-github"
                  className="p-4 bg-[#111] hover:bg-[#151515] border border-white/5 rounded-none flex items-center justify-between group transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-none bg-black text-slate-400 flex items-center justify-center border border-white/10 group-hover:border-[#00f2ff]/40 group-hover:text-[#00f2ff] transition-all">
                      <Github size={14} />
                    </div>
                    <div>
                      <div className="text-[9px] text-slate-500 uppercase tracking-wider font-bold">GITHUB PLATFORM</div>
                      <div className="text-slate-200 font-bold font-mono">github.com/{PERSONAL_INFO.github}</div>
                    </div>
                  </div>
                  <span className="text-[9px] text-slate-500 group-hover:text-[#00f2ff] transition-colors uppercase font-bold">CODE →</span>
                </a>
              </div>
            </div>

            {/* Right Column: Simulated Transmission form (Artistic High Contrast White Block) */}
            <div className="lg:col-span-7 bg-white text-black p-8 rounded-none relative flex flex-col justify-between shadow-2xl">
              <div className="absolute top-0 left-0 right-0 h-[4px] bg-black"></div>

              <div>
                <h4 className="text-2xl font-black font-display tracking-tighter uppercase italic text-black mb-6">
                  Transmit Direct Signal Message
                </h4>

                <form onSubmit={handleSendMessage} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-black font-black tracking-widest uppercase">CANDIDATE NAME</label>
                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        value={contactMessage.name}
                        onChange={(e) => setContactMessage({ ...contactMessage, name: e.target.value })}
                        className="w-full bg-transparent border-b-2 border-black/10 focus:border-black font-mono text-xs text-black placeholder-black/40 py-2.5 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-black font-black tracking-widest uppercase">DIGITAL MAIL ADDR</label>
                      <input
                        type="email"
                        required
                        placeholder="you@domain.com"
                        value={contactMessage.email}
                        onChange={(e) => setContactMessage({ ...contactMessage, email: e.target.value })}
                        className="w-full bg-transparent border-b-2 border-black/10 focus:border-black font-mono text-xs text-black placeholder-black/40 py-2.5 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1 pt-2">
                    <label className="text-[10px] font-mono text-black font-black tracking-widest uppercase">TRANSMISSION ENVELOPE</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Enter your query, contract scope, or message here..."
                      value={contactMessage.message}
                      onChange={(e) => setContactMessage({ ...contactMessage, message: e.target.value })}
                      className="w-full bg-transparent border-2 border-black/10 focus:border-black font-mono text-xs text-black placeholder-black/30 p-3 focus:outline-none resize-none rounded-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full py-4 bg-black hover:bg-black/95 active:scale-[0.99] disabled:opacity-50 text-white font-display font-black tracking-widest text-xs uppercase transition-all duration-300 rounded-none shadow-md flex items-center justify-center gap-2"
                  >
                    {isSending ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent animate-spin rounded-full"></div>
                        TRANSMITTING...
                      </>
                    ) : isSentSuccess ? (
                      <>
                        <Check size={16} />
                        MESSAGE COMMITTED
                      </>
                    ) : (
                      <>
                        <Send size={13} />
                        Send Transmission Message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* Infinite scrolling branding text marquee element from Artistic Theme */}
      <div className="h-12 bg-white border-t border-b border-black flex items-center relative overflow-hidden select-none z-10">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-8 text-black font-display font-black italic uppercase text-xs tracking-wider">
          <span>NODE.JS</span>
          <span>•</span>
          <span>JAVASCRIPT</span>
          <span>•</span>
          <span>HTML5 / CSS3</span>
          <span>•</span>
          <span>REACT & VITE</span>
          <span>•</span>
          <span>EXPRESS SERVER</span>
          <span>•</span>
          <span>UI/UX DESIGN</span>
          <span>•</span>
          <span>QUANT TRADING</span>
          <span>•</span>
          <span>MONGODB</span>
          <span>•</span>
          <span>TAILWIND CSS</span>
          <span>•</span>
          <span>REDUX</span>
          <span>•</span>
          <span>NEXT.JS</span>
          <span>•</span>
          {/* Repeat once for seamless infinite loop translation offset */}
          <span>NODE.JS</span>
          <span>•</span>
          <span>JAVASCRIPT</span>
          <span>•</span>
          <span>HTML5 / CSS3</span>
          <span>•</span>
          <span>REACT & VITE</span>
          <span>•</span>
          <span>EXPRESS SERVER</span>
          <span>•</span>
          <span>UI/UX DESIGN</span>
          <span>•</span>
          <span>QUANT TRADING</span>
          <span>•</span>
          <span>MONGODB</span>
          <span>•</span>
          <span>TAILWIND CSS</span>
          <span>•</span>
          <span>REDUX</span>
          <span>•</span>
          <span>NEXT.JS</span>
          <span>•</span>
        </div>
        <div className="absolute right-6 bg-white border-2 border-black px-3 py-1 font-display font-black text-[9px] uppercase italic tracking-widest text-black shadow-[2px_2px_0px_rgba(0,0,0,1)] z-10 hidden sm:block">
          AVAILABLE FOR FREELANCE
        </div>
      </div>

      {/* Modern, high contrast bottom section footer */}
      <footer className="border-t border-white/5 bg-[#050505] py-14 px-6 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-white border border-white flex items-center justify-center font-display font-black text-black text-sm">
              HN
            </div>
            <div>
              <p className="text-xs text-slate-400 font-mono">
                Designed & Architected by <span className="text-white font-bold">Harshit N. Suthar</span>
              </p>
              <p className="text-[10px] text-slate-600 font-mono mt-0.5">
                © 2026 Harshit Suthar. Built on top of React, Node, and High-Contrast Art-systems.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
            <a href="#interactive-deck" className="hover:text-white transition-colors">OS DECK</a>
            <a href="#projects" className="hover:text-white transition-colors">PROJECTS</a>
            <a href="#skills" className="hover:text-white transition-colors">SKILLS</a>
            <a href="#contact" className="hover:text-white transition-colors">COMM_PORT</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
