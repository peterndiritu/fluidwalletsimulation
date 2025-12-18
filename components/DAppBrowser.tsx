
import React, { useState } from 'react';
import { 
  ExternalLink, 
  Globe, 
  Layout, 
  Search, 
  Sparkles, 
  Loader2, 
  Zap, 
  ArrowLeft, 
  ArrowRight,
  X, 
  Server, 
  Database, 
  Activity, 
  ShieldCheck, 
  Plus, 
  Check,
  HardDrive,
  BarChart3,
  Clock
} from 'lucide-react';
import FluidLogo from './FluidLogo';

const DAPPS = [
  { name: 'FluidLend', category: 'Lending', icon: '🏦', desc: 'Algorithm-driven borrowing with 0% interest.', users: '124k' },
  { name: 'Nexus Trade', category: 'Perpetuals', icon: '📈', desc: 'Up to 100x leverage with deep liquidity.', users: '82k' },
  { name: 'FluidDAO', category: 'Governance', icon: '⚖️', desc: 'Direct democracy for the Fluidweb ecosystem.', users: '45k' },
  { name: 'Artisan NFT', category: 'Collectibles', icon: '🎨', desc: 'Premium launchpad for digital artisans.', users: '190k' },
  { name: 'SocialMesh', category: 'Social', icon: '🌐', desc: 'Decentralized identity and social graph.', users: '65k' },
  { name: 'YieldGenie', category: 'Optimizer', icon: '🧞', desc: 'Auto-compounding for multi-chain pools.', users: '12k' },
];

const INITIAL_SITES = [
  { id: 's1', domain: 'alex.fluid', status: 'Online', traffic: '1.2k', storage: '450MB', lastSync: '2m ago' },
  { id: 's2', domain: 'rivers-art.web', status: 'Online', traffic: '842', storage: '1.2GB', lastSync: '15m ago' },
];

interface DAppBrowserProps {
  onAction: (msg: string) => void;
}

