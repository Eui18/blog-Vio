import Link from 'next/link';
import { Sprout } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}

export function EmptyState({
  title,
  description,
  actionLabel = 'Volver al inicio',
  actionHref = '/',
}: EmptyStateProps) {
  return (
    <div className="space-y-3 rounded-3xl border border-dashed border-[var(--border-soft)] bg-[var(--bg-surface)]/80 p-10 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-100 text-forest-800 dark:bg-forest-900 dark:text-sage-300">
        <Sprout className="h-6 w-6" />
      </div>

      <h3 className="font-serif text-xl font-bold text-[var(--text-primary)]">
        {title}
      </h3>

      <p className="mx-auto max-w-md text-sm text-[var(--text-secondary)]">
        {description}
      </p>

      {actionHref && (
        <Link
          href={actionHref}
          className="inline-flex rounded-full bg-lavender-700 px-5 py-2 text-sm font-semibold text-cream-50 transition-colors hover:bg-lavender-900"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}