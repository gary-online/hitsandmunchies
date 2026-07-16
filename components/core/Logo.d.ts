import React from 'react';
export interface LogoProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Rendered width in px (design size 2000×440; everything scales off this). @default 1000 */
  width?: number;
}
/**
 * Full digitized storefront-sign logo lockup.
 * @startingPoint section="Brand" subtitle="Full storefront-sign logo lockup" viewport="1000x220"
 */
export function Logo(props: LogoProps): JSX.Element;
