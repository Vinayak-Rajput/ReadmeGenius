import React from 'react';
import { FileText, Github, Sparkles } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center gap-2">
        <div className="bg-indigo-600 p-2 rounded-lg">
          <FileText className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-xl font-bold text-slate-800 tracking-tight">
          Readme<span className="text-indigo-600">Genius</span>
        </h1>
      </div>
      
      <div className="flex items-center gap-4">
        <a 
          href="#" 
          className="text-slate-500 hover:text-slate-800 transition-colors flex items-center gap-2 text-sm font-medium"
        >
          <Github className="w-4 h-4" />
          <span>View Source</span>
        </a>
        <div className="h-4 w-px bg-slate-200"></div>
        <div className="flex items-center gap-1 text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full border border-indigo-100">
          <Sparkles className="w-3 h-3" />
          <span>Powered by Gemini</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
