import Link from 'next/link';
import { FolderOpen, Tag as TagIcon } from 'lucide-react';
import { AboutPreviewCard } from '@/components/ui/AboutPreviewCard';
import { PopularArticlesWidget } from '@/components/ui/PopularArticlesWidget';
import type {
  Article,
  ArticleAuthor,
  ArticleCategory,
  ArticleTag,
} from '@/types/article';

interface EditorialSidebarProps {
  categories: ArticleCategory[];
  popularArticles: Article[];
  tags: ArticleTag[];
  author: ArticleAuthor;
}

export function EditorialSidebar({
  categories,
  popularArticles,
  tags,
  author,
}: EditorialSidebarProps) {
  return (
    <aside aria-label="Barra lateral editorial" className="space-y-6">
      <AboutPreviewCard author={author} compact />

      <section className="space-y-3.5 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-5 shadow-editorial">
        <div className="flex items-center gap-2">
          <FolderOpen className="h-4 w-4 text-forest-800 dark:text-sage-300" />
          <h3 className="font-serif text-lg font-bold text-[var(--text-primary)]">
            Categorías
          </h3>
        </div>

        <ul className="space-y-1.5">
          {categories.map((category) => (
            <li key={category.id}>
              <Link
                href={`/category/${category.slug}`}
                className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-[var(--text-secondary)] transition-colors hover:bg-lavender-50 hover:text-[var(--text-primary)] dark:hover:bg-lavender-900/30"
              >
                <span>{category.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <PopularArticlesWidget articles={popularArticles} />

      <section className="space-y-3.5 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] p-5 shadow-editorial">
        <div className="flex items-center gap-2">
          <TagIcon className="h-4 w-4 text-lavender-600 dark:text-lavender-300" />
          <h3 className="font-serif text-lg font-bold text-[var(--text-primary)]">
            Etiquetas
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Link
              key={tag.id}
              href={`/search?tag=${encodeURIComponent(tag.slug)}`}
              className="rounded-full border border-[var(--border-soft)] bg-cream-100 px-3 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-lavender-400 hover:text-lavender-700 dark:bg-white/5"
            >
              #{tag.name}
            </Link>
          ))}
        </div>
      </section>
    </aside>
  );
}