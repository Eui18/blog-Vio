import type { Metadata } from 'next';
import { Mail, Sprout } from 'lucide-react';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = { title: 'Contacto', description: `Contacto y enlaces de ${siteConfig.name}.` };

export default function ContactPage() {
  const email = siteConfig.email;
  return <section className="mx-auto max-w-3xl rounded-3xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-6 shadow-editorial sm:p-10"><span className="inline-flex items-center gap-2 rounded-full bg-sakura-100 px-3 py-1 text-xs font-semibold text-forest-900"><Sprout className="h-4 w-4"/> Contacto</span><h1 className="mt-5 font-serif text-3xl font-bold sm:text-4xl">Hablemos de ideas y proyectos</h1><p className="mt-4 leading-relaxed text-[var(--text-secondary)]">Si tienes sugerencias, encontraste un detalle que podamos mejorar o quieres conversar sobre desarrollo de software, puedes escribirme.</p>{email ? <a href={`mailto:${email}`} className="mt-7 inline-flex items-center gap-3 rounded-2xl border border-[var(--border-soft)] p-4 text-sm hover:border-lavender-400"><Mail className="h-5 w-5 text-lavender-700"/><span>{email}</span></a> : <p className="mt-7 rounded-2xl border border-dashed border-[var(--border-soft)] p-4 text-sm text-[var(--text-muted)]">Configura la variable de entorno NEXT_PUBLIC_CONTACT_EMAIL para mostrar un correo de contacto.</p>}</section>;
}
