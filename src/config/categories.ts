import type { ArticleCategory } from '@/types/article';

export const INITIAL_CATEGORIES: ArticleCategory[] = [
  {
    id: 'programacion',
    name: 'Programación',
    slug: 'programacion',
    description: 'Código, lenguajes y buenas prácticas.',
    color: 'lavender',
  },
  {
    id: 'desarrollo-web',
    name: 'Desarrollo web',
    slug: 'desarrollo-web',
    description: 'Frontend, backend y tecnologías web.',
    color: 'sakura',
  },
  {
    id: 'arquitectura',
    name: 'Arquitectura de software',
    slug: 'arquitectura',
    description: 'Patrones, diseño y estructura de sistemas.',
    color: 'sage',
  },
  {
    id: 'proyectos',
    name: 'Proyectos',
    slug: 'proyectos',
    description: 'Experiencias y proyectos personales.',
    color: 'cream',
  },
  {
    id: 'aprendizaje',
    name: 'Aprendizaje',
    slug: 'aprendizaje',
    description: 'Notas, descubrimientos y recursos.',
    color: 'skysoft',
  },
];

// Alias para mantener compatibilidad con los imports ya utilizados.
export const categories = INITIAL_CATEGORIES;

export function getCategoryBySlug(slug: string): ArticleCategory | undefined {
  return INITIAL_CATEGORIES.find((category) => category.slug === slug);
}
