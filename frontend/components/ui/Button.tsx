import { ButtonHTMLAttributes, forwardRef } from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

type ButtonVariant =
  | "emerald"
  | "diamond"
  | "stone"
  | "nether"
  | "end"
  | "danger";

type ButtonSize =
  | "sm"
  | "md"
  | "lg";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

function cn(...classes: string[]) {
  return twMerge(clsx(classes));
}

const variantClasses: Record<ButtonVariant, string> = {
  emerald: `
    bg-gradient-to-b
    from-green-400
    to-green-700
    border-2
    border-green-300
    hover:from-green-300
    hover:to-green-600
    hover:scale-[1.03]
    active:scale-95
    shadow-[0_0_20px_rgba(34,197,94,0.45)]
  `,

  diamond: `
    bg-gradient-to-b
    from-cyan-300
    to-cyan-700
    border-2
    border-cyan-200
    hover:from-cyan-200
    hover:to-cyan-600
    hover:scale-[1.03]
    active:scale-95
    shadow-[0_0_20px_rgba(34,211,238,.45)]
  `,

  stone: `
    bg-gradient-to-b
    from-gray-500
    to-gray-700
    border-2
    border-gray-300
    hover:from-gray-400
    hover:to-gray-600
    hover:scale-[1.03]
    active:scale-95
  `,

  nether: `
    bg-gradient-to-b
    from-red-600
    to-red-900
    border-2
    border-red-500
    hover:from-red-500
    hover:to-red-800
    shadow-[0_0_20px_rgba(239,68,68,.45)]
    hover:scale-[1.03]
    active:scale-95
  `,

  end: `
    bg-gradient-to-b
    from-violet-500
    to-purple-800
    border-2
    border-violet-300
    hover:from-violet-400
    hover:to-purple-700
    shadow-[0_0_20px_rgba(139,92,246,.45)]
    hover:scale-[1.03]
    active:scale-95
  `,
  
  danger: `
    bg-gradient-to-b
    from-red-500
    to-red-700
    border-2
    border-red-300
    hover:brightness-110
    active:scale-95
  `,
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",

  md: "px-6 py-3 text-base",

  lg: "px-8 py-4 text-lg",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      variant = "emerald",
      size = "md",
      loading = false,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          `
          relative
          overflow-hidden
          rounded-xl
          font-bold
          uppercase
          tracking-wide
          text-white
          transition-all
          duration-200
          select-none
          disabled:opacity-60
          disabled:cursor-not-allowed
          before:absolute
          before:left-0
          before:top-0
          before:h-full
          before:w-full
          before:bg-white/10
          before:opacity-0
          hover:before:opacity-100
          `,
          variantClasses[variant],
          sizeClasses[size],
          className || ""
        )}
        {...props}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <span
              className="
              h-4
              w-4
              animate-spin
              rounded-full
              border-2
              border-white
              border-t-transparent
              "
            />
            Loading...
          </span>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;