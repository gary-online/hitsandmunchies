import React from 'react';
export interface PriceTagProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Price as number or string, e.g. 2.99 or "$2.99". */
  price: number | string;
  /** Small unit line, e.g. "12oz". */
  unit?: string;
  /** Label above, e.g. "COLD BEER". */
  label?: string;
  /** @default 'yellow' */
  accent?: 'yellow' | 'lime' | 'pink' | 'cyan';
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
}
/**
 * Loud price tag with fat numerals — the "lowest prices" hero element.
 * @startingPoint section="Core" subtitle="Big neon price tag" viewport="300x180"
 */
export function PriceTag(props: PriceTagProps): JSX.Element;
