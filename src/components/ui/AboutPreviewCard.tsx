import Link from 'next/link';
import { ArrowUpRight, Clover } from 'lucide-react';
import type { ArticleAuthor } from '@/types/article';

interface AboutPreviewCardProps {
  author: ArticleAuthor;
  compact?: boolean;
}

export function AboutPreviewCard({
  author,
  compact = false,
}: AboutPreviewCardProps) {
  return (
    <section className="rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-5 shadow-editorial">
      <div className="mb-3 flex items-center gap-2">
        <Clover className="h-4 w-4 text-sage-600 dark:text-sage-300" />
        <h3 className="font-serif text-lg font-bold text-[var(--text-primary)]">
          Detrás del jardín
        </h3>
      </div>

      <div className="flex items-center gap-3">
        {author.avatar ? (
          <img
            src={author.avatar}
            alt={`Retrato de ${author.name}`}
            className="h-12 w-12 rounded-full border border-[var(--border-soft)] object-cover"
          />
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sakura-100 font-serif text-xl font-bold text-sakura-700 dark:bg-sakura-900/40 dark:text-sakura-200">
            {author.name.charAt(0).toUpperCase()}
          </div>
        )}

        <div>
          <p className="font-semibold text-[var(--text-primary)]">
            {author.name}
          </p>
          {author.role && (
            <p className="text-xs text-[var(--text-muted)]">
              {author.role}
            </p>
          )}
        </div>
      </div>

      {!compact && author.bio && (
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          {author.bio}
        </p>
      )}

      <Link
        href="/about-me"
        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-forest-800 hover:text-lavender-600 dark:text-sage-300"
      >
        Conoce más <ArrowUpRight className="h-3.5 w-3.5" />
      </Link>
    </section>
  );
}