import type { MetadataRoute } from 'next';
import { INITIAL_CATEGORIES } from '@/config/categories';
import { siteConfig } from '@/config/site';
import { getArticlesService } from '@/services/blog.service';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url.replace(/\/+$/, '');
  const routes = ['', '/article', '/category', '/about-me', '/contact', '/search'].map((path) => ({
    url: `${base}${path || '/'}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1 : 0.7,
  }));
  const categories = INITIAL_CATEGORIES.map((category) => ({
    url: `${base}/category/${category.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));
  const { items } = await getArticlesService({ page: 1, limit: 100 });
  const articles = items.map((article) => ({
    url: `${base}/article/${article.slug}`,
    lastModified: new Date(article.updatedAt ?? article.publishedAt ?? Date.now()),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));
  return [...routes, ...categories, ...articles];
}
