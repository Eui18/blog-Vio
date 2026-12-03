import { INITIAL_CATEGORIES, getCategoryBySlug } from '@/config/categories';
import { env } from '@/config/env';
import { DEMO_ARTICLES } from '@/data/demo-articles';
import { cmsAdapter } from '@/services/adapters/cms.adapter';
import type {
  Article,
  ArticleCategory,
  ArticleFilters,
  ArticleTag,
  PaginatedArticles,
} from '@/types/article';

function shouldUseDemoData(): boolean {
  return env.dataSourceMode === 'demo' && !cmsAdapter.isConfigured();
}

function getDemoPublishedArticles(): Article[] {
  return DEMO_ARTICLES.filter((article) => article.status === 'published');
}

export async function getArticlesService(
  filters: ArticleFilters = {},
): Promise<PaginatedArticles> {
  if (!shouldUseDemoData()) {
    return cmsAdapter.fetchArticles(filters);
  }

  const page = Math.max(1, filters.page ?? 1);
  const limit = Math.max(1, Math.min(30, filters.limit ?? 6));
  let articles = getDemoPublishedArticles();

  if (filters.featured) articles = articles.filter((article) => article.featured);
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
}

export async function getArticleBySlugService(
  slug: string,
): Promise<Article | null> {
  if (!shouldUseDemoData()) {
    return cmsAdapter.fetchArticleBySlug(slug);
  }
  return (
    getDemoPublishedArticles().find((article) => article.slug === slug) ?? null
  );
}

export async function getCategoriesWithCountsService(): Promise<
  Array<ArticleCategory & { articleCount: number }>
> {
  const { items } = await getArticlesService({ page: 1, limit: 30 });
  return INITIAL_CATEGORIES.map((category) => ({
    ...category,
    articleCount: items.filter(
      (article) => article.category.slug === category.slug,
    ).length,
  }));
}

export async function getAllTagsService(): Promise<ArticleTag[]> {
  const { items } = await getArticlesService({ page: 1, limit: 30 });
  const tags = new Map<string, ArticleTag>();
  items.forEach((article) =>
    article.tags.forEach((tag) => tags.set(tag.slug, tag)),
  );
  return [...tags.values()].sort((a, b) => a.name.localeCompare(b.name, 'es'));
}

export async function getRelatedArticlesService(
  article: Article,
  limit = 3,
): Promise<Article[]> {
  const { items } = await getArticlesService({ page: 1, limit: 30 });
  return items
    .filter((candidate) => candidate.slug !== article.slug)
    .map((candidate) => ({
      article: candidate,
      score:
        (candidate.category.slug === article.category.slug ? 3 : 0) +
        candidate.tags.filter((tag) =>
          article.tags.some((current) => current.slug === tag.slug),
        ).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.article);
}

export async function getAdjacentArticlesService(
  slug: string,
): Promise<{ previous: Article | null; next: Article | null }> {
  const { items } = await getArticlesService({ page: 1, limit: 30 });
  const index = items.findIndex((article) => article.slug === slug);
  if (index < 0) return { previous: null, next: null };
  return {
    previous: items[index + 1] ?? null,
    next: items[index - 1] ?? null,
  };
}

export { getCategoryBySlug };
