import React from 'react';
import { Cpu, Loader2 } from 'lucide-react';

interface LoadingScreenProps {
  difficulty: string;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ difficulty }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 text-center">
      <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 max-w-md w-full flex flex-col items-center animate-in fade-in zoom-in duration-300">
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-blue-100 rounded-full animate-ping opacity-25"></div>
          <div className="relative bg-gray-900 text-white p-4 rounded-full">
            <Cpu className="w-10 h-10" />
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Generating Simulation</h2>
        <div className="flex items-center space-x-2 text-gray-500 mb-8">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span className="text-sm font-medium tracking-wide uppercase">
            Constructing {difficulty} Test
          </span>
        </div>

        <div className="w-full space-y-3">
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600 animate-[loading_2s_ease-in-out_infinite] w-1/3 rounded-full"></div>
          </div>
          <p className="text-xs text-gray-400">Synthesizing commercial scenarios & system failures...</p>
        </div>
      </div>
      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(100%); width: 60%; }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;