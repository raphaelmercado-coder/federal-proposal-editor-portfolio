const reasons = [
  {
    title: 'Boilerplate is detectable',
    body: 'Evaluators read hundreds of proposals. Recycled or AI-smooth text that doesn’t match how the company actually operates scores worse than rough text that’s real.',
  },
  {
    title: 'You must defend it in discussions',
    body: 'If the government opens discussions, you answer questions about your approach. You can’t defend text you didn’t think through.',
  },
  {
    title: 'The skill is the asset',
    body: 'A contractor who learns to close their own compliance gaps wins the next ten proposals — not just this one. A rewrite teaches nothing and hides the problem until the evaluator finds it.',
  },
]

export default function Philosophy() {
  return (
    <section id="philosophy" className="border-b border-stone-200">
      <div className="max-w-5xl mx-auto px-6 sm:px-16 py-20">
        <p className="font-mono text-red-700 text-sm tracking-widest mb-4">THE PHILOSOPHY</p>
        <h2 className="font-serif text-3xl sm:text-5xl text-stone-900 max-w-3xl leading-tight">
          Critique, <span className="italic text-red-700">don’t rewrite</span>.
        </h2>
        <p className="mt-6 text-stone-600 max-w-2xl leading-relaxed">
          Every “AI editor” rewrites. This one refuses — by design, enforced as
          Rule 0 with a scripted refusal. Federal evaluation punishes ghostwritten
          content in ways most writing doesn’t:
        </p>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <div key={r.title} className="border-t-2 border-stone-900 pt-5">
              <p className="font-mono text-sm text-red-700">0{i + 1}</p>
              <h3 className="mt-2 font-semibold text-stone-900">{r.title}</h3>
              <p className="mt-3 text-sm text-stone-600 leading-relaxed">{r.body}</p>
            </div>
          ))}
        </div>

        <blockquote className="mt-14 max-w-3xl border-l-4 border-red-600 pl-6 py-2">
          <p className="font-serif text-xl sm:text-2xl text-stone-800 italic leading-relaxed">
            “I don’t write proposals — I keep them from losing. Here’s the gap;
            you close it.”
          </p>
          <cite className="mt-3 block font-mono text-xs tracking-widest text-stone-500 not-italic">
            — RED, WHEN ASKED TO REWRITE (RULE 0)
          </cite>
        </blockquote>
      </div>
    </section>
  )
}
