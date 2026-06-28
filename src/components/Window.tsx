import React from 'react';
import { Minus, Square, X } from 'lucide-react';

interface WindowProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  onClose?: () => void;
  headerColor?: string;
}

export const Window: React.FC<WindowProps> = ({ 
  title, 
  children, 
  className = '', 
  onClose,
  headerColor = 'bg-secondary'
}) => {
  return (
    <div className={`window-bevel bg-surface flex flex-col ${className}`}>
      <div className={`${headerColor} text-on-secondary px-2 py-1 flex justify-between items-center border-b border-outline`}>
        <span className="font-label-mono font-bold text-xs">{title}</span>
        <div className="flex gap-1">
          <button className="w-4 h-4 bg-surface-container border border-on-surface-variant flex items-center justify-center hover:bg-surface-variant">
            <Minus size={10} className="text-on-surface" />
          </button>
          <button className="w-4 h-4 bg-surface-container border border-on-surface-variant flex items-center justify-center hover:bg-surface-variant">
            <Square size={8} className="text-on-surface" />
          </button>
          <button 
            onClick={onClose}
            className="w-4 h-4 bg-error text-on-error border border-on-surface-variant flex items-center justify-center hover:brightness-110"
          >
            <X size={10} />
          </button>
        </div>
      </div>
      <div className="p-4 flex-grow flex flex-col">
        {children}
      </div>
    </div>
  );
};
