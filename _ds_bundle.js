/* @ds-bundle: {"format":4,"namespace":"HitsMunchiesDesignSystem_ec6f4b","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Divider","sourcePath":"components/core/Divider.jsx"},{"name":"Logo","sourcePath":"components/core/Logo.jsx"},{"name":"Marquee","sourcePath":"components/core/Marquee.jsx"},{"name":"NeonSign","sourcePath":"components/core/NeonSign.jsx"},{"name":"PriceTag","sourcePath":"components/core/PriceTag.jsx"},{"name":"Wordmark","sourcePath":"components/core/Wordmark.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Toggle","sourcePath":"components/forms/Toggle.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"5f103beec703","components/core/Button.jsx":"49b9ed724f57","components/core/Card.jsx":"e4fa9fede8a0","components/core/Divider.jsx":"f8394526d388","components/core/Logo.jsx":"2d40a8a19928","components/core/Marquee.jsx":"19f19f25cb0c","components/core/NeonSign.jsx":"032bab74d866","components/core/PriceTag.jsx":"90063fd0070d","components/core/Wordmark.jsx":"de99d1d2e660","components/forms/Input.jsx":"938b8d08985f","components/forms/Select.jsx":"3e0f234e076e","components/forms/Toggle.jsx":"002d284d5dcc","ui_kits/signage/SignageBoard.jsx":"205c4c8a08fe","ui_kits/website/App.jsx":"65d55d3b8ca4","ui_kits/website/DealsScreen.jsx":"bf8b02b3f798","ui_kits/website/HomeScreen.jsx":"8b8fb4e9ee44","ui_kits/website/MenuScreen.jsx":"257dbf7fcf30","ui_kits/website/TopBar.jsx":"5ec7a6a65a49"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.HitsMunchiesDesignSystem_ec6f4b = window.HitsMunchiesDesignSystem_ec6f4b || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const A = {
  pink: 'var(--neon-pink)',
  cyan: 'var(--neon-cyan)',
  mint: 'var(--neon-mint)',
  lime: 'var(--neon-lime)',
  yellow: 'var(--neon-yellow)',
  purple: 'var(--neon-purple)',
  red: 'var(--neon-red)'
};

/**
 * Small neon status/category chip — pill by default. Solid or outline (tube).
 */
