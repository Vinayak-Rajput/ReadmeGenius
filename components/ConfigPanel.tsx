import React from 'react';
import { ReadmeConfig } from '../types';
import { Settings, AlignLeft, Hash, Smile } from 'lucide-react';

interface ConfigPanelProps {
  config: ReadmeConfig;
  setConfig: React.Dispatch<React.SetStateAction<ReadmeConfig>>;
}

const ConfigPanel: React.FC<ConfigPanelProps> = ({ config, setConfig }) => {
  const handleChange = (key: keyof ReadmeConfig, value: any) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-4">
      <div className="flex items-center gap-2 mb-3 text-sm font-semibold text-slate-700">
        <Settings className="w-4 h-4" />
        <span>Generation Settings</span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Tone Selection */}
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-500 block">Tone</label>
          <select 
            className="w-full text-sm border-slate-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-1.5 bg-slate-50"
            value={config.tone}
            onChange={(e) => handleChange('tone', e.target.value)}
          >
            <option value="professional">Professional</option>
            <option value="casual">Casual & Friendly</option>
            <option value="enthusiastic">Enthusiastic</option>
          </select>
        </div>

        {/* Checkbox Options */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleChange('includeBadges', !config.includeBadges)}>
            <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${config.includeBadges ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 bg-white'}`}>
                {config.includeBadges && <AlignLeft className="w-3 h-3 text-white" />}
            </div>
            <span className="text-sm text-slate-600 select-none">Include Badges</span>
        </div>

        <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleChange('includeTableOfContents', !config.includeTableOfContents)}>
            <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${config.includeTableOfContents ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 bg-white'}`}>
                {config.includeTableOfContents && <Hash className="w-3 h-3 text-white" />}
            </div>
            <span className="text-sm text-slate-600 select-none">Table of Contents</span>
        </div>

        <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleChange('includeEmoji', !config.includeEmoji)}>
            <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${config.includeEmoji ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 bg-white'}`}>
                {config.includeEmoji && <Smile className="w-3 h-3 text-white" />}
            </div>
            <span className="text-sm text-slate-600 select-none">Use Emojis</span>
        </div>

      </div>
    </div>
  );
};

export default ConfigPanel;
