import React, { useState, useEffect } from 'react';
import { 
  Plus, Settings, Play, Pause, Trash2, Edit3, 
  Save, AlertTriangle, MessageSquare, 
  Terminal, BarChart3, TrendingUp, Shield, Activity, 
  ArrowRight, CheckCircle, Smartphone, Globe, Cpu, Copy,
  Zap, Users, Monitor, Wifi, Lock, ChevronRight, Download, Server, Key, RotateCcw,
  X, ChevronLeft, Sparkles, Edit2, AlertCircle, Check, Filter, Target, Hash, PlayCircle,
  Percent, DollarSign, Sliders, AlertOctagon, Umbrella, FileText, ExternalLink,
  ShoppingBag, Star, Languages, MessageCircle, CreditCard, Upload, Coins, Wallet, Ticket, PauseCircle, Handshake, ArrowUpRight, ArrowDownRight, Briefcase
} from 'lucide-react';
import { User, Channel, ParsedSignal, SignalProvider, AdmissionType } from '../types';
import { parseSignalWithAI } from '../services/geminiService';

// --- Components ---

const Card: React.FC<{ children: React.ReactNode; className?: string; hoverEffect?: boolean; onClick?: () => void }> = ({ children, className = '', hoverEffect = false, onClick }) => (
  <div onClick={onClick} className={`bg-white dark:bg-dark-card rounded-xl border border-gray-200 dark:border-gray-800 p-6 ${hoverEffect ? 'shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer' : 'shadow-sm'} ${className}`}>
    {children}
  </div>
);

const SectionHeader: React.FC<{ title: string; desc: string; action?: React.ReactNode }> = ({ title, desc, action }) => (
  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
    <div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h2>
      <p className="text-gray-500 dark:text-gray-400 mt-1">{desc}</p>
    </div>
    {action}
  </div>
);

