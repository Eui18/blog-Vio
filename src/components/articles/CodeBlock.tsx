'use client';

import { useState } from 'react';
import { Check, Copy, FileCode2 } from 'lucide-react';
import { Highlight, themes } from 'prism-react-renderer';
import { useTheme } from '@/components/layout/ThemeProvider';

interface CodeBlockProps {
  code: string;
  language: string;
  filename?: string;
}

export function CodeBlock({
  code,
  language,
  filename,
}: CodeBlockProps) {
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const prismTheme =
    theme === 'dark' ? themes.vsDark : themes.github;

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] shadow-editorial">
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border-soft)] bg-cream-100/90 px-4 py-2.5 text-xs dark:bg-white/5">
        <div className="flex items-center gap-2 font-mono text-[var(--text-secondary)]">
          <FileCode2 className="h-3.5 w-3.5 text-lavender-600 dark:text-lavender-300" />
          <span>{filename || language}</span>
          <span className="rounded bg-lavender-100 px-1.5 py-0.5 text-[10px] uppercase text-lavender-800 dark:bg-lavender-900/50 dark:text-lavender-200">
            {language}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copiar código"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-soft)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] hover:border-lavender-400"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-sage-500" />
              Copiado
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copiar
            </>
          )}
        </button>
      </div>

      <Highlight
        theme={prismTheme}
        code={code.trim()}
        language={language as never}
      >
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <pre
            className={`${className} overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:text-sm`}
            style={{ ...style, backgroundColor: 'transparent' }}
          >
            {tokens.map((line, index) => (
              <div
                key={index}
                {...getLineProps({ line })}
                className="table-row"
              >
                <span className="table-cell select-none pr-4 text-right text-xs text-[var(--text-muted)] opacity-60">
                  {index + 1}
                </span>
                <span className="table-cell">
                  {line.map((token, tokenIndex) => (
                    <span
                      key={tokenIndex}
                      {...getTokenProps({ token })}
                    />
                  ))}
                </span>
              </div>
            ))}
          </pre>
        )}
      </Highlight>
    </div>
  );
}