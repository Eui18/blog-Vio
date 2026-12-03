import type { Metadata } from 'next';
import Link from 'next/link';
import { ArticleCard } from '@/components/articles/ArticleCard';
import { getArticlesService, getCategoriesWithCountsService } from '@/services/blog.service';

export const metadata: Metadata = { title: 'Buscar', description: 'Busca publicaciones en Clover Journal.' };

interface Props { searchParams: Promise<{ q?: string; category?: string; page?: string }> }

export default async function SearchPage({ searchParams }: Props) {
  const params = await searchParams;
  const query = params.q?.trim() ?? '';
  const page = Math.max(1, Number(params.page) || 1);
  const [result, categories] = await Promise.all([getArticlesService({ search: query, category: params.category, page, limit: 9 }), getCategoriesWithCountsService()]);
  return <div className="space-y-8"><header className="rounded-3xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-6 shadow-editorial sm:p-8"><h1 className="font-serif text-3xl font-bold">Buscar en Clover Journal</h1><form action="/search" className="mt-5 flex gap-2"><input name="q" defaultValue={query} placeholder="Java, Kotlin, API, arquitectura..." className="min-w-0 flex-1 rounded-full border border-[var(--border-soft)] bg-transparent px-4 py-2 text-sm"/><button className="rounded-full bg-forest-800 px-5 py-2 text-sm font-semibold text-white dark:bg-sage-400 dark:text-forest-950">Buscar</button></form><div className="mt-4 flex flex-wrap gap-2"><Link href={query ? `/search?q=${encodeURIComponent(query)}` : '/search'} className="rounded-full border border-[var(--border-soft)] px-3 py-1.5 text-xs">Todas</Link>{categories.map((category) => <Link key={category.id} href={`/search?${new URLSearchParams({ ...(query ? { q: query } : {}), category: category.slug })}`} className="rounded-full border border-[var(--border-soft)] px-3 py-1.5 text-xs">{category.name}</Link>)}</div></header><p className="text-sm text-[var(--text-secondary)]">{result.total} resultado(s){query ? ` para “${query}”` : ''}.</p>{result.items.length ? <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{result.items.map((article) => <ArticleCard key={article.id} article={article}/>)}</div> : <p className="rounded-2xl border border-dashed border-[var(--border-soft)] p-8 text-center text-[var(--text-secondary)]">No encontramos resultados. Prueba con otra palabra.</p>}<nav className="flex justify-center gap-3">{result.page > 1 && <Link href={`/search?q=${encodeURIComponent(query)}&page=${result.page - 1}`} className="rounded-full border px-4 py-2 text-sm">Anterior</Link>}{result.page < result.totalPages && <Link href={`/search?q=${encodeURIComponent(query)}&page=${result.page + 1}`} className="rounded-full border px-4 py-2 text-sm">Siguiente</Link>}</nav></div>;
}