const Badge: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${className}`}>
    {children}
  </span>
);

// --- Views ---

// 1. System Overview
export const HomeView: React.FC<{ user: User; onNavigate: (tab: string, params?: any) => void }> = ({ user, onNavigate }) => {
  const [sources, setSources] = useState([
    { id: 1, name: "Gold Scalper VIP", type: "telegram", status: "active" },
    { id: 2, name: "Falcon EA - MT4", type: "strategy", status: "paused" },
    { id: 3, name: "Crypto Whale Alert", type: "telegram", status: "active" }
  ]);

  // Analytics Modal State
  const [activeAnalytics, setActiveAnalytics] = useState<'signals' | 'profit' | 'channels' | 'providers' | null>(null);
  
  // Profit History Filter State
  const [historyFilter, setHistoryFilter] = useState({ account: 'All', source: 'All' });

  // Modal State for HomeView (Ticket)
  const [selectedTicketSource, setSelectedTicketSource] = useState<{ id: number, name: string } | null>(null);
  const [ticketForm, setTicketForm] = useState({ name: '', email: '', telegram: '', message: '' });

  const toggleSource = (id: number) => {
    setSources(sources.map(s => s.id === id ? {...s, status: s.status === 'active' ? 'paused' : 'active'} : s));
  };

  const deleteSource = (id: number) => {
    if(window.confirm('Are you sure you want to delete this connection?')) {
      setSources(sources.filter(s => s.id !== id));
    }
  };

  const openTicket = (source: { id: number, name: string }) => {
    setSelectedTicketSource(source);
    setTicketForm({ name: '', email: '', telegram: '', message: '' });
  };

  // Mock Data for Analytics
  const openSignals = [
    { id: 1, symbol: 'XAUUSD', type: 'BUY', entry: 2030.50, current: 2035.10, profit: 460, source: 'Gold Scalper VIP' },
    { id: 2, symbol: 'EURUSD', type: 'SELL', entry: 1.0950, current: 1.0920, profit: 300, source: 'Falcon EA' },
    { id: 3, symbol: 'BTCUSD', type: 'BUY', entry: 65000, current: 65200, profit: 200, source: 'Crypto Whale Alert' },
  ];

  const tradeHistory = [
    { id: 1, date: '2024-03-15 10:30', symbol: 'XAUUSD', type: 'BUY', lots: 0.1, entry: 2020, exit: 2030, profit: 1000, source: 'Gold Scalper VIP', account: 'MT4-8821' },
    { id: 2, date: '2024-03-15 11:00', symbol: 'GBPUSD', type: 'SELL', lots: 0.05, entry: 1.2750, exit: 1.2780, profit: -150, source: 'Falcon EA', account: 'MT5-9932' },
    { id: 3, date: '2024-03-14 14:20', symbol: 'US30', type: 'BUY', lots: 0.02, entry: 39000, exit: 39100, profit: 200, source: 'Gold Scalper VIP', account: 'MT4-8821' },
    { id: 4, date: '2024-03-14 09:00', symbol: 'EURUSD', type: 'SELL', lots: 0.1, entry: 1.0900, exit: 1.0850, profit: 500, source: 'Forex Kings', account: 'MT4-8821' },
  ];

  const channelStats = [
    { id: 1, name: 'Gold Scalper VIP', winRate: 78, totalSignals: 120, avgPips: 45, status: 'Active' },
    { id: 2, name: 'Crypto Whale Alert', winRate: 65, totalSignals: 80, avgPips: 120, status: 'Active' },
    { id: 3, name: 'Forex Kings', winRate: 55, totalSignals: 200, avgPips: 15, status: 'Paused' },
  ];

  const providerStats = [
    { id: 1, name: 'Falcon EA', profitShare: '20%', totalProfit: 4500, followers: 120 },
    { id: 2, name: 'Alpha Strategy', profitShare: '30%', totalProfit: 8200, followers: 340 },
  ];

  // Calculations for Net Profit View
  const filteredHistory = tradeHistory.filter(t => 
    (historyFilter.account === 'All' || t.account === historyFilter.account) &&
    (historyFilter.source === 'All' || t.source === historyFilter.source)
  );
  
  const totalProfit = filteredHistory.filter(t => t.profit > 0).reduce((acc, t) => acc + t.profit, 0);
  const totalLoss = filteredHistory.filter(t => t.profit < 0).reduce((acc, t) => acc + Math.abs(t.profit), 0);
  const netProfit = totalProfit - totalLoss;

  return (
    <div className="space-y-8">
      
      {/* Welcome Container */}
      <div className="bg-gradient-to-r from-indigo-900 to-purple-900 rounded-2xl p-6 md:p-8 text-white shadow-xl relative overflow-hidden">
         <div className="absolute -top-10 -right-10 p-4 opacity-10">
            <Zap className="h-64 w-64 rotate-12" />
         </div>
         <div className="relative z-10">
           <div className="flex justify-between items-start mb-6">
             <h1 className="text-2xl md:text-3xl font-bold">Welcome back, {user.name}</h1>
             {/* System Status Moved Here */}
             <div className="bg-black/30 backdrop-blur-md border border-green-500/50 px-3 py-1.5 rounded-full flex items-center shadow-lg">
                <div className="relative flex h-3 w-3 mr-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-green-300 font-bold uppercase tracking-wider leading-none">System Status</span>
                  <span className="text-xs font-bold text-white leading-none mt-0.5">Running</span>
                </div>
             </div>
           </div>

           {/* Metrics Grid: Plan, License, Expiry Side-by-Side on Mobile */}
           <div className="grid grid-cols-3 gap-2 md:gap-6">
              <div className="bg-white/10 px-3 py-3 md:px-5 md:py-4 rounded-xl backdrop-blur-md border border-white/10 shadow-lg flex flex-col justify-center">
                 <span className="text-indigo-200 block text-[10px] md:text-xs uppercase tracking-wider mb-1 font-semibold truncate">Current Plan</span>
                 <span className="font-bold text-sm md:text-lg capitalize flex items-center gap-1 md:gap-2 truncate">
                   {user.plan}
                   {user.plan === 'pro' && <Zap className="h-3 w-3 md:h-4 md:w-4 text-yellow-400 fill-yellow-400 shrink-0" />}
                 </span>
              </div>
              <div className="bg-white/10 px-3 py-3 md:px-5 md:py-4 rounded-xl backdrop-blur-md border border-white/10 shadow-lg flex flex-col justify-center">
                 <span className="text-indigo-200 block text-[10px] md:text-xs uppercase tracking-wider mb-1 font-semibold truncate">License Key</span>
                 <span className="font-mono font-bold text-xs md:text-lg tracking-wide truncate">{user.licenseKey}</span>
              </div>
              <div className="bg-white/10 px-3 py-3 md:px-5 md:py-4 rounded-xl backdrop-blur-md border border-white/10 shadow-lg flex flex-col justify-center">
                 <span className="text-indigo-200 block text-[10px] md:text-xs uppercase tracking-wider mb-1 font-semibold truncate">Expiry Date</span>
                 <span className="font-bold text-xs md:text-lg truncate">{user.expiryDate || 'Lifetime'}</span>
              </div>
           </div>
         </div>
      </div>

      {/* Connection Wizard */}
      <div>
        <SectionHeader 
            title="Connection Wizard" 
            desc="Quickly connect your trading platforms and signal sources." 
        />
        <div className="grid grid-cols-3 gap-3 md:gap-6">
            {/* Telegram */}
            <div 
              onClick={() => onNavigate('wizard')} 
              className="bg-gradient-to-r from-indigo-900 to-purple-900 border-b-4 border-b-blue-500 border-t border-white/10 p-4 rounded-xl flex flex-col items-center justify-center text-center cursor-pointer shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-2 opacity-10">
                <MessageSquare className="h-16 w-16 -rotate-12 text-white" />
              </div>
              <div className="bg-white/10 backdrop-blur-md p-3 rounded-full mb-3 group-hover:scale-110 group-hover:bg-white/20 transition-all duration-300 shadow-inner">
                  <MessageSquare className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-sm text-white">Telegram</span>
              <span className="text-[10px] uppercase tracking-wider text-blue-200 font-bold mt-1">Connect Now</span>
            </div>

            {/* MetaTrader */}
            <div
              onClick={() => onNavigate('metatrader-wizard')}
              className="bg-gradient-to-r from-indigo-900 to-purple-900 border-b-4 border-b-green-500 border-t border-white/10 p-4 rounded-xl flex flex-col items-center justify-center text-center cursor-pointer shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-2 opacity-10">
                <BarChart3 className="h-16 w-16 -rotate-12 text-white" />
              </div>
              <div className="bg-white/10 backdrop-blur-md p-3 rounded-full mb-3 group-hover:scale-110 group-hover:bg-white/20 transition-all duration-300 shadow-inner">
                  <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-sm text-white">MetaTrader 4/5</span>
              <span className="text-[10px] uppercase tracking-wider text-green-300 font-bold mt-1">Connect Now</span>
            </div>

            {/* cTrader */}
            <div 
              onClick={() => onNavigate('destinations')}
              className="bg-gradient-to-r from-indigo-900 to-purple-900 border-b-4 border-b-orange-500 border-t border-white/10 p-4 rounded-xl flex flex-col items-center justify-center text-center cursor-pointer shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-2 opacity-10">
                <Globe className="h-16 w-16 -rotate-12 text-white" />
              </div>
              <div className="bg-white/10 backdrop-blur-md p-3 rounded-full mb-3 group-hover:scale-110 group-hover:bg-white/20 transition-all duration-300 shadow-inner">
                  <Globe className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-sm text-white">cTrader</span>
              <span className="text-[10px] uppercase tracking-wider text-orange-200 font-bold mt-1">Active</span>
            </div>
        </div>
      </div>

      {/* MARKETPLACE BANNER */}
      <div 
        onClick={() => onNavigate('marketplace')}
        className="bg-gradient-to-r from-pink-600 to-orange-500 rounded-xl p-6 text-white shadow-xl cursor-pointer hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group"
      >
        <div className="absolute right-0 top-0 h-full w-1/3 bg-white/10 skew-x-12 transform origin-top-right group-hover:w-1/2 transition-all duration-500"></div>
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 p-3 rounded-full backdrop-blur-md">
              <ShoppingBag className="h-8 w-8 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Signal Marketplace</h3>
              <p className="text-pink-100 text-sm">Discover top rated providers. Filter by IB, Performance Fee, or Subscription.</p>
            </div>
          </div>
          <div className="bg-white text-pink-600 px-4 py-2 rounded-lg font-bold flex items-center shadow-lg group-hover:scale-105 transition-transform">
            Explore <ArrowRight className="h-4 w-4 ml-2" />
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Active Signals */}
        <div onClick={() => setActiveAnalytics('signals')} className="bg-gradient-to-r from-indigo-900 to-purple-900 rounded-xl p-6 shadow-xl border-b-4 border-purple-400 border-t border-white/10 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group cursor-pointer">
          <div className="flex items-center justify-between mb-4 relative z-10">
            <h3 className="text-indigo-200 text-xs font-bold uppercase tracking-wider">Active Signals</h3>
            <div className="bg-white/10 p-1.5 rounded-lg">
              <Activity className="h-5 w-5 text-white" />
            </div>
          </div>
          <p className="text-2xl font-bold text-white relative z-10">3</p>
          <div className="mt-2 text-xs text-green-300 flex items-center font-medium relative z-10">
            <TrendingUp className="h-3 w-3 mr-1" /> Click for details
          </div>
        </div>

        {/* Net Profit */}
        <div onClick={() => setActiveAnalytics('profit')} className="bg-gradient-to-r from-indigo-900 to-purple-900 rounded-xl p-6 shadow-xl border-b-4 border-blue-400 border-t border-white/10 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group cursor-pointer">
           <div className="flex items-center justify-between mb-4 relative z-10">
            <h3 className="text-indigo-200 text-xs font-bold uppercase tracking-wider">Net Profit</h3>
            <div className="bg-white/10 p-1.5 rounded-lg">
              <BarChart3 className="h-5 w-5 text-white" />
            </div>
          </div>
          <p className="text-2xl font-bold text-white relative z-10">$1,550.00</p>
          <div className="mt-2 text-xs text-indigo-300 relative z-10">
             Click for full history
          </div>
        </div>

        {/* Total Strategy Providers */}
        <div onClick={() => setActiveAnalytics('providers')} className="bg-gradient-to-r from-indigo-900 to-purple-900 rounded-xl p-6 shadow-xl border-b-4 border-orange-400 border-t border-white/10 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group cursor-pointer">
          <div className="flex items-center justify-between mb-4 relative z-10">
            <h3 className="text-indigo-200 text-xs font-bold uppercase tracking-wider truncate">Providers</h3>
            <div className="bg-white/10 p-1.5 rounded-lg">
              <Users className="h-5 w-5 text-white" />
            </div>
          </div>
          <p className="text-2xl font-bold text-white relative z-10">5</p>
          <div className="mt-2 text-xs text-indigo-300 relative z-10">
             Click for provider analytics
          </div>
        </div>

        {/* Total Telegram Channels */}
        <div onClick={() => setActiveAnalytics('channels')} className="bg-gradient-to-r from-indigo-900 to-purple-900 rounded-xl p-6 shadow-xl border-b-4 border-pink-400 border-t border-white/10 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group cursor-pointer">
          <div className="flex items-center justify-between mb-4 relative z-10">
            <h3 className="text-indigo-200 text-xs font-bold uppercase tracking-wider truncate">Channels</h3>
            <div className="bg-white/10 p-1.5 rounded-lg">
              <MessageSquare className="h-5 w-5 text-white" />
            </div>
          </div>
          <p className="text-2xl font-bold text-white relative z-10">8</p>
          <div className="mt-2 text-xs text-indigo-300 relative z-10">
             Click for channel stats
          </div>
        </div>
      </div>

      {/* Connected Sources & Strategies */}
      <div>
        <SectionHeader title="Active Connections" desc="Manage your signal streams and strategies." />
        <div className="bg-white dark:bg-dark-card rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm">
            {sources.length > 0 ? sources.map((source, index) => (
                <div key={source.id} className={`p-4 flex items-center justify-between transition hover:bg-gray-50 dark:hover:bg-gray-800/50 ${index !== sources.length - 1 ? 'border-b border-gray-100 dark:border-gray-800' : ''}`}>
                    <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-xl ${source.type === 'telegram' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'}`}>
                            {source.type === 'telegram' ? <MessageSquare className="h-6 w-6" /> : <BarChart3 className="h-6 w-6" />}
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900 dark:text-white text-lg">{source.name}</h4>
                            <div className="flex items-center gap-2 mt-1">
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide ${source.status === 'active' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'}`}>
                                    {source.status}
                                </span>
                                <span className="text-xs text-gray-500 capitalize flex items-center gap-1">
                                   {source.type === 'telegram' ? <Smartphone className="h-3 w-3" /> : <Activity className="h-3 w-3" />}
                                   {source.type} Source
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button 
                            onClick={() => toggleSource(source.id)} 
                            className={`p-2 rounded-lg transition ${source.status === 'active' ? 'text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20' : 'text-gray-400 hover:text-purple-600 hover:bg-gray-100 dark:hover:bg-gray-800'}`} 
                            title={source.status === 'active' ? 'Pause' : 'Resume'}
                        >
                            {source.status === 'active' ? <PauseCircle className="h-6 w-6" /> : <PlayCircle className="h-6 w-6" />}
                        </button>
                        <button 
                            onClick={() => {
                                if (source.type === 'telegram') onNavigate('wizard', { step: 4 });
                                else onNavigate('destinations', { mode: 'wizard', step: 2 });
                            }}
                            className="p-2 text-gray-500 hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-lg transition" 
                            title="Configure Risk"
                        >
                            <Settings className="h-5 w-5" />
                        </button>
                        <button 
                            onClick={() => openTicket(source)}
                            className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition" 
                            title="Chat / Support"
                        >
                            <MessageCircle className="h-5 w-5" />
                        </button>
                        <button 
                            onClick={() => deleteSource(source.id)}
                            className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition" 
                            title="Delete Connection"
                        >
                            <Trash2 className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            )) : (
              <div className="p-8 text-center text-gray-500">No active connections.</div>
            )}
        </div>
      </div>

      {/* Partner Promotion Banner */}
      <div 
        className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-6 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-4 relative overflow-hidden group cursor-pointer"
        onClick={() => alert("Redirecting to Partner Onboarding...")}
      >
        <div className="absolute top-0 right-0 p-8 opacity-10">
           <Handshake className="h-32 w-32 rotate-12" />
        </div>
        <div className="flex items-center gap-4 relative z-10">
           <div className="bg-white/20 p-3 rounded-full backdrop-blur-md">
              <Handshake className="h-8 w-8 text-white" />
           </div>
           <div>
              <h3 className="text-xl font-bold">Become a Distribution Partner</h3>
              <p className="text-blue-100 text-sm">Earn commissions by referring traders. Join our affiliate program today.</p>
           </div>
        </div>
        <div className="relative z-10">
           <button className="bg-white text-blue-600 px-6 py-2 rounded-lg font-bold shadow-md hover:bg-gray-100 transition whitespace-nowrap">
              Join Partner Program
           </button>
        </div>
      </div>

      {/* --- MODALS --- */}

      {/* Ticket Modal */}
      {selectedTicketSource && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 backdrop-blur-sm">
           <div className="bg-white dark:bg-dark-card w-full max-w-md rounded-2xl p-6 shadow-2xl border border-gray-200 dark:border-gray-700 animate-in zoom-in-95 duration-200">
              <div className="flex justify-between items-center mb-6">
                 <h3 className="text-xl font-bold flex items-center gap-2"><MessageCircle className="h-6 w-6 text-purple-600" /> Chat with {selectedTicketSource.name}</h3>
                 <button onClick={() => setSelectedTicketSource(null)}><X className="h-5 w-5 text-gray-500 hover:text-red-500" /></button>
              </div>
              <div className="space-y-4">
                 <input placeholder="Your Name" className="w-full p-3 rounded-lg border dark:border-gray-700 dark:bg-dark-bg" value={ticketForm.name} onChange={e => setTicketForm({...ticketForm, name: e.target.value})} />
                 <input placeholder="Email Address" className="w-full p-3 rounded-lg border dark:border-gray-700 dark:bg-dark-bg" value={ticketForm.email} onChange={e => setTicketForm({...ticketForm, email: e.target.value})} />
                 <input placeholder="Telegram Username (e.g. @john)" className="w-full p-3 rounded-lg border dark:border-gray-700 dark:bg-dark-bg" value={ticketForm.telegram} onChange={e => setTicketForm({...ticketForm, telegram: e.target.value})} />
                 <textarea placeholder="Your message..." rows={4} className="w-full p-3 rounded-lg border dark:border-gray-700 dark:bg-dark-bg resize-none" value={ticketForm.message} onChange={e => setTicketForm({...ticketForm, message: e.target.value})}></textarea>
                 <button onClick={() => { alert('Message sent!'); setSelectedTicketSource(null); }} className="w-full py-3 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-700">Send Message</button>
              </div>
           </div>
        </div>
      )}

      {/* Detailed Analytics Modal */}
      {activeAnalytics && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white dark:bg-dark-card w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 md:p-8 shadow-2xl border border-gray-200 dark:border-gray-700 animate-in zoom-in-95 duration-200 relative">
            <button onClick={() => setActiveAnalytics(null)} className="absolute top-4 right-4 p-2 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition">
              <X className="h-5 w-5 text-gray-500" />
            </button>

            {/* Active Signals View */}
            {activeAnalytics === 'signals' && (
              <div>
                <h3 className="text-2xl font-bold mb-1 text-gray-900 dark:text-white flex items-center gap-2">
                  <Activity className="h-6 w-6 text-purple-600" /> Live Open Signals
                </h3>
                <p className="text-gray-500 mb-6">Real-time status of currently active trades.</p>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 dark:bg-gray-800/50 text-gray-500 uppercase tracking-wider">
                      <tr>
                        <th className="p-4 rounded-tl-xl">Symbol</th>
                        <th className="p-4">Type</th>
                        <th className="p-4">Entry</th>
                        <th className="p-4">Current</th>
                        <th className="p-4">Floating P/L</th>
                        <th className="p-4 rounded-tr-xl">Source</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                      {openSignals.map(signal => (
                        <tr key={signal.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition">
                          <td className="p-4 font-bold text-gray-900 dark:text-white">{signal.symbol}</td>
                          <td className="p-4">
                            <span className={`px-2 py-1 rounded text-xs font-bold ${signal.type === 'BUY' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                              {signal.type}
                            </span>
                          </td>
                          <td className="p-4 text-gray-600 dark:text-gray-300">{signal.entry}</td>
                          <td className="p-4 font-mono">{signal.current}</td>
                          <td className={`p-4 font-bold ${signal.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {signal.profit >= 0 ? '+' : ''}${signal.profit.toFixed(2)}
                          </td>
                          <td className="p-4 text-gray-500">{signal.source}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Net Profit / History View */}
            {activeAnalytics === 'profit' && (
              <div>
                <h3 className="text-2xl font-bold mb-1 text-gray-900 dark:text-white flex items-center gap-2">
                  <BarChart3 className="h-6 w-6 text-blue-600" /> Trade History & Performance
                </h3>
                <p className="text-gray-500 mb-6">Detailed log of all closed positions.</p>

                {/* Filters */}
                <div className="flex flex-wrap gap-4 mb-6">
                  <select 
                    className="p-2 rounded-lg border dark:border-gray-700 dark:bg-dark-bg text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                    value={historyFilter.account}
                    onChange={(e) => setHistoryFilter({...historyFilter, account: e.target.value})}
                  >
                    <option value="All">All Accounts</option>
                    <option value="MT4-8821">MT4-8821</option>
                    <option value="MT5-9932">MT5-9932</option>
                  </select>
                  <select 
                    className="p-2 rounded-lg border dark:border-gray-700 dark:bg-dark-bg text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                    value={historyFilter.source}
                    onChange={(e) => setHistoryFilter({...historyFilter, source: e.target.value})}
                  >
                    <option value="All">All Sources</option>
                    <option value="Gold Scalper VIP">Gold Scalper VIP</option>
                    <option value="Falcon EA">Falcon EA</option>
                    <option value="Crypto Whale Alert">Crypto Whale Alert</option>
                  </select>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="bg-green-50 dark:bg-green-900/10 p-4 rounded-xl border border-green-100 dark:border-green-900/30">
                    <span className="text-xs text-green-700 dark:text-green-400 font-bold uppercase">Total Profit</span>
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">+${totalProfit.toFixed(2)}</p>
                  </div>
                  <div className="bg-red-50 dark:bg-red-900/10 p-4 rounded-xl border border-red-100 dark:border-red-900/30">
                    <span className="text-xs text-red-700 dark:text-red-400 font-bold uppercase">Total Loss</span>
                    <p className="text-2xl font-bold text-red-600 dark:text-red-400">-${totalLoss.toFixed(2)}</p>
                  </div>
                  <div className="bg-blue-50 dark:bg-blue-900/10 p-4 rounded-xl border border-blue-100 dark:border-blue-900/30">
                    <span className="text-xs text-blue-700 dark:text-blue-400 font-bold uppercase">Net Profit</span>
                    <p className={`text-2xl font-bold ${netProfit >= 0 ? 'text-blue-600 dark:text-blue-400' : 'text-red-500'}`}>
                      ${netProfit.toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 dark:bg-gray-800/50 text-gray-500 uppercase tracking-wider">
                      <tr>
                        <th className="p-3 rounded-tl-xl">Time</th>
                        <th className="p-3">Symbol</th>
                        <th className="p-3">Type</th>
                        <th className="p-3">Lots</th>
                        <th className="p-3">Entry</th>
                        <th className="p-3">Exit</th>
                        <th className="p-3">Profit</th>
                        <th className="p-3 rounded-tr-xl">Source</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                      {filteredHistory.map(trade => (
                        <tr key={trade.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition">
                          <td className="p-3 text-gray-500 whitespace-nowrap">{trade.date}</td>
                          <td className="p-3 font-bold text-gray-900 dark:text-white">{trade.symbol}</td>
                          <td className="p-3">
                            <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${trade.type === 'BUY' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                              {trade.type}
                            </span>
                          </td>
                          <td className="p-3 text-gray-600 dark:text-gray-300">{trade.lots}</td>
                          <td className="p-3 font-mono text-gray-500">{trade.entry}</td>
                          <td className="p-3 font-mono text-gray-500">{trade.exit}</td>
                          <td className={`p-3 font-bold ${trade.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {trade.profit >= 0 ? '+' : ''}${trade.profit.toFixed(2)}
                          </td>
                          <td className="p-3 text-gray-500 text-xs">{trade.source}</td>
                        </tr>
                      ))}
                      {filteredHistory.length === 0 && (
                        <tr><td colSpan={8} className="p-8 text-center text-gray-500">No trades match filters.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Channel Analytics View */}
            {activeAnalytics === 'channels' && (
              <div>
                <h3 className="text-2xl font-bold mb-1 text-gray-900 dark:text-white flex items-center gap-2">
                  <MessageSquare className="h-6 w-6 text-pink-600" /> Telegram Channel Analytics
                </h3>
                <p className="text-gray-500 mb-6">Performance breakdown per channel.</p>
                
                <div className="grid gap-4">
                  {channelStats.map(channel => (
                    <div key={channel.id} className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row items-center justify-between">
                      <div className="flex items-center gap-4 mb-4 md:mb-0">
                        <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900/30 text-pink-600 rounded-full flex items-center justify-center">
                          <Smartphone className="h-6 w-6" />
                        </div>
                        <div>
                          <h4 className="font-bold text-lg">{channel.name}</h4>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${channel.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{channel.status}</span>
                        </div>
                      </div>
                      
                      <div className="flex gap-8 text-center">
                        <div>
                          <span className="block text-xs text-gray-500 uppercase">Win Rate</span>
                          <span className="block text-xl font-bold text-gray-900 dark:text-white">{channel.winRate}%</span>
                        </div>
                        <div>
                          <span className="block text-xs text-gray-500 uppercase">Total Signals</span>
                          <span className="block text-xl font-bold text-gray-900 dark:text-white">{channel.totalSignals}</span>
                        </div>
                        <div>
                          <span className="block text-xs text-gray-500 uppercase">Avg Pips</span>
                          <span className="block text-xl font-bold text-purple-600">+{channel.avgPips}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Provider Analytics View */}
            {activeAnalytics === 'providers' && (
              <div>
                <h3 className="text-2xl font-bold mb-1 text-gray-900 dark:text-white flex items-center gap-2">
                  <Users className="h-6 w-6 text-orange-600" /> Strategy Provider Analytics
                </h3>
                <p className="text-gray-500 mb-6">Performance of connected external strategies.</p>
                
                <div className="grid gap-4">
                  {providerStats.map(provider => (
                    <div key={provider.id} className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row items-center justify-between">
                      <div className="flex items-center gap-4 mb-4 md:mb-0">
                        <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 text-orange-600 rounded-full flex items-center justify-center">
                          <Briefcase className="h-6 w-6" />
                        </div>
                        <div>
                          <h4 className="font-bold text-lg">{provider.name}</h4>
                          <div className="flex items-center text-xs text-gray-500">
                            <Users className="h-3 w-3 mr-1" /> {provider.followers} Copiers
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-8 text-center">
                        <div>
                          <span className="block text-xs text-gray-500 uppercase">Profit Share</span>
                          <span className="block text-xl font-bold text-gray-900 dark:text-white">{provider.profitShare}</span>
                        </div>
                        <div>
                          <span className="block text-xs text-gray-500 uppercase">Total Profit</span>
                          <span className="block text-xl font-bold text-green-600">+${provider.totalProfit}</span>
                        </div>
                        <button className="px-4 py-2 bg-white dark:bg-dark-card border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-bold shadow-sm hover:text-purple-600 transition">
                          View Strategy
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
};

// 7. Refactored Connection Wizard (Telegram)
export const ConnectionWizardView: React.FC<{ onComplete: (tab: string) => void; initialStep?: number }> = ({ onComplete, initialStep }) => {
  const [step, setStep] = useState(initialStep || 1);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  // --- Step 2 Data ---
  const [channels, setChannels] = useState([
    { id: 1, name: "Gold Scalper VIP", selected: true, type: "Private" },
    { id: 2, name: "Forex Kings", selected: true, type: "Public" },
    { id: 3, name: "Crypto Futures", selected: false, type: "Public" }
  ]);

  // --- Step 3 Advanced Parsing State ---
  const [editingScope, setEditingScope] = useState<string>("global");
  const [isSavingConfig, setIsSavingConfig] = useState(false);
  
  const [keywords, setKeywords] = useState([
    { id: "1", text: "BUY", type: "buy", scope: "Global" },
    { id: "2", text: "SELL", type: "sell", scope: "Global" },
    { id: "3", text: "SL", type: "sl", scope: "Global" },
    { id: "4", text: "TP", type: "tp", scope: "Global" },
  ]);
  const [symbols, setSymbols] = useState([
    { id: "1", text: "XAUUSD", brokerVersion: "XAUUSD", enabled: true, scope: "Global" },
    { id: "2", text: "EURUSD", brokerVersion: "EURUSD", enabled: true, scope: "Global" },
    { id: "3", text: "GBPUSD", brokerVersion: "GBPUSD", enabled: false, scope: "Global" },
  ]);
  const [tpOptions, setTpOptions] = useState(["TP1", "TP2", "TP3", "All"]);
  const [ignoreRules, setIgnoreRules] = useState([
      { id: "1", text: "Forwarded from", scope: "Global" },
      { id: "2", text: "No SL", scope: "Global" }
  ]);
  const [partialCloserRules, setPartialCloserRules] = useState<any>({
    TP1: [{ tp: "TP1", closePercentage: 50 }],
    TP2: [{ tp: "TP2", closePercentage: 30 }],
    TP3: [{ tp: "TP3", closePercentage: 20 }],
    All: [
        { tp: "TP1", closePercentage: 50 },
        { tp: "TP2", closePercentage: 30 },
        { tp: "TP3", closePercentage: 20 },
    ],
  });

  // Step 3 Inputs
  const [newKeyword, setNewKeyword] = useState("");
  const [newSymbol, setNewSymbol] = useState("");
  const [newBrokerVersion, setNewBrokerVersion] = useState("");
  const [newTPOption, setNewTPOption] = useState("");
  const [newIgnoreRule, setNewIgnoreRule] = useState("");
  
  // Step 3 Modals
  const [showAIModal, setShowAIModal] = useState(false);
  const [aiDescription, setAiDescription] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [showBrokerModal, setShowBrokerModal] = useState(false);
  const [pendingSymbolForBroker, setPendingSymbolForBroker] = useState("");
  const [showPartialCloserModal, setShowPartialCloserModal] = useState(false);
  const [selectedTPForCloser, setSelectedTPForCloser] = useState("");


  // --- Step 4 Trading Rules ---
  const [tradingRules, setTradingRules] = useState({
    // Position Management
    lotType: 'Fixed', // 'Fixed' | 'Percentage'
    lotValue: 0.01,
    slTpMode: 'Signal', // 'Signal' | 'Fixed' | 'RiskRatio'
    fixedSl: 50,
    fixedTp: 100,
    riskRatio: 2, // 1:X
    balanceAllocation: 100, // Min $100
    closePendingOnDd: false,

    // Risk Management
    trailingStop: false,
    trailingStopType: 'Points', // 'Points' | 'Percent'
    trailingStopValue: 20,
    trailingStep: false,
    trailingStepValue: 5,
    breakEven: false,
    breakEvenType: 'Points', // 'Points' | 'Percent'
    breakEvenValue: 10,
    oppositeSignal: 'Allow', // 'Allow' | 'Block' | 'BlockSame'

    // Equity Protection
    maxDrawdown: false,
    maxDrawdownPercent: 10,
    dailyDrawdown: false,
    dailyDrawdownPercent: 5,
    dailyProfitLimit: false,
    dailyProfitPercent: 5,
    maxOpenPositions: 10,

    // Filter Management
    newsFilter: true,
    magicNumber: 123456
  });

  // --- Handlers ---
  const handleGetOtp = () => { if(phone) setOtpSent(true); };
  const handleVerifyOtp = () => { if(otp) { setIsVerifying(true); setTimeout(() => { setIsVerifying(false); setStep(2); }, 1500); }};
  const toggleChannel = (id: number) => setChannels(channels.map(c => c.id === id ? { ...c, selected: !c.selected } : c));
  
  const getScopeName = (val: string) => {
     if(val === 'global') return 'Global';
     const ch = channels.find(c => c.id.toString() === val);
     return ch ? ch.name : 'Unknown';
  }

  // Step 3 Handlers
  const addKeyword = () => { 
      if(newKeyword.trim()) { 
          setKeywords([...keywords, { 
              id: Date.now().toString(), 
              text: newKeyword, 
              type: 'custom',
              scope: getScopeName(editingScope)
          }]); 
          setNewKeyword(''); 
      }
  };
  const removeKeyword = (id: string) => setKeywords(keywords.filter(k => k.id !== id));
  
  const initiateAddSymbol = () => { 
      if(newSymbol.trim()) { 
          setPendingSymbolForBroker(newSymbol); 
          setNewBrokerVersion(newSymbol); 
          setShowBrokerModal(true); 
      }
  };
  const confirmSymbol = () => { 
      if(newBrokerVersion.trim()) { 
          setSymbols([...symbols, { 
              id: Date.now().toString(), 
              text: pendingSymbolForBroker, 
              brokerVersion: newBrokerVersion, 
              enabled: true,
              scope: getScopeName(editingScope)
          }]); 
          setShowBrokerModal(false); 
          setNewSymbol(''); 
      }
  };
  const toggleSymbol = (id: string) => setSymbols(symbols.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s));
  
  const addTPOption = () => { if(newTPOption.trim()) { setTpOptions([...tpOptions, newTPOption]); setNewTPOption(''); }};
  
  const addIgnoreRule = () => { 
      if(newIgnoreRule.trim()) { 
          setIgnoreRules([...ignoreRules, {
              id: Date.now().toString(),
              text: newIgnoreRule,
              scope: getScopeName(editingScope)
          }]); 
          setNewIgnoreRule(''); 
      }
  };
  
  const handleUpdateConfig = () => {
    setIsSavingConfig(true);
    setTimeout(() => setIsSavingConfig(false), 1500);
  }

  const handleAIHelp = async () => {
    setAiLoading(true);
    setTimeout(() => {
      setKeywords([...keywords, { id: 'ai1', text: 'ENTRY', type: 'custom', scope: 'Global' }, { id: 'ai2', text: 'TARGET', type: 'custom', scope: 'Global' }]);
      setAiLoading(false);
      setShowAIModal(false);
    }, 1500);
  };

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);
  
  const currentScopeName = getScopeName(editingScope);
  const selectedChannels = channels.filter(c => c.selected);

  return (
    <div className="min-h-[80vh] md:min-h-[600px] bg-gradient-to-r from-indigo-900 to-purple-900 rounded-2xl md:rounded-3xl p-4 md:p-8 text-white shadow-2xl relative overflow-hidden flex flex-col">
       <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none"><Zap className="h-64 w-64 md:h-96 md:w-96 rotate-12" /></div>

       {/* Wizard Header */}
       <div className="relative z-10 mb-6 md:mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
              <Activity className="h-6 w-6 md:h-8 md:w-8" />
              Setup Wizard
            </h2>
            <p className="text-purple-200 text-sm md:text-base">Step {step}: {['Auth', 'Channels', 'Parsing Rules', 'Risk Rules', 'Execution'][step-1]}</p>
          </div>
          <div className="flex gap-2">
            {[1,2,3,4,5].map(i => (
              <div key={i} className={`h-1.5 md:h-2 w-6 md:w-8 rounded-full transition-all ${i <= step ? 'bg-white' : 'bg-white/20'}`}></div>
            ))}
          </div>
       </div>

       <div className="relative z-10 flex-1 bg-white dark:bg-dark-card rounded-xl md:rounded-2xl p-4 md:p-8 text-gray-900 dark:text-gray-100 shadow-xl overflow-y-auto">
          
          {/* STEP 1: Telegram Auth */}
          {step === 1 && (
            <div className="max-w-md mx-auto py-6 space-y-6">
               <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800 rounded-lg p-4 flex gap-3">
                 <AlertCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0" />
                 <p className="text-sm text-blue-800 dark:text-blue-200">Connect your Telegram account to start monitoring channels.</p>
               </div>
               
               <div>
                 <label className="block text-sm font-medium mb-2">Phone Number</label>
                 <div className="flex gap-2">
                   <input 
                      type="text" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+1 234 567 8900"
                      className="flex-1 p-3 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-dark-bg focus:ring-2 focus:ring-purple-500 outline-none"
                   />
                   <button onClick={handleGetOtp} disabled={otpSent} className="bg-purple-600 text-white px-6 rounded-lg font-medium hover:bg-purple-700 transition disabled:opacity-50">
                      {otpSent ? 'Sent' : 'Get OTP'}
                   </button>
                 </div>
               </div>
               
               {otpSent && (
                 <div className="animate-in fade-in slide-in-from-top-2">
                   <label className="block text-sm font-medium mb-2">Verification Code</label>
                   <input 
                      type="text" value={otp} onChange={e => setOtp(e.target.value)} placeholder="12345"
                      className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-dark-bg focus:ring-2 focus:ring-purple-500 outline-none text-center text-2xl tracking-[0.5em] font-mono"
                   />
                 </div>
               )}

               <button onClick={handleVerifyOtp} disabled={!otp || isVerifying} className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-lg shadow-lg hover:opacity-90 transition">
                  {isVerifying ? 'Verifying...' : 'Connect Telegram'}
               </button>
            </div>
          )}

          {step === 2 && (
             <div className="space-y-6">
                <div className="flex items-center justify-between">
                   <h3 className="text-xl font-bold">Select Channels</h3>
                   <Badge className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300">{channels.filter(c => c.selected).length} Selected</Badge>
                </div>
                <div className="grid gap-3">
                  {channels.map(channel => (
                    <div key={channel.id} onClick={() => toggleChannel(channel.id)} className={`flex items-center justify-between p-4 rounded-xl border transition-all cursor-pointer hover:shadow-md ${channel.selected ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/10' : 'border-gray-200 dark:border-gray-700'}`}>
                       <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${channel.selected ? 'bg-purple-600 text-white' : 'bg-gray-200 dark:bg-gray-800 text-gray-500'}`}><MessageSquare className="h-5 w-5" /></div>
                          <div><h4 className="font-bold">{channel.name}</h4><span className="text-xs text-gray-500">{channel.type}</span></div>
                       </div>
                       {channel.selected && <CheckCircle className="h-6 w-6 text-purple-600" />}
                    </div>
                  ))}
                </div>
                <div className="flex justify-between pt-4"><button onClick={prevStep} className="px-6 py-2 border border-gray-300 dark:border-gray-700 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800">Back</button><button onClick={nextStep} className="px-8 py-2 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-700 shadow-md">Continue</button></div>
             </div>
          )}
          {step === 3 && (
            <div className="space-y-10 pb-8">
              <div className="bg-purple-50 dark:bg-purple-900/10 border border-purple-100 dark:border-purple-900/30 p-4 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 sticky top-0 z-20 backdrop-blur-md bg-opacity-90">
                  <div className="flex items-center gap-3"><div className="p-2 bg-purple-100 dark:bg-purple-800 rounded-lg text-purple-600 dark:text-purple-300"><Filter className="h-5 w-5" /></div><div><h4 className="font-bold text-sm text-gray-900 dark:text-white">Configuration Scope</h4><p className="text-xs text-gray-500">Applying rules to: <span className="font-bold text-purple-600 dark:text-purple-400">{currentScopeName}</span></p></div></div>
                  <select value={editingScope} onChange={(e) => setEditingScope(e.target.value)} className="w-full sm:w-auto p-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-card text-sm font-bold focus:ring-2 focus:ring-purple-500 outline-none cursor-pointer"><option value="global">Global (All Channels)</option>{selectedChannels.length > 0 && (<optgroup label="Selected Channels">{selectedChannels.map(c => (<option key={c.id} value={c.id.toString()}>{c.name}</option>))}</optgroup>)}</select>
              </div>
              <section className="space-y-4"><div className="flex items-center gap-3 mb-2"><div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center font-bold">1</div><h3 className="text-xl font-bold">Signal Keywords</h3></div><div className="pl-0 md:pl-11 space-y-4"><div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800 p-4 rounded-lg text-sm text-blue-800 dark:text-blue-200 flex gap-3"><AlertCircle className="h-5 w-5 shrink-0" />Define keywords to detect signals for <b>{currentScopeName}</b>.</div><button onClick={() => setShowAIModal(true)} className="w-full py-3 border-2 border-dashed border-purple-300 dark:border-purple-700 rounded-xl text-purple-600 dark:text-purple-400 font-medium hover:bg-purple-50 dark:hover:bg-purple-900/10 transition flex items-center justify-center gap-2"><Sparkles className="h-4 w-4" /> AI Help: Auto-generate keywords</button><div className="flex gap-2"><input value={newKeyword} onChange={e => setNewKeyword(e.target.value)} onKeyDown={e => e.key === 'Enter' && addKeyword()} placeholder={`e.g. BUY, SELL (${currentScopeName})`} className="flex-1 p-3 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-dark-bg focus:ring-2 focus:ring-purple-500 outline-none" /><button onClick={addKeyword} className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center gap-2 font-bold whitespace-nowrap shadow-md transition-all"><Plus className="h-5 w-5" /> Add</button></div><div className="flex flex-wrap gap-2">{keywords.filter(k => k.scope === getScopeName(editingScope)).length > 0 ? (keywords.filter(k => k.scope === getScopeName(editingScope)).map(k => (<div key={k.id} className="flex items-center gap-2 px-3 py-1.5 border border-gray-200 dark:border-gray-700 rounded-full bg-gray-50 dark:bg-dark-bg text-sm"><span className="font-bold text-gray-800 dark:text-gray-200">{k.text}</span><Badge className="ml-1 bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-[10px]">{k.type}</Badge><button onClick={() => removeKeyword(k.id)} className="text-red-400 hover:text-red-600 ml-1"><X className="h-3 w-3" /></button></div>))) : (<div className="text-sm text-gray-400 italic py-2">No keywords found for {currentScopeName}.</div>)}</div></div></section><hr className="border-gray-200 dark:border-gray-800" />
              <section className="space-y-4"><div className="flex items-center gap-3 mb-2"><div className="w-8 h-8 rounded-full bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 flex items-center justify-center font-bold">2</div><h3 className="text-xl font-bold">Symbol Mapping</h3></div><div className="pl-0 md:pl-11 space-y-4"><div className="bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-800 p-4 rounded-lg text-sm text-yellow-800 dark:text-yellow-200 flex gap-3"><AlertCircle className="h-5 w-5 shrink-0" />Map channel symbols to broker symbols for <b>{currentScopeName}</b>.</div><div className="flex gap-2"><input value={newSymbol} onChange={e => setNewSymbol(e.target.value)} onKeyDown={e => e.key === 'Enter' && initiateAddSymbol()} placeholder={`e.g. US30 (${currentScopeName})`} className="flex-1 p-3 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-dark-bg focus:ring-2 focus:ring-purple-500 outline-none" /><button onClick={initiateAddSymbol} className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center gap-2 font-bold whitespace-nowrap shadow-md transition-all"><Plus className="h-5 w-5" /> Add</button></div><div className="space-y-2">{symbols.filter(s => s.scope === getScopeName(editingScope)).length > 0 ? (symbols.filter(s => s.scope === getScopeName(editingScope)).map(s => (<div key={s.id} className="flex justify-between items-center p-3 border border-gray-200 dark:border-gray-800 rounded-lg bg-gray-50 dark:bg-dark-bg"><div className="flex items-center gap-3"><input type="checkbox" checked={s.enabled} onChange={() => toggleSymbol(s.id)} className="h-5 w-5 text-purple-600 rounded cursor-pointer" /><div><div className={`font-bold ${s.enabled ? 'text-gray-900 dark:text-white' : 'text-gray-400 line-through'}`}>{s.text}</div><div className="text-xs text-gray-500">Broker: {s.brokerVersion}</div></div></div><button onClick={() => setSymbols(symbols.filter(sym => sym.id !== s.id))} className="text-gray-400 hover:text-red-500"><X className="h-4 w-4" /></button></div>))) : (<div className="text-sm text-gray-400 italic py-2">No symbol maps found for {currentScopeName}.</div>)}</div></div></section><hr className="border-gray-200 dark:border-gray-800" />
              <section className="space-y-4"><div className="flex items-center gap-3 mb-2"><div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 flex items-center justify-center font-bold">3</div><h3 className="text-xl font-bold">Take Profit Strategy</h3></div><div className="pl-0 md:pl-11 space-y-4"><p className="text-sm text-gray-500 dark:text-gray-400">Select which TP levels to copy and set partial close percentages.</p><div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">{tpOptions.map(tp => (<div key={tp} className="relative group border border-gray-200 dark:border-gray-700 rounded-xl p-4 bg-gray-50 dark:bg-dark-bg hover:border-purple-500 transition-colors"><div className="flex justify-between items-start mb-2"><span className="font-bold">{tp}</span><button onClick={() => { setSelectedTPForCloser(tp); setShowPartialCloserModal(true); }} className="text-gray-400 hover:text-purple-500"><Edit2 className="h-4 w-4" /></button></div><div className="text-xs text-gray-500 flex flex-wrap gap-1">{partialCloserRules[tp]?.map((r: any, i: number) => (<span key={i} className="bg-white dark:bg-dark-card border rounded px-1">{r.tp}:{r.closePercentage}%</span>))}</div></div>))}</div></div></section><hr className="border-gray-200 dark:border-gray-800" />
              <section className="space-y-4"><div className="flex items-center gap-3 mb-2"><div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 flex items-center justify-center font-bold">4</div><h3 className="text-xl font-bold">Ignore Filters</h3></div><div className="pl-0 md:pl-11 space-y-4"><p className="text-sm text-gray-500 dark:text-gray-400">Messages containing these phrases will be ignored.</p><div className="flex gap-2"><input value={newIgnoreRule} onChange={e => setNewIgnoreRule(e.target.value)} onKeyDown={e => e.key === 'Enter' && addIgnoreRule()} placeholder={`e.g. No SL, Promo (${currentScopeName})`} className="flex-1 p-3 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-dark-bg focus:ring-2 focus:ring-purple-500 outline-none" /><button onClick={addIgnoreRule} className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center gap-2 font-bold whitespace-nowrap shadow-md transition-all"><Plus className="h-5 w-5" /> Add</button></div><div className="flex flex-wrap gap-2">{ignoreRules.filter(r => r.scope === getScopeName(editingScope)).length > 0 ? (ignoreRules.filter(r => r.scope === getScopeName(editingScope)).map(rule => (<div key={rule.id} className="flex items-center gap-2 px-3 py-1.5 border border-red-200 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10 rounded-full text-sm"><span className="text-red-700 dark:text-red-300 font-medium">{rule.text}</span><button onClick={() => setIgnoreRules(ignoreRules.filter(r => r.id !== rule.id))} className="text-red-400 hover:text-red-600 ml-1"><X className="h-3 w-3" /></button></div>))) : (<div className="text-sm text-gray-400 italic py-2">No ignore filters found for {currentScopeName}.</div>)}</div></div></section>
              <div className="mt-6 mb-2 bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-200 dark:border-gray-700"><div className="flex items-center justify-between mb-4"><div className="flex items-center gap-2"><Filter className="h-5 w-5 text-purple-600" /><span className="font-bold text-sm">Apply configuration to:</span></div><select value={editingScope} onChange={(e) => setEditingScope(e.target.value)} className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-card text-sm font-bold outline-none focus:ring-2 focus:ring-purple-500"><option value="global">Global (All Channels)</option>{selectedChannels.length > 0 && (<optgroup label="Selected Channels">{selectedChannels.map(c => (<option key={c.id} value={c.id.toString()}>{c.name}</option>))}</optgroup>)}</select></div><button onClick={handleUpdateConfig} disabled={isSavingConfig} className={`w-full py-3 border-2 font-bold rounded-xl transition flex items-center justify-center gap-2 ${isSavingConfig ? 'border-green-500 text-green-500 bg-green-50 dark:bg-green-900/10' : 'border-purple-600 text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20'}`}>{isSavingConfig ? <Check className="h-5 w-5 animate-bounce" /> : <Save className="h-5 w-5" />}{isSavingConfig ? 'Configuration Updated!' : `Save Configuration for ${currentScopeName}`}</button></div>
              <div className="flex justify-between pt-6 border-t border-gray-200 dark:border-gray-700 sticky bottom-0 bg-white dark:bg-dark-card z-10 p-2 -mx-2 rounded-b-xl"><button onClick={prevStep} className="px-6 py-2 border border-gray-300 dark:border-gray-700 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800">Back</button><button onClick={nextStep} className="px-8 py-2 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-700 shadow-md">Save Rules & Next</button></div>
            </div>
          )}
          {step === 4 && (
             <div className="space-y-8 pb-8">
                <section className="space-y-4"><div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-800 pb-2"><Target className="h-6 w-6 text-purple-600" /><h3 className="text-xl font-bold">Position Management</h3></div><div className="grid md:grid-cols-2 gap-4"><div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700"><label className="block text-sm font-bold mb-2">Lot Size Mode</label><div className="flex bg-gray-200 dark:bg-gray-700 p-1 rounded-lg mb-3"><button onClick={() => setTradingRules({...tradingRules, lotType: 'Fixed'})} className={`flex-1 py-1.5 rounded-md text-sm font-medium transition ${tradingRules.lotType === 'Fixed' ? 'bg-white dark:bg-dark-card shadow text-purple-600' : 'text-gray-500'}`}>Fixed</button><button onClick={() => setTradingRules({...tradingRules, lotType: 'Percentage'})} className={`flex-1 py-1.5 rounded-md text-sm font-medium transition ${tradingRules.lotType === 'Percentage' ? 'bg-white dark:bg-dark-card shadow text-purple-600' : 'text-gray-500'}`}>Risk %</button></div><div className="relative"><input type="number" className="w-full p-2.5 rounded-lg border dark:border-gray-600 dark:bg-dark-card pl-10" value={tradingRules.lotValue} onChange={e => setTradingRules({...tradingRules, lotValue: Number(e.target.value)})} /><div className="absolute left-3 top-2.5 text-gray-400">{tradingRules.lotType === 'Fixed' ? <Hash className="h-5 w-5" /> : <Percent className="h-5 w-5" />}</div></div></div><div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700"><label className="block text-sm font-bold mb-2">SL & TP Mode</label><select className="w-full p-2.5 rounded-lg border dark:border-gray-600 dark:bg-dark-card mb-3" value={tradingRules.slTpMode} onChange={e => setTradingRules({...tradingRules, slTpMode: e.target.value})}><option value="Signal">Copy from Signal</option><option value="Fixed">Fixed Points</option><option value="RiskRatio">Risk Reward Ratio</option></select>{tradingRules.slTpMode === 'Fixed' && (<div className="flex gap-2"><input placeholder="SL Pts" className="w-1/2 p-2 rounded border dark:border-gray-600 dark:bg-dark-card" type="number" value={tradingRules.fixedSl} onChange={e => setTradingRules({...tradingRules, fixedSl: Number(e.target.value)})} /><input placeholder="TP Pts" className="w-1/2 p-2 rounded border dark:border-gray-600 dark:bg-dark-card" type="number" value={tradingRules.fixedTp} onChange={e => setTradingRules({...tradingRules, fixedTp: Number(e.target.value)})} /></div>)}{tradingRules.slTpMode === 'RiskRatio' && (<div className="flex items-center gap-2 bg-white dark:bg-dark-card border dark:border-gray-600 rounded-lg p-2"><span className="text-sm font-bold text-gray-500">1 :</span><input className="w-full bg-transparent outline-none" type="number" placeholder="Reward Ratio (e.g. 2)" value={tradingRules.riskRatio} onChange={e => setTradingRules({...tradingRules, riskRatio: Number(e.target.value)})} /></div>)}</div><div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700"><label className="block text-sm font-bold mb-1">Balance Allocation ($)</label><p className="text-[10px] text-gray-500 mb-2">*Cloud Connect (MetaApi/cTrader) only.</p><div className="relative"><input type="number" min="100" className="w-full p-2.5 rounded-lg border dark:border-gray-600 dark:bg-dark-card pl-10" value={tradingRules.balanceAllocation} onChange={e => setTradingRules({...tradingRules, balanceAllocation: Number(e.target.value)})} /><div className="absolute left-3 top-2.5 text-gray-400"><DollarSign className="h-5 w-5" /></div></div>{tradingRules.balanceAllocation < 100 && <span className="text-xs text-red-500 mt-1 block">Minimum $100 required</span>}</div><div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700 flex items-center justify-between"><div><label className="block text-sm font-bold">Close Pending on Drawdown</label><p className="text-xs text-gray-500">Cancels limit/stop orders if max DD hit</p></div><div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in"><input type="checkbox" name="toggle" id="closePending" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer" checked={tradingRules.closePendingOnDd} onChange={e => setTradingRules({...tradingRules, closePendingOnDd: e.target.checked})}/><label htmlFor="closePending" className={`toggle-label block overflow-hidden h-6 rounded-full cursor-pointer ${tradingRules.closePendingOnDd ? 'bg-purple-600' : 'bg-gray-300 dark:bg-gray-700'}`}></label></div></div></div></section>
                <section className="space-y-4"><div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-800 pb-2"><Shield className="h-6 w-6 text-purple-600" /><h3 className="text-xl font-bold">Risk Management</h3></div><div className="grid md:grid-cols-2 gap-4"><div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700"><div className="flex justify-between items-center mb-3"><span className="font-bold text-sm">Trailing Stop Loss</span><input type="checkbox" className="h-5 w-5 text-purple-600 rounded" checked={tradingRules.trailingStop} onChange={e => setTradingRules({...tradingRules, trailingStop: e.target.checked})} /></div>{tradingRules.trailingStop && (<div className="flex gap-2"><select className="w-1/3 p-2 rounded border dark:border-gray-600 dark:bg-dark-card text-sm" value={tradingRules.trailingStopType} onChange={e => setTradingRules({...tradingRules, trailingStopType: e.target.value})}><option>Points</option><option>Percent</option></select><input type="number" className="w-2/3 p-2 rounded border dark:border-gray-600 dark:bg-dark-card" placeholder="Value" value={tradingRules.trailingStopValue} onChange={e => setTradingRules({...tradingRules, trailingStopValue: Number(e.target.value)})} /></div>)}</div><div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700"><div className="flex justify-between items-center mb-3"><span className="font-bold text-sm">Trailing Step</span><input type="checkbox" className="h-5 w-5 text-purple-600 rounded" checked={tradingRules.trailingStep} onChange={e => setTradingRules({...tradingRules, trailingStep: e.target.checked})} /></div>{tradingRules.trailingStep && (<div className="flex items-center gap-2"><input type="number" className="w-full p-2 rounded border dark:border-gray-600 dark:bg-dark-card" placeholder="Step Points" value={tradingRules.trailingStepValue} onChange={e => setTradingRules({...tradingRules, trailingStepValue: Number(e.target.value)})} /><span className="text-xs font-bold text-gray-500">Pts</span></div>)}</div><div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700"><div className="flex justify-between items-center mb-3"><span className="font-bold text-sm">Break Even Trigger</span><input type="checkbox" className="h-5 w-5 text-purple-600 rounded" checked={tradingRules.breakEven} onChange={e => setTradingRules({...tradingRules, breakEven: e.target.checked})} /></div>{tradingRules.breakEven && (<div className="flex gap-2"><select className="w-1/3 p-2 rounded border dark:border-gray-600 dark:bg-dark-card text-sm" value={tradingRules.breakEvenType} onChange={e => setTradingRules({...tradingRules, breakEvenType: e.target.value})}><option>Points</option><option>Percent</option></select><input type="number" className="w-2/3 p-2 rounded border dark:border-gray-600 dark:bg-dark-card" placeholder="Trigger Value" value={tradingRules.breakEvenValue} onChange={e => setTradingRules({...tradingRules, breakEvenValue: Number(e.target.value)})} /></div>)}</div><div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700"><label className="block text-sm font-bold mb-2">Allow Opposite Signal?</label><select className="w-full p-2.5 rounded-lg border dark:border-gray-600 dark:bg-dark-card" value={tradingRules.oppositeSignal} onChange={e => setTradingRules({...tradingRules, oppositeSignal: e.target.value})}><option value="Allow">Allow (Hedge)</option><option value="Block">Block All Opposite</option><option value="BlockSame">Block if Same Source</option></select></div></div></section>
                <section className="space-y-4"><div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-800 pb-2"><Umbrella className="h-6 w-6 text-purple-600" /><h3 className="text-xl font-bold">Equity Protection</h3></div><div className="grid md:grid-cols-2 gap-4"><div className="bg-red-50 dark:bg-red-900/10 p-4 rounded-xl border border-red-100 dark:border-red-900/30"><div className="flex justify-between items-center mb-2"><span className="font-bold text-sm text-red-700 dark:text-red-400">Max Total Drawdown %</span><input type="checkbox" className="h-5 w-5 text-red-600 rounded" checked={tradingRules.maxDrawdown} onChange={e => setTradingRules({...tradingRules, maxDrawdown: e.target.checked})} /></div>{tradingRules.maxDrawdown && <input type="number" className="w-full p-2 rounded border border-red-200 dark:border-red-900/50 bg-white dark:bg-dark-card" placeholder="e.g. 10" value={tradingRules.maxDrawdownPercent} onChange={e => setTradingRules({...tradingRules, maxDrawdownPercent: Number(e.target.value)})} />}</div><div className="bg-red-50 dark:bg-red-900/10 p-4 rounded-xl border border-red-100 dark:border-red-900/30"><div className="flex justify-between items-center mb-2"><span className="font-bold text-sm text-red-700 dark:text-red-400">Daily Drawdown Limit %</span><input type="checkbox" className="h-5 w-5 text-red-600 rounded" checked={tradingRules.dailyDrawdown} onChange={e => setTradingRules({...tradingRules, dailyDrawdown: e.target.checked})} /></div>{tradingRules.dailyDrawdown && <input type="number" className="w-full p-2 rounded border border-red-200 dark:border-red-900/50 bg-white dark:bg-dark-card" placeholder="e.g. 5" value={tradingRules.dailyDrawdownPercent} onChange={e => setTradingRules({...tradingRules, dailyDrawdownPercent: Number(e.target.value)})} />}</div><div className="bg-green-50 dark:bg-green-900/10 p-4 rounded-xl border border-green-100 dark:border-green-900/30"><div className="flex justify-between items-center mb-2"><span className="font-bold text-sm text-green-700 dark:text-green-400">Daily Profit Target %</span><input type="checkbox" className="h-5 w-5 text-green-600 rounded" checked={tradingRules.dailyProfitLimit} onChange={e => setTradingRules({...tradingRules, dailyProfitLimit: e.target.checked})} /></div>{tradingRules.dailyProfitLimit && <input type="number" className="w-full p-2 rounded border border-green-200 dark:border-green-900/50 bg-white dark:bg-dark-card" placeholder="e.g. 5" value={tradingRules.dailyProfitPercent} onChange={e => setTradingRules({...tradingRules, dailyProfitPercent: Number(e.target.value)})} />}</div><div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700"><label className="block text-sm font-bold mb-2">Max Open Positions Per Symbol</label><input type="number" className="w-full p-2 rounded border dark:border-gray-600 dark:bg-dark-card" value={tradingRules.maxOpenPositions} onChange={e => setTradingRules({...tradingRules, maxOpenPositions: Number(e.target.value)})} /></div></div></section>
                <section className="space-y-4"><div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-800 pb-2"><Sliders className="h-6 w-6 text-purple-600" /><h3 className="text-xl font-bold">Filter Management</h3></div><div className="grid md:grid-cols-2 gap-4"><div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700 flex items-center justify-between"><div><label className="block text-sm font-bold">High Impact News Filter</label><p className="text-xs text-gray-500">Block trades 30m before/after news</p></div><div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in"><input type="checkbox" name="toggle" id="newsFilter" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer" checked={tradingRules.newsFilter} onChange={e => setTradingRules({...tradingRules, newsFilter: e.target.checked})}/><label htmlFor="newsFilter" className={`toggle-label block overflow-hidden h-6 rounded-full cursor-pointer ${tradingRules.newsFilter ? 'bg-purple-600' : 'bg-gray-300 dark:bg-gray-700'}`}></label></div></div><div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700"><label className="block text-sm font-bold mb-1">Magic Number</label><p className="text-[10px] text-gray-500 mb-2">Identifier for trades from this config</p><input type="number" className="w-full p-2 rounded border dark:border-gray-600 dark:bg-dark-card" value={tradingRules.magicNumber} onChange={e => setTradingRules({...tradingRules, magicNumber: Number(e.target.value)})} /></div></div></section>
                <div className="mt-8 mb-4 bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-200 dark:border-gray-700"><div className="flex items-center justify-between mb-4"><div className="flex items-center gap-2"><Filter className="h-5 w-5 text-purple-600" /><span className="font-bold text-sm">Apply Risk Configuration to:</span></div><select value={editingScope} onChange={(e) => setEditingScope(e.target.value)} className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-card text-sm font-bold outline-none focus:ring-2 focus:ring-purple-500"><option value="global">Global (All Channels)</option>{selectedChannels.length > 0 && (<optgroup label="Selected Channels">{selectedChannels.map(c => (<option key={c.id} value={c.id.toString()}>{c.name}</option>))}</optgroup>)}</select></div><button onClick={handleUpdateConfig} disabled={isSavingConfig} className={`w-full py-3 border-2 font-bold rounded-xl transition flex items-center justify-center gap-2 ${isSavingConfig ? 'border-green-500 text-green-500 bg-green-50 dark:bg-green-900/10' : 'border-purple-600 text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20'}`}>{isSavingConfig ? <Check className="h-5 w-5 animate-bounce" /> : <Save className="h-5 w-5" />}{isSavingConfig ? 'Risk Rules Updated!' : `Save Risk Rules for ${currentScopeName}`}</button></div>
                <div className="flex justify-between pt-4"><button onClick={prevStep} className="px-6 py-2 border border-gray-300 dark:border-gray-700 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800">Back</button><button onClick={nextStep} className="px-8 py-2 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-700 shadow-md">Confirm Rules</button></div>
             </div>
          )}
          {step === 5 && (
             <div className="space-y-8 pt-4">
                <div className="text-center"><h3 className="text-2xl font-bold">Execution Method</h3><p className="text-gray-500 dark:text-gray-400">Choose how to execute trades on your accounts.</p></div>
                <div className="bg-white dark:bg-dark-card border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm"><div className="flex items-center gap-3 mb-4"><div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg text-blue-600 dark:text-blue-400"><Download className="h-6 w-6" /></div><div><h4 className="font-bold text-lg text-gray-900 dark:text-white">Option A: Self-Hosted (Free)</h4><p className="text-sm text-gray-500 dark:text-gray-400">Run Expert Advisors on your own PC or VPS.</p></div></div><div className="grid grid-cols-3 gap-4"><button className="flex flex-col items-center justify-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition group bg-white dark:bg-dark-bg"><div className="h-10 w-10 mb-2 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg group-hover:bg-gray-200 dark:group-hover:bg-gray-700 font-bold text-gray-700 dark:text-gray-300">4</div><span className="font-bold text-sm text-gray-700 dark:text-gray-300">MT4 EA</span><Download className="h-4 w-4 text-gray-400 mt-1" /></button><button className="flex flex-col items-center justify-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition group bg-white dark:bg-dark-bg"><div className="h-10 w-10 mb-2 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg group-hover:bg-gray-200 dark:group-hover:bg-gray-700 font-bold text-gray-700 dark:text-gray-300">5</div><span className="font-bold text-sm text-gray-700 dark:text-gray-300">MT5 EA</span><Download className="h-4 w-4 text-gray-400 mt-1" /></button><button className="flex flex-col items-center justify-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition group bg-white dark:bg-dark-bg"><div className="h-10 w-10 mb-2 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg group-hover:bg-gray-200 dark:group-hover:bg-gray-700"><FileText className="h-5 w-5 text-gray-600 dark:text-gray-400" /></div><span className="font-bold text-sm text-gray-700 dark:text-gray-300">Setup Guide</span><ExternalLink className="h-4 w-4 text-gray-400 mt-1" /></button></div></div>
                <div className="bg-purple-50 dark:bg-purple-900/10 border border-purple-100 dark:border-purple-900/30 rounded-xl p-6 shadow-sm"><div className="flex items-center gap-3 mb-6"><div className="bg-purple-100 dark:bg-purple-900/30 p-2 rounded-lg text-purple-600 dark:text-purple-400"><Server className="h-6 w-6" /></div><div><h4 className="font-bold text-lg text-gray-900 dark:text-white">Option B: Cloud Connect (No VPS)</h4><p className="text-sm text-gray-500 dark:text-gray-400">Direct API connection. Extremely low latency.</p></div></div><div className="space-y-4"><div className="bg-white dark:bg-dark-card p-4 rounded-xl border border-gray-200 dark:border-gray-700"><div className="flex justify-between items-start mb-3"><h5 className="font-bold text-gray-900 dark:text-white">MetaTrader (via MetaApi)</h5><Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200 text-[10px]">3rd Party Service</Badge></div><p className="text-xs text-gray-500 dark:text-gray-400 mb-3">Requires a separate subscription to MetaApi (~$12/mo). We do not markup this fee.<a href="https://metaapi.cloud/estimate-costs?metaApi=true&apiType=realTimeStreaming&copyFactoryApi=true&cloudType=cloud-g2&reliability=HIGH" target="_blank" rel="noreferrer" className="text-purple-600 dark:text-purple-400 hover:underline ml-1 font-medium">Check costs here</a>.</p><button onClick={() => setStep(6)} className="w-full py-2.5 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-700 shadow-md flex items-center justify-center gap-2 transition"><Zap className="h-4 w-4" /> Launch MetaApi Auth</button></div><div className="bg-white dark:bg-dark-card p-4 rounded-xl border border-gray-200 dark:border-gray-700"><div className="flex justify-between items-start mb-3"><h5 className="font-bold text-gray-900 dark:text-white">cTrader Open API</h5><Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200 text-[10px]">Official API</Badge></div><button onClick={() => setStep(6)} className="w-full py-2.5 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 shadow-md flex items-center justify-center gap-2 transition"><Globe className="h-4 w-4" /> Connect cTrader ID</button></div></div></div>
                <div className="flex justify-between pt-4"><button onClick={prevStep} className="px-6 py-2 border border-gray-300 dark:border-gray-700 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300">Back</button></div>
             </div>
          )}
          {step === 6 && (<div className="text-center py-10"><div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6"><CheckCircle className="h-10 w-10 text-green-600" /></div><h3 className="text-2xl font-bold mb-4">All Set!</h3><p className="text-gray-500 mb-8">System is now monitoring signals.</p><div className="flex gap-4 justify-center"><button onClick={() => onComplete('home')} className="px-8 py-3 bg-purple-600 text-white font-bold rounded-xl hover:bg-purple-700 shadow-lg">Go to Dashboard</button></div></div>)}
       </div>
       {showAIModal && (<div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"><div className="bg-white dark:bg-dark-card w-full max-w-md rounded-2xl p-6 shadow-2xl border border-gray-200 dark:border-gray-800"><h3 className="text-xl font-bold flex items-center gap-2 mb-4 text-gray-900 dark:text-white"><Sparkles className="h-5 w-5 text-purple-500" /> AI Helper</h3><textarea value={aiDescription} onChange={e => setAiDescription(e.target.value)} placeholder="Describe your rule: I want to copy gold signals that mention 'BUY NOW'..." className="w-full h-32 p-3 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-dark-bg resize-none outline-none focus:border-purple-500 mb-4"></textarea><div className="flex gap-2"><button onClick={() => setShowAIModal(false)} className="flex-1 py-2 border rounded-lg text-gray-600 dark:text-gray-300">Cancel</button><button onClick={handleAIHelp} disabled={aiLoading} className="flex-1 py-2 bg-purple-600 text-white rounded-lg font-bold flex items-center justify-center">{aiLoading ? 'Processing...' : 'Auto-Fill'}</button></div></div></div>)}
       {showBrokerModal && (<div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"><div className="bg-white dark:bg-dark-card w-full max-w-md rounded-2xl p-6 shadow-2xl border border-gray-200 dark:border-gray-800"><h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Broker Symbol Mapping</h3><p className="text-sm text-gray-500 mb-4">How does "{pendingSymbolForBroker}" appear on your broker?</p><input value={newBrokerVersion} onChange={e => setNewBrokerVersion(e.target.value)} className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-dark-bg mb-4 outline-none" /><div className="flex gap-2"><button onClick={() => setShowBrokerModal(false)} className="flex-1 py-2 border rounded-lg text-gray-600 dark:text-gray-300">Cancel</button><button onClick={confirmSymbol} className="flex-1 py-2 bg-purple-600 text-white rounded-lg font-bold">Add Symbol</button></div></div></div>)}
       {showPartialCloserModal && (<div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"><div className="bg-white dark:bg-dark-card w-full max-w-md rounded-2xl p-6 shadow-2xl border border-gray-200 dark:border-gray-800"><h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Partial Close: {selectedTPForCloser}</h3><p className="text-sm text-gray-500 mb-4">Set closing percentages for each TP level.</p><div className="space-y-3 mb-6">{partialCloserRules[selectedTPForCloser]?.map((rule: any, idx: number) => (<div key={idx} className="flex items-center gap-2"><span className="w-10 text-sm font-bold text-gray-600 dark:text-gray-400">{rule.tp}</span><input type="number" value={rule.closePercentage} onChange={(e) => { const newRules = [...partialCloserRules[selectedTPForCloser]]; newRules[idx].closePercentage = parseInt(e.target.value) || 0; setPartialCloserRules({...partialCloserRules, [selectedTPForCloser]: newRules}); }} className="flex-1 p-2 border rounded-lg dark:bg-dark-bg dark:border-gray-700" /><span className="text-sm text-gray-500">%</span></div>))}</div><div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg mb-4 text-center text-sm">Total Close: <span className="font-bold text-purple-600">{partialCloserRules[selectedTPForCloser]?.reduce((acc: number, r: any) => acc + r.closePercentage, 0)}%</span></div><button onClick={() => setShowPartialCloserModal(false)} className="w-full py-2 bg-purple-600 text-white rounded-lg font-bold">Done</button></div></div>)}
    </div>
  );
};

export const SourcesView: React.FC = () => {
  return (
    <div className="space-y-6">
      <SectionHeader title="Signal Sources" desc="Manage your signal inputs from Telegram and other providers." />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card hoverEffect className="flex flex-col items-center justify-center text-center p-8 border-dashed border-2 border-gray-300 dark:border-gray-700 bg-transparent">
             <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
                 <Plus className="h-8 w-8 text-gray-400" />
             </div>
             <h3 className="font-bold mb-1">Add New Source</h3>
             <p className="text-sm text-gray-500 mb-4">Connect a Telegram channel or Strategy</p>
             <button className="px-4 py-2 bg-purple-600 text-white rounded-lg font-bold">Connect</button>
          </Card>
          {/* Mock Existing Source */}
          <Card>
             <div className="flex justify-between items-start mb-4">
                 <div className="flex items-center gap-3">
                     <div className="bg-blue-100 text-blue-600 p-2 rounded-lg"><MessageSquare className="h-6 w-6" /></div>
                     <div>
                         <h3 className="font-bold">Gold Scalper VIP</h3>
                         <div className="text-xs text-gray-500">Telegram • Private</div>
                     </div>
                 </div>
                 <Badge className="bg-green-100 text-green-700">Active</Badge>
             </div>
             <div className="text-sm text-gray-500 mb-4">Last signal received 2 mins ago</div>
             <div className="flex gap-2">
                 <button className="flex-1 py-2 border rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800">Settings</button>
                 <button className="flex-1 py-2 border rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 text-red-500">Pause</button>
             </div>
          </Card>
      </div>
    </div>
  );
};

export const DestinationsView: React.FC<{ initialMode?: string; initialStep?: number }> = ({ initialMode, initialStep }) => {
  return (
    <div className="space-y-6">
      <SectionHeader title="Destinations" desc="Manage your connected trading accounts (MT4, MT5, cTrader)." />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
           <Card hoverEffect className="flex flex-col items-center justify-center text-center p-8 border-dashed border-2 border-gray-300 dark:border-gray-700 bg-transparent">
             <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
                 <Plus className="h-8 w-8 text-gray-400" />
             </div>
             <h3 className="font-bold mb-1">Add Account</h3>
             <p className="text-sm text-gray-500 mb-4">Connect MT4, MT5 or cTrader</p>
             <button className="px-4 py-2 bg-purple-600 text-white rounded-lg font-bold">Connect</button>
          </Card>
          <Card>
              <div className="flex justify-between items-start mb-4">
                 <div className="flex items-center gap-3">
                     <div className="bg-green-100 text-green-600 p-2 rounded-lg"><BarChart3 className="h-6 w-6" /></div>
                     <div>
                         <h3 className="font-bold">MT4 - 8821993</h3>
                         <div className="text-xs text-gray-500">IC Markets • Demo</div>
                     </div>
                 </div>
                 <Badge className="bg-green-100 text-green-700">Connected</Badge>
             </div>
             <div className="grid grid-cols-2 gap-2 mb-4">
                 <div className="bg-gray-50 dark:bg-gray-800 p-2 rounded text-center">
                     <span className="text-xs text-gray-500">Balance</span>
                     <div className="font-bold">$10,240</div>
                 </div>
                 <div className="bg-gray-50 dark:bg-gray-800 p-2 rounded text-center">
                     <span className="text-xs text-gray-500">Equity</span>
                     <div className="font-bold">$10,150</div>
                 </div>
             </div>
             <button className="w-full py-2 border rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800">Manage</button>
          </Card>
      </div>
    </div>
  );
};

export const CopierConfigView: React.FC = () => {
    return (
        <div className="space-y-6">
            <SectionHeader title="Copier Configuration" desc="Global settings for trade copying execution." />
            <Card>
                <div className="space-y-6 max-w-2xl">
                    <div>
                        <h4 className="font-bold mb-4 flex items-center gap-2"><Zap className="h-5 w-5 text-purple-600"/> General Settings</h4>
                        <div className="space-y-4">
                             <div className="flex justify-between items-center">
                                 <div>
                                     <div className="font-medium">Master Switch</div>
                                     <div className="text-sm text-gray-500">Enable or disable all copying</div>
                                 </div>
                                 <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                                    <input type="checkbox" name="toggle" id="masterSwitch" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer" defaultChecked/>
                                    <label htmlFor="masterSwitch" className="toggle-label block overflow-hidden h-6 rounded-full bg-purple-600 cursor-pointer"></label>
                                </div>
                             </div>
                             <div className="flex justify-between items-center">
                                 <div>
                                     <div className="font-medium">Force SSL Encryption</div>
                                     <div className="text-sm text-gray-500">Encrypt all data between signal and broker</div>
                                 </div>
                                 <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                                    <input type="checkbox" name="toggle" id="sslSwitch" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer" defaultChecked/>
                                    <label htmlFor="sslSwitch" className="toggle-label block overflow-hidden h-6 rounded-full bg-purple-600 cursor-pointer"></label>
                                </div>
                             </div>
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    )
}

export const AIParserView: React.FC = () => {
  const [message, setMessage] = useState('');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleTest = async () => {
    if(!message) return;
    setLoading(true);
    setResult(null);
    try {
        const res = await parseSignalWithAI(message, "You are a professional forex trader. Extract signal details carefully.");
        setResult(res);
    } catch (e: any) {
        setResult({ error: e.message || 'Failed to parse' });
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <SectionHeader title="AI Signal Parser" desc="Test and debug how Gemini AI interprets your signal messages." />
      <div className="grid md:grid-cols-2 gap-6 h-[600px]">
          <Card className="flex flex-col">
              <h3 className="font-bold mb-4">Input Message</h3>
              <textarea 
                className="flex-1 w-full p-4 rounded-xl border dark:border-gray-700 dark:bg-dark-bg resize-none focus:ring-2 focus:ring-purple-500 outline-none" 
                placeholder="Paste a raw Telegram signal here... e.g. BUY GOLD @ 2030 SL 2020 TP 2040"
                value={message}
                onChange={e => setMessage(e.target.value)}
              ></textarea>
              <button 
                onClick={handleTest}
                disabled={loading}
                className="mt-4 w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-lg shadow-lg hover:opacity-90 flex items-center justify-center gap-2"
              >
                  {loading ? <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div> : <Sparkles className="h-5 w-5" />}
                  {loading ? 'Analyzing with Gemini...' : 'Analyze Signal'}
              </button>
          </Card>
          <Card className="flex flex-col bg-gray-50 dark:bg-gray-800/50">
              <h3 className="font-bold mb-4 flex items-center justify-between">
                  <span>AI Output</span>
                  {result && <Badge className="bg-green-100 text-green-700">Success</Badge>}
              </h3>
              <div className="flex-1 w-full p-4 rounded-xl border dark:border-gray-700 bg-white dark:bg-dark-card overflow-auto font-mono text-sm">
                  {result ? (
                      <pre>{JSON.stringify(result, null, 2)}</pre>
                  ) : (
                      <div className="h-full flex items-center justify-center text-gray-400 italic">
                          Parsed JSON result will appear here...
                      </div>
                  )}
              </div>
          </Card>
      </div>
    </div>
  );
};

export const HistoryView: React.FC = () => {
  const trades = [
      { id: 1, symbol: 'XAUUSD', type: 'BUY', entry: 2030.50, exit: 2040.50, profit: 1000, date: '2024-03-20 14:30', status: 'Closed' },
      { id: 2, symbol: 'EURUSD', type: 'SELL', entry: 1.0950, exit: 1.0920, profit: 300, date: '2024-03-20 10:15', status: 'Closed' },
      { id: 3, symbol: 'GBPUSD', type: 'BUY', entry: 1.2700, exit: 1.2680, profit: -200, date: '2024-03-19 16:45', status: 'Closed' },
  ];

  return (
    <div className="space-y-6">
      <SectionHeader title="Trade History" desc="Complete log of all copied trades across all accounts." />
      <Card className="overflow-hidden p-0">
          <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50 dark:bg-gray-800 border-b dark:border-gray-700 text-gray-500">
                      <tr>
                          <th className="p-4">Date</th>
                          <th className="p-4">Symbol</th>
                          <th className="p-4">Type</th>
                          <th className="p-4">Entry</th>
                          <th className="p-4">Exit</th>
                          <th className="p-4">Profit</th>
                          <th className="p-4">Status</th>
                      </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                      {trades.map(t => (
                          <tr key={t.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                              <td className="p-4 text-gray-500">{t.date}</td>
                              <td className="p-4 font-bold">{t.symbol}</td>
                              <td className="p-4"><Badge className={t.type === 'BUY' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}>{t.type}</Badge></td>
                              <td className="p-4 font-mono">{t.entry}</td>
                              <td className="p-4 font-mono">{t.exit}</td>
                              <td className={`p-4 font-bold ${t.profit > 0 ? 'text-green-600' : 'text-red-600'}`}>{t.profit > 0 ? '+' : ''}${t.profit}</td>
                              <td className="p-4 text-gray-500">{t.status}</td>
                          </tr>
                      ))}
                  </tbody>
              </table>
          </div>
      </Card>
    </div>
  );
};

export const MarketplaceView: React.FC = () => {
  const providers: SignalProvider[] = [
      {
          id: '1',
          name: 'Gold Scalper VIP',
          rating: 4.8,
          sources: ['Telegram'],
          admission: ['Subscription'],
          admissionDetails: { price: 49 },
          performance: { monthlyReturn: 15.5, totalProfit: 12500, winRate: 78 },
          languages: ['English']
      },
      {
          id: '2',
          name: 'Falcon EA Strategy',
          rating: 4.9,
          sources: ['MetaTrader'],
          admission: ['PerformanceFee'],
          admissionDetails: { feePercent: 30 },
          performance: { monthlyReturn: 8.2, totalProfit: 45000, winRate: 65 },
          languages: ['English']
      },
       {
          id: '3',
          name: 'Crypto Whales',
          rating: 4.5,
          sources: ['Telegram'],
          admission: ['IB'],
          admissionDetails: { brokerName: 'Exness' },
          performance: { monthlyReturn: 22.1, totalProfit: 8500, winRate: 60 },
          languages: ['English', 'Spanish']
      }
  ];

  return (
    <div className="space-y-6">
      <SectionHeader title="Signal Marketplace" desc="Discover and subscribe to top performing signal providers." />

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2">
          {['All', 'Subscription', 'Performance Fee', 'IB Only', 'Free'].map(f => (
              <button key={f} className={`px-4 py-2 rounded-full text-sm font-medium border ${f === 'All' ? 'bg-purple-600 text-white border-purple-600' : 'bg-white dark:bg-dark-card border-gray-200 dark:border-gray-700 hover:border-purple-300'}`}>
                  {f}
              </button>
          ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {providers.map(p => (
              <Card key={p.id} hoverEffect className="cursor-pointer group">
                  <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${p.sources.includes('Telegram') ? 'bg-blue-500' : 'bg-orange-500'}`}>
                              {p.name.charAt(0)}
                          </div>
                          <div>
                              <h3 className="font-bold text-lg group-hover:text-purple-600 transition">{p.name}</h3>
                              <div className="flex items-center text-yellow-500 text-sm">
                                  <Star className="h-4 w-4 fill-current mr-1" /> {p.rating}
                              </div>
                          </div>
                      </div>
                      <Badge className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300">
                          {p.admission[0]}
                      </Badge>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mb-6 text-center">
                      <div className="bg-gray-50 dark:bg-gray-800/50 p-2 rounded-lg">
                          <div className="text-[10px] text-gray-500 uppercase">Return</div>
                          <div className="font-bold text-green-600">+{p.performance.monthlyReturn}%</div>
                      </div>
                      <div className="bg-gray-50 dark:bg-gray-800/50 p-2 rounded-lg">
                          <div className="text-[10px] text-gray-500 uppercase">Win Rate</div>
                          <div className="font-bold text-gray-900 dark:text-white">{p.performance.winRate}%</div>
                      </div>
                      <div className="bg-gray-50 dark:bg-gray-800/50 p-2 rounded-lg">
                          <div className="text-[10px] text-gray-500 uppercase">Profit</div>
                          <div className="font-bold text-blue-600">${(p.performance.totalProfit/1000).toFixed(1)}k</div>
                      </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-500 mb-4 px-1">
                      <span>{p.sources.join(' & ')}</span>
                      <span>{p.languages.join(', ')}</span>
                  </div>

                  <button className="w-full py-2.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg font-bold hover:opacity-90 transition">
                      View Details
                  </button>
              </Card>
          ))}
      </div>
    </div>
  );
};

// MetaTrader 4/5 Connection Wizard
export const MetaTraderWizardView: React.FC<{ onComplete: (tab: string) => void; initialStep?: number }> = ({ onComplete, initialStep }) => {
  const [step, setStep] = useState(initialStep || 1);
  const [investorPassword, setInvestorPassword] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const [mtConfig, setMtConfig] = useState({
    lotType: 'Fixed',
    lotValue: 0.01,
    slTpMode: 'Signal',
    fixedSl: 50,
    fixedTp: 100,
    riskRatio: 2,
    balanceAllocation: 100,
    closePendingOnDrawdown: false,
    trailingStop: false,
    trailingStopType: 'Points',
    trailingStopValue: 20,
    trailingStep: false,
    trailingStepValue: 5,
    breakEven: false,
    breakEvenType: 'Points',
    breakEvenValue: 10,
    allowOppositeSignal: 'Allow',
    maxDrawdown: false,
    maxDrawdownPercent: 10,
    dailyDrawdown: false,
    dailyDrawdownPercent: 5,
    dailyProfitLimit: false,
    dailyProfitPercent: 5,
    maxOpenPositions: 10,
    newsFilter: true,
    magicNumber: 123456
  });

  const [symbolMappings, setSymbolMappings] = useState([
    { id: '1', providerSymbol: 'XAUUSD', mtSymbol: 'XAUUSD', enabled: true }
  ]);

  const [newProviderSymbol, setNewProviderSymbol] = useState('');
  const [newMtSymbol, setNewMtSymbol] = useState('');
  const [editingScope, setEditingScope] = useState('global');
  const [isSavingConfig, setIsSavingConfig] = useState(false);

  const handleAuthenticate = () => {
    if (investorPassword.trim()) {
      setIsAuthenticating(true);
      setTimeout(() => {
        setIsAuthenticating(false);
        setStep(2);
      }, 1500);
    }
  };

  const launchMetaApiAuth = () => {
    window.open('https://metaapi.cloud/', '_blank');
  };

  const addSymbolMapping = () => {
    if (newProviderSymbol.trim() && newMtSymbol.trim()) {
      setSymbolMappings([...symbolMappings, {
        id: Date.now().toString(),
        providerSymbol: newProviderSymbol,
        mtSymbol: newMtSymbol,
        enabled: true
      }]);
      setNewProviderSymbol('');
      setNewMtSymbol('');
    }
  };

  const removeSymbolMapping = (id: string) => {
    setSymbolMappings(symbolMappings.filter(m => m.id !== id));
  };

  const toggleSymbolMapping = (id: string) => {
    setSymbolMappings(symbolMappings.map(m =>
      m.id === id ? { ...m, enabled: !m.enabled } : m
    ));
  };

  const handleUpdateConfig = () => {
    setIsSavingConfig(true);
    setTimeout(() => setIsSavingConfig(false), 1500);
  };

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  return (
    <div className="min-h-[80vh] md:min-h-[600px] bg-gradient-to-r from-indigo-900 to-purple-900 rounded-2xl md:rounded-3xl p-4 md:p-8 text-white shadow-2xl relative overflow-hidden flex flex-col">
      <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none"><Zap className="h-64 w-64 md:h-96 md:w-96 rotate-12" /></div>

      {/* Wizard Header */}
      <div className="relative z-10 mb-6 md:mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
            <BarChart3 className="h-6 w-6 md:h-8 md:w-8" />
            MetaTrader Setup
          </h2>
          <p className="text-purple-200 text-sm md:text-base">Step {step}: {['Authentication', 'Risk Rules & Configuration'][step-1] || 'Complete'}</p>
        </div>
        <div className="flex gap-2">
          {[1,2].map(i => (
            <div key={i} className={`h-1.5 md:h-2 w-6 md:w-8 rounded-full transition-all ${i <= step ? 'bg-white' : 'bg-white/20'}`}></div>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex-1 bg-white dark:bg-dark-card rounded-xl md:rounded-2xl p-4 md:p-8 text-gray-900 dark:text-gray-100 shadow-xl overflow-y-auto">

        {/* STEP 1: Authentication */}
        {step === 1 && (
          <div className="max-w-2xl mx-auto py-6 space-y-6">
            <div className="bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800 rounded-lg p-4 flex gap-3">
              <AlertCircle className="h-5 w-5 text-green-600 dark:text-green-400 shrink-0" />
              <p className="text-sm text-green-800 dark:text-green-200">Connect your MetaTrader account to start copying trades.</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Investor Password</label>
                <input
                  type="password"
                  value={investorPassword}
                  onChange={e => setInvestorPassword(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleAuthenticate()}
                  placeholder="Enter your MetaTrader investor password"
                  className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-dark-bg focus:ring-2 focus:ring-purple-500 outline-none"
                />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Your password is encrypted and never stored on our servers.</p>
              </div>

              <button
                onClick={launchMetaApiAuth}
                className="w-full py-3 border-2 border-dashed border-purple-400 dark:border-purple-600 rounded-lg text-purple-600 dark:text-purple-400 font-bold hover:bg-purple-50 dark:hover:bg-purple-900/10 transition flex items-center justify-center gap-2"
              >
                <ExternalLink className="h-5 w-5" />
                Launch MetaApi Authentication Portal
              </button>

              <button
                onClick={handleAuthenticate}
                disabled={!investorPassword.trim() || isAuthenticating}
                className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-lg shadow-lg hover:opacity-90 transition disabled:opacity-50"
              >
                {isAuthenticating ? 'Connecting...' : 'Connect MetaTrader Account'}
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Risk Rules & Configuration */}
        {step === 2 && (
          <div className="space-y-8 pb-8">

            {/* Position Management */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-800 pb-2">
                <Target className="h-6 w-6 text-purple-600" />
                <h3 className="text-xl font-bold">Position Management</h3>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/10 border border-purple-100 dark:border-purple-900/30 p-4 rounded-xl mb-4">
                <p className="text-sm text-purple-900 dark:text-purple-200">Configure how trades are executed based on signal provider rules.</p>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700">
                  <label className="block text-sm font-bold mb-2">Lot Size Mode</label>
                  <div className="flex bg-gray-200 dark:bg-gray-700 p-1 rounded-lg mb-3">
                    <button
                      onClick={() => setMtConfig({...mtConfig, lotType: 'Fixed'})}
                      className={`flex-1 py-1.5 rounded-md text-sm font-medium transition ${mtConfig.lotType === 'Fixed' ? 'bg-white dark:bg-dark-card shadow text-purple-600' : 'text-gray-500'}`}
                    >
                      Fixed
                    </button>
                    <button
                      onClick={() => setMtConfig({...mtConfig, lotType: 'Percentage'})}
                      className={`flex-1 py-1.5 rounded-md text-sm font-medium transition ${mtConfig.lotType === 'Percentage' ? 'bg-white dark:bg-dark-card shadow text-purple-600' : 'text-gray-500'}`}
                    >
                      Risk %
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.01"
                      className="w-full p-2.5 rounded-lg border dark:border-gray-600 dark:bg-dark-card pl-10"
                      value={mtConfig.lotValue}
                      onChange={e => setMtConfig({...mtConfig, lotValue: Number(e.target.value)})}
                    />
                    <div className="absolute left-3 top-2.5 text-gray-400">
                      {mtConfig.lotType === 'Fixed' ? <Hash className="h-5 w-5" /> : <Percent className="h-5 w-5" />}
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700">
                  <label className="block text-sm font-bold mb-2">SL & TP Mode</label>
                  <select
                    className="w-full p-2.5 rounded-lg border dark:border-gray-600 dark:bg-dark-card mb-3 font-medium outline-none focus:ring-2 focus:ring-purple-500"
                    value={mtConfig.slTpMode}
                    onChange={e => setMtConfig({...mtConfig, slTpMode: e.target.value})}
                  >
                    <option value="Signal">Use Signal Values</option>
                    <option value="Fixed">Fixed Points</option>
                    <option value="RiskRatio">Risk Ratio</option>
                  </select>
                  {mtConfig.slTpMode === 'Fixed' && (
                    <div className="space-y-2">
                      <input type="number" placeholder="SL Points" className="w-full p-2 rounded-lg border dark:border-gray-600 dark:bg-dark-card" value={mtConfig.fixedSl} onChange={e => setMtConfig({...mtConfig, fixedSl: Number(e.target.value)})} />
                      <input type="number" placeholder="TP Points" className="w-full p-2 rounded-lg border dark:border-gray-600 dark:bg-dark-card" value={mtConfig.fixedTp} onChange={e => setMtConfig({...mtConfig, fixedTp: Number(e.target.value)})} />
                    </div>
                  )}
                  {mtConfig.slTpMode === 'RiskRatio' && (
                    <input type="number" placeholder="Risk Ratio (1:X)" className="w-full p-2 rounded-lg border dark:border-gray-600 dark:bg-dark-card" value={mtConfig.riskRatio} onChange={e => setMtConfig({...mtConfig, riskRatio: Number(e.target.value)})} />
                  )}
                </div>

                <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700">
                  <label className="block text-sm font-bold mb-2">Balance Allocation per Signal</label>
                  <input
                    type="number"
                    min="100"
                    className="w-full p-2.5 rounded-lg border dark:border-gray-600 dark:bg-dark-card"
                    value={mtConfig.balanceAllocation}
                    onChange={e => setMtConfig({...mtConfig, balanceAllocation: Number(e.target.value)})}
                  />
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Minimum $100 per signal source</p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700">
                  <div className="flex justify-between items-center">
                    <div>
                      <label className="block text-sm font-bold">Close Pending Orders on Drawdown</label>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Auto-close when max DD hit</p>
                    </div>
                    <input
                      type="checkbox"
                      className="h-5 w-5 text-purple-600 rounded"
                      checked={mtConfig.closePendingOnDrawdown}
                      onChange={e => setMtConfig({...mtConfig, closePendingOnDrawdown: e.target.checked})}
                    />
                  </div>
                </div>
              </div>
            </section>

            <hr className="border-gray-200 dark:border-gray-800" />

            {/* Symbol Mapping */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-800 pb-2">
                <Globe className="h-6 w-6 text-purple-600" />
                <h3 className="text-xl font-bold">Symbol Mapping</h3>
              </div>
              <div className="bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-800 p-4 rounded-xl mb-4">
                <p className="text-sm text-yellow-800 dark:text-yellow-200">Map provider symbols to your MetaTrader symbols.</p>
              </div>
              <div className="grid md:grid-cols-2 gap-3 mb-4">
                <input
                  value={newProviderSymbol}
                  onChange={e => setNewProviderSymbol(e.target.value)}
                  placeholder="Provider Symbol (e.g., XAUUSD)"
                  className="p-3 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-dark-bg outline-none focus:ring-2 focus:ring-purple-500"
                />
                <div className="flex gap-2">
                  <input
                    value={newMtSymbol}
                    onChange={e => setNewMtSymbol(e.target.value)}
                    placeholder="MT4/MT5 Symbol"
                    className="flex-1 p-3 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-dark-bg outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <button
                    onClick={addSymbolMapping}
                    className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center gap-2 font-bold shadow-md transition-all"
                  >
                    <Plus className="h-5 w-5" /> Add
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                {symbolMappings.length > 0 ? (
                  symbolMappings.map(mapping => (
                    <div key={mapping.id} className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={mapping.enabled}
                          onChange={() => toggleSymbolMapping(mapping.id)}
                          className="h-4 w-4 text-purple-600 rounded"
                        />
                        <div className="font-mono text-sm">
                          <span className="font-bold text-gray-900 dark:text-white">{mapping.providerSymbol}</span>
                          <span className="text-gray-500 mx-2">→</span>
                          <span className="font-bold text-purple-600">{mapping.mtSymbol}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => removeSymbolMapping(mapping.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded transition"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="p-6 text-center bg-gray-50 dark:bg-gray-800/50 rounded-lg text-gray-500">
                    No symbol mappings yet. Add one above.
                  </div>
                )}
              </div>
            </section>

            <hr className="border-gray-200 dark:border-gray-800" />

            {/* Risk Management */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-800 pb-2">
                <Shield className="h-6 w-6 text-purple-600" />
                <h3 className="text-xl font-bold">Risk Management</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700">
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-bold text-sm">Trailing Stop Loss</span>
                    <input type="checkbox" className="h-5 w-5 text-purple-600 rounded" checked={mtConfig.trailingStop} onChange={e => setMtConfig({...mtConfig, trailingStop: e.target.checked})} />
                  </div>
                  {mtConfig.trailingStop && (
                    <div className="flex gap-2">
                      <select className="w-1/3 p-2 rounded border dark:border-gray-600 dark:bg-dark-card text-sm" value={mtConfig.trailingStopType} onChange={e => setMtConfig({...mtConfig, trailingStopType: e.target.value})}>
                        <option>Points</option>
                        <option>Percent</option>
                      </select>
                      <input type="number" className="w-2/3 p-2 rounded border dark:border-gray-600 dark:bg-dark-card" placeholder="Value" value={mtConfig.trailingStopValue} onChange={e => setMtConfig({...mtConfig, trailingStopValue: Number(e.target.value)})} />
                    </div>
                  )}
                </div>

                <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700">
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-bold text-sm">Trailing Steps</span>
                    <input type="checkbox" className="h-5 w-5 text-purple-600 rounded" checked={mtConfig.trailingStep} onChange={e => setMtConfig({...mtConfig, trailingStep: e.target.checked})} />
                  </div>
                  {mtConfig.trailingStep && (
                    <input type="number" className="w-full p-2 rounded border dark:border-gray-600 dark:bg-dark-card" placeholder="Points" value={mtConfig.trailingStepValue} onChange={e => setMtConfig({...mtConfig, trailingStepValue: Number(e.target.value)})} />
                  )}
                </div>

                <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700">
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-bold text-sm">Break Even</span>
                    <input type="checkbox" className="h-5 w-5 text-purple-600 rounded" checked={mtConfig.breakEven} onChange={e => setMtConfig({...mtConfig, breakEven: e.target.checked})} />
                  </div>
                  {mtConfig.breakEven && (
                    <div className="flex gap-2">
                      <select className="w-1/3 p-2 rounded border dark:border-gray-600 dark:bg-dark-card text-sm" value={mtConfig.breakEvenType} onChange={e => setMtConfig({...mtConfig, breakEvenType: e.target.value})}>
                        <option>Points</option>
                        <option>Percent</option>
                      </select>
                      <input type="number" className="w-2/3 p-2 rounded border dark:border-gray-600 dark:bg-dark-card" placeholder="Value" value={mtConfig.breakEvenValue} onChange={e => setMtConfig({...mtConfig, breakEvenValue: Number(e.target.value)})} />
                    </div>
                  )}
                </div>

                <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700">
                  <label className="block text-sm font-bold mb-2">Allow Opposite Signals</label>
                  <select
                    className="w-full p-2.5 rounded-lg border dark:border-gray-600 dark:bg-dark-card font-medium outline-none focus:ring-2 focus:ring-purple-500"
                    value={mtConfig.allowOppositeSignal}
                    onChange={e => setMtConfig({...mtConfig, allowOppositeSignal: e.target.value})}
                  >
                    <option value="Allow">Allow</option>
                    <option value="Block">Block All</option>
                    <option value="BlockSame">Block if Same Source</option>
                  </select>
                </div>
              </div>
            </section>

            <hr className="border-gray-200 dark:border-gray-800" />

            {/* Equity Protection */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-800 pb-2">
                <Umbrella className="h-6 w-6 text-purple-600" />
                <h3 className="text-xl font-bold">Equity Protection</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-red-50 dark:bg-red-900/10 p-4 rounded-xl border border-red-100 dark:border-red-900/30">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-sm text-red-700 dark:text-red-400">Maximum Drawdown %</span>
                    <input type="checkbox" className="h-5 w-5 text-red-600 rounded" checked={mtConfig.maxDrawdown} onChange={e => setMtConfig({...mtConfig, maxDrawdown: e.target.checked})} />
                  </div>
                  {mtConfig.maxDrawdown && (
                    <input type="number" className="w-full p-2 rounded border border-red-200 dark:border-red-900/50 bg-white dark:bg-dark-card" placeholder="e.g. 10" value={mtConfig.maxDrawdownPercent} onChange={e => setMtConfig({...mtConfig, maxDrawdownPercent: Number(e.target.value)})} />
                  )}
                </div>

                <div className="bg-red-50 dark:bg-red-900/10 p-4 rounded-xl border border-red-100 dark:border-red-900/30">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-sm text-red-700 dark:text-red-400">Daily Drawdown Limit %</span>
                    <input type="checkbox" className="h-5 w-5 text-red-600 rounded" checked={mtConfig.dailyDrawdown} onChange={e => setMtConfig({...mtConfig, dailyDrawdown: e.target.checked})} />
                  </div>
                  {mtConfig.dailyDrawdown && (
                    <input type="number" className="w-full p-2 rounded border border-red-200 dark:border-red-900/50 bg-white dark:bg-dark-card" placeholder="e.g. 5" value={mtConfig.dailyDrawdownPercent} onChange={e => setMtConfig({...mtConfig, dailyDrawdownPercent: Number(e.target.value)})} />
                  )}
                </div>

                <div className="bg-red-50 dark:bg-red-900/10 p-4 rounded-xl border border-red-100 dark:border-red-900/30">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-sm text-red-700 dark:text-red-400">Daily Profit Limit %</span>
                    <input type="checkbox" className="h-5 w-5 text-red-600 rounded" checked={mtConfig.dailyProfitLimit} onChange={e => setMtConfig({...mtConfig, dailyProfitLimit: e.target.checked})} />
                  </div>
                  {mtConfig.dailyProfitLimit && (
                    <input type="number" className="w-full p-2 rounded border border-red-200 dark:border-red-900/50 bg-white dark:bg-dark-card" placeholder="e.g. 5" value={mtConfig.dailyProfitPercent} onChange={e => setMtConfig({...mtConfig, dailyProfitPercent: Number(e.target.value)})} />
                  )}
                </div>

                <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700">
                  <label className="block text-sm font-bold mb-2">Max Open Positions per Symbol</label>
                  <input type="number" className="w-full p-2 rounded border dark:border-gray-600 dark:bg-dark-card" value={mtConfig.maxOpenPositions} onChange={e => setMtConfig({...mtConfig, maxOpenPositions: Number(e.target.value)})} />
                </div>
              </div>
            </section>

            <hr className="border-gray-200 dark:border-gray-800" />

            {/* Filter Management */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-800 pb-2">
                <Sliders className="h-6 w-6 text-purple-600" />
                <h3 className="text-xl font-bold">Filter Management</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <div>
                      <label className="block text-sm font-bold">High Impact News Filter</label>
                      <p className="text-xs text-gray-500">Block trades 30m before/after news</p>
                    </div>
                    <input type="checkbox" className="h-5 w-5 text-purple-600 rounded" checked={mtConfig.newsFilter} onChange={e => setMtConfig({...mtConfig, newsFilter: e.target.checked})} />
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700">
                  <label className="block text-sm font-bold mb-1">Magic Number</label>
                  <p className="text-[10px] text-gray-500 mb-2">Identifier for trades from this config</p>
                  <input type="number" className="w-full p-2 rounded border dark:border-gray-600 dark:bg-dark-card" value={mtConfig.magicNumber} onChange={e => setMtConfig({...mtConfig, magicNumber: Number(e.target.value)})} />
                </div>
              </div>
            </section>

            {/* Configuration Scope */}
            <div className="mt-8 mb-4 bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Filter className="h-5 w-5 text-purple-600" />
                  <span className="font-bold text-sm">Apply Configuration to:</span>
                </div>
                <select
                  value={editingScope}
                  onChange={e => setEditingScope(e.target.value)}
                  className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-card text-sm font-bold outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="global">Global (All Connections)</option>
                  <option value="selected">Selected Connection Only</option>
                </select>
              </div>
              <button
                onClick={handleUpdateConfig}
                disabled={isSavingConfig}
                className={`w-full py-3 border-2 font-bold rounded-xl transition flex items-center justify-center gap-2 ${isSavingConfig ? 'border-green-500 text-green-500 bg-green-50 dark:bg-green-900/10' : 'border-purple-600 text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20'}`}
              >
                {isSavingConfig ? <Check className="h-5 w-5 animate-bounce" /> : <Save className="h-5 w-5" />}
                {isSavingConfig ? 'Configuration Updated!' : 'Save Configuration'}
              </button>
            </div>

            <div className="flex justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
              <button onClick={prevStep} className="px-6 py-2 border border-gray-300 dark:border-gray-700 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800">
                Back
              </button>
              <button onClick={() => onComplete('home')} className="px-8 py-2 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-700 shadow-md">
                Complete Setup
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
