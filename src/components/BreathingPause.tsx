import { useEffect, useState } from "react";
import { Button, cx } from "./ui";

const phases = [
  { text: "Breathe in", seconds: 4 },
  { text: "Hold", seconds: 2 },
  { text: "Breathe out", seconds: 6 },
];
const ROUNDS = 3;

/** Three slow breaths. The rings swell and settle with the words. */
export function BreathingPause() {
  const [step, setStep] = useState<number | null>(null);
  const running = step !== null && step < ROUNDS * phases.length;
  const phase = running ? phases[step % phases.length] : null;

  useEffect(() => {
    if (!phase) return;
    const timer = setTimeout(() => setStep((s) => (s === null ? null : s + 1)), phase.seconds * 1000);
    return () => clearTimeout(timer);
  }, [step, phase]);

  const full = phase !== null && phase !== phases[2];
  const label = phase?.text ?? (step === null ? "Ready when you are" : "That’s it. Well done.");
  return (
    <div className="grid justify-items-center gap-8">
      <div className="relative grid size-64 place-items-center md:size-80">
        {[1, 0.78, 0.56].map((size, i) => (
          <span
            key={size}
            aria-hidden
            className="absolute rounded-full bg-green/12 ease-breath"
            style={{ inset: `${(1 - size) * 50}%`, scale: full ? "1" : `${0.62 + i * 0.08}`, transitionProperty: "scale", transitionDuration: `${phase?.seconds ?? 1.5}s` }}
          />
        ))}
        <p role="status" className="relative max-w-36 text-center font-serif text-[28px] leading-8 text-green italic">
          {label}
        </p>
      </div>
      <Button tone={running ? "light" : "primary"} arrow={false} onClick={() => setStep(running ? null : 0)}>
        {running ? "Stop" : step === null ? "Take three slow breaths" : "Once more"}
      </Button>
      <p className={cx("t-small text-muted", !running && "invisible")} aria-hidden={!running}>
        Breath {running ? Math.floor(step / phases.length) + 1 : 1} of {ROUNDS}
      </p>
    </div>
  );
}
