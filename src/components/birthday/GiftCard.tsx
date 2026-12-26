import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

/** Replace this with the real Starbucks gift card number when you have it. */
export const STARBUCKS_GIFT_CODE = "XXXX XXXX XXXX XXXX";
/** Optional PIN. Leave blank to hide the PIN row. */
export const STARBUCKS_GIFT_PIN = "";

export function GiftCard({ onOpen }: { onOpen?: () => void }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState<"code" | "pin" | null>(null);
  const codeReady = !STARBUCKS_GIFT_CODE.includes("X");

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const copy = async (value: string, which: "code" | "pin") => {
    const text = value.replace(/\s/g, "");
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      ok = document.execCommand("copy");
      document.body.removeChild(area);
    }
    if (ok) {
      setCopied(which);
      window.setTimeout(() => setCopied(null), 1800);
    }
  };

  const reveal = () => {
    setOpen(true);
    onOpen?.();
  };

  return (
    <>
      <section className="mx-auto w-full max-w-xl px-5 pb-24 pt-4 text-center">
        <h2 className="font-display text-3xl font-extrabold text-foreground sm:text-4xl">
          A little surprise
        </h2>
        <p className="mt-2 text-lg text-muted-foreground">
          There's one more gift waiting for you.
        </p>
        <button
          type="button"
          onClick={reveal}
          className="anim-wiggle mt-8 rounded-full bg-primary px-8 py-4 font-display text-xl font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-105 active:scale-95"
        >
          Open your surprise
        </button>
      </section>

      {open
        ? createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center px-4 py-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gift-surprise-title"
          >
            <button
              type="button"
              aria-label="Close surprise"
              className="absolute inset-0 bg-foreground/60"
              onClick={() => setOpen(false)}
            />

            <div
              className="anim-pop-in relative z-10 flex w-full max-w-sm flex-col rounded-3xl bg-card p-4 text-center text-card-foreground shadow-soft sm:p-6"
              style={{ maxHeight: "calc(100vh - 2rem)" }}
            >
              <div className="min-h-0 overflow-y-auto">
                <p className="font-display text-sm font-semibold uppercase tracking-wide text-primary">
                  Little surprise
                </p>
                <h2
                  id="gift-surprise-title"
                  className="mt-1 font-display text-2xl font-extrabold text-foreground sm:text-3xl"
                >
                  Here's a little gift
                </h2>
                <p className="mt-2 text-base text-muted-foreground">
                  A Starbucks gift card, just for you.
                </p>

                <div
                  className="mt-4 overflow-hidden rounded-3xl text-left shadow-soft"
                  style={{ background: "#1E3932", color: "#ffffff" }}
                >
                  <div
                    className="flex items-center justify-between px-4 py-3"
                    style={{ background: "#00704A" }}
                  >
                    <div>
                      <p
                        className="font-display text-xs font-semibold"
                        style={{ letterSpacing: "0.22em", color: "rgba(255,255,255,0.8)" }}
                      >
                        STARBUCKS
                      </p>
                      <p className="font-display text-2xl font-extrabold leading-none">Gift Card</p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="flex h-12 w-12 items-center justify-center rounded-full text-2xl"
                      style={{ background: "rgba(255,255,255,0.15)" }}
                    >
                      ☕
                    </span>
                  </div>

                  <div className="space-y-3 px-4 py-4">
                    <div>
                      <p
                        className="text-xs font-semibold uppercase"
                        style={{ letterSpacing: "0.08em", color: "rgba(255,255,255,0.6)" }}
                      >
                        Card number
                      </p>
                      <p className="mt-1 break-all font-display text-xl font-extrabold tracking-wide sm:text-2xl">
                        {STARBUCKS_GIFT_CODE}
                      </p>
                    </div>

                    {STARBUCKS_GIFT_PIN ? (
                      <div>
                        <p
                          className="text-xs font-semibold uppercase"
                          style={{ letterSpacing: "0.08em", color: "rgba(255,255,255,0.6)" }}
                        >
                          PIN
                        </p>
                        <p
                          className="mt-1 font-display text-xl font-extrabold"
                          style={{ letterSpacing: "0.3em" }}
                        >
                          {STARBUCKS_GIFT_PIN}
                        </p>
                      </div>
                    ) : null}

                    <p className="text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
                      {codeReady
                        ? "Use this at Starbucks or in the app."
                        : "The real code will go here soon."}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex shrink-0 flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => copy(STARBUCKS_GIFT_CODE, "code")}
                  className="rounded-full bg-primary px-6 py-3 font-display text-lg font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-105 active:scale-95"
                >
                  {copied === "code" ? "Copied!" : "Copy code"}
                </button>
                {STARBUCKS_GIFT_PIN ? (
                  <button
                    type="button"
                    onClick={() => copy(STARBUCKS_GIFT_PIN, "pin")}
                    className="rounded-full bg-secondary px-6 py-3 font-display text-lg font-semibold text-secondary-foreground transition-transform hover:scale-105 active:scale-95"
                  >
                    {copied === "pin" ? "PIN copied!" : "Copy PIN"}
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-full bg-secondary px-6 py-3 font-display text-lg font-semibold text-secondary-foreground transition-transform hover:scale-105 active:scale-95"
                >
                  Close
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )
        : null}
    </>
  );
}
