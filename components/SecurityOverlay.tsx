
import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Fingerprint, 
  Lock, 
  ShieldAlert, 
  Mail, 
  Chrome, 
  Smartphone, 
  Key, 
  ArrowLeft,
  ChevronRight,
  Loader2
} from 'lucide-react';
import FluidLogo from './FluidLogo';

interface SecurityOverlayProps {
  onAuthenticated: () => void;
}

type AuthMethod = 'main' | 'biometrics' | 'passkey' | 'email' | 'google' | 'phone';

const SecurityOverlay: React.FC<SecurityOverlayProps> = ({ onAuthenticated }) => {
  const [view, setView] = useState<AuthMethod>('main');
  const [isProcessing, setIsProcessing] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const handleAuthAction = (method: AuthMethod) => {
    setIsProcessing(true);
    // Simulate various authentication provider responses
    setTimeout(() => {
      setIsProcessing(false);
      onAuthenticated();
    }, 1800);
  };

  const renderAuthView = () => {
    if (isProcessing) {
      return (
        <div className="flex flex-col items-center justify-center py-12 space-y-6">
          <div className="relative">
            <Loader2 className="w-16 h-16 text-indigo-500 animate-spin" />
            <ShieldCheck className="absolute inset-0 m-auto w-6 h-6 text-indigo-400" />
          </div>
          <div className="text-center">
            <h3 className="text-xl font-black uppercase tracking-widest">Verifying Identity</h3>
            <p className="text-slate-500 text-xs font-bold mt-2 uppercase">Securely connecting to auth provider...</p>
          </div>
        </div>
      );
    }

    switch (view) {
      case 'email':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <button onClick={() => setView('main')} className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest">
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <div className="space-y-4 text-center">
              <div className="w-16 h-16 bg-indigo-500/10 rounded-2xl flex items-center justify-center mx-auto">
                <Mail className="w-8 h-8 text-indigo-400" />
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tighter">Email Authentication</h3>
              <input 
                type="email" 
                placeholder="Enter your email"
                className="w-full bg-slate-900 border border-white/10 p-4 rounded-2xl outline-none focus:border-indigo-500/50 transition-colors"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <button 
                onClick={() => handleAuthAction('email')}
                className="w-full fluid-gradient py-4 rounded-2xl font-black uppercase tracking-widest shadow-xl"
              >
                Send Secure Link
              </button>
            </div>
          </div>
        );
      case 'phone':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <button onClick={() => setView('main')} className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest">
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <div className="space-y-4 text-center">
              <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mx-auto">
                <Smartphone className="w-8 h-8 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tighter">Phone Verification</h3>
              <input 
                type="tel" 
                placeholder="+1 (555) 000-0000"
                className="w-full bg-slate-900 border border-white/10 p-4 rounded-2xl outline-none focus:border-indigo-500/50 transition-colors font-mono"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <button 
                onClick={() => handleAuthAction('phone')}
                className="w-full fluid-gradient py-4 rounded-2xl font-black uppercase tracking-widest shadow-xl"
              >
                Send SMS Code
              </button>
            </div>
          </div>
        );
      default:
        return (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="flex flex-col items-center gap-4">
              <button 
                onClick={() => handleAuthAction('biometrics')}
                className="group relative p-10 rounded-full glass border border-white/10 hover:border-indigo-500/50 transition-all duration-500 hover:scale-105"
              >
                <div className="absolute inset-0 bg-indigo-500/5 rounded-full blur-xl group-hover:bg-indigo-500/20 transition-all"></div>
                <Fingerprint className="w-20 h-20 text-indigo-400 relative z-10" />
              </button>
              <div className="text-center">
                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-1">Recommended</div>
                <div className="text-lg font-black uppercase tracking-widest">Biometric Unlock</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <AuthOption 
                icon={<Key className="w-5 h-5" />} 
                label="Passkey" 
                onClick={() => handleAuthAction('passkey')} 
              />
              <AuthOption 
                icon={<Chrome className="w-5 h-5" />} 
                label="Google" 
                onClick={() => handleAuthAction('google')} 
              />
              <AuthOption 
                icon={<Mail className="w-5 h-5" />} 
                label="Email" 
                onClick={() => setView('email')} 
              />
              <AuthOption 
                icon={<Smartphone className="w-5 h-5" />} 
                label="Phone" 
                onClick={() => setView('phone')} 
              />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 bg-[#020617] z-[100] flex items-center justify-center p-6 overflow-y-auto">
      <div className="max-w-md w-full text-center space-y-10 my-auto">
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 flex items-center justify-center mb-6 px-4">
            <FluidLogo className="w-full h-full text-white" />
          </div>
          <h1 className="text-4xl font-black tracking-tight mb-2">Fluid Wallet</h1>
          <p className="text-slate-400 font-medium text-sm uppercase tracking-widest">Digital Sovereignty secured.</p>
        </div>

        <div className="glass p-8 rounded-[3rem] border border-white/10 relative overflow-hidden">
          {renderAuthView()}
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-600 bg-slate-900/50 px-4 py-2 rounded-full border border-white/5">
            <ShieldAlert className="w-4 h-4 text-indigo-500" />
            End-to-End Encrypted Session
          </div>
          <button className="text-[10px] font-black text-slate-500 hover:text-indigo-400 uppercase tracking-[0.2em] transition-colors">
            Forgotten recovery phrase?
          </button>
        </div>
      </div>
    </div>
  );
};

const AuthOption: React.FC<{ icon: React.ReactNode, label: string, onClick: () => void }> = ({ icon, label, onClick }) => (
  <button 
    onClick={onClick}
    className="flex flex-col items-center justify-center p-4 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-white/20 hover:bg-white/5 transition-all group"
  >
    <div className="text-slate-400 group-hover:text-indigo-400 transition-colors mb-2">
      {icon}
    </div>
    <span className="text-[9px] font-black uppercase tracking-widest text-slate-500 group-hover:text-white">{label}</span>
  </button>
);

export default SecurityOverlay;
