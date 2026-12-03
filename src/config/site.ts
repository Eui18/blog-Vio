
import type { SiteConfig } from '@/types/site';

export const siteConfig: SiteConfig = {
  name: 'Clover Journal',
  title: 'Un jardín de ideas, código y sueños',
  description:
    'Un espacio para compartir aprendizajes sobre programación, arquitectura de software, desarrollo web y proyectos personales.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  language: 'es-MX',
  author: 'Clover Journal',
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

export const SITE_NAME = siteConfig.name;
export const SITE_URL = siteConfig.url;