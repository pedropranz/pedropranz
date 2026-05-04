import React from 'react';

// ---------------------------------------------------------------------------
// Token data
// ---------------------------------------------------------------------------
const RADII = [
  { name: 'xxs',  value: '2px',   px: 2,   usage: 'border-radius--xxs', cssVar: '--ds-border-radius-xxs',  desc: 'Subtle rounding. Use for small utility elements like badges or tags.' },
  { name: 'xs',   value: '4px',   px: 4,   usage: 'border-radius--xs',  cssVar: '--ds-border-radius-xs',   desc: 'Default rounding for inputs, checkboxes, and small containers.' },
  { name: 'sm',   value: '8px',   px: 8,   usage: 'border-radius--sm',  cssVar: '--ds-border-radius-sm',   desc: 'Standard card and panel rounding.' },
  { name: 'md',   value: '12px',  px: 12,  usage: 'border-radius--md',  cssVar: '--ds-border-radius-md',   desc: 'Medium containers, dialogs, and dropdowns.' },
  { name: 'lg',   value: '16px',  px: 16,  usage: 'border-radius--lg',  cssVar: '--ds-border-radius-lg',   desc: 'Large panels, modals, and featured cards.' },
  { name: 'xl',   value: '24px',  px: 24,  usage: 'border-radius--xl',  cssVar: '--ds-border-radius-xl',   desc: 'Extra-large containers, hero sections.' },
  { name: '2xl',  value: '48px',  px: 48,  usage: 'border-radius--xl',  cssVar: '--ds-border-radius-2xl',  desc: 'Highly rounded elements, pill-like shapes.' },
  { name: 'full', value: '200px', px: 200, usage: 'border-radius--xl',  cssVar: '--ds-border-radius-full', desc: 'Fully circular/pill shape. Use for avatars, chips, and toggle switches.' },
];

const styles = {
  page:  { fontFamily: "'Inter', system-ui, sans-serif", color: '#222326', padding: 32 },
  h1:    { fontSize: 22, fontWeight: 700, marginBottom: 4, marginTop: 0 },
  desc:  { fontSize: 13, color: '#63656e', marginBottom: 32, marginTop: 4 },
  grid:  { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 },
  card:  { background: '#f4f4f5', borderRadius: 12, padding: 20, display: 'flex', flexDirection: 'column', gap: 14 },
  box: (r) => ({
    width: '100%',
    height: 80,
    background: '#9e77ed',
    borderRadius: r,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }),
  boxLabel: { fontSize: 13, fontWeight: 700, color: '#fff', fontFamily: 'monospace' },
  meta:     { display: 'flex', flexDirection: 'column', gap: 3 },
  name:     { fontSize: 14, fontWeight: 700, color: '#222326' },
  value:    { fontSize: 13, fontFamily: 'monospace', color: '#63656e' },
  cssvar:   { fontSize: 11, fontFamily: 'monospace', color: '#9ea0a9' },
  usage:    { fontSize: 11, fontFamily: 'monospace', color: '#6941c6' },
  tokenDesc:{ fontSize: 12, color: '#63656e', lineHeight: 1.5, marginTop: 2 },
};

function RadiusCard({ name, value, px, usage, cssVar, desc }) {
  // For 'full' (200px), cap the visual at 9999px so it looks pill-shaped
  const visualRadius = name === 'full' ? '9999px' : value;
  return (
    <div style={styles.card}>
      <div style={styles.box(visualRadius)}>
        <span style={styles.boxLabel}>{value}</span>
      </div>
      <div style={styles.meta}>
        <div style={styles.name}>radius-{name}</div>
        <div style={styles.value}>{value}</div>
        <div style={styles.cssvar}>{cssVar}</div>
        <div style={styles.usage}>{usage}</div>
        {desc && <div style={styles.tokenDesc}>{desc}</div>}
      </div>
    </div>
  );
}

export default {
  title: 'Design Tokens/Border Radius',
  parameters: { layout: 'padded' },
};

export const BorderRadius = () => (
  <div style={styles.page}>
    <div style={styles.h1}>Border Radius</div>
    <div style={styles.desc}>
      Radius scale from xxs (2px) to full (200px/pill). Each token controls the corner
      rounding of UI elements. Match the radius to the element's size and prominence.
    </div>
    <div style={styles.grid}>
      {RADII.map(r => <RadiusCard key={r.name} {...r} />)}
    </div>
  </div>
);
