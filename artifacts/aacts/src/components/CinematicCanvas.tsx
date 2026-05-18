import React, { useEffect, useRef, useState } from "react";

interface CinematicCanvasProps {
  progress: number;
  totalFrames: number;
  frameUrl: (index: number) => string;
  className?: string;
  id?: string;
}

export const CinematicCanvas: React.FC<CinematicCanvasProps> = ({
  progress,
  totalFrames,
  frameUrl,
  className = "",
  id
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>(new Array(totalFrames).fill(null));
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = frameUrl(0);
    img.onload = () => {
      framesRef.current[0] = img;
      setLoaded(true);
      renderFrame(0);
    };

    let frameToLoad = 1;
    let rIC: number;

    const loadChunk = (deadline: IdleDeadline) => {
      while (deadline.timeRemaining() > 0 && frameToLoad < totalFrames) {
        const i = frameToLoad;
        const image = new Image();
        image.src = frameUrl(i);
        image.onload = () => {
          framesRef.current[i] = image;
        };
        frameToLoad++;
      }
      
      if (frameToLoad < totalFrames) {
        const reqIdle = window.requestIdleCallback || ((cb: any) => setTimeout(() => cb({ timeRemaining: () => 1 }), 1));
        rIC = reqIdle(loadChunk);
      }
    };

    const startReqIdle = window.requestIdleCallback || ((cb: any) => setTimeout(() => cb({ timeRemaining: () => 1 }), 1));
    rIC = startReqIdle(loadChunk);

    return () => {
      if (window.cancelIdleCallback) {
        window.cancelIdleCallback(rIC);
      } else {
        clearTimeout(rIC);
      }
    };
  }, [totalFrames, frameUrl]);

  useEffect(() => {
    const resizeCanvas = () => {
      if (!canvasRef.current) return;
      const canvas = canvasRef.current;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      renderFrame(Math.min(totalFrames - 1, Math.floor(progress * totalFrames)));
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    return () => window.removeEventListener("resize", resizeCanvas);
  }, []);

  const renderFrame = (index: number) => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const img = framesRef.current[index] || framesRef.current[0];
    if (!img) return;

    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;

    let drawW, drawH, offsetX, offsetY;

    if (canvasRatio > imgRatio) {
      drawW = canvas.width;
      drawH = canvas.width / imgRatio;
      offsetX = 0;
      offsetY = (canvas.height - drawH) / 2;
    } else {
      drawW = canvas.height * imgRatio;
      drawH = canvas.height;
      offsetX = (canvas.width - drawW) / 2;
      offsetY = 0;
    }

    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  };

  useEffect(() => {
    const frameIndex = Math.min(totalFrames - 1, Math.max(0, Math.floor(progress * totalFrames)));
    renderFrame(frameIndex);
  }, [progress, totalFrames]);

  return (
    <canvas
      id={id}
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full object-cover ${className}`}
      style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.5s ease-in-out' }}
    />
  );
};
