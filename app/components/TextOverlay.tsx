
"use client";

const messages = [
  { text: "soft memories.", start: 0.1, end: 0.25 },
  { text: "warm spaces.", start: 0.35, end: 0.5 },
  { text: "quiet moments.", start: 0.6, end: 0.75 },
  { text: "made to feel something.", start: 0.85, end: 0.95 },
];

export default function TextOverlay({ progress }: { progress: number }) {
  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center pointer-events-none">
      {messages.map((m, i) => {
        const isVisible = progress >= m.start && progress < m.end;
        return (
          <h1
            key={i}
            className={`absolute text-white text-4xl md:text-7xl font-light transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {m.text}
          </h1>
        );
      })}
    </div>
  );
}