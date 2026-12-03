
function getEnv(name: string, fallback = ''): string {
  return process.env[name] ?? fallback;
}

export const env = {
  siteUrl: getEnv('NEXT_PUBLIC_SITE_URL', 'http://localhost:3000'),
  apiCmsUrl: getEnv('API_CMS_URL'),
  builderApiUrl: getEnv('BUILDER_API_URL'),
  metricsApiUrl: getEnv('METRICS_API_URL'),
  metricsEnabled: getEnv('METRICS_ENABLED', 'false') === 'true',
  nodeEnv: getEnv('NODE_ENV', 'development'),
  isProduction: getEnv('NODE_ENV') === 'production',
  isDevelopment: getEnv('NODE_ENV') === 'development',
} as const;