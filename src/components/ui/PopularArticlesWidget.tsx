import Link from 'next/link';
import { TrendingUp } from 'lucide-react';
import type { Article } from '@/types/article';

interface PopularArticlesWidgetProps {
  articles: Article[];
}

export function PopularArticlesWidget({
  articles,
}: PopularArticlesWidgetProps) {
  if (articles.length === 0) return null;

  return (
    <section className="space-y-3 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-5 shadow-editorial">
      <div className="flex items-center gap-2">
        <TrendingUp className="h-4 w-4 text-sakura-600 dark:text-sakura-300" />
        <h3 className="font-serif text-lg font-bold text-[var(--text-primary)]">
          Para seguir explorando
        </h3>
      </div>

      <ol className="space-y-3">
        {articles.map((article, index) => (
          <li key={article.id} className="flex items-start gap-3">
            <span className="font-serif text-lg font-bold text-lavender-400">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <Link
                href={`/article/${article.slug}`}
                className="text-sm font-semibold text-[var(--text-primary)] hover:text-lavender-600"
              >
                {article.title}
              </Link>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                {article.category.name}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}