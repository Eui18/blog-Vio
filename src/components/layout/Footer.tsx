import Link from 'next/link';
import { ExternalLink, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { CloverMark } from '@/components/decorative/CloverMark';
import { siteConfig } from '@/config/site';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-[var(--border-soft)] bg-sage-50/70 dark:bg-forest-950/70">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <CloverMark />
            <span className="font-serif text-lg font-bold text-[var(--text-primary)]">
              {siteConfig.name}
            </span>
          </div>
          <p className="text-sm italic text-lavender-700 dark:text-lavender-300">
            Un jardín de ideas, código y sueños.
          </p>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {siteConfig.description}
          </p>
        </div>

        <div className="space-y-2.5 text-sm">
          <h2 className="font-semibold text-[var(--text-primary)]">
            Explorar
          </h2>
          <ul className="space-y-2 text-[var(--text-secondary)]">
            <li><Link href="/" className="hover:text-lavender-600">Inicio</Link></li>
            <li><Link href="/about-me" className="hover:text-lavender-600">Sobre mí</Link></li>
            <li><Link href="/contact" className="hover:text-lavender-600">Contacto</Link></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h2 className="font-semibold text-[var(--text-primary)]">
            Enlaces y contacto
          </h2>
          <div className="flex flex-wrap gap-2">
            {siteConfig.email && (
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label="Enviar correo"
                className="rounded-full border border-[var(--border-soft)] bg-[var(--bg-surface)] p-2.5 text-[var(--text-secondary)] hover:border-lavender-400"
              >
                <Mail className="h-4 w-4" />
              </a>
            )}

            {siteConfig.socialLinks.map((social) => {
              const Icon =
                social.name.toLowerCase() === 'github'
                  ? Github
                  : social.name.toLowerCase() === 'linkedin'
                    ? Linkedin
                    : social.name.toLowerCase() === 'instagram'
                      ? Instagram
                      : ExternalLink;

              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="rounded-full border border-[var(--border-soft)] bg-[var(--bg-surface)] p-2.5 text-[var(--text-secondary)] hover:border-lavender-400"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-[var(--border-soft)] px-4 py-6 text-xs text-[var(--text-muted)] sm:flex-row sm:px-6 lg:px-8">
        <p>© {year} {siteConfig.name}. Cultivado con calma y código.</p>
        <p>Jardín editorial de ingeniería y aprendizaje</p>
      </div>
    </footer>
  );
}