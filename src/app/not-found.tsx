import Link from 'next/link';
import { CloverMark } from '@/components/decorative/CloverMark';
import { SleepyCatMascot } from '@/components/decorative/SleepyCatMascot';

export default function NotFoundPage() {
  return <section className="mx-auto max-w-2xl rounded-3xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-8 text-center shadow-editorial sm:p-12"><div className="flex items-center justify-center gap-2"><CloverMark className="h-8 w-8"/><span className="font-mono text-sm font-semibold text-lavender-700">404 · Sendero no encontrado</span></div><div className="mt-5 flex justify-center"><SleepyCatMascot className="h-20 w-28"/></div><h1 className="mt-5 font-serif text-3xl font-bold">Este rincón del jardín no existe</h1><p className="mx-auto mt-3 max-w-md text-sm text-[var(--text-secondary)]">Puede que el enlace haya cambiado o esté incompleto.</p><div className="mt-6 flex justify-center gap-3"><Link href="/" className="rounded-full bg-forest-800 px-5 py-2.5 text-sm font-semibold text-white dark:bg-sage-400 dark:text-forest-950">Volver al inicio</Link><Link href="/article" className="rounded-full border border-[var(--border-soft)] px-5 py-2.5 text-sm">Ver artículos</Link></div></section>;
}
