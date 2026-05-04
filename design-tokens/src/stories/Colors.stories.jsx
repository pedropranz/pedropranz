import React from 'react';

// ---------------------------------------------------------------------------
// Token data — values + Figma descriptions as usage references
// ---------------------------------------------------------------------------
const NEUTRALS = [
  { name: 'black',  value: '#000000', usage: 'color__neutrals--black' },
  { name: 'white',  value: '#ffffff', usage: 'color__neutrals--white' },
  { name: '100',    value: '#f4f4f5', usage: 'color__neutrals--100' },
  { name: '200',    value: '#e4e5e8', usage: '' },
  { name: '300',    value: '#d4d5d9', usage: '' },
  { name: '400',    value: '#b6b8c0', usage: '' },
  { name: '500',    value: '#9ea0a9', usage: '' },
  { name: '600',    value: '#63656e', usage: '' },
  { name: '700',    value: '#43454c', usage: '' },
  { name: '800',    value: '#313238', usage: '' },
  { name: '900',    value: '#222326', usage: '' },
];

const PRIMARY = [
  { name: '100', value: '#f4ebff', usage: 'color__primary--100' },
  { name: '200', value: '#e9d7fe', usage: 'color__primary--200' },
  { name: '300', value: '#d6bbfb', usage: 'color__primary--300' },
  { name: '400', value: '#b692f6', usage: 'color__primary--400' },
  { name: '500', value: '#9e77ed', usage: 'color__primary--500' },
  { name: '600', value: '#7f56d9', usage: 'color__primary--600' },
  { name: '700', value: '#6941c6', usage: 'color__primary--700' },
  { name: '800', value: '#53389e', usage: 'color__primary--800' },
  { name: '900', value: '#42307d', usage: 'color__primary--900' },
];

const SECONDARY = [
  { name: '100', value: '#e4e9fb', usage: 'color__secondary--100' },
  { name: '200', value: '#c9d2f8', usage: 'color__secondary--300' },
  { name: '300', value: '#adbcf4', usage: 'color__secondary--300' },
  { name: '400', value: '#92a5f1', usage: 'color__secondary--300' },
  { name: '500', value: '#778fed', usage: 'color__secondary--500' },
  { name: '600', value: '#5f72be', usage: 'color__secondary--500' },
  { name: '700', value: '#3c4877', usage: 'color__secondary--700' },
  { name: '800', value: '#242b47', usage: 'color__secondary--700' },
  { name: '900', value: '#181d2f', usage: 'color__secondary--900' },
];

const FEEDBACK = [
  { group: 'Success', tokens: [
    { name: '100', value: '#c9f3da', usage: 'color__feedback__success--100' },
    { name: '500', value: '#067503', usage: 'color__feedback__success--500' },
    { name: '900', value: '#194d2e', usage: 'color__feedback__success--900' },
  ]},
  { group: 'Error', tokens: [
    { name: '100', value: '#fed7d7', usage: 'color__feedback__error--100' },
    { name: '500', value: '#ac3333', usage: 'color__feedback__error--500' },
    { name: '900', value: '#ae1616', usage: 'color__feedback__error--900' },
  ]},
  { group: 'Warning', tokens: [
    { name: '100', value: '#fefcbf', usage: 'color__feedback__warning--100' },
    { name: '500', value: '#cd8b28', usage: 'color__feedback__warning--500' },
    { name: '900', value: '#9b6616', usage: 'color__feedback__warning--900' },
  ]},
  { group: 'Info', tokens: [
    { name: '100', value: '#e3f5ff', usage: 'color__feedback__info--100' },
    { name: '500', value: '#0f62a8', usage: 'color__feedback__info--500' },
    { name: '900', value: '#104979', usage: 'color__feedback__info--900' },
  ]},
];

