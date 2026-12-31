# CodeBlock

Syntax-highlighted code sample with Soft Sigil cream chrome and a copy control.
Matches the emilyhumphrey.com article code block.

## Scope

One `CodeBlock` component. Callers pass raw source as `children` and a
`language`. highlight.js colors the sample on the client; the toolbar copies the
raw string (not the highlighted HTML).

## Requirements

- `children`: required string. Whitespace and indentation are preserved.
- `language`: `javascript | css | scss | xml | http`.
- `className`: optional class on the outer frame.
- Copy button shows `Copy` with `ICONS.COPY`, then `Copied` with `ICONS.CHECK`
  for about 2 seconds after a successful clipboard write.
- Pre is keyboard-focusable (`tabIndex={0}`) for horizontal scroll without a mouse.

## Decisions

- Folder layout matches `icon` / `text`: lowercase files, `types.ts`, `stories/`,
  `COMPONENT.md`.
- Syntax colors reuse Soft Sigil colorway tokens mixed toward `--color-ink`, same
  mapping as the site `CodeBlock`.
- highlight.js is a package dependency and registers only the five languages above.
- Copy uses the brand `Icon` primitive rather than inline SVG.

## Out of scope

- Line numbers
- Filename / language label in the toolbar
- Server-side / build-time highlighting
- Additional languages beyond the five registered here
- Colorway switching (always Soft Sigil cream chrome)
