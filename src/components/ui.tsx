import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Button({
  href,
  variant = "primary",
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: string;
  variant?: "primary" | "secondary" | "ghost" | "gold" | "danger";
  children: ReactNode;
}) {
  const styles = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-200 ease-out active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-60 sm:px-5 sm:py-2.5 sm:text-sm",
    variant === "primary" && "bg-teal text-white hover:bg-emerald",
    variant === "secondary" &&
      "border border-white/30 bg-transparent text-white hover:bg-white/10",
    variant === "ghost" &&
      "border border-emerald/15 bg-white text-emerald hover:border-teal/40 hover:text-teal",
    variant === "gold" && "bg-gold text-forest hover:bg-[#b99758]",
    variant === "danger" && "bg-red-800 text-white hover:bg-red-900",
    className,
  );
  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }
  return (
    <button className={styles} {...props}>
      {children}
    </button>
  );
}

export function Badge({
  children,
  tone = "emerald",
}: {
  children: ReactNode;
  tone?: "emerald" | "gold" | "ivory" | "rx" | "muted";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-wide",
        tone === "emerald" && "bg-emerald/10 text-emerald",
        tone === "gold" && "bg-gold/20 text-forest",
        tone === "ivory" && "bg-ivory text-mute",
        tone === "rx" && "bg-[#7a1f1f]/10 text-[#7a1f1f]",
        tone === "muted" && "bg-black/5 text-mute",
      )}
    >
      {children}
    </span>
  );
}

export function Field({
  label,
  name,
  type = "text",
  required,
  error,
  placeholder,
  defaultValue,
  maxLength,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  error?: string;
  placeholder?: string;
  defaultValue?: string;
  maxLength?: number;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm text-ink">
        {label}
        {required ? <span className="text-teal"> *</span> : null}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue}
        maxLength={maxLength}
        className="w-full rounded-xl border border-ink/10 bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition-shadow placeholder:text-mute/70 focus:border-teal/40 focus:shadow-[0_0_0_4px_rgba(8,127,112,0.12)]"
      />
      {error ? <p className="mt-1 text-xs text-red-800">{error}</p> : null}
    </label>
  );
}

export function TextArea({
  label,
  name,
  required,
  error,
  placeholder,
  rows = 4,
}: {
  label: string;
  name: string;
  required?: boolean;
  error?: string;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm text-ink">
        {label}
        {required ? <span className="text-teal"> *</span> : null}
      </span>
      <textarea
        name={name}
        required={required}
        placeholder={placeholder}
        rows={rows}
        className="w-full rounded-xl border border-ink/10 bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition-shadow placeholder:text-mute/70 focus:border-teal/40 focus:shadow-[0_0_0_4px_rgba(8,127,112,0.12)]"
      />
      {error ? <p className="mt-1 text-xs text-red-800">{error}</p> : null}
    </label>
  );
}

export function SelectField({
  label,
  name,
  options,
  required,
  defaultValue,
  placeholder,
}: {
  label: string;
  name: string;
  options: { value: string; label: string }[];
  required?: boolean;
  defaultValue?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm text-ink">
        {label}
        {required ? <span className="text-teal"> *</span> : null}
      </span>
      <select
        name={name}
        required={required}
        defaultValue={defaultValue ?? ""}
        className="w-full rounded-xl border border-ink/10 bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-teal/40"
      >
        {placeholder ? (
          <option value="" disabled>
            {placeholder}
          </option>
        ) : null}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow ? (
          <p className="mb-1.5 text-[10px] uppercase tracking-[0.22em] text-gold">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="font-serif text-[1.65rem] leading-tight text-emerald sm:text-[1.9rem] lg:text-[2.1rem]">
          {title}
        </h2>
        {description ? (
          <p className="mt-1.5 max-w-xl text-[13px] leading-6 text-mute">{description}</p>
        ) : null}
      </div>
      {action}
    </div>
  );
}

export function Notice({
  children,
  tone = "ivory",
}: {
  children: ReactNode;
  tone?: "ivory" | "gold" | "rx";
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border px-4 py-3 text-sm leading-6",
        tone === "ivory" && "border-ink/10 bg-ivory text-mute",
        tone === "gold" && "border-gold/30 bg-gold/10 text-forest",
        tone === "rx" && "border-[#7a1f1f]/20 bg-[#7a1f1f]/5 text-[#5c1717]",
      )}
    >
      {children}
    </div>
  );
}
