import Link from 'next/link';
import { Mail, Sparkles } from 'lucide-react';

export function SubscriptionOrContactBox() {
  return (
    <section className="space-y-3 rounded-2xl border border-sakura-200 bg-sakura-50/70 p-5 dark:border-sakura-700/40 dark:bg-sakura-950/20">
      <div className="flex items-center gap-2">
        <Sparkles className="h-4 w-4 text-sakura-600 dark:text-sakura-300" />
        <h3 className="font-serif text-lg font-bold text-[var(--text-primary)]">
          ¿Conversamos?
        </h3>
      </div>

      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
        ¿Tienes una idea, una pregunta o quieres compartir algo?
        Me encantará leerte.
      </p>

      <Link
        href="/contact"
        className="inline-flex items-center gap-2 rounded-full bg-forest-800 px-4 py-2 text-sm font-semibold text-cream-50 hover:bg-forest-900 dark:bg-sage-400 dark:text-forest-950"
      >
        <Mail className="h-4 w-4" />
        Ir a contacto
      </Link>
    </section>
  );
}