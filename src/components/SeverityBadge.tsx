type Severity = 'FATAL' | 'DEFICIENCY' | 'SIGNIFICANT WEAKNESS' | 'WEAKNESS'

const styles: Record<Severity, string> = {
  FATAL: 'bg-red-700 text-white',
  DEFICIENCY: 'bg-red-100 text-red-800 border border-red-300',
  'SIGNIFICANT WEAKNESS': 'bg-amber-100 text-amber-900 border border-amber-300',
  WEAKNESS: 'bg-stone-100 text-stone-700 border border-stone-300',
}

export default function SeverityBadge({ severity }: { severity: Severity }) {
  return (
    <span
      className={`inline-block px-2 py-0.5 text-[11px] font-mono font-semibold tracking-wider rounded-sm ${styles[severity]}`}
    >
      {severity}
    </span>
  )
}

export type { Severity }
