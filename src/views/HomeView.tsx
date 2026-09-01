import React from 'react';
import { ViewType } from '../types';
import { Window } from '../components/Window';
import { GelButton } from '../components/GelButton';
import { Sticker } from '../components/Sticker';
import { Camera, Sparkles, Save, Star, Heart, Cloud, Zap } from 'lucide-react';

interface HomeViewProps {
  onChangeView: (view: ViewType) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onChangeView }) => {
  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-6 relative">
      <Sticker icon={Star} top="40px" left="40px" colorClass="text-tertiary-container" size={48} />
      <Sticker icon={Heart} bottom="100px" right="80px" rotation={-15} colorClass="text-secondary" size={48} />

      {/* Left Column */}
      <div className="md:col-span-8 flex flex-col gap-8 relative z-10">
        <Window title="flazsnap_welcome.exe">
          <div className="flex flex-col md:flex-row gap-6 items-center">
            {/* Preview Box */}
            <div className="w-full md:w-1/2 aspect-square bg-surface-container-highest rounded-xl border-4 border-secondary-container relative scanlines overflow-hidden inset-bevel flex items-center justify-center group">
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-50 group-hover:opacity-100 transition-opacity"
                style={{ backgroundImage: "url('/jackinnanen_1788032513_3974624955789684656_274201060.jpg')" }}
              ></div>
              <span className="font-label-mono text-on-surface-variant z-10 bg-white/80 px-2 py-1 rounded shadow">your photo here</span>
            </div>
            {/* Hero Text */}
            <div className="w-full md:w-1/2 flex flex-col gap-4 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start">
                <h2 className="font-headline-lg font-black text-transparent bg-clip-text bg-gradient-to-br from-yellow-300 to-orange-500 drop-shadow-[2px_2px_0_#ffffff] text-6xl tracking-tighter" style={{ WebkitTextStroke: '2px #ff8c00' }}>
                  F<Zap className="inline text-yellow-400 fill-yellow-400 w-12 h-12 -mx-2 -mt-2" />AZ<br/>SNAP
                </h2>
              </div>
              <p className="font-body-lg text-on-surface-variant">a vintage y2k photo booth for your internet-core memories</p>
              <p className="font-label-mono text-outline">by thurzproject</p>
              <div className="flex flex-col sm:flex-row gap-4 mt-4">
                <GelButton onClick={() => onChangeView('booth')} className="px-6 py-3 rounded-full">
                  Start Booth
                </GelButton>
                <button 
                  onClick={() => onChangeView('gallery')}
                  className="bg-surface-container-high border-2 border-secondary text-secondary font-button-text px-6 py-3 rounded-full uppercase tracking-wider hover:bg-secondary-container hover:text-on-secondary transition-colors"
                >
                  Explore Gallery
                </button>
              </div>
            </div>
          </div>
        </Window>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <Window title="step_1.dll" headerColor="bg-primary">
            <div className="flex flex-col items-center text-center gap-2 justify-center h-full">
              <Camera size={36} className="text-secondary mb-2" />
              <h3 className="font-headline-md text-sm">Take Photos</h3>
              <p className="font-body-md text-sm text-on-surface-variant">Snap 4 quick pics with authentic retro webcam filters.</p>
            </div>
          </Window>
          <Window title="step_2.dll" headerColor="bg-primary">
            <div className="flex flex-col items-center text-center gap-2 justify-center h-full">
              <Sparkles size={36} className="text-tertiary-container drop-shadow-[1px_1px_0_#1e50d2]" />
              <h3 className="font-headline-md text-sm">Decorate</h3>
              <p className="font-body-md text-sm text-on-surface-variant">Slap on glitter text, stars, and pixel stamps.</p>
            </div>
          </Window>
          <Window title="step_3.dll" headerColor="bg-primary">
            <div className="flex flex-col items-center text-center gap-2 justify-center h-full">
              <Save size={36} className="text-secondary" />
              <h3 className="font-headline-md text-sm">Download</h3>
              <p className="font-body-md text-sm text-on-surface-variant">Save to your hard drive or share directly to your blog.</p>
            </div>
          </Window>
        </div>
      </div>

      {/* Right Column */}
      <div className="md:col-span-4 flex flex-col gap-6 relative z-10">
        <Window title="how_to_use.txt">
          <div className="bg-white inset-bevel p-3 h-48 overflow-y-auto font-label-mono text-xs flex flex-col gap-2">
            <div className="text-secondary">&lt;system&gt; initializing photo booth...</div>
            <div className="text-primary-fixed-variant">&gt; choose your filter</div>
            <div className="text-primary-fixed-variant">&gt; strike a pose</div>
            <div className="text-primary-fixed-variant">&gt; save your digital memory</div>
            <div className="text-tertiary animate-pulse">_</div>
          </div>
        </Window>
        
        <Window title="Stats" headerColor="bg-[#c1c7cc] text-on-surface">
          <div className="flex flex-col gap-2 text-center">
            <span className="font-label-mono text-xs uppercase text-on-surface-variant">Visitor Count</span>
            <div className="bg-black text-[#00ff00] font-label-mono text-headline-md p-2 rounded-sm border-2 border-outline-variant shadow-inner tracking-widest">
              2004048
            </div>
          </div>
        </Window>

        <div className="window-bevel bg-surface p-3 flex justify-between items-center">
          <span className="font-button-text font-bold">Current Mood:</span>
          <span className="bg-primary-container text-on-primary-container px-2 py-1 rounded border border-primary font-label-mono text-xs flex items-center gap-1">
            Dreamy <Cloud size={12} />
          </span>
        </div>

        <div className="window-bevel bg-surface p-2 flex justify-center">
          <div className="border-2 border-dotted border-secondary p-1">
            <div className="bg-tertiary-container text-on-tertiary-container font-label-mono text-xs px-4 py-2 text-center font-bold">
              Y2K CERTIFIED
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