const OPACITY = [
  { name: 'neutral/900–10%',  value: 'rgba(34,35,38,0.10)', hex: null, usage: 'color__opacity__neutral--900-10%' },
  { name: 'neutral/900–50%',  value: 'rgba(34,35,38,0.50)', hex: null, usage: 'color__opacity__neutral--900-50%' },
  { name: 'neutral/900–80%',  value: 'rgba(34,35,38,0.80)', hex: null, usage: 'color__opacity__neutral--900-80%' },
  { name: 'elevation/700–7%', value: 'rgba(79,94,113,0.07)', hex: null, usage: 'color__opacity__neutral--700-7%' },
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function hexToLuminance(hex) {
  const c = hex.replace('#', '');
  const r = parseInt(c.slice(0,2),16)/255;
  const g = parseInt(c.slice(2,4),16)/255;
  const b = parseInt(c.slice(4,6),16)/255;
  const toLinear = x => x <= 0.03928 ? x/12.92 : Math.pow((x+0.055)/1.055, 2.4);
  return 0.2126*toLinear(r) + 0.7152*toLinear(g) + 0.0722*toLinear(b);
}
const textOn = (hex) => hex ? (hexToLuminance(hex) > 0.35 ? '#222326' : '#ffffff') : '#222326';
const cssVar = (path) => `--ds-${path.replace(/\./g, '-')}`;

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------
const styles = {
  page: { fontFamily: "'Inter', system-ui, sans-serif", color: '#222326', padding: 32 },
  h1:   { fontSize: 22, fontWeight: 700, marginBottom: 4, marginTop: 0 },
  h2:   { fontSize: 14, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#63656e', marginBottom: 16, marginTop: 32 },
  h3:   { fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#9ea0a9', marginBottom: 10, marginTop: 20 },
  desc: { fontSize: 13, color: '#63656e', marginBottom: 24, marginTop: 2 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 12 },
  card: (bg, textColor) => ({
    borderRadius: 10,
    overflow: 'hidden',
    border: '1px solid rgba(0,0,0,0.08)',
    background: '#fff',
  }),
  swatch: (bg) => ({
    height: 80,
    background: bg,
    display: 'flex',
    alignItems: 'flex-end',
    padding: '6px 8px',
  }),
  swatchName: (textColor) => ({
    fontSize: 12,
    fontWeight: 700,
    color: textColor,
    fontFamily: 'monospace',
  }),
  meta: {
    padding: '8px 10px',
  },
  hex: { fontSize: 12, fontWeight: 600, fontFamily: 'monospace', color: '#222326', marginBottom: 2 },
  var: { fontSize: 11, fontFamily: 'monospace', color: '#9ea0a9', wordBreak: 'break-all', marginBottom: 2 },
  usage: { fontSize: 11, color: '#6941c6', fontFamily: 'monospace', marginTop: 2 },
};

function Swatch({ name, value, usage, group }) {
  const isRgba = value.startsWith('rgba');
  const displayHex = isRgba ? value : value;
  const tc = isRgba ? '#222326' : textOn(value);
  const path = group
    ? `color-${group.toLowerCase()}-${name}`
    : `color-neutrals-${name}`;
  return (
    <div style={styles.card(value, tc)}>
      <div style={{ ...styles.swatch(value), position: 'relative' }}>
        {isRgba && (
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'linear-gradient(45deg,#ccc 25%,transparent 25%),linear-gradient(-45deg,#ccc 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#ccc 75%),linear-gradient(-45deg,transparent 75%,#ccc 75%)',
            backgroundSize: '12px 12px',
            backgroundPosition: '0 0,0 6px,6px -6px,-6px 0',
            zIndex: 0,
          }} />
        )}
        <div style={{ ...styles.swatch(value), position: 'relative', zIndex: 1, height: '100%', width: '100%', alignItems: 'flex-end' }}>
          <span style={styles.swatchName(tc)}>{name}</span>
        </div>
      </div>
      <div style={styles.meta}>
        <div style={styles.hex}>{displayHex}</div>
        <div style={styles.var}>{`--ds-${path}`}</div>
        {usage && <div style={styles.usage}>{usage}</div>}
      </div>
    </div>
  );
}

function PaletteSection({ title, description, tokens, groupKey }) {
  return (
    <>
      <div style={styles.h2}>{title}</div>
      {description && <div style={styles.desc}>{description}</div>}
      <div style={styles.grid}>
        {tokens.map(t => (
          <Swatch key={t.name} {...t} group={groupKey} />
        ))}
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------
// Stories
// ---------------------------------------------------------------------------
export default {
  title: 'Design Tokens/Colors',
  parameters: { layout: 'fullscreen' },
};

export const Neutrals = () => (
  <div style={styles.page}>
    <div style={styles.h1}>Neutrals</div>
    <div style={styles.desc}>Base grayscale palette. Used for text, borders, backgrounds, and disabled states.</div>
    <div style={styles.grid}>
      {NEUTRALS.map(t => <Swatch key={t.name} {...t} group="neutrals" />)}
    </div>
  </div>
);

export const Primary = () => (
  <div style={styles.page}>
    <div style={styles.h1}>Primary</div>
    <div style={styles.desc}>Purple-based primary brand palette. Used for buttons, links, focus rings, and interactive elements.</div>
    <div style={styles.grid}>
      {PRIMARY.map(t => <Swatch key={t.name} {...t} group="primary" />)}
    </div>
  </div>
);

export const Secondary = () => (
  <div style={styles.page}>
    <div style={styles.h1}>Secondary</div>
    <div style={styles.desc}>Blue-based secondary palette. Used for supporting UI elements, hover states, and accents.</div>
    <div style={styles.grid}>
      {SECONDARY.map(t => <Swatch key={t.name} {...t} group="secondary" />)}
    </div>
  </div>
);

export const Feedback = () => (
  <div style={styles.page}>
    <div style={styles.h1}>Feedback</div>
    <div style={styles.desc}>Semantic colors for status communication: success, error, warning, and info states.</div>
    {FEEDBACK.map(({ group, tokens }) => (
      <React.Fragment key={group}>
        <div style={styles.h3}>{group}</div>
        <div style={styles.grid}>
          {tokens.map(t => <Swatch key={t.name} {...t} group={`feedback-${group.toLowerCase()}`} />)}
        </div>
      </React.Fragment>
    ))}
  </div>
);

export const Opacity = () => (
  <div style={styles.page}>
    <div style={styles.h1}>Opacity</div>
    <div style={styles.desc}>Semi-transparent tokens for overlays, elevation shadows, and scrim layers. Checkered background indicates transparency.</div>
    <div style={styles.grid}>
      {OPACITY.map(t => <Swatch key={t.name} {...t} group="feedback-opacity" />)}
    </div>
  </div>
);

export const AllColors = () => (
  <div style={styles.page}>
    <div style={styles.h1}>All Colors</div>

    <PaletteSection title="Neutrals" tokens={NEUTRALS} groupKey="neutrals"
      description="Base grayscale palette for text, borders, and backgrounds." />
    <PaletteSection title="Primary" tokens={PRIMARY} groupKey="primary"
      description="Purple brand palette for interactive and action elements." />
    <PaletteSection title="Secondary" tokens={SECONDARY} groupKey="secondary"
      description="Blue supporting palette for accents and hover states." />

    <div style={styles.h2}>Feedback</div>
    <div style={styles.desc}>Semantic status colors: success, error, warning, info.</div>
    {FEEDBACK.map(({ group, tokens }) => (
      <React.Fragment key={group}>
        <div style={styles.h3}>{group}</div>
        <div style={styles.grid}>
          {tokens.map(t => <Swatch key={t.name} {...t} group={`feedback-${group.toLowerCase()}`} />)}
        </div>
      </React.Fragment>
    ))}

    <div style={styles.h2}>Opacity</div>
    <div style={styles.desc}>Semi-transparent overlay tokens.</div>
    <div style={styles.grid}>
      {OPACITY.map(t => <Swatch key={t.name} {...t} group="feedback-opacity" />)}
    </div>
  </div>
);
