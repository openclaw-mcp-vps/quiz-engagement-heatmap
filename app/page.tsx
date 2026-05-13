export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Education Analytics
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          See exactly where students struggle in your quizzes
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Embed one script. Get visual heatmaps of time spent, wrong answers, and confusion hotspots — question by question.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start for $12/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">No credit card required to try. Cancel anytime.</p>

        {/* Heatmap mockup */}
        <div className="mt-14 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <p className="text-xs text-[#8b949e] mb-4 uppercase tracking-widest font-semibold">Quiz: Intro to Python — 8 Questions</p>
          <div className="space-y-3">
            {[
              { label: "Q1: Variables", pct: 12, color: "bg-green-600" },
              { label: "Q2: Data Types", pct: 28, color: "bg-yellow-500" },
              { label: "Q3: Loops", pct: 71, color: "bg-red-500" },
              { label: "Q4: Functions", pct: 55, color: "bg-orange-500" },
              { label: "Q5: Classes", pct: 83, color: "bg-red-600" },
            ].map((q) => (
              <div key={q.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#c9d1d9]">{q.label}</span>
                  <span className="text-[#8b949e]">{q.pct}% struggled</span>
                </div>
                <div className="h-3 bg-[#0d1117] rounded-full overflow-hidden">
                  <div className={`h-full ${q.color} rounded-full`} style={{ width: `${q.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$12</p>
          <p className="text-[#8b949e] text-sm mb-6">/month · billed monthly</p>
          <ul className="text-sm text-[#c9d1d9] space-y-2 mb-8 text-left">
            {[
              "Unlimited quizzes tracked",
              "Per-question heatmaps",
              "Time-on-question analytics",
              "Wrong answer frequency maps",
              "Embed script for any platform",
              "CSV data export",
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-center"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: "How does the tracking work?",
              a: "You embed a small JavaScript snippet into your quiz page. It automatically captures time spent per question, click patterns, and wrong answer submissions — no backend changes needed."
            },
            {
              q: "Which quiz platforms are supported?",
              a: "Any platform that lets you add custom HTML or JavaScript: Teachable, Thinkific, WordPress, custom-built quizzes, and more."
            },
            {
              q: "Can I cancel my subscription?",
              a: "Yes, cancel anytime from your billing portal. You keep access until the end of your billing period with no questions asked."
            }
          ].map(({ q, a }) => (
            <div key={q} className="border-b border-[#30363d] pb-6">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e] pb-10">
        © {new Date().getFullYear()} Quiz Engagement Heatmap. All rights reserved.
      </footer>
    </main>
  );
}
