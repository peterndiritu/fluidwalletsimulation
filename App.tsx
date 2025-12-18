
import React, { useState, useEffect, useRef } from 'react';
import { 
  Wallet, 
  ArrowLeftRight, 
  CreditCard, 
  LayoutGrid, 
  Settings as SettingsIcon, 
  Bell,
  ChevronDown,
  Check,
  User,
  Copy,
  LogOut,
  X,
  Info,
  DollarSign,
  Landmark,
  Zap,
  Shield,
  Gift
} from 'lucide-react';
import WalletDashboard from './components/WalletDashboard';
import Dex from './components/Dex';
import CryptoCard from './components/CryptoCard';
import DAppBrowser from './components/DAppBrowser';
import FiatBridge from './components/FiatBridge';
import Settings from './components/Settings';
import SecurityOverlay from './components/SecurityOverlay';
import FluidLogo from './components/FluidLogo';
import { NavTab, Token } from './types';
import { INITIAL_TOKENS } from './constants';

const NETWORKS = [
  { id: 'fluid-mainnet', name: 'Fluid Mainnet', color: 'emerald' },
  { id: 'fluid-testnet', name: 'Fluid Testnet', color: 'amber' },
  { id: 'ethereum', name: 'Ethereum', color: 'blue' },
  { id: 'solana', name: 'Solana', color: 'purple' },
];

