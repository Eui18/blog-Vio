import { env } from '@/config/env';
import type {
  BlogMetricPayload,
  MetricsAdapterContract,
} from '@/types/integrations';

function resolveIngestUrl(): string {
  const base = env.metricsApiBaseUrl;
  if (!base) return '';
  return base.endsWith('/api/v1/events') ? base : `${base}/api/v1/events`;
}

export const metricsAdapter: MetricsAdapterContract = {
  isConfigured() {
    return env.metricsEnabled && Boolean(env.metricsApiBaseUrl);
  },

  async trackEvent(payload: BlogMetricPayload): Promise<void> {
    const url = resolveIngestUrl();
    if (!url) return;

    const body = JSON.stringify({
      site_id: payload.projectId === 'landing' ? 'landing' : 'blog',
      page_path: payload.path.startsWith('/') ? payload.path : `/${payload.path}`,
      event_type: payload.eventType,
    });

    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const sent = navigator.sendBeacon(
        url,
        new Blob([body], { type: 'application/json' }),
      );
      if (sent) return;
    }

    await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    });
  },
};
