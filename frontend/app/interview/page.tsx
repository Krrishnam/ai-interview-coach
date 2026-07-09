"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getToken } from "@/lib/auth";
import { AppShell, Card, GradientButton, OutlineButton, Metric } from "@/components/shell";

function InterviewContent() {
  const router = useRouter();
  const params = useSearchParams();
  const interviewId = params.get("interviewId");

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [score, setScore] = useState<number | null>(null);
  const [ready, setReady] = useState<boolean | null>(null);
  const [loadingQuestion, setLoadingQuestion] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchQuestion = async () => {
      try {
        const token = getToken();

        if (!token || !interviewId) {
          router.push("/dashboard");
          return;
        }

        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/interview/question?interviewId=${interviewId}`, {
          method: "GET",
          headers: {
            "Authorization": `Bearer ${token}`,
          },
        });

        const data = await res.json();
        console.log("QUESTION:", data);

        setQuestion(data.question);

      } catch (err) {
        console.error(err);
      } finally {
        setLoadingQuestion(false);
      }
    };

    fetchQuestion();
  }, [interviewId, router]);

  const submitAnswer = async () => {
    try {
      setSubmitting(true);

      const token = getToken();

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
            interview_id: interviewId,
            question: question,
            answer: answer,
        }),
      });

      const data = await res.json();
      console.log("NEXT QUESTION:", data);

      setFeedback(data.feedback);
      setScore(data.score);
      setReady(data.ready ?? null);

      if (data.completed) {
        sessionStorage.setItem(
          "latestInterviewResult",
          JSON.stringify({
            interviewId,
            score: data.score,
            feedback: data.feedback,
            ready: data.ready,
            completed: true,
          })
        );

        router.push("/feedback");
        return;
      }

      setQuestion(data.question);
      setAnswer("");

    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppShell
      eyebrow="Live interview"
      title="Answer one question at a time."
      description="This screen now keeps the question, answer, and result feedback visually separated so the interview feels calmer and easier to follow."
      actions={
        <>
          <OutlineButton href="/dashboard">Dashboard</OutlineButton>
          <OutlineButton href="/feedback">Feedback</OutlineButton>
        </>
      }
    >
      <div className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <Card className="p-7 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="mono text-[10px] uppercase tracking-[0.35em] text-cyan-200/70">Session</p>
              <p className="mt-3 text-sm text-white/55">Interview ID: {interviewId}</p>
            </div>
            <Metric label="Status" value={loadingQuestion ? "Loading" : "Active"} hint={loadingQuestion ? "Fetching first question" : "Ready for response"} />
          </div>

          <div className="mt-8 space-y-6">
            {loadingQuestion ? (
              <p className="text-white/60">Loading first question...</p>
            ) : question ? (
              <>
                <div>
                  <p className="mono text-[10px] uppercase tracking-[0.35em] text-cyan-200/70">Question</p>
                  <div className="mt-3 rounded-[1.65rem] border border-white/10 bg-black/20 p-6 text-lg leading-8 text-white/92 sm:text-xl">
                    {question}
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="mono text-[10px] uppercase tracking-[0.35em] text-cyan-200/70">Your answer</p>
                  <textarea
                    className="min-h-52 w-full rounded-[1.65rem] border border-white/10 bg-white/5 p-5 text-white outline-none transition placeholder:text-white/28 focus:border-cyan-300/60 focus:bg-black/25"
                    placeholder="Type a structured response..."
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                  />
                </div>

                <div className="flex flex-wrap gap-3">
                  <GradientButton onClick={submitAnswer} disabled={submitting || !answer.trim()} className="flex-1 min-w-[220px]">
                    {submitting ? "Checking answer..." : "Submit answer"}
                  </GradientButton>
                  <OutlineButton onClick={() => setAnswer("")} className="flex-1 min-w-[220px] text-center">
                    Clear answer
                  </OutlineButton>
                </div>
              </>
            ) : (
              <div className="rounded-3xl border border-dashed border-white/12 bg-black/15 p-6 text-white/60">
                No question available for this session.
              </div>
            )}
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="p-7 sm:p-8">
            <p className="mono text-[10px] uppercase tracking-[0.35em] text-cyan-200/70">Outcome preview</p>
            <div className="mt-4 space-y-4">
              <Metric label="Score" value={score === null ? "-" : `${score}/10`} hint="Updated after each submission" />
              <Metric label="Readiness" value={ready === null ? "Unknown" : ready ? "Ready" : "Needs work"} hint="Derived from AI evaluation" />
            </div>
          </Card>

          <Card className="p-7 sm:p-8">
            <p className="mono text-[10px] uppercase tracking-[0.35em] text-cyan-200/70">AI feedback</p>
            <div className="mt-4 rounded-3xl border border-white/10 bg-black/20 p-5 text-sm leading-7 text-white/76">
              {feedback || "Your feedback will appear here after you submit an answer."}
            </div>
          </Card>

          <Card className="p-7 sm:p-8 bg-[linear-gradient(160deg,rgba(56,189,248,0.16),rgba(15,23,42,0.92))]">
            <p className="text-sm font-medium text-white">Tip</p>
            <p className="mt-3 text-sm leading-7 text-white/68">Use short paragraphs, mention tradeoffs, and keep your answer structured. The new layout is meant to help you focus on the response instead of the chrome.</p>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

export default function Interview() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#050816] text-white flex items-center justify-center">Loading...</div>}>
      <InterviewContent />
    </Suspense>
  );
}