import type { Metadata } from 'next';
import Link from 'next/link';
import { SleepyCatMascot } from '@/components/decorative/SleepyCatMascot';
import { DEMO_AUTHOR } from '@/data/demo-articles';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = { title: 'Sobre mí', description: `Conoce a la autora de ${siteConfig.name}.` };

export default function AboutMePage() {
  return <section className="mx-auto max-w-4xl rounded-3xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-6 shadow-editorial sm:p-10"><div className="flex flex-col items-start justify-between gap-5 sm:flex-row"><div><p className="text-xs font-semibold uppercase tracking-widest text-sage-700">Bitácora personal</p><h1 className="mt-2 font-serif text-4xl font-bold">Hola, soy {DEMO_AUTHOR.name}</h1><p className="mt-3 text-sm text-lavender-700 dark:text-lavender-300">{DEMO_AUTHOR.role}</p></div><SleepyCatMascot className="h-20 w-28"/></div><div className="mt-8 space-y-4 leading-relaxed text-[var(--text-secondary)]"><p>{DEMO_AUTHOR.bio}</p><p><strong className="text-[var(--text-primary)]">Clover Journal</strong> es un espacio para documentar lo que voy aprendiendo sobre programación, desarrollo web, arquitectura de software y proyectos personales.</p><p>Quiero que estas notas sean claras, útiles y honestas: explicar lo que funcionó, lo que no y lo que todavía estoy aprendiendo.</p></div><Link href="/article" className="mt-8 inline-flex rounded-full bg-forest-800 px-5 py-2.5 text-sm font-semibold text-white dark:bg-sage-400 dark:text-forest-950">Leer artículos</Link></section>;
}
