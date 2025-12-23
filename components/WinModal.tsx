
import React from 'react';

interface WinModalProps {
  moves: number;
  time: number;
  onRestart: () => void;
}

const WinModal: React.FC<WinModalProps> = ({ moves, time, onRestart }) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-indigo-900/40 backdrop-blur-md animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full text-center animate-bounce-in">
        <div className="mb-6 relative inline-block">
          <div className="text-6xl mb-4">🏆</div>
          <div className="absolute -top-2 -right-2 bg-yellow-400 text-white w-8 h-8 rounded-full flex items-center justify-center animate-bounce">
            <i className="fas fa-star"></i>
          </div>
        </div>
        
        <h2 className="text-4xl font-black text-gray-800 mb-2">WELL DONE!</h2>
        <p className="text-gray-500 font-medium mb-8">You found all pairs!</p>
        
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-indigo-50 p-4 rounded-2xl">
            <div className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Moves</div>
            <div className="text-2xl font-black text-indigo-600">{moves}</div>
          </div>
          <div className="bg-indigo-50 p-4 rounded-2xl">
            <div className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Time</div>
            <div className="text-2xl font-black text-indigo-600">{formatTime(time)}</div>
          </div>
        </div>
        
        <button 
          onClick={onRestart}
          className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-black rounded-2xl shadow-xl shadow-indigo-200 transition-all active:scale-95"
        >
          PLAY AGAIN
        </button>
      </div>
    </div>
  );
};

export default WinModal;