function Badge({
  children,
  accent = 'pink',
  variant = 'solid',
  style,
  ...rest
}) {
  const c = A[accent] || A.pink;
  const solid = variant === 'solid';
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      font: 'var(--weight-normal) var(--text-2xs)/1 var(--font-display)',
      letterSpacing: 'var(--tracking-wide)',
      textTransform: 'uppercase',
      padding: '6px 12px',
      borderRadius: 'var(--radius-pill)',
      border: `var(--border-med) solid ${c}`,
      background: solid ? c : 'transparent',
      color: solid ? 'var(--ink-900)' : c,
      textShadow: solid ? 'none' : `0 0 8px color-mix(in oklab, ${c} 70%, transparent)`,
      boxShadow: `0 0 8px color-mix(in oklab, ${c} 45%, transparent)`,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
const ACCENTS = {
  pink: {
    c: 'var(--neon-pink)',
    glow: 'var(--glow-pink)',
    box: 'var(--box-glow-pink)'
  },
  cyan: {
    c: 'var(--neon-cyan)',
    glow: 'var(--glow-cyan)',
    box: 'var(--box-glow-cyan)'
  },
  mint: {
    c: 'var(--neon-mint)',
    glow: 'var(--glow-mint)',
    box: 'var(--box-glow-mint)'
  },
  yellow: {
    c: 'var(--neon-yellow)',
    glow: 'var(--glow-yellow)',
    box: 'var(--box-glow-yellow)'
  }
};
const SIZES = {
  sm: {
    pad: '8px 16px',
    fs: 'var(--text-xs)'
  },
  md: {
    pad: '13px 26px',
    fs: 'var(--text-sm)'
  },
  lg: {
    pad: '18px 38px',
    fs: 'var(--text-lg)'
  }
};

/**
 * Hits & Munchies neon action button. Chunky arcade signage type,
 * glowing tube border; glow intensifies on hover, shrinks on press.
 */
function Button({
  children,
  variant = 'primary',
  // 'primary' | 'secondary' | 'ghost' | 'tube'
  accent = 'pink',
  // 'pink' | 'cyan' | 'mint' | 'yellow'
  size = 'md',
  disabled = false,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);
  const a = ACCENTS[accent] || ACCENTS.pink;
  const s = SIZES[size] || SIZES.md;
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    font: `var(--weight-normal) ${s.fs}/1 var(--font-display)`,
    letterSpacing: 'var(--tracking-wide)',
    textTransform: 'uppercase',
    padding: s.pad,
    borderRadius: 'var(--radius-md)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    border: `var(--border-tube) solid ${a.c}`,
    background: 'transparent',
    color: a.c,
    transition: 'transform var(--dur-fast) var(--ease-arcade), box-shadow var(--dur-med) var(--ease-out), background var(--dur-med), color var(--dur-med)',
    transform: down ? 'scale(0.96)' : 'scale(1)',
    WebkitTapHighlightColor: 'transparent',
    opacity: disabled ? 0.4 : 1,
    filter: disabled ? 'grayscale(0.5)' : 'none'
  };
  const variants = {
    primary: {
      background: a.c,
      color: 'var(--ink-900)',
      fontWeight: 700,
      boxShadow: hover && !disabled ? a.box : `0 0 6px ${a.c}`
    },
    secondary: {
      color: a.c,
      background: 'color-mix(in oklab, ' + a.c + ' 14%, transparent)',
      boxShadow: hover && !disabled ? a.box : 'none'
    },
    ghost: {
      border: 'var(--border-med) solid transparent',
      color: a.c,
      background: 'transparent',
      textShadow: hover && !disabled ? a.glow : 'none'
    },
    tube: {
      color: a.c,
      background: 'var(--ink-900)',
      textShadow: a.glow,
      boxShadow: hover && !disabled ? a.box : `0 0 5px ${a.c}`
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setDown(false);
    },
    onMouseDown: () => setDown(true),
    onMouseUp: () => setDown(false),
    style: {
      ...base,
      ...variants[variant],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
const A = {
  pink: {
    c: 'var(--neon-pink)',
    box: 'var(--box-glow-pink)'
  },
  cyan: {
    c: 'var(--neon-cyan)',
    box: 'var(--box-glow-cyan)'
  },
  mint: {
    c: 'var(--neon-mint)',
    box: 'var(--box-glow-mint)'
  },
  yellow: {
    c: 'var(--neon-yellow)',
    box: 'var(--box-glow-yellow)'
  },
  purple: {
    c: 'var(--neon-purple)',
    box: '0 0 8px var(--neon-purple), 0 0 20px color-mix(in oklab, var(--neon-purple) 55%, transparent)'
  }
};

/**
 * Lit panel — dark surface with a glowing neon-tube border. The glow IS the
 * elevation. Optional carpet/scanline texture and hover buzz.
 */
function Card({
  children,
  accent = 'pink',
  texture = 'none',
  interactive = false,
  padded = true,
  style,
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const a = A[accent] || A.pink;
  const tex = {
    none: 'none',
    carpet: 'var(--pattern-carpet)',
    scanlines: 'var(--pattern-scanlines)'
  }[texture];
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      position: 'relative',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      background: 'var(--surface-card)',
      border: `var(--border-tube) solid ${a.c}`,
      boxShadow: interactive && hover ? a.box : `0 0 6px color-mix(in oklab, ${a.c} 55%, transparent), var(--shadow-md)`,
      padding: padded ? 'var(--space-6)' : 0,
      transition: 'box-shadow var(--dur-med) var(--ease-out), transform var(--dur-med) var(--ease-arcade)',
      transform: interactive && hover ? 'translateY(-3px)' : 'none',
      cursor: interactive ? 'pointer' : 'default',
      ...style
    }
  }, rest), tex !== 'none' && /*#__PURE__*/React.createElement("div", {
    "aria-hidden": true,
    style: {
      position: 'absolute',
      inset: 0,
      background: tex,
      backgroundSize: texture === 'carpet' ? 'var(--pattern-carpet-size)' : 'auto',
      opacity: texture === 'carpet' ? 0.14 : 0.5,
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, children));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Divider.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Glowing neon rule / section divider. Horizontal by default.
 */
function Divider({
  accent = 'purple',
  vertical = false,
  style,
  ...rest
}) {
  const c = {
    pink: 'var(--neon-pink)',
    cyan: 'var(--neon-cyan)',
    mint: 'var(--neon-mint)',
    lime: 'var(--neon-lime)',
    yellow: 'var(--neon-yellow)',
    purple: 'var(--neon-purple)'
  }[accent] || 'var(--neon-purple)';
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "separator",
    style: vertical ? {
      width: 2,
      alignSelf: 'stretch',
      background: c,
      boxShadow: `0 0 8px ${c}`,
      ...style
    } : {
      height: 2,
      width: '100%',
      border: 0,
      background: `linear-gradient(90deg, transparent, ${c} 20%, ${c} 80%, transparent)`,
      boxShadow: `0 0 8px color-mix(in oklab, ${c} 60%, transparent)`,
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Divider });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Divider.jsx", error: String((e && e.message) || e) }); }

// components/core/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SMOKE = [['S', 'red', -4], ['M', 'orange', 3], ['O', 'yellow', -3], ['K', 'red', 4], ['E', 'orange', -2]];
const SHOP = [['S', 'lime', 3], ['H', 'orange', -3], ['O', 'lime', 4], ['P', 'red', -2]];
const MUNCHIE = [['M', 'yellow', -3], ['U', 'orange', 3], ['N', 'yellow', -4], ['C', 'red', 2], ['H', 'yellow', -2], ['I', 'orange', 3], ['E', 'red', -3]];
const MART = [['M', 'lime', 3], ['A', 'orange', -3], ['R', 'lime', 4], ['T', 'red', -2]];
function tube(color, u) {
  return {
    color: `var(--neon-${color})`,
    textShadow: `0 0 ${3 * u}px #fff8, 0 0 ${12 * u}px var(--neon-${color})`
  };
}

/**
 * Full Hits & Munchies storefront-sign logo lockup, digitized. Scales to `width`
 * (design width 2000×440). Everything sizes off one derived unit.
 */
function Logo({
  width = 1000,
  style,
  ...rest
}) {
  const u = width / 2000;
  const side = (rows, rot) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 2 * u,
      fontFamily: 'var(--font-display)',
      transform: `rotate(${rot}deg)`,
      zIndex: 1
    }
  }, rows.map((row, ri) => /*#__PURE__*/React.createElement("div", {
    key: ri,
    style: {
      display: 'flex'
    }
  }, row.map(([ch, c, dy], i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      fontSize: 66 * u,
      lineHeight: 0.86,
      padding: `0 ${1 * u}px`,
      transform: `translateY(${dy * u}px)`,
      ...tube(c, u)
    }
  }, ch)))));
  const seg = grad => /*#__PURE__*/React.createElement("span", {
    style: {
      height: 3 * u,
      flex: 1,
      maxWidth: 120 * u,
      borderRadius: 3 * u,
      background: `var(--neon-${grad})`,
      boxShadow: `0 0 ${7 * u}px var(--neon-${grad})`
    }
  });
  const rule = (text, grad, edge) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 20 * u,
      width: '100%',
      justifyContent: 'center'
    }
  }, seg(grad), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 700,
      letterSpacing: '0.22em',
      fontSize: 40 * u,
      whiteSpace: 'nowrap',
      color: 'var(--neon-pink)',
      textShadow: `0 0 ${6 * u}px color-mix(in oklab, var(--neon-pink) 70%, transparent)`,
      paddingLeft: '0.22em'
    }
  }, text), seg(grad));
  const mint = {
    fontSize: 138 * u,
    color: 'var(--neon-mint)',
    textShadow: `0 0 ${3 * u}px #fff8, 0 0 ${14 * u}px color-mix(in oklab, var(--neon-mint) 75%, transparent), 0 0 ${30 * u}px color-mix(in oklab, var(--neon-mint) 45%, transparent)`
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: 'relative',
      width,
      height: 440 * u,
      background: '#0b0b0d',
      borderRadius: 12 * u,
      display: 'grid',
      gridTemplateColumns: '23% 1fr 23%',
      alignItems: 'center',
      overflow: 'hidden',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    "aria-hidden": true,
    style: {
      position: 'absolute',
      left: 26 * u,
      right: 26 * u,
      top: 20 * u,
      height: 3 * u,
      borderRadius: 3 * u,
      background: 'var(--neon-mint)',
      boxShadow: `0 0 ${8 * u}px var(--neon-mint), 0 0 ${18 * u}px color-mix(in oklab, var(--neon-mint) 60%, transparent)`
    }
  }), /*#__PURE__*/React.createElement("div", {
    "aria-hidden": true,
    style: {
      position: 'absolute',
      left: 26 * u,
      right: 26 * u,
      bottom: 20 * u,
      height: 3 * u,
      borderRadius: 3 * u,
      background: 'var(--neon-purple)',
      boxShadow: `0 0 ${8 * u}px var(--neon-purple), 0 0 ${18 * u}px color-mix(in oklab, var(--neon-purple) 60%, transparent)`
    }
  }), side([SMOKE, SHOP], -1), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8 * u,
      padding: `0 ${10 * u}px`,
      zIndex: 1
    }
  }, rule('CONVENIENCE STORE', 'mint'), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Anton', var(--font-display)",
      lineHeight: 0.8,
      letterSpacing: '-0.01em'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: mint
  }, "HITS"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "Georgia, 'Times New Roman', serif",
      fontStyle: 'italic',
      fontWeight: 700,
      fontSize: 92 * u,
      color: 'var(--neon-purple)',
      textShadow: `0 0 ${8 * u}px color-mix(in oklab, var(--neon-purple) 80%, transparent)`,
      margin: `0 ${-4 * u}px`,
      transform: `translateY(${4 * u}px)`
    }
  }, "&"), /*#__PURE__*/React.createElement("span", {
    style: mint
  }, "MUNCHIES")), rule('THE ST PETE ORIGINAL', 'purple')), side([MUNCHIE, MART], 1));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Logo.jsx", error: String((e && e.message) || e) }); }

