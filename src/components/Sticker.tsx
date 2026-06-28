import React from 'react';

interface StickerProps {
  icon: React.ElementType;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  rotation?: number;
  colorClass?: string;
  size?: number;
  className?: string;
}

export const Sticker: React.FC<StickerProps> = ({ 
  icon: Icon, 
  top, left, right, bottom, 
  rotation = 5, 
  colorClass = 'text-tertiary-container',
  size = 48,
  className = ''
}) => {
  return (
    <div 
      className={`sticker ${colorClass} ${className}`}
      style={{
        top, left, right, bottom,
        transform: `rotate(${rotation}deg)`
      }}
    >
      <Icon size={size} fill="currentColor" />
    </div>
  );
};
