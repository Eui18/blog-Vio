'use client';

import { useMetricsTracker } from '@/hooks/useMetricsTracker';

export function HomeMetricsTracker() {
  useMetricsTracker({ eventType: 'page_view', path: '/' });
  return null;
}