// components/core/Marquee.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Scrolling neon marquee ticker — the bottom-of-store deal crawl.
 * Duplicates children so the loop is seamless.
 */
function Marquee({
  children,
  speed = 30,
  accent = 'yellow',
  separator = '★',
  style,
  ...rest
}) {
  const c = {
    yellow: 'var(--neon-yellow)',
    pink: 'var(--neon-pink)',
    cyan: 'var(--neon-cyan)',
    lime: 'var(--neon-lime)',
    mint: 'var(--neon-mint)'
  }[accent] || 'var(--neon-yellow)';
  const items = React.Children.toArray(children);
  const strip = key => /*#__PURE__*/React.createElement("div", {
    key: key,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-8)',
      paddingRight: 'var(--space-8)',
      flexShrink: 0
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center'
    }
  }, it), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": true,
    style: {
      color: c,
      textShadow: `0 0 8px ${c}`
    }
  }, separator))));
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      overflow: 'hidden',
      width: '100%',
      background: 'var(--bg-sunk)',
      borderTop: `var(--border-med) solid ${c}`,
      borderBottom: `var(--border-med) solid ${c}`,
      padding: '10px 0',
      font: 'var(--weight-normal) var(--text-sm)/1 var(--font-display)',
      letterSpacing: 'var(--tracking-wide)',
      textTransform: 'uppercase',
      color: c,
      textShadow: `0 0 6px color-mix(in oklab, ${c} 60%, transparent)`,
      boxShadow: `inset 0 0 24px color-mix(in oklab, ${c} 20%, transparent)`,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      width: 'max-content',
      animation: `hm-marquee ${speed}s linear infinite`
    }
  }, strip('a'), strip('b')));
}
Object.assign(__ds_scope, { Marquee });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Marquee.jsx", error: String((e && e.message) || e) }); }

// components/core/NeonSign.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const COLORS = {
  pink: 'var(--neon-pink)',
  cyan: 'var(--neon-cyan)',
  mint: 'var(--neon-mint)',
  lime: 'var(--neon-lime)',
  yellow: 'var(--neon-yellow)',
  purple: 'var(--neon-purple)',
  red: 'var(--neon-red)',
  orange: 'var(--neon-orange)'
};
const GLOWS = {
  pink: 'var(--glow-pink)',
  cyan: 'var(--glow-cyan)',
  mint: 'var(--glow-mint)',
  lime: 'var(--glow-lime)',
  yellow: 'var(--glow-yellow)',
  purple: 'var(--glow-purple)',
  red: 'var(--glow-red)',
  orange: 'var(--glow-pink)'
};

/**
 * Glowing neon-tube text — the store's signature sign. Renders text in the
 * neon (Monoton) or display (Bungee) font with a layered glow. Optional flicker.
 */
function NeonSign({
  children,
  color = 'pink',
  font = 'neon',
  size = '2.5rem',
  flicker = false,
  as: Tag = 'span',
  style,
  ...rest
}) {
  const c = COLORS[color] || COLORS.pink;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    style: {
      fontFamily: font === 'neon' ? 'var(--font-neon)' : 'var(--font-display)',
      fontSize: size,
      lineHeight: 1.05,
      color: c,
      textShadow: GLOWS[color] || GLOWS.pink,
      letterSpacing: font === 'neon' ? '0.02em' : 'var(--tracking-wide)',
      textTransform: font === 'neon' ? 'none' : 'uppercase',
      display: 'inline-block',
      animation: flicker ? 'hm-flicker 4s infinite steps(1)' : 'none',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { NeonSign });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/NeonSign.jsx", error: String((e && e.message) || e) }); }

// components/core/PriceTag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Loud price tag — fat Archivo numerals, the store's "lowest prices" hero.
 * Splits a price into dollars + cents; optional unit line ("12oz") and label.
 */
function PriceTag({
  price,
  unit,
  label,
  accent = 'yellow',
  size = 'md',
  style,
  ...rest
}) {
  const c = {
    yellow: 'var(--neon-yellow)',
    lime: 'var(--neon-lime)',
    pink: 'var(--neon-pink)',
    cyan: 'var(--neon-cyan)'
  }[accent] || 'var(--neon-yellow)';
  const fs = {
    sm: 26,
    md: 44,
    lg: 72
  }[size] || 44;
  const [dollars, cents] = String(price).replace(/^\$/, '').split('.');
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: 2,
      ...style
    }
  }, rest), label && /*#__PURE__*/React.createElement("span", {
    style: {
      font: `var(--weight-normal) ${Math.max(10, fs * 0.24)}px/1 var(--font-display)`,
      letterSpacing: 'var(--tracking-wide)',
      textTransform: 'uppercase',
      color: 'var(--text-body)'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'flex-start',
      color: c,
      fontFamily: 'var(--font-price)',
      fontWeight: 900,
      lineHeight: 0.85,
      textShadow: `0 0 8px color-mix(in oklab, ${c} 60%, transparent)`
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: fs * 0.5,
      marginTop: fs * 0.06
    }
  }, "$"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: fs
    }
  }, dollars), cents != null && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: fs * 0.5,
      marginTop: fs * 0.06
    }
  }, ".", cents)), unit && /*#__PURE__*/React.createElement("span", {
    style: {
      font: `var(--weight-medium) ${Math.max(9, fs * 0.22)}px/1 var(--font-body)`,
      color: 'var(--text-muted)',
      letterSpacing: 'var(--tracking-wide)',
      textTransform: 'uppercase'
    }
  }, unit));
}
Object.assign(__ds_scope, { PriceTag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/PriceTag.jsx", error: String((e && e.message) || e) }); }

// components/core/Wordmark.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * The Hits & Munchies wordmark, rendered in type (no logo vector exists).
 * Mint "HITS & MUNCHIES" + optional pink "THE ST PETE ORIGINAL" strapline.
 */
function Wordmark({
  size = 'md',
  strapline = true,
  glow = true,
  style,
  ...rest
}) {
  const scale = {
    sm: 22,
    md: 40,
    lg: 72
  }[size] || 40;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      flexDirection: 'column',
      alignItems: 'center',
      lineHeight: 0.95,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: scale,
      color: 'var(--neon-mint)',
      textShadow: glow ? 'var(--glow-mint)' : 'none',
      letterSpacing: '0.01em',
      textTransform: 'uppercase'
    }
  }, "Hits", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--neon-pink)',
      textShadow: glow ? 'var(--glow-pink)' : 'none'
    }
  }, " & "), "Munchies"), strapline && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 700,
      fontSize: Math.max(9, scale * 0.19),
      letterSpacing: 'var(--tracking-mega)',
      color: 'var(--neon-pink)',
      textShadow: glow ? 'var(--glow-pink)' : 'none',
      marginTop: scale * 0.16,
      textTransform: 'uppercase'
    }
  }, "The St Pete Original"));
}
Object.assign(__ds_scope, { Wordmark });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Wordmark.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * Neon text input — dark field, glowing tube border on focus.
 */
