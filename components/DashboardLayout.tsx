import React from 'react';
import { 
  Sun,
  Moon,
  LogOut,
  Zap,
  Ticket
} from 'lucide-react';
import { User, AppTheme } from '../types';

interface DashboardLayoutProps {
  user: User;
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
  theme: AppTheme;
  toggleTheme: () => void;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ 
  user, children, activeTab, setActiveTab, onLogout, theme, toggleTheme 
}) => {
  
  return (
    <div className="min-h-screen bg-[#0B1120] text-gray-100 font-sans transition-colors duration-200 flex flex-col selection:bg-purple-500/30 selection:text-purple-200">
      
      {/* Top Navigation Bar */}
      <header className="bg-[#0f172a] border-b border-gray-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Left Side: Brand */}
            <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => setActiveTab('home')}>
              <div className="bg-gradient-to-tr from-purple-600 to-indigo-600 p-1.5 rounded-lg mr-3 shadow-lg shadow-purple-900/20">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">CopyMatrix</span>
            </div>

            {/* Right Side: User & Actions */}
            <div className="flex items-center space-x-3 sm:space-x-4 flex-shrink-0 ml-4">
              
              <button 
                onClick={() => alert("Support Ticket System Opening...")}
                className="hidden md:flex items-center px-3 py-2 text-sm font-medium text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg transition"
              >
                <Ticket className="h-4 w-4 mr-2 text-purple-500" />
                Support Ticket
              </button>

              <button 
                onClick={toggleTheme} 
                className="p-2 text-gray-400 hover:bg-gray-800 rounded-full transition hidden sm:block"
              >
                {theme === AppTheme.DARK ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>

              <div className="h-6 w-px bg-gray-800 mx-2 hidden sm:block"></div>
              
              <div className="flex items-center group cursor-pointer">
                 <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-500 flex items-center justify-center text-white font-bold text-xs shadow-md ring-2 ring-[#0f172a] group-hover:ring-purple-500/50 transition-all">
                    {user.name.charAt(0)}
                 </div>
                 <span className="ml-3 text-sm font-medium text-gray-300 hidden sm:block group-hover:text-white transition">{user.name}</span>
              </div>

              <button 
                onClick={onLogout}
                className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-900/10 rounded-lg transition"
                title="Logout"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-500">
         {children}
      </main>
    </div>
  );
};

export default DashboardLayout;