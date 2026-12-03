import { INITIAL_CATEGORIES } from '@/config/categories';
import { env } from '@/config/env';
import { siteConfig } from '@/config/site';
import { calculateReadingTime } from '@/lib/reading-time';
import type {
  Article,
  ArticleCategory,
  ArticleFilters,
  PaginatedArticles,
} from '@/types/article';
import type { CmsAdapterContract } from '@/types/integrations';

interface ApiBlogPost {
  post_id: string;
  title: string;
  slug: string;
  category?: string | null;
  summary?: string | null;
  content?: string | null;
  image_url?: string | null;
  meta_title?: string | null;
  meta_description?: string | null;
  status?: string | null;
  author_id?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
  published_at?: string | null;
}

function slugify(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function resolveCategory(rawCategory?: string | null): ArticleCategory {
  const clean = (rawCategory ?? '').trim();
  if (!clean) {
    return INITIAL_CATEGORIES[0] ?? {
      id: 'general',
      name: 'General',
      slug: 'general',
    };
  }
  const normalized = slugify(clean);
  const matched = INITIAL_CATEGORIES.find(
    (cat) => cat.slug === normalized || slugify(cat.name) === normalized,
  );
  if (matched) {
    return matched;
  }
  return {
    id: normalized || 'general',
    name: clean,
    slug: normalized || 'general',
  };
}

function mapApiPostToArticle(post: ApiBlogPost): Article {
  const content = post.content ?? '';
  return {
    id: post.post_id,
    title: post.title,
    slug: post.slug,
    excerpt: post.summary ?? '',
    content,
    coverImage: post.image_url
      ? { url: post.image_url, alt: post.title }
      : undefined,
    author: {
      name: post.author_id || siteConfig.author,
    },
    category: resolveCategory(post.category),
    tags: [],
    status: 'published',
    publishedAt: post.published_at ?? post.updated_at ?? post.created_at ?? undefined,
    updatedAt: post.updated_at ?? undefined,
    readingTime: calculateReadingTime(content),
    seo: {
      title: post.meta_title ?? undefined,
      description: post.meta_description ?? undefined,
    },
  };
}

async function fetchAllPublishedFromApi(): Promise<Article[]> {
  if (!env.cmsApiBaseUrl) {
    return [];
  }

  try {
    const response = await fetch(
      `${env.cmsApiBaseUrl}/api/v1/public/blog/posts`,
      {
        headers: { Accept: 'application/json' },
        next: { revalidate: env.revalidateSeconds },
      },
    );

    if (!response.ok) {
      console.error(`[cmsAdapter] Error HTTP ${response.status} al consultar Api_cms`);
      return [];
    }

    const data = (await response.json()) as { items?: ApiBlogPost[] };
    const items = Array.isArray(data?.items) ? data.items : [];
    return items.map(mapApiPostToArticle);
  } catch (error) {
    console.error('[cmsAdapter] No se pudo conectar con Api_cms:', error);
    return [];
  }
}

export const cmsAdapter: CmsAdapterContract = {
  isConfigured() {
    return Boolean(env.cmsApiBaseUrl);
  },

  async fetchArticles(filters: ArticleFilters): Promise<PaginatedArticles> {
    const page = Math.max(1, filters.page ?? 1);
    const limit = Math.max(1, Math.min(30, filters.limit ?? 6));
    let articles = await fetchAllPublishedFromApi();

    if (filters.featured) {
      articles = articles.filter((article) => article.featured);
    }
    if (filters.category) {
      articles = articles.filter(
        (article) => article.category.slug === filters.category,
      );
    }
    if (filters.tag) {
      articles = articles.filter((article) =>
        article.tags.some((tag) => tag.slug === filters.tag),
      );
    }
    if (filters.search) {
      const query = filters.search.trim().toLocaleLowerCase('es');
      articles = articles.filter((article) =>
        [
          article.title,
          article.excerpt,
          article.content,
          article.category.name,
          ...article.tags.map((tag) => tag.name),
        ]
          .join(' ')
          .toLocaleLowerCase('es')
          .includes(query),
      );
    }

    articles = [...articles].sort(
      (a, b) =>
        new Date(b.publishedAt ?? 0).getTime() -
        new Date(a.publishedAt ?? 0).getTime(),
    );

    const total = articles.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const start = (page - 1) * limit;

    return {
      items: articles.slice(start, start + limit),
      total,
      page,
      limit,
      totalPages,
    };
  },

  async fetchArticleBySlug(slug: string): Promise<Article | null> {
    if (!env.cmsApiBaseUrl) {
      return null;
    }

    try {
      const response = await fetch(
        `${env.cmsApiBaseUrl}/api/v1/public/blog/posts/${encodeURIComponent(slug)}`,
        {
          headers: { Accept: 'application/json' },
          next: { revalidate: env.revalidateSeconds },
        },
      );

      if (response.status === 404) {
        return null;
      }

      if (!response.ok) {
        console.error(
          `[cmsAdapter] Error HTTP ${response.status} al consultar slug ${slug}`,
        );
        return null;
      }

      const data = (await response.json()) as ApiBlogPost;
      return mapApiPostToArticle(data);
    } catch (error) {
      console.error(
        `[cmsAdapter] No se pudo obtener el artículo "${slug}" desde Api_cms:`,
        error,
      );
      return null;
    }
  },
};
