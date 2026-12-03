'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { CloverMark } from '@/components/decorative/CloverMark';
import { useTheme } from '@/components/layout/ThemeProvider';
import { siteConfig } from '@/config/site';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { href: '/', label: 'Inicio' },
  { href: '/about-me', label: 'Sobre mí' },
  { href: '/contact', label: 'Contacto' },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState('');

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = query.trim();

    router.push(
      value ? `/search?q=${encodeURIComponent(value)}` : '/search'
    );

    setMobileOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-soft)] bg-[var(--bg-canvas)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 font-serif text-lg font-bold tracking-tight text-[var(--text-primary)]"
        >
          <CloverMark className="transition-transform duration-300 group-hover:rotate-12" />
          <span>{siteConfig.name}</span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-2 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'rounded-full px-3.5 py-2 text-sm font-medium transition-colors',
                  active
                    ? 'bg-lavender-100 text-lavender-900 dark:bg-lavender-900/50 dark:text-lavender-100'
                    : 'text-[var(--text-secondary)] hover:bg-cream-200/70 dark:hover:bg-white/5'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <form onSubmit={handleSearch} className="relative">
            <label htmlFor="navbar-search" className="sr-only">
              Buscar artículos
            </label>
            <input
              id="navbar-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar..."
              className="w-40 rounded-full border border-[var(--border-soft)] bg-[var(--bg-surface)] py-1.5 pl-3.5 pr-8 text-sm text-[var(--text-primary)] focus:border-lavender-400 focus:outline-none lg:w-48"
            />
            <button
              type="submit"
              aria-label="Ejecutar búsqueda"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-lavender-500"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Cambiar tema"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-soft)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-lavender-400"
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Cambiar tema"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-soft)] bg-[var(--bg-surface)]"
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-soft)] bg-[var(--bg-surface)]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="space-y-4 border-t border-[var(--border-soft)] bg-[var(--bg-canvas)] px-4 py-4 md:hidden">
          <form onSubmit={handleSearch} className="relative">
            <label htmlFor="mobile-search" className="sr-only">
              Buscar artículos
            </label>
            <input
              id="mobile-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar en Clover Journal..."
              className="w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-surface)] py-2 pl-3.5 pr-10 text-sm"
            />
            <button
              type="submit"
              aria-label="Buscar"
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>

          <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-lavender-50 dark:hover:bg-lavender-900/30"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}