export const codeBlockLanguages = [
  'javascript',
  'css',
  'scss',
  'xml',
  'http',
] as const;

export type CodeBlockLanguage = (typeof codeBlockLanguages)[number];

export type CodeBlockProps = {
  /** Raw source to display and copy. Whitespace is preserved. */
  children: string;
  /** highlight.js language id. */
  language: CodeBlockLanguage;
  className?: string;
};
