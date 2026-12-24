import { Link } from "react-router-dom";
import { PlusOutline18 } from "./icons";

export function Logo() {
  return (
    <Link to="/" aria-label="Tovi Health, home page" className="group flex min-h-11 items-center gap-2.5">
      <span className="grid size-8 place-items-center rounded-[10px] bg-green text-white">
        <PlusOutline18 aria-hidden className="size-5 transition-transform duration-1000 ease-breath group-hover:rotate-90" />
      </span>
      <span className="text-[22px] leading-7 font-semibold tracking-[-0.02em]">tovi health</span>
    </Link>
  );
}
