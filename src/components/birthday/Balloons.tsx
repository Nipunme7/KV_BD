import { useState } from "react";

const BALLOONS = [
  { color: "text-balloon-1", wish: "Endless cake", delay: "0s" },
  { color: "text-balloon-4", wish: "A year full of giggles", delay: "-1.1s" },
  { color: "text-balloon-6", wish: "Naps whenever you want", delay: "-2.3s" },
  { color: "text-balloon-3", wish: "Adventures with your favorite people", delay: "-0.6s" },
  { color: "text-balloon-5", wish: "All the snacks", delay: "-1.8s" },
  { color: "text-balloon-2", wish: "Every wish coming true", delay: "-2.9s" },
];

export function Balloons({ onAllPopped }: { onAllPopped: () => void }) {
  const [popped, setPopped] = useState<number[]>([]);

  const pop = (i: number) => {
    if (popped.includes(i)) return;
    const next = [...popped, i];
    setPopped(next);
    if (next.length === BALLOONS.length) onAllPopped();
  };

  return (
    <section className="mx-auto w-full max-w-4xl px-5 py-16 text-center">
      <h2 className="font-display text-4xl font-extrabold text-foreground sm:text-5xl">
        Pop a balloon
      </h2>
      <p className="mt-2 text-lg text-muted-foreground">
        There's a wish hiding inside each one.
      </p>

      <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-6">
        {BALLOONS.map((b, i) => (
          <li key={b.wish} className="flex h-48 items-center justify-center">
            {popped.includes(i) ? (
              <p className="anim-pop-in w-full rounded-2xl bg-card px-2 py-4 font-display text-base font-semibold leading-tight text-card-foreground shadow-soft">
                {b.wish}
              </p>
            ) : (
              <button
                type="button"
                onClick={() => pop(i)}
                aria-label={`Pop balloon ${i + 1}`}
                className={`anim-bob cursor-pointer rounded-full outline-hidden transition-transform hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring active:scale-90 ${b.color}`}
                style={{ animationDelay: b.delay }}
              >
                <svg viewBox="0 0 80 150" className="h-44 w-24" aria-hidden="true">
                  <path
                    d="M40 100 C 34 118, 48 128, 40 148"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                  <ellipse cx="40" cy="48" rx="34" ry="44" fill="currentColor" />
                  <path d="M33 90 L47 90 L40 101 Z" fill="currentColor" />
                  <ellipse
                    cx="27"
                    cy="30"
                    rx="7"
                    ry="12"
                    className="fill-frosting"
                    opacity="0.55"
                    transform="rotate(-22 27 30)"
                  />
                </svg>
              </button>
            )}
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col items-center gap-3">
        <p className="font-bold text-muted-foreground" aria-live="polite">
          {popped.length} of {BALLOONS.length} popped
        </p>
        {popped.length === BALLOONS.length && (
          <button
            type="button"
            onClick={() => setPopped([])}
            className="anim-pop-in rounded-full bg-secondary px-6 py-3 font-display text-lg font-semibold text-secondary-foreground transition-transform hover:scale-105 active:scale-95"
          >
            Blow up new balloons
          </button>
        )}
      </div>
    </section>
  );
}
