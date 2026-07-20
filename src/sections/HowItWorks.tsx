const steps = [
  {
    n: '01',
    title: 'Two-input gate',
    body: 'The editor refuses to review a proposal "in general." Solicitation (Sections L, M, C) plus draft, or it stops and asks.',
  },
  {
    n: '02',
    title: 'Three-layer compliance gate',
    body: 'Section L structure and formatting, every "shall/must/will" requirement mapped to a response, administrative completeness. Fail here and the proposal may be rejected unread.',
  },
  {
    n: '03',
    title: 'Section M scorecard',
    body: 'Each evaluation factor is found in the draft, tested against the Strength standard — proof points, benefits before features, demonstrated understanding — and rated in the government’s own vocabulary.',
  },
  {
    n: '04',
    title: 'The review report',
    body: 'Findings ranked by severity — Fatal / Deficiency / Significant Weakness / Weakness — each quoting the draft, citing the solicitation, and stating what the evaluator will conclude. Then the Top Three fixes. Directions only, never the fix.',
  },
]

export default function HowItWorks() {
  return (
    <section className="border-b border-stone-200">
      <div className="max-w-5xl mx-auto px-6 sm:px-16 py-20">
        <p className="font-mono text-red-700 text-sm tracking-widest mb-4">HOW IT WORKS</p>
        <h2 className="font-serif text-3xl sm:text-4xl text-stone-900">
          A folder of markdown, not a framework.
        </h2>
        <p className="mt-6 text-stone-600 max-w-2xl leading-relaxed">
          The editor is a set of plain-text files dropped into a Claude project —
          no code, no orchestration. The structure does the work: an identity
          file, a rules contract, calibration examples, and reference material
          built from Shipley methodology, FAR 15.305, and GAO protest decisions.
        </p>

        <ol className="mt-12 space-y-0">
          {steps.map((s, i) => (
            <li key={s.n} className="relative flex gap-6 pb-10 last:pb-0">
              {i < steps.length - 1 && (
                <span className="absolute left-[26px] top-14 bottom-0 w-px bg-stone-200" aria-hidden />
              )}
              <span className="shrink-0 w-[52px] h-[52px] flex items-center justify-center border-2 border-red-700 text-red-700 font-mono font-semibold rounded-sm bg-white">
                {s.n}
              </span>
              <div className="pt-1">
                <h3 className="font-semibold text-stone-900 text-lg">{s.title}</h3>
                <p className="mt-2 text-stone-600 leading-relaxed max-w-2xl">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
