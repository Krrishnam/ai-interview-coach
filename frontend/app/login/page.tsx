"use client";

import { useState } from "react";
import { loginUser } from "@/lib/auth";
import { useRouter } from "next/navigation";
import { AppShell, Card, GradientButton, OutlineButton, TextField } from "@/components/shell";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);

      console.log("Login clicked");

      const data = await loginUser({ email, password });

      console.log("LOGIN RESPONSE:", data);

      localStorage.setItem("token", data.token); // ✅ store JWT
      router.push("/dashboard"); // ✅ redirect

      } catch (err: unknown) {
        if (err instanceof Error) {
          alert(err.message);
        } else {
          alert("Login failed");
        }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell
      eyebrow="Account access"
      title="Welcome back."
      description="Log in to resume your interview history, start a new session, and keep your practice loop moving."
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_0.95fr] lg:items-center">
        <Card className="p-8 sm:p-10">
          <div className="mb-8">
            <p className="mono text-[10px] uppercase tracking-[0.35em] text-cyan-200/70">Login</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Get back to your sessions</h2>
            <p className="mt-3 text-sm leading-7 text-white/62">Use the same account to continue interviews and view your progress.</p>
          </div>

          <div className="space-y-5">
            <TextField label="Email address" type="email" value={email} onChange={setEmail} placeholder="you@example.com" autoComplete="email" />
            <TextField label="Password" type="password" value={password} onChange={setPassword} placeholder="Your password" autoComplete="current-password" />

            <div className="flex flex-wrap gap-3 pt-2">
              <GradientButton onClick={handleLogin} disabled={loading} className="flex-1 min-w-[180px]">
                {loading ? "Logging in..." : "Login"}
              </GradientButton>
              <OutlineButton href="/register" className="flex-1 min-w-[180px] text-center">
                Create account
              </OutlineButton>
            </div>
          </div>
        </Card>

        <div className="space-y-5">
          <Card className="p-6">
            <p className="mono text-[10px] uppercase tracking-[0.35em] text-cyan-200/70">What you can do</p>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">Pick a role and start a mock interview</li>
              <li className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">Get score and feedback after every answer</li>
              <li className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">Review your saved interview history</li>
            </ul>
          </Card>

          <Card className="p-6 bg-[linear-gradient(160deg,rgba(56,189,248,0.16),rgba(15,23,42,0.92))]">
            <p className="text-sm font-medium text-white">A better practice loop</p>
            <p className="mt-3 text-sm leading-7 text-white/68">The interface is now built around focused panels, stronger contrast, and clearer action hierarchy so the interview flow feels intentional rather than generic.</p>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}