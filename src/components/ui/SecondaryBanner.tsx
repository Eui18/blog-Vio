import Link from 'next/link';
import { ArrowRight, Sprout } from 'lucide-react';

interface SecondaryBannerProps {
  title?: string;
  description?: string;
  href?: string;
  label?: string;
}

export function SecondaryBanner({
  title = 'Cada línea de código cuenta una historia',
  description = 'Explora notas, ideas y aprendizajes que van creciendo con cada proyecto.',
  href = '/about-me',
  label = 'Conoce el proyecto',
}: SecondaryBannerProps) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-sage-200 bg-gradient-to-r from-sage-50 via-cream-100 to-lavender-50 p-6 dark:border-sage-700/40 dark:from-forest-900/60 dark:via-forest-950 dark:to-lavender-950/40 sm:p-8">
      <div className="relative z-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-2xl space-y-2">
          <div className="flex items-center gap-2 text-sage-700 dark:text-sage-300">
            <Sprout className="h-5 w-5" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Desde el jardín
            </span>
          </div>
          <h2 className="font-serif text-2xl font-bold text-[var(--text-primary)]">
            {title}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {description}
          </p>
        </div>

        <Link
          href={href}
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-forest-800 px-5 py-2.5 text-sm font-semibold text-cream-50 hover:bg-forest-900 dark:bg-sage-400 dark:text-forest-950"
        >
          {label} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}