
import React from 'react';
import { Difficulty, ThemeType } from '../types';
import { THEMES } from '../constants';

interface SettingsProps {
  difficulty: Difficulty;
  theme: ThemeType;
  onDifficultyChange: (d: Difficulty) => void;
  onThemeChange: (t: ThemeType) => void;
  onReset: () => void;
}

const Settings: React.FC<SettingsProps> = ({ 
  difficulty, theme, onDifficultyChange, onThemeChange, onReset 
}) => {
  return (
    <div className="w-full max-w-2xl flex flex-col sm:flex-row items-center gap-4 mb-8">
      <div className="flex-1 w-full bg-white/50 p-2 rounded-xl flex items-center justify-center gap-2">
        {(Object.values(Difficulty)).map((d) => (
          <button
            key={d}
            onClick={() => onDifficultyChange(d)}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
              difficulty === d 
                ? 'bg-indigo-600 text-white shadow-md' 
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      <div className="flex-1 w-full bg-white/50 p-2 rounded-xl flex items-center justify-center gap-2">
        {(Object.keys(THEMES) as ThemeType[]).map((t) => (
          <button
            key={t}
            onClick={() => onThemeChange(t)}
            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
              theme === t
                ? 'bg-indigo-600 text-white shadow-md scale-110'
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
            title={t}
          >
            <i className={`fas fa-${t === 'Animals' ? 'paw' : t === 'Fruits' ? 'apple-whole' : t === 'Space' ? 'rocket' : t === 'Food' ? 'burger' : 'tree'}`}></i>
          </button>
        ))}
      </div>

      <button 
        onClick={onReset}
        className="w-full sm:w-auto px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-black rounded-xl shadow-lg shadow-red-200 transition-all active:scale-95"
      >
        <i className="fas fa-undo mr-2"></i> RESTART
      </button>
    </div>
  );
};

export default Settings;
