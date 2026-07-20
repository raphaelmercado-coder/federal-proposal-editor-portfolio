export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="max-w-5xl mx-auto px-6 sm:px-16 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl text-white">
              Built for Weekly Comp #9: The Editor
            </h2>
            <p className="mt-3 text-stone-400 max-w-xl leading-relaxed text-sm">
              A folder of markdown that turns a Claude project into a veteran
              federal Red Team reviewer. MIT licensed.
            </p>
          </div>
          <a
            href="https://github.com/raphaelmercado-coder/federal-proposal-editor"
            className="shrink-0 px-6 py-3 bg-red-700 text-white font-medium rounded-sm hover:bg-red-600 transition-colors text-center"
          >
            View on GitHub ↗
          </a>
        </div>

        <div className="mt-12 pt-8 border-t border-stone-800 flex flex-col sm:flex-row justify-between gap-4 font-mono text-xs text-stone-500">
          <span>© 2026 RMercado</span>
          <span className="max-w-xl">
            Built on Shipley color-team methodology, OST / Lohfeld review
            criteria, the APMP Body of Knowledge, FAR 15.204 / 15.305, and GAO
            bid protest decisions.
          </span>
        </div>
      </div>
    </footer>
  )
}