function Input({
  label,
  accent = 'cyan',
  error,
  style,
  id,
  ...rest
}) {
  const [focus, setFocus] = useState(false);
  const c = {
    cyan: 'var(--neon-cyan)',
    pink: 'var(--neon-pink)',
    mint: 'var(--neon-mint)',
    lime: 'var(--neon-lime)'
  }[accent] || 'var(--neon-cyan)';
  const ring = error ? 'var(--neon-red)' : c;
  const inputId = id || (label ? 'in-' + label.replace(/\s+/g, '-').toLowerCase() : undefined);
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--weight-medium) var(--text-2xs)/1 var(--font-body)',
      letterSpacing: 'var(--tracking-wide)',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, label), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      font: 'var(--weight-normal) var(--text-md)/1.2 var(--font-body)',
      color: 'var(--text-strong)',
      background: 'var(--bg-sunk)',
      border: `var(--border-med) solid ${focus ? ring : 'var(--ink-600)'}`,
      borderRadius: 'var(--radius-md)',
      padding: '12px 14px',
      outline: 'none',
      boxShadow: focus ? `0 0 8px color-mix(in oklab, ${ring} 60%, transparent)` : 'none',
      transition: 'border-color var(--dur-med), box-shadow var(--dur-med)'
    }
  }, rest)), error && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--weight-medium) var(--text-2xs)/1 var(--font-body)',
      color: 'var(--neon-red)'
    }
  }, error));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * Neon select — styled native select with a glowing focus tube.
 */
function Select({
  label,
  accent = 'mint',
  options = [],
  style,
  id,
  ...rest
}) {
  const [focus, setFocus] = useState(false);
  const c = {
    cyan: 'var(--neon-cyan)',
    pink: 'var(--neon-pink)',
    mint: 'var(--neon-mint)',
    lime: 'var(--neon-lime)'
  }[accent] || 'var(--neon-mint)';
  const selId = id || (label ? 'sel-' + label.replace(/\s+/g, '-').toLowerCase() : undefined);
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: selId,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--weight-medium) var(--text-2xs)/1 var(--font-body)',
      letterSpacing: 'var(--tracking-wide)',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: selId,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      appearance: 'none',
      WebkitAppearance: 'none',
      width: '100%',
      font: 'var(--weight-normal) var(--text-md)/1.2 var(--font-body)',
      color: 'var(--text-strong)',
      background: 'var(--bg-sunk)',
      border: `var(--border-med) solid ${focus ? c : 'var(--ink-600)'}`,
      borderRadius: 'var(--radius-md)',
      padding: '12px 40px 12px 14px',
      outline: 'none',
      cursor: 'pointer',
      boxShadow: focus ? `0 0 8px color-mix(in oklab, ${c} 60%, transparent)` : 'none',
      transition: 'border-color var(--dur-med), box-shadow var(--dur-med)'
    }
  }, rest), options.map(o => {
    const val = typeof o === 'string' ? o : o.value;
    const lab = typeof o === 'string' ? o : o.label;
    return /*#__PURE__*/React.createElement("option", {
      key: val,
      value: val,
      style: {
        background: 'var(--ink-800)',
        color: 'var(--text-strong)'
      }
    }, lab);
  })), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": true,
    style: {
      position: 'absolute',
      right: 14,
      top: '50%',
      transform: 'translateY(-50%)',
      color: c,
      pointerEvents: 'none',
      textShadow: `0 0 6px ${c}`
    }
  }, "\u25BE")));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Toggle.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Neon toggle switch — the track lights up when on.
 */
