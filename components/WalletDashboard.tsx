
import React, { useState } from 'react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  Plus, 
  History, 
  Search, 
  X, 
  QrCode, 
  Copy, 
  CheckCircle2, 
  Loader2, 
  ArrowRight, 
  Landmark, 
  ChevronDown,
  Globe,
  Bitcoin,
  Coins,
  CreditCard,
  TrendingUp,
  Activity,
  Wallet as WalletIcon
} from 'lucide-react';
import { MOCK_HISTORY } from '../constants';
import { Token } from '../types';
import FluidLogo from './FluidLogo';

const chartData = [
  { name: 'Mon', balance: 21500 },
  { name: 'Tue', balance: 22400 },
  { name: 'Wed', balance: 21800 },
  { name: 'Thu', balance: 23200 },
  { name: 'Fri', balance: 24500 },
  { name: 'Sat', balance: 24200 },
  { name: 'Sun', balance: 25800 },
];

const NETWORKS = [
  { id: 'evm', name: 'Ethereum / EVM', icon: <Globe className="w-4 h-4" />, address: '0x7F219318391283921839218392183B92' },
  { id: 'solana', name: 'Solana', icon: <Activity className="w-4 h-4" />, address: '7F21XoPv2...3B92SoL' },
  { id: 'bitcoin', name: 'Bitcoin', icon: <Bitcoin className="w-4 h-4" />, address: 'bc1q7f2193183912839218392183b92' },
  { id: 'fluid', name: 'Fluid Mainnet', icon: <FluidLogo className="w-4 h-4" />, address: 'fluid_7f21931839128392183921' },
];

interface WalletDashboardProps {
  tokens: Token[];
  totalBalance: number;
  onAction: (msg: string) => void;
}

