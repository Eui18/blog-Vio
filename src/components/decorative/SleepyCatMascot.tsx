import { cn } from '@/lib/utils';

interface SleepyCatMascotProps {
  className?: string;
}

export function SleepyCatMascot({ className }: SleepyCatMascotProps) {
  return (
    <svg
      viewBox="0 0 120 90"
      className={cn('h-[72px] w-24 animate-float-slow select-none', className)}
      aria-hidden="true"
      fill="none"
    >
      <path d="M84 68C104 68 108 46 95 40" stroke="#7D63BC" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="60" cy="62" rx="28" ry="16" fill="#FDF4F7" stroke="#2E4C3B" strokeWidth="2.2" />
      <circle cx="44" cy="44" r="16" fill="#FDF4F7" stroke="#2E4C3B" strokeWidth="2.2" />
      <path d="M32 34L29 18L42 29Z" fill="#FAE6EE" stroke="#2E4C3B" strokeWidth="2.2" />
      <path d="M54 31L60 17L62 33Z" fill="#FAE6EE" stroke="#2E4C3B" strokeWidth="2.2" />
      <path d="M37 44C39 47 42 47 44 44" stroke="#2E4C3B" strokeWidth="2" strokeLinecap="round" />
      <path d="M48 44C50 47 53 47 55 44" stroke="#2E4C3B" strokeWidth="2" strokeLinecap="round" />
      <circle cx="36" cy="49" r="3" fill="#E5AEC1" />
      <circle cx="55" cy="49" r="3" fill="#E5AEC1" />
      <circle cx="61" cy="21" r="2.6" fill="#769F83" />
      <circle cx="65" cy="23" r="2.6" fill="#548063" />
      <circle cx="62" cy="26" r="2.6" fill="#9EBEA8" />
    </svg>
  );
}