"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AppShell, Card, GradientButton, OutlineButton, Metric } from "@/components/shell";

type Result = {
	interviewId: string;
	score: number;
	feedback: string;
	ready: boolean;
	completed: boolean;
};

export default function FeedbackPage() {
	const router = useRouter();
	const [result] = useState<Result | null>(() => {
		if (typeof window === "undefined") {
			return null;
		}

		const stored = sessionStorage.getItem("latestInterviewResult");
		return stored ? JSON.parse(stored) : null;
	});

	useEffect(() => {
		if (!result) {
			router.push("/dashboard");
		}
	}, [result, router]);

	if (!result) {
		return (
			<AppShell eyebrow="Interview result" title="Loading your feedback..." description="Pulling the final session summary from storage.">
				<div className="py-10 text-white/60">Loading feedback...</div>
			</AppShell>
		);
	}

	return (
		<AppShell
			eyebrow="Interview result"
			title="Your session is complete."
			description="The final view now presents score, readiness, and feedback with stronger visual hierarchy so the takeaway is easier to read."
			actions={<OutlineButton href="/dashboard">Dashboard</OutlineButton>}
		>
			<div className="grid gap-6 lg:grid-cols-[1fr_0.88fr]">
				<Card className="p-8 sm:p-10">
					<p className="mono text-[10px] uppercase tracking-[0.35em] text-cyan-200/70">Session summary</p>
					<h2 className="mt-3 text-3xl font-semibold text-white">Keep iterating from this result.</h2>

					<div className="mt-6 grid gap-4 sm:grid-cols-2">
						<Metric label="Score" value={`${result.score}/10`} hint="Overall interview performance" />
						<Metric label="Readiness" value={result.ready ? "Ready" : "Needs work"} hint="Based on the AI evaluation" />
					</div>

					<div className="mt-6 rounded-3xl border border-white/10 bg-black/20 p-5">
						<p className="mono text-[10px] uppercase tracking-[0.35em] text-cyan-200/70">AI feedback</p>
						<p className="mt-3 text-sm leading-7 text-white/76">{result.feedback}</p>
					</div>

					<div className="mt-6 flex flex-wrap gap-3">
						<GradientButton onClick={() => router.push("/dashboard")}>Back to dashboard</GradientButton>
						<OutlineButton onClick={() => router.push("/interview?interviewId=" + result.interviewId)}>Repeat interview</OutlineButton>
					</div>
				</Card>

				<div className="space-y-6">
					<Card className="p-6 bg-[linear-gradient(160deg,rgba(56,189,248,0.17),rgba(15,23,42,0.92))]">
						<p className="text-sm font-medium text-white">What to do next</p>
						<p className="mt-3 text-sm leading-7 text-white/68">Revisit weak answers, repeat the same role, and compare scores over time. This page is now structured like a result board rather than a dead end.</p>
					</Card>
					<Card className="p-6">
						<p className="mono text-[10px] uppercase tracking-[0.35em] text-cyan-200/70">Session ID</p>
						<p className="mt-3 break-all text-sm text-white/68">{result.interviewId}</p>
					</Card>
				</div>
			</div>
		</AppShell>
	);
}
