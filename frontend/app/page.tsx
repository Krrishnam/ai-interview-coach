export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.16),_transparent_28%),radial-gradient(circle_at_bottom_left,_rgba(45,212,191,0.1),_transparent_30%),linear-gradient(180deg,#050816_0%,#07101f_55%,#050816_100%)] text-white">
      <div className="absolute inset-0 grid-pattern opacity-[0.32]" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-10 lg:py-6">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-[1.5rem] border border-white/10 bg-black/20 px-4 py-3 shadow-[0_18px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl sm:px-5 sm:py-4">
          <div className="max-w-xl">
            <p className="mono text-[10px] uppercase tracking-[0.38em] text-cyan-200/70">AI Interview Coach</p>
            <p className="mt-1 text-sm text-white/65">A sharper way to rehearse interviews</p>
          </div>
          <div className="flex gap-3">
            <a href="/login" className="rounded-full border border-white/12 bg-white/6 px-4 py-2 text-sm font-medium text-white/82 transition hover:border-cyan-300/35 hover:bg-white/10">
              Login
            </a>
            <a href="/register" className="rounded-full bg-[linear-gradient(135deg,#67e8f9_0%,#38bdf8_45%,#2563eb_100%)] px-4 py-2 text-sm font-semibold text-slate-950">
              Register
            </a>
          </div>
        </header>

        <section className="grid flex-1 gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="max-w-3xl pt-2 lg:pt-0">
            <p className="mono text-[10px] uppercase tracking-[0.45em] text-cyan-200/70">Practice. Score. Improve.</p>
            <h1 className="mt-4 max-w-2xl text-5xl font-semibold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
              Turn interview prep into a guided, repeatable system.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/66 sm:text-xl">
              Pick a role, answer realistic questions, get instant AI feedback, and track whether you are actually getting ready for the real thing.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a href="/dashboard" className="rounded-2xl border border-cyan-200/15 bg-[linear-gradient(135deg,#67e8f9_0%,#38bdf8_45%,#2563eb_100%)] px-6 py-3 font-semibold text-slate-950 shadow-[0_18px_40px_rgba(37,99,235,0.28)] transition hover:-translate-y-0.5 hover:brightness-110">
                Open dashboard
              </a>
              <a href="/login" className="rounded-2xl border border-white/12 bg-white/5 px-6 py-3 font-semibold text-white/85 transition hover:-translate-y-0.5 hover:border-cyan-300/35 hover:bg-white/10">
                Start with login
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-[rgba(8,12,26,0.72)] p-6 shadow-[0_28px_100px_rgba(0,0,0,0.34)] backdrop-blur-xl sm:p-8">
            <div className="rounded-3xl border border-cyan-300/15 bg-[rgba(110,231,255,0.08)] p-5">
              <p className="mono text-[10px] uppercase tracking-[0.35em] text-cyan-200/75">Why it works</p>
              <p className="mt-3 text-2xl font-semibold text-white">A tighter loop between answering and improving.</p>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:col-span-2">
                <p className="mono text-[10px] uppercase tracking-[0.35em] text-cyan-200/65">Role-focused questions</p>
                <p className="mt-2 text-sm text-white/66">Backend, full stack, and AI/ML tracks.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="mono text-[10px] uppercase tracking-[0.35em] text-cyan-200/65">Clear scoring</p>
                <p className="mt-2 text-sm text-white/66">Each answer gets feedback and a numeric score.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="mono text-[10px] uppercase tracking-[0.35em] text-cyan-200/65">Progress history</p>
                <p className="mt-2 text-sm text-white/66">Review previous sessions and compare performance.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
