import { useEffect } from "react";
import { gsap, prefersReducedMotion } from "../lib/motion";

const BEAT = "M0 20 H132 l7 -6 l6 6 h10 l5 5 l9 -22 l9 30 l7 -13 h10 l8 -5 l8 5 H324";

/**
 * A slow heartbeat that travels along the visit steps: it draws across one connector,
 * the next number takes a breath, then the line fades back to the plain rule.
 * The container needs [data-pulse-line] paths and [data-pulse-dot] numbers in the same order.
 */
export function usePulse(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray<SVGPathElement>("[data-pulse-line]");
      const dots = gsap.utils.toArray<HTMLElement>("[data-pulse-dot]");
      const timeline = gsap.timeline({ repeat: -1, repeatDelay: 2.4, delay: 1.6, paused: true });
      lines.forEach((line, i) => {
        timeline
          .to(dots[i], { scale: 1.12, duration: 0.7, ease: "sine.inOut", yoyo: true, repeat: 1 })
          .set(line, { strokeDashoffset: 1, opacity: 1 }, "<")
          .to(line, { strokeDashoffset: 0, duration: 2.2, ease: "sine.inOut" }, "<0.35")
          .to(line, { opacity: 0, duration: 1.4, ease: "sine.in" }, "-=0.25");
      });
      const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? timeline.play() : timeline.pause()), { threshold: 0.2 });
      observer.observe(root);
      return () => observer.disconnect();
    }, root);
    return () => ctx.revert();
  }, [ref]);
}

export function PulseConnector({ className }: { className?: string }) {
  return (
    <span aria-hidden className={`relative block h-0.5 flex-1 ${className ?? ""}`}>
      <span data-line="" className="absolute inset-0 bg-line" />
      <svg viewBox="0 0 324 40" preserveAspectRatio="none" className="absolute inset-x-0 top-1/2 h-10 w-full -translate-y-1/2 overflow-visible text-green">
        <path data-pulse-line d={BEAT} pathLength={1} strokeDasharray={1} opacity={0} fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    </span>
  );
}
