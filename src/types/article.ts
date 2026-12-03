export type ArticleStatus = 'draft' | 'published' | 'archived';

export interface ArticleAuthor {
  name: string;
  bio?: string;
  avatar?: string;
  role?: string;
}

export interface ArticleCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
  color?: string;
}

export interface ArticleTag {
  id: string;
  name: string;
  slug: string;
}

export interface ArticleImage {
  url: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: ArticleImage;
  author: ArticleAuthor;
  category: ArticleCategory;
  tags: ArticleTag[];
  status: ArticleStatus;
  featured?: boolean;
  publishedAt?: string;
  updatedAt?: string;
  readingTime?: number;
  seo?: {
    title?: string;
    description?: string;
    keywords?: string[];
  };
}

export interface ArticleFilters {
  category?: string;
  tag?: string;
  search?: string;
  page?: number;
  limit?: number;
  featured?: boolean;
}

export interface PaginatedArticles {
  items: Article[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
