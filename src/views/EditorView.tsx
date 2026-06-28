import React, { useState, useRef } from 'react';
import { ViewType } from '../types';
import { Window } from '../components/Window';
import { GelButton } from '../components/GelButton';
import { Sticker } from '../components/Sticker';
import { Undo, Eye, Save, Download, Star, Heart, Droplets, Sparkles, Ghost, ChevronDown, ChevronUp, ScanLine, Type, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';
import html2canvas from 'html2canvas';

interface EditorViewProps {
  onChangeView: (view: ViewType) => void;
  capturedImages: string[];
}

interface PlacedSticker {
  id: number;
  type: 'icon' | 'text';
  icon?: any;
  color?: string;
  text?: string;
  top: number;
  left: number;
  rotation: number;
  scale: number;
}

export const EditorView: React.FC<EditorViewProps> = ({ onChangeView, capturedImages }) => {
  const [brightness, setBrightness] = useState(60);
  const [contrast, setContrast] = useState(50);
  const [frame, setFrame] = useState('Sky Browser');
  const [stickers, setStickers] = useState<PlacedSticker[]>([]);
  const [textInput, setTextInput] = useState('');
  const [selectedStickerId, setSelectedStickerId] = useState<number | null>(null);
  
  const canvasRef = useRef<HTMLDivElement>(null);
  const exportRef = useRef<HTMLDivElement>(null);

  const handleDownloadHighRes = async () => {
    setSelectedStickerId(null); // clear selection box
    if (exportRef.current) {
      try {
        const canvas = await html2canvas(exportRef.current, {
          scale: 2,
          useCORS: true,
          backgroundColor: null,
        });
        const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
        const link = document.createElement('a');
        link.download = `glowbooth_edit_${Date.now()}.jpg`;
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

  const frameStyles: Record<string, { bg: string; dots: string }> = {
    'Lime Jelly': { bg: 'bg-tertiary-container', dots: 'bg-tertiary-fixed' },
    'Sky Browser': { bg: 'bg-primary-fixed', dots: 'bg-white' },
    'Pink Chrome': { bg: 'bg-[#ffb6c1]', dots: 'bg-[#ff69b4]' },
  };

  const handleAddSticker = (icon: any, color: string) => {
    const newId = Date.now();
    setStickers([...stickers, {
      id: newId,
      type: 'icon',
      icon,
      color,
      top: 20 + Math.random() * 60,
      left: 20 + Math.random() * 60,
      rotation: -20 + Math.random() * 40,
      scale: 1
    }]);
    setSelectedStickerId(newId);
  };

  const handleAddText = () => {
    if (!textInput.trim()) return;
    const newId = Date.now();
    setStickers([...stickers, {
      id: newId,
      type: 'text',
      text: textInput,
      top: 20 + Math.random() * 60,
      left: 20 + Math.random() * 60,
      rotation: -10 + Math.random() * 20,
      scale: 1
    }]);
    setTextInput('');
    setSelectedStickerId(newId);
  };

  const handleReset = () => {
    setBrightness(60);
    setContrast(50);
    setFrame('Sky Browser');
    setStickers([]);
    setSelectedStickerId(null);
  };

  const handleUpdateStickerScale = (scale: number) => {
    if (!selectedStickerId) return;
    setStickers(stickers.map(s => s.id === selectedStickerId ? { ...s, scale } : s));
  };

  const handleDeleteSticker = () => {
    if (!selectedStickerId) return;
    setStickers(stickers.filter(s => s.id !== selectedStickerId));
    setSelectedStickerId(null);
  };

  const stickerOptions = [
    { icon: Star, color: 'text-tertiary' },
    { icon: Heart, color: 'text-error' },
    { icon: Droplets, color: 'text-secondary' },
    { icon: Sparkles, color: 'text-tertiary-fixed' },
    { icon: Ghost, color: 'text-secondary' },
  ];

  const selectedSticker = stickers.find(s => s.id === selectedStickerId);

  return (
    <div className="p-4 md:p-8 flex flex-col lg:flex-row gap-6 relative max-w-[1400px] mx-auto w-full">
      {/* Tools Panel */}
      <div className="w-full lg:w-72 flex-shrink-0 z-10">
        <Window title="Tools.exe">
          <div className="flex flex-col gap-4 -mx-4 -mb-4 bg-surface-container-low p-4">
            
            {/* Stickers Accordion */}
            <div className="inset-bevel bg-white p-2">
              <div className="flex justify-between items-center cursor-pointer mb-2 text-secondary">
                <span className="font-button-text">Stickers</span>
                <ChevronDown size={16} />
              </div>
              <div className="grid grid-cols-3 gap-2">
                {stickerOptions.map((s, i) => (
                  <button 
                    key={i} 
                    onClick={() => handleAddSticker(s.icon, s.color)}
                    className="aspect-square bg-surface-container hover:bg-primary-container rounded flex items-center justify-center inset-bevel active:border-inset"
                  >
                    <s.icon size={20} className={s.color} />
                  </button>
                ))}
                <button 
                  onClick={() => document.getElementById('text-overlay-input')?.focus()}
                  className="aspect-square bg-surface-container hover:bg-primary-container rounded flex items-center justify-center inset-bevel active:border-inset"
                >
                  <Type size={20} className="text-on-surface" />
                </button>
              </div>
            </div>

            {/* Frames */}
            <div className="inset-bevel bg-white p-2">
              <div className="flex justify-between items-center cursor-pointer mb-2 text-secondary">
                <span className="font-button-text">Frames</span>
                <ChevronUp size={16} />
              </div>
              <div className="flex flex-col gap-2">
                {Object.keys(frameStyles).map(f => (
                  <button 
                    key={f}
                    onClick={() => setFrame(f)}
                    className={`text-left font-label-mono px-2 py-1 inset-bevel text-xs ${
                      frame === f 
                        ? 'bg-secondary-container text-on-secondary' 
                        : 'bg-surface-container hover:bg-primary-container text-on-surface'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Adjustments */}
            <div className="inset-bevel bg-white p-2 flex flex-col gap-3">
              <span className="font-button-text text-secondary border-b border-outline-variant pb-1">Adjust</span>
              <div>
                <label className="font-label-mono text-xs flex justify-between text-on-surface">
                  Brightness <span>{brightness > 50 ? `+${brightness - 50}` : brightness - 50}</span>
                </label>
                <input 
                  type="range" min="0" max="100" 
                  value={brightness}
                  onChange={(e) => setBrightness(parseInt(e.target.value))}
                  className="w-full accent-secondary" 
                />
              </div>
              <div>
                <label className="font-label-mono text-xs flex justify-between text-on-surface">
                  Contrast <span>{contrast > 50 ? `+${contrast - 50}` : contrast - 50}</span>
                </label>
                <input 
                  type="range" min="0" max="100" 
                  value={contrast}
                  onChange={(e) => setContrast(parseInt(e.target.value))}
                  className="w-full accent-secondary" 
                />
              </div>
            </div>

            {/* Selected Sticker Controls */}
            {selectedSticker && (
              <div className="inset-bevel bg-primary-container p-2 flex flex-col gap-3 border border-primary">
                <div className="flex justify-between items-center text-primary border-b border-primary-fixed pb-1">
                  <span className="font-button-text">Selected Sticker</span>
                  <button onClick={handleDeleteSticker} className="hover:text-error transition-colors" title="Delete Sticker">
                    <Trash2 size={16} />
                  </button>
                </div>
                <div>
                  <label className="font-label-mono text-xs flex justify-between text-on-primary-container">
                    Size <span>{Math.round(selectedSticker.scale * 100)}%</span>
                  </label>
                  <input 
                    type="range" min="0.5" max="3" step="0.1"
                    value={selectedSticker.scale}
                    onChange={(e) => handleUpdateStickerScale(parseFloat(e.target.value))}
                    className="w-full accent-primary" 
                  />
                </div>
              </div>
            )}

          </div>
        </Window>
      </div>

      {/* Center Canvas */}
      <div className="flex-1 w-full flex flex-col items-center justify-center min-h-[500px] relative z-0">
        <Sticker icon={Star} top="40px" left="40px" rotation={15} colorClass="text-tertiary-container opacity-60 pointer-events-none" size={48} />
        <Sticker icon={ScanLine} bottom="80px" right="40px" rotation={-10} colorClass="text-secondary opacity-40 pointer-events-none" size={64} />
        
        <div className="window-bevel bg-surface-container w-full max-w-lg aspect-[3/4] p-4 flex flex-col items-center justify-center relative shadow-2xl transition-transform hover:scale-[1.01] duration-300">
          <div className="absolute inset-2 border-4 border-outline pointer-events-none rounded-sm z-10 opacity-20 mix-blend-overlay"></div>
          
          <div className={`absolute top-2 left-2 right-2 h-6 ${frameStyles[frame].bg} flex items-center px-2 border-b-2 border-white transition-colors duration-300`}>
            <span className={`w-2 h-2 rounded-full ${frameStyles[frame].dots} mr-1`}></span>
            <span className={`w-2 h-2 rounded-full ${frameStyles[frame].dots} mr-1`}></span>
            <span className={`w-2 h-2 rounded-full ${frameStyles[frame].dots}`}></span>
          </div>

          <div 
            ref={exportRef}
            className="w-full h-full mt-6 inset-bevel bg-white flex items-center justify-center relative overflow-hidden"
            onClick={(e) => {
              if (e.target === e.currentTarget || (e.target as HTMLElement).tagName === 'IMG' || (e.target as HTMLElement).tagName === 'DIV') {
                setSelectedStickerId(null);
              }
            }}
          >
            <div className={`w-full h-full ${capturedImages.length > 1 ? 'grid gap-1 bg-black p-1 ' + (capturedImages.length === 2 ? 'grid-cols-2' : 'grid-cols-2 grid-rows-2') : ''}`}>
              {(capturedImages.length ? capturedImages : ["https://lh3.googleusercontent.com/aida-public/AB6AXuDMEu8az8O6IJhlHKpbzEovCSuguMyBalllJB423dZj1EGN6lLoho0TdxMRe7vHPMn9ipXEWWV0JBDoG8UucxUc1H_ylgNfzcTCBMSzGvgEBvBSjpAc81IoeuVVWPHmkU_I2aPO1YWG2Knkl3N_XdGemyWSdPvDNS1Lj_e5qDqZOpIKRlxKDRz6GomS6SZnJn5Lh5ojOpTJA--_pFEZZzaYemdB37HvgHXZEAAafYer4Qv81bXs7SgQM0Go2DQ_ylrnimkfogpV2ts"]).map((src, idx) => (
                <img 
                  key={idx}
                  src={src} 
                  alt="Current Edit" 
                  className="w-full h-full object-cover transition-all duration-100" 
                  style={{
                    filter: `brightness(${brightness * 2}%) contrast(${contrast * 2}%) grayscale(20%)`
                  }}
                />
              ))}
            </div>
            
            {/* Placed Stickers */}
            <div ref={canvasRef} className="absolute inset-0 z-20 pointer-events-none">
              {stickers.map((st) => (
                <motion.div 
                  key={st.id}
                  drag
                  dragMomentum={false}
                  dragConstraints={canvasRef}
                  onPointerDown={() => setSelectedStickerId(st.id)}
                  className="absolute pointer-events-auto cursor-move"
                  style={{
                    top: `${st.top}%`,
                    left: `${st.left}%`,
                    zIndex: selectedStickerId === st.id ? 10 : 1
                  }}
                >
                  <div 
                    style={{ 
                      transform: `translate(-50%, -50%) rotate(${st.rotation}deg) scale(${st.scale})` 
                    }}
                    className={`transition-all duration-100 ${selectedStickerId === st.id ? 'ring-2 ring-tertiary ring-offset-2 ring-offset-transparent' : ''}`}
                  >
                    {st.type === 'icon' && st.icon ? (
                      <st.icon size={40} className={`${st.color} drop-shadow-md`} />
                    ) : (
                      <div className="bg-yellow-300 font-button-text text-black px-2 py-1 border border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] whitespace-nowrap">
                        {st.text}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4 mt-6 bg-white/60 backdrop-blur-md p-2 window-bevel rounded-full">
          <button 
            onClick={handleReset}
            className="px-4 py-2 bg-surface-container inset-bevel hover:bg-white font-button-text flex items-center gap-2 rounded-full text-on-surface"
          >
            <Undo size={16} /> Reset Edits
          </button>
          <GelButton onClick={() => onChangeView('preview')} className="px-6 py-2 flex items-center gap-2 rounded-full">
            <Eye size={16} /> Preview Strip
          </GelButton>
        </div>
      </div>

      {/* Export Panel */}
      <div className="w-full lg:w-64 flex-shrink-0 z-10">
        <Window title="Export.exe">
          <div className="flex flex-col gap-4 -mx-4 -mb-4 bg-surface-container-low p-4 h-full">
            <div className="inset-bevel bg-white p-3 flex flex-col gap-3">
              <label className="font-label-mono text-secondary text-xs">Add Text Overlay</label>
              <input 
                id="text-overlay-input"
                type="text" 
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddText()}
                placeholder="Type here..." 
                className="inset-bevel w-full p-2 font-body-md text-sm focus:outline-none focus:border-tertiary focus:ring-1 focus:ring-tertiary text-on-surface" 
              />
              <button 
                onClick={handleAddText}
                className="bg-surface-container border border-outline-variant hover:bg-primary-container px-2 py-1 font-button-text text-sm text-on-surface active:border-inset"
              >
                Add to Canvas
              </button>
            </div>
            
            <hr className="border-outline-variant border-dashed my-2" />
            
            <GelButton onClick={() => onChangeView('preview')} className="w-full py-4 rounded flex justify-center items-center gap-2 shadow-lg">
              <Save size={18} /> Save Design
            </GelButton>
            <button 
              onClick={handleDownloadHighRes}
              className="w-full py-3 bg-surface-container inset-bevel hover:bg-white font-button-text flex justify-center items-center gap-2 text-on-surface"
            >
              <Download size={18} /> Download High-Res
            </button>
          </div>
        </Window>
      </div>
    </div>
  );
};
