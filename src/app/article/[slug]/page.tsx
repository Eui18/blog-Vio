import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CalendarDays, Clock } from 'lucide-react';
import { ArticleDetailTracker } from '@/components/articles/ArticleDetailTracker';
import { ReadingProgressBar } from '@/components/articles/ReadingProgressBar';
import { RelatedArticles } from '@/components/articles/RelatedArticles';
import { siteConfig } from '@/config/site';
import { sanitizeHtml } from '@/lib/sanitize';
import { getAdjacentArticlesService, getArticleBySlugService, getRelatedArticlesService } from '@/services/blog.service';

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlugService(slug);
  if (!article) return { title: 'Artículo no encontrado' };
  return { title: article.seo?.title ?? article.title, description: article.seo?.description ?? article.excerpt, keywords: article.seo?.keywords, alternates: { canonical: `/article/${article.slug}` }, openGraph: { type: 'article', title: article.title, description: article.excerpt, images: article.coverImage ? [article.coverImage.url] : [] } };
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticleBySlugService(slug);
  if (!article) notFound();
  const [related, adjacent] = await Promise.all([getRelatedArticlesService(article), getAdjacentArticlesService(slug)]);
  const jsonLd = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: article.title, description: article.excerpt, datePublished: article.publishedAt, dateModified: article.updatedAt, author: { '@type': 'Person', name: article.author.name }, publisher: { '@type': 'Organization', name: siteConfig.name } };

  return <div id="top-of-article" className="mx-auto max-w-5xl space-y-8">
    <ReadingProgressBar />
    <ArticleDetailTracker articleId={article.id} articleSlug={article.slug} path={`/article/${article.slug}`} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}/>
    <Link href="/article" className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-lavender-700"><ArrowLeft className="h-4 w-4"/> Volver a artículos</Link>
    <article className="overflow-hidden rounded-3xl border border-[var(--border-soft)] bg-[var(--bg-surface)] shadow-editorial">
      {article.coverImage && <img src={article.coverImage.url} alt={article.coverImage.alt} className="max-h-[460px] w-full object-cover"/>}
      <div className="p-6 sm:p-10">
        <Link href={`/category/${article.category.slug}`} className="inline-flex rounded-full bg-lavender-100 px-3 py-1 text-xs font-semibold text-lavender-900 dark:bg-lavender-900/50 dark:text-lavender-100">{article.category.name}</Link>
        <h1 className="mt-5 font-serif text-3xl font-bold leading-tight sm:text-5xl">{article.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-[var(--text-secondary)]">{article.excerpt}</p>
        <div className="mt-5 flex flex-wrap gap-4 border-b border-[var(--border-soft)] pb-6 text-xs text-[var(--text-muted)]"><span>{article.author.name}</span>{article.publishedAt && <span className="inline-flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5"/>{new Date(article.publishedAt).toLocaleDateString('es-MX', { dateStyle: 'long' })}</span>}{article.readingTime && <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5"/>{article.readingTime} min de lectura</span>}</div>
        <div className="article-prose mt-8" dangerouslySetInnerHTML={{ __html: sanitizeHtml(article.content) }}/>
        <nav className="mt-12 grid gap-4 border-t border-[var(--border-soft)] pt-6 sm:grid-cols-2">{adjacent.previous && <Link href={`/article/${adjacent.previous.slug}`} className="rounded-xl border border-[var(--border-soft)] p-4 text-sm">← Anterior <strong className="mt-1 block">{adjacent.previous.title}</strong></Link>}{adjacent.next && <Link href={`/article/${adjacent.next.slug}`} className="rounded-xl border border-[var(--border-soft)] p-4 text-right text-sm">Siguiente → <strong className="mt-1 block">{adjacent.next.title}</strong></Link>}</nav>
      </div>
    </article>
    <RelatedArticles articles={related}/>
  </div>;
}
