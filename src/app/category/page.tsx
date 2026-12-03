import type { Metadata } from 'next';
import Link from 'next/link';
import { getCategoriesWithCountsService } from '@/services/blog.service';

export const metadata: Metadata = { title: 'Categorías', description: 'Explora los temas de Clover Journal.' };

export default async function CategoriesPage() {
  const categories = await getCategoriesWithCountsService();
  return <div className="space-y-8"><header><p className="text-xs font-semibold uppercase tracking-widest text-lavender-700">Explorar</p><h1 className="mt-2 font-serif text-4xl font-bold">Categorías</h1><p className="mt-3 text-[var(--text-secondary)]">Cada categoría reúne notas y publicaciones sobre un tema.</p></header><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{categories.map((category) => <article key={category.id} className="rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-6 shadow-editorial"><p className="text-xs text-[var(--text-muted)]">{category.articleCount} publicación(es)</p><h2 className="mt-2 font-serif text-xl font-bold">{category.name}</h2><p className="mt-2 text-sm text-[var(--text-secondary)]">{category.description}</p><Link className="mt-5 inline-block text-sm font-semibold text-forest-800 dark:text-sage-300" href={`/category/${category.slug}`}>Explorar categoría →</Link></article>)}</div></div>;
}
