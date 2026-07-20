const sections = [
  {
    key: 'L',
    name: 'Section L — The Instructions',
    body: 'How the proposal must be organized: volumes, page limits, fonts, required forms. Violate these and your proposal can be thrown out unread.',
    note: 'GAO upheld a rejection over the wrong font.',
  },
  {
    key: 'M',
    name: 'Section M — The Evaluation Criteria',
    body: 'The factors the government scores you on. By regulation (FAR 15.305), evaluators may score only against these — documenting strengths, weaknesses, and deficiencies.',
    note: 'If they can’t find it, they can’t score it.',
  },
  {
    key: 'C',
    name: 'Section C — The Statement of Work',
    body: 'What you actually have to do. Every "shall" and "must" here is a requirement your draft has to traceably answer.',
    note: 'One unanswered "shall" can end the competition.',
  },
]

export default function Problem() {
  return (
    <section className="border-b border-stone-200 bg-stone-50">
      <div className="max-w-5xl mx-auto px-6 sm:px-16 py-20">
        <p className="font-mono text-red-700 text-sm tracking-widest mb-4">THE PROBLEM</p>
        <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 max-w-2xl leading-tight">
          Evaluators don’t read proposals cover to cover. They build a checklist
          and hunt.
        </h2>
        <p className="mt-6 text-stone-600 max-w-2xl leading-relaxed">
          When the U.S. government buys something significant, it issues a
          solicitation with a standard structure. Three sections decide who wins —
          and a professional Red Team that simulates this review costs thousands.
          Small contractors usually skip it. That’s the gap this editor closes.
        </p>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {sections.map((s) => (
            <div key={s.key} className="bg-white border border-stone-200 rounded-sm p-6 relative">
              <span className="absolute -top-4 left-6 w-9 h-9 flex items-center justify-center bg-stone-900 text-white font-serif text-xl rounded-sm">
                {s.key}
              </span>
              <h3 className="mt-4 font-semibold text-stone-900">{s.name}</h3>
              <p className="mt-3 text-sm text-stone-600 leading-relaxed">{s.body}</p>
              <p className="mt-4 font-mono text-xs text-red-700 border-l-2 border-red-500 pl-3">
                {s.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
