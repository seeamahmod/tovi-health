import { useEffect, useRef } from "react";
import { Outlet, useLocation, useNavigationType } from "react-router-dom";
import { metaFor } from "../data/seo";
import { useLenis, useScrollFx } from "../lib/motion";
import { Footer } from "./Footer";
import { Header } from "./Header";

/** Top of the page on a new route, the old position on back and forward, the target on hash links. */
function useRouteChange(main: React.RefObject<HTMLElement | null>) {
  const { pathname, hash, key } = useLocation();
  const type = useNavigationType();
  const lenis = useLenis();
  const positions = useRef(new Map<string, number>());
  const first = useRef(true);

  useEffect(() => {
    const store = positions.current;
    const save = () => store.set(key, window.scrollY);
    window.addEventListener("scroll", save, { passive: true });
    return () => window.removeEventListener("scroll", save);
  }, [key]);

  useEffect(() => {
    const jump = (y: number) => (lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : window.scrollTo(0, y));
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) jump(target.getBoundingClientRect().top + window.scrollY - 112);
    } else if (!first.current) {
      jump(type === "POP" ? (positions.current.get(key) ?? 0) : 0);
    }
    if (!first.current && !hash) main.current?.focus({ preventScroll: true });
    document.title = metaFor(pathname).title;
    first.current = false;
    // Lenis starts after the first render; it must not trigger a second jump.
  }, [pathname, hash, key]);
}

export function Layout() {
  const root = useRef<HTMLDivElement>(null);
  const main = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  useRouteChange(main);
  useScrollFx(root, pathname);

  return (
    <div ref={root}>
      <a href="#main" className="fixed top-3 left-3 z-50 -translate-y-24 rounded-full bg-green px-5 py-3 font-semibold text-white focus:translate-y-0">
        Skip to content
      </a>
      <Header />
      <main ref={main} id="main" tabIndex={-1} key={pathname}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
