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
        link.download = `glowbooth_${layout}.jpg`;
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
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuBMSWybfVx8EEMLnyiWPMwcpdBMiSj6tEVKeAn2reqY3wI_W6OvxAlhwYKg3U4M71kaIDuPhaS9bec9k_aecpNfY3i4NLWNn4216YwQ-jZRmLJrG_4rlw-Xr0zecs1-61163eqNeu2Bhbjk4rIb--7qqykTP4Y6ho8iPeWzLcWRyLDpO-C5BdW7t_bqWvdiyVs0jm3OmYfWZWK06__6tk6-FRBumop4LNMu8CXpSmgJH7y8b6AC8cZRPMWLqvhTSZvihS9w6dsUquw",
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuB70aOoecd656j6HBd5JZ-hepkeY0HLMhwJhW926kiZ7EKZGGIAKwJnWs3fOOs_ItRPWp-iOWh2DWb-Na07I5eS7GDzVwb85Ejc8iRWTXUSSaBx6E1WrNOfuonGKpvTxqj1UxtzXKCUZKnrbMtPYcxsJ24Q_1wok5so29EhPuMxzg7fJD4vkEH8otVPAPeCeF3oQytzYOIsVCuhU6PQvldvnDQ4SwM5xTvHaFlTzUP6o3sMQNb7lYPmm8TUxThRqXMt6hC-pAYG3mE",
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuB6E8uWx_Ppfk5bnLZ8GGrnUGF0Ysh_g7PXpSXOHpwCePKBZETxJRl7T6vhPISr7W6sQgVcsxbUr6Xx6giHcQWSarupNXvaLZqzDK100rIq-Ejk2Jeh32Nt_clbXbVff3CqG-ACxVLnIAy1V_AXxiDSpERjHso3kDLMR95v4ygxS2_LlzVChEo7Jfd20Ldd56K7v7WCZOpKSV5mshpp2fTa0kzWQNk-iKRXA-lpYwfTxTqpcIVtKwZIJDL45BT0Q5d_i1EKTIAMqdg",
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuAo3uand5anJf2zTi5RCFfC36GLUGtw66vuIDKoewTrfGHR3sDZSVpOKBPAhfyabc1zr1wzSqULAiMerHsrszD4uE-v92nQHB3sfz39eqtAf3OACyQpSj28lzcbS-VK61KUekskMVYNIIK8cYl6k_W6WzR8JrEAIVjUEF46N8WmsROLb-Jo4PSPolC7gv5MyI23qHvegGnWTVG81vgTZ6ygCSV9UF954gWFZy2DgKVjaj0dn5lJiRwGnob3bGPoLSoMWqYbWC9M-M8"
                  ]).slice(0, 4).map((src, i) => (
                    <div key={i} className="aspect-[4/3] bg-surface-container border border-outline-variant overflow-hidden">
                      <img src={src} alt={`Photo ${i + 1}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {(capturedImages.length > 0 ? capturedImages : [
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuBMSWybfVx8EEMLnyiWPMwcpdBMiSj6tEVKeAn2reqY3wI_W6OvxAlhwYKg3U4M71kaIDuPhaS9bec9k_aecpNfY3i4NLWNn4216YwQ-jZRmLJrG_4rlw-Xr0zecs1-61163eqNeu2Bhbjk4rIb--7qqykTP4Y6ho8iPeWzLcWRyLDpO-C5BdW7t_bqWvdiyVs0jm3OmYfWZWK06__6tk6-FRBumop4LNMu8CXpSmgJH7y8b6AC8cZRPMWLqvhTSZvihS9w6dsUquw",
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuB70aOoecd656j6HBd5JZ-hepkeY0HLMhwJhW926kiZ7EKZGGIAKwJnWs3fOOs_ItRPWp-iOWh2DWb-Na07I5eS7GDzVwb85Ejc8iRWTXUSSaBx6E1WrNOfuonGKpvTxqj1UxtzXKCUZKnrbMtPYcxsJ24Q_1wok5so29EhPuMxzg7fJD4vkEH8otVPAPeCeF3oQytzYOIsVCuhU6PQvldvnDQ4SwM5xTvHaFlTzUP6o3sMQNb7lYPmm8TUxThRqXMt6hC-pAYG3mE",
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuB6E8uWx_Ppfk5bnLZ8GGrnUGF0Ysh_g7PXpSXOHpwCePKBZETxJRl7T6vhPISr7W6sQgVcsxbUr6Xx6giHcQWSarupNXvaLZqzDK100rIq-Ejk2Jeh32Nt_clbXbVff3CqG-ACxVLnIAy1V_AXxiDSpERjHso3kDLMR95v4ygxS2_LlzVChEo7Jfd20Ldd56K7v7WCZOpKSV5mshpp2fTa0kzWQNk-iKRXA-lpYwfTxTqpcIVtKwZIJDL45BT0Q5d_i1EKTIAMqdg",
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuAo3uand5anJf2zTi5RCFfC36GLUGtw66vuIDKoewTrfGHR3sDZSVpOKBPAhfyabc1zr1wzSqULAiMerHsrszD4uE-v92nQHB3sfz39eqtAf3OACyQpSj28lzcbS-VK61KUekskMVYNIIK8cYl6k_W6WzR8JrEAIVjUEF46N8WmsROLb-Jo4PSPolC7gv5MyI23qHvegGnWTVG81vgTZ6ygCSV9UF954gWFZy2DgKVjaj0dn5lJiRwGnob3bGPoLSoMWqYbWC9M-M8"
                  ]).slice(0, 4).map((src, i) => (
                    <div key={i} className="aspect-[4/3] bg-surface-container border border-outline-variant overflow-hidden">
                      <img src={src} alt={`Photo ${i + 1}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-4 text-center">
                <span className="font-headline-md text-secondary font-black tracking-tight">GLOWBOOTH</span>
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
