import React from 'react';
import { Window } from '../components/Window';
import { GelButton } from '../components/GelButton';
import { Lightbulb, Monitor } from 'lucide-react';

export const HelpView: React.FC = () => {
  return (
    <div className="p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-[1400px] mx-auto w-full relative z-10">
      
      {/* Left Column: About & FAQ */}
      <div className="lg:col-span-8 flex flex-col gap-6">
        <Window title="About_Glowbooth.txt" headerColor="bg-secondary">
          <div className="flex flex-col h-full -mx-4 -mb-4">
            <div className="bg-surface-container-high border-b border-outline-variant flex px-2 py-1 gap-4 font-label-mono text-xs text-on-surface-variant">
              <span className="hover:text-secondary cursor-pointer">File</span>
              <span className="hover:text-secondary cursor-pointer">Edit</span>
              <span className="hover:text-secondary cursor-pointer">Format</span>
              <span className="hover:text-secondary cursor-pointer">Help</span>
            </div>
            
            <div className="p-4 flex-grow bg-white inset-bevel m-2">
              <h1 className="font-headline-lg text-secondary mb-4 drop-shadow-[2px_2px_0px_rgba(174,246,64,0.5)]">Welcome to Glowbooth.</h1>
              <p className="mb-4 text-on-surface font-body-md">Developed by <span className="font-bold text-secondary">thurzproject</span>, Glowbooth is your personal portal back to the era of hyper-expressive desktop personalization.</p>
              <p className="mb-4 text-on-surface font-body-md">We believe digital spaces should feel tangible, vibrant, and deeply yours. Snap photos, slap on holographic stickers, and save memories with that classic skeuomorphic gloss.</p>
              
              <div className="mt-8 p-4 bg-surface-container-low border border-dashed border-outline rounded">
                <h3 className="font-button-text text-secondary mb-2 flex items-center gap-2">
                  <Lightbulb size={18} /> Tips for best results
                </h3>
                <ul className="list-disc list-inside space-y-1 font-label-mono text-xs text-on-surface">
                  <li>Ensure ample frontal lighting for that high-contrast glow.</li>
                  <li>Don't over-clutter the canvas; let the stickers breathe.</li>
                  <li>Save in high resolution before applying heavy distortions.</li>
                </ul>
              </div>
            </div>
          </div>
        </Window>

        <Window title="FAQ_Database.db" headerColor="bg-surface-variant !text-on-surface border-b border-outline-variant">
          <div className="bg-white inset-bevel p-4 grid grid-cols-1 md:grid-cols-2 gap-6 -mx-2 -mb-2">
            <div className="border-b border-dashed border-outline-variant pb-4">
              <h4 className="font-button-text text-secondary mb-1">Q: How do I take photos?</h4>
              <p className="text-sm text-on-surface font-body-md">Click the large 'Snap' button in the Booth view. The system will count down from 3. Ensure your webcam permissions are granted in your browser settings.</p>
            </div>
            <div className="border-b border-dashed border-outline-variant pb-4">
              <h4 className="font-button-text text-secondary mb-1">Q: Adding stickers?</h4>
              <p className="text-sm text-on-surface font-body-md">Open the Editor tab, drag and drop stickers from the sidebar palette directly onto your canvas. Click to resize or rotate using the corner handles.</p>
            </div>
            <div className="border-b border-dashed border-outline-variant pb-4 md:border-b-0 md:pb-0">
              <h4 className="font-button-text text-secondary mb-1">Q: How to save?</h4>
              <p className="text-sm text-on-surface font-body-md">Hit 'File &gt; Export' or click the floppy disk icon. Images are saved locally to your device in high-quality PNG format.</p>
            </div>
            <div>
              <h4 className="font-button-text text-secondary mb-1">Q: Mobile compatibility?</h4>
              <p className="text-sm text-on-surface font-body-md">Glowbooth works beautifully on mobile! The UI condenses into a streamlined app-like experience with a bottom taskbar for easy thumb navigation.</p>
            </div>
          </div>
        </Window>
      </div>

      {/* Right Column: Support */}
      <div className="lg:col-span-4">
        <Window title="Support_Dialer.exe" headerColor="bg-primary">
          <div className="flex flex-col gap-4 -mx-2 -mb-2">
            <div className="text-center mb-2">
              <Monitor size={64} className="mx-auto mb-2 text-secondary drop-shadow-md" />
              <p className="font-label-mono text-xs text-on-surface-variant">System error? Need a new sticker pack?</p>
            </div>
            <div className="space-y-3">
              <div>
                <label className="font-label-mono text-xs text-on-surface block mb-1">Your Alias:</label>
                <input type="text" placeholder="guest_99" className="w-full bg-white inset-bevel px-2 py-1 text-on-surface focus:outline-none focus:border-tertiary-container focus:ring-1 focus:ring-tertiary-container font-label-mono" />
              </div>
              <div>
                <label className="font-label-mono text-xs text-on-surface block mb-1">Message:</label>
                <textarea placeholder="What's broken?" className="w-full bg-white inset-bevel px-2 py-1 text-on-surface focus:outline-none focus:border-tertiary-container focus:ring-1 focus:ring-tertiary-container h-24 resize-none font-label-mono"></textarea>
              </div>
              <GelButton className="w-full py-2 shadow-md text-white">SEND TRANSMISSION</GelButton>
            </div>
          </div>
        </Window>
      </div>

    </div>
  );
};
