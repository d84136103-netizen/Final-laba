
import React from 'react';
import { ReelSymbol } from '../types';

interface SymbolIconProps {
  symbol: ReelSymbol;
  size?: string;
  className?: string;
}

export const SymbolIcon: React.FC<SymbolIconProps> = ({ symbol, size = "text-4xl", className = "" }) => {
  return (
    <div className={`flex flex-col items-center justify-center h-full w-full ${className}`}>
      <i className={`fa-solid ${symbol.icon} ${symbol.color} ${size} mb-1 drop-shadow-sm`}></i>
      <span className="text-[10px] uppercase font-bold text-orange-800 opacity-60 tracking-wider">{symbol.label}</span>
    </div>
  );
};