const DAppBrowser: React.FC<DAppBrowserProps> = ({ onAction }) => {
  const [activeTab, setActiveTab] = useState<'explore' | 'hosting'>('explore');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDApp, setActiveDApp] = useState<typeof DAPPS[0] | null>(null);
  const [launchStep, setLaunchStep] = useState<'idle' | 'connecting' | 'launched'>('idle');
  
  // Hosting States
  const [domainSearch, setDomainSearch] = useState('');
  const [mySites, setMySites] = useState(INITIAL_SITES);
  const [isSearchingDomain, setIsSearchingDomain] = useState(false);
  const [foundDomain, setFoundDomain] = useState<{name: string, price: number} | null>(null);

  const filteredDApps = DAPPS.filter(app => 
    app.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    app.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleLaunch = (app: typeof DAPPS[0]) => {
    setActiveDApp(app);
    setLaunchStep('connecting');
    setTimeout(() => {
      setLaunchStep('launched');
      onAction(`Connected to ${app.name} node`);
    }, 2500);
  };

  const closeDApp = () => {
    setActiveDApp(null);
    setLaunchStep('idle');
  };

  const checkDomainAvailability = () => {
    if (!domainSearch) return;
    setIsSearchingDomain(true);
    setTimeout(() => {
      setIsSearchingDomain(false);
      const isFluid = domainSearch.toLowerCase().endsWith('.fluid');
      setFoundDomain({
        name: domainSearch.includes('.') ? domainSearch : `${domainSearch}.fluid`,
        price: isFluid || !domainSearch.includes('.') ? 0 : 25
      });
    }, 1500);
  };

  const purchaseDomain = () => {
    if (!foundDomain) return;
    const newSite = {
      id: Math.random().toString(),
      domain: foundDomain.name,
      status: 'Deploying',
      traffic: '0',
      storage: '0MB',
      lastSync: 'Now'
    };
    setMySites([newSite, ...mySites]);
    onAction(`Domain ${foundDomain.name} registered via Parmaweb`);
    setFoundDomain(null);
    setDomainSearch('');
    
    // Simulate deployment completion
    setTimeout(() => {
      setMySites(prev => prev.map(s => s.id === newSite.id ? { ...s, status: 'Online' } : s));
    }, 5000);
  };

  if (activeDApp) {
    return (
      <div className="h-full flex flex-col space-y-6 animate-in zoom-in-95 duration-500 pb-20">
        <div className="flex items-center justify-between glass p-4 rounded-3xl border-white/10">
          <div className="flex items-center gap-4">
            <button onClick={closeDApp} className="p-2 hover:bg-white/5 rounded-xl transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3">
              <span className="text-2xl">{activeDApp.icon}</span>
              <div>
                <h3 className="font-black uppercase tracking-tighter text-sm">{activeDApp.name}</h3>
                <p className="text-[10px] text-emerald-400 font-black uppercase tracking-widest flex items-center gap-1">
                   <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                   Fluidweb Protected
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-slate-900 rounded-xl border border-white/5 font-mono text-[10px] text-slate-500">
              fluid://{activeDApp.name.toLowerCase()}.web
            </div>
            <button onClick={closeDApp} className="p-2 hover:bg-red-500/10 rounded-xl text-red-500"><X className="w-5 h-5" /></button>
          </div>
        </div>

        <div className="flex-1 glass rounded-[3rem] border-white/5 overflow-hidden relative flex flex-col items-center justify-center p-12 text-center min-h-[400px]">
          {launchStep === 'connecting' ? (
            <div className="space-y-6">
              <div className="relative mx-auto w-24 h-24">
                <Loader2 className="w-24 h-24 text-indigo-500 animate-spin" />
                <Zap className="absolute inset-0 m-auto w-10 h-10 text-indigo-400 fill-indigo-400/20" />
              </div>
              <div className="space-y-2">
                <h4 className="text-2xl font-black uppercase tracking-tighter">Initializing Node</h4>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em]">Locating distributed shards for {activeDApp.name}...</p>
              </div>
            </div>
          ) : (
            <div className="space-y-8 max-w-lg">
              <div className="text-8xl animate-bounce">{activeDApp.icon}</div>
              <div className="space-y-2">
                <h4 className="text-4xl font-black uppercase tracking-tighter">{activeDApp.name}</h4>
                <p className="text-slate-400 text-sm font-medium leading-relaxed">
                  Welcome to the {activeDApp.name} decentralized interface. Your wallet is currently connected with read/write permissions via Fluid-Protcol-Bridge.
                </p>
              </div>
              <div className="flex gap-4">
                 <button className="flex-1 py-4 fluid-gradient rounded-2xl font-black uppercase tracking-widest text-xs">Enter Dashboard</button>
                 <button className="flex-1 py-4 glass rounded-2xl font-black uppercase tracking-widest text-xs border-white/10">Documentation</button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-in slide-in-from-right-10 duration-500">
      {/* View Switcher */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h2 className="text-4xl font-black tracking-tighter uppercase flex items-center gap-3">
            {activeTab === 'explore' ? 'Fluid Explorer' : 'Parmaweb Hosting'}
            <Sparkles className="w-8 h-8 text-pink-500 animate-pulse" />
          </h2>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mt-1">
            {activeTab === 'explore' ? 'Decentralized App ecosystem' : 'Manage your own corner of Fluidweb'}
          </p>
        </div>
        <div className="glass p-1 rounded-2xl border border-white/5 flex gap-1">
          <button 
            onClick={() => setActiveTab('explore')}
            className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'explore' ? 'bg-indigo-500 text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}
          >
            Explore
          </button>
          <button 
            onClick={() => setActiveTab('hosting')}
            className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'hosting' ? 'bg-indigo-500 text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}
          >
            Hosting
          </button>
        </div>
      </div>

      {activeTab === 'explore' ? (
        <>
          <div className="relative w-full">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search fluid:// domain..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900/50 border border-white/5 py-5 pl-16 pr-4 rounded-3xl outline-none focus:border-indigo-500/50 transition-colors text-lg"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDApps.map((app) => (
              <div key={app.name} onClick={() => handleLaunch(app)} className="glass p-6 rounded-[2.5rem] border border-white/5 hover:border-indigo-500/30 transition-all group cursor-pointer relative overflow-hidden active:scale-95 shadow-xl">
                <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink className="w-4 h-4 text-slate-500" />
                </div>
                <div className="flex items-start gap-5 mb-6">
                  <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform shadow-inner border border-white/5">
                    {app.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-black group-hover:text-indigo-400 transition-colors tracking-tight uppercase">{app.name}</h3>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{app.category}</span>
                  </div>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed mb-6 font-medium">{app.desc}</p>
                <div className="flex items-center justify-between pt-5 border-t border-white/5">
                  <div className="flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Live on Fluidweb</span>
                  </div>
                  <span className="text-[9px] font-black bg-indigo-500/10 text-indigo-400 px-3 py-1 rounded-full uppercase tracking-widest">{app.users} users</span>
                </div>
              </div>
            ))}

            <div onClick={() => setActiveTab('hosting')} className="border-2 border-dashed border-white/10 rounded-[2.5rem] flex flex-col items-center justify-center p-10 text-center group hover:border-indigo-500/30 transition-all cursor-pointer bg-slate-900/10 hover:bg-indigo-500/5">
              <div className="w-14 h-14 bg-slate-800/50 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-indigo-500/10 transition-colors shadow-lg">
                <Layout className="w-7 h-7 text-slate-600 group-hover:text-indigo-400" />
              </div>
              <h4 className="font-black uppercase tracking-tighter text-slate-300">Host your own DApp</h4>
              <p className="text-[10px] text-slate-500 mt-2 font-bold uppercase tracking-widest">Powered by Parmaweb Hosting</p>
            </div>
          </div>
        </>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Domain Search & Registry */}
          <div className="lg:col-span-1 space-y-8">
            <div className="glass p-8 rounded-[3rem] border border-white/10 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center">
                  <Globe className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <h3 className="text-lg font-black tracking-tight uppercase">Domain Registry</h3>
                  <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Check availability</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Search name..."
                    value={domainSearch}
                    onChange={(e) => setDomainSearch(e.target.value)}
                    className="w-full bg-slate-900/50 border border-white/5 py-4 pl-4 pr-12 rounded-2xl outline-none focus:border-indigo-500/50 transition-all font-bold"
                  />
                  <button 
                    onClick={checkDomainAvailability}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 hover:bg-white/5 rounded-xl transition-colors"
                  >
                    {isSearchingDomain ? <Loader2 className="w-5 h-5 text-indigo-500 animate-spin" /> : <ArrowRight className="w-5 h-5 text-indigo-400" />}
                  </button>
                </div>

                {foundDomain && (
                  <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl flex items-center justify-between animate-in slide-in-from-top-4 duration-300">
                    <div>
                      <div className="text-xs font-black uppercase tracking-widest text-indigo-400">Domain Available</div>
                      <div className="text-lg font-black tracking-tight">{foundDomain.name}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Price</div>
                      <button 
                        onClick={purchaseDomain}
                        className="px-4 py-1.5 bg-indigo-500 text-white rounded-lg font-black text-[10px] uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-lg"
                      >
                        {foundDomain.price === 0 ? 'FREE' : `${foundDomain.price} FLUID`}
                      </button>
                    </div>
                  </div>
                )}

                <div className="pt-4 space-y-3">
                   <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-slate-500 px-1">
                     <span>Extension</span>
                     <span>Cost</span>
                   </div>
                   <div className="space-y-1">
                     <div className="flex justify-between items-center p-3 bg-white/5 rounded-xl border border-white/5">
                        <span className="font-bold text-xs">.fluid</span>
                        <span className="text-[10px] font-black text-emerald-400">0 FLUID</span>
                     </div>
                     <div className="flex justify-between items-center p-3 bg-white/5 rounded-xl border border-white/5 opacity-60">
                        <span className="font-bold text-xs">.web / .com</span>
                        <span className="text-[10px] font-black text-slate-400">25 FLUID</span>
                     </div>
                   </div>
                </div>
              </div>
            </div>

            <div className="glass p-8 rounded-[3rem] border border-white/10 space-y-6">
               <div className="flex items-center gap-3">
                  <Activity className="w-5 h-5 text-emerald-400" />
                  <h3 className="text-sm font-black uppercase tracking-widest">Global Status</h3>
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-900/50 p-4 rounded-2xl border border-white/5">
                    <div className="text-[9px] font-black text-slate-500 uppercase mb-1">Nodes Active</div>
                    <div className="text-xl font-black">12,482</div>
                  </div>
                  <div className="bg-slate-900/50 p-4 rounded-2xl border border-white/5">
                    <div className="text-[9px] font-black text-slate-500 uppercase mb-1">Uptime</div>
                    <div className="text-xl font-black text-emerald-400">99.99%</div>
                  </div>
               </div>
            </div>
          </div>

          {/* Managed Sites Dashboard */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between px-2">
              <h3 className="text-xl font-black uppercase tracking-tighter">My Hosted Sites</h3>
              <div className="flex items-center gap-2 text-[10px] font-black text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
                <Server className="w-3 h-3" /> Parmaweb Core v4.1
              </div>
            </div>

            <div className="space-y-4">
              {mySites.map(site => (
                <div key={site.id} className="glass p-8 rounded-[3rem] border border-white/10 group hover:border-indigo-500/30 transition-all shadow-2xl relative overflow-hidden">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
                    <div className="flex items-center gap-5">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border border-white/10 ${site.status === 'Deploying' ? 'bg-amber-500/10 animate-pulse' : 'bg-emerald-500/10'}`}>
                         <Database className={`w-7 h-7 ${site.status === 'Deploying' ? 'text-amber-500' : 'text-emerald-500'}`} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-2xl font-black tracking-tight">{site.domain}</h4>
                          <span className={`text-[8px] font-black uppercase tracking-[0.2em] px-2 py-0.5 rounded-full border ${site.status === 'Online' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-amber-500/10 text-amber-500 border-amber-500/20'}`}>
                            {site.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 mt-2 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Sync: {site.lastSync}</span>
                          <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3 text-indigo-500" /> SSL Active</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button className="px-5 py-2.5 glass border-white/10 hover:bg-white/5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">Configure</button>
                      <button className="px-5 py-2.5 fluid-gradient rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg shadow-indigo-500/20">Launch Site</button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-white/5 relative z-10">
                    <MetricCard icon={<BarChart3 className="w-4 h-4" />} label="Traffic" value={site.traffic} sub="Weekly Visitors" />
                    <MetricCard icon={<HardDrive className="w-4 h-4" />} label="Storage" value={site.storage} sub="Distributed SSD" />
                    <MetricCard icon={<Activity className="w-4 h-4" />} label="Bandwidth" value="Unlimited" sub="Fluid Network" />
                    <MetricCard icon={<Plus className="w-4 h-4" />} label="Gateways" value="7/12" sub="Global Entry Points" />
                  </div>

                  {/* Shimmer background for deploying sites */}
                  {site.status === 'Deploying' && <div className="absolute inset-0 shimmer opacity-10 pointer-events-none"></div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const MetricCard: React.FC<{ icon: React.ReactNode, label: string, value: string, sub: string }> = ({ icon, label, value, sub }) => (
  <div className="space-y-1">
    <div className="flex items-center gap-2 text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">
      {icon} {label}
    </div>
    <div className="text-xl font-black text-white">{value}</div>
    <div className="text-[8px] font-bold text-slate-600 uppercase tracking-widest">{sub}</div>
  </div>
);

export default DAppBrowser;
