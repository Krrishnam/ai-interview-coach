"use client";

import { HTMLAttributes } from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

type CardVariant =
  | "overworld"
  | "nether"
  | "end"
  | "stone"
  | "glass";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
}

function cn(...classes: string[]) {
  return twMerge(clsx(classes));
}

const variants: Record<CardVariant, string> = {
  overworld: `
    bg-gradient-to-br
    from-green-950
    via-green-900
    to-emerald-950
    border-green-500/40
    shadow-[0_0_35px_rgba(34,197,94,.18)]
  `,

  nether: `
    bg-gradient-to-br
    from-red-950
    via-red-900
    to-zinc-950
    border-red-600/40
    shadow-[0_0_35px_rgba(239,68,68,.18)]
  `,

  end: `
    bg-gradient-to-br
    from-violet-950
    via-purple-950
    to-black
    border-violet-500/40
    shadow-[0_0_35px_rgba(168,85,247,.18)]
  `,

  stone: `
    bg-gradient-to-br
    from-zinc-700
    via-zinc-800
    to-zinc-900
    border-zinc-600
  `,

  glass: `
    bg-white/5
    backdrop-blur-xl
    border-white/10
  `,
};

export default function Card({
  children,
  className,
  variant = "glass",
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        `
        relative
        overflow-hidden
        rounded-2xl
        border
        p-6
        transition-all
        duration-300
        `,
        variants[variant],
        className || ""
      )}
      {...props}
    >
      {/* Glow */}
      <div
        className="
        pointer-events-none
        absolute
        inset-0
        opacity-10
        bg-gradient-to-tr
        from-white
        via-transparent
        to-transparent
        "
      />

      {children}
    </div>
  );
}