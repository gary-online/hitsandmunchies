import React from 'react';
export interface WordmarkProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
  /** Show "THE ST PETE ORIGINAL" strapline. @default true */
  strapline?: boolean;
  /** Neon glow. @default true */
  glow?: boolean;
}
/**
 * Type-only brand wordmark (no logo vector exists — see readme).
 * @startingPoint section="Brand" subtitle="Hits & Munchies wordmark" viewport="440x160"
 */
export function Wordmark(props: WordmarkProps): JSX.Element;
