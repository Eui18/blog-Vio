import { cn } from '@/lib/utils';

interface PixelCodeBadgeProps {
  label?: string;
  className?: string;
}

export function PixelCodeBadge({
  label = '<code />',
  className,
}: PixelCodeBadgeProps) {
  return (
    <span
      className={cn(
        'pixel-corner-frame inline-flex items-center gap-1.5 border border-lavender-300 bg-lavender-100 px-2.5 py-1 font-mono text-xs font-semibold text-lavender-900 dark:border-lavender-700 dark:bg-lavender-900/50 dark:text-lavender-100',
        className
      )}
    >
      <span aria-hidden="true" className="inline-block h-2 w-2 bg-sakura-400" />
      {label}
    </span>
  );
}