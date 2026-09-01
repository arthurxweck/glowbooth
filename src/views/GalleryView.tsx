import React from 'react';
import { Window } from '../components/Window';
import { GelButton } from '../components/GelButton';
import { HardDrive, Sparkles } from 'lucide-react';

export const GalleryView: React.FC = () => {
  const photos = [
    {
      id: 1,
      title: 'snap_0402.jpg',
      tag: 'CUTE',
      size: '12 KB',
      date: 'Oct 24, 2004',
      image: "/adultsfx_1787344263_3968853567150341844_51821182502.jpg",
      tagColor: 'bg-tertiary-container text-on-tertiary-container'
    },
    {
      id: 2,
      title: 'cyber_grid.png',
      tag: 'CYBER',
      size: '45 KB',
      date: 'Nov 12, 2004',
      image: "/adultsfx_1787344263_3968853346035027102_51821182502.jpg",
      tagColor: 'bg-primary-container text-on-primary-container'
    },
    {
      id: 3,
      title: 'dreams.bmp',
      tag: 'DREAMY',
      size: '88 KB',
      date: 'Dec 01, 2004',
      image: "/jackinnanen_1788032513_3974624955789684656_274201060.jpg",
      tagColor: 'bg-surface-container-highest text-on-surface'
    },
    {
      id: 4,
      title: 'device_01.gif',
      tag: 'VINTAGE',
      size: '24 KB',
      date: 'Jan 15, 2005',
      image: "/jackinnanen_1788032513_3974624953365306465_274201060.jpg",
      tagColor: 'bg-error-container text-on-error-container'
    },
    {
      id: 5,
      title: 'ui_concept.jpg',
      tag: 'CYBER',
      size: '156 KB',
      date: 'Feb 22, 2005',
      image: "/jackinnanen_1788032513_3974624939599578895_274201060.jpg",
      tagColor: 'bg-tertiary-container text-on-tertiary-container'
    },
  ];

  return (
    <div className="p-4 md:p-8 relative h-full flex flex-col items-center">
      <Window title="C:\Users\Glow\Gallery_Archive" className="w-full max-w-6xl flex flex-col flex-grow">
        {/* Toolbar */}
        <div className="bg-surface-container-highest border-b border-outline-variant px-3 py-2 flex gap-4 font-label-mono text-on-surface-variant -mx-4 -mt-4">
          <span className="cursor-pointer hover:text-secondary hover:underline">Organize</span>
          <span className="cursor-pointer hover:text-secondary hover:underline">Share</span>
          <span className="cursor-pointer hover:text-secondary hover:underline">Print</span>
        </div>
        
        <div className="bg-surface-container-lowest inset-bevel p-6 mt-4 flex-grow relative overflow-y-auto y2k-scrollbar" style={{ backgroundImage: 'radial-gradient(#e3e3d8 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
          
          <Sparkles className="absolute top-4 right-4 text-primary-fixed-dim opacity-30 transform rotate-12 pointer-events-none" size={64} />



          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {photos.map(p => (
              <div key={p.id} className="bg-surface-container-low border-2 border-secondary shadow-[4px_4px_0px_0px_rgba(30,80,210,0.3)] p-2 hover:scale-[1.03] hover:shadow-[6px_6px_0px_0px_rgba(30,80,210,0.4)] transition-all duration-200 cursor-pointer flex flex-col group">
                <div className="w-full aspect-square border border-outline-variant bg-surface-variant mb-2 overflow-hidden relative">
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="flex justify-between items-start mb-2">
                  <p className="font-label-mono text-on-surface font-bold truncate pr-2">{p.title}</p>
                  <span className={`${p.tagColor} font-label-mono text-[10px] px-1 border border-outline-variant`}>{p.tag}</span>
                </div>
                <div className="flex justify-between items-center mt-auto text-on-surface-variant font-label-mono text-[10px]">
                  <span>{p.size}</span>
                  <span>{p.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Status Bar */}
        <div className="bg-surface-container-highest border-t border-outline-variant px-3 py-1 flex justify-between items-center font-label-mono text-on-surface-variant -mx-4 -mb-4 mt-4">
          <span>{photos.length} object(s)</span>
          <div className="flex gap-4">
            <span className="flex items-center gap-1"><HardDrive size={14} /> 325 KB</span>
            <span>My Computer</span>
          </div>
        </div>
      </Window>
    </div>
  );
};
