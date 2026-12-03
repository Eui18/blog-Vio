'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { FloatingPetals } from '@/components/decorative/FloatingPetals';
import { PixelCodeBadge } from '@/components/decorative/PixelCodeBadge';
import { SleepyCatMascot } from '@/components/decorative/SleepyCatMascot';

interface HeroBannerProps {
  title?: string;
  highlightedWord?: string;
  subtitle?: string;
  badgeText?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

export function HeroBanner({
  title = 'Un jardín de ideas, código y sueños',
  highlightedWord = 'ideas',
  subtitle = 'Un espacio para documentar lo que aprendo, explorar tecnología y convertir cada pequeño descubrimiento en algo que pueda compartir.',
  badgeText = 'Bienvenida a Clover Journal',
  primaryCtaLabel = 'Explorar artículos',
  primaryCtaHref = '/search',
  secondaryCtaLabel = 'Conoce mi historia',
  secondaryCtaHref = '/about-me',
}: HeroBannerProps) {
  const parts = title.split(highlightedWord);

  return (
    <section className="relative overflow-hidden rounded-3xl border border-lavender-200/80 bg-gradient-to-br from-lavender-50 via-sakura-50/75 to-sage-50 p-6 shadow-editorial dark:border-lavender-700/50 dark:from-lavender-900/35 dark:via-cream-100/5 dark:to-forest-900/35 sm:p-10 lg:p-12">
      <FloatingPetals />

      <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="space-y-5 lg:col-span-7"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sakura-200 bg-sakura-100 px-3.5 py-1 text-xs font-semibold text-sakura-600 dark:border-sakura-400/30 dark:bg-sakura-600/25 dark:text-sakura-200">
              <Sparkles className="h-3.5 w-3.5" />
              {badgeText}
            </span>
            <PixelCodeBadge label="next.js · ts · api" />
          </div>

          <h1 className="font-serif text-3xl font-bold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            {parts.length > 1 ? (
              <>
                {parts[0]}
                <span className="text-lavender-600 underline decoration-sakura-300 decoration-2 underline-offset-4 dark:text-lavender-300">
                  {highlightedWord}
                </span>
                {parts.slice(1).join(highlightedWord)}
              </>
            ) : (
              title
            )}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <Link
              href={primaryCtaHref}
              className="inline-flex items-center gap-2 rounded-full bg-forest-800 px-5 py-2.5 text-sm font-semibold text-cream-50 transition-transform hover:-translate-y-0.5 hover:bg-forest-900 dark:bg-sage-400 dark:text-forest-950 dark:hover:bg-sage-300"
            >
              {primaryCtaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>

            {secondaryCtaLabel && secondaryCtaHref && (
              <Link
                href={secondaryCtaHref}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-soft)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-lavender-400"
              >
                {secondaryCtaLabel}
              </Link>
            )}
          </div>
        </motion.div>

        <div className="relative flex items-center justify-center lg:col-span-5">
          <div className="w-full max-w-md rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)]/90 p-5 shadow-editorial">
            <div className="mb-4 flex items-center justify-between border-b border-[var(--border-soft)] pb-3">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-sakura-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-lavender-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-sage-300" />
              </div>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                garden.notes.ts
              </span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="space-y-2 font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
                <p><span className="text-lavender-500">const</span> garden = {'{'}</p>
                <p className="pl-3">focus: <span className="text-sakura-600">&apos;clarity&apos;</span>,</p>
                <p className="pl-3">pace: <span className="text-skysoft-600">&apos;steady&apos;</span>,</p>
                <p>{'};'}</p>
              </div>
              <SleepyCatMascot />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}