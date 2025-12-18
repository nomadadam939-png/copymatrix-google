import React, { useState } from 'react';
import { ArrowLeft, Sun, Moon } from 'lucide-react';
import { AppTheme } from '../types';

interface AuthProps {
  onLogin: () => void;
  onBack: () => void;
  theme: AppTheme;
  toggleTheme: () => void;
}

const Auth: React.FC<AuthProps> = ({ 
  onLogin, 
  onBack, 
  theme, 
  toggleTheme 
}) => {
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-50 dark:bg-dark-bg transition-colors duration-200 relative">
      
      {/* Theme Toggle Top Right */}
      <div className="absolute top-4 right-4">
        <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition text-gray-600 dark:text-gray-300">
          {theme === AppTheme.DARK ? <Sun className="h-6 w-6" /> : <Moon className="h-6 w-6" />}
        </button>
      </div>

      <div className="w-full max-w-md bg-white dark:bg-dark-card rounded-2xl shadow-xl p-8 border border-gray-200 dark:border-gray-800 animate-in fade-in zoom-in duration-300">
        <button onClick={onBack} className="flex items-center text-sm text-gray-500 mb-6 hover:text-purple-600 transition">
          <ArrowLeft className="h-4 w-4 mr-1" /> Back
        </button>
        
        <h2 className="text-3xl font-bold text-center mb-2 text-gray-900 dark:text-white">
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h2>
        <p className="text-center text-gray-500 mb-8">
          {isLogin ? 'Sign in to manage your trading automation' : 'Join our network to automate signals'}
        </p>

        <div className="space-y-4">
          <button 
            onClick={onLogin}
            className="w-full py-3 px-4 border border-gray-300 dark:border-gray-600 rounded-lg flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800 transition bg-white dark:bg-dark-card text-gray-700 dark:text-gray-200"
          >
            <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5 mr-3" />
            <span className="font-medium">Continue with Google</span>
          </button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-300 dark:border-gray-700"></div></div>
            <div className="relative flex justify-center text-sm"><span className="px-2 bg-white dark:bg-dark-card text-gray-500">Or continue with email</span></div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">Full Name</label>
                <input type="text" className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-purple-500 outline-none transition" placeholder="John Doe" />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">Email</label>
              <input type="email" className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-purple-500 outline-none transition" placeholder="you@example.com" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">Password</label>
              <input type="password" className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-purple-500 outline-none transition" placeholder="••••••••" />
            </div>
            <button type="submit" className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-90 text-white font-bold rounded-lg transition shadow-lg">
              {isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <div className="mt-6 text-center text-sm">
            <p className="text-gray-500">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button 
                onClick={() => setIsLogin(!isLogin)} 
                className="text-purple-600 hover:underline font-bold"
              >
                {isLogin ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;