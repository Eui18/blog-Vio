'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

interface SearchFormProps {
  initialQuery?: string;
  placeholder?: string;
}

export function SearchForm({
  initialQuery = '',
  placeholder = 'Buscar por tema, lenguaje, arquitectura o palabra clave...',
}: SearchFormProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const value = query.trim();

    router.push(
      value ? `/search?q=${encodeURIComponent(value)}` : '/search'
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-2.5 sm:flex-row"
    >
      <label htmlFor="main-search-input" className="sr-only">
        Buscar artículos
      </label>

      <div className="relative flex-1">
        <input
          id="main-search-input"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={placeholder}
          className="w-full rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] py-3 pl-4 pr-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-lavender-400 focus:outline-none"
        />
        <Search className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
      </div>

      <button
        type="submit"
        className="rounded-2xl bg-forest-800 px-6 py-3 text-sm font-semibold text-cream-50 transition-colors hover:bg-forest-900 dark:bg-sage-400 dark:text-forest-950"
      >
        Buscar
      </button>
    </form>
  );
}