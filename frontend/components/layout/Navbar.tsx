"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BrainCircuit,
  LayoutDashboard,
  Trophy,
  LogOut,
  Sparkles,
} from "lucide-react";

import { logout } from "@/lib/auth";

const links = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Interview",
    href: "/interview",
    icon: BrainCircuit,
  },
  {
    title: "Feedback",
    href: "/feedback",
    icon: Trophy,
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-xl">
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-300/10 text-cyan-100 shadow-[0_0_26px_rgba(56,189,248,.16)]">
            <Sparkles size={22} />
          </div>

          <div>
            <h1 className="text-lg font-semibold uppercase tracking-[0.28em] text-white/90">
              AI Interview Coach
            </h1>
            <p className="text-xs text-white/55">Practice with structure</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {links.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition duration-200 ${active ? "border-cyan-300/30 bg-cyan-300/12 text-white shadow-[0_0_0_1px_rgba(110,231,255,.08)]" : "border-transparent text-white/72 hover:border-white/10 hover:bg-white/6 hover:text-white"}`}
              >
                <Icon size={18} />
                {item.title}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-cyan-100/75 sm:block">
            Ready to practice
          </div>

          <button
            type="button"
            onClick={() => {
              logout();
              router.push("/login");
            }}
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-sm font-medium text-white/82 transition hover:-translate-y-0.5 hover:border-cyan-300/35 hover:bg-white/10"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
