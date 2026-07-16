import React from 'react';

/**
 * Neon toggle switch — the track lights up when on.
 */
export function Toggle({ checked = false, onChange, label, accent = 'lime', disabled = false, style, ...rest }) {
  const c = { lime: 'var(--neon-lime)', pink: 'var(--neon-pink)', cyan: 'var(--neon-cyan)', mint: 'var(--neon-mint)', yellow: 'var(--neon-yellow)' }[accent] || 'var(--neon-lime)';
  return (
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: 12, cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.45 : 1, ...style }}>
      <button
        type="button" role="switch" aria-checked={checked} disabled={disabled}
        onClick={() => !disabled && onChange && onChange(!checked)}
        style={{
          width: 52, height: 28, borderRadius: 'var(--radius-pill)', border: `var(--border-med) solid ${checked ? c : 'var(--ink-600)'}`,
          background: checked ? 'color-mix(in oklab, ' + c + ' 24%, transparent)' : 'var(--bg-sunk)',
          boxShadow: checked ? `0 0 10px color-mix(in oklab, ${c} 60%, transparent)` : 'none',
          position: 'relative', cursor: 'inherit', padding: 0,
          transition: 'all var(--dur-med) var(--ease-out)',
        }}
        {...rest}
      >
        <span style={{
          position: 'absolute', top: 2, left: checked ? 26 : 2, width: 20, height: 20, borderRadius: '50%',
          background: checked ? c : 'var(--smoke-500)', boxShadow: checked ? `0 0 8px ${c}` : 'none',
          transition: 'left var(--dur-med) var(--ease-arcade), background var(--dur-med)',
        }} />
      </button>
      {label && <span style={{ font: 'var(--weight-medium) var(--text-sm)/1 var(--font-body)', color: 'var(--text-body)' }}>{label}</span>}
    </label>
  );
}
