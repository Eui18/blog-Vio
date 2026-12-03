import { ArticleCard } from '@/components/articles/ArticleCard';
import type { Article } from '@/types/article';

interface RelatedArticlesProps {
  articles: Article[];
}

export function RelatedArticles({
  articles,
}: RelatedArticlesProps) {
  if (articles.length === 0) return null;

  return (
    <section
      aria-labelledby="related-articles-heading"
      className="mt-14 space-y-5 border-t border-[var(--border-soft)] pt-10"
    >
      <h2
        id="related-articles-heading"
        className="font-serif text-2xl font-bold text-[var(--text-primary)]"
      >
        Artículos relacionados
      </h2>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
}