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
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBCWtgInT-3arXpN4pbcW7cWeUj1PRw6gCGyw4qNDiJ0-cD2nX0JByEIZfFSfQHwYkbhOY1HQ8At8fOBmqHmvdztPmzWfy9Wi1DmOuVjsq3TNvZi_iJCGHx0HP3uAvQEExq0WZFNiTOzy1023n3NQPxn2RElWyH0dQxbHauUd7SDzISTrxhQ9W5PWG6LzlSRUz9bKfLJ8hCH489NENNC8OSCaNRpTY4NYBMGYPNN1kb9AsUWBFOoAdsX-ygoak6cgCB3cJDGCCm70E",
      tagColor: 'bg-tertiary-container text-on-tertiary-container'
    },
    {
      id: 2,
      title: 'cyber_grid.png',
      tag: 'CYBER',
      size: '45 KB',
      date: 'Nov 12, 2004',
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCrcVAHZSqO_IL2LG7b_44pJXGrlT4HPCQavZt_I4WtsObcX90CGEgP0wBBwenkXPYSns-r-S4vv3zqGFc6kdRNqvp0D03b6mODcAqzMo8fFGVFPFfFlLLaIVIsjLlhad0t81PbyRssnosOvdING1ZgXQz-DihqR50Gzk96je3mrNsU9-cIaqhl2pTo4HUhVuKbxsxPuM7qZeogYZ63DzQONMQdIZTfSxX7XenW8giv_BSHFuGI27jB8kP9KbAhVa9M-ApgwQ4OppI",
      tagColor: 'bg-primary-container text-on-primary-container'
    },
    {
      id: 3,
      title: 'dreams.bmp',
      tag: 'DREAMY',
      size: '88 KB',
      date: 'Dec 01, 2004',
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBXqSJ06jjbMWPphtEgna0N7AjK4H84CnrsK5CPvrx4X2FBEyhJuwPiZInVzB2wIhyDrZGVO6XYcZ0hOCvN_or5PpLh8MmqWZCMxBitoJKQrfKHxpj2duopw1bfa-JPVnwR0yUuKYXjF2cncR3S8gZjDsLs9A5O4F1WVb9d0q4zI_7Rp6tEufNET4KK0PU11ADZ65izxiujEzgJGksbicTw6tK6qxAsOhLGwUWYkj5g-KtGvWx1nnKgP8-vUrKZHt_ZJ-GMqWkjak0",
      tagColor: 'bg-surface-container-highest text-on-surface'
    },
    {
      id: 4,
      title: 'device_01.gif',
      tag: 'VINTAGE',
      size: '24 KB',
      date: 'Jan 15, 2005',
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCExxyzn1aohFZvpdtTyf_dHMiT2AhLmEnyqUv9yODZFLtl7XrHd24Zv6PGhzfCo0Q6dVqtFNt6t5x7YrI182ezS--fr2xP4mdeTkS6vIdxtSF2lwX1R2nWqMkIIRuOwTw_iXPgihtnc7j6nmxa7WnP9M9QDLGVrAKbe9_VXXYj9eIKAejTU8NFULWvJdiLIvLq3JCRLMXKV735UHn0_TvybGredYIRGkvX78mVp5fQtWuKjyfz0hH029g4TI_vU_oFSdC-uY7v1Vw",
      tagColor: 'bg-error-container text-on-error-container'
    },
    {
      id: 5,
      title: 'ui_concept.jpg',
      tag: 'CYBER',
      size: '156 KB',
      date: 'Feb 22, 2005',
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCa8ODrWwk3mILWgj4yMyRFYqtev--kRlR_IyHOZuQbrOsLQ5U3-N3tzOOJV6pyYIRF0WsWxgm0eJMnR2zvwD1Qbx2pMd1JHeWlX2ixyL2i4PD2UbxfB5YCrtKIVW5iyhjfaWTH66pGqqXfSU7J1IcIxSnRHZP1zf18ANAsvyGcq713TZF8Ul0YIl5Z204X62DBnzgLFFmQS_ic7o-aZLEIbhqZVsV5h8bxuNYGLDJYY_uEsCWHUsBYjkBl9KFc5xPasdBp0f50cys",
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
