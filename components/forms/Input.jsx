import React, { useState } from 'react';

/**
 * Neon text input — dark field, glowing tube border on focus.
 */
export function Input({ label, accent = 'cyan', error, style, id, ...rest }) {
  const [focus, setFocus] = useState(false);
  const c = { cyan: 'var(--neon-cyan)', pink: 'var(--neon-pink)', mint: 'var(--neon-mint)', lime: 'var(--neon-lime)' }[accent] || 'var(--neon-cyan)';
  const ring = error ? 'var(--neon-red)' : c;
  const inputId = id || (label ? 'in-' + label.replace(/\s+/g, '-').toLowerCase() : undefined);
  return (
    <label htmlFor={inputId} style={{ display: 'flex', flexDirection: 'column', gap: 6, ...style }}>
      {label && (
        <span style={{ font: 'var(--weight-medium) var(--text-2xs)/1 var(--font-body)', letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{label}</span>
      )}
      <input
        id={inputId}
        onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
        style={{
          font: 'var(--weight-normal) var(--text-md)/1.2 var(--font-body)',
          color: 'var(--text-strong)', background: 'var(--bg-sunk)',
          border: `var(--border-med) solid ${focus ? ring : 'var(--ink-600)'}`,
          borderRadius: 'var(--radius-md)', padding: '12px 14px', outline: 'none',
          boxShadow: focus ? `0 0 8px color-mix(in oklab, ${ring} 60%, transparent)` : 'none',
          transition: 'border-color var(--dur-med), box-shadow var(--dur-med)',
        }}
        {...rest}
      />
      {error && <span style={{ font: 'var(--weight-medium) var(--text-2xs)/1 var(--font-body)', color: 'var(--neon-red)' }}>{error}</span>}
    </label>
  );
}
