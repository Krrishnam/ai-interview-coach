import Link from "next/link";

export default function Footer() {
	return (
		<footer className="border-t border-white/10 bg-black/25 backdrop-blur-xl">
			<div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 text-sm text-white/58 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
				<p>AI Interview Coach · Built for deliberate practice.</p>
				<div className="flex flex-wrap gap-4">
					<Link href="/dashboard" className="transition hover:text-white">
						Dashboard
					</Link>
					<Link href="/login" className="transition hover:text-white">
						Login
					</Link>
					<Link href="/register" className="transition hover:text-white">
						Register
					</Link>
				</div>
			</div>
		</footer>
	);
}
