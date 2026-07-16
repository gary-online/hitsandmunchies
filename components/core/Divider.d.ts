import React from 'react';
export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** @default 'purple' */
  accent?: 'pink' | 'cyan' | 'mint' | 'lime' | 'yellow' | 'purple';
  /** @default false */
  vertical?: boolean;
}
/** Glowing neon rule / section divider. */
export function Divider(props: DividerProps): JSX.Element;
