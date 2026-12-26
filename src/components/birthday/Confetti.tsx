import { useEffect, useState, type CSSProperties } from "react";

type Piece = {
  id: number;
  left: number;
  dx: number;
  rot: number;
  dur: number;
  delay: number;
  size: number;
  color: string;
  round: boolean;
};

const COLORS = [
  "bg-balloon-1",
  "bg-balloon-2",
  "bg-balloon-3",
  "bg-balloon-4",
  "bg-balloon-5",
  "bg-balloon-6",
];

/** Drops a fresh shower of confetti every time `burst` goes up. */
export function Confetti({ burst }: { burst: number }) {
  const [pieces, setPieces] = useState<Piece[]>([]);

  useEffect(() => {
    if (burst === 0) return;
    const batch: Piece[] = Array.from({ length: 80 }, (_, i) => ({
      id: burst * 1000 + i,
      left: Math.random() * 100,
      dx: (Math.random() - 0.5) * 240,
      rot: (Math.random() - 0.5) * 1440,
      dur: 2.2 + Math.random() * 1.8,
      delay: Math.random() * 0.5,
      size: 7 + Math.random() * 8,
      color: COLORS[i % COLORS.length] ?? "bg-primary",
      round: Math.random() > 0.6,
    }));
    setPieces((prev) => [...prev, ...batch]);
    setTimeout(() => {
      setPieces((prev) => prev.filter((p) => Math.floor(p.id / 1000) !== burst));
    }, 4800);
  }, [burst]);

  return (
    <div
      aria-hidden="true"
      data-testid="confetti"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {pieces.map((p) => (
        <span
          key={p.id}
          className={`confetti-piece ${p.color} ${p.round ? "rounded-full" : "rounded-[2px]"}`}
          style={
            {
              left: `${p.left}%`,
              width: p.size,
              height: p.round ? p.size : p.size * 0.55,
              "--dx": `${p.dx}px`,
              "--rot": `${p.rot}deg`,
              "--dur": `${p.dur}s`,
              "--delay": `${p.delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
