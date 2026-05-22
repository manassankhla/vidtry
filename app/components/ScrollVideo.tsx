
"use client";
import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import TextOverlay from "./TextOverlay";

export default function ScrollVideo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [scrollProgress, setScrollProgress] = useState(0);
  const totalFrames = 144; // Apni total images ka count yahan likhein

  useEffect(() => {
    // 1. Setup Lenis
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
    });

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: false });

    // 2. Setup Worker (Terminal Industries Logic)
    const worker = new Worker("/video-worker.js");
    
    // Path: /public/frames/frame_001.webp
   const frameUrls = Array.from({ length: totalFrames }, (_, i) => 
  // .webp ki jagah .jpg kar dein
  `/frames/frame_${(i + 1).toString().padStart(3, '0')}.jpg`
);

    worker.postMessage({ type: "frames", payload: { frames: frameUrls } });

    worker.onmessage = (e) => {
      if (e.data.type === "blobs" && e.data.payload?.blobs) {
        e.data.payload.blobs.forEach((item: any, index: number) => {
          const img = new Image();
          img.src = URL.createObjectURL(item.blob);
          imagesRef.current[index] = img;
        });
      }
    };

    // 3. Animation Loop
    function raf(time: number) {
      lenis.raf(time);
      
      const progress = lenis.progress || 0;
      setScrollProgress(progress);

      const frameIndex = Math.min(totalFrames - 1, Math.floor(progress * totalFrames));
      const currentImg = imagesRef.current[frameIndex];

      if (currentImg && ctx && canvas) {
        ctx.drawImage(currentImg, 0, 0, canvas.width, canvas.height);
      }
      
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      worker.terminate();
    };
  }, []);

  return (
    <div className="relative h-[500vh] bg-black">
      <canvas
        ref={canvasRef}
        width={1920} // Image ki asli width
        height={1080} // Image ki asli height
        className="fixed top-0 left-0 w-full h-screen object-cover"
      />
      <TextOverlay progress={scrollProgress} />
    </div>
  );
}