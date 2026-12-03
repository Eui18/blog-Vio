import type { ArticleAuthor } from '@/types/article';
import type { SiteConfig } from '@/types/site';

export const siteConfig: SiteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || 'Clover Journal',
  title:
    process.env.NEXT_PUBLIC_SITE_TAGLINE ||
    'Un jardín de ideas, código y sueños',
  description:
    'Un espacio para compartir aprendizajes sobre programación, arquitectura de software, desarrollo web y proyectos personales.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  language: 'es-MX',
  author: process.env.NEXT_PUBLIC_AUTHOR_NAME || 'Vio',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL,
  navigation: [
    { label: 'Inicio', href: '/' },
    { label: 'Sobre mí', href: '/about-me' },
    { label: 'Contacto', href: '/contact' },
  ],
  socialLinks: [],
  banner: {
    enabled: true,
    title: 'Un pequeño rincón para grandes ideas',
    description: 'Programación, creatividad y aprendizaje en cada página.',
  },
};

export const siteAuthor: ArticleAuthor = {
  name: process.env.NEXT_PUBLIC_AUTHOR_NAME || siteConfig.author,
  role:
    process.env.NEXT_PUBLIC_AUTHOR_ROLE ||
    'Desarrolladora de Software & Creadora Digital',
  bio:
    process.env.NEXT_PUBLIC_AUTHOR_BIO ||
    'Construyendo software con calma, curiosidad y cariño por los detalles.',
};

export const SITE_NAME = siteConfig.name;
export const SITE_URL = siteConfig.url;
