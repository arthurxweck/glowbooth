import React from 'react';

interface GelButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
}

export const GelButton: React.FC<GelButtonProps> = ({ children, className = '', ...props }) => {
  return (
    <button 
      className={`gel-button font-button-text uppercase tracking-wider ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
