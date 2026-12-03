import { ListTree } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

interface TableOfContentsProps {
  headings: TocHeading[];
}

export function TableOfContents({
  headings,
}: TableOfContentsProps) {
  if (headings.length === 0) return null;

  return (
    <nav
      aria-label="Tabla de contenidos"
      className="space-y-3 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-5 shadow-editorial"
    >
      <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
        <ListTree className="h-4 w-4 text-lavender-600 dark:text-lavender-300" />
        <span>En este artículo</span>
      </div>

      <ul className="space-y-1.5 text-sm">
        {headings.map((heading) => (
          <li
            key={heading.id}
            className={cn(
              heading.level === 3 &&
                'pl-4 text-xs text-[var(--text-muted)]'
            )}
          >
            <a
              href={`#${heading.id}`}
              className="block rounded-lg py-1 text-[var(--text-secondary)] transition-colors hover:text-lavender-600 dark:hover:text-lavender-300"
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}