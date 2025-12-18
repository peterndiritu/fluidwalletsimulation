
import React, { useState } from 'react';
import { 
  User, 
  Shield, 
  Bell, 
  Globe, 
  Moon, 
  Sun,
  Monitor,
  Lock, 
  LogOut, 
  Download, 
  ChevronRight, 
  X, 
  Check, 
  Copy, 
  AlertTriangle,
  Eye,
  EyeOff,
  CheckCircle2
} from 'lucide-react';

interface SettingsProps {
  onAction: (msg: string) => void;
  theme: 'light' | 'dark' | 'system';
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  walletAddress: string;
}

const Settings: React.FC<SettingsProps> = ({ onAction, theme, setTheme, walletAddress }) => {
  const [biometricAuth, setBiometricAuth] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [activeModal, setActiveModal] = useState<'profile' | 'apps' | 'seed' | 'logout' | null>(null);
  const [showSeed, setShowSeed] = useState(false);
  const [copied, setCopied] = useState(false);

  const mockSeed = "ocean ripple bright future stable coin fluid web anchor digital safe harbor trust vault";
  const shortAddress = `${walletAddress.substring(0, 6)}...${walletAddress.substring(walletAddress.length - 4)}`;

  const downloadLogo = () => {
    onAction("Generating branding assets...");
    const svgString = `
      <svg viewBox="0 0 100 100" width="500" height="500" xmlns="http://www.w3.org/2000/svg">
        <rect x="32" y="22" width="58" height="16" rx="8" fill="#FFFFFF" />
        <rect x="16" y="44" width="58" height="16" rx="8" fill="#FFFFFF" />
        <rect x="0" y="66" width="58" height="16" rx="8" fill="#FFFFFF" />
      </svg>
    `;

    const canvas = document.createElement('canvas');
    canvas.width = 500;
    canvas.height = 500;
    const ctx = canvas.getContext('2d');
    const img = new Image();
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
      if (ctx) {
        ctx.drawImage(img, 0, 0);
        const pngUrl = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.href = pngUrl;
        downloadLink.download = 'fluid-logo-white.png';
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
        URL.revokeObjectURL(url);
        onAction("Branding package exported");
      }
    };
    img.src = url;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(walletAddress);
    setCopied(true);
    onAction("Wallet address copied");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-10 animate-in fade-in duration-500 pb-24">
      <div className="flex flex-col">
        <h2 className="text-3xl font-black tracking-tight uppercase">Control Center</h2>
        <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mt-1">Configure your digital sovereignty</p>
      </div>
      
      {/* Profile Card Integrated */}
      <div className="glass p-8 rounded-[3rem] border border-white/10 flex flex-col md:flex-row items-center gap-6 relative overflow-hidden group">
        <div className="w-24 h-24 rounded-[2rem] border-4 border-indigo-500/20 p-1 relative z-10 shrink-0">
          <img src="https://picsum.photos/120/120?random=1" className="w-full h-full rounded-[1.8rem] object-cover" alt="avatar" />
          <div className="absolute -bottom-2 -right-2 bg-emerald-500 w-8 h-8 rounded-full flex items-center justify-center border-4 border-[#020617] shadow-xl">
            <Check className="w-4 h-4 text-white" />
          </div>
        </div>
        <div className="flex-1 text-center md:text-left space-y-2 relative z-10">
          <h3 className="text-2xl font-black uppercase tracking-tighter">Alexander Rivers</h3>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
            <code className="bg-slate-900/50 px-3 py-1 rounded-lg text-xs font-mono text-slate-400 border border-white/5">{shortAddress}</code>
            <button 
              onClick={handleCopy}
              className="p-1.5 glass rounded-lg hover:bg-white/10 transition-colors"
            >
              {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-500" />}
            </button>
          </div>
        </div>
        <button 
          onClick={() => setActiveModal('logout')}
          className="md:self-start p-3 glass rounded-2xl hover:bg-red-500/10 text-red-400 group-hover:scale-110 transition-all border border-red-500/10"
        >
          <LogOut className="w-5 h-5" />
        </button>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="space-y-6">
        <SettingsSection title="Appearance">
          <div className="p-5 flex flex-col gap-4">
             <div className="flex items-center gap-3 mb-2">
                <Sun className="w-4 h-4 text-slate-500" />
                <span className="text-xs font-black uppercase tracking-widest text-slate-500">Theme Preference</span>
             </div>
             <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'light', icon: <Sun className="w-4 h-4" />, label: 'Light' },
                  { id: 'dark', icon: <Moon className="w-4 h-4" />, label: 'Dark' },
                  { id: 'system', icon: <Monitor className="w-4 h-4" />, label: 'System' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setTheme(opt.id as any)}
                    className={`flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all ${theme === opt.id ? 'bg-indigo-500/20 border-indigo-500 text-indigo-400' : 'bg-slate-900/40 border-white/5 text-slate-500 hover:border-white/20'}`}
                  >
                    {opt.icon}
                    <span className="text-[10px] font-black uppercase tracking-widest">{opt.label}</span>
                  </button>
                ))}
             </div>
          </div>
        </SettingsSection>

        <SettingsSection title="Personal Identity">
          <SettingsItem icon={<User className="w-5 h-5" />} label="Edit Profile Details" sub="Avatar and Display Name" onClick={() => setActiveModal('profile')} />
          <SettingsItem icon={<Globe className="w-5 h-5" />} label="DApp Permissions" sub="12 active authorization tokens" onClick={() => setActiveModal('apps')} />
        </SettingsSection>

        <SettingsSection title="Security & Privacy">
          <SettingsItem icon={<Shield className="w-5 h-5" />} label="Biometric Protection" sub="Face ID and Touch ID" toggle toggleValue={biometricAuth} onToggle={() => { setBiometricAuth(!biometricAuth); onAction(`Biometrics ${!biometricAuth ? 'enabled' : 'disabled'}`); }} />
          <SettingsItem icon={<Lock className="w-5 h-5" />} label="View Backup Phrase" sub="Access your 24-word master key" onClick={() => setActiveModal('seed')} />
        </SettingsSection>

        <SettingsSection title="Resources">
          <div onClick={downloadLogo} className="flex items-center justify-between p-5 hover:bg-white/5 transition-colors cursor-pointer border-b last:border-b-0 border-white/5 group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform"><Download className="w-5 h-5" /></div>
              <div>
                <div className="font-bold text-sm">Branding Assets</div>
                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">High-res Fluid Logos</div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-700" />
          </div>
          <SettingsItem icon={<Bell className="w-5 h-5" />} label="Notification Center" sub="Manage transactional alerts" toggle toggleValue={pushNotifications} onToggle={() => { setPushNotifications(!pushNotifications); onAction(`Notifications ${!pushNotifications ? 'enabled' : 'disabled'}`); }} />
        </SettingsSection>
      </div>

      {activeModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#020617]/90 backdrop-blur-md animate-in fade-in duration-300">
          <div className="glass max-w-md w-full p-8 rounded-[3rem] border border-white/10 relative overflow-hidden">
            <button onClick={() => { setActiveModal(null); setShowSeed(false); }} className="absolute top-6 right-6 p-2 bg-slate-900 rounded-full hover:bg-slate-800 transition-colors">
              <X className="w-4 h-4 text-slate-500" />
            </button>
            {activeModal === 'profile' && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto bg-slate-800 rounded-full mb-4 border-4 border-indigo-500/20 p-1"><img src="https://picsum.photos/120/120?random=1" className="w-full h-full rounded-full object-cover" alt="avatar" /></div>
                  <h3 className="text-2xl font-black uppercase tracking-tighter">Edit Identity</h3>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5"><label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">Display Name</label><input type="text" defaultValue="Alexander Rivers" className="w-full bg-transparent font-bold outline-none" /></div>
                </div>
                <button onClick={() => { setActiveModal(null); onAction("Identity synced to blockchain"); }} className="w-full py-4 fluid-gradient rounded-2xl font-black uppercase tracking-widest text-xs">Finalize Updates</button>
              </div>
            )}
            {activeModal === 'apps' && (
              <div className="space-y-6">
                <h3 className="text-2xl font-black uppercase tracking-tighter">Authorized Apps</h3>
                <div className="max-h-60 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
                  {['FluidLend', 'Nexus Trade', 'YieldGenie', 'Artisan NFT'].map(app => (
                    <div key={app} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                      <div className="flex items-center gap-3"><span className="font-bold text-sm">{app}</span></div>
                      <button onClick={() => onAction(`Revoked session for ${app}`)} className="text-[10px] font-black text-red-400 hover:text-red-300 uppercase tracking-widest">Revoke</button>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {activeModal === 'seed' && (
              <div className="space-y-6 text-center">
                <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center mx-auto mb-2"><AlertTriangle className="w-10 h-10 text-amber-500" /></div>
                <h3 className="text-2xl font-black uppercase tracking-tighter">Vault Access</h3>
                <p className="text-xs text-slate-500 px-4">Never share these 24 words with anyone. Fluid staff will never ask for this key.</p>
                <div className={`p-6 bg-slate-900 rounded-3xl border border-white/10 font-mono text-sm leading-relaxed ${!showSeed ? 'blur-md select-none' : ''}`}>{mockSeed}</div>
                {!showSeed ? (
                  <button onClick={() => setShowSeed(true)} className="w-full py-4 bg-indigo-500 text-white rounded-2xl font-black uppercase tracking-widest text-xs">Reveal Phrase</button>
                ) : (
                  <button onClick={() => { navigator.clipboard.writeText(mockSeed); onAction("Vault key copied"); }} className="w-full py-4 glass rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2">Copy Key to Vault</button>
                )}
              </div>
            )}
            {activeModal === 'logout' && (
              <div className="space-y-8 py-4 text-center">
                <div className="w-20 h-20 mx-auto bg-red-500/10 rounded-full flex items-center justify-center mb-2"><AlertTriangle className="w-10 h-10 text-red-500" /></div>
                <h3 className="text-3xl font-black uppercase tracking-tighter">Sign Out?</h3>
                <p className="text-sm text-slate-500">Your local encrypted session will be cleared.</p>
                <div className="flex gap-4">
                  <button onClick={() => setActiveModal(null)} className="flex-1 py-4 glass rounded-2xl font-black uppercase tracking-widest text-xs">Cancel</button>
                  <button onClick={() => window.location.reload()} className="flex-1 py-4 bg-red-500 rounded-2xl font-black uppercase tracking-widest text-xs">Confirm</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const SettingsSection: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
  <div className="space-y-3">
    <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-600 ml-4">{title}</h3>
    <div className="glass rounded-[2.5rem] overflow-hidden border border-white/5">{children}</div>
  </div>
);

const SettingsItem: React.FC<{ icon: React.ReactNode, label: string, sub: string, toggle?: boolean, toggleValue?: boolean, onToggle?: () => void, onClick?: () => void }> = ({ icon, label, sub, toggle, toggleValue, onToggle, onClick }) => (
  <div onClick={toggle ? onToggle : onClick} className="flex items-center justify-between p-5 hover:bg-white/5 transition-colors cursor-pointer border-b last:border-b-0 border-white/5 group">
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-indigo-400 transition-colors">{icon}</div>
      <div>
        <div className="font-bold text-sm tracking-tight">{label}</div>
        <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{sub}</div>
      </div>
    </div>
    {toggle ? (
      <button className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${toggleValue ? 'bg-indigo-500' : 'bg-slate-700'}`}>
        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 ${toggleValue ? 'right-1' : 'left-1'}`}></div>
      </button>
    ) : <ChevronRight className="w-5 h-5 text-slate-700 group-hover:text-slate-400" />}
  </div>
);

export default Settings;
