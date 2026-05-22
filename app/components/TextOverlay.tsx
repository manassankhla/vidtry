"use client";

import { useEffect, useState } from "react";

const messages = [
  {
    text: "soft memories.",
    start: 0,
    end: 0.2,
  },
  {
    text: "warm spaces.",
    start: 0.2,
    end: 0.4,
  },
  {
    text: "quiet moments.",
    start: 0.4,
    end: 0.6,
  },
  {
    text: "made to feel something.",
    start: 0.6,
    end: 0.8,
  },
];

export default function TextOverlay() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;

      const maxScroll =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const progress = scrollTop / maxScroll;

      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center pointer-events-none">
      {messages.map((message, index) => {
        const isVisible =
          scrollProgress >= message.start &&
          scrollProgress < message.end;

        return (
          <h1
            key={index}
            className={`absolute text-white text-5xl md:text-7xl font-light transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            {message.text}
          </h1>
        );
      })}
    </div>
  );
}