import React from 'react';
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  /** @default 'pink' */
  accent?: 'pink' | 'cyan' | 'mint' | 'lime' | 'yellow' | 'purple' | 'red';
  /** @default 'solid' */
  variant?: 'solid' | 'outline';
}
/** Small neon category/status chip (pill). */
export function Badge(props: BadgeProps): JSX.Element;
