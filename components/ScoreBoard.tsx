
import React from 'react';

interface ScoreBoardProps {
  moves: number;
  time: number;
  bestMoves: number | null;
}

const ScoreBoard: React.FC<ScoreBoardProps> = ({ moves, time, bestMoves }) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 bg-white/80 backdrop-blur-sm p-4 rounded-2xl shadow-sm border border-white mb-6">
      <div className="flex flex-col items-center">
        <span className="text-gray-500 text-xs uppercase tracking-wider font-bold">Moves</span>
        <span className="text-2xl font-black text-indigo-600 font-mono">{moves}</span>
      </div>
      <div className="h-8 w-[1px] bg-gray-200 hidden sm:block"></div>
      <div className="flex flex-col items-center">
        <span className="text-gray-500 text-xs uppercase tracking-wider font-bold">Time</span>
        <span className="text-2xl font-black text-indigo-600 font-mono">{formatTime(time)}</span>
      </div>
      <div className="h-8 w-[1px] bg-gray-200 hidden sm:block"></div>
      <div className="flex flex-col items-center">
        <span className="text-gray-500 text-xs uppercase tracking-wider font-bold">Best</span>
        <span className="text-2xl font-black text-green-600 font-mono">{bestMoves || '--'}</span>
      </div>
    </div>
  );
};

export default ScoreBoard;
