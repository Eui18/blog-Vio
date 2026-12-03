import type {
  Article,
  ArticleFilters,
  PaginatedArticles,
} from '@/types/article';
import type { CmsAdapterContract } from '@/types/integrations';

/**
 * Adaptador de Api_cms.
 *
 * Los endpoints y los mapeos se implementarán cuando comprobemos
 * el contrato real de la API.
 */
export const cmsAdapter: CmsAdapterContract = {
  isConfigured() {
    return Boolean(process.env.API_CMS_URL);
  },

  async fetchArticles(
    _filters: ArticleFilters
  ): Promise<PaginatedArticles> {
    throw new Error(
      'La integración de listado con Api_cms está pendiente de configurar.'
    );
  },

  async fetchArticleBySlug(
    _slug: string
  ): Promise<Article | null> {
    throw new Error(
      'La integración de detalle con Api_cms está pendiente de configurar.'
    );
  },
};