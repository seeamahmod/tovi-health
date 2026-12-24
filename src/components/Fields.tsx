import { useId, type ReactNode } from "react";
import { ChevronDownOutline18 } from "./icons";
import { cx } from "./ui";

type Common = { label: string; value: string; onChange: (value: string) => void; hint?: string; error?: string; name: string };
type InputProps = Common & { type?: "text" | "email" | "tel" | "search"; autoComplete?: string };

function Shell({ id, label, hint, error, children }: { id: string; label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div className="grid content-start gap-2">
      <label htmlFor={id} className="t-small font-medium">
        {label}
      </label>
      {children}
      {(error || hint) && (
        <p id={`${id}-note`} className={cx("t-small", error ? "font-medium text-clay" : "text-muted")}>
          {error ?? hint}
        </p>
      )}
    </div>
  );
}

const aria = (id: string, { hint, error }: Pick<Common, "hint" | "error">) => ({ id, "aria-invalid": Boolean(error), "aria-describedby": hint || error ? `${id}-note` : undefined });

export function TextField({ label, value, onChange, hint, error, ...rest }: InputProps) {
  const id = useId();
  return (
    <Shell id={id} label={label} hint={hint} error={error}>
      <input {...rest} {...aria(id, { hint, error })} value={value} onChange={(e) => onChange(e.target.value)} className="input" />
    </Shell>
  );
}

export function TextArea({ label, value, onChange, hint, error, name }: Common) {
  const id = useId();
  return (
    <Shell id={id} label={label} hint={hint} error={error}>
      <textarea name={name} rows={5} {...aria(id, { hint, error })} value={value} onChange={(e) => onChange(e.target.value)} className="input" />
    </Shell>
  );
}

export function SelectField({ label, value, onChange, hint, error, name, options }: Common & { options: [value: string, text: string][] }) {
  const id = useId();
  return (
    <Shell id={id} label={label} hint={hint} error={error}>
      <span className="relative block">
        <select name={name} {...aria(id, { hint, error })} value={value} onChange={(e) => onChange(e.target.value)} className="input cursor-pointer appearance-none truncate pr-11">
          {options.map(([v, text]) => (
            <option key={v} value={v}>
              {text}
            </option>
          ))}
        </select>
        <ChevronDownOutline18 aria-hidden className="pointer-events-none absolute top-1/2 right-4 size-4.5 -translate-y-1/2" />
      </span>
    </Shell>
  );
}

/** Row of pills that filter a list. One is always active. */
export function FilterPills<T extends string>({ label, options, value, onChange }: { label: string; options: { value: T; label: string }[]; value: T; onChange: (value: T) => void }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className="t-small min-h-11 rounded-full bg-sand px-5 font-medium transition-colors duration-500 ease-breath hover:bg-mint aria-pressed:bg-green aria-pressed:text-white"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
