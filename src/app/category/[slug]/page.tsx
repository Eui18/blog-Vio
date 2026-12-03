import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArticleCard } from '@/components/articles/ArticleCard';
import { getCategoryBySlug, getArticlesService } from '@/services/blog.service';

interface Props { params: Promise<{ slug: string }>; searchParams: Promise<{ page?: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  return category ? { title: category.name, description: category.description } : { title: 'Categoría no encontrada' };
}

export default async function CategoryDetailPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { page: pageParam } = await searchParams;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();
  const result = await getArticlesService({ page: Math.max(1, Number(pageParam) || 1), limit: 9, category: slug });
  return <div className="space-y-8"><Link href="/category" className="text-sm text-[var(--text-secondary)]">← Todas las categorías</Link><header><h1 className="font-serif text-4xl font-bold">{category.name}</h1><p className="mt-3 text-[var(--text-secondary)]">{category.description}</p></header>{result.items.length ? <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{result.items.map((article) => <ArticleCard key={article.id} article={article}/>)}</div> : <p className="rounded-2xl border border-dashed border-[var(--border-soft)] p-8 text-center text-[var(--text-secondary)]">Todavía no hay artículos en esta categoría.</p>}<nav className="flex justify-center gap-3">{result.page > 1 && <Link href={`/category/${slug}?page=${result.page - 1}`} className="rounded-full border px-4 py-2 text-sm">Anterior</Link>}{result.page < result.totalPages && <Link href={`/category/${slug}?page=${result.page + 1}`} className="rounded-full border px-4 py-2 text-sm">Siguiente</Link>}</nav></div>;
}
