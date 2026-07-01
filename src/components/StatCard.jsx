function StatCard({ label, value, tone = 'indigo' }) {
  const tones = {
    indigo: 'bg-indigo-50 text-indigo-700',
    amber: 'bg-amber-50 text-amber-700',
    emerald: 'bg-emerald-50 text-emerald-700',
    red: 'bg-red-50 text-red-700',
    sky: 'bg-sky-50 text-sky-700',
  }

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className={`inline-flex rounded-lg px-3 py-1 text-xs font-bold uppercase tracking-wide ${tones[tone]}`}>
        {label}
      </div>
      <p className="mt-5 text-4xl font-bold tracking-tight text-slate-950">{value}</p>
    </article>
  )
}

export default StatCard
