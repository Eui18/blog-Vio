import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PaginationProps {
  page: number;
  totalPages: number;
  buildPageHref: (page: number) => string;
}

export function Pagination({
  page,
  totalPages,
  buildPageHref,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  return (
    <nav
      aria-label="Paginación de artículos"
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
    >
      {page > 1 ? (
        <Link
          href={buildPageHref(page - 1)}
          className="inline-flex items-center gap-1 rounded-full border border-[var(--border-soft)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-lavender-400"
        >
          <ChevronLeft className="h-4 w-4" /> Anterior
        </Link>
      ) : (
        <span className="inline-flex cursor-not-allowed items-center gap-1 rounded-full border border-[var(--border-soft)] px-3.5 py-2 text-sm text-[var(--text-muted)] opacity-50">
          <ChevronLeft className="h-4 w-4" /> Anterior
        </span>
      )}

      <div className="flex items-center gap-1">
        {pages.map((number) => (
          <Link
            key={number}
            href={buildPageHref(number)}
            aria-current={number === page ? 'page' : undefined}
            className={cn(
              'flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold',
              number === page
                ? 'bg-lavender-700 text-cream-50'
                : 'border border-[var(--border-soft)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-lavender-400'
            )}
          >
            {number}
          </Link>
        ))}
      </div>

      {page < totalPages ? (
        <Link
          href={buildPageHref(page + 1)}
          className="inline-flex items-center gap-1 rounded-full border border-[var(--border-soft)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-lavender-400"
        >
          Siguiente <ChevronRight className="h-4 w-4" />
        </Link>
      ) : (
        <span className="inline-flex cursor-not-allowed items-center gap-1 rounded-full border border-[var(--border-soft)] px-3.5 py-2 text-sm text-[var(--text-muted)] opacity-50">
          Siguiente <ChevronRight className="h-4 w-4" />
        </span>
      )}
    </nav>
  );
}