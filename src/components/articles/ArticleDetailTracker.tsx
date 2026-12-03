'use client';

import { useMetricsTracker } from '@/hooks/useMetricsTracker';

interface ArticleDetailTrackerProps {
  articleId: string;
  articleSlug: string;
  path: string;
}

export function ArticleDetailTracker(props: ArticleDetailTrackerProps) {
  useMetricsTracker({ eventType: 'article_view', ...props });
  return null;
}
