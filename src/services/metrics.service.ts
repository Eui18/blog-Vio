import { metricsAdapter } from '@/services/adapters/metrics.adapter';
import type {
  BlogMetricEventType,
  BlogMetricPayload,
} from '@/types/integrations';

export interface TrackBlogEventInput {
  eventType: BlogMetricEventType;
  path: string;
  articleId?: string;
  articleSlug?: string;
}

export async function recordBlogMetric(
  input: TrackBlogEventInput
): Promise<void> {
  if (!metricsAdapter.isConfigured()) return;

  const payload: BlogMetricPayload = {
    projectId:
      process.env.NEXT_PUBLIC_METRICS_PROJECT_ID ?? 'clover-journal',
    eventType: input.eventType,
    path: input.path,
    articleId: input.articleId,
    articleSlug: input.articleSlug,
    timestamp: new Date().toISOString(),
    referrer:
      typeof document !== 'undefined'
        ? document.referrer || undefined
        : undefined,
  };

  try {
    await metricsAdapter.trackEvent(payload);
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.warn('[Clover Metrics]', error);
    }
  }
}