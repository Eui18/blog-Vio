'use client';

import { useEffect } from 'react';
import {
  recordBlogMetric,
  type TrackBlogEventInput,
} from '@/services/metrics.service';

export function useMetricsTracker(
  input: TrackBlogEventInput
): void {
  const { eventType, path, articleId, articleSlug } = input;

  useEffect(() => {
    void recordBlogMetric({
      eventType,
      path,
      articleId,
      articleSlug,
    });
  }, [eventType, path, articleId, articleSlug]);
}