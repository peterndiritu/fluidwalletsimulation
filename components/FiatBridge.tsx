
import React, { useState } from 'react';
import { 
  Landmark, 
  ChevronRight, 
  RefreshCw, 
  Smartphone, 
  ArrowRight, 
  Loader2, 
  CheckCircle2, 
  ShieldCheck, 
  Plus, 
  Building2,
  Trash2,
  Phone,
  X
} from 'lucide-react';

interface FiatBridgeProps {
  onAction: (tokenId: string, amount: number) => void;
}

interface BankAccount {
  id: string;
  name: string;
  type: 'Bank' | 'Mobile';
  number: string;
  bankName: string;
}

const FiatBridge: React.FC<FiatBridgeProps> = ({ onAction }) => {
  const [mode, setMode] = useState<'selection' | 'withdraw' | 'connect'>('selection');
  const [amount, setAmount] = useState('1000');
  const [status, setStatus] = useState<'idle' | 'processing' | 'success'>('idle');
  const [linkedAccounts, setLinkedAccounts] = useState<BankAccount[]>([
    { id: '1', name: 'Primary Checking', type: 'Bank', number: '**** 8829', bankName: 'Chase Bank' },
    { id: '2', name: 'Personal Wallet', type: 'Mobile', number: '071***293', bankName: 'M-Pesa Mobile' }
  ]);
  const [selectedAccount, setSelectedAccount] = useState<BankAccount | null>(linkedAccounts[0]);
  const [newAccountData, setNewAccountData] = useState({ name: '', bank: '', type: 'Bank' as 'Bank' | 'Mobile' });

  const fee = (parseFloat(amount) * 0.01);
  const sendingAmount = parseFloat(amount);

  const handleWithdraw = () => {
    if (!selectedAccount) return;
    setStatus('processing');
    setTimeout(() => {
      onAction('usdc', -sendingAmount);
      setStatus('success');
    }, 2500);
  };

  const handleConnect = () => {
    if (!newAccountData.name || !newAccountData.bank) return;
    setStatus('processing');
    setTimeout(() => {
      const newAcc: BankAccount = {
        id: Math.random().toString(),
        name: newAccountData.name,
        type: newAccountData.type,
        number: '**** ' + Math.floor(1000 + Math.random() * 9000),
        bankName: newAccountData.bank
      };
      setLinkedAccounts([...linkedAccounts, newAcc]);
      setStatus('success');
    }, 2000);
  };

  if (status !== 'idle') {
    return (
      <div className="max-w-xl mx-auto py-12 text-center animate-in zoom-in-95 duration-500">
        <div className="glass rounded-[3rem] p-12 border border-white/10">
          {status === 'processing' ? (
            <div className="flex flex-col items-center gap-8">
              <div className="relative">
                <Loader2 className="w-24 h-24 text-indigo-500 animate-spin" />
                <Smartphone className="absolute inset-0 m-auto w-10 h-10 text-indigo-400" />
              </div>
              <div>
                <h3 className="text-3xl font-black tracking-tighter uppercase">
                  {mode === 'withdraw' ? 'SENDING TO BANK' : 'LINKING SYSTEM'}
                </h3>
                <p className="text-slate-500 mt-3 font-medium uppercase text-xs tracking-widest">
                  Securely tunneling to banking infrastructure...
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-8">
              <div className="w-24 h-24 bg-emerald-500/20 rounded-full flex items-center justify-center border border-emerald-500/30">
                 <CheckCircle2 className="w-14 h-14 text-emerald-400" />
              </div>
              <div className="space-y-2">
                <h3 className="text-4xl font-black tracking-tighter uppercase">Transaction Successful</h3>
                <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">
                  {mode === 'withdraw' ? `Funds dispatched to ${selectedAccount?.bankName}` : `Banking connection established`}
                </p>
              </div>
              <button 
                onClick={() => { setStatus('idle'); setMode('selection'); }}
                className="w-full py-5 fluid-gradient rounded-[2rem] font-black text-xl tracking-wide shadow-xl"
              >
                CONTINUE
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (mode === 'connect') {
    return (
      <div className="max-w-2xl mx-auto animate-in slide-in-from-bottom-8 duration-500">
        <button onClick={() => setMode('selection')} className="flex items-center gap-2 text-slate-500 font-bold mb-6 hover:text-white transition-colors uppercase tracking-widest text-xs">
          <X className="w-4 h-4" /> Cancel
        </button>
        <div className="glass rounded-[3rem] p-8 border border-white/10 space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-black tracking-tight uppercase">Link Account</h2>
            <p className="text-slate-500 text-sm font-medium uppercase tracking-widest text-[10px]">Secure AES-256 Auth</p>
          </div>
          <div className="space-y-4">
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">Account Label</label>
              <input 
                type="text" 
                placeholder="e.g. Savings" 
                className="w-full bg-transparent outline-none font-bold" 
                value={newAccountData.name}
                onChange={e => setNewAccountData({...newAccountData, name: e.target.value})}
              />
            </div>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">Financial Provider</label>
              <input 
                type="text" 
                placeholder="Bank name or Mobile network" 
                className="w-full bg-transparent outline-none font-bold"
                value={newAccountData.bank}
                onChange={e => setNewAccountData({...newAccountData, bank: e.target.value})}
              />
            </div>
            <div className="flex gap-4">
              <button 
                onClick={() => setNewAccountData({...newAccountData, type: 'Bank'})}
                className={`flex-1 py-4 rounded-2xl border transition-all font-black uppercase text-[10px] tracking-widest ${newAccountData.type === 'Bank' ? 'bg-indigo-500 border-indigo-500' : 'bg-slate-900 border-white/5'}`}
              >
                Bank Transfer
              </button>
              <button 
                onClick={() => setNewAccountData({...newAccountData, type: 'Mobile'})}
                className={`flex-1 py-4 rounded-2xl border transition-all font-black uppercase text-[10px] tracking-widest ${newAccountData.type === 'Mobile' ? 'bg-indigo-500 border-indigo-500' : 'bg-slate-900 border-white/5'}`}
              >
                Mobile Money
              </button>
            </div>
            <button 
              onClick={handleConnect}
              disabled={!newAccountData.name || !newAccountData.bank}
              className="w-full py-5 fluid-gradient rounded-[2rem] font-black text-xl tracking-tighter shadow-xl mt-4 disabled:opacity-50"
            >
              FINALIZE LINK
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'withdraw') {
    return (
      <div className="max-w-2xl mx-auto animate-in slide-in-from-bottom-8 duration-500">
        <button onClick={() => setMode('selection')} className="flex items-center gap-2 text-slate-500 font-bold mb-6 hover:text-white transition-colors uppercase tracking-widest text-xs">
          <ChevronRight className="w-4 h-4 rotate-180" /> Back to Hub
        </button>
        <div className="glass rounded-[3rem] p-8 border border-white/10 space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-black tracking-tight uppercase">Withdraw to Bank</h2>
            <p className="text-slate-500 text-sm font-medium uppercase tracking-widest text-[10px]">Instant Mobile Banking Settlement</p>
          </div>
          <div className="space-y-6">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Destination Account</label>
              <div className="grid grid-cols-1 gap-3">
                {linkedAccounts.map(acc => (
                  <button key={acc.id} onClick={() => setSelectedAccount(acc)} className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${selectedAccount?.id === acc.id ? 'bg-indigo-500/20 border-indigo-500/50' : 'bg-slate-900/40 border-white/5 hover:border-white/20'}`}>
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${acc.type === 'Mobile' ? 'bg-pink-500/10 text-pink-400' : 'bg-indigo-500/10 text-indigo-400'}`}>{acc.type === 'Mobile' ? <Phone className="w-5 h-5" /> : <Building2 className="w-5 h-5" />}</div>
                      <div className="text-left">
                        <div className="font-bold text-sm">{acc.name}</div>
                        <div className="text-[10px] text-slate-500 uppercase font-black">{acc.bankName} • {acc.number}</div>
                      </div>
                    </div>
                    {selectedAccount?.id === acc.id && <div className="w-4 h-4 bg-indigo-500 rounded-full border-2 border-[#020617] ring-2 ring-indigo-500/20"></div>}
                  </button>
                ))}
              </div>
            </div>
            <div className="bg-slate-900/50 p-6 rounded-3xl border border-white/5 space-y-4">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Amount to Withdraw (USDC)</label>
              <div className="flex items-center gap-4">
                <div className="text-3xl font-black text-indigo-400">$</div>
                <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="bg-transparent text-4xl font-black w-full outline-none placeholder:text-slate-800" />
              </div>
            </div>
            <div className="p-6 glass rounded-3xl border border-white/5 space-y-3">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-slate-500 uppercase text-[10px] tracking-widest">Processing Fee (1%)</span>
                <span>${fee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-black pt-3 border-t border-white/5">
                <span className="text-slate-400 uppercase tracking-tighter">Settlement to Bank</span>
                <span className="text-emerald-400 font-mono">${(sendingAmount - fee).toLocaleString()}</span>
              </div>
            </div>
            <button onClick={handleWithdraw} disabled={!amount || parseFloat(amount) <= 0} className="w-full py-5 fluid-gradient rounded-[2rem] font-black text-2xl tracking-tighter shadow-xl shadow-indigo-500/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50">
              CONFIRM WITHDRAWAL <ArrowRight className="inline w-6 h-6 ml-2" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in slide-in-from-left-8 duration-500">
      <div className="text-center space-y-2">
        <h2 className="text-4xl font-black tracking-tighter uppercase">Mobile Banking Hub</h2>
        <p className="text-slate-400 font-medium uppercase tracking-[0.2em] text-[10px]">Your Direct Bridge to Traditional Finance</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="flex items-center justify-between px-2">
             <h3 className="text-sm font-black uppercase tracking-widest text-slate-500">Linked Systems</h3>
             <button onClick={() => setMode('connect')} className="p-1.5 glass rounded-lg hover:bg-white/5 transition-colors"><Plus className="w-4 h-4 text-indigo-400" /></button>
          </div>
          <div className="space-y-3">
            {linkedAccounts.map(acc => (
              <div key={acc.id} className="glass p-4 rounded-2xl border border-white/5 group hover:border-white/10 transition-all">
                <div className="flex items-start justify-between">
                  <div className="flex gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${acc.type === 'Mobile' ? 'bg-pink-500/10 text-pink-400' : 'bg-indigo-500/10 text-indigo-400'}`}>{acc.type === 'Mobile' ? <Phone className="w-5 h-5" /> : <Building2 className="w-5 h-5" />}</div>
                    <div>
                      <div className="font-bold text-sm">{acc.name}</div>
                      <div className="text-[10px] text-slate-500 font-black uppercase tracking-tight">{acc.bankName}</div>
                      <div className="text-[10px] text-slate-400 font-mono mt-1">{acc.number}</div>
                    </div>
                  </div>
                  <button onClick={() => setLinkedAccounts(linkedAccounts.filter(a => a.id !== acc.id))} className="opacity-0 group-hover:opacity-100 transition-opacity p-1 text-slate-700 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass p-8 rounded-[2.5rem] border border-white/5 flex flex-col justify-between group hover:border-indigo-500/30 transition-all relative overflow-hidden bg-slate-900/20">
            <div>
              <div className="w-16 h-16 bg-indigo-500/10 rounded-[1.5rem] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"><RefreshCw className="w-8 h-8 text-indigo-400" /></div>
              <h3 className="text-2xl font-black mb-3">Withdraw Assets</h3>
              <p className="text-slate-400 text-sm font-medium leading-relaxed mb-8 uppercase tracking-wide text-[11px]">Convert USDC directly into your bank balance via Swift, SEPA, and Mobile Money.</p>
            </div>
            <button onClick={() => setMode('withdraw')} className="w-full py-4 bg-indigo-500 text-white rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-500/20 hover:scale-[1.02]">Withdraw Now <ChevronRight className="w-4 h-4" /></button>
          </div>
          <div className="glass p-8 rounded-[2.5rem] border border-white/5 flex flex-col justify-between group hover:border-pink-500/30 transition-all relative overflow-hidden">
            <div>
              <div className="w-16 h-16 bg-pink-500/10 rounded-[1.5rem] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"><Smartphone className="w-8 h-8 text-pink-400" /></div>
              <h3 className="text-2xl font-black mb-3">Mobile Connect</h3>
              <p className="text-slate-400 text-sm font-medium leading-relaxed mb-8 uppercase tracking-wide text-[11px]">Link your bank account or mobile wallet via Plaid, Mono, or Akahu verification.</p>
            </div>
            <button onClick={() => setMode('connect')} className="w-full py-4 glass border-white/10 hover:border-pink-500/50 text-white rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all hover:bg-white/5">Add New System <Plus className="w-4 h-4" /></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FiatBridge;
