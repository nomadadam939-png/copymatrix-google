import React, { useState } from 'react';
import { MessageSquare, BarChart3, Zap, ArrowRight, ArrowLeft, Check } from 'lucide-react';

interface ProviderOnboardingProps {
  onContinue: () => void;
  onBack: () => void;
}

export const ProviderOnboarding: React.FC<ProviderOnboardingProps> = ({ onContinue, onBack }) => {
  const [selectedType, setSelectedType] = useState<'telegram' | 'mt' | 'both' | null>(null);

  const options = [
    {
      id: 'telegram',
      title: 'Telegram Channel',
      icon: MessageSquare,
      desc: 'Connect existing channels or create new ones.',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      id: 'mt',
      title: 'MetaTrader 4/5',
      icon: BarChart3,
      desc: 'Copy trades directly from your trading terminal.',
      color: 'bg-green-100 text-green-600'
    },
    {
      id: 'both',
      title: 'Hybrid / Both',
      icon: Zap,
      desc: 'Distribute via Telegram and direct copier simultaneously.',
      color: 'bg-purple-100 text-purple-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg flex flex-col items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <button onClick={onBack} className="flex items-center text-gray-500 mb-8 hover:text-purple-600 transition">
           <ArrowLeft className="h-4 w-4 mr-2" /> Back
        </button>

        <h1 className="text-3xl font-bold text-center mb-2 text-gray-900 dark:text-white">How do you want to distribute signals?</h1>
        <p className="text-center text-gray-500 mb-12">Choose your primary source. You can always add more later.</p>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
           {options.map((opt) => (
             <div 
               key={opt.id}
               onClick={() => setSelectedType(opt.id as any)}
               className={`
                 relative cursor-pointer p-6 rounded-2xl border-2 transition-all duration-200
                 ${selectedType === opt.id 
                    ? 'border-purple-500 bg-white dark:bg-dark-card shadow-xl scale-105' 
                    : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-dark-card hover:border-purple-200'}
               `}
             >
               {selectedType === opt.id && (
                 <div className="absolute top-4 right-4 bg-purple-600 text-white rounded-full p-1">
                   <Check className="h-3 w-3" />
                 </div>
               )}
               <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${opt.color}`}>
                  <opt.icon className="h-7 w-7" />
               </div>
               <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{opt.title}</h3>
               <p className="text-sm text-gray-500">{opt.desc}</p>
             </div>
           ))}
        </div>

        <div className={`transition-all duration-500 overflow-hidden ${selectedType ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}>
           <div className="bg-white dark:bg-dark-card border border-gray-200 dark:border-gray-800 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between shadow-lg">
              <div className="mb-4 md:mb-0">
                 <h4 className="font-bold text-lg mb-1 text-gray-900 dark:text-white">Ready to start?</h4>
                 <p className="text-sm text-gray-500">
                   {selectedType === 'telegram' && "We'll help you connect your channels in the next step."}
                   {selectedType === 'mt' && "You'll need your broker credentials or EA setup next."}
                   {selectedType === 'both' && "We'll set up your master dashboard for full control."}
                 </p>
              </div>
              <button 
                onClick={onContinue}
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-xl hover:opacity-90 transition flex items-center shadow-md whitespace-nowrap"
              >
                Create Account <ArrowRight className="ml-2 h-5 w-5" />
              </button>
           </div>
        </div>

      </div>
    </div>
  );
};