import hljs from 'highlight.js/lib/core';
import css from 'highlight.js/lib/languages/css';
import http from 'highlight.js/lib/languages/http';
import javascript from 'highlight.js/lib/languages/javascript';
import scss from 'highlight.js/lib/languages/scss';
import xml from 'highlight.js/lib/languages/xml';
import { useEffect, useState } from 'react';
import { Icon } from '../icon';
import { ICONS } from '../icon/options';
import styles from './code-block.module.css';
import type { CodeBlockProps } from './types';

hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('css', css);
hljs.registerLanguage('scss', scss);
hljs.registerLanguage('xml', xml);
hljs.registerLanguage('http', http);

export function CodeBlock({ children, language, className }: CodeBlockProps) {
  const [html, setHtml] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      setHtml(hljs.highlight(children, { language }).value);
    } catch {
      setHtml(null);
    }
  }, [children, language]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(children);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const rootClass = [styles.root, className].filter(Boolean).join(' ');

  return (
    <div className={rootClass}>
      <div className={styles.toolbar}>
        <button
          type="button"
          className={styles.copy}
          onClick={handleCopy}
          aria-label={copied ? 'Copied' : 'Copy code'}
        >
          <Icon
            name={copied ? ICONS.CHECK : ICONS.COPY}
            size="sm"
            className={styles.copyIcon}
          />
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      {/* Focusable so keyboard users can scroll long lines horizontally. */}
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: scrollable region */}
      <pre className={styles.pre} tabIndex={0}>
        {html === null ? (
          <code className={`${styles.code} language-${language}`}>
            {children}
          </code>
        ) : (
          <code
            className={`${styles.code} ${styles.hljs} language-${language}`}
            // highlight.js output from registered languages only (not user HTML).
            // biome-ignore lint/security/noDangerouslySetInnerHtml: hljs spans
            dangerouslySetInnerHTML={{ __html: html }}
          />
        )}
      </pre>
    </div>
  );
}
