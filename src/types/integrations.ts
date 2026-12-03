export type DataSourceMode = 'demo' | 'api';

export type BlogMetricEventType =
  | 'page_view'
  | 'article_view'
  | 'search'
  | 'category_view';

export interface BlogMetricPayload {
  projectId: string;
  eventType: BlogMetricEventType;
  articleId?: string;
  articleSlug?: string;
  path: string;
  referrer?: string;
  timestamp: string;
}

export interface ServiceResult<T> {
  data: T;
  source: DataSourceMode;
  isFallback?: boolean;
  error?: string;
}

export interface CmsAdapterContract {
  isConfigured(): boolean;
  fetchArticles(filters: import('@/types/article').ArticleFilters): Promise<import('@/types/article').PaginatedArticles>;
  fetchArticleBySlug(slug: string): Promise<import('@/types/article').Article | null>;
}

export interface BuilderAdapterContract {
  isConfigured(): boolean;
  fetchPublishedPageBySlug(slug: string): Promise<import('@/types/article').Article | null>;
}

export interface MetricsAdapterContract {
  isConfigured(): boolean;
  trackEvent(payload: BlogMetricPayload): Promise<void>;
}