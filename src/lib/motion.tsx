import { createContext, useContext, useEffect, useLayoutEffect, useState, type ReactNode, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, SplitText);

export { gsap, ScrollTrigger };

export const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Unhurried on purpose: everything eases like a slow breath out. */
const BREATH = "sine.out";

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

/** Lenis driven by the GSAP ticker, so ScrollTrigger and the scroll position never drift apart. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    document.documentElement.classList.add("fx", "fx-ready");
    const instance = new Lenis({ duration: 1.1, smoothWheel: true });
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(instance);
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

/* ------------------------------------------------------------------ */
/*  data-parallax-img="0.9"  photo drifts inside its frame             */
/*  data-parallax="1.04"     the element itself drifts up slightly     */
/*  data-breathe             text surfaces line by line, like a breath */
/*  data-reveal              fade and small rise (data-delay in s)     */
/*  data-stagger             children reveal one after another         */
/*  data-count               number counts up once                     */
/*  data-line                divider draws from left to right          */
/*  data-rise                slides up from below while entering       */
/* ------------------------------------------------------------------ */

const num = (value: string | undefined, fallback: number) => {
  const n = parseFloat(value ?? "");
  return Number.isNaN(n) ? fallback : n;
};

const all = (root: HTMLElement, selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector));

function parallaxImages(root: HTMLElement) {
  all(root, "[data-parallax-img]").forEach((frame) => {
    const img = frame.querySelector("img");
    if (!img) return;
    const travel = () => Math.round((1 - num(frame.dataset.parallaxImg, 0.9)) * frame.offsetHeight * 0.2);
    const fit = () => gsap.set(img, { top: -travel(), height: frame.offsetHeight + travel() * 2 });
    fit();
    gsap.fromTo(
      img,
      { y: () => -travel() },
      {
        y: () => travel(),
        ease: "none",
        scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true, onRefreshInit: fit },
      },
    );
  });
}

function driftingElements(root: HTMLElement) {
  all(root, "[data-parallax]").forEach((el) => {
    gsap.to(el, {
      y: -Math.abs(1 - num(el.dataset.parallax, 1.04)) * 800,
      ease: "none",
      scrollTrigger: { trigger: el, start: "top 70%", end: "bottom top", scrub: true },
    });
  });
  all(root, "[data-rise]").forEach((el) => {
    gsap.fromTo(
      el,
      { yPercent: 45 },
      { yPercent: 0, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom bottom", scrub: true } },
    );
  });
}

function breathingText(el: HTMLElement) {
  SplitText.create(el, {
    type: "lines",
    autoSplit: true,
    onSplit(self) {
      gsap.set(el, { visibility: "visible" });
      return gsap.fromTo(
        self.lines,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 1.3, ease: BREATH, stagger: 0.16, delay: num(el.dataset.delay, 0) },
      );
    },
  });
}

function countUp(el: HTMLElement) {
  gsap.set(el, { visibility: "visible" });
  const match = (el.textContent ?? "").match(/^(\d[\d,]*\.?\d*)(.*)$/);
  if (!match) return;
  const [text, raw, suffix] = match;
  const target = parseFloat(raw.replace(/,/g, ""));
  const decimals = raw.split(".")[1]?.length ?? 0;
  const state = { v: target * 0.6 };
  gsap.to(state, {
    v: target,
    duration: 2.4,
    ease: "sine.out",
    onUpdate: () => {
      el.textContent = state.v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
    },
    onComplete: () => {
      el.textContent = text;
    },
  });
}

const settle = (targets: HTMLElement | HTMLElement[], delay = 0, stagger = 0) =>
  gsap.fromTo(targets, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 1.2, ease: BREATH, delay, stagger, clearProps: "transform" });

/** Each effect plays once, when its element first comes into view. */
function playOnEnter(root: HTMLElement, ctx: gsap.Context) {
  const effects: Array<[string, (el: HTMLElement) => void]> = [
    ["[data-breathe]", breathingText],
    ["[data-reveal]", (el) => settle(el, num(el.dataset.delay, 0))],
    ["[data-stagger]", (el) => settle(Array.from(el.children) as HTMLElement[], 0, num(el.dataset.stagger, 0.14))],
    ["[data-count]", countUp],
    ["[data-line]", (el) => gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, transformOrigin: "left center", duration: 1.8, ease: "sine.inOut" })],
  ];
  const plays = new Map<Element, Array<(el: HTMLElement) => void>>();
  effects.forEach(([selector, play]) => all(root, selector).forEach((el) => plays.set(el, [...(plays.get(el) ?? []), play])));

  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        // Anything already scrolled past is shown too, so nothing stays hidden after a jump.
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
        observer.unobserve(entry.target);
        ctx.add(() => plays.get(entry.target)?.forEach((play) => play(entry.target as HTMLElement)));
      }),
    { rootMargin: "0px 0px -8% 0px" },
  );
  plays.forEach((_, el) => observer.observe(el));
  return observer;
}

/** Wires every data-attribute effect inside `root`. Runs again when `key` changes (route). */
export function useScrollFx(rootRef: RefObject<HTMLElement | null>, key: string) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    let ctx: gsap.Context | undefined;
    let observer: IntersectionObserver | undefined;
    let cancelled = false;
    let timer = 0;

    // Page height changes when images load or an accordion opens.
    const resize = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    });

    // Splitting text into lines needs the real font metrics.
    document.fonts.ready.then(() => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        parallaxImages(root);
        driftingElements(root);
      }, root);
      observer = playOnEnter(root, ctx);
      resize.observe(root);
    });

    return () => {
      cancelled = true;
      clearTimeout(timer);
      resize.disconnect();
      observer?.disconnect();
      ctx?.revert();
    };
  }, [rootRef, key]);
}
