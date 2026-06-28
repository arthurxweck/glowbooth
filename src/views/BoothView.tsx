import React, { useEffect, useRef, useState } from 'react';
import { ViewType } from '../types';
import { Window } from '../components/Window';
import { GelButton } from '../components/GelButton';
import { Camera, Upload, ArrowRight, Square, LayoutGrid, Rows } from 'lucide-react';
import { HandLandmarker, FilesetResolver, DrawingUtils } from "@mediapipe/tasks-vision";

interface BoothViewProps {
  onChangeView: (view: ViewType) => void;
  setCapturedImages: (images: string[]) => void;
  capturedImages: string[];
}

export const BoothView: React.FC<BoothViewProps> = ({ onChangeView, setCapturedImages, capturedImages }) => {
  const [layoutMode, setLayoutMode] = React.useState('Single Shot');
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [aesthetic, setAesthetic] = useState('Soft Glow');
  const [isPeace, setIsPeace] = useState(false);
  const [handDetectionEnabled, setHandDetectionEnabled] = useState(false);
  
  const [countdown, setCountdown] = useState<number | null>(null);
  const [isFlashing, setIsFlashing] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(3);
  const [isCapturing, setIsCapturing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const handLandmarkerRef = useRef<HandLandmarker | null>(null);

  useEffect(() => {
    let activeStream: MediaStream | null = null;
    
    async function setupCamera() {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
        setStream(mediaStream);
        activeStream = mediaStream;
      } catch (err) {
        console.error("Error accessing camera:", err);
        setError("Camera access denied or not available.");
      }
    }

    async function initHandLandmarker() {
      try {
        const vision = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"
        );
        handLandmarkerRef.current = await HandLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath: `https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`,
            delegate: "GPU"
          },
          runningMode: "VIDEO",
          numHands: 2
        });
      } catch (e) {
        console.error("Failed to init HandLandmarker", e);
      }
    }

    setupCamera();
    initHandLandmarker();

    return () => {
      if (activeStream) {
        activeStream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const getFilterStyle = () => {
    let filter = '';
    switch (aesthetic) {
      case 'Pixel Dream': filter = 'contrast(1.2) saturate(1.5) hue-rotate(15deg)'; break;
      case 'Cyber Blue': filter = 'contrast(1.5) saturate(1.2) hue-rotate(180deg)'; break;
      case 'Warm Vintage': filter = 'sepia(0.5) contrast(1.1) brightness(0.9)'; break;
      case 'Low-Res Webcam': filter = 'contrast(1.5) brightness(1.2) grayscale(0.2)'; break;
      case 'Soft Glow': 
      default: filter = 'contrast(1.1) brightness(1.1) blur(0.5px)'; break;
    }
    
    if (isPeace) {
      filter += ' blur(10px)';
    }
    return filter;
  };

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        return canvas.toDataURL('image/jpeg', 0.9);
      }
    }
    return null;
  };

  const handleStartSequence = async () => {
    if (isCapturing) return;
    setIsCapturing(true);
    setCapturedImages([]);
    
    const numPhotos = layoutMode === 'Single Shot' ? 1 : layoutMode === '2-Grid Split' ? 2 : 4;
    const newPhotos: string[] = [];

    for (let i = 0; i < numPhotos; i++) {
      // Countdown
      for (let c = timerSeconds; c > 0; c--) {
        setCountdown(c);
        await new Promise(r => setTimeout(r, 1000));
      }
      setCountdown(null);
      
      // Flash
      setIsFlashing(true);
      const photo = capturePhoto();
      if (photo) {
        newPhotos.push(photo);
        setCapturedImages([...newPhotos]); // Update incrementally
      }
      setTimeout(() => setIsFlashing(false), 100);
      
      if (i < numPhotos - 1) {
        await new Promise(r => setTimeout(r, 800)); // gap between shots
      }
    }
    
    setIsCapturing(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setCapturedImages([event.target.result as string]);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const VideoPreview = ({ isMain = false }: { isMain?: boolean }) => {
    const localRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
      let animationFrameId: number;
      
      const checkHands = () => {
        if (!handDetectionEnabled) {
          if (canvasRef.current) {
            const ctx = canvasRef.current.getContext('2d');
            if (ctx) ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
          }
          setIsPeace(false);
          if (isMain) {
            animationFrameId = requestAnimationFrame(checkHands);
          }
          return;
        }

        if (localRef.current && canvasRef.current && handLandmarkerRef.current) {
          const video = localRef.current;
          const canvas = canvasRef.current;
          const ctx = canvas.getContext('2d');
          
          if (video.readyState >= 2 && ctx) {
            // Ensure canvas matches video dimensions
            if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
              canvas.width = video.videoWidth;
              canvas.height = video.videoHeight;
            }

            const results = handLandmarkerRef.current.detectForVideo(video, performance.now());
            
            ctx.save();
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            // Invert drawing because video is scaledX(-1)
            ctx.translate(canvas.width, 0);
            ctx.scale(-1, 1);
            
            let detectedPeace = false;

            if (results.landmarks) {
              const drawingUtils = new DrawingUtils(ctx);
              for (const landmarks of results.landmarks) {
                drawingUtils.drawConnectors(landmarks, HandLandmarker.HAND_CONNECTIONS, {
                  color: "#00FF00",
                  lineWidth: 3
                });
                drawingUtils.drawLandmarks(landmarks, { color: "#FF0000", lineWidth: 1, radius: 3 });
                
                // Check peace gesture
                const isIndexUp = landmarks[8].y < landmarks[6].y;
                const isMiddleUp = landmarks[12].y < landmarks[10].y;
                const isRingDown = landmarks[16].y > landmarks[14].y;
                const isPinkyDown = landmarks[20].y > landmarks[18].y;
                
                if (isIndexUp && isMiddleUp && isRingDown && isPinkyDown) {
                  detectedPeace = true;
                }
              }
            }
            ctx.restore();
            setIsPeace(detectedPeace);
          }
        }
        
        if (isMain) {
          animationFrameId = requestAnimationFrame(checkHands);
        }
      };

      if (localRef.current && stream) {
        localRef.current.srcObject = stream;
        if (isMain) {
          // @ts-ignore
          videoRef.current = localRef.current;
          animationFrameId = requestAnimationFrame(checkHands);
        }
      }
      
      return () => {
        if (animationFrameId) {
          cancelAnimationFrame(animationFrameId);
        }
      };
    }, [stream, isMain, handDetectionEnabled]);

    if (error) {
      return (
        <div className="w-full h-full flex items-center justify-center bg-surface-container text-error p-4 text-center font-label-mono text-sm">
          {error}
        </div>
      );
    }

    return (
      <div className="w-full h-full relative">
        <video
          ref={localRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover scale-x-[-1]"
          style={{ filter: getFilterStyle() }}
        />
        {isMain && (
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />
        )}
      </div>
    );
  };

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto w-full flex flex-col lg:flex-row gap-6 relative">
      <div className="flex-grow flex flex-col min-w-[300px]">
        <Window title="capture_window.exe" className="h-full">
          <div className="bg-surface-container-low flex-grow flex flex-col -mx-4 -mb-4 p-4">
            {/* Viewfinder */}
            <div className="inset-bevel bg-black flex-grow relative overflow-hidden flex items-center justify-center min-h-[400px]">
              {layoutMode === 'Single Shot' && (
                <div className="absolute inset-0 w-full h-full opacity-90 mix-blend-screen">
                  {capturedImages[0] ? <img src={capturedImages[0]} className="w-full h-full object-cover" style={{ filter: getFilterStyle() }} /> : <VideoPreview isMain={true} />}
                </div>
              )}
              {layoutMode === '2-Grid Split' && (
                <div className="absolute inset-0 w-full h-full grid grid-cols-2 gap-1 p-1 bg-black opacity-90 mix-blend-screen">
                  {capturedImages[0] ? <img src={capturedImages[0]} className="w-full h-full object-cover" style={{ filter: getFilterStyle() }} /> : <VideoPreview isMain={true} />}
                  {capturedImages[1] ? <img src={capturedImages[1]} className="w-full h-full object-cover" style={{ filter: getFilterStyle() }} /> : <VideoPreview />}
                </div>
              )}
              {layoutMode === '4-Strip Retro' && (
                <div className="absolute inset-0 w-full h-full grid grid-cols-2 grid-rows-2 gap-1 p-1 bg-black opacity-90 mix-blend-screen">
                  {capturedImages[0] ? <img src={capturedImages[0]} className="w-full h-full object-cover" style={{ filter: getFilterStyle() }} /> : <VideoPreview isMain={true} />}
                  {capturedImages[1] ? <img src={capturedImages[1]} className="w-full h-full object-cover" style={{ filter: getFilterStyle() }} /> : <VideoPreview />}
                  {capturedImages[2] ? <img src={capturedImages[2]} className="w-full h-full object-cover" style={{ filter: getFilterStyle() }} /> : <VideoPreview />}
                  {capturedImages[3] ? <img src={capturedImages[3]} className="w-full h-full object-cover" style={{ filter: getFilterStyle() }} /> : <VideoPreview />}
                </div>
              )}
              <div className="absolute inset-4 border border-tertiary-fixed opacity-50 pointer-events-none z-10"></div>
              <div className="absolute top-6 left-6 text-tertiary-fixed font-label-mono text-xs opacity-70 drop-shadow-[0_0_2px_#aff741] z-10">{isCapturing ? 'REC [::]' : 'READY [  ]'}</div>
              <div className="absolute bottom-6 right-6 text-tertiary-fixed font-label-mono text-xs opacity-70 drop-shadow-[0_0_2px_#aff741] z-10">FPS: 30</div>
              
              {/* Countdown */}
              {countdown !== null && (
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <span className="text-9xl font-headline-lg text-white drop-shadow-[0_0_20px_rgba(0,0,0,0.5)] font-black">
                    {countdown}
                  </span>
                </div>
              )}

              {/* Flash */}
              {isFlashing && (
                <div className="absolute inset-0 bg-white z-30 opacity-80 mix-blend-screen pointer-events-none"></div>
              )}

              {/* Reticle */}
              <div className="absolute inset-0 m-auto w-12 h-12 flex items-center justify-center pointer-events-none opacity-50 z-10">
                <div className="w-1 h-1 bg-tertiary-fixed rounded-full shadow-[0_0_4px_#aff741]"></div>
                <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-tertiary-fixed"></div>
                <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-tertiary-fixed"></div>
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-tertiary-fixed"></div>
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-tertiary-fixed"></div>
              </div>
            </div>
            
            {/* Actions */}
            <div className="mt-6 flex flex-col items-center gap-4">
              <GelButton 
                onClick={handleStartSequence}
                disabled={isCapturing}
                className={`w-64 h-16 rounded-full text-white font-headline-md font-bold flex items-center justify-center gap-2 shadow-xl ${isCapturing ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <Camera size={28} className="drop-shadow-md" />
                {isCapturing ? 'CAPTURING...' : 'START BOOTH'}
              </GelButton>
              <div className="flex flex-wrap justify-center gap-4">
                <button 
                  onClick={() => setCapturedImages([])}
                  disabled={isCapturing || capturedImages.length === 0}
                  className="px-4 py-2 bg-surface-container-high border-2 border-outline-variant hover:bg-surface-variant font-label-mono text-xs font-bold text-on-surface-variant active:border-inset disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Retake
                </button>
                
                <input 
                  type="file" 
                  accept="image/*" 
                  ref={fileInputRef} 
                  className="hidden" 
                  onChange={handleFileUpload} 
                />
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isCapturing}
                  className="px-4 py-2 bg-surface-container-high border-2 border-outline-variant hover:bg-surface-variant font-label-mono text-xs font-bold text-on-surface-variant active:border-inset flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Upload size={14} /> Upload Photo
                </button>
                <button 
                  onClick={() => onChangeView('editor')}
                  disabled={isCapturing || capturedImages.length === 0}
                  className="px-4 py-2 bg-primary-container border-2 border-outline-variant hover:brightness-110 font-label-mono text-xs font-bold text-on-primary-container active:border-inset flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue to Editor <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </Window>
      </div>

      {/* Settings */}
      <div className="w-full lg:w-72 flex-shrink-0">
        <Window title="Preferences" headerColor="bg-primary">
          <div className="flex flex-col gap-6 bg-surface-container-low -mx-4 -mb-4 p-4 min-h-full">
            {/* Timer */}
            <fieldset className="border-2 border-outline-variant p-3 pt-4 relative">
              <legend className="absolute -top-3 left-2 bg-surface-container-low px-1 font-label-mono text-xs font-bold text-secondary">Timer</legend>
              <div className="flex justify-between gap-2">
                {['3s', '5s', '10s'].map((t, i) => (
                  <label key={t} className="flex-1 cursor-pointer">
                    <input 
                      type="radio" 
                      name="timer" 
                      className="peer sr-only" 
                      checked={timerSeconds === parseInt(t)}
                      onChange={() => setTimerSeconds(parseInt(t))}
                    />
                    <div className="inset-bevel bg-white p-2 text-center peer-checked:bg-secondary-container peer-checked:text-on-secondary peer-checked:border-secondary font-button-text">
                      {t}
                    </div>
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Layout */}
            <fieldset className="border-2 border-outline-variant p-3 pt-4 relative">
              <legend className="absolute -top-3 left-2 bg-surface-container-low px-1 font-label-mono text-xs font-bold text-secondary">Layout</legend>
              <div className="flex flex-col gap-2">
                {[
                  { icon: Square, label: 'Single Shot' },
                  { icon: LayoutGrid, label: '2-Grid Split' },
                  { icon: Rows, label: '4-Strip Retro' },
                ].map((l) => (
                  <label key={l.label} className="cursor-pointer flex items-center gap-2 p-2 hover:bg-surface-variant">
                    <input 
                      type="radio" 
                      name="layout" 
                      className="w-4 h-4 text-secondary focus:ring-secondary border-outline" 
                      checked={layoutMode === l.label}
                      onChange={() => setLayoutMode(l.label)}
                    />
                    <l.icon size={18} className={layoutMode === l.label ? 'text-secondary' : 'text-outline'} />
                    <span className="font-body-md text-sm">{l.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Aesthetic */}
            <fieldset className="border-2 border-outline-variant p-3 pt-4 relative">
              <legend className="absolute -top-3 left-2 bg-surface-container-low px-1 font-label-mono text-xs font-bold text-secondary">Aesthetic</legend>
              <select 
                className="w-full inset-bevel bg-white p-2 font-label-mono text-sm focus:outline-none focus:border-tertiary-container focus:ring-2 focus:ring-tertiary-container"
                value={aesthetic}
                onChange={(e) => setAesthetic(e.target.value)}
              >
                <option>Soft Glow</option>
                <option>Pixel Dream</option>
                <option>Cyber Blue</option>
                <option>Warm Vintage</option>
                <option>Low-Res Webcam</option>
              </select>
            </fieldset>

            {/* Gesture Detection Toggle */}
            <fieldset className="border-2 border-outline-variant p-3 pt-4 relative">
              <legend className="absolute -top-3 left-2 bg-surface-container-low px-1 font-label-mono text-xs font-bold text-secondary">Gesture Blur (Peace)</legend>
              <label className="flex items-center cursor-pointer">
                <div className="relative">
                  <input type="checkbox" className="sr-only" checked={handDetectionEnabled} onChange={() => setHandDetectionEnabled(!handDetectionEnabled)} />
                  <div className={`block w-10 h-6 rounded-full transition-colors ${handDetectionEnabled ? 'bg-secondary' : 'bg-outline-variant'}`}></div>
                  <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${handDetectionEnabled ? 'transform translate-x-4' : ''}`}></div>
                </div>
                <div className="ml-3 font-body-md text-sm text-on-surface">
                  {handDetectionEnabled ? 'On' : 'Off'}
                </div>
              </label>
            </fieldset>
          </div>
        </Window>
      </div>
    </div>
  );
};
