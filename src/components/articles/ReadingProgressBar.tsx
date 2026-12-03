'use client';

import { useReadingProgress } from '@/hooks/useReadingProgress';

export function ReadingProgressBar() {
  const progress = useReadingProgress();

  return (
    <div
      role="progressbar"
      aria-label="Progreso de lectura"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
      className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-1 bg-transparent"
    >
      <div
        className="h-full bg-gradient-to-r from-lavender-500 via-sakura-400 to-sage-500 transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}