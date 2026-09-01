import React, { useState, useRef } from 'react';
import { ViewType } from '../types';
import { Window } from '../components/Window';
import { GelButton } from '../components/GelButton';
import { Download, Image as ImageIcon, Share2, Printer, ArrowLeft, Camera } from 'lucide-react';
import html2canvas from 'html2canvas';

interface PreviewViewProps {
  onChangeView: (view: ViewType) => void;
  capturedImages: string[];
}

export const PreviewView: React.FC<PreviewViewProps> = ({ onChangeView, capturedImages }) => {
  const [layout, setLayout] = useState<'strip' | 'grid'>('strip');
  const printRef = useRef<HTMLDivElement>(null);


  const handleDownloadStrip = async () => {
    if (printRef.current) {
      try {
        const canvas = await html2canvas(printRef.current, {
          scale: 2, // higher res
          useCORS: true,
          backgroundColor: null,
        });
        const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
        const link = document.createElement('a');
        link.download = `flazsnap_${layout}.jpg`;
        link.href = dataUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } catch (error) {
        console.error('Error generating image:', error);
        alert('Failed to generate image download.');
      }
    }
  };

  const handleShare = () => {
    alert('Social sharing is currently under maintenance.');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-7xl mx-auto w-full relative z-10">
      
      {/* Left Column: Photo Preview */}
      <div className="lg:col-span-5 flex justify-center items-start">
        <Window title="C:\Photos\Preview\strip_final.jpg" className={`w-full ${layout === 'strip' ? 'max-w-sm' : 'max-w-md'}`}>
          <div className="p-4 bg-white inset-bevel -mx-2 -mb-2 flex flex-col items-center shadow-inner relative">
            <div ref={printRef} className="bg-[#f0f0f0] p-3 shadow-[2px_2px_5px_rgba(0,0,0,0.1)] border border-outline-variant w-full">
              
              {layout === 'strip' ? (
                <div className="flex flex-col gap-3">
                  {(capturedImages.length > 0 ? capturedImages : [
                    "/adultsfx_1787344263_3968853567150341844_51821182502.jpg",
                    "/adultsfx_1787344263_3968853346035027102_51821182502.jpg",
                    "/jackinnanen_1788032513_3974624955789684656_274201060.jpg",
                    "/jackinnanen_1788032513_3974624953365306465_274201060.jpg"
                  ]).slice(0, 4).map((src, i) => (
                    <div key={i} className="aspect-[4/3] bg-surface-container border border-outline-variant overflow-hidden">
                      <img src={src} alt={`Photo ${i + 1}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {(capturedImages.length > 0 ? capturedImages : [
                    "/adultsfx_1787344263_3968853567150341844_51821182502.jpg",
                    "/adultsfx_1787344263_3968853346035027102_51821182502.jpg",
                    "/jackinnanen_1788032513_3974624955789684656_274201060.jpg",
                    "/jackinnanen_1788032513_3974624953365306465_274201060.jpg"
                  ]).slice(0, 4).map((src, i) => (
                    <div key={i} className="aspect-[4/3] bg-surface-container border border-outline-variant overflow-hidden">
                      <img src={src} alt={`Photo ${i + 1}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-4 text-center">
                <span className="font-headline-md text-secondary font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-orange-500">FLAZSNAP</span>
              </div>
            </div>
          </div>
        </Window>
      </div>

      {/* Right Column: Actions & Details */}
      <div className="lg:col-span-7 flex flex-col gap-6">
        
        <Window title="Save_&_Share.exe">
          <div className="p-6 bg-surface inset-bevel -mx-2 -mb-2">
            <h2 className="font-headline-lg text-on-surface mb-6 font-extrabold tracking-tighter">Your Masterpiece is Ready!</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <GelButton onClick={handleDownloadStrip} className="py-4 px-6 text-lg flex justify-center items-center gap-2 rounded-full">
                <Download size={24} /> Download Strip
              </GelButton>
              
              <button onClick={handleShare} className="window-bevel-outset bg-surface-container-high py-3 px-6 font-button-text text-on-surface hover:bg-white active:window-bevel-inset flex justify-center items-center gap-2 transition-all">
                <Share2 size={20} /> Share to Socials
              </button>
              <button onClick={handlePrint} className="window-bevel-outset bg-surface-container-high py-3 px-6 font-button-text text-on-surface hover:bg-white active:window-bevel-inset flex justify-center items-center gap-2 transition-all">
                <Printer size={20} /> Print Preview
              </button>
            </div>
            
            <div className="mt-8 flex justify-between items-center border-t-2 border-outline-variant pt-4">
              <button onClick={() => onChangeView('editor')} className="font-label-mono text-secondary hover:underline flex items-center gap-1">
                <ArrowLeft size={16} /> Back to Editor
              </button>
              <button onClick={() => onChangeView('booth')} className="font-label-mono text-tertiary hover:underline flex items-center gap-1 font-bold">
                Start New Booth <Camera size={16} />
              </button>
            </div>
          </div>
        </Window>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Window title="Meta_Data.txt" headerColor="bg-surface-tint">
            <div className="p-4 bg-white inset-bevel -mx-2 -mb-2 font-label-mono text-on-surface-variant">
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between border-b border-dashed border-outline-variant pb-1">
                  <span>Date:</span> <span className="text-secondary font-bold">{new Date().toLocaleDateString()}</span>
                </li>
                <li className="flex justify-between border-b border-dashed border-outline-variant pb-1">
                  <span>Filter applied:</span> <span className="text-secondary font-bold">AQUA_GLOSS</span>
                </li>
                <li className="flex justify-between border-b border-dashed border-outline-variant pb-1">
                  <span>Resolution:</span> <span className="text-secondary font-bold">{layout === 'strip' ? '1200x3600px' : '2400x2400px'}</span>
                </li>
                <li className="flex justify-between pb-1">
                  <span>File size:</span> <span className="text-secondary font-bold">4.2 MB</span>
                </li>
              </ul>
            </div>
          </Window>

          <Window title="Styles.dll" headerColor="bg-surface-tint">
            <div className="p-4 bg-surface-container inset-bevel -mx-2 -mb-2">
              <p className="font-label-mono text-on-surface mb-2 font-bold text-sm">Alternative Layouts:</p>
              <div className="flex gap-2">
                <button 
                  onClick={() => setLayout('strip')} 
                  className={`w-12 h-16 bg-white shadow-sm flex flex-col justify-around p-1 transition-transform ${layout === 'strip' ? 'border-2 border-secondary scale-110' : 'border border-outline-variant hover:border-secondary hover:scale-110'}`}
                >
                  <div className="w-full h-2 bg-secondary-fixed"></div>
                  <div className="w-full h-2 bg-secondary-fixed"></div>
                  <div className="w-full h-2 bg-secondary-fixed"></div>
                </button>
                <button 
                  onClick={() => setLayout('grid')} 
                  className={`w-16 h-12 bg-white shadow-sm grid grid-cols-2 gap-1 p-1 transition-transform ${layout === 'grid' ? 'border-2 border-secondary scale-110' : 'border border-outline-variant hover:border-secondary hover:scale-110'}`}
                >
                  <div className="w-full h-full bg-tertiary-fixed"></div>
                  <div className="w-full h-full bg-tertiary-fixed"></div>
                  <div className="w-full h-full bg-tertiary-fixed"></div>
                  <div className="w-full h-full bg-tertiary-fixed"></div>
                </button>
              </div>
            </div>
          </Window>
        </div>
        
      </div>
    </div>
  );
};
