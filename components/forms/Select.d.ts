import React from 'react';
export type SelectOption = string | { value: string; label: string };
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  /** @default 'mint' */
  accent?: 'cyan' | 'pink' | 'mint' | 'lime';
  options: SelectOption[];
}
/** Neon select — styled native select with a glowing focus tube. */
export function Select(props: SelectProps): JSX.Element;
