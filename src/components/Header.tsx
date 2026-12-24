import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { clinics, mainPhone, tel } from "../data/locations";
import { mainNav, moreNav } from "../data/nav";
import { useLenis } from "../lib/motion";
import { MenuOutline18, PhoneOutline18, XmarkOutline18 } from "./icons";
import { Logo } from "./Logo";
import { ButtonLink, cx } from "./ui";

/** Rests on the page at the top, steps away while reading down and returns on the way up. */
function useHeaderState() {
  const [state, setState] = useState({ hidden: false, raised: false });
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6 && y > 8) return;
      setState({ hidden: y > last && y > 160, raised: y > 24 });
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return state;
}

export function Header() {
  const { hidden, raised } = useHeaderState();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header
        className={cx(
          "fixed inset-x-0 top-0 z-40 transition-[translate,background-color] duration-700 ease-breath focus-within:translate-y-0",
          hidden && !open && "-translate-y-full",
          raised ? "bg-cream/95" : "bg-transparent",
        )}
      >
        <div className={cx("wrap flex items-center justify-between transition-[padding] duration-700 ease-breath", raised ? "py-3" : "py-4 lg:py-6")}>
          <Logo />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-7 desk:gap-9">
              {mainNav.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} className="relative block py-2 font-medium after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-green after:transition-transform after:duration-700 after:ease-breath hover:after:scale-x-100 aria-[current=page]:text-green aria-[current=page]:after:scale-x-100">
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-3 lg:gap-6">
            <a href={tel(mainPhone)} aria-label={`Call ${mainPhone}`} className="hidden min-h-11 items-center gap-2 font-medium transition-colors duration-500 hover:text-green xl:flex">
              <PhoneOutline18 aria-hidden className="size-5 p-px" />
              {mainPhone}
            </a>
            <ButtonLink to="/book" className="max-sm:hidden">
              Book a visit
            </ButtonLink>
            <button type="button" aria-label="Open menu" aria-haspopup="dialog" onClick={() => setOpen(true)} className="grid size-12 place-items-center rounded-full bg-sand lg:hidden">
              <MenuOutline18 aria-hidden className="size-5" />
            </button>
          </div>
        </div>
      </header>
      {open && <MobileMenu close={() => setOpen(false)} />}
    </>
  );
}

function MobileMenu({ close }: { close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();

  // A modal <dialog> traps focus and closes on Escape by itself.
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const desktop = window.matchMedia("(width >= 1024px)");
    desktop.addEventListener("change", close);
    return () => {
      desktop.removeEventListener("change", close);
      document.documentElement.style.overflow = "";
      lenis?.start();
    };
  }, [lenis, close]);

  return (
    <dialog ref={ref} aria-label="Menu" onClose={close} data-lenis-prevent className="settle fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-cream text-ink">
      <div className="wrap flex min-h-full flex-col pt-4 pb-8" onClick={(e) => (e.target as HTMLElement).closest("a") && close()}>
        <div className="flex items-center justify-between">
          <Logo />
          <button type="button" aria-label="Close menu" onClick={close} className="grid size-12 place-items-center rounded-full bg-green text-white">
            <XmarkOutline18 aria-hidden className="size-5" />
          </button>
        </div>
        <nav aria-label="Mobile" className="mt-8 grid flex-1 content-start gap-8 sm:grid-cols-2">
          <ul>
            {mainNav.map((item) => (
              <li key={item.to} className="border-b-2 border-line">
                <NavLink to={item.to} className="block py-3.5 text-[32px] leading-10 tracking-[-0.03em] aria-[current=page]:font-serif aria-[current=page]:text-green aria-[current=page]:italic">
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <ul className="grid grid-cols-2 content-start gap-x-6 sm:grid-cols-1">
            {moreNav.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className="block py-2.5 font-medium text-muted aria-[current=page]:text-green">
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <ButtonLink to="/book">Book a visit</ButtonLink>
          <ButtonLink to={tel(mainPhone)} tone="secondary" arrow={false}>
            Call {mainPhone}
          </ButtonLink>
        </div>
        <p className="t-small mt-5 text-muted">{clinics.map((c) => c.area).join(" and ")}, Portland</p>
      </div>
    </dialog>
  );
}
