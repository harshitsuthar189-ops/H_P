import React from 'react';
import { TrendingUp, TrendingDown, RotateCcw, Activity } from 'lucide-react';
import { MarketTicker, Trade } from '../types';

interface TradingDeckProps {
  tickers: MarketTicker[];
  selectedTicker: MarketTicker;
  setSelectedTicker: (ticker: MarketTicker) => void;
  virtualBalance: number;
  trades: Trade[];
  positions: Record<string, { amount: number; avgEntryPrice: number }>;
  tradeAmount: string;
  setTradeAmount: (val: string) => void;
  handleExecuteTrade: (type: 'BUY' | 'SELL') => void;
  resetSimulator: () => void;
  calculateTotalPnL: () => number;
}

export const TradingDeck: React.FC<TradingDeckProps> = ({
  tickers,
  selectedTicker,
  setSelectedTicker,
  virtualBalance,
  trades,
  positions,
  tradeAmount,
  setTradeAmount,
  handleExecuteTrade,
  resetSimulator,
  calculateTotalPnL
}) => {
  return (
    <div className="bg-[#111] border border-white/10 rounded-none overflow-hidden shadow-2xl glowing-card-emerald transition-all duration-300">
      
      {/* Header Ticker bar with real-time flashing and metrics */}
      <div className="bg-black border-b border-white/5 overflow-x-auto scrollbar-none">
        <div className="flex gap-2 p-3 min-w-[700px]">
          {tickers.map((ticker) => {
            const isPositive = ticker.changePercent >= 0;
            const isSelected = selectedTicker.symbol === ticker.symbol;
            return (
              <button
                key={ticker.symbol}
                onClick={() => setSelectedTicker(ticker)}
                className={`flex-1 min-w-[130px] p-3 border text-left transition-all rounded-none ${
                  isSelected
                    ? 'bg-[#1a2512]/60 border-[#adff2f]/50 shadow-md'
                    : 'bg-[#0d0d0d] border-white/5 hover:bg-[#151515]'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono text-slate-400 font-bold tracking-wider">{ticker.symbol}</span>
                  <span className={`text-[9px] font-mono px-1 rounded-none font-bold ${
                    isPositive ? 'bg-[#adff2f]/10 text-[#adff2f]' : 'bg-red-500/10 text-red-400'
                  }`}>
                    {isPositive ? '+' : ''}{ticker.changePercent}%
                  </span>
                </div>
                <div className="text-sm font-bold font-mono tracking-tight text-white mt-1.5">
                  ${ticker.price.toLocaleString(undefined, { minimumFractionDigits: ticker.category === 'forex' ? 4 : 2 })}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid: Live Candlestick Graph + simulator order book */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        
        {/* SVG Graph rendering area (8 columns) */}
        <div className="lg:col-span-8 p-6 lg:border-r border-white/5 bg-[#0a0a0a]">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-black text-white font-mono uppercase tracking-tight">{selectedTicker.symbol} Live Stream</h3>
                <span className="text-[9px] font-mono bg-white text-black px-1.5 py-0.5 uppercase tracking-widest font-black">
                  {selectedTicker.category}
                </span>
              </div>
              <p className="text-[10px] font-mono text-slate-500 mt-0.5">TIME INTERVAL: 1H INTERVALS • CONSTANT PRICE FEED DRIFT</p>
            </div>

            <div className="flex items-center gap-3 font-mono text-[10px]">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-none bg-[#00f2ff] inline-block"></span>
                <span className="text-slate-400">MA(10):</span>
                <span className="text-slate-200">${(selectedTicker.price * 0.994).toFixed(selectedTicker.category === 'forex' ? 4 : 2)}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-none bg-[#adff2f] inline-block"></span>
                <span className="text-slate-400">MA(20):</span>
                <span className="text-slate-200">${(selectedTicker.price * 0.989).toFixed(selectedTicker.category === 'forex' ? 4 : 2)}</span>
              </div>
            </div>
          </div>

          {/* SVG Line & Candlestick simulation graph canvas */}
          <div className="h-[280px] w-full bg-black rounded-none relative border border-white/5 overflow-hidden p-2">
            <svg className="w-full h-full" viewBox="0 0 500 250" preserveAspectRatio="none">
              {/* Grid Lines */}
              <line x1="0" y1="50" x2="500" y2="50" stroke="#111" strokeWidth="1" strokeDasharray="2 2" />
              <line x1="0" y1="100" x2="500" y2="100" stroke="#111" strokeWidth="1" strokeDasharray="2 2" />
              <line x1="0" y1="150" x2="500" y2="150" stroke="#111" strokeWidth="1" strokeDasharray="2 2" />
              <line x1="0" y1="200" x2="500" y2="200" stroke="#111" strokeWidth="1" strokeDasharray="2 2" />
              
              <line x1="100" y1="0" x2="100" y2="250" stroke="#111" strokeWidth="1" strokeDasharray="2 2" />
              <line x1="200" y1="0" x2="200" y2="250" stroke="#111" strokeWidth="1" strokeDasharray="2 2" />
              <line x1="300" y1="0" x2="300" y2="250" stroke="#111" strokeWidth="1" strokeDasharray="2 2" />
              <line x1="400" y1="0" x2="400" y2="250" stroke="#111" strokeWidth="1" strokeDasharray="2 2" />

              {/* Moving Average paths */}
              <path 
                d={`M 10 170 C 100 150, 200 120, 300 110, 400 90, 500 ${250 - (selectedTicker.price / Math.max(...selectedTicker.history) * 150)}`} 
                fill="none" 
                stroke="#00f2ff" 
                strokeWidth="1" 
                strokeOpacity="0.8"
              />
              <path 
                d={`M 10 185 C 100 160, 200 135, 300 118, 400 102, 500 ${260 - (selectedTicker.price / Math.max(...selectedTicker.history) * 150)}`} 
                fill="none" 
                stroke="#adff2f" 
                strokeWidth="1" 
                strokeOpacity="0.8"
              />

              {/* Dynamic Candles plotted from the simulated history */}
              {selectedTicker.history.map((val, idx) => {
                const maxVal = Math.max(...selectedTicker.history) * 1.05;
                const minVal = Math.min(...selectedTicker.history) * 0.95;
                const range = maxVal - minVal;
                
                // Map prices to graph space y-axis [30, 200]
                const getY = (price: number) => {
                  return 210 - ((price - minVal) / range) * 170;
                };

                const x = 35 + idx * 70;
                const open = val * (0.99 + Math.sin(idx) * 0.015);
                const close = val;
                const high = Math.max(open, close) * (1 + Math.random() * 0.01);
                const low = Math.min(open, close) * (1 - Math.random() * 0.01);

                const isBullish = close >= open;

                return (
                  <g key={idx} className="cursor-pointer hover:opacity-80">
                    {/* Wick */}
                    <line 
                      x1={x} 
                      y1={getY(high)} 
                      x2={x} 
                      y2={getY(low)} 
                      stroke={isBullish ? '#adff2f' : '#ef4444'} 
                      strokeWidth="1.2" 
                    />
                    {/* Body */}
                    <rect 
                      x={x - 10} 
                      y={Math.min(getY(open), getY(close))} 
                      width="20" 
                      height={Math.max(Math.abs(getY(open) - getY(close)), 4)} 
                      fill={isBullish ? '#adff2f' : '#ef4444'} 
                      rx="0"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Indicator labels inside graph */}
            <div className="absolute top-4 left-4 bg-black border border-white/10 px-3 py-1.5 text-[9px] font-mono text-slate-400">
              INDICATOR: MACD (12, 26, 9) — <span className="text-[#adff2f] font-bold">BULLISH CROSSOVER</span>
            </div>

            <div className="absolute bottom-4 right-4 bg-black border border-white/10 px-3 py-1.5 text-[9px] font-mono text-slate-400 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-[#adff2f] animate-pulse"></span>
              RSI (14): <span className="text-white font-bold">{Math.round(52 + Math.random() * 10)}</span> (NEUTRAL)
            </div>
          </div>

          <p className="text-[10px] text-slate-500 font-mono mt-3 text-center">
            Note: All prices are fully simulated paper contracts to demonstrate Node.js state execution.
          </p>
        </div>

        {/* Simulator Interface Panel (4 columns) */}
        <div className="lg:col-span-4 bg-[#0e0e0e] p-6 space-y-6 flex flex-col justify-between">
          
          <div className="space-y-6">
            {/* Account Metrics balance */}
            <div className="p-4 bg-black rounded-none border border-white/5 space-y-3">
              <span className="text-[9px] font-mono text-slate-500 font-extrabold uppercase tracking-widest block">QUANT WORKSPACE</span>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-400">Virtual Balance:</span>
                <span className="text-lg font-mono font-black text-[#adff2f]">${virtualBalance.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-white/5">
                <span className="text-xs text-slate-400">Open Position PnL:</span>
                {(() => {
                  const pnl = calculateTotalPnL();
                  return (
                    <span className={`text-xs font-mono font-bold flex items-center gap-1 ${pnl >= 0 ? 'text-[#adff2f]' : 'text-red-400'}`}>
                      {pnl >= 0 ? '+' : ''}${pnl.toFixed(2)}
                      {pnl >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                    </span>
                  );
                })()}
              </div>
            </div>

            {/* Order Executer panel */}
            <div className="space-y-3.5">
              <h4 className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider">Execute Trade Quantity</h4>
              <div className="flex items-center bg-black border border-white/10 rounded-none px-4 py-3">
                <span className="text-slate-500 font-mono text-xs pr-2">QTY:</span>
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={tradeAmount}
                  onChange={(e) => setTradeAmount(e.target.value)}
                  className="flex-1 bg-transparent border-none text-white focus:outline-none font-mono text-xs"
                />
                <span className="text-slate-400 font-mono text-[10px] font-bold pl-2">{selectedTicker.symbol.split('/')[0]}</span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  onClick={() => handleExecuteTrade('BUY')}
                  id="btn-buy"
                  className="py-3 bg-[#adff2f] hover:bg-[#adff2f]/90 active:scale-[0.98] text-black font-display font-black text-xs tracking-wider uppercase rounded-none transition-all"
                >
                  BUY (Long)
                </button>
                <button
                  onClick={() => handleExecuteTrade('SELL')}
                  id="btn-sell"
                  className="py-3 bg-[#ef4444] hover:bg-red-400 active:scale-[0.98] text-black font-display font-black text-xs tracking-wider uppercase rounded-none transition-all"
                >
                  SELL (Short)
                </button>
              </div>
            </div>

            {/* Active Positions List */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <h4 className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider">Active Positions</h4>
                <button 
                  onClick={resetSimulator}
                  className="text-[9px] text-slate-500 hover:text-slate-300 font-mono flex items-center gap-1 transition-colors"
                >
                  <RotateCcw size={10} />
                  RESET PORTFOLIO
                </button>
              </div>

              <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1">
                {Object.keys(positions).length === 0 ? (
                  <div className="text-center py-4 text-xs text-slate-600 bg-black rounded-none border border-white/5 font-mono">
                    No active positions in ledger.
                  </div>
                ) : (
                  Object.keys(positions).map(symbol => {
                    const pos = positions[symbol];
                    const ticker = tickers.find(t => t.symbol === symbol);
                    const currentVal = ticker ? ticker.price : pos.avgEntryPrice;
                    const pnl = (currentVal - pos.avgEntryPrice) * pos.amount;

                    return (
                      <div key={symbol} className="bg-black border border-white/5 p-3 rounded-none text-[11px] font-mono flex justify-between items-center">
                        <div>
                          <span className="font-bold text-white">{symbol}</span>
                          <div className="text-[9px] text-slate-500">Size: {pos.amount} @ ${pos.avgEntryPrice}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-slate-300">${(pos.amount * currentVal).toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
                          <div className={`text-[10px] font-bold ${pnl >= 0 ? 'text-[#adff2f]' : 'text-red-400'}`}>
                            {pnl >= 0 ? '+' : ''}${pnl.toFixed(2)}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          {/* Bottom active logging message */}
          <div className="pt-4 border-t border-white/5 flex items-center gap-1.5 text-[9px] text-slate-500 font-mono uppercase tracking-wider">
            <Activity size={12} className="text-[#adff2f] animate-pulse" />
            <span>Broker connection status: active</span>
          </div>

        </div>

      </div>

      {/* Live Simulator logs footer */}
      <div className="bg-black px-6 py-4 border-t border-white/5 flex justify-between items-center font-mono text-xs">
        <span className="text-slate-400 flex items-center gap-1.5 uppercase text-[10px] tracking-wider">
          <span className="w-1.5 h-1.5 bg-[#adff2f] rounded-full inline-block"></span>
          LEDGER PIPELINE STATE: {trades.length > 0 ? `COMMITTED ${trades.length} TRANSACTIONS` : 'STANDING BY'}
        </span>
        <span className="text-[10px] text-slate-500 uppercase">Leverage limit: 1x (Margin restricted)</span>
      </div>

    </div>
  );
};
