import React, { useState } from 'react';
import { Moon, Sun, TrendingUp, Shield, Zap, CheckCircle, Smartphone, Wallet, Search, AlertTriangle, ChevronDown, Users, ExternalLink, Handshake, Mail, Info, Send, Cpu, BarChart3 } from 'lucide-react';
import { AppTheme } from '../types';

interface LandingPageProps {
  theme: AppTheme;
  toggleTheme: () => void;
  onNavigate: (page: string) => void;
  onLogin: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ theme, toggleTheme, onNavigate, onLogin }) => {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'annual' | 'sponsored' | null>(null);
  const [pricingTier, setPricingTier] = useState<'standard' | 'metaapi'>('metaapi');
  const [showSimulation, setShowSimulation] = useState(false);
  
  // Contact Form State
  const [ticketForm, setTicketForm] = useState({ name: '', email: '', subject: 'Support', message: '' });

  const handlePayment = () => {
    alert(`Redirecting to NowPayments Gateway (USDT) for ${selectedPlan} - ${pricingTier}...`);
  };

  const handleSimSignup = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(); // Direct to dashboard (Simulation)
  };

  const handleExplore = () => {
    onLogin();
  };

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Ticket submitted successfully! We will contact you shortly.");
    setTicketForm({ name: '', email: '', subject: 'Support', message: '' });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Shared button class for consistency
  const gradientBtnClass = "bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg hover:opacity-90 hover:shadow-purple-500/30 transition transform hover:-translate-y-0.5";

  return (
    <div className="min-h-screen transition-colors duration-300">
      {/* Header */}
      <nav className="fixed w-full z-50 bg-white/80 dark:bg-dark-bg/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <TrendingUp className="h-8 w-8 text-purple-600" />
              <span className="text-xl font-bold text-gray-900 dark:text-white">CopyMatrix</span>
            </div>
            
            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center space-x-6 mr-4">
               <button onClick={() => scrollToSection('about')} className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-purple-600 transition">About Us</button>
               <button onClick={() => scrollToSection('contact')} className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-purple-600 transition">Contact Support</button>
            </div>

            <div className="flex items-center space-x-4">
              <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition">
                {theme === AppTheme.DARK ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
              <button onClick={() => onNavigate('auth')} className="text-gray-600 dark:text-gray-300 hover:text-purple-500 font-medium hidden sm:block">
                Log In
              </button>
              <button onClick={() => onNavigate('auth')} className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-90 text-white px-4 py-2 rounded-lg transition shadow-md text-sm sm:text-base">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-8">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600">
              Automate Your Trading
            </span>
            <br />
            From Telegram to MetaTrader
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto">
            Copy signals instantly with AI-powered parsing, advanced risk management, and sub-second latency. Supports MT4 & MT5.
          </p>
          <div className="flex justify-center gap-4 flex-wrap mb-8">
            <button onClick={() => onNavigate('auth')} className={`px-8 py-4 text-lg ${gradientBtnClass}`}>
              Start Free Trial
            </button>
            <button 
              onClick={() => onNavigate('auth')}
              className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-xl text-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition flex items-center hover:border-purple-300"
            >
              <Users className="mr-2 h-5 w-5" />
              Sign up as Signal Provider
            </button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-gray-50 dark:bg-dark-card/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-white dark:bg-dark-card rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:border-purple-200 transition">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4">
                <Smartphone className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-bold mb-2">Telegram Integration</h3>
              <p className="text-gray-600 dark:text-gray-400">Connect any public or private channel. Our AI parses signals even with complex grammar or mixed languages.</p>
            </div>
            <div className="p-6 bg-white dark:bg-dark-card rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:border-purple-200 transition">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-xl font-bold mb-2">Risk Management</h3>
              <p className="text-gray-600 dark:text-gray-400">Fixed lots, risk %, trailing stops, and news filters. Protect your capital with automated equity guards.</p>
            </div>
            <div className="p-6 bg-white dark:bg-dark-card rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:border-purple-200 transition">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-bold mb-2">Lightning Fast</h3>
              <p className="text-gray-600 dark:text-gray-400">Server-side processing ensures trades are copied in milliseconds. No VPS required on your end.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          
          {/* Disclaimer */}
          <div className="bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-900/30 p-6 rounded-xl mb-12 text-sm text-yellow-800 dark:text-yellow-200">
            <h4 className="font-bold flex items-center mb-3 text-base">
              <AlertTriangle className="h-5 w-5 mr-2" />
              Disclaimer
            </h4>
            <div className="space-y-2 opacity-90">
              <p>We operate as a copy-trading ecosystem that helps you discover and connect with independent signal providers.</p>
              <p>Each signal provider is solely responsible for the quality and performance of their signals. Our responsibility is to deliver a reliable and secure system that enables fast, automated copying, supported by analytics, historical performance data, and risk insights to help you make informed decisions.</p>
              <p>You are responsible for conducting your own due diligence and selecting the signal provider(s) that best match your trading objectives and risk tolerance.</p>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-center mb-12">All-Inclusive Features</h2>

          {/* Single Feature Card */}
          <div className="bg-white dark:bg-dark-card rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 p-8 mb-16 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-600 to-indigo-600"></div>
            <div className="grid md:grid-cols-2 gap-6">
              <ul className="space-y-4">
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-lg">14-Day Free Trial</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-lg">Unlimited Telegram Channels</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-lg">Unlimited MT4/MT5 Signal Provider</span>
                </li>
              </ul>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-lg">AI Helper</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-lg">Comprehensive Trade Management</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-lg">Marketplace with comprehensive analytics & insights</span>
                </li>
              </ul>
            </div>
          </div>

          <h3 className="text-2xl font-bold text-center mb-8 text-gray-800 dark:text-gray-100">Choose Your Preferred Plan</h3>

          {/* Plan Selection Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 max-w-5xl mx-auto">
            {/* Monthly */}
            <button
              onClick={() => { setSelectedPlan(selectedPlan === 'monthly' ? null : 'monthly'); setPricingTier('metaapi'); }}
              className={`p-6 rounded-xl border-2 transition-all duration-200 text-center hover:bg-gray-50 dark:hover:bg-gray-800 ${
                selectedPlan === 'monthly' 
                  ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20 shadow-md transform scale-[1.02]' 
                  : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-card'
              }`}
            >
              <div className="text-xl font-bold mb-2 text-gray-900 dark:text-white">$19 or $28 / month</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">With or without MetaApi</div>
            </button>

            {/* Annual */}
            <button
              onClick={() => { setSelectedPlan(selectedPlan === 'annual' ? null : 'annual'); setPricingTier('metaapi'); }}
              className={`p-6 rounded-xl border-2 transition-all duration-200 text-center hover:bg-gray-50 dark:hover:bg-gray-800 ${
                selectedPlan === 'annual' 
                  ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20 shadow-md transform scale-[1.02]' 
                  : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-card'
              }`}
            >
              <div className="text-xl font-bold mb-2 text-gray-900 dark:text-white">$196 or $299 / year</div>
              <div className="text-xs text-green-600 font-bold">Save 14%</div>
            </button>

            {/* Sponsored Access */}
            <button
              onClick={() => setSelectedPlan(selectedPlan === 'sponsored' ? null : 'sponsored')}
              className={`p-6 rounded-xl border-2 transition-all duration-200 text-center hover:bg-gray-50 dark:hover:bg-gray-800 ${
                selectedPlan === 'sponsored' 
                  ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20 shadow-md transform scale-[1.02]' 
                  : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-card'
              }`}
            >
              <div className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Sponsored</div>
              <div className="text-xs text-blue-500 font-bold">Via Provider</div>
            </button>
          </div>

          {/* Details Dropdown Window */}
          <div className={`overflow-hidden transition-all duration-300 ease-in-out ${selectedPlan ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="bg-gray-50 dark:bg-dark-card/50 border border-gray-200 dark:border-gray-800 rounded-xl p-8 relative max-w-3xl mx-auto">
              
              {(selectedPlan === 'monthly' || selectedPlan === 'annual') && (
                <div className="animate-in fade-in slide-in-from-top-2 duration-300 text-center">
                  <h4 className="text-lg font-bold mb-6">
                    {selectedPlan === 'monthly' ? 'Monthly Subscription' : 'Annual Subscription'}
                  </h4>
                  
                  {/* Tier Toggle */}
                  <div className="flex justify-center items-center space-x-4 mb-6">
                    <button 
                      onClick={() => setPricingTier('standard')}
                      className={`px-4 py-2 rounded-lg border-2 font-medium transition ${
                        pricingTier === 'standard' 
                        ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300' 
                        : 'border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-gray-300'
                      }`}
                    >
                      Without MetaApi<br/>
                      <span className="text-sm">
                        {selectedPlan === 'monthly' ? '$19/mo' : '$196/yr'}
                      </span>
                    </button>
                    <div className="w-px h-10 bg-gray-300 dark:bg-gray-700"></div>
                    <button 
                      onClick={() => setPricingTier('metaapi')}
                      className={`px-4 py-2 rounded-lg border-2 font-medium transition ${
                        pricingTier === 'metaapi' 
                        ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300' 
                        : 'border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-gray-300'
                      }`}
                    >
                      With MetaApi<br/>
                      <span className="text-sm">
                        {selectedPlan === 'monthly' ? '$28/mo' : '$299/yr'}
                      </span>
                    </button>
                  </div>

                  <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed max-w-2xl mx-auto">
                    Get full access to all registered signal providers, including performance analytics, risk metrics, and admission conditions. Cancel anytime, no long-term commitment.
                  </p>

                  <div className="mb-6">
                    <a 
                      href="https://metaapi.cloud/estimate-costs?metaApi=true&apiType=realTimeStreaming&copyFactoryApi=true&cloudType=cloud-g2&reliability=HIGH" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm text-purple-600 dark:text-purple-400 hover:underline"
                    >
                      Check actual API cost <ExternalLink className="h-3 w-3 ml-1" />
                    </a>
                  </div>

                  <div className="flex flex-col items-center gap-3">
                    <button 
                      onClick={handlePayment}
                      className={`px-8 py-3 w-64 ${gradientBtnClass} flex items-center justify-center`}
                    >
                      <Wallet className="w-5 h-5 mr-2" />
                      Pay Now (USDT)
                    </button>
                    <button 
                      onClick={handleExplore}
                      className="px-8 py-2 w-64 text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition"
                    >
                      Explore before commit
                    </button>
                  </div>
                </div>
              )}

              {selectedPlan === 'sponsored' && (
                <div className="animate-in fade-in slide-in-from-top-2 duration-300 text-center">
                  <h4 className="text-lg font-bold mb-3">Sponsored Access Details</h4>
                  <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                    Some signal providers have agreed to cover the platform access fee for their followers. Access depends on provider's admission requirements, such as minimum balance, IB program, or revenue sharing conditions.
                  </p>
                  <div className="flex flex-col items-center gap-3">
                     <button onClick={() => onNavigate('auth')} className={`px-8 py-3 w-64 ${gradientBtnClass} flex items-center justify-center`}>
                       <Search className="w-5 h-5 mr-2" />
                       Find Sponsored Providers
                     </button>
                     <button 
                      onClick={handleExplore}
                      className="px-8 py-2 w-64 text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition"
                    >
                      Explore before commit
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Simulation Mode Toggle */}
          <div className="mt-12 text-center">
            <button 
              onClick={() => setShowSimulation(!showSimulation)}
              className="inline-flex items-center text-lg font-medium text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition"
            >
              Can’t decide yet? Test the system in simulation mode — free
              <ChevronDown className={`ml-2 h-5 w-5 transition-transform duration-300 ${showSimulation ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Simulation Mode Content */}
          <div className={`overflow-hidden transition-all duration-500 ease-in-out ${showSimulation ? 'max-h-[1200px] opacity-100 mt-8' : 'max-h-0 opacity-0'}`}>
            <div className="bg-white dark:bg-dark-card border-2 border-purple-100 dark:border-purple-900/30 rounded-2xl p-8 max-w-5xl mx-auto shadow-2xl relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-indigo-600"></div>
                
                <div className="grid lg:grid-cols-2 gap-10">
                    {/* Left Column: Description & Limitations */}
                    <div>
                        <h3 className="text-2xl font-bold mb-4 flex items-center">
                            <span className="bg-purple-100 dark:bg-purple-900/30 text-purple-600 p-2 rounded-lg mr-3"><Zap className="h-6 w-6" /></span>
                            Simulation Mode
                        </h3>
                        
                        <div className="prose dark:prose-invert mb-6">
                            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                Test the platform using real signals from real providers in a simulated environment.
                            </p>
                            <ul className="space-y-2 mt-4">
                                <li className="flex items-start"><CheckCircle className="h-5 w-5 text-green-500 mr-2 shrink-0" /> Explore all platform features</li>
                                <li className="flex items-start"><CheckCircle className="h-5 w-5 text-green-500 mr-2 shrink-0" /> Follow multiple signal providers simultaneously</li>
                            </ul>
                        </div>

                        {/* Limitations */}
                        <div className="bg-orange-50 dark:bg-orange-900/10 border border-orange-200 dark:border-orange-900/30 rounded-xl p-5">
                            <h4 className="font-bold text-orange-800 dark:text-orange-300 flex items-center mb-3">
                                <AlertTriangle className="h-5 w-5 mr-2" />
                                Simulation Limitations
                            </h4>
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                                You cannot connect a real trading account. Live signals are partially masked.
                            </p>
                        </div>
                    </div>

                    {/* Right Column: Signup Form */}
                    <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-8 border border-gray-100 dark:border-gray-700">
                        <h3 className="text-xl font-bold mb-6">Create Free Account</h3>
                        <form onSubmit={handleSimSignup} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Email Address</label>
                                <input required type="email" className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-dark-card focus:ring-2 focus:ring-purple-500 outline-none" placeholder="john@example.com" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Password</label>
                                <input required type="password" className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-dark-card focus:ring-2 focus:ring-purple-500 outline-none" placeholder="••••••••" />
                            </div>
                            
                            <div className="pt-2">
                                <button type="submit" className={`w-full py-4 flex items-center justify-center ${gradientBtnClass}`}>
                                    <Zap className="h-5 w-5 mr-2" />
                                    Start Simulation Mode
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
          </div>

        </div>
      </section>

      {/* Partner CTA Section */}
      <section className="py-16 bg-gradient-to-br from-indigo-600 to-purple-700 dark:from-indigo-900 dark:to-purple-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-400 opacity-20 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-4 flex items-center justify-center md:justify-start">
                <Handshake className="h-10 w-10 mr-4 text-purple-200" />
                Partner Program
              </h2>
              <p className="text-xl md:text-2xl text-purple-100 font-medium max-w-3xl">
                Become our distribution partner and get comprehensive commissions.
              </p>
              <p className="mt-2 text-purple-200">
                Join our network of affiliates and earn recurring revenue for every trader you bring.
              </p>
            </div>
            <button 
              onClick={() => onNavigate('auth')}
              className="px-8 py-4 bg-white text-purple-700 hover:bg-gray-50 font-bold rounded-xl shadow-xl transition transform hover:-translate-y-1 text-lg whitespace-nowrap"
            >
              Join Now
            </button>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 bg-white dark:bg-dark-card border-t border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 flex items-center justify-center">
              <Info className="h-8 w-8 text-purple-600 mr-3" />
              About CopyMatrix
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-purple-600 to-indigo-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="prose dark:prose-invert text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              <p className="mb-6">
                CopyMatrix is a next-generation automated trading ecosystem designed to seamlessly bridge the gap between signal providers on Telegram and traders using MetaTrader 4 & 5.
              </p>
              <p className="mb-6">
                Our platform utilizes cutting-edge AI (Gemini 2.5 Flash) to parse natural language signals from any Telegram channel, converting them into structured trade commands executed with millisecond latency.
              </p>
              <p>
                Whether you are a professional signal provider looking to automate your distribution or a trader seeking to diversify your portfolio, CopyMatrix provides the infrastructure, security, and analytics you need to succeed.
              </p>
            </div>
            <div className="bg-gray-100 dark:bg-gray-900 rounded-2xl p-8 border border-gray-200 dark:border-gray-800 relative overflow-hidden">
               <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl"></div>
               <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl"></div>
               
               <div className="relative z-10 space-y-6">
                 <div className="flex items-center space-x-4">
                   <div className="bg-white dark:bg-dark-card p-3 rounded-lg shadow-sm">
                     <Smartphone className="h-6 w-6 text-blue-500" />
                   </div>
                   <div className="h-0.5 flex-1 bg-gray-200 dark:bg-gray-700"></div>
                   <div className="bg-white dark:bg-dark-card p-3 rounded-lg shadow-sm">
                     <Cpu className="h-6 w-6 text-purple-500" />
                   </div>
                   <div className="h-0.5 flex-1 bg-gray-200 dark:bg-gray-700"></div>
                   <div className="bg-white dark:bg-dark-card p-3 rounded-lg shadow-sm">
                     <BarChart3 className="h-6 w-6 text-green-500" />
                   </div>
                 </div>
                 <div className="text-center">
                    <p className="font-mono text-sm text-purple-600 dark:text-purple-400">Processing Time: &lt; 200ms</p>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section id="contact" className="py-20 bg-gray-50 dark:bg-dark-bg border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 flex items-center justify-center">
              <Mail className="h-8 w-8 text-purple-600 mr-3" />
              Contact Us
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Have a question or need support? Open a ticket below.
            </p>
          </div>

          <div className="bg-white dark:bg-dark-card rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-gray-800">
            <form onSubmit={handleTicketSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Your Name</label>
                  <input 
                    type="text" 
                    required 
                    value={ticketForm.name}
                    onChange={(e) => setTicketForm({...ticketForm, name: e.target.value})}
                    className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-gray-800 focus:ring-2 focus:ring-purple-500 outline-none transition" 
                    placeholder="John Doe" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Email Address</label>
                  <input 
                    type="email" 
                    required 
                    value={ticketForm.email}
                    onChange={(e) => setTicketForm({...ticketForm, email: e.target.value})}
                    className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-gray-800 focus:ring-2 focus:ring-purple-500 outline-none transition" 
                    placeholder="john@example.com" 
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Ticket Type</label>
                <select 
                   value={ticketForm.subject}
                   onChange={(e) => setTicketForm({...ticketForm, subject: e.target.value})}
                   className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-gray-800 focus:ring-2 focus:ring-purple-500 outline-none transition"
                >
                  <option value="Support">Technical Support</option>
                  <option value="Sales">Sales & Billing</option>
                  <option value="Partnership">Partnership & Distribution</option>
                  <option value="Bug">Report a Bug</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Message</label>
                <textarea 
                  required 
                  rows={5}
                  value={ticketForm.message}
                  onChange={(e) => setTicketForm({...ticketForm, message: e.target.value})}
                  className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-gray-800 focus:ring-2 focus:ring-purple-500 outline-none transition resize-none" 
                  placeholder="Describe your issue or inquiry..." 
                ></textarea>
              </div>

              <div className="flex justify-end">
                <button 
                  type="submit" 
                  className={`px-8 py-3 ${gradientBtnClass} flex items-center`}
                >
                  <Send className="h-5 w-5 mr-2" />
                  Submit Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-dark-card border-t border-gray-200 dark:border-gray-800 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center space-x-2">
               <TrendingUp className="h-6 w-6 text-purple-600" />
               <span className="text-xl font-bold text-gray-900 dark:text-white">CopyMatrix</span>
            </div>
            <div className="flex space-x-6 text-sm text-gray-500">
               <button onClick={() => scrollToSection('about')} className="hover:text-purple-600">About</button>
               <button onClick={() => scrollToSection('contact')} className="hover:text-purple-600">Contact</button>
               <button className="hover:text-purple-600">Privacy Policy</button>
               <button className="hover:text-purple-600">Terms of Service</button>
            </div>
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} CopyMatrix Inc.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;