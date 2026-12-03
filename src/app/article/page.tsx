import type { Metadata } from 'next';
import Link from 'next/link';
import { ArticleCard } from '@/components/articles/ArticleCard';
import { getArticlesService, getCategoriesWithCountsService } from '@/services/blog.service';

export const metadata: Metadata = { title: 'Artículos', description: 'Explora las publicaciones de Clover Journal.' };

interface Props { searchParams: Promise<{ page?: string; category?: string; q?: string }> }

export default async function ArticlesPage({ searchParams }: Props) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);
  const [result, categories] = await Promise.all([
    getArticlesService({ page, limit: 9, category: params.category, search: params.q }),
    getCategoriesWithCountsService(),
  ]);
  const query = new URLSearchParams();
  if (params.category) query.set('category', params.category);
  if (params.q) query.set('q', params.q);
  const href = (target: number) => { const next = new URLSearchParams(query); next.set('page', String(target)); return `/article?${next.toString()}`; };

  return <div className="space-y-8">
    <header className="rounded-3xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-6 shadow-editorial sm:p-8"><p className="text-xs font-semibold uppercase tracking-widest text-lavender-700">Archivo</p><h1 className="mt-2 font-serif text-3xl font-bold sm:text-4xl">Todos los artículos</h1><p className="mt-3 max-w-2xl text-[var(--text-secondary)]">Guías, apuntes y experiencias sobre desarrollo de software.</p>
      <div className="mt-5 flex flex-wrap gap-2"><Link href="/article" className="rounded-full border border-[var(--border-soft)] px-3 py-1.5 text-xs">Todas</Link>{categories.map((category) => <Link key={category.id} href={`/article?category=${category.slug}`} className="rounded-full border border-[var(--border-soft)] px-3 py-1.5 text-xs">{category.name}</Link>)}</div>
      <form action="/article" className="mt-5 flex gap-2"><input name="q" defaultValue={params.q} placeholder="Buscar artículos..." className="min-w-0 flex-1 rounded-full border border-[var(--border-soft)] bg-transparent px-4 py-2 text-sm"/><button className="rounded-full bg-forest-800 px-4 py-2 text-sm font-semibold text-white dark:bg-sage-400 dark:text-forest-950">Buscar</button></form>
    </header>
    <p className="text-sm text-[var(--text-muted)]">{result.total} publicación(es) · Página {result.page} de {result.totalPages}</p>
    {result.items.length ? <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">{result.items.map((article) => <ArticleCard key={article.id} article={article}/>)}</div> : <p className="rounded-2xl border border-dashed border-[var(--border-soft)] p-8 text-center text-[var(--text-secondary)]">No encontramos publicaciones con esos filtros.</p>}
    <nav aria-label="Paginación" className="flex items-center justify-center gap-3">{result.page > 1 && <Link className="rounded-full border px-4 py-2 text-sm" href={href(result.page - 1)}>Anterior</Link>}{result.page < result.totalPages && <Link className="rounded-full border px-4 py-2 text-sm" href={href(result.page + 1)}>Siguiente</Link>}</nav>
  </div>;
}
