import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'tube';
export type NeonAccent = 'pink' | 'cyan' | 'mint' | 'yellow';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  /** Visual treatment. @default 'primary' */
  variant?: ButtonVariant;
  /** Neon color. @default 'pink' */
  accent?: NeonAccent;
  /** @default 'md' */
  size?: ButtonSize;
  disabled?: boolean;
}

/**
 * Neon arcade action button — glowing tube border, glow intensifies on hover,
 * springs on press. Primary = solid neon on dark, tube = lit outline.
 * @startingPoint section="Core" subtitle="Neon action button" viewport="360x120"
 */
export function Button(props: ButtonProps): JSX.Element;
