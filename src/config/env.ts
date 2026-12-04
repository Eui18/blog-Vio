
function getEnv(name: string, fallback = ''): string {
  return process.env[name]?.trim() ?? fallback;
}

const rawMode = getEnv('NEXT_PUBLIC_DATA_SOURCE_MODE', 'api').toLowerCase();

const cmsApiBaseUrl =
  getEnv('CMS_API_BASE_URL') || getEnv('API_CMS_URL');
  
const publicMetricsApiBaseUrl = (
  process.env.NEXT_PUBLIC_METRICS_API_BASE_URL ??
  process.env.NEXT_PUBLIC_METRICS_API_URL ??
  ''
).trim();

const publicMetricsEnabled = process.env.NEXT_PUBLIC_METRICS_ENABLED;
const publicMetricsProjectId = process.env.NEXT_PUBLIC_METRICS_PROJECT_ID;

const rawRevalidate = Number(getEnv('CMS_REVALIDATE_SECONDS', '60'));

export const env = {
  siteUrl: getEnv('NEXT_PUBLIC_SITE_URL', 'http://localhost:3000'),
  cmsApiBaseUrl: cmsApiBaseUrl.replace(/\/+$/, ''),
  builderApiUrl: getEnv('BUILDER_API_BASE_URL') || getEnv('BUILDER_API_URL'),

  metricsApiBaseUrl: publicMetricsApiBaseUrl.replace(/\/+$/, ''),

  metricsProjectId: publicMetricsProjectId?.trim() || 'blog',

  metricsEnabled:
    publicMetricsEnabled !== undefined
      ? publicMetricsEnabled.trim() === 'true'
      : Boolean(publicMetricsApiBaseUrl),

  dataSourceMode: rawMode === 'demo' ? 'demo' : 'api',
  revalidateSeconds:
    Number.isFinite(rawRevalidate) && rawRevalidate >= 0
      ? rawRevalidate
      : 60,

  nodeEnv: getEnv('NODE_ENV', 'development'),
  isProduction: getEnv('NODE_ENV') === 'production',
  isDevelopment: getEnv('NODE_ENV') === 'development',
} as const;