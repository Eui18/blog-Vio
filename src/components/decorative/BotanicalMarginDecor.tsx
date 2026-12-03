import { cn } from '@/lib/utils';

interface BotanicalMarginDecorProps {
  side: 'left' | 'right';
  className?: string;
}

export function BotanicalMarginDecor({
  side,
  className,
}: BotanicalMarginDecorProps) {
  return (
    <aside
      aria-hidden="true"
      className={cn(
        'pointer-events-none hidden w-20 shrink-0 flex-col justify-between py-24 xl:flex',
        side === 'right' && 'scale-x-[-1]',
        className
      )}
    >
      <svg
        viewBox="0 0 80 220"
        className="h-56 w-20 animate-sway origin-top-left opacity-80"
        fill="none"
      >
        <path
          d="M6 12C24 55 18 115 44 175"
          stroke="#548063"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <ellipse cx="23" cy="48" rx="13" ry="6.5" transform="rotate(-28 23 48)" fill="#C4D8CA" />
        <ellipse cx="34" cy="95" rx="14" ry="7" transform="rotate(24 34 95)" fill="#9EBEA8" />
        <ellipse cx="26" cy="142" rx="12" ry="6" transform="rotate(-22 26 142)" fill="#E5AEC1" />
        <circle cx="48" cy="176" r="4.5" fill="#BFAEE6" />
      </svg>

      <svg
        viewBox="0 0 80 180"
        className="h-44 w-16 animate-float-slow opacity-75"
        fill="none"
      >
        <path d="M12 165C16 115 34 75 52 30" stroke="#2E4C3B" strokeWidth="2" />
        <circle cx="42" cy="56" r="5" fill="#9EBEA8" />
        <circle cx="51" cy="56" r="5" fill="#769F83" />
        <circle cx="46.5" cy="48" r="5" fill="#C4D8CA" />
        <circle cx="24" cy="108" r="7" fill="#FAE6EE" />
      </svg>
    </aside>
  );
}