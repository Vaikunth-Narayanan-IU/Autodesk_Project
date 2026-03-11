export function HeroSection() {
  return (
    <header className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 p-8 text-white shadow-executive sm:p-12">
      <div className="absolute -right-20 -top-16 h-60 w-60 rounded-full bg-teal-300/20 blur-3xl" />
      <div className="absolute -bottom-20 left-1/3 h-52 w-52 rounded-full bg-cyan-300/10 blur-3xl" />

      <div className="relative z-10 space-y-6">
        <p className="inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/90">
          Strategy Prototype
        </p>
        <div className="max-w-4xl space-y-4">
          <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Design &amp; Make: Autodesk x LA28 Strategy Dashboard
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-100 sm:text-base">
            An executive-style strategy prototype exploring how Autodesk could activate its LA28 Olympics and
            Paralympic Games partnership to build brand relevance, deepen industry engagement, and unlock
            measurable opportunity across manufacturing segments.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href="#strategy-brief"
            className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
          >
            View Strategy Brief
          </a>
          <a
            href="#segment-insights"
            className="rounded-full border border-white/50 bg-transparent px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Explore Segment Insights
          </a>
        </div>
      </div>
    </header>
  );
}
