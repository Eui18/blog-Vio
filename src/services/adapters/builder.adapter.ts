import type { Article } from '@/types/article';
import type { BuilderAdapterContract } from '@/types/integrations';

/**
 * Adaptador de Builder-API.
 * No presupone rutas ni estructuras de respuesta.
 */
export const builderAdapter: BuilderAdapterContract = {
  isConfigured() {
    return Boolean(process.env.BUILDER_API_URL);
  },

  async fetchPublishedPageBySlug(
    _slug: string
  ): Promise<Article | null> {
    throw new Error(
      'La integración de contenido publicado con Builder-API está pendiente de configurar.'
    );
  },
};