const WalletDashboard: React.FC<WalletDashboardProps> = ({ tokens, totalBalance, onAction }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModal, setActiveModal] = useState<'send' | 'receive' | 'buy' | 'details' | null>(null);
  const [selectedToken, setSelectedToken] = useState<Token | null>(null);
  const [processStep, setProcessStep] = useState<'type' | 'input' | 'processing' | 'success'>('type');
  
  const [transferType, setTransferType] = useState<'crypto' | 'fiat'>('crypto');
  const [selectedNetwork, setSelectedNetwork] = useState(NETWORKS[0]);

  const filteredTokens = tokens.filter(t => 
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    t.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAction = (type: 'send' | 'receive' | 'buy') => {
    setActiveModal(type);
    setProcessStep('type');
    setTransferType('crypto');
    setSelectedNetwork(NETWORKS[0]);
  };

  const handleTokenClick = (token: Token) => {
    setSelectedToken(token);
    setActiveModal('details');
  };

  const simulateProcess = () => {
    setProcessStep('processing');
    setTimeout(() => {
      setProcessStep('success');
      onAction(`${activeModal?.toUpperCase()} operation completed successfully`);
    }, 2000);
  };

  const renderTokenIcon = (token: Token, size: string = "w-full h-full") => {
    if (token.icon === 'fluid-logo') {
      return <FluidLogo className={`${size} text-indigo-400`} />;
    }
    return <img src={token.icon} alt={token.name} className={`${size} object-contain`} />;
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Enhanced Balance Section */}
      <div className="glass p-8 md:p-12 rounded-[3.5rem] relative overflow-hidden border border-white/10 shadow-2xl">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mb-2">Total Net Worth</p>
            <div className="flex items-baseline gap-3">
              <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter">
                ${totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </h2>
              <span className="text-emerald-400 font-black bg-emerald-400/10 px-2 py-0.5 rounded-lg text-xs border border-emerald-400/20 animate-pulse">+8.4%</span>
            </div>
          </div>

          {/* Compact Actions Row */}
          <div className="flex items-center gap-4">
            <CompactActionBtn icon={<ArrowUpRight className="w-5 h-5 text-emerald-400" />} label="Send" onClick={() => handleAction('send')} />
            <CompactActionBtn icon={<ArrowDownLeft className="w-5 h-5 text-indigo-400" />} label="Receive" onClick={() => handleAction('receive')} />
            <CompactActionBtn icon={<Landmark className="w-5 h-5 text-pink-400" />} label="Buy" onClick={() => handleAction('buy')} />
          </div>
        </div>

        <div className="h-[180px] w-full mt-12 relative">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="balance" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorBalance)" animationDuration={2000} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full -mr-64 -mt-64 blur-[120px] pointer-events-none"></div>
      </div>

      {/* Assets & History Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
        <div className="xl:col-span-3 space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-xl font-black uppercase tracking-tighter">My Portfolio</h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
              <input 
                type="text" 
                placeholder="Filter tokens..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-4 py-2 bg-slate-900/50 border border-white/5 rounded-xl text-[10px] font-black uppercase tracking-widest outline-none focus:border-indigo-500/50 w-40"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {filteredTokens.map((token) => (
              <div key={token.id} onClick={() => handleTokenClick(token)} className="glass p-5 rounded-[2.5rem] flex items-center justify-between group hover:bg-white/5 transition-all cursor-pointer border border-white/5 hover:border-indigo-500/20">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-900 rounded-2xl overflow-hidden p-2 group-hover:scale-110 transition-transform flex items-center justify-center border border-white/5">
                    {renderTokenIcon(token)}
                  </div>
                  <div>
                    <h4 className="font-bold text-base leading-none mb-1">{token.name}</h4>
                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">{token.symbol}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-base">${(token.balance * token.price).toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
                  <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{token.balance.toLocaleString()} {token.symbol}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="xl:col-span-2 space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-xl font-black uppercase tracking-tighter">Ledger</h3>
            <History className="w-4 h-4 text-slate-600" />
          </div>
          <div className="glass rounded-[3rem] p-6 space-y-6">
            {MOCK_HISTORY.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center border border-white/5 ${tx.type === 'receive' ? 'bg-emerald-500/10' : 'bg-slate-800/50'}`}>
                    {tx.type === 'receive' ? <ArrowDownLeft className="w-4 h-4 text-emerald-500" /> : <ArrowUpRight className="w-4 h-4 text-indigo-400" />}
                  </div>
                  <div>
                    <h5 className="text-xs font-bold capitalize">{tx.type} {tx.asset}</h5>
                    <p className="text-[9px] text-slate-500 uppercase font-black tracking-widest">{tx.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-xs font-bold ${tx.type === 'receive' ? 'text-emerald-400' : ''}`}>
                    {tx.type === 'receive' ? '+' : '-'}{tx.amount}
                  </p>
                  <span className="text-[8px] text-slate-500 px-1.5 py-0.5 rounded-full border border-slate-800 uppercase font-black tracking-widest">{tx.status}</span>
                </div>
              </div>
            ))}
            <button className="w-full py-3 bg-white/5 rounded-2xl text-[9px] font-black uppercase tracking-[0.2em] hover:text-white hover:bg-white/10 transition-all text-slate-500 border border-white/5">Export History</button>
          </div>
        </div>
      </div>

      {/* Action Modals */}
      {activeModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#020617]/90 backdrop-blur-md animate-in fade-in duration-300">
          <div className="glass max-w-md w-full p-8 rounded-[3rem] border border-white/10 relative overflow-hidden max-h-[90vh] overflow-y-auto custom-scrollbar">
            <button onClick={() => setActiveModal(null)} className="absolute top-6 right-6 p-2 bg-slate-900 rounded-full hover:bg-slate-800 transition-colors">
              <X className="w-4 h-4 text-slate-500" />
            </button>

            {/* Coin Details Modal */}
            {activeModal === 'details' && selectedToken && (
              <div className="space-y-6">
                <div className="flex flex-col items-center gap-4 text-center">
                  <div className="w-24 h-24 bg-slate-900 rounded-[2rem] p-4 border border-white/10 shadow-2xl">
                    {renderTokenIcon(selectedToken)}
                  </div>
                  <div>
                    <h3 className="text-3xl font-black tracking-tight">{selectedToken.name}</h3>
                    <p className="text-slate-500 font-black uppercase tracking-widest text-xs">{selectedToken.symbol} • Fluid Verified</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass p-4 rounded-2xl border border-white/5">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Price</p>
                    <p className="text-xl font-bold">${selectedToken.price.toLocaleString()}</p>
                  </div>
                  <div className="glass p-4 rounded-2xl border border-white/5">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">24h Change</p>
                    <p className={`text-xl font-bold ${selectedToken.change24h >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {selectedToken.change24h >= 0 ? '+' : ''}{selectedToken.change24h}%
                    </p>
                  </div>
                  <div className="col-span-2 glass p-4 rounded-2xl border border-white/5">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Your Holdings</p>
                    <div className="flex justify-between items-end">
                      <p className="text-2xl font-black">{selectedToken.balance.toLocaleString()} {selectedToken.symbol}</p>
                      <p className="text-slate-400 font-bold mb-0.5">${(selectedToken.balance * selectedToken.price).toLocaleString()}</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button onClick={() => { setActiveModal('send'); setProcessStep('type'); }} className="flex-1 py-4 bg-indigo-500 hover:bg-indigo-600 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-colors flex items-center justify-center gap-2">
                    <ArrowUpRight className="w-4 h-4" /> Send
                  </button>
                  <button onClick={() => { setActiveModal('receive'); setProcessStep('type'); }} className="flex-1 py-4 glass hover:bg-white/5 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-colors flex items-center justify-center gap-2">
                    <ArrowDownLeft className="w-4 h-4" /> Receive
                  </button>
                </div>
              </div>
            )}

            {/* Transfer Type Selection */}
            {processStep === 'type' && activeModal !== 'details' && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-3xl font-black uppercase tracking-tighter">Choose Route</h3>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-2">Native or Bridge Transaction</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <button onClick={() => { setTransferType('crypto'); setProcessStep('input'); }} className="flex flex-col items-center gap-4 p-8 glass rounded-[2.5rem] border-white/5 hover:border-indigo-500/50 group transition-all">
                    <div className="w-16 h-16 bg-indigo-500/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform"><Coins className="w-8 h-8 text-indigo-400" /></div>
                    <span className="font-black uppercase tracking-widest text-[10px]">On-Chain</span>
                  </button>
                  <button onClick={() => { setTransferType('fiat'); setProcessStep('input'); }} className="flex flex-col items-center gap-4 p-8 glass rounded-[2.5rem] border-white/5 hover:border-pink-500/50 group transition-all">
                    <div className="w-16 h-16 bg-pink-500/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform"><Landmark className="w-8 h-8 text-pink-400" /></div>
                    <span className="font-black uppercase tracking-widest text-[10px]">Bank Bridge</span>
                  </button>
                </div>
              </div>
            )}

            {/* Input Steps */}
            {processStep === 'input' && activeModal === 'send' && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-3xl font-black uppercase tracking-tighter">Send {transferType === 'crypto' ? 'Assets' : 'Fiat'}</h3>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">Network</label>
                    <select className="w-full bg-transparent outline-none font-bold text-sm text-white" value={selectedNetwork.id} onChange={(e) => setSelectedNetwork(NETWORKS.find(n => n.id === e.target.value) || NETWORKS[0])}>
                      {NETWORKS.map(net => <option key={net.id} value={net.id} className="bg-[#0f172a]">{net.name}</option>)}
                    </select>
                  </div>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">Destination</label>
                    <input type="text" placeholder={selectedNetwork.address} className="w-full bg-transparent outline-none font-mono text-xs" />
                  </div>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">Amount</label>
                    <div className="flex items-center gap-2">
                      <input type="number" placeholder="0.00" className="w-full bg-transparent outline-none text-2xl font-bold" />
                      <span className="text-xs font-black text-indigo-400 cursor-pointer">MAX</span>
                    </div>
                  </div>
                  <button onClick={simulateProcess} className="w-full py-5 fluid-gradient rounded-3xl font-black uppercase tracking-widest text-xs">Authorize Transfer</button>
                </div>
              </div>
            )}

            {processStep === 'input' && activeModal === 'receive' && (
              <div className="space-y-6 text-center">
                <h3 className="text-3xl font-black uppercase tracking-tighter">Deposit</h3>
                <div className="bg-white p-6 rounded-[2.5rem] w-56 h-56 mx-auto flex items-center justify-center shadow-2xl">
                  <QrCode className="w-48 h-48 text-black" />
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 text-left">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{selectedNetwork.name} Address</p>
                  <p className="font-mono text-[10px] break-all text-slate-300">{selectedNetwork.address}</p>
                </div>
                <button 
                  onClick={() => { navigator.clipboard.writeText(selectedNetwork.address); onAction(`Address copied`); }} 
                  className="w-full py-4 glass rounded-3xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2"
                >
                  <Copy className="w-4 h-4" /> Copy Identifier
                </button>
              </div>
            )}

            {processStep === 'input' && activeModal === 'buy' && (
              <div className="space-y-6">
                <div className="text-center">
                  <Landmark className="w-12 h-12 text-pink-400 mx-auto mb-4" />
                  <h3 className="text-3xl font-black uppercase tracking-tighter">Buy Crypto</h3>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">Funding Account</label>
                  <div className="font-bold flex items-center gap-2 text-sm"><Landmark className="w-4 h-4 text-slate-500" /> Primary Bank (**** 8829)</div>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">Buy Amount (USD)</label>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-black text-slate-500">$</span>
                    <input type="number" defaultValue="1000" className="w-full bg-transparent outline-none text-3xl font-black" />
                  </div>
                </div>
                <button onClick={simulateProcess} className="w-full py-5 fluid-gradient rounded-3xl font-black uppercase tracking-widest text-xs">Execute Purchase</button>
              </div>
            )}

            {processStep === 'processing' && (
              <div className="py-16 flex flex-col items-center justify-center space-y-6">
                <Loader2 className="w-16 h-16 text-indigo-500 animate-spin" />
                <h3 className="text-xl font-black uppercase tracking-widest">Bridging Assets</h3>
              </div>
            )}

            {processStep === 'success' && (
              <div className="py-12 flex flex-col items-center justify-center space-y-6 text-center">
                <CheckCircle2 className="w-20 h-20 text-emerald-400" />
                <h3 className="text-3xl font-black uppercase tracking-tighter">Success</h3>
                <button onClick={() => setActiveModal(null)} className="w-full py-4 glass rounded-3xl font-black uppercase tracking-widest text-xs">Dismiss</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const CompactActionBtn: React.FC<{ icon: React.ReactNode, label: string, onClick: () => void }> = ({ icon, label, onClick }) => (
  <button onClick={onClick} className="flex flex-col items-center gap-2 group active:scale-90 transition-all">
    <div className="w-14 h-14 md:w-16 md:h-16 glass rounded-[1.5rem] md:rounded-[2rem] flex items-center justify-center border border-white/5 hover:border-white/20 hover:bg-white/5 transition-all shadow-lg group-hover:scale-110">
      {icon}
    </div>
    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 group-hover:text-white transition-colors">
      {label}
    </span>
  </button>
);

const ActionCard: React.FC<{ icon: React.ReactNode, label: string, sublabel: string, onClick?: () => void }> = ({ icon, label, sublabel, onClick }) => (
  <button onClick={onClick} className="glass p-5 rounded-2xl flex items-center gap-4 hover:bg-white/5 transition-all group border border-white/5 hover:border-indigo-500/20 active:scale-95">
    <div className="w-12 h-12 glass rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform border border-white/5">{icon}</div>
    <div className="text-left">
      <h4 className="font-bold uppercase tracking-tight text-sm">{label}</h4>
      <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">{sublabel}</p>
    </div>
  </button>
);

export default WalletDashboard;
