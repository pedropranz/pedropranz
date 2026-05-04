import React from 'react';
import './Form.css';

/**
 * CheckboxRadio — generated from Figma "Input__checkbox-radio" (node 1818:5406).
 *
 * Props match Figma variant properties exactly:
 *   type     — 'Checkbox' | 'Radio'
 *   size     — 'large' | 'small'
 *   disabled — maps to State=Disabled
 *   checked  — maps to isActive=True/False
 */
const CheckIcon = () => (
  <svg className="cb-radio__check" width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M2.5 7L5.5 10L11.5 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const SmallCheckIcon = () => (
  <svg className="cb-radio__check" width="10" height="10" viewBox="0 0 10 10" fill="none">
    <path d="M1.5 5L4 7.5L8.5 2.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export function CheckboxRadio({
  type     = 'Checkbox',
  size     = 'large',
  checked  = false,
  disabled = false,
  label    = 'Radio/checkbox item',
  onChange,
  name,
  value,
}) {
  const cls = [
    'cb-radio',
    `cb-radio--${type.toLowerCase()}`,
    `cb-radio--${size}`,
    checked  ? 'cb-radio--checked'  : '',
    disabled ? 'cb-radio--disabled' : '',
  ].filter(Boolean).join(' ');

  function handleClick() {
    if (!disabled) onChange?.(!checked);
  }

  return (
    <label className={cls} onClick={handleClick}>
      {/* Hidden native input for a11y */}
      <input
        type={type === 'Radio' ? 'radio' : 'checkbox'}
        checked={checked}
        disabled={disabled}
        name={name}
        value={value}
        onChange={() => {}}
        style={{ position: 'absolute', opacity: 0, width: 0, height: 0, pointerEvents: 'none' }}
        aria-hidden="true"
      />

      {/* Visual control */}
      <span className="cb-radio__control" aria-hidden="true">
        {checked && type === 'Checkbox' && (size === 'small' ? <SmallCheckIcon /> : <CheckIcon />)}
        {checked && type === 'Radio'    && <span className="cb-radio__dot" />}
      </span>

      {label && <span className="cb-radio__label">{label}</span>}
    </label>
  );
}

export default CheckboxRadio;
