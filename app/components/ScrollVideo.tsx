"use client";

import { useEffect, useRef, useState } from "react";

export default function ScrollVideo() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const video = document.createElement("video");

    video.src = isMobile
      ? "/video/mobile.mp4"
      : "/video/optimized.mp4";

    video.crossOrigin = "anonymous";

    video.muted = true;

    video.playsInline = true;

    video.preload = "auto";

    videoRef.current = video;

    const render = () => {
      if (!video || video.readyState < 2) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    };

    video.addEventListener("loadeddata", async () => {
      await video.play();

      video.pause();

      render();
    });

    const onScroll = () => {
      if (!video.duration) return;

      const scrollTop = window.scrollY;

      const maxScroll =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const scrollFraction = scrollTop / maxScroll;

      const targetTime =
        video.duration * scrollFraction;

      video.currentTime = targetTime;
    };

    video.addEventListener("seeked", render);

    window.addEventListener("scroll", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);

      video.removeEventListener("seeked", render);
    };
  }, [isMobile]);

  return (
    <section
      className={`relative ${
        isMobile ? "h-[300vh]" : "h-[500vh]"
      }`}
    >
      <canvas
        ref={canvasRef}
        width={isMobile ? 540 : 1280}
        height={isMobile ? 960 : 720}
        className="fixed top-0 left-0 w-full h-screen object-cover will-change-transform"
      />
    </section>
  );
}