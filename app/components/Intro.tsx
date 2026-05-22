"use client";

import { useEffect, useState } from "react";

export default function Intro() {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHide(true);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[999] bg-black flex items-center justify-center overflow-hidden transition-all duration-1500 ${
        hide
          ? "opacity-0 blur-xl pointer-events-none"
          : "opacity-100 blur-0"
      }`}
    >
      {/* Glow */}
      <div className="absolute w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl animate-pulse" />

      {/* Noise */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <p className="text-white/30 uppercase tracking-[0.5em] text-xs mb-8 animate-pulse">
          cinematic atmosphere
        </p>

        <h1 className="text-white text-4xl md:text-7xl font-light leading-tight tracking-tight animate-fade">
          every space
          <br />
          holds a memory.
        </h1>
      </div>
    </div>
  );
}