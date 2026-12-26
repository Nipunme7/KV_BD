import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";

import { Balloons } from "@/components/birthday/Balloons";
import { BirthdayMusic, type BirthdayMusicHandle } from "@/components/birthday/BirthdayMusic";
import { Cake } from "@/components/birthday/Cake";
import { Confetti } from "@/components/birthday/Confetti";
import { GiftCard } from "@/components/birthday/GiftCard";

const NAME = "Kavya";
const TITLE = `Happy Birthday, ${NAME}!`;
const DESCRIPTION = `A little interactive birthday surprise for ${NAME}: pop balloons, blow out the candles and make a wish.`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function HoppingText({ text, className }: { text: string; className?: string }) {
  let letterIndex = 0;

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(/(\s+)/).map((part, partIndex) => {
          if (/^\s+$/.test(part)) {
            const i = letterIndex;
            letterIndex += part.length;
            return (
              <span
                key={`space-${partIndex}`}
                className="anim-letter whitespace-pre"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                {part}
              </span>
            );
          }

          return (
            <span key={`word-${partIndex}`} className="inline-block whitespace-nowrap">
              {part.split("").map((ch) => {
                const i = letterIndex++;
                return (
                  <span
                    key={i}
                    className="anim-letter whitespace-pre"
                    style={{ animationDelay: `${i * 0.08}s` }}
                  >
                    {ch}
                  </span>
                );
              })}
            </span>
          );
        })}
      </span>
    </span>
  );
}

function Index() {
  const [opened, setOpened] = useState(false);
  const [burst, setBurst] = useState(0);
  const musicRef = useRef<BirthdayMusicHandle>(null);
  const party = () => setBurst((b) => b + 1);

  return (
    <div className="bg-party min-h-screen overflow-x-hidden pb-20">
      <BirthdayMusic ref={musicRef} visible={opened} />
      <Confetti burst={burst} />

      {!opened ? (
        <main className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
          <p className="font-display text-2xl font-semibold text-muted-foreground">
            Psst, {NAME}...
          </p>
          <h1 className="mt-1 max-w-full px-1 font-display text-4xl font-extrabold leading-tight text-foreground sm:text-6xl">
            Something's waiting for you
          </h1>
          <button
            type="button"
            onClick={() => {
              setOpened(true);
              party();
              void musicRef.current?.play();
            }}
            aria-label="Open your present"
            className="anim-wiggle group mt-12 cursor-pointer rounded-3xl outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
          >
            <span className="relative block h-48 w-48 transition-transform group-hover:scale-110 group-active:scale-95">
              {/* bow */}
              <span className="absolute left-1/2 top-0 h-10 w-10 -translate-x-[95%] rotate-[-20deg] rounded-[60%_40%_40%_60%] bg-balloon-6" />
              <span className="absolute left-1/2 top-0 h-10 w-10 -translate-x-[5%] rotate-[20deg] rounded-[40%_60%_60%_40%] bg-balloon-6" />
              {/* lid */}
              <span className="absolute inset-x-0 top-8 h-12 rounded-xl bg-primary shadow-soft" />
              {/* box */}
              <span className="absolute inset-x-3 bottom-0 top-[4.5rem] rounded-b-2xl bg-balloon-5 shadow-soft" />
              {/* ribbon */}
              <span className="absolute bottom-0 left-1/2 top-8 w-8 -translate-x-1/2 bg-balloon-6" />
            </span>
          </button>
          <p className="mt-8 font-display text-xl font-semibold text-foreground">
            Tap the present to open it
          </p>
        </main>
      ) : (
        <main className="anim-pop-in">
          <section className="flex min-h-[80vh] flex-col items-center justify-center px-5 pt-16 text-center">
            <p className="rounded-full bg-accent px-5 py-1.5 font-display text-lg font-semibold text-accent-foreground">
              It's your day!
            </p>
            <h1 className="mt-6 max-w-full px-1 font-display text-[clamp(2.35rem,11vw,3.75rem)] font-extrabold leading-[1.05] text-foreground sm:text-6xl md:text-8xl">
              <HoppingText text="Happy Birthday," className="block" />
              <span className="mt-2 block break-words text-primary">{NAME}!</span>
            </h1>
            <p className="mt-6 max-w-md px-1 text-lg text-muted-foreground sm:text-xl">
              Balloons to pop, candles to blow out and way too much confetti. Go wild.
            </p>
            <button
              type="button"
              onClick={party}
              className="mt-8 rounded-full bg-primary px-8 py-4 font-display text-xl font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-105 active:scale-95"
            >
              Throw confetti
            </button>
          </section>

          <Balloons onAllPopped={party} />
          <Cake name={NAME} onAllOut={party} />

          <section className="mx-auto w-full max-w-xl px-5 pb-8 pt-8">
            <div className="rotate-[-1.5deg] rounded-3xl bg-card p-8 text-center text-card-foreground shadow-soft">
              <h2 className="font-display text-3xl font-extrabold">A little note</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                {NAME}, I hope today is as sweet, silly and wonderful as you are. Here's to
                another year of you being you.
              </p>
              <p className="mt-5 font-display text-xl font-semibold text-primary">
                Happy birthday!
              </p>
            </div>
          </section>

          <GiftCard onOpen={party} />
        </main>
      )}
    </div>
  );
}
