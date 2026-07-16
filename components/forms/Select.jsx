import React, { useState } from 'react';

/**
 * Neon select — styled native select with a glowing focus tube.
 */
export function Select({ label, accent = 'mint', options = [], style, id, ...rest }) {
  const [focus, setFocus] = useState(false);
  const c = { cyan: 'var(--neon-cyan)', pink: 'var(--neon-pink)', mint: 'var(--neon-mint)', lime: 'var(--neon-lime)' }[accent] || 'var(--neon-mint)';
  const selId = id || (label ? 'sel-' + label.replace(/\s+/g, '-').toLowerCase() : undefined);
  return (
    <label htmlFor={selId} style={{ display: 'flex', flexDirection: 'column', gap: 6, ...style }}>
      {label && (
        <span style={{ font: 'var(--weight-medium) var(--text-2xs)/1 var(--font-body)', letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{label}</span>
      )}
      <div style={{ position: 'relative' }}>
        <select
          id={selId}
          onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
          style={{
            appearance: 'none', WebkitAppearance: 'none', width: '100%',
            font: 'var(--weight-normal) var(--text-md)/1.2 var(--font-body)',
            color: 'var(--text-strong)', background: 'var(--bg-sunk)',
            border: `var(--border-med) solid ${focus ? c : 'var(--ink-600)'}`,
            borderRadius: 'var(--radius-md)', padding: '12px 40px 12px 14px', outline: 'none', cursor: 'pointer',
            boxShadow: focus ? `0 0 8px color-mix(in oklab, ${c} 60%, transparent)` : 'none',
            transition: 'border-color var(--dur-med), box-shadow var(--dur-med)',
          }}
          {...rest}
        >
          {options.map((o) => {
            const val = typeof o === 'string' ? o : o.value;
            const lab = typeof o === 'string' ? o : o.label;
            return <option key={val} value={val} style={{ background: 'var(--ink-800)', color: 'var(--text-strong)' }}>{lab}</option>;
          })}
        </select>
        <span aria-hidden style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', color: c, pointerEvents: 'none', textShadow: `0 0 6px ${c}` }}>▾</span>
      </div>
    </label>
  );
}
