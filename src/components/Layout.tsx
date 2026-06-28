import React, { useState, useEffect } from 'react';
import { Minus, Maximize2, X, Home, Camera, Edit2, Eye, Image as ImageIcon, HelpCircle, BarChart2, Smile, Zap } from 'lucide-react';
import { ViewType } from '../types';

interface LayoutProps {
  currentView: ViewType;
  onChangeView: (view: ViewType) => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ currentView, onChangeView, children }) => {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'booth', icon: Camera, label: 'Booth' },
    { id: 'editor', icon: Edit2, label: 'Editor' },
    { id: 'preview', icon: Eye, label: 'Preview' },
    { id: 'gallery', icon: ImageIcon, label: 'Gallery' },
    { id: 'help', icon: HelpCircle, label: 'Help' },
  ] as const;

  return (
    <div className="flex flex-col min-h-screen text-on-surface">
      {/* TopAppBar */}
      <header className="bg-white/60 backdrop-blur-md dark:bg-surface-container/60 docked full-width top-0 border-b-2 border-outline-variant bg-white/60 backdrop-blur-md border-b-2 border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] flex justify-between items-center w-full px-4 h-12 z-50 fixed">
        <div className="flex items-center gap-4">
          <h1 className="font-headline-md text-headline-md font-extrabold text-secondary dark:text-secondary-fixed">Glowbooth</h1>
          <nav className="hidden md:flex gap-4 font-label-mono text-label-mono">
            <span className="text-on-surface-variant hover:bg-primary-container hover:text-on-primary-container cursor-pointer px-2 py-1">File</span>
            <span className="text-on-surface-variant hover:bg-primary-container hover:text-on-primary-container cursor-pointer px-2 py-1">Edit</span>
            <span className="text-on-surface-variant hover:bg-primary-container hover:text-on-primary-container cursor-pointer px-2 py-1">View</span>
            <span className="text-on-surface-variant hover:bg-primary-container hover:text-on-primary-container cursor-pointer px-2 py-1">Help</span>
          </nav>
        </div>
        <div className="flex items-center gap-2 text-secondary">
          <button className="p-1 border border-transparent hover:border-outline-variant bg-surface-container-lowest window-bevel-outset active:window-bevel-inset flex items-center justify-center w-6 h-6"><Minus size={14} /></button>
          <button className="p-1 border border-transparent hover:border-outline-variant bg-surface-container-lowest window-bevel-outset active:window-bevel-inset flex items-center justify-center w-6 h-6"><Maximize2 size={12} /></button>
          <button className="p-1 border border-transparent hover:border-outline-variant bg-surface-container-lowest window-bevel-outset active:window-bevel-inset flex items-center justify-center w-6 h-6 text-error"><X size={14} /></button>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-grow pt-12 pb-12 flex w-full">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col p-4 gap-4 bg-surface-container-low/80 dark:bg-surface-dim/80 fixed left-0 top-12 h-[calc(100vh-96px)] w-64 border-r-2 border-outline-variant shadow-[4px_0px_0px_0px_rgba(0,0,0,0.1)] transition-all z-40">
          <div className="mb-4">
            <h2 className="font-headline-md text-headline-md text-secondary">GLOWBOOTH</h2>
            <p className="font-label-mono text-xs opacity-70">v1.0.4-stable</p>
          </div>
          
          <nav className="flex flex-col gap-2 flex-grow">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => onChangeView(item.id as ViewType)}
                className={`flex items-center gap-3 p-3 rounded-md transition-transform font-button-text ${
                  currentView === item.id 
                    ? 'bg-secondary text-on-secondary shadow-inner' 
                    : 'text-on-surface hover:bg-white/40 hover:scale-105'
                }`}
              >
                <item.icon size={20} /> {item.label}
              </button>
            ))}
          </nav>

          <div className="flex flex-col gap-2">
            <button 
              onClick={() => onChangeView('booth')}
              className="gel-button w-full py-3 rounded-full text-white font-bold text-sm tracking-wider uppercase"
            >
              Launch Booth.exe
            </button>
            <div className="flex justify-between px-2 pt-2 border-t border-outline-variant">
              <button className="flex flex-col items-center text-on-surface hover:text-secondary">
                <BarChart2 size={16} />
                <span className="font-label-mono text-[10px]">Stats</span>
              </button>
              <button className="flex flex-col items-center text-on-surface hover:text-secondary">
                <Smile size={16} />
                <span className="font-label-mono text-[10px]">Mood</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <main className="md:ml-64 flex-grow w-full relative z-10 overflow-y-auto y2k-scrollbar">
          {children}
        </main>
      </div>

      {/* Taskbar */}
      <footer className="fixed bottom-0 w-full h-12 z-50 border-t-2 border-white bg-surface-container/80 backdrop-blur-lg shadow-[0_-2px_4px_rgba(0,0,0,0.1)] flex justify-between items-center px-2">
        <div className="flex items-center gap-2 h-full py-1">
          <button className="h-full bg-secondary text-on-secondary px-4 rounded-full font-button-text italic font-black shadow-md border border-[#00164f] hover:brightness-110 flex items-center gap-1 uppercase">
            <Zap size={16} fill="currentColor" /> GLOW
          </button>
          <div className="w-px h-full bg-outline-variant mx-1"></div>
          {/* Active app icon mock */}
          <div className="bg-primary-container border-inset shadow-inner px-3 py-1 font-label-mono text-xs flex items-center gap-1 cursor-default h-full border border-outline">
            {navItems.find(n => n.id === currentView)?.label}
          </div>
        </div>
        <div className="flex items-center gap-4 h-full py-1">
          <div className="bg-surface-container-highest border-outset px-3 py-1 font-label-mono text-xs h-full flex items-center shadow-sm">
            <span>{time}</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
