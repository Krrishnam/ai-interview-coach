"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AppShell, Card, GradientButton, OutlineButton, TextField } from "@/components/shell";

export default function Register() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    try {
      setLoading(true);

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/register`,{
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      const data = await res.json();
      console.log("REGISTER RESPONSE:", data);

      if (res.ok) {
        localStorage.setItem("token", data.token); // ✅ STORE TOKEN
        router.push("/dashboard"); // ✅ GO TO DASHBOARD
      } else {
        alert(data.error || "Register failed");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell
      eyebrow="Create account"
      title="Build your interview workspace."
      description="Create a profile, save your history, and use every session to measure progress more clearly."
    >
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1fr] lg:items-center">
        <div className="space-y-5">
          <Card className="p-6 bg-[linear-gradient(160deg,rgba(56,189,248,0.18),rgba(15,23,42,0.92))]">
            <p className="mono text-[10px] uppercase tracking-[0.35em] text-cyan-200/70">Why create an account</p>
            <p className="mt-3 text-2xl font-semibold text-white">Keep a single record of your practice sessions.</p>
            <p className="mt-3 text-sm leading-7 text-white/68">Registration unlocks history, repeat sessions, and a cleaner review loop after each answer.</p>
          </Card>

          <Card className="p-6">
            <p className="text-sm font-medium text-white">Built for momentum</p>
            <div className="mt-4 space-y-3 text-sm text-white/70">
              <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">Fast signup with a clear path back to practice</div>
              <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">Immediate access to the dashboard after registering</div>
              <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">A design that keeps the UI focused on the task</div>
            </div>
          </Card>
        </div>

        <Card className="p-8 sm:p-10">
          <div className="mb-8">
            <p className="mono text-[10px] uppercase tracking-[0.35em] text-cyan-200/70">Register</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Create your account</h2>
            <p className="mt-3 text-sm leading-7 text-white/62">Use your name, email, and a strong password to start the coaching flow.</p>
          </div>

          <div className="space-y-5">
            <TextField label="Full name" value={name} onChange={setName} placeholder="Your name" autoComplete="name" />
            <TextField label="Email address" type="email" value={email} onChange={setEmail} placeholder="you@example.com" autoComplete="email" />
            <TextField label="Password" type="password" value={password} onChange={setPassword} placeholder="At least 8 characters" autoComplete="new-password" />

            <div className="flex flex-wrap gap-3 pt-2">
              <GradientButton onClick={handleRegister} disabled={loading} className="flex-1 min-w-[180px]">
                {loading ? "Creating..." : "Create account"}
              </GradientButton>
              <OutlineButton href="/login" className="flex-1 min-w-[180px] text-center">
                I already have an account
              </OutlineButton>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}