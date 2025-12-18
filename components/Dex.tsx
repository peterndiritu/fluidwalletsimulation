
import React, { useState, useEffect } from 'react';
import { ArrowUpDown, Info, Settings, ChevronDown, Zap, Loader2, CheckCircle2, TrendingUp, Gauge, ShieldCheck } from 'lucide-react';
import { Token } from '../types';
import FluidLogo from './FluidLogo';

interface AggregatorRoute {
  id: string;
  name: string;
  output: number;
  fee: number;
  time: string;
  isBest: boolean;
}

interface DexProps {
  tokens: Token[];
  onSwap: (tokenId: string, amount: number) => void;
}

const Dex: React.FC<DexProps> = ({ tokens, onSwap }) => {
  const [fromToken, setFromToken] = useState(tokens[2]); // USDC
  const [toToken, setToToken] = useState(tokens[0]); // FLUID
  const [fromAmount, setFromAmount] = useState('');
  const [swapStep, setSwapStep] = useState<'idle' | 'confirming' | 'processing' | 'success'>('idle');
  const [currentRate, setCurrentRate] = useState(toToken.price);
  const [selectedRouteId, setSelectedRouteId] = useState('fluid-hub');

  useEffect(() => {
    const interval = setInterval(() => {
      const fluctuation = (Math.random() - 0.5) * 0.002;
      setCurrentRate(prev => prev * (1 + fluctuation));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const getRoutes = (amount: string): AggregatorRoute[] => {
    const amt = parseFloat(amount) || 0;
    if (amt <= 0) return [];
    
    const baseOutput = amt / currentRate;
    return [
      {
        id: 'fluid-hub',
        name: 'Fluid Hub',
        output: baseOutput,
        fee: 0.45,
        time: '< 1s',
        isBest: true,
      },
      {
        id: 'nexus-liq',
        name: 'Nexus Liquidity',
        output: baseOutput * 0.998,
        fee: 0.12,
        time: '3s',
        isBest: false,
      },
      {
        id: 'mesh-route',
        name: 'Mesh Route',
        output: baseOutput * 1.001,
        fee: 1.25,
        time: 'Instant',
        isBest: false,
      }
    ];
  };

  const routes = getRoutes(fromAmount);
  const selectedRoute = routes.find(r => r.id === selectedRouteId) || routes[0];

  const handleSwap = () => {
    setSwapStep('processing');
    setTimeout(() => {
      onSwap(fromToken.id, -parseFloat(fromAmount));
      onSwap(toToken.id, selectedRoute.output);
      setSwapStep('success');
    }, 2000);
  };

  const reset = () => {
    setSwapStep('idle');
    setFromAmount('');
  };

  const renderTokenIcon = (token: Token, size: string = "w-6 h-6") => {
    if (token.icon === 'fluid-logo') {
      return <FluidLogo className={`${size} text-indigo-400`} />;
    }
    return <img src={token.icon} className={`${size} object-contain`} alt={token.symbol} />;
  };

  if (swapStep === 'processing' || swapStep === 'success') {
    return (
      <div className="max-w-lg mx-auto py-12 text-center space-y-6 animate-in zoom-in-95 duration-500">
        <div className="glass rounded-[3rem] p-12 border border-white/10">
          {swapStep === 'processing' ? (
            <div className="flex flex-col items-center gap-6">
              <div className="relative">
                <Loader2 className="w-20 h-20 text-indigo-500 animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <Zap className="w-8 h-8 text-indigo-400" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-black">Executing via {selectedRoute.name}</h3>
                <p className="text-slate-500 mt-2">Aggregating liquidity and verifying slippage...</p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-6">
              <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center border border-emerald-500/30">
                 <CheckCircle2 className="w-12 h-12 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-3xl font-black tracking-tight">SWAP COMPLETE</h3>
                <p className="text-slate-500 mt-2">Finalized via {selectedRoute.name}</p>
                <div className="mt-8 p-4 bg-white/5 rounded-2xl flex items-center justify-between gap-8 border border-white/5">
                   <div className="text-left">
                     <div className="text-[10px] text-slate-500 uppercase font-black">Spent</div>
                     <div className="font-bold">{fromAmount} {fromToken.symbol}</div>
                   </div>
                   <ArrowUpDown className="w-4 h-4 text-slate-700 rotate-90" />
                   <div className="text-right">
                     <div className="text-[10px] text-slate-500 uppercase font-black">Received</div>
                     <div className="font-bold text-emerald-400">~{selectedRoute.output.toFixed(4)} {toToken.symbol}</div>
                   </div>
                </div>
              </div>
              <button 
                onClick={reset}
                className="w-full py-4 glass rounded-2xl font-bold hover:bg-white/10 transition-colors"
              >
                New Trade
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto py-4 animate-in zoom-in-95 duration-500">
      <div className="glass rounded-[2.5rem] p-6 md:p-8 relative overflow-hidden shadow-2xl border border-white/5">
        <div className="flex items-center justify-between mb-8">
          <div className="flex flex-col">
            <h2 className="text-2xl font-black tracking-tighter uppercase">Fluid Exchange</h2>
            <span className="text-[10px] font-black tracking-widest text-indigo-400 uppercase">Aggregator Core v3.0</span>
          </div>
          <div className="flex gap-2">
            <button className="p-2 glass rounded-xl hover:bg-white/5 group">
              <Settings className="w-5 h-5 text-slate-400 group-hover:rotate-45 transition-transform" />
            </button>
          </div>
        </div>

        <div className="space-y-2">
          {/* Swap From */}
          <div className="bg-slate-900/40 border border-white/5 p-6 rounded-3xl hover:border-indigo-500/30 transition-colors">
            <div className="flex justify-between text-sm text-slate-500 mb-2">
              <span className="font-bold uppercase tracking-tighter text-xs">You Pay</span>
              <span>Balance: {fromToken.balance.toFixed(2)}</span>
            </div>
            <div className="flex items-center gap-4">
              <input 
                type="number" 
                placeholder="0.00"
                value={fromAmount}
                onChange={(e) => setFromAmount(e.target.value)}
                className="bg-transparent text-3xl font-bold w-full outline-none placeholder:text-slate-800"
              />
              <button className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-3 py-2 rounded-2xl transition-colors border border-white/5">
                {renderTokenIcon(fromToken)}
                <span className="font-bold">{fromToken.symbol}</span>
                <ChevronDown className="w-4 h-4 text-slate-500" />
              </button>
            </div>
          </div>

          <div className="relative h-4 z-10">
            <button 
              onClick={() => {
                const temp = fromToken;
                setFromToken(toToken);
                setToToken(temp);
                setFromAmount('');
              }}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 p-3 bg-indigo-500 rounded-2xl border-4 border-[#020617] hover:scale-110 active:scale-95 transition-all shadow-lg shadow-indigo-500/20"
            >
              <ArrowUpDown className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Swap To */}
          <div className="bg-slate-900/40 border border-white/5 p-6 rounded-3xl hover:border-pink-500/30 transition-colors">
            <div className="flex justify-between text-sm text-slate-500 mb-2">
              <span className="font-bold uppercase tracking-tighter text-xs">You Receive</span>
              <span>Balance: {toToken.balance.toFixed(4)}</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-3xl font-bold w-full text-white">
                {selectedRoute ? selectedRoute.output.toFixed(6) : '0.00'}
              </div>
              <button className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-3 py-2 rounded-2xl transition-colors border border-white/5">
                {renderTokenIcon(toToken)}
                <span className="font-bold">{toToken.symbol}</span>
                <ChevronDown className="w-4 h-4 text-slate-500" />
              </button>
            </div>
          </div>
        </div>

        {/* Aggregator Routes List */}
        {fromAmount && parseFloat(fromAmount) > 0 && (
          <div className="mt-8 space-y-3">
            <div className="flex items-center justify-between px-2">
              <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Optimized Routes</h3>
              <div className="flex items-center gap-1.5 text-[9px] font-bold text-emerald-400">
                <ShieldCheck className="w-3 h-3" /> MEV PROTECTED
              </div>
            </div>
            <div className="space-y-2">
              {routes.map(route => (
                <button
                  key={route.id}
                  onClick={() => setSelectedRouteId(route.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${selectedRouteId === route.id ? 'bg-indigo-500/10 border-indigo-500/50' : 'bg-white/5 border-white/5 hover:border-white/10'}`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${selectedRouteId === route.id ? 'bg-indigo-500/20' : 'bg-slate-800'}`}>
                      {route.id === 'fluid-hub' ? <FluidLogo className="w-4 h-4 text-indigo-400" /> : <TrendingUp className="w-4 h-4 text-slate-400" />}
                    </div>
                    <div className="text-left">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold">{route.name}</span>
                        {route.isBest && (
                          <span className="text-[8px] font-black bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/20 uppercase">BEST</span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-[9px] font-bold text-slate-500 uppercase tracking-tight">
                        <span className="flex items-center gap-1"><Gauge className="w-2 h-2" /> {route.time}</span>
                        <span>Fee: ${route.fee}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`font-bold text-sm ${selectedRouteId === route.id ? 'text-indigo-400' : 'text-slate-300'}`}>
                      {route.output.toFixed(4)} {toToken.symbol}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 space-y-4">
          {!fromAmount || parseFloat(fromAmount) === 0 ? (
            <div className="p-4 bg-white/5 rounded-2xl text-center">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Enter an amount to see routes</p>
            </div>
          ) : (
            <div className="p-4 bg-white/5 rounded-2xl space-y-2 border border-white/5">
              <div className="flex justify-between text-xs font-medium text-slate-500">
                <span>Selected Route Output</span>
                <span className="text-indigo-400 font-bold">{selectedRoute.output.toFixed(6)} {toToken.symbol}</span>
              </div>
              <div className="flex justify-between text-xs font-medium text-slate-500">
                <span>Aggregator Fee</span>
                <span className="font-mono">${selectedRoute.fee}</span>
              </div>
            </div>
          )}
          
          <button 
            onClick={handleSwap}
            disabled={!fromAmount || parseFloat(fromAmount) <= 0 || parseFloat(fromAmount) > fromToken.balance}
            className="w-full fluid-gradient py-5 rounded-3xl font-black text-xl tracking-wide shadow-xl shadow-indigo-500/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:grayscale"
          >
            <Zap className="w-6 h-6 fill-white" />
            {parseFloat(fromAmount) > fromToken.balance ? 'INSUFFICIENT BALANCE' : fromAmount ? 'CONFIRM SWAP' : 'ENTER AMOUNT'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dex;
