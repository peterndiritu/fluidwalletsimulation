
import React, { useState } from 'react';
import { 
  Shield, 
  Eye, 
  EyeOff, 
  Snowflake, 
  Flame, 
  CreditCard, 
  ChevronRight, 
  Settings, 
  ShoppingBag, 
  Globe, 
  Lock, 
  Landmark, 
  X, 
  ChevronDown, 
  CheckCircle2, 
  Truck, 
  Layers, 
  Key, 
  AlertTriangle,
  RefreshCw,
  Trash2,
  Clock,
  ShieldAlert,
  Loader2,
  ShieldCheck
} from 'lucide-react';
import FluidLogo from './FluidLogo';

interface CryptoCardProps {
  totalBalance: number;
}

const CARD_TXS = [
  { id: 'c1', name: 'Netflix Premium', icon: '🎬', date: 'Oct 24, 2023', amount: 15.99, status: 'success' },
  { id: 'c2', name: 'Starbucks Coffee', icon: '☕', date: 'Oct 23, 2023', amount: 6.50, status: 'success' },
  { id: 'c3', name: 'AWS Cloud Services', icon: '☁️', date: 'Oct 22, 2023', amount: 142.10, status: 'success' },
  { id: 'c4', name: 'Apple One', icon: '🍎', date: 'Oct 20, 2023', amount: 32.95, status: 'success' },
];

