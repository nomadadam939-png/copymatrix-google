import React, { useState, useEffect } from 'react';
import { AppTheme, User } from './types';
import LandingPage from './components/LandingPage';
import Auth from './components/Auth';
import DashboardLayout from './components/DashboardLayout';
import {
  HomeView,
  SourcesView,
  DestinationsView,
  CopierConfigView,
  AIParserView,
  HistoryView,
  ConnectionWizardView,
  MetaTraderWizardView,
  MarketplaceView
} from './components/DashboardViews';

const App: React.FC = () => {
  // Theme State - Defaulting to Dark Mode
  const [theme, setTheme] = useState<AppTheme>(AppTheme.DARK);

  // Navigation State
  const [currentPage, setCurrentPage] = useState('landing'); 
  const [activeDashboardTab, setActiveDashboardTab] = useState('home');
  const [dashboardParams, setDashboardParams] = useState<any>({});

  // User State (Mock)
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (theme === AppTheme.DARK) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === AppTheme.LIGHT ? AppTheme.DARK : AppTheme.LIGHT);
  };

  const handleLogin = () => {
    setUser({
      id: '123',
      name: 'Trader Admin',
      email: 'admin@trader.com',
      plan: 'pro',
      role: 'trader',
      licenseKey: 'KEY-8821-X99',
      expiryDate: '2024-12-31'
    });
    setCurrentPage('dashboard');
    setActiveDashboardTab('home');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('landing');
  };

  const handleNavigate = (tab: string, params?: any) => {
    setActiveDashboardTab(tab);
    setDashboardParams(params || {});
  };

  const renderDashboardContent = () => {
    if (!user) return null;

    switch (activeDashboardTab) {
      case 'home': return <HomeView user={user} onNavigate={handleNavigate} />;
      case 'wizard': return <ConnectionWizardView onComplete={(tab) => handleNavigate(tab)} initialStep={dashboardParams.step} />;
      case 'metatrader-wizard': return <MetaTraderWizardView onComplete={(tab) => handleNavigate(tab)} initialStep={dashboardParams.step} />;
      case 'marketplace': return <MarketplaceView />;
      case 'sources': return <SourcesView />;
      case 'destinations': return <DestinationsView initialMode={dashboardParams.mode} initialStep={dashboardParams.step} />;
      case 'copier': return <CopierConfigView />;
      case 'parser': return <AIParserView />;
      case 'history': return <HistoryView />;
      default: return <HomeView user={user} onNavigate={handleNavigate} />;
    }
  };

  return (
    <>
      {currentPage === 'landing' && (
        <LandingPage 
          theme={theme} 
          toggleTheme={toggleTheme} 
          onNavigate={setCurrentPage} 
          onLogin={handleLogin}
        />
      )}
      
      {currentPage === 'auth' && (
        <Auth 
          onLogin={handleLogin} 
          onBack={() => setCurrentPage('landing')} 
          theme={theme}
          toggleTheme={toggleTheme}
        />
      )}

      {currentPage === 'dashboard' && user && (
        <DashboardLayout 
          user={user} 
          activeTab={activeDashboardTab} 
          setActiveTab={(tab) => handleNavigate(tab)}
          onLogout={handleLogout}
          theme={theme}
          toggleTheme={toggleTheme}
        >
          {renderDashboardContent()}
        </DashboardLayout>
      )}
    </>
  );
};

export default App;
