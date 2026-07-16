import React from 'react';
export type NeonColor = 'pink' | 'cyan' | 'mint' | 'lime' | 'yellow' | 'purple' | 'red' | 'orange';
export interface NeonSignProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  /** @default 'pink' */
  color?: NeonColor;
  /** 'neon' = Monoton tube face, 'display' = Bungee signage caps. @default 'neon' */
  font?: 'neon' | 'display';
  /** CSS font-size. @default '2.5rem' */
  size?: string;
  /** Occasional tube flicker. @default false */
  flicker?: boolean;
  as?: keyof JSX.IntrinsicElements;
}
/**
 * Glowing neon-tube text — the brand's signature sign treatment.
 * @startingPoint section="Core" subtitle="Glowing neon-tube headline" viewport="480x160"
 */
export function NeonSign(props: NeonSignProps): JSX.Element;
