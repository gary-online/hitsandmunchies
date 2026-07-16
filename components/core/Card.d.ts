import React from 'react';
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  /** Tube-border neon color. @default 'pink' */
  accent?: 'pink' | 'cyan' | 'mint' | 'yellow' | 'purple';
  /** Background texture. @default 'none' */
  texture?: 'none' | 'carpet' | 'scanlines';
  /** Lift + brighten on hover. @default false */
  interactive?: boolean;
  /** @default true */
  padded?: boolean;
}
/**
 * Lit panel — dark surface with a glowing neon-tube border.
 * @startingPoint section="Core" subtitle="Neon tube-border panel" viewport="420x260"
 */
export function Card(props: CardProps): JSX.Element;
