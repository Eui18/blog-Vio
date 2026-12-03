import Link from 'next/link';
import { ArrowUpRight, Calendar, Clock } from 'lucide-react';
import { cn, formatDate } from '@/lib/utils';
import type { Article } from '@/types/article';

interface ArticleCardProps {
  article: Article;
  className?: string;
}

export function ArticleCard({ article, className }: ArticleCardProps) {
  return (
    <article
      className={cn(
        'group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] shadow-editorial transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial-hover',
        className
      )}
    >
      <Link
        href={`/article/${article.slug}`}
        className="relative block aspect-[16/10] overflow-hidden border-b border-[var(--border-soft)] bg-cream-200/70 dark:bg-white/5"
      >
        {article.coverImage ? (
          <img
            src={article.coverImage.url}
            alt={article.coverImage.alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-sakura-100 via-lavender-100 to-sage-100">
            <span className="font-serif text-4xl text-forest-800/60">✿</span>
          </div>
        )}

        <span className="absolute left-3 top-3 rounded-full border border-[var(--border-soft)] bg-[var(--bg-surface)]/95 px-3 py-1 text-xs font-semibold text-lavender-700 shadow-sm dark:text-lavender-300">
          {article.category.name}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-lg font-bold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-lavender-600 dark:group-hover:text-lavender-300">
          <Link href={`/article/${article.slug}`}>{article.title}</Link>
        </h3>

        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          {article.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[var(--border-soft)] pt-4 mt-5 text-xs text-[var(--text-muted)]">
          <div className="flex flex-wrap items-center gap-3">
            {article.publishedAt && (
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                <time dateTime={article.publishedAt}>
                  {formatDate(article.publishedAt)}
                </time>
              </span>
            )}

            {article.readingTime && (
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {article.readingTime} min
              </span>
            )}
          </div>

          <Link
            href={`/article/${article.slug}`}
            aria-label={`Leer ${article.title}`}
            className="inline-flex items-center gap-1 font-semibold text-forest-800 transition-colors hover:text-lavender-600 dark:text-sage-300"
          >
            Leer <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}