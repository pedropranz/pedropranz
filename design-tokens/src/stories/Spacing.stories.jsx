import React from 'react';

// ---------------------------------------------------------------------------
// Token data
// ---------------------------------------------------------------------------
const SPACING = [
  { name: '0x',  px: 0,   value: '0px',   usage: 'spacing--1x',   cssVar: '--ds-spacing-0x'  },
  { name: '1x',  px: 4,   value: '4px',   usage: 'spacing--1x',   cssVar: '--ds-spacing-1x'  },
  { name: '2x',  px: 8,   value: '8px',   usage: 'spacing--2x',   cssVar: '--ds-spacing-2x'  },
  { name: '3x',  px: 12,  value: '12px',  usage: 'spacing--3x',   cssVar: '--ds-spacing-3x'  },
  { name: '4x',  px: 16,  value: '16px',  usage: 'spacing--4x',   cssVar: '--ds-spacing-4x'  },
  { name: '5x',  px: 20,  value: '20px',  usage: 'spacing--5x',   cssVar: '--ds-spacing-5x'  },
  { name: '6x',  px: 24,  value: '24px',  usage: 'spacing--6x',   cssVar: '--ds-spacing-6x'  },
  { name: '7x',  px: 28,  value: '28px',  usage: 'spacing--7x',   cssVar: '--ds-spacing-7x'  },
  { name: '8x',  px: 32,  value: '32px',  usage: 'spacing--8x',   cssVar: '--ds-spacing-8x'  },
  { name: '9x',  px: 36,  value: '36px',  usage: 'spacing--9x',   cssVar: '--ds-spacing-9x'  },
  { name: '10x', px: 40,  value: '40px',  usage: 'spacing--10x',  cssVar: '--ds-spacing-10x' },
  { name: '11x', px: 44,  value: '44px',  usage: 'spacing--11x',  cssVar: '--ds-spacing-11x' },
  { name: '12x', px: 48,  value: '48px',  usage: 'spacing--12x',  cssVar: '--ds-spacing-12x' },
];

const styles = {
  page:   { fontFamily: "'Inter', system-ui, sans-serif", color: '#222326', padding: 32, maxWidth: 720 },
  h1:     { fontSize: 22, fontWeight: 700, marginBottom: 4, marginTop: 0 },
  desc:   { fontSize: 13, color: '#63656e', marginBottom: 32, marginTop: 4 },
  table:  { width: '100%', borderCollapse: 'collapse' },
  th:     { fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#9ea0a9', textAlign: 'left', paddingBottom: 10, borderBottom: '1px solid #e4e5e8' },
  tr:     { borderBottom: '1px solid #f4f4f5' },
  td:     { padding: '12px 0', verticalAlign: 'middle' },
  label:  { fontSize: 13, fontWeight: 700, fontFamily: 'monospace', color: '#222326', width: 48, display: 'inline-block' },
  px:     { fontSize: 13, fontFamily: 'monospace', color: '#63656e', width: 48, display: 'inline-block' },
  cssvar: { fontSize: 11, fontFamily: 'monospace', color: '#9ea0a9' },
  usage:  { fontSize: 11, fontFamily: 'monospace', color: '#6941c6' },
  barWrap:{ flex: 1, paddingLeft: 16 },
};

function SpacingRow({ name, px, value, usage, cssVar }) {
  return (
    <tr style={styles.tr}>
      <td style={{ ...styles.td, width: 56 }}>
        <span style={styles.label}>{name}</span>
      </td>
      <td style={{ ...styles.td, width: 56 }}>
        <span style={styles.px}>{value}</span>
      </td>
      <td style={{ ...styles.td }}>
        <div style={{
          height: 20,
          width: px === 0 ? 2 : px,
          background: px === 0 ? '#e4e5e8' : '#9e77ed',
          borderRadius: 3,
          minWidth: 2,
        }} />
      </td>
      <td style={{ ...styles.td, paddingLeft: 24 }}>
        <div style={styles.cssvar}>{cssVar}</div>
        <div style={styles.usage}>{usage}</div>
      </td>
    </tr>
  );
}

export default {
  title: 'Design Tokens/Spacing',
  parameters: { layout: 'padded' },
};

export const SpacingScale = () => (
  <div style={styles.page}>
    <div style={styles.h1}>Spacing Scale</div>
    <div style={styles.desc}>
      4px base grid. All spacing values are multiples of the vertical rhythm unit (4px).
      Use these tokens for padding, margin, gap, and layout spacing.
    </div>
    <table style={styles.table}>
      <thead>
        <tr>
          <th style={styles.th}>Token</th>
          <th style={styles.th}>Value</th>
          <th style={styles.th}>Visual</th>
          <th style={{ ...styles.th, paddingLeft: 24 }}>Variable / Usage</th>
        </tr>
      </thead>
      <tbody>
        {SPACING.map(s => <SpacingRow key={s.name} {...s} />)}
      </tbody>
    </table>
  </div>
);
