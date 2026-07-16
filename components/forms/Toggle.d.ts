import React from 'react';
export interface ToggleProps {
  checked?: boolean;
  onChange?: (next: boolean) => void;
  label?: string;
  /** @default 'lime' */
  accent?: 'lime' | 'pink' | 'cyan' | 'mint' | 'yellow';
  disabled?: boolean;
  style?: React.CSSProperties;
}
/** Neon toggle switch — the track lights up when on. */
export function Toggle(props: ToggleProps): JSX.Element;
