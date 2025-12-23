
import React from 'react';
import { CardData } from '../types';

interface CardProps {
  card: CardData;
  onClick: () => void;
  disabled: boolean;
}

const Card: React.FC<CardProps> = ({ card, onClick, disabled }) => {
  return (
    <div 
      className={`relative h-20 sm:h-24 md:h-28 perspective-1000 cursor-pointer ${disabled ? 'pointer-events-none' : ''}`}
      onClick={onClick}
    >
      <div className={`relative w-full h-full duration-500 preserve-3d transition-transform transform ${card.isFlipped || card.isMatched ? 'rotate-y-180' : ''}`}>
        {/* Front Face (Hidden content) */}
        <div className={`absolute w-full h-full backface-hidden rounded-xl shadow-md border-2 border-white flex items-center justify-center rotate-y-180 bg-white ${card.isMatched ? 'opacity-80 scale-95 transition-all' : ''}`}>
          <i className={`fas fa-${card.value} text-2xl sm:text-3xl md:text-4xl ${card.colorClass}`}></i>
        </div>

        {/* Back Face (Pattern) */}
        <div className="absolute w-full h-full backface-hidden rounded-xl shadow-lg border-2 border-white bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center group overflow-hidden">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="grid grid-cols-4 grid-rows-4 w-full h-full">
              {Array.from({ length: 16 }).map((_, i) => (
                <div key={i} className="border border-white/30"></div>
              ))}
            </div>
          </div>
          <i className="fas fa-question text-white/50 text-xl sm:text-2xl group-hover:scale-110 transition-transform"></i>
        </div>
      </div>
    </div>
  );
};

export default Card;
