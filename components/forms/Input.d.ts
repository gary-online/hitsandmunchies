import React from 'react';
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  /** Focus-ring neon color. @default 'cyan' */
  accent?: 'cyan' | 'pink' | 'mint' | 'lime';
  /** Error message; turns the ring red. */
  error?: string;
}
/** Neon text input — dark field, glowing tube border on focus. */
export function Input(props: InputProps): JSX.Element;
