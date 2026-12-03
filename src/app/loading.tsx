export default function Loading() {
  return <div role="status" aria-label="Cargando contenido" className="animate-pulse space-y-6"><div className="h-56 rounded-3xl border border-[var(--border-soft)] bg-lavender-100/70 dark:bg-lavender-900/25"/><div className="grid gap-5 md:grid-cols-3">{[1,2,3].map((item) => <div key={item} className="h-64 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)]"/>)}</div></div>;
}