function Toggle({
  checked = false,
  onChange,
  label,
  accent = 'lime',
  disabled = false,
  style,
  ...rest
}) {
  const c = {
    lime: 'var(--neon-lime)',
    pink: 'var(--neon-pink)',
    cyan: 'var(--neon-cyan)',
    mint: 'var(--neon-mint)',
    yellow: 'var(--neon-yellow)'
  }[accent] || 'var(--neon-lime)';
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.45 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    role: "switch",
    "aria-checked": checked,
    disabled: disabled,
    onClick: () => !disabled && onChange && onChange(!checked),
    style: {
      width: 52,
      height: 28,
      borderRadius: 'var(--radius-pill)',
      border: `var(--border-med) solid ${checked ? c : 'var(--ink-600)'}`,
      background: checked ? 'color-mix(in oklab, ' + c + ' 24%, transparent)' : 'var(--bg-sunk)',
      boxShadow: checked ? `0 0 10px color-mix(in oklab, ${c} 60%, transparent)` : 'none',
      position: 'relative',
      cursor: 'inherit',
      padding: 0,
      transition: 'all var(--dur-med) var(--ease-out)'
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 2,
      left: checked ? 26 : 2,
      width: 20,
      height: 20,
      borderRadius: '50%',
      background: checked ? c : 'var(--smoke-500)',
      boxShadow: checked ? `0 0 8px ${c}` : 'none',
      transition: 'left var(--dur-med) var(--ease-arcade), background var(--dur-med)'
    }
  })), label && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--weight-medium) var(--text-sm)/1 var(--font-body)',
      color: 'var(--text-body)'
    }
  }, label));
}
Object.assign(__ds_scope, { Toggle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Toggle.jsx", error: String((e && e.message) || e) }); }

// ui_kits/signage/SignageBoard.jsx
try { (() => {
/* global React */
(function () {
  const NS = window.HitsMunchiesDesignSystem_ec6f4b;
  const BOARDS = [{
    kicker: 'Ice cold',
    title: 'Energy Seltzer',
    accent: 'cyan',
    price: 2.99,
    unit: '12oz can',
    foot: 'or $4.99 / 25oz tallboy'
  }, {
    kicker: 'Candy wall',
    title: 'Chamoy Rings',
    accent: 'pink',
    price: 4.29,
    unit: 'big bag',
    foot: 'watermelon · peach · mango'
  }, {
    kicker: 'Grab & go',
    title: 'AriZona Tea',
    accent: 'yellow',
    price: 0.99,
    unit: '23oz can',
    foot: 'every flavor, every day'
  }, {
    kicker: 'Stay up',
    title: 'Monster 4-Pack',
    accent: 'lime',
    price: 7.99,
    unit: '4 × 16oz',
    foot: 'the whole night, sorted'
  }];
  function SignageBoard() {
    const {
      NeonSign,
      Badge,
      PriceTag,
      Marquee,
      Wordmark,
      Divider
    } = NS;
    const [i, setI] = React.useState(0);
    const [now, setNow] = React.useState(new Date());
    React.useEffect(() => {
      const t = setInterval(() => setI(v => (v + 1) % BOARDS.length), 4200);
      const c = setInterval(() => setNow(new Date()), 1000 * 20);
      return () => {
        clearInterval(t);
        clearInterval(c);
      };
    }, []);
    const b = BOARDS[i];
    const time = now.toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit'
    });
    return /*#__PURE__*/React.createElement("div", {
      style: {
        width: 1280,
        height: 720,
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--ink-900)',
        display: 'flex',
        flexDirection: 'column',
        border: '3px solid var(--neon-purple)',
        boxShadow: 'var(--box-glow-pink)',
        fontFamily: 'var(--font-body)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      "aria-hidden": true,
      style: {
        position: 'absolute',
        inset: 0,
        background: 'var(--pattern-carpet)',
        backgroundSize: '150px 150px',
        opacity: 0.16
      }
    }), /*#__PURE__*/React.createElement("div", {
      "aria-hidden": true,
      style: {
        position: 'absolute',
        inset: 0,
        background: 'var(--pattern-scanlines)',
        opacity: 0.5,
        pointerEvents: 'none'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '26px 40px 0'
      }
    }, /*#__PURE__*/React.createElement(Wordmark, {
      size: "sm",
      strapline: false
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 22
      }
    }, /*#__PURE__*/React.createElement(NeonSign, {
      color: "lime",
      font: "display",
      size: "1.5rem",
      flicker: true
    }, "Open"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-price)',
        fontWeight: 800,
        color: 'var(--neon-cyan)',
        fontSize: 28,
        textShadow: 'var(--glow-cyan)'
      }
    }, time))), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: '0 40px'
      }
    }, /*#__PURE__*/React.createElement(Badge, {
      accent: b.accent
    }, b.kicker), /*#__PURE__*/React.createElement("div", {
      style: {
        margin: '20px 0 4px'
      }
    }, /*#__PURE__*/React.createElement(NeonSign, {
      color: b.accent,
      font: "display",
      size: "4.4rem"
    }, b.title)), /*#__PURE__*/React.createElement("div", {
      style: {
        transform: 'scale(1.7)',
        margin: '46px 0 40px'
      }
    }, /*#__PURE__*/React.createElement(PriceTag, {
      price: b.price,
      unit: b.unit,
      accent: b.accent === 'cyan' ? 'cyan' : b.accent === 'pink' ? 'pink' : b.accent === 'lime' ? 'lime' : 'yellow',
      size: "lg"
    })), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        color: 'var(--text-body)',
        fontSize: 'var(--text-lg)',
        textTransform: 'uppercase',
        letterSpacing: 'var(--tracking-wide)',
        fontFamily: 'var(--font-display)'
      }
    }, b.foot), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 10,
        marginTop: 30
      }
    }, BOARDS.map((_, idx) => /*#__PURE__*/React.createElement("span", {
      key: idx,
      style: {
        width: 12,
        height: 12,
        borderRadius: '50%',
        background: idx === i ? `var(--neon-${b.accent})` : 'var(--ink-600)',
        boxShadow: idx === i ? `0 0 8px var(--neon-${b.accent})` : 'none',
        transition: 'all .3s'
      }
    })))), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement(Marquee, {
      accent: "yellow",
      speed: 22
    }, /*#__PURE__*/React.createElement("span", null, "Lowest prices in St Pete"), /*#__PURE__*/React.createElement("span", null, "Everyone is welcome here"), /*#__PURE__*/React.createElement("span", null, "Cold beer \xB7 snacks \xB7 candy \xB7 soda"), /*#__PURE__*/React.createElement("span", null, "2428 Central Ave \xB7 open till 2am"))));
  }
  Object.assign(window, {
    SignageBoard
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/signage/SignageBoard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/App.jsx
try { (() => {
/* global React, lucide */
(function () {
  const {
    TopBar,
    HomeScreen,
    DealsScreen,
    MenuScreen
  } = window;
  function App() {
    const [route, setRoute] = React.useState('home');
    const go = r => {
      setRoute(r);
      window.scrollTo({
        top: 0
      });
    };
    React.useEffect(() => {
      if (window.lucide) window.lucide.createIcons();
    }, [route]);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        minHeight: '100vh',
        background: 'var(--ink-900)',
        color: 'var(--text-body)',
        fontFamily: 'var(--font-body)'
      }
    }, /*#__PURE__*/React.createElement(TopBar, {
      route: route,
      go: go
    }), route === 'home' && /*#__PURE__*/React.createElement(HomeScreen, {
      go: go
    }), route === 'deals' && /*#__PURE__*/React.createElement(DealsScreen, {
      go: go
    }), route === 'menu' && /*#__PURE__*/React.createElement(MenuScreen, {
      go: go
    }));
  }
  Object.assign(window, {
    App
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/DealsScreen.jsx
try { (() => {
/* global React */
(function () {
  const {
    NeonSign,
    Badge,
    Card,
    PriceTag,
    Button
  } = window.HitsMunchiesDesignSystem_ec6f4b;
  const {
    Icon,
    LocationFooter
  } = window;
  const DEALS = [{
    name: 'Energy Seltzer',
    tag: 'Cold Beer',
    price: 2.99,
    unit: '12oz',
    accent: 'cyan',
    hot: true
  }, {
    name: '25oz Tallboy',
    tag: 'Cold Beer',
    price: 4.99,
    unit: '25oz',
    accent: 'cyan'
  }, {
    name: 'Trolli Sour Squad',
    tag: 'Candy',
    price: 3.49,
    unit: 'bag',
    accent: 'yellow'
  }, {
    name: 'Chamoy Rings',
    tag: 'Candy',
    price: 4.29,
    unit: 'bag',
    accent: 'pink',
    hot: true
  }, {
    name: 'Monster 4-pack',
    tag: 'Energy',
    price: 7.99,
    unit: '4×16oz',
    accent: 'lime'
  }, {
    name: 'AriZona Tea',
    tag: 'Soda',
    price: 0.99,
    unit: '23oz',
    accent: 'mint'
  }, {
    name: 'Smartwater',
    tag: 'Water',
    price: 1.49,
    unit: '1L',
    accent: 'cyan'
  }, {
    name: 'Pepsi Cola',
    tag: 'Soda',
    price: 1.99,
    unit: '20oz',
    accent: 'pink'
  }];
  function DealsScreen({
    go
  }) {
    const [filter, setFilter] = React.useState('All');
    const cats = ['All', 'Cold Beer', 'Candy', 'Energy', 'Soda', 'Water'];
    const shown = filter === 'All' ? DEALS : DEALS.filter(d => d.tag === filter);
    return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
      style: {
        maxWidth: 1120,
        margin: '0 auto',
        padding: '48px 28px 8px',
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement(NeonSign, {
      color: "yellow",
      font: "display",
      size: "clamp(2.2rem,6vw,3.6rem)",
      flicker: true,
      as: "h1"
    }, "Lowest prices in St Pete"), /*#__PURE__*/React.createElement("p", {
      style: {
        color: 'var(--text-body)',
        margin: '12px auto 0',
        maxWidth: 520,
        fontSize: 'var(--text-lg)'
      }
    }, "No gimmicks. Just cheap snacks, cold beer, and everything you came in for.")), /*#__PURE__*/React.createElement("section", {
      style: {
        maxWidth: 1120,
        margin: '0 auto',
        padding: '28px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 10,
        flexWrap: 'wrap',
        justifyContent: 'center',
        marginBottom: 28
      }
    }, cats.map(c => /*#__PURE__*/React.createElement("button", {
      key: c,
      onClick: () => setFilter(c),
      style: {
        cursor: 'pointer',
        padding: '8px 18px',
        borderRadius: 'var(--radius-pill)',
        textTransform: 'uppercase',
        font: 'var(--weight-normal) var(--text-2xs)/1 var(--font-display)',
        letterSpacing: 'var(--tracking-wide)',
        border: '2px solid ' + (filter === c ? 'var(--neon-mint)' : 'var(--ink-600)'),
        background: filter === c ? 'color-mix(in oklab, var(--neon-mint) 18%, transparent)' : 'transparent',
        color: filter === c ? 'var(--neon-mint)' : 'var(--text-muted)',
        boxShadow: filter === c ? '0 0 10px color-mix(in oklab, var(--neon-mint) 50%, transparent)' : 'none'
      }
    }, c))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(240px,1fr))',
        gap: 18
      }
    }, shown.map(d => /*#__PURE__*/React.createElement(Card, {
      key: d.name,
      accent: d.accent,
      interactive: true
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 14
      }
    }, /*#__PURE__*/React.createElement(Badge, {
      accent: d.accent,
      variant: "outline"
    }, d.tag), d.hot && /*#__PURE__*/React.createElement(Badge, {
      accent: "red"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "flame",
      size: 13
    }), " Hot")), /*#__PURE__*/React.createElement("h3", {
      style: {
        margin: '0 0 14px',
        font: 'var(--weight-normal) var(--text-lg)/1.1 var(--font-display)',
        textTransform: 'uppercase',
        color: 'var(--text-strong)'
      }
    }, d.name), /*#__PURE__*/React.createElement(PriceTag, {
      price: d.price,
      unit: d.unit,
      accent: d.accent === 'cyan' || d.accent === 'mint' ? 'cyan' : d.accent === 'pink' ? 'pink' : 'yellow',
      size: "md"
    }))))), /*#__PURE__*/React.createElement(LocationFooter, null));
  }
  Object.assign(window, {
    DealsScreen
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/DealsScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/HomeScreen.jsx
try { (() => {
/* global React */
(function () {
  const {
    NeonSign,
    Button,
    Badge,
    Card,
    PriceTag,
    Divider,
    Marquee,
    Logo
  } = window.HitsMunchiesDesignSystem_ec6f4b;
  const {
    Icon
  } = window;
  const CATEGORIES = [{
    icon: 'cigarette',
    label: 'Smoke Shop',
    accent: 'pink',
    copy: 'Glass, papers, wraps, vapes & more.'
  }, {
    icon: 'candy',
    label: 'Candy Wall',
    accent: 'yellow',
    copy: 'Trolli, Airheads, Chamoy — the good stuff.'
  }, {
    icon: 'beer',
    label: 'Cold Beer',
    accent: 'cyan',
    copy: 'Ice-cold singles, packs & seltzers.'
  }, {
    icon: 'zap',
    label: 'Energy & Soda',
    accent: 'lime',
    copy: 'Monster, AriZona, Pepsi, waters.'
  }];
  function HomeScreen({
    go
  }) {
    return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
      style: {
        position: 'relative',
        overflow: 'hidden',
        padding: '70px 28px 60px',
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      "aria-hidden": true,
      style: {
        position: 'absolute',
        inset: 0,
        backgroundImage: 'linear-gradient(color-mix(in oklab, var(--ink-900) 78%, transparent), var(--ink-900)), url(../../assets/interior-munchie-mart.jpeg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: 0.5
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        maxWidth: 1040,
        margin: '0 auto'
      }
    }, /*#__PURE__*/React.createElement(Badge, {
      accent: "pink"
    }, "The St Pete Original"), /*#__PURE__*/React.createElement("div", {
      style: {
        margin: '26px auto 12px',
        display: 'flex',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement(Logo, {
      width: 980,
      style: {
        maxWidth: '100%',
        boxShadow: 'var(--box-glow-mint)'
      }
    })), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: '0 auto 28px',
        maxWidth: 560,
        color: 'var(--text-body)',
        fontSize: 'var(--text-lg)',
        lineHeight: 1.5
      }
    }, "Smoke shop up front, Munchie Mart in the back. ", /*#__PURE__*/React.createElement("strong", {
      style: {
        color: 'var(--neon-yellow)'
      }
    }, "Lowest prices in town"), " \u2014 snacks, cold beer, candy & everything you forgot."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 14,
        justifyContent: 'center',
        flexWrap: 'wrap'
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      accent: "pink",
      size: "lg",
      onClick: () => go('deals')
    }, "See the deals"), /*#__PURE__*/React.createElement(Button, {
      variant: "tube",
      accent: "cyan",
      size: "lg",
      onClick: () => go('menu')
    }, "Munchie menu \u2192")))), /*#__PURE__*/React.createElement(Marquee, {
      accent: "yellow",
      speed: 26
    }, /*#__PURE__*/React.createElement("span", null, "Lowest prices in St Pete"), /*#__PURE__*/React.createElement("span", null, "Cold beer $2.99"), /*#__PURE__*/React.createElement("span", null, "Open till 2am"), /*#__PURE__*/React.createElement("span", null, "2428 Central Ave"), /*#__PURE__*/React.createElement("span", null, "Everyone is welcome")), /*#__PURE__*/React.createElement("section", {
      style: {
        maxWidth: 1120,
        margin: '0 auto',
        padding: '56px 28px 20px'
      }
    }, /*#__PURE__*/React.createElement(NeonSign, {
      color: "cyan",
      font: "display",
      size: "1.9rem",
      as: "h2"
    }, "What we stock"), /*#__PURE__*/React.createElement("p", {
      style: {
        color: 'var(--text-muted)',
        margin: '8px 0 26px',
        fontSize: 'var(--text-md)'
      }
    }, "Two stores in one. Come in \u2014 turn left for hits, right for munchies."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: 18
      }
    }, CATEGORIES.map(c => /*#__PURE__*/React.createElement(Card, {
      key: c.label,
      accent: c.accent,
      texture: "scanlines",
      interactive: true
    }, /*#__PURE__*/React.createElement(Icon, {
      name: c.icon,
      size: 30,
      color: `var(--neon-${c.accent})`,
      glow: true
    }), /*#__PURE__*/React.createElement("h3", {
      style: {
        margin: '14px 0 6px',
        font: 'var(--weight-normal) var(--text-lg)/1 var(--font-display)',
        textTransform: 'uppercase',
        color: `var(--neon-${c.accent})`
      }
    }, c.label), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        color: 'var(--text-body)',
        fontSize: 'var(--text-sm)'
      }
    }, c.copy))))), /*#__PURE__*/React.createElement("section", {
      style: {
        maxWidth: 1120,
        margin: '0 auto',
        padding: '40px 28px 20px'
      }
    }, /*#__PURE__*/React.createElement(Card, {
      accent: "yellow",
      texture: "carpet",
      padded: false
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 24,
        padding: '30px 32px'
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(NeonSign, {
      color: "yellow",
      font: "display",
      size: "1.7rem"
    }, "Today's steal"), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: '6px 0 0',
        color: 'var(--text-body)',
        maxWidth: 340
      }
    }, "Ice-cold energy seltzers. Grab one for the road.")), /*#__PURE__*/React.createElement(PriceTag, {
      label: "12oz can",
      price: 2.99,
      unit: "or 4.99 / 25oz",
      accent: "yellow",
      size: "lg"
    }), /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      accent: "yellow",
      size: "lg",
      onClick: () => go('deals')
    }, "All deals")))), /*#__PURE__*/React.createElement(LocationFooter, null));
  }
  function LocationFooter() {
    return /*#__PURE__*/React.createElement("footer", {
      style: {
        marginTop: 40,
        borderTop: '2px solid var(--neon-purple)',
        boxShadow: '0 0 18px color-mix(in oklab, var(--neon-purple) 35%, transparent)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 1120,
        margin: '0 auto',
        padding: '44px 28px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px,1fr))',
        gap: 28
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(NeonSign, {
      color: "mint",
      font: "display",
      size: "1.4rem"
    }, "Come in"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        marginTop: 14,
        color: 'var(--text-body)',
        fontSize: 'var(--text-sm)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        gap: 10,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "map-pin",
      size: 16,
      color: "var(--neon-cyan)"
    }), " 2428 Central Ave, St. Petersburg FL"), /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        gap: 10,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "clock",
      size: 16,
      color: "var(--neon-cyan)"
    }), " Open daily \xB7 10am \u2013 2am"), /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        gap: 10,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "phone",
      size: 16,
      color: "var(--neon-cyan)"
    }), " (727) 555-0142"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(NeonSign, {
      color: "pink",
      font: "display",
      size: "1.4rem"
    }, "The vibe"), /*#__PURE__*/React.createElement("p", {
      style: {
        marginTop: 14,
        color: 'var(--text-muted)',
        fontSize: 'var(--text-sm)',
        lineHeight: 1.6,
        maxWidth: 320
      }
    }, "Blacklight ceilings, arcade-carpet floors, neon everything. Everyone is welcome here. Keep it tasty.")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        alignItems: 'flex-start'
      }
    }, /*#__PURE__*/React.createElement(Badge, {
      accent: "lime"
    }, "21+ for tobacco"), /*#__PURE__*/React.createElement(Badge, {
      accent: "cyan",
      variant: "outline"
    }, "ATM inside"), /*#__PURE__*/React.createElement(Badge, {
      accent: "pink",
      variant: "outline"
    }, "Cold beer"))));
  }
  Object.assign(window, {
    HomeScreen,
    LocationFooter
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/HomeScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/MenuScreen.jsx
try { (() => {
/* global React */
(function () {
  const {
    NeonSign,
    Badge,
    Card,
    Divider,
    Button
  } = window.HitsMunchiesDesignSystem_ec6f4b;
  const {
    Icon,
    LocationFooter
  } = window;
  const MENU = [{
    section: 'Candy Wall',
    accent: 'yellow',
    icon: 'candy',
    items: [['Trolli Sour Brite Crawlers', '3.49'], ['Airheads Xtremes', '2.99'], ['Chamoy Rings — Watermelon', '4.29'], ['Sour Patch Kids Besties', '3.29'], ['Warheads Sour', '2.49'], ['Haribo Berries', '3.99']]
  }, {
    section: 'Cold Beer & Seltzer',
    accent: 'cyan',
    icon: 'beer',
    items: [['Energy Seltzer — single', '2.99'], ['25oz Tallboy', '4.99'], ['Hard Seltzer 6-pack', '11.99'], ['Local IPA — single', '3.49'], ['Domestic 12-pack', '14.99']]
  }, {
    section: 'Energy & Soda',
    accent: 'lime',
    icon: 'zap',
    items: [['Monster — 16oz', '2.49'], ['NOS High Performance', '2.79'], ['AriZona Tea — 23oz', '0.99'], ['Pepsi Cola — 20oz', '1.99'], ['Red Bull — 12oz', '3.29']]
  }, {
    section: 'Water & Basics',
    accent: 'mint',
    icon: 'droplet',
    items: [['Smartwater — 1L', '1.49'], ['Pure Life — 24pk', '5.99'], ['Evian — 500ml', '1.99'], ['Ice — 5lb bag', '2.99']]
  }];
  function MenuScreen({
    go
  }) {
    return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
      style: {
        maxWidth: 1000,
        margin: '0 auto',
        padding: '48px 28px 8px',
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement(Badge, {
      accent: "mint"
    }, "Munchie Mart"), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 18
      }
    }, /*#__PURE__*/React.createElement(NeonSign, {
      color: "pink",
      font: "display",
      size: "clamp(2.2rem,6vw,3.6rem)",
      as: "h1"
    }, "The Munchie Menu")), /*#__PURE__*/React.createElement("p", {
      style: {
        color: 'var(--text-body)',
        margin: '12px auto 0',
        maxWidth: 520,
        fontSize: 'var(--text-lg)'
      }
    }, "Everything in the back cooler and candy wall. Prices this low should be illegal.")), /*#__PURE__*/React.createElement("section", {
      style: {
        maxWidth: 1000,
        margin: '0 auto',
        padding: '28px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(360px,1fr))',
        gap: 22
      }
    }, MENU.map(sec => /*#__PURE__*/React.createElement(Card, {
      key: sec.section,
      accent: sec.accent
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        marginBottom: 12
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: sec.icon,
      size: 24,
      color: `var(--neon-${sec.accent})`,
      glow: true
    }), /*#__PURE__*/React.createElement("h2", {
      style: {
        margin: 0,
        font: 'var(--weight-normal) var(--text-xl)/1 var(--font-display)',
        textTransform: 'uppercase',
        color: `var(--neon-${sec.accent})`,
        textShadow: `0 0 8px color-mix(in oklab, var(--neon-${sec.accent}) 55%, transparent)`
      }
    }, sec.section)), /*#__PURE__*/React.createElement(Divider, {
      accent: sec.accent
    }), /*#__PURE__*/React.createElement("ul", {
      style: {
        listStyle: 'none',
        margin: '14px 0 0',
        padding: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: 12
      }
    }, sec.items.map(([name, price]) => /*#__PURE__*/React.createElement("li", {
      key: name,
      style: {
        display: 'flex',
        alignItems: 'baseline',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--text-body)',
        fontSize: 'var(--text-md)'
      }
    }, name), /*#__PURE__*/React.createElement("span", {
      "aria-hidden": true,
      style: {
        flex: 1,
        borderBottom: '1px dotted var(--ink-500)',
        transform: 'translateY(-4px)'
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-price)',
        fontWeight: 800,
        color: `var(--neon-${sec.accent})`,
        fontSize: 'var(--text-lg)'
      }
    }, "$", price))))))), /*#__PURE__*/React.createElement("section", {
      style: {
        maxWidth: 1000,
        margin: '0 auto',
        padding: '10px 28px 40px',
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      accent: "pink",
      size: "lg",
      onClick: () => go('deals')
    }, "See today's deals \u2192")), /*#__PURE__*/React.createElement(LocationFooter, null));
  }
  Object.assign(window, {
    MenuScreen
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/MenuScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/TopBar.jsx
try { (() => {
/* global React, lucide */
(function () {
  const {
    useEffect,
    useRef
  } = React;

  // Lucide icon rendered as a lit neon glyph.
  function Icon({
    name,
    size = 20,
    color = 'currentColor',
    glow = false,
    style
  }) {
    const ref = useRef(null);
    useEffect(() => {
      if (window.lucide && ref.current) {
        ref.current.innerHTML = '';
        const i = document.createElement('i');
        i.setAttribute('data-lucide', name);
        ref.current.appendChild(i);
        window.lucide.createIcons({
          attrs: {
            width: size,
            height: size
          }
        });
      }
    }, [name, size]);
    return /*#__PURE__*/React.createElement("span", {
      ref: ref,
      style: {
        display: 'inline-flex',
        color,
        filter: glow ? `drop-shadow(0 0 6px ${color})` : 'none',
        ...style
      }
    });
  }
  const {
    Wordmark,
    Button,
    Badge
  } = window.HitsMunchiesDesignSystem_ec6f4b;
  function TopBar({
    route,
    go
  }) {
    const links = [{
      id: 'home',
      label: 'Home'
    }, {
      id: 'deals',
      label: 'Deals'
    }, {
      id: 'menu',
      label: 'Munchie Menu'
    }];
    return /*#__PURE__*/React.createElement("header", {
      style: {
        position: 'sticky',
        top: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '14px 28px',
        background: 'color-mix(in oklab, var(--ink-900) 88%, transparent)',
        backdropFilter: 'blur(10px)',
        borderBottom: '2px solid var(--neon-purple)',
        boxShadow: '0 0 16px color-mix(in oklab, var(--neon-purple) 40%, transparent)'
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => go('home'),
      style: {
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: 0
      }
    }, /*#__PURE__*/React.createElement(Wordmark, {
      size: "sm",
      strapline: false
    })), /*#__PURE__*/React.createElement("nav", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 26
      }
    }, links.map(l => /*#__PURE__*/React.createElement("button", {
      key: l.id,
      onClick: () => go(l.id),
      style: {
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        textTransform: 'uppercase',
        font: 'var(--weight-medium) var(--text-sm)/1 var(--font-body)',
        letterSpacing: 'var(--tracking-wide)',
        color: route === l.id ? 'var(--neon-mint)' : 'var(--text-body)',
        textShadow: route === l.id ? 'var(--glow-mint)' : 'none',
        paddingBottom: 4,
        borderBottom: route === l.id ? '2px solid var(--neon-mint)' : '2px solid transparent'
      }
    }, l.label)), /*#__PURE__*/React.createElement(Button, {
      variant: "tube",
      accent: "cyan",
      size: "sm",
      onClick: () => go('deals')
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "map-pin",
      size: 15
    }), " Visit us")));
  }
  Object.assign(window, {
    Icon,
    TopBar
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/TopBar.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Divider = __ds_scope.Divider;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Marquee = __ds_scope.Marquee;

__ds_ns.NeonSign = __ds_scope.NeonSign;

__ds_ns.PriceTag = __ds_scope.PriceTag;

__ds_ns.Wordmark = __ds_scope.Wordmark;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Toggle = __ds_scope.Toggle;

})();