const CryptoCard: React.FC<CryptoCardProps> = ({ totalBalance }) => {
  const [activeCardTab, setActiveCardTab] = useState<'virtual' | 'physical'>('virtual');
  
  // Virtual Card State
  const [vFrozen, setVFrozen] = useState(false);
  const [vShowNumbers, setVShowNumbers] = useState(false);
  
  // Physical Card State
  const [pFrozen, setPFrozen] = useState(false);
  const [pShowNumbers, setPShowNumbers] = useState(false);
  const [pRequestingNumbers, setPRequestingNumbers] = useState(false);
  const [pCVV, setPCVV] = useState('882');
  
  const [showManagement, setShowManagement] = useState(false);
  const [showHistory, setShowHistory] = useState(true);
  const [activeModal, setActiveModal] = useState<'limit' | 'apply' | 'pin' | 'delete-virtual' | 'success' | null>(null);
  
  const [limit, setLimit] = useState(10000);
  const [applyStep, setApplyStep] = useState(1);

  const handleApply = () => {
    if (applyStep < 3) {
      setApplyStep(applyStep + 1);
    } else {
      setActiveModal('success');
    }
  };

  const handleRequestPhysicalNumbers = () => {
    if (pShowNumbers) {
      setPShowNumbers(false);
      return;
    }
    setPRequestingNumbers(true);
    // Enhanced security: numbers are requested and decrypted over a short delay
    setTimeout(() => {
      setPRequestingNumbers(false);
      setPShowNumbers(true);
    }, 2000);
  };

  const generateNewCVV = () => {
    const newCVV = Math.floor(100 + Math.random() * 900).toString();
    setPCVV(newCVV);
  };

  return (
    <div className="max-w-4xl mx-auto py-4 animate-in fade-in duration-700 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black tracking-tight uppercase flex items-center gap-3">
            Fluid Card <span className="text-xs bg-indigo-500/10 text-indigo-400 px-3 py-1 rounded-full border border-indigo-500/20">v2 Sovereign</span>
          </h2>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mt-1">Sovereign liquidity everywhere</p>
        </div>
        <div className="glass p-1 rounded-2xl border border-white/5 flex gap-1">
          <button 
            onClick={() => { setActiveCardTab('virtual'); setShowManagement(false); }}
            className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeCardTab === 'virtual' ? 'bg-indigo-500 text-white' : 'text-slate-500 hover:text-white'}`}
          >
            Virtual
          </button>
          <button 
            onClick={() => { setActiveCardTab('physical'); setShowManagement(false); }}
            className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeCardTab === 'physical' ? 'bg-indigo-500 text-white' : 'text-slate-500 hover:text-white'}`}
          >
            Physical
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Card Display Area */}
        <div className="space-y-8">
          <div className={`relative w-full aspect-[1.58/1] rounded-[2.5rem] p-10 shadow-2xl transition-all duration-700 transform ${(activeCardTab === 'virtual' ? vFrozen : pFrozen) ? 'grayscale brightness-50' : 'hover:scale-[1.01]'} overflow-hidden group border border-white/10`}>
            {/* Design Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br transition-all duration-1000 ${activeCardTab === 'virtual' ? 'from-indigo-600 via-purple-600 to-pink-600' : 'from-slate-800 via-slate-900 to-black'}`}></div>
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
            
            {/* Fluid Logo Overlay */}
            <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:opacity-20 transition-opacity rotate-12">
               <FluidLogo className="w-64 h-64 text-white" />
            </div>

            {/* Content */}
            <div className="relative h-full flex flex-col justify-between text-white z-10">
              <div className="flex justify-between items-start">
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-70">
                    {activeCardTab === 'virtual' ? 'Fluid Digital' : 'Fluid Physical Steel'}
                  </span>
                  <div className="text-3xl font-black tracking-tighter flex items-center gap-2">
                    <FluidLogo className="w-8 h-8" />
                    FLUID
                  </div>
                </div>
                <div className="w-16 h-12 glass rounded-xl border border-white/20 flex items-center justify-center">
                   <div className="w-10 h-8 bg-indigo-400/30 rounded-md border border-white/20 flex items-center justify-center">
                     <Lock className="w-4 h-4 text-white/50" />
                   </div>
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-3xl font-mono tracking-[0.15em] bg-white/5 py-2 px-4 rounded-2xl border border-white/10 w-fit backdrop-blur-sm">
                  {activeCardTab === 'virtual' ? (
                    vShowNumbers ? (
                      <span className="animate-in fade-in slide-in-from-left-4">4532 8841 0092 3421</span>
                    ) : (
                      <span className="tracking-[0.6em] opacity-60">•••• •••• •••• 3421</span>
                    )
                  ) : (
                    pShowNumbers ? (
                      <span className="animate-in fade-in slide-in-from-left-4">4912 7701 4452 9018</span>
                    ) : (
                      <span className="tracking-[0.6em] opacity-60">•••• •••• •••• 9018</span>
                    )
                  )}
                </div>
                <div className="flex gap-8 text-[11px] font-black opacity-70 uppercase tracking-widest mt-4 px-4">
                  <div>EXP: <span className="text-white font-mono">08/28</span></div>
                  <div>CVV: <span className="text-white font-mono">
                    {activeCardTab === 'virtual' ? (vShowNumbers ? '942' : '•••') : (pShowNumbers ? pCVV : '•••')}
                  </span></div>
                </div>
              </div>

              <div className="flex justify-between items-end">
                <div className="space-y-1">
                  <div className="font-black text-lg tracking-widest uppercase">ALEXANDER RIVERS</div>
                  <div className="flex items-center gap-1.5 text-[9px] font-bold text-indigo-100 opacity-60 uppercase">
                    <ShieldCheck className="w-3 h-3" /> Secure Node-to-Card Auth
                  </div>
                </div>
                <div className="flex items-center gap-2">
                   <div className="text-[10px] font-black uppercase tracking-widest opacity-50">Global</div>
                   <div className="w-8 h-8 glass rounded-lg flex items-center justify-center">
                      <Globe className="w-4 h-4" />
                   </div>
                </div>
              </div>
            </div>

            {/* Loading/Frozen State Overlays */}
            {(activeCardTab === 'virtual' ? vFrozen : pFrozen) && (
              <div className="absolute inset-0 flex items-center justify-center bg-indigo-900/60 backdrop-blur-xl z-20 animate-in fade-in zoom-in-95 duration-300">
                <div className="flex flex-col items-center gap-4">
                  <Snowflake className="w-12 h-12 text-white animate-pulse" />
                  <span className="font-black text-3xl tracking-[0.2em] text-white uppercase">Frozen</span>
                </div>
              </div>
            )}
            
            {pRequestingNumbers && activeCardTab === 'physical' && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-md z-20 animate-in fade-in duration-300">
                <div className="flex flex-col items-center gap-4">
                  <Loader2 className="w-10 h-10 text-indigo-400 animate-spin" />
                  <span className="font-black text-xs tracking-widest text-indigo-400 uppercase">Decrypting Secure Data...</span>
                </div>
              </div>
            )}
          </div>

          {/* Contextual Quick Actions */}
          <div className="grid grid-cols-4 gap-4">
            {activeCardTab === 'virtual' ? (
              <>
                <CardQuickAction 
                  icon={vShowNumbers ? <EyeOff /> : <Eye />} 
                  label={vShowNumbers ? "Hide" : "Show"} 
                  active={vShowNumbers}
                  onClick={() => setVShowNumbers(!vShowNumbers)}
                />
                <CardQuickAction 
                  icon={vFrozen ? <Flame className="text-orange-400" /> : <Snowflake className="text-blue-400" />} 
                  label={vFrozen ? "Unfreeze" : "Freeze"} 
                  active={vFrozen}
                  onClick={() => setVFrozen(!vFrozen)}
                />
                <CardQuickAction 
                  icon={<Trash2 className="text-red-400" />} 
                  label="Delete" 
                  onClick={() => setActiveModal('delete-virtual')} 
                />
                <CardQuickAction 
                  icon={<Settings className="text-slate-400" />} 
                  label="Limits" 
                  onClick={() => setActiveModal('limit')} 
                />
              </>
            ) : (
              <>
                <CardQuickAction 
                  icon={pShowNumbers ? <EyeOff /> : <Eye />} 
                  label={pShowNumbers ? "Hide" : "Show"} 
                  active={pShowNumbers}
                  onClick={handleRequestPhysicalNumbers}
                />
                <CardQuickAction 
                  icon={pFrozen ? <Flame className="text-orange-400" /> : <Snowflake className="text-blue-400" />} 
                  label={pFrozen ? "Unfreeze" : "Freeze"} 
                  active={pFrozen}
                  onClick={() => setPFrozen(!pFrozen)}
                />
                <CardQuickAction 
                  icon={<RefreshCw className="text-emerald-400" />} 
                  label="CVV" 
                  onClick={generateNewCVV}
                />
                <CardQuickAction 
                  icon={<Settings className="text-slate-400" />} 
                  label="Manage" 
                  active={showManagement}
                  onClick={() => setShowManagement(!showManagement)} 
                />
              </>
            )}
          </div>

          {/* Advanced Management Drawer */}
          {showManagement && (
            <div className="glass rounded-[2rem] p-6 border border-indigo-500/20 animate-in slide-in-from-top-4 duration-300 space-y-4">
               <h3 className="text-xs font-black uppercase tracking-widest text-indigo-400 flex items-center gap-2">
                 <Settings className="w-3 h-3" /> Card Security Suite
               </h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <button onClick={() => setActiveModal('pin')} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                     <div className="flex items-center gap-3">
                       <Key className="w-4 h-4 text-slate-500" />
                       <span className="text-xs font-bold uppercase">Update PIN</span>
                     </div>
                     <ChevronRight className="w-4 h-4 text-slate-700" />
                  </button>
                  <button onClick={() => setActiveModal('limit')} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                     <div className="flex items-center gap-3">
                       <Landmark className="w-4 h-4 text-slate-500" />
                       <span className="text-xs font-bold uppercase">POS Limits</span>
                     </div>
                     <ChevronRight className="w-4 h-4 text-slate-700" />
                  </button>
                  {activeCardTab === 'physical' && (
                    <button onClick={() => setActiveModal('apply')} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                       <div className="flex items-center gap-3">
                         <Truck className="w-4 h-4 text-slate-500" />
                         <span className="text-xs font-bold uppercase">Replace Card</span>
                       </div>
                       <ChevronRight className="w-4 h-4 text-slate-700" />
                    </button>
                  )}
                  <button onClick={() => { activeCardTab === 'virtual' ? setVFrozen(true) : setPFrozen(true); }} className="flex items-center justify-between p-4 bg-red-500/5 rounded-2xl border border-red-500/10 hover:bg-red-500/10 transition-colors">
                     <div className="flex items-center gap-3">
                       <AlertTriangle className="w-4 h-4 text-red-400" />
                       <span className="text-xs font-bold uppercase text-red-400">Lost/Stolen</span>
                     </div>
                     <ChevronRight className="w-4 h-4 text-red-700" />
                  </button>
               </div>
            </div>
          )}
        </div>

        {/* History & Status */}
        <div className="space-y-4">
          <div className="glass rounded-[2rem] border border-white/10 overflow-hidden shadow-xl">
            <button 
              onClick={() => setShowHistory(!showHistory)}
              className="w-full flex items-center justify-between p-6 hover:bg-white/5 transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 glass rounded-xl flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-indigo-400" />
                </div>
                <div className="text-left">
                  <h3 className="text-sm font-black uppercase tracking-widest">Recent Activity</h3>
                  <p className="text-[10px] text-slate-500 font-bold uppercase">Bridged via Fluid POS</p>
                </div>
              </div>
              <ChevronDown className={`w-5 h-5 text-slate-600 transition-transform duration-300 ${showHistory ? 'rotate-180' : ''}`} />
            </button>
            {showHistory && (
              <div className="p-6 pt-0 space-y-4 animate-in slide-in-from-top-2 duration-200">
                {CARD_TXS.map(tx => (
                  <div key={tx.id} className="flex items-center justify-between group py-2">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-xl grayscale group-hover:grayscale-0 transition-all">
                        {tx.icon}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-200">{tx.name}</h4>
                        <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest">{tx.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-bold text-white">-${tx.amount.toFixed(2)}</div>
                      <div className="text-[8px] font-black text-emerald-400 uppercase tracking-widest">Settled</div>
                    </div>
                  </div>
                ))}
                <button className="w-full py-3 bg-white/5 rounded-2xl text-[9px] font-black uppercase tracking-widest text-slate-500 hover:text-white hover:bg-white/10 transition-all border border-white/5">View Statement</button>
              </div>
            )}
          </div>

          {/* Quick Stats */}
          <div className="glass p-6 rounded-[2rem] border border-white/10 space-y-6">
             <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-indigo-400" />
                <h3 className="text-xs font-black uppercase tracking-widest">Monthly Limit</h3>
             </div>
             <div className="space-y-3">
                <div className="flex justify-between items-end mb-1">
                  <span className="text-2xl font-black">$2,450.00 <span className="text-xs text-slate-500 font-medium">used</span></span>
                  <span className="text-xs font-black text-slate-400">${limit.toLocaleString()} cap</span>
                </div>
                <div className="h-2 bg-slate-900 rounded-full overflow-hidden border border-white/5">
                  <div className="h-full bg-indigo-500 w-[24%] rounded-full shadow-[0_0_10px_rgba(79,70,229,0.5)]"></div>
                </div>
                <p className="text-[9px] text-slate-500 font-medium leading-relaxed">Your spending limit is controlled by your collateralized FLUID balance. Increase your stake to raise limits.</p>
             </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {activeModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#020617]/90 backdrop-blur-md animate-in fade-in duration-300">
          <div className="glass max-w-md w-full p-8 rounded-[3rem] border border-white/10 relative overflow-hidden">
            <button onClick={() => setActiveModal(null)} className="absolute top-6 right-6 p-2 bg-slate-900 rounded-full hover:bg-slate-800 transition-colors">
              <X className="w-4 h-4 text-slate-500" />
            </button>

            {activeModal === 'limit' && (
              <div className="space-y-6 text-center">
                <div className="w-16 h-16 bg-indigo-500/10 rounded-2xl flex items-center justify-center mx-auto"><Settings className="w-8 h-8 text-indigo-400" /></div>
                <h3 className="text-2xl font-black uppercase tracking-tighter">Adjust Limit</h3>
                <div className="p-6 bg-slate-900 rounded-3xl border border-white/5">
                  <input 
                    type="range" 
                    min="1000" 
                    max="50000" 
                    step="500" 
                    value={limit} 
                    onChange={(e) => setLimit(parseInt(e.target.value))}
                    className="w-full accent-indigo-500"
                  />
                  <div className="mt-4 text-3xl font-black tracking-tight">${limit.toLocaleString()}</div>
                </div>
                <button onClick={() => setActiveModal(null)} className="w-full py-4 fluid-gradient rounded-2xl font-black uppercase tracking-widest text-xs">Save Configuration</button>
              </div>
            )}

            {activeModal === 'delete-virtual' && (
              <div className="space-y-6 text-center">
                <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto"><Trash2 className="w-8 h-8 text-red-500" /></div>
                <h3 className="text-2xl font-black uppercase tracking-tighter text-red-400">Burn Virtual Card?</h3>
                <p className="text-xs text-slate-500 px-4 leading-relaxed uppercase font-bold">This card will be immediately terminated. You will need to generate a new one for future digital payments.</p>
                <div className="flex gap-4">
                  <button onClick={() => setActiveModal(null)} className="flex-1 py-4 glass rounded-2xl font-black uppercase tracking-widest text-xs">Cancel</button>
                  <button onClick={() => setActiveModal(null)} className="flex-1 py-4 bg-red-500 rounded-2xl font-black uppercase tracking-widest text-xs">Terminate</button>
                </div>
              </div>
            )}

            {activeModal === 'pin' && (
              <div className="space-y-6 text-center">
                <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mx-auto"><Key className="w-8 h-8 text-emerald-400" /></div>
                <h3 className="text-2xl font-black uppercase tracking-tighter">Security PIN</h3>
                <div className="flex justify-center gap-3">
                   {[1,2,3,4].map(i => <div key={i} className="w-12 h-16 glass rounded-xl border-white/20 flex items-center justify-center text-2xl font-black">•</div>)}
                </div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Update your 4-digit ATM & POS PIN</p>
                <button onClick={() => setActiveModal(null)} className="w-full py-4 fluid-gradient rounded-2xl font-black uppercase tracking-widest text-xs">Finalize PIN</button>
              </div>
            )}

            {activeModal === 'apply' && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-black uppercase tracking-tighter">Apply for Steel</h3>
                  <div className="flex justify-center gap-2 mt-2">
                    {[1,2,3].map(i => <div key={i} className={`h-1 rounded-full transition-all ${applyStep >= i ? 'w-8 bg-indigo-500' : 'w-4 bg-slate-800'}`}></div>)}
                  </div>
                </div>

                {applyStep === 1 && (
                  <div className="space-y-4 py-4 text-center">
                    <Layers className="w-12 h-12 text-indigo-400 mx-auto" />
                    <p className="text-xs text-slate-400 uppercase font-black leading-relaxed">The Fluid Physical Steel card is crafted from 316L surgical-grade stainless steel with laser-etched branding.</p>
                    <div className="p-4 glass rounded-2xl border-white/5 text-left">
                       <span className="text-[10px] font-black text-slate-500 uppercase">Cost</span>
                       <div className="text-lg font-black">$99.00 / 120 FLUID</div>
                    </div>
                  </div>
                )}
                
                {applyStep === 2 && (
                   <div className="space-y-4 py-4">
                      <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">Shipping Address</label>
                        <textarea className="w-full bg-transparent outline-none font-bold text-sm h-24" placeholder="Enter delivery details..."></textarea>
                      </div>
                   </div>
                )}

                {applyStep === 3 && (
                   <div className="space-y-4 py-4 text-center">
                      <ShieldCheck className="w-16 h-16 text-emerald-400 mx-auto" />
                      <h4 className="font-black uppercase tracking-tighter text-xl">Verification Complete</h4>
                      <p className="text-[10px] text-slate-500 font-bold uppercase">Collateral Verified. Ready to ship.</p>
                   </div>
                )}

                <button onClick={handleApply} className="w-full py-4 fluid-gradient rounded-2xl font-black uppercase tracking-widest text-xs">
                  {applyStep === 3 ? 'Finalize Order' : 'Continue'}
                </button>
              </div>
            )}

            {activeModal === 'success' && (
              <div className="py-8 space-y-6 text-center">
                <CheckCircle2 className="w-20 h-20 text-emerald-400 mx-auto" />
                <h3 className="text-3xl font-black tracking-tighter uppercase">Success</h3>
                <p className="text-slate-500 text-xs font-bold uppercase">Operation processed successfully via Fluid Node.</p>
                <button onClick={() => setActiveModal(null)} className="w-full py-4 glass rounded-2xl font-black uppercase tracking-widest text-xs">Dismiss</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const CardQuickAction: React.FC<{ icon: React.ReactNode, label: string, active?: boolean, onClick?: () => void }> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-2 p-4 rounded-3xl border transition-all active:scale-95 ${active ? 'bg-indigo-500/10 border-indigo-500/50' : 'glass border-white/5 hover:bg-white/5'}`}
  >
    <div className={`w-10 h-10 flex items-center justify-center transition-colors ${active ? 'text-indigo-400' : 'text-slate-400'}`}>
      {React.cloneElement(icon as React.ReactElement, { className: "w-5 h-5" })}
    </div>
    <span className={`text-[9px] font-black uppercase tracking-widest ${active ? 'text-indigo-400' : 'text-slate-500'}`}>{label}</span>
  </button>
);

export default CryptoCard;
