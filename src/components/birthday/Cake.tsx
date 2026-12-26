import { useState } from "react";

const CANDLES = ["bg-balloon-4", "bg-balloon-6", "bg-balloon-3", "bg-balloon-5", "bg-balloon-2"];

export function Cake({ name, onAllOut }: { name: string; onAllOut: () => void }) {
  const [out, setOut] = useState<number[]>([]);
  const allOut = out.length === CANDLES.length;

  const blow = (indexes: number[]) => {
    const next = Array.from(new Set([...out, ...indexes]));
    if (next.length === out.length) return;
    setOut(next);
    if (next.length === CANDLES.length) onAllOut();
  };

  return (
    <section className="mx-auto w-full max-w-3xl px-5 py-16 text-center">
      <h2 className="font-display text-4xl font-extrabold text-foreground sm:text-5xl">
        {allOut ? "Wish made!" : "Make a wish"}
      </h2>
      <p className="mt-2 text-lg text-muted-foreground" aria-live="polite">
        {allOut
          ? `It's definitely coming true, ${name}.`
          : "Tap each candle to blow it out."}
      </p>

      <div className="mx-auto mt-12 flex w-72 flex-col items-center">
        {/* Candles */}
        <div className="flex items-end gap-5">
          {CANDLES.map((color, i) => {
            const isOut = out.includes(i);
            return (
              <button
                key={color}
                type="button"
                onClick={() => blow([i])}
                disabled={isOut}
                aria-label={isOut ? `Candle ${i + 1} is out` : `Blow out candle ${i + 1}`}
                className="group flex cursor-pointer flex-col items-center rounded-md outline-hidden focus-visible:ring-3 focus-visible:ring-ring disabled:cursor-default"
              >
                <span className="relative flex h-9 w-6 items-end justify-center">
                  {isOut ? (
                    <span className="anim-smoke h-3 w-3 rounded-full bg-muted-foreground/50" />
                  ) : (
                    <span className="anim-flicker flex h-7 w-4 items-end justify-center rounded-[50%_50%_50%_50%/65%_65%_35%_35%] bg-flame transition-transform group-hover:scale-125">
                      <span className="mb-0.5 h-3 w-2 rounded-full bg-flame-core" />
                    </span>
                  )}
                </span>
                <span className="h-1.5 w-0.5 bg-foreground/60" />
                <span className={`h-12 w-3 rounded-t-sm ${color}`} />
              </button>
            );
          })}
        </div>

        {/* Top tier */}
        <div className="relative h-20 w-52 rounded-t-3xl bg-cake">
          <div className="absolute inset-x-0 top-0 flex h-6 rounded-t-3xl bg-frosting">
            {[0, 1, 2, 3, 4, 5].map((d) => (
              <span key={d} className="mt-3 h-6 flex-1 rounded-b-full bg-frosting" />
            ))}
          </div>
        </div>
        {/* Bottom tier */}
        <div className="relative h-24 w-72 rounded-t-3xl bg-cake-deep">
          <div className="absolute inset-x-0 top-0 flex h-6 rounded-t-3xl bg-frosting">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((d) => (
              <span key={d} className="mt-3 h-7 flex-1 rounded-b-full bg-frosting" />
            ))}
          </div>
          <div className="absolute inset-x-0 bottom-4 flex justify-around px-6">
            {CANDLES.map((c) => (
              <span key={c} className={`h-3 w-3 rounded-full ${c}`} />
            ))}
          </div>
        </div>
        {/* Plate */}
        <div className="h-4 w-80 max-w-[90vw] rounded-full bg-card shadow-soft" />
      </div>

      <div className="mt-10">
        {allOut ? (
          <button
            type="button"
            onClick={() => setOut([])}
            className="rounded-full bg-accent px-6 py-3 font-display text-lg font-semibold text-accent-foreground transition-transform hover:scale-105 active:scale-95"
          >
            Light them again
          </button>
        ) : (
          <button
            type="button"
            onClick={() => blow(CANDLES.map((_, i) => i))}
            className="rounded-full bg-primary px-7 py-3 font-display text-lg font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-105 active:scale-95"
          >
            Blow them all out
          </button>
        )}
      </div>
    </section>
  );
}
