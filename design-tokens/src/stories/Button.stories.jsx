import React from 'react';
import { Button } from '../components/Button/Button';

// ─── Meta ──────────────────────────────────────────────────────────────────
export default {
  title: 'Components/Button',
  component: Button,
  parameters: { layout: 'centered' },
  argTypes: {
    style: {
      control: 'select',
      options: ['Primary', 'Secondary', 'Tertiary', 'Success', 'Error'],
      description: 'Visual style variant',
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
      description: 'Size variant — small (4/8px padding), medium (12/16px), large (16px)',
    },
    label: {
      control: 'text',
      description: 'Button label text',
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled state — bg #f4f4f5, text #9ea0a9',
    },
    fullWidth: {
      control: 'boolean',
      description: 'Stretch to fill container width',
    },
    leftIcon: { control: false },
    rightIcon: { control: false },
  },
};

// ─── Interactive playground ────────────────────────────────────────────────
export const Playground = {
  args: {
    label: 'Button Text',
    style: 'Primary',
    size: 'large',
    disabled: false,
    fullWidth: false,
  },
};

// ─── All styles ────────────────────────────────────────────────────────────
export const AllStyles = {
  name: 'All Styles',
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', padding: 24 }}>
      {['Primary', 'Secondary', 'Tertiary', 'Success', 'Error'].map(s => (
        <Button key={s} style={s} size="large" label={s} />
      ))}
    </div>
  ),
};

// ─── All sizes ─────────────────────────────────────────────────────────────
export const AllSizes = {
  name: 'All Sizes',
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', padding: 24 }}>
      {['small', 'medium', 'large'].map(sz => (
        <Button key={sz} style="Primary" size={sz} label={`Size: ${sz}`} />
      ))}
    </div>
  ),
};

// ─── States ────────────────────────────────────────────────────────────────
export const States = {
  name: 'States',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, padding: 24 }}>
      {['Primary', 'Secondary', 'Tertiary', 'Success', 'Error'].map(s => (
        <div key={s} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{ width: 90, fontSize: 12, color: '#63656e', fontFamily: 'monospace' }}>{s}</div>
          <Button style={s} size="medium" label="Default" />
          <Button style={s} size="medium" label="Disabled" disabled />
        </div>
      ))}
    </div>
  ),
};

// ─── With icons ────────────────────────────────────────────────────────────
const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const Plus = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const WithIcons = {
  name: 'With Icons',
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', padding: 24 }}>
      <Button style="Primary"    size="large"  label="Left Icon"   leftIcon={<Plus />} />
      <Button style="Primary"    size="large"  label="Right Icon"  rightIcon={<ArrowRight />} />
      <Button style="Secondary"  size="medium" label="Both Icons"  leftIcon={<Plus />} rightIcon={<ArrowRight />} />
      <Button style="Tertiary"   size="medium" label="Ghost"       leftIcon={<Plus />} />
    </div>
  ),
};

// ─── Full matrix ───────────────────────────────────────────────────────────
export const FullMatrix = {
  name: 'Full Matrix',
  parameters: { layout: 'padded' },
  render: () => {
    const styles_list = ['Primary', 'Secondary', 'Tertiary', 'Success', 'Error'];
    const sizes = ['small', 'medium', 'large'];
    return (
      <div style={{ fontFamily: "'Inter', system-ui, sans-serif", padding: 24 }}>
        <table style={{ borderCollapse: 'collapse', width: '100%' }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#9ea0a9', paddingBottom: 12, borderBottom: '1px solid #e4e5e8' }}>Style</th>
              {sizes.map(sz => (
                <th key={sz} style={{ textAlign: 'left', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#9ea0a9', paddingBottom: 12, borderBottom: '1px solid #e4e5e8' }}>{sz}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {styles_list.map(s => (
              <tr key={s} style={{ borderBottom: '1px solid #f4f4f5' }}>
                <td style={{ fontSize: 12, fontFamily: 'monospace', color: '#63656e', paddingTop: 16, paddingBottom: 16, paddingRight: 16 }}>{s}</td>
                {sizes.map(sz => (
                  <td key={sz} style={{ paddingTop: 16, paddingBottom: 16, paddingRight: 24 }}>
                    <Button style={s} size={sz} label="Button Text" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  },
};

// ─── Individual style stories ──────────────────────────────────────────────
export const Primary    = { args: { label: 'Primary',   style: 'Primary',   size: 'large' } };
export const Secondary  = { args: { label: 'Secondary', style: 'Secondary', size: 'large' } };
export const Tertiary   = { args: { label: 'Tertiary',  style: 'Tertiary',  size: 'large' } };
export const Success    = { args: { label: 'Success',   style: 'Success',   size: 'large' } };
export const Error      = { args: { label: 'Error',     style: 'Error',     size: 'large' } };
export const Disabled   = { args: { label: 'Disabled',  style: 'Primary',   size: 'large', disabled: true } };
