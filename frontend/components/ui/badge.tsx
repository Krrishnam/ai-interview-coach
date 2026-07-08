import { HTMLAttributes } from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

type BadgeVariant = "default" | "success" | "warning" | "danger" | "info";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
	variant?: BadgeVariant;
}

function cn(...classes: string[]) {
	return twMerge(clsx(classes));
}

const variants: Record<BadgeVariant, string> = {
	default: "border-white/10 bg-white/6 text-white/78",
	success: "border-emerald-400/20 bg-emerald-400/12 text-emerald-200",
	warning: "border-amber-400/20 bg-amber-400/12 text-amber-100",
	danger: "border-rose-400/20 bg-rose-400/12 text-rose-100",
	info: "border-cyan-300/20 bg-cyan-300/12 text-cyan-100",
};

export default function Badge({ className, variant = "default", children, ...props }: BadgeProps) {
	return (
		<span
			className={cn(
				"inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-[0.2em]",
				variants[variant],
				className || ""
			)}
			{...props}
		>
			{children}
		</span>
	);
}
