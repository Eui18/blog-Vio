function getEnv(name: string, fallback = ''): string {
  return process.env[name]?.trim() ?? fallback;
}

const rawMode = getEnv('NEXT_PUBLIC_DATA_SOURCE_MODE', 'api').toLowerCase();
const cmsApiBaseUrl = getEnv('CMS_API_BASE_URL') || getEnv('API_CMS_URL');
const metricsApiBaseUrl =
  getEnv('NEXT_PUBLIC_METRICS_API_BASE_URL') ||
  getEnv('NEXT_PUBLIC_METRICS_API_URL') ||
  getEnv('METRICS_API_URL');
const rawRevalidate = Number(getEnv('CMS_REVALIDATE_SECONDS', '60'));

export const env = {
  siteUrl: getEnv('NEXT_PUBLIC_SITE_URL', 'http://localhost:3000'),
  cmsApiBaseUrl: cmsApiBaseUrl.replace(/\/+$/, ''),
  builderApiUrl: getEnv('BUILDER_API_BASE_URL') || getEnv('BUILDER_API_URL'),
  metricsApiBaseUrl: metricsApiBaseUrl.replace(/\/+$/, ''),
  metricsProjectId: getEnv('NEXT_PUBLIC_METRICS_PROJECT_ID', 'blog') || 'blog',
  metricsEnabled:
    getEnv('NEXT_PUBLIC_METRICS_ENABLED', metricsApiBaseUrl ? 'true' : 'false') === 'true',
  dataSourceMode: rawMode === 'demo' ? 'demo' : 'api',
  revalidateSeconds: Number.isFinite(rawRevalidate) && rawRevalidate >= 0 ? rawRevalidate : 60,
  nodeEnv: getEnv('NODE_ENV', 'development'),
  isProduction: getEnv('NODE_ENV') === 'production',
  isDevelopment: getEnv('NODE_ENV') === 'development',
} as const;
