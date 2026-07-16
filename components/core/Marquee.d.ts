import React from 'react';
export interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  /** Seconds per loop (lower = faster). @default 30 */
  speed?: number;
  /** @default 'yellow' */
  accent?: 'yellow' | 'pink' | 'cyan' | 'lime' | 'mint';
  /** Glyph between items. @default '★' */
  separator?: string;
}
/**
 * Scrolling neon deal-crawl ticker.
 * @startingPoint section="Core" subtitle="Scrolling neon ticker" viewport="700x60"
 */
export function Marquee(props: MarqueeProps): JSX.Element;
