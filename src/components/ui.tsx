import type { ComponentType, ReactNode, SVGProps } from "react";
import { Link } from "react-router-dom";
import { focusStyle, image, type ImageName } from "../data/images";
import { ArrowUpRightOutline18, CheckOutline18, StarGlyph18 } from "./icons";

export type Icon = ComponentType<SVGProps<SVGSVGElement>>;

const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(" ");
export { cx };

/** Internal routes use the router; tel: and mailto: stay plain links. */
export function SmartLink({ to, children, ...rest }: { to: string; children: ReactNode; className?: string; "aria-label"?: string }) {
  return to.startsWith("/") ? (
    <Link to={to} {...rest}>
      {children}
    </Link>
  ) : (
    <a href={to} {...rest}>
      {children}
    </a>
  );
}

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <ArrowUpRightOutline18
      aria-hidden
      className={cx("size-5 shrink-0 p-[2.5px] transition-transform duration-700 ease-breath group-hover:translate-x-0.5 group-hover:-translate-y-0.5", className)}
    />
  );
}

const buttonTones = {
  primary: "bg-green text-white hover:bg-green-deep",
  secondary: "bg-sand text-ink hover:bg-line",
  light: "bg-white text-ink hover:bg-cream",
};

const buttonBase =
  "group inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-center font-semibold transition-colors duration-500 ease-breath";

type ButtonLook = { tone?: keyof typeof buttonTones; arrow?: boolean; className?: string; children: ReactNode };

export function ButtonLink({ to, tone = "primary", arrow = true, className, children }: ButtonLook & { to: string }) {
  return (
    <SmartLink to={to} className={cx(buttonBase, buttonTones[tone], className)}>
      {children}
      {arrow && <ArrowIcon />}
    </SmartLink>
  );
}

export function Button({ tone = "primary", arrow = true, className, children, ...rest }: ButtonLook & { type?: "button" | "submit"; onClick?: () => void; disabled?: boolean }) {
  return (
    <button type="button" className={cx(buttonBase, buttonTones[tone], "disabled:opacity-50", className)} {...rest}>
      {children}
      {arrow && <ArrowIcon />}
    </button>
  );
}

export function TextLink({ to, children, className }: { to: string; children: ReactNode; className?: string }) {
  return (
    <SmartLink to={to} className={cx("group inline-flex min-h-6 items-center gap-2 font-semibold text-green", className)}>
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-700 ease-breath group-hover:bg-[length:100%_1px]">{children}</span>
      <ArrowIcon />
    </SmartLink>
  );
}

const roundTones = {
  green: "bg-green text-white hover:bg-green-deep",
  sand: "bg-sand text-ink hover:bg-line",
  white: "bg-white text-ink hover:bg-cream",
  mint: "bg-mint text-green hover:bg-white",
};

export function RoundButton({ icon: Glyph, label, tone, ...rest }: { icon: Icon; label: string; tone: keyof typeof roundTones; onClick: () => void; disabled?: boolean }) {
  return (
    <button type="button" aria-label={label} className={cx("grid size-13 shrink-0 place-items-center rounded-full transition-colors duration-500 ease-breath", roundTones[tone])} {...rest}>
      <Glyph aria-hidden className="size-5 p-[2px]" />
    </button>
  );
}

/** "[ 02 ]  Services" on the home page, plain label on inner pages */
export function Eyebrow({ index, children, className }: { index?: string; children: ReactNode; className?: string }) {
  return (
    <p className={cx("t-label whitespace-pre-wrap text-green", className)}>
      {index && `[ ${index} ]  `}
      {children}
    </p>
  );
}

export function Tag({ tone = "mint", className, children }: { tone?: "mint" | "sand"; className?: string; children: ReactNode }) {
  return (
    <span className={cx("t-small inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1.5 font-medium", tone === "mint" ? "bg-mint text-green" : "bg-sand text-muted", className)}>
      {children}
    </span>
  );
}

export function Stars({ size, className }: { size: 14 | 16; className?: string }) {
  return (
    <span role="img" aria-label="Five out of five stars" className={cx("flex gap-0.5", className)}>
      {Array.from({ length: 5 }, (_, i) => (
        <StarGlyph18 key={i} aria-hidden width={size} height={size} />
      ))}
    </span>
  );
}

export function CheckLine({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cx("t-small flex items-start gap-2 font-medium", className)}>
      <CheckOutline18 aria-hidden className="size-5 shrink-0 p-px text-green" />
      {children}
    </span>
  );
}

export function Divider({ className, animate = true }: { className?: string; animate?: boolean }) {
  return <span aria-hidden data-line={animate ? "" : undefined} className={cx("block h-0.5 w-full bg-line", className)} />;
}

type PhotoProps = {
  name: ImageName;
  alt: string;
  /** Rendered width, so the browser downloads the right file */
  sizes: string;
  /** Speed from the Figma layer name, e.g. 0.9 */
  parallax?: number;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
};

/** Rounded frame with a covering photo inside. */
export function Photo({ name, alt, sizes, parallax, priority, className, imgClassName }: PhotoProps) {
  return (
    <div data-parallax-img={parallax} className={cx("relative overflow-hidden bg-sand", className)}>
      <img
        {...image(name)}
        style={focusStyle(name)}
        alt={alt}
        sizes={sizes}
        loading={priority ? undefined : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding={priority ? undefined : "async"}
        className={cx("absolute inset-x-0 top-0 h-full w-full object-cover", imgClassName)}
      />
    </div>
  );
}

const sectionTones = { cream: "", white: "bg-white", sand: "bg-sand" };

export function Section({ tone = "cream", label, className, children }: { tone?: keyof typeof sectionTones; label?: string; className?: string; children: ReactNode }) {
  return (
    <section aria-label={label} className={cx("section-y", sectionTones[tone], className)}>
      <div className="wrap">{children}</div>
    </section>
  );
}

/** Heading with the serif accent from the design. */
export function Heading({ eyebrow, title, accent, text, className }: { eyebrow?: string; title: string; accent?: string; text?: string; className?: string }) {
  return (
    <div className={cx("grid content-start gap-5 lg:max-w-[680px]", className)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 data-breathe className="t-h2 text-balance">
        {title} {accent && <em>{accent}</em>}
      </h2>
      {text && <p className="t-body max-w-[560px]">{text}</p>}
    </div>
  );
}

export function CheckList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cx("grid gap-3.5", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-muted">
          <CheckOutline18 aria-hidden className="mt-0.5 size-5 shrink-0 p-px text-green" />
          {item}
        </li>
      ))}
    </ul>
  );
}
