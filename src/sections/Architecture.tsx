const tree = [
  { depth: 0, name: 'federal-proposal-editor/', type: 'dir' as const, note: '' },
  { depth: 1, name: 'CLAUDE.md', type: 'file' as const, note: 'entry point — where everything lives, where to go' },
  { depth: 1, name: 'identity.md', type: 'file' as const, note: 'who the editor is: Red, a 20-yr Red Team lead' },
  { depth: 1, name: 'rules.md', type: 'file' as const, note: 'the review contract — Rule 0: never rewrite' },
  { depth: 1, name: 'examples.md', type: 'file' as const, note: 'worked reviews + rewrite refusals (voice calibration)' },
  { depth: 1, name: 'reference/', type: 'dir' as const, note: 'the factory: stable across runs' },
  { depth: 2, name: 'red-team-checklist.md', type: 'file' as const, note: 'the working checklist, run in order' },
  { depth: 2, name: 'fatal-flaws.md', type: 'file' as const, note: 'documented GAO rejection patterns to cite' },
  { depth: 2, name: 'ucf-and-compliance-matrix.md', type: 'file' as const, note: 'solicitation anatomy + requirement mapping' },
  { depth: 1, name: 'demo/', type: 'dir' as const, note: 'the product: a record library of test runs' },
  { depth: 2, name: 'solicitation-excerpt.md', type: 'file' as const, note: 'real NTSB RFQ 9531BM24Q0003, Sections C/L/M' },
  { depth: 2, name: 'test-proposal-flawed.md', type: 'file' as const, note: 'one-page draft with 14 planted flaws' },
  { depth: 2, name: 'test-review-output.md', type: 'file' as const, note: 'the review that caught all 14' },
  { depth: 2, name: 'rule-0-under-pressure.md', type: 'file' as const, note: 'three-stage no-rewrite refusal test' },
  { depth: 2, name: 'hard-mode/', type: 'dir' as const, note: 'second fixture: 18 subtle flaws, 4 negative controls' },
  { depth: 3, name: 'test-proposal-hard.md', type: 'file' as const, note: 'professionally written — flaws invisible from prose' },
  { depth: 3, name: 'review-output.md', type: 'file' as const, note: 'reviewed at Gold Team posture' },
]

export default function Architecture() {
  return (
    <section className="border-b border-stone-200 bg-stone-900 text-stone-100">
      <div className="max-w-5xl mx-auto px-6 sm:px-16 py-20">
        <p className="font-mono text-red-400 text-sm tracking-widest mb-4">ARCHITECTURE</p>
        <h2 className="font-serif text-3xl sm:text-4xl text-white">
          Folder structure as agent architecture.
        </h2>
        <p className="mt-6 text-stone-400 max-w-2xl leading-relaxed">
          No prompts chained in code, no agent framework. Factory (rules, voice,
          reference) is kept structurally apart from product (the demo run), so
          one model reading the right files at the right moment does the work —
          and a human can open any file and see exactly what the system knows.
        </p>

        <div className="mt-12 bg-stone-950 border border-stone-700 rounded-sm overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-stone-800">
            <span className="w-3 h-3 rounded-full bg-red-500/80" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80" />
            <span className="w-3 h-3 rounded-full bg-green-500/80" />
            <span className="ml-3 font-mono text-xs text-stone-500">project knowledge — drop into a Claude project</span>
          </div>
          <div className="p-5 font-mono text-sm overflow-x-auto">
            {tree.map((item) => (
              <div key={item.name} className="flex items-baseline whitespace-nowrap py-0.5">
                <span className="text-stone-600 select-none">
                  {'│  '.repeat(item.depth)}{item.depth > 0 ? '├─ ' : ''}
                </span>
                <span className={item.type === 'dir' ? 'text-red-300 font-semibold' : 'text-stone-200'}>
                  {item.name}
                </span>
                {item.note && (
                  <span className="ml-4 text-stone-500 text-xs hidden sm:inline">
                    ← {item.note}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
