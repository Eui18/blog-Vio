import type {
  BlogMetricPayload,
  MetricsAdapterContract,
} from '@/types/integrations';

/**
 * Adaptador de Metrics-API.
 * No envía información hasta verificar el endpoint real.
 */
export const metricsAdapter: MetricsAdapterContract = {
  isConfigured() {
    return (
      process.env.NEXT_PUBLIC_METRICS_ENABLED === 'true' &&
      Boolean(process.env.METRICS_API_URL)
    );
  },

  async trackEvent(_payload: BlogMetricPayload): Promise<void> {
    // Pendiente de confirmar el contrato real de Metrics-API.
  },
};