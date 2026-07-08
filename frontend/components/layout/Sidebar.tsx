"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
	LayoutDashboard,
	BrainCircuit,
	Trophy,
	LogOut,
	Sparkles,
} from "lucide-react";

import { logout } from "@/lib/auth";

const items = [
	{ label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
	{ label: "Interview", href: "/interview", icon: BrainCircuit },
	{ label: "Feedback", href: "/feedback", icon: Trophy },
];

type SidebarProps = {
	className?: string;
};

export default function Sidebar({ className = "" }: SidebarProps) {
	const pathname = usePathname();

	return (
		<aside className={`rounded-[1.75rem] border border-white/10 bg-[rgba(8,12,26,0.72)] p-5 backdrop-blur-xl ${className}`}>
			<div className="flex items-center gap-3 border-b border-white/8 pb-5">
				<div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-300/10 text-cyan-100">
					<Sparkles size={20} />
				</div>
				<div>
					<p className="text-xs uppercase tracking-[0.35em] text-cyan-200/70">AI Interview Coach</p>
					<p className="mt-1 text-sm text-white/58">Session navigation</p>
				</div>
			</div>

			<nav className="mt-5 space-y-2">
				{items.map((item) => {
					const Icon = item.icon;
					const active = pathname === item.href;

					return (
						<Link
							key={item.href}
							href={item.href}
							className={`flex items-center gap-3 rounded-2xl border px-4 py-3 transition duration-200 ${active ? "border-cyan-300/30 bg-cyan-300/12 text-white" : "border-white/10 bg-white/5 text-white/75 hover:border-cyan-300/25 hover:bg-white/8"}`}
						>
							<Icon size={18} />
							<span className="text-sm font-medium">{item.label}</span>
						</Link>
					);
				})}
			</nav>

			<button
				type="button"
				onClick={() => logout()}
				className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl border border-white/12 bg-white/5 px-4 py-3 text-sm font-medium text-white/82 transition hover:-translate-y-0.5 hover:border-cyan-300/35 hover:bg-white/10"
			>
				<LogOut size={16} />
				Logout
			</button>
		</aside>
	);
}
