import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";

const MUSIC_SRC = `${import.meta.env.BASE_URL}hbd.mp3`;

export type BirthdayMusicHandle = {
  play: () => Promise<void>;
};

export const BirthdayMusic = forwardRef<BirthdayMusicHandle, { visible: boolean }>(
  function BirthdayMusic({ visible }, ref) {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [playing, setPlaying] = useState(false);

    useEffect(() => {
      const audio = audioRef.current;
      if (!audio) return;

      const sync = () => setPlaying(!audio.paused);
      audio.addEventListener("play", sync);
      audio.addEventListener("pause", sync);
      audio.addEventListener("ended", sync);
      return () => {
        audio.removeEventListener("play", sync);
        audio.removeEventListener("pause", sync);
        audio.removeEventListener("ended", sync);
      };
    }, []);

    const play = async () => {
      const audio = audioRef.current;
      if (!audio) return;
      audio.volume = 0.75;
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    };

    useImperativeHandle(ref, () => ({ play }));

    const toggle = async () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (audio.paused) {
        await play();
        return;
      }
      audio.pause();
      setPlaying(false);
    };

    return (
      <>
        <audio ref={audioRef} src={MUSIC_SRC} loop preload="auto" />
        {visible ? (
          <button
            type="button"
            onClick={() => void toggle()}
            aria-label={playing ? "Pause birthday music" : "Play birthday music"}
            className="fixed right-4 bottom-4 z-40 rounded-full bg-primary px-4 py-3 font-display text-base font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-105 active:scale-95"
          >
            {playing ? "Music on" : "Music off"}
          </button>
        ) : null}
      </>
    );
  },
);
