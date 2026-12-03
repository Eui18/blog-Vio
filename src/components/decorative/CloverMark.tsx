import { cn } from '@/lib/utils';

interface CloverMarkProps {
  className?: string;
}

export function CloverMark({ className }: CloverMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn('h-6 w-6 shrink-0', className)}
      aria-hidden="true"
      fill="none"
    >
      <circle cx="11.5" cy="10.5" r="5.5" fill="#769F83" />
      <circle cx="20.5" cy="10.5" r="5.5" fill="#548063" />
      <circle cx="11.5" cy="19.5" r="5.5" fill="#9EBEA8" />
      <circle cx="20.5" cy="19.5" r="5.5" fill="#769F83" />
      <circle cx="16" cy="15" r="3" fill="#E5AEC1" />
      <path
        d="M16.5 19.5C16.5 24 18.5 27 21.5 28.5"
        stroke="#2E4C3B"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}