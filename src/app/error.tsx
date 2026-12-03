'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { if (process.env.NODE_ENV === 'development') console.error('[Clover Journal]', error); }, [error]);
  return <section className="mx-auto max-w-xl rounded-3xl border border-sakura-200 bg-[var(--bg-surface)] p-8 text-center shadow-editorial"><AlertTriangle className="mx-auto h-9 w-9 text-sakura-600"/><h1 className="mt-4 font-serif text-2xl font-bold">Algo salió mal</h1><p className="mt-2 text-sm text-[var(--text-secondary)]">No pudimos cargar esta vista. Puedes intentarlo de nuevo.</p><div className="mt-6 flex justify-center gap-3"><button onClick={reset} className="rounded-full bg-lavender-700 px-5 py-2.5 text-sm font-semibold text-white">Reintentar</button><Link href="/" className="rounded-full border border-[var(--border-soft)] px-5 py-2.5 text-sm">Inicio</Link></div></section>;
}
