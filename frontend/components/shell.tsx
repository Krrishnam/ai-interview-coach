import Link from "next/link";
import type { ReactNode } from "react";

type ShellProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
};

export function AppShell({ eyebrow, title, description, actions, children }: ShellProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.15),_transparent_35%),radial-gradient(circle_at_bottom_left,_rgba(45,212,191,0.11),_transparent_28%),linear-gradient(180deg,#050816_0%,#07101f_45%,#050816_100%)] text-white">
      <div className="absolute inset-0 grid-pattern opacity-[0.35]" />
      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-10 lg:py-6">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-[1.5rem] border border-white/10 bg-black/20 px-4 py-3 shadow-[0_18px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl sm:px-5 sm:py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-300/30 bg-cyan-300/10 text-sm font-semibold text-cyan-100 shadow-lg shadow-cyan-900/20">
              AI
            </div>
            <div>
              <p className="mono text-[10px] uppercase tracking-[0.38em] text-cyan-200/70">Interview Coach</p>
              <p className="text-sm text-white/70">Practice with structure</p>
            </div>
          </Link>
        </header>

        <main className="flex-1 pb-10">
          <section className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              {eyebrow ? <p className="mono text-[10px] uppercase tracking-[0.45em] text-cyan-200/70">{eyebrow}</p> : null}
              <h1 className="mt-3 text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">{title}</h1>
              {description ? <p className="mt-4 max-w-2xl text-base leading-8 text-white/68 sm:text-lg">{description}</p> : null}
            </div>
            {actions ? <div className="flex shrink-0 flex-wrap gap-3">{actions}</div> : null}
          </section>

          {children}
        </main>
      </div>
    </div>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-[1.65rem] border border-white/10 bg-[rgba(8,12,26,0.72)] shadow-[0_24px_90px_rgba(0,0,0,0.32)] backdrop-blur-xl ${className}`}>
      {children}
    </div>
  );
}

export function Metric({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
      <p className="mono text-[10px] uppercase tracking-[0.35em] text-cyan-200/65">{label}</p>
      <p className="mt-3 text-3xl font-semibold text-white">{value}</p>
      {hint ? <p className="mt-2 text-sm text-white/55">{hint}</p> : null}
    </div>
  );
}

export function GradientButton({
  children,
  onClick,
  disabled,
  type = "button",
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
  className?: string;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`rounded-2xl border border-cyan-200/15 bg-[linear-gradient(135deg,#67e8f9_0%,#38bdf8_45%,#2563eb_100%)] px-5 py-3 font-semibold text-slate-950 shadow-[0_18px_40px_rgba(37,99,235,0.28)] transition duration-200 hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      {children}
    </button>
  );
}

export function OutlineButton({
  children,
  onClick,
  disabled,
  href,
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  href?: string;
  className?: string;
}) {
  const base = `rounded-2xl border border-white/12 bg-white/5 px-5 py-3 font-semibold text-white/85 transition hover:-translate-y-0.5 hover:border-cyan-300/35 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-60 ${className}`;

  if (href) {
    return (
      <Link href={href} className={base}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} disabled={disabled} className={base}>
      {children}
    </button>
  );
}

export function TextField({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  autoComplete,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <label className="block space-y-2">
      <span className="mono text-[10px] uppercase tracking-[0.35em] text-cyan-200/65">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white placeholder:text-white/28 outline-none transition focus:border-cyan-300/60 focus:bg-black/30"
      />
    </label>
  );
}

export function RolePill({ label, selected, onClick }: { label: string; selected?: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-2xl border px-4 py-3 text-left transition duration-200 ${selected ? "border-cyan-300/55 bg-cyan-300/14 text-white shadow-[0_0_0_1px_rgba(110,231,255,0.12)]" : "border-white/10 bg-white/5 text-white/78 hover:-translate-y-0.5 hover:border-cyan-300/30 hover:bg-white/8"}`}
    >
      <span className="block text-sm font-medium">{label}</span>
    </button>
  );
}