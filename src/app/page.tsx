import Link from 'next/link';
import { ArrowRight, Sprout } from 'lucide-react';
import { ArticleCard } from '@/components/articles/ArticleCard';
import { FeaturedArticleCard } from '@/components/articles/FeaturedArticleCard';
import { EditorialSidebar } from '@/components/layout/EditorialSidebar';
import { HomeMetricsTracker } from '@/components/ui/HomeMetricsTracker';
import { EmptyState } from '@/components/ui/EmptyState';
import { siteAuthor } from '@/config/site';
import { getAllTagsService, getArticlesService, getCategoriesWithCountsService } from '@/services/blog.service';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [recent, featured, popular, categories, tags] = await Promise.all([
    getArticlesService({ page: 1, limit: 7 }),
    getArticlesService({ page: 1, limit: 1, featured: true }),
    getArticlesService({ page: 1, limit: 4 }),
    getCategoriesWithCountsService(),
    getAllTagsService(),
  ]);
  const featuredArticle = featured.items[0] ?? recent.items[0] ?? null;
  const latest = recent.items.filter((article) => article.slug !== featuredArticle?.slug);

  return (
    <div className="space-y-12">
      <HomeMetricsTracker />
      <section className="relative overflow-hidden rounded-[2rem] border border-[var(--border-soft)] bg-[var(--bg-surface)] px-6 py-12 shadow-editorial sm:px-10 lg:py-16">
        <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-sage-100 px-3 py-1 text-xs font-semibold text-forest-800 dark:bg-forest-900 dark:text-sage-200"><Sprout className="h-4 w-4" /> Un jardín de ideas, código y sueños</span>
        <h1 className="max-w-3xl font-serif text-4xl font-bold leading-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">Pequeñas notas sobre <span className="text-lavender-700 dark:text-lavender-300">grandes aprendizajes.</span></h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">Un espacio para explorar programación, desarrollo web, arquitectura de software y proyectos construidos paso a paso.</p>
        <Link href="/article" className="mt-7 inline-flex items-center gap-2 rounded-full bg-forest-800 px-5 py-3 text-sm font-semibold text-cream-50 transition hover:bg-forest-900 dark:bg-sage-400 dark:text-forest-950">Explorar artículos <ArrowRight className="h-4 w-4" /></Link>
      </section>

      {featuredArticle && <section className="space-y-4"><h2 className="font-serif text-2xl font-bold text-[var(--text-primary)]">Artículo destacado</h2><FeaturedArticleCard article={featuredArticle} /></section>}

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <section className="space-y-6 lg:col-span-8">
          <div className="flex items-center justify-between gap-3"><h2 className="font-serif text-2xl font-bold">Últimas publicaciones</h2><Link href="/article" className="inline-flex items-center gap-1 text-sm font-semibold text-forest-800 hover:text-lavender-700 dark:text-sage-300">Ver todas <ArrowRight className="h-4 w-4" /></Link></div>
          {latest.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">{latest.map((article) => <ArticleCard key={article.id} article={article} />)}</div>
          ) : !featuredArticle ? (
            <EmptyState
              title="Aún no hay publicaciones"
              description="Cuando publiques artículos desde el panel administrativo del CMS, aparecerán aquí automáticamente."
              actionLabel="Explorar categorías"
              actionHref="/category"
            />
          ) : null}
        </section>
        <aside className="lg:col-span-4"><EditorialSidebar categories={categories} popularArticles={popular.items} tags={tags} author={siteAuthor} /></aside>
      </div>
    </div>
  );
}
