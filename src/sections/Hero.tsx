export default function Hero() {
  return (
    <header className="relative border-b border-stone-200">
      {/* red margin line, like a marked-up document */}
      <div className="absolute inset-y-0 left-6 sm:left-12 w-px bg-red-300/70" aria-hidden />

      <nav className="max-w-5xl mx-auto px-6 sm:px-16 pt-6 flex items-center justify-between text-sm font-mono text-stone-500">
        <span className="tracking-wider">federal-proposal-editor</span>
        <div className="flex gap-5">
          <a href="#demo" className="hover:text-red-700 transition-colors">demo</a>
          <a href="#philosophy" className="hover:text-red-700 transition-colors">philosophy</a>
          <a
            href="https://github.com/raphaelmercado-coder/federal-proposal-editor"
            className="hover:text-red-700 transition-colors"
          >
            github ↗
          </a>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 sm:px-16 py-20 sm:py-28">
        <p className="font-mono text-red-700 text-sm tracking-widest mb-6">
          ▲ RED TEAM REVIEW — WEEKLY COMP #9: THE EDITOR
        </p>
        <h1 className="font-serif text-5xl sm:text-7xl leading-[1.05] text-stone-900 max-w-3xl">
          Proposals are <span className="italic">scored</span>,
          <br />
          not read.
        </h1>
        <p className="mt-8 text-lg sm:text-xl text-stone-600 max-w-2xl leading-relaxed">
          I built an AI editor that reviews federal contract proposals the way a
          government evaluator will — compliance gate, cited findings, predicted
          score — and{' '}
          <span className="text-stone-900 font-medium underline decoration-red-500 decoration-2 underline-offset-4">
            never rewrites a word
          </span>
          . It catches the mistakes junior proposal writers make.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#demo"
            className="px-6 py-3 bg-red-700 text-white font-medium rounded-sm hover:bg-red-800 transition-colors"
          >
            See the 14/14 demo
          </a>
          <a
            href="https://github.com/raphaelmercado-coder/federal-proposal-editor"
            className="px-6 py-3 border border-stone-300 text-stone-800 font-medium rounded-sm hover:border-stone-500 transition-colors"
          >
            View the repo
          </a>
        </div>

        {/* you paste / you get back */}
        <div className="mt-16 grid sm:grid-cols-2 gap-px bg-stone-200 border border-stone-200 rounded-sm overflow-hidden max-w-3xl">
          <div className="bg-white p-6">
            <p className="font-mono text-xs tracking-widest text-stone-400 mb-3">YOU PASTE</p>
            <ol className="space-y-2 text-stone-700">
              <li>1. The government's solicitation (RFP)</li>
              <li>2. Your draft proposal</li>
            </ol>
          </div>
          <div className="bg-white p-6">
            <p className="font-mono text-xs tracking-widest text-stone-400 mb-3">YOU GET BACK</p>
            <ul className="space-y-2 text-stone-700">
              <li><span className="text-red-700">✔</span> Compliance gate — pass/fail vs. the RFP's instructions</li>
              <li><span className="text-red-700">✔</span> Cited findings, ranked by risk</li>
              <li><span className="text-red-700">✔</span> Predicted score per factor</li>
              <li><span className="text-stone-400">✘</span> <span className="text-stone-500">Never rewrites — fixes stay yours</span></li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  )
}
