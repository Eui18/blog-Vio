import { Lightbulb, Sprout } from 'lucide-react';
import { CodeBlock } from '@/components/articles/CodeBlock';
import { sanitizeHtml } from '@/lib/sanitize';

export interface ArticleContentBlock {
  type:
    | 'heading'
    | 'paragraph'
    | 'code'
    | 'quote'
    | 'list'
    | 'image'
    | 'table'
    | 'callout';
  level?: 2 | 3;
  id?: string;
  text?: string;
  author?: string;
  code?: string;
  language?: string;
  filename?: string;
  items?: string[];
  ordered?: boolean;
  image?: {
    url: string;
    alt: string;
    caption?: string;
  };
  headers?: string[];
  rows?: string[][];
  variant?: 'tip' | 'clover';
  title?: string;
}

interface ArticleContentRendererProps {
  blocks?: ArticleContentBlock[];
  sanitizedHtml?: string;
}

export function ArticleContentRenderer({
  blocks,
  sanitizedHtml,
}: ArticleContentRendererProps) {
  if (blocks?.length) {
    return (
      <div className="article-prose">
        {blocks.map((block, index) => {
          switch (block.type) {
            case 'heading':
              return block.level === 3 ? (
                <h3 key={index} id={block.id}>
                  {block.text}
                </h3>
              ) : (
                <h2 key={index} id={block.id}>
                  {block.text}
                </h2>
              );

            case 'paragraph':
              return <p key={index}>{block.text}</p>;

            case 'code':
              return (
                <CodeBlock
                  key={index}
                  code={block.code ?? ''}
                  language={block.language ?? 'text'}
                  filename={block.filename}
                />
              );

            case 'quote':
              return (
                <blockquote key={index}>
                  <p className="!mb-1">{block.text}</p>
                  {block.author && (
                    <footer className="not-italic text-xs font-semibold text-[var(--text-muted)]">
                      — {block.author}
                    </footer>
                  )}
                </blockquote>
              );

            case 'list':
              return block.ordered ? (
                <ol key={index}>
                  {(block.items ?? []).map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ol>
              ) : (
                <ul key={index}>
                  {(block.items ?? []).map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
              );

            case 'image':
              if (!block.image) return null;

              return (
                <figure
                  key={index}
                  className="my-7 overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)]"
                >
                  <img
                    src={block.image.url}
                    alt={block.image.alt}
                    loading="lazy"
                    className="max-h-[480px] w-full object-cover"
                  />
                  {block.image.caption && (
                    <figcaption className="border-t border-[var(--border-soft)] px-4 py-2.5 text-xs text-[var(--text-muted)]">
                      {block.image.caption}
                    </figcaption>
                  )}
                </figure>
              );

            case 'table':
              return (
                <div
                  key={index}
                  className="my-7 overflow-x-auto rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)]"
                >
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-[var(--border-soft)] bg-lavender-50/80 dark:bg-lavender-900/30">
                        {(block.headers ?? []).map((header, headerIndex) => (
                          <th
                            key={headerIndex}
                            className="px-4 py-3 font-semibold text-[var(--text-primary)]"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {(block.rows ?? []).map((row, rowIndex) => (
                        <tr
                          key={rowIndex}
                          className="border-b border-[var(--border-soft)] last:border-0"
                        >
                          {row.map((cell, cellIndex) => (
                            <td
                              key={cellIndex}
                              className="px-4 py-3 text-[var(--text-secondary)]"
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );

            case 'callout':
              return (
                <div
                  key={index}
                  className="my-6 space-y-1.5 rounded-2xl border border-sage-200 bg-sage-50/90 p-5 dark:border-sage-500/30 dark:bg-forest-900/40"
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-forest-800 dark:text-sage-200">
                    {block.variant === 'clover' ? (
                      <Sprout className="h-4 w-4" />
                    ) : (
                      <Lightbulb className="h-4 w-4" />
                    )}
                    <span>{block.title}</span>
                  </div>
                  <p className="!mb-0 text-sm text-[var(--text-secondary)]">
                    {block.text}
                  </p>
                </div>
              );

            default:
              return null;
          }
        })}
      </div>
    );
  }

  if (sanitizedHtml) {
    return (
      <div
        className="article-prose"
        dangerouslySetInnerHTML={{
          __html: sanitizeHtml(sanitizedHtml),
        }}
      />
    );
  }

  return null;
}