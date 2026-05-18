import { useEffect, useRef, type MutableRefObject } from "react";

interface CinematicCanvasProps {
  progressRef: MutableRefObject<number>;
  totalFrames: number;
  frameUrl: (index: number) => string;
  id?: string;
}

function drawCover(
  img: HTMLImageElement,
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D
) {
  const cw = canvas.width;
  const ch = canvas.height;
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  if (!iw || !ih) return;
  const canvasRatio = cw / ch;
  const imgRatio = iw / ih;
  let drawW: number, drawH: number, ox: number, oy: number;
  if (canvasRatio > imgRatio) {
    drawW = cw;
    drawH = cw / imgRatio;
    ox = 0;
    oy = (ch - drawH) / 2;
  } else {
    drawW = ch * imgRatio;
    drawH = ch;
    ox = (cw - drawW) / 2;
    oy = 0;
  }
  ctx.drawImage(img, ox, oy, drawW, drawH);
}

export function CinematicCanvas({ progressRef, totalFrames, frameUrl, id }: CinematicCanvasProps) {
  if (!progressRef) throw new Error("CinematicCanvas: progressRef is required");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>(Array(totalFrames).fill(null));
  const currentFrameRef = useRef(0);
  const rafRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const img = framesRef.current[Math.round(currentFrameRef.current)];
      if (img) drawCover(img, canvas, ctx);
    };
    resize();
    window.addEventListener("resize", resize);

    // Preload first 20 frames immediately
    const EAGER = Math.min(20, totalFrames);
    let eagerLoaded = 0;
    for (let i = 0; i < EAGER; i++) {
      const idx = i;
      const img = new Image();
      img.onload = () => {
        framesRef.current[idx] = img;
        eagerLoaded++;
        if (idx === 0) drawCover(img, canvas, ctx);
      };
      img.src = frameUrl(i);
    }

    // Background load remaining via requestIdleCallback
    let nextBg = EAGER;
    const ric = (window as any).requestIdleCallback
      ? (cb: IdleRequestCallback) => (window as any).requestIdleCallback(cb)
      : (cb: IdleRequestCallback) =>
          setTimeout(() => cb({ timeRemaining: () => 50, didTimeout: false } as IdleDeadline), 16);

    const loadChunk = (deadline: IdleDeadline) => {
      while (deadline.timeRemaining() > 2 && nextBg < totalFrames) {
        const i = nextBg;
        const img = new Image();
        img.onload = () => { framesRef.current[i] = img; };
        img.src = frameUrl(i);
        nextBg++;
      }
      if (nextBg < totalFrames) ric(loadChunk);
    };
    ric(loadChunk);

    // Continuous render loop — runs forever, reads progressRef each frame
    const render = () => {
      const target = (progressRef.current ?? 0) * (totalFrames - 1);
      currentFrameRef.current += (target - currentFrameRef.current) * 0.1;
      const idx = Math.max(0, Math.min(totalFrames - 1, Math.round(currentFrameRef.current)));

      // Fallback to closest loaded frame if target isn't loaded yet
      let img = framesRef.current[idx];
      if (!img) {
        for (let offset = 1; offset < 20; offset++) {
          img = framesRef.current[idx - offset] || framesRef.current[idx + offset] || null;
          if (img) break;
        }
      }
      if (img) drawCover(img, canvas, ctx);

      rafRef.current = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [totalFrames, frameUrl]);

  return (
    <canvas
      id={id}
      ref={canvasRef}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    />
  );
}
