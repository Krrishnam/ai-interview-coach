"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getToken, logout } from "@/lib/auth";
import { AppShell, Card, GradientButton, Metric, OutlineButton, RolePill } from "@/components/shell";

const roles = [
  { id: 1, label: "Backend Developer" },
  { id: 2, label: "Full Stack Developer" },
  { id: 3, label: "AI/ML Engineer" },
];

type InterviewRow = {
  id: string;
  role_id: number;
  total_score: number;
  question_count: number;
  created_at: string;
};

export default function Dashboard() {
  const router = useRouter();
  const [roleId, setRoleId] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<InterviewRow[]>([]);

  useEffect(() => {
    const token = getToken();

    if (!token) {
      router.push("/login");
      return;
    }

    const loadHistory = async () => {
      try {
        const res = await fetch("http://localhost:8080/user/interviews", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          return;
        }
        const data = await res.json();
        setHistory(data ?? []);
      } catch (error) {
        console.error(error);
      }
    };

    loadHistory();
  }, [router]);

  const startInterview = async () => {
    try {
      if (!roleId) {
        alert("Please select a role first");
        return;
      }

      setLoading(true);

      const token = getToken();

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/interview/start`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`, // 🔐 IMPORTANT
        },
        body: JSON.stringify({
          role_id: Number(roleId),
        }),
      });

      const data = await res.json();
      console.log("START INTERVIEW:", data);

      router.push(`/interview?interviewId=${data.interview_id}`);
      //router.push(`/interview?interviewId=${data.id}`);

    } catch (err) {
      console.error(err);
      alert("Failed to start interview");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell
      eyebrow="Candidate dashboard"
      title="Choose a role, launch a session, and track the pattern of your progress."
      description="The dashboard is now built like a control room: one strong action to start, a clearer history view, and calmer visual hierarchy."
      actions={
        <>
          <OutlineButton href="/" className="text-center">
            Home
          </OutlineButton>
          <OutlineButton
            onClick={() => {
              logout();
              router.push("/login");
            }}
          >
            Logout
          </OutlineButton>
        </>
      }
    >
      <div className="grid gap-6 xl:grid-cols-[0.98fr_1.02fr]">
        <Card className="p-7 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="mono text-[10px] uppercase tracking-[0.35em] text-cyan-200/70">New session</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Start a role-specific interview</h2>
              <p className="mt-2 text-sm leading-7 text-white/62">Choose the track you want to practice and jump into the first question immediately.</p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:min-w-[240px]">
              <Metric label="Roles" value="3" hint="Ready to practice" />
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              {roles.map((role) => (
                <RolePill key={role.id} label={role.label} selected={roleId === String(role.id)} onClick={() => setRoleId(String(role.id))} />
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <GradientButton onClick={startInterview} disabled={loading} className="flex-1 min-w-[200px]">
                {loading ? "Starting interview..." : "Start mock interview"}
              </GradientButton>
              <OutlineButton href="/feedback" className="flex-1 min-w-[200px] text-center">
                View last result
              </OutlineButton>
            </div>
          </div>
        </Card>

        <Card className="p-7 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="mono text-[10px] uppercase tracking-[0.35em] text-cyan-200/70">Recent history</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Your previous sessions</h2>
            </div>
            <div className="hidden rounded-full border border-white/10 bg-black/20 px-4 py-2 text-sm text-white/65 sm:block">
              {history.length} session{history.length === 1 ? "" : "s"}
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {history.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-white/12 bg-black/15 p-6 text-sm text-white/60">
                No interviews yet. Start one to see your session history and scores here.
              </div>
            ) : (
              history.map((item) => (
                <div key={item.id} className="rounded-3xl border border-white/10 bg-black/20 p-5 transition hover:border-cyan-300/20 hover:bg-white/6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm font-medium text-white/90">Role {item.role_id}</p>
                      <p className="mt-1 text-xs text-white/48">{new Date(item.created_at).toLocaleString()}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm text-white/72 sm:min-w-[220px]">
                      <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                        <p className="mono text-[10px] uppercase tracking-[0.3em] text-cyan-200/65">Score</p>
                        <p className="mt-2 text-lg font-semibold text-white">{item.total_score}</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                        <p className="mono text-[10px] uppercase tracking-[0.3em] text-cyan-200/65">Questions</p>
                        <p className="mt-2 text-lg font-semibold text-white">{item.question_count}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}