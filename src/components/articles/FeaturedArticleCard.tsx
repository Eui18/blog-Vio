import Link from 'next/link';
import { ArrowRight, Calendar, Clock, Sparkles } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import type { Article } from '@/types/article';

interface FeaturedArticleCardProps {
  article: Article;
}

export function FeaturedArticleCard({
  article,
}: FeaturedArticleCardProps) {
  return (
    <section className="space-y-4" aria-labelledby="featured-heading">
      <div className="flex items-center gap-2">
        <Sparkles className="h-4 w-4 text-sakura-600 dark:text-sakura-300" />
        <h2
          id="featured-heading"
          className="font-serif text-xl font-bold text-[var(--text-primary)]"
        >
          Artículo destacado
        </h2>
      </div>

      <article className="grid overflow-hidden rounded-3xl border border-lavender-200 bg-[var(--bg-surface)] shadow-editorial dark:border-lavender-700/60 lg:grid-cols-12">
        <Link
          href={`/article/${article.slug}`}
          className="relative min-h-56 overflow-hidden bg-cream-200 dark:bg-white/5 lg:col-span-6"
        >
          {article.coverImage ? (
            <img
              src={article.coverImage.url}
              alt={article.coverImage.alt}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          ) : (
            <div className="flex h-full min-h-56 items-center justify-center bg-gradient-to-br from-sakura-100 to-sage-100 text-5xl">
              ✿
            </div>
          )}
        </Link>

        <div className="flex flex-col justify-center space-y-4 p-6 sm:p-8 lg:col-span-6">
          <span className="w-fit rounded-full bg-sakura-100 px-3 py-1 text-xs font-semibold text-sakura-700 dark:bg-sakura-900/40 dark:text-sakura-200">
            {article.category.name}
          </span>

          <h3 className="font-serif text-2xl font-bold leading-tight text-[var(--text-primary)] sm:text-3xl">
            <Link href={`/article/${article.slug}`}>
              {article.title}
            </Link>
          </h3>

          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {article.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-muted)]">
            {article.publishedAt && (
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {formatDate(article.publishedAt)}
              </span>
            )}
            {article.readingTime && (
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {article.readingTime} min de lectura
              </span>
            )}
          </div>

          <Link
            href={`/article/${article.slug}`}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-forest-800 px-5 py-2.5 text-sm font-semibold text-cream-50 hover:bg-forest-900 dark:bg-sage-400 dark:text-forest-950"
          >
            Leer artículo <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </article>
    </section>
  );
}