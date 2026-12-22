import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "go" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md";

export function buttonClass(variant: Variant = "primary", size: Size = "md", extra = "") {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full border font-medium whitespace-nowrap transition-colors disabled:cursor-not-allowed disabled:border-line disabled:bg-sunken disabled:text-muted";
  const sizes: Record<Size, string> = { sm: "h-9 px-4 text-sm", md: "h-11 px-6 text-[15px]" };
  const variants: Record<Variant, string> = {
    primary: "border-primary bg-primary text-on-primary hover:border-primary-hover hover:bg-primary-hover",
    go: "border-lime bg-lime text-[#121815] hover:border-[#a9ea4f] hover:bg-[#a9ea4f]",
    secondary: "border-line-strong bg-surface text-ink hover:bg-sunken",
    ghost: "border-transparent bg-transparent text-ink hover:bg-sunken",
    danger: "border-danger bg-transparent text-danger hover:bg-danger-soft",
  };
  return `${base} ${sizes[size]} ${variants[variant]} ${extra}`;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ComponentProps<"button"> & { variant?: Variant; size?: Size }) {
  return <button className={buttonClass(variant, size, className)} {...props} />;
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; size?: Size }) {
  return <Link className={buttonClass(variant, size, className)} {...props} />;
}

export const inputClass =
  "w-full rounded-xl border border-line-strong bg-surface px-4 py-2.5 text-base text-ink placeholder:text-muted focus:border-accent disabled:opacity-60";

export function Field({
  label,
  hint,
  error,
  htmlFor,
  children,
  aside,
}: {
  label: string;
  hint?: ReactNode;
  error?: string | null;
  htmlFor?: string;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={htmlFor} className="label">
          {label}
        </label>
        {aside}
      </div>
      {children}
      {hint && !error ? <p className="text-sm text-muted">{hint}</p> : null}
      {error ? <p className="text-sm text-danger">{error}</p> : null}
    </div>
  );
}

export function Panel({ className = "", ...props }: ComponentProps<"section">) {
  return <section className={`rounded-2xl border border-line bg-surface ${className}`} {...props} />;
}

export function Badge({ tone = "plain", children }: { tone?: "plain" | "accent" | "danger" | "ink"; children: ReactNode }) {
  const tones = {
    plain: "border-line text-muted",
    accent: "border-transparent bg-accent-soft text-accent",
    danger: "border-transparent bg-danger-soft text-danger",
    ink: "border-ink bg-ink text-on-ink",
  };
  return (
    <span className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function PageHeader({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <header className="mb-9">
      {eyebrow ? <p className="label mb-2">{eyebrow}</p> : null}
      <h1 className="font-display text-[2.125rem] leading-[1.05] text-balance text-ink sm:text-[3rem] sm:tracking-[-0.045em]">{title}</h1>
      {children ? <div className="mt-4 max-w-2xl text-base text-pretty text-ink-2">{children}</div> : null}
    </header>
  );
}

export function Notice({ tone = "plain", children }: { tone?: "plain" | "danger" | "accent"; children: ReactNode }) {
  const tones = {
    plain: "border-line bg-surface text-ink-2",
    danger: "border-danger/40 bg-danger-soft text-ink",
    accent: "border-transparent bg-accent-soft text-ink",
  };
  return <div className={`rounded-2xl border px-4 py-3 text-sm ${tones[tone]}`}>{children}</div>;
}