const MOCK_NOTIFICATIONS = [
  { id: 1, title: 'Swap Successful', desc: '500 USDC swapped for 42.1 FLUID', time: '2m ago', icon: <Zap className="w-4 h-4 text-emerald-400" />, read: false },
  { id: 2, title: 'Security Alert', desc: 'New login detected from New York, US', time: '1h ago', icon: <Shield className="w-4 h-4 text-amber-400" />, read: false },
  { id: 3, title: 'Referral Bonus', desc: 'You received 10 FLUID for inviting Alex', time: '5h ago', icon: <Gift className="w-4 h-4 text-pink-400" />, read: true },
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavTab>('wallet');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [tokens, setTokens] = useState<Token[]>(INITIAL_TOKENS);
  const [currentNetwork, setCurrentNetwork] = useState(NETWORKS[0]);
  const [showNetworkMenu, setShowNetworkMenu] = useState(false);
  const [showNotificationMenu, setShowNotificationMenu] = useState(false);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const [toast, setToast] = useState<{message: string, type: 'success' | 'info'} | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>(() => {
    return (localStorage.getItem('fluid-theme') as any) || 'dark';
  });
  
  const networkMenuRef = useRef<HTMLDivElement>(null);
  const notificationMenuRef = useRef<HTMLDivElement>(null);

  const walletAddress = "0x7F219318391283921839218392183B92";
  const totalBalance = tokens.reduce((acc, t) => acc + (t.balance * t.price), 0);
  const unreadCount = notifications.filter(n => !n.read).length;

  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const updateBalance = (tokenId: string, amount: number) => {
    setTokens(prev => prev.map(t => t.id === tokenId ? { ...t, balance: t.balance + amount } : t));
    if (amount > 0) showToast(`Received ${amount.toFixed(2)} assets`, 'success');
  };

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      root.className = systemTheme;
    } else {
      root.className = theme;
    }
    localStorage.setItem('fluid-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (networkMenuRef.current && !networkMenuRef.current.contains(event.target as Node)) setShowNetworkMenu(false);
      if (notificationMenuRef.current && !notificationMenuRef.current.contains(event.target as Node)) setShowNotificationMenu(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'wallet': return <WalletDashboard tokens={tokens} totalBalance={totalBalance} onAction={showToast} />;
      case 'dex': return <Dex tokens={tokens} onSwap={updateBalance} />;
      case 'card': return <CryptoCard totalBalance={totalBalance} />;
      case 'dapps': return <DAppBrowser onAction={showToast} />;
      case 'fiat': return <FiatBridge onAction={updateBalance} />;
      case 'settings': return <Settings onAction={showToast} theme={theme} setTheme={setTheme} walletAddress={walletAddress} />;
      default: return <WalletDashboard tokens={tokens} totalBalance={totalBalance} onAction={showToast} />;
    }
  };

  if (!isAuthenticated) return <SecurityOverlay onAuthenticated={() => setIsAuthenticated(true)} />;

  return (
    <div className={`flex flex-col h-screen overflow-hidden ${theme === 'light' ? 'bg-slate-50 text-slate-900' : 'bg-[#020617] text-slate-100'}`}>
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] animate-in slide-in-from-top-4 duration-300">
          <div className={`glass px-6 py-3 rounded-2xl flex items-center gap-3 border shadow-2xl ${toast.type === 'success' ? 'border-emerald-500/50' : 'border-indigo-500/50'}`}>
            {toast.type === 'success' ? <Check className="w-4 h-4 text-emerald-400" /> : <Info className="w-4 h-4 text-indigo-400" />}
            <span className="text-xs font-black uppercase tracking-widest">{toast.message}</span>
            <button onClick={() => setToast(null)}><X className="w-3 h-3 text-slate-500" /></button>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 glass sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 flex items-center justify-center px-1">
            <FluidLogo className={`w-full h-full ${theme === 'light' ? 'text-indigo-600' : 'text-white'}`} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Fluid Wallet</h1>
            <div className="relative" ref={networkMenuRef}>
              <button 
                onClick={() => setShowNetworkMenu(!showNetworkMenu)}
                className={`flex items-center gap-1.5 text-[10px] font-bold bg-${currentNetwork.color}-400/10 text-${currentNetwork.color}-400 px-2 py-0.5 rounded-full border border-${currentNetwork.color}-400/20 hover:bg-${currentNetwork.color}-400/20 transition-all uppercase tracking-widest`}
              >
                <span className={`w-1.5 h-1.5 bg-${currentNetwork.color}-400 rounded-full animate-pulse`}></span>
                {currentNetwork.name}
                <ChevronDown className={`w-2.5 h-2.5 transition-transform duration-300 ${showNetworkMenu ? 'rotate-180' : ''}`} />
              </button>
              {showNetworkMenu && (
                <div className="absolute top-full left-0 mt-2 w-48 glass rounded-2xl border border-white/10 overflow-hidden z-[60] shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                  <div className="p-2 space-y-1">
                    {NETWORKS.map((net) => (
                      <button
                        key={net.id}
                        onClick={() => { setCurrentNetwork(net); setShowNetworkMenu(false); showToast(`Switched to ${net.name}`, 'info'); }}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${currentNetwork.id === net.id ? 'bg-indigo-500/20 text-indigo-400' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
                      >
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full bg-${net.color}-400`}></div>
                          {net.name}
                        </div>
                        {currentNetwork.id === net.id && <Check className="w-3.5 h-3.5" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative" ref={notificationMenuRef}>
            <button 
              onClick={() => setShowNotificationMenu(!showNotificationMenu)}
              className="p-2 glass rounded-full relative hover:bg-white/5 transition-colors group active:scale-95"
            >
              <Bell className={`w-5 h-5 transition-colors ${showNotificationMenu ? 'text-indigo-400' : 'text-slate-400 group-hover:text-slate-200'}`} />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-indigo-500 rounded-full border-2 border-[#020617] animate-pulse"></span>
              )}
            </button>
            {showNotificationMenu && (
              <div className="absolute top-full right-0 mt-2 w-80 glass rounded-[2rem] border border-white/10 overflow-hidden z-[60] shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                <div className="p-4 border-b border-white/5 flex items-center justify-between">
                  <h3 className="text-sm font-black uppercase tracking-widest">Notifications</h3>
                  <button onClick={markAllRead} className="text-[10px] font-black text-indigo-400 uppercase tracking-widest hover:text-indigo-300 transition-colors">Mark all read</button>
                </div>
                <div className="max-h-96 overflow-y-auto custom-scrollbar">
                  {notifications.length > 0 ? (
                    notifications.map((n) => (
                      <div key={n.id} className={`p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer relative ${!n.read ? 'bg-indigo-500/5' : ''}`}>
                        {!n.read && <div className="absolute top-4 right-4 w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>}
                        <div className="flex gap-3">
                          <div className="w-8 h-8 rounded-lg glass border border-white/5 flex items-center justify-center shrink-0">
                            {n.icon}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-200">{n.title}</p>
                            <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">{n.desc}</p>
                            <p className="text-[9px] text-slate-600 mt-1 uppercase font-black">{n.time}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-12 text-center">
                      <Bell className="w-12 h-12 text-slate-800 mx-auto mb-4" />
                      <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">No new updates</p>
                    </div>
                  )}
                </div>
                <div className="p-3 bg-slate-900/50 text-center">
                   <button className="text-[10px] font-black text-slate-500 uppercase tracking-widest hover:text-white transition-colors">View Activity Log</button>
                </div>
              </div>
            )}
          </div>
          
          <button 
            onClick={() => setActiveTab('settings')}
            className={`p-2 glass rounded-full hover:bg-white/5 transition-colors group active:scale-95 ${activeTab === 'settings' ? 'text-indigo-400 bg-indigo-500/10' : 'text-slate-400'}`}
          >
            <SettingsIcon className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto pb-24 md:pb-0 custom-scrollbar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">{renderContent()}</div>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 glass md:relative md:flex md:w-full md:bottom-auto border-t md:border-t-0 md:border-b border-white/5 px-4 z-40">
        <div className="flex justify-around items-center h-20 md:max-w-xl md:mx-auto md:h-16 w-full">
          {[
            { id: 'wallet', icon: <Wallet className="w-6 h-6" />, label: 'Wallet' },
            { id: 'dex', icon: <ArrowLeftRight className="w-6 h-6" />, label: 'Swap' },
            { id: 'card', icon: <CreditCard className="w-6 h-6" />, label: 'Card' },
            { id: 'dapps', icon: <LayoutGrid className="w-6 h-6" />, label: 'DApps' },
            { id: 'fiat', icon: <Landmark className="w-6 h-6" />, label: 'Bridge' }
          ].map(tab => (
            <NavButton key={tab.id} active={activeTab === tab.id} onClick={() => setActiveTab(tab.id as NavTab)} icon={tab.icon} label={tab.label} />
          ))}
        </div>
      </nav>
    </div>
  );
};

const NavButton: React.FC<{active: boolean, onClick: () => void, icon: React.ReactNode, label: string}> = ({ active, onClick, icon, label }) => (
  <button onClick={onClick} className={`flex flex-col items-center justify-center transition-all duration-300 group ${active ? 'text-indigo-400' : 'text-slate-500 hover:text-slate-300'}`}>
    <div className={`p-2 rounded-xl transition-all duration-300 ${active ? 'bg-indigo-500/20 scale-110' : 'bg-transparent group-hover:bg-white/5'}`}>{icon}</div>
    <span className={`text-[10px] mt-1 font-semibold uppercase tracking-wider ${active ? 'opacity-100' : 'opacity-0 md:opacity-100'}`}>{label}</span>
  </button>
);

export default App;
