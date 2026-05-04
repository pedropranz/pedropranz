import React, { useState } from 'react';
import './Form.css';

/**
 * NumberInput — generated from Figma "Input__number" (node 1818:5490).
 *
 * Design tokens:
 *   Button:  44×44px, border-radius 48px, bg #e9d7fe, icon color #6941c6
 *   Value:   fontSize 16px, fontWeight 600, color #222326
 *   Disabled: buttons bg #f4f4f5, value color #63656e
 */
const MinusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);
const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

export function NumberInput({
  value,
  defaultValue = 0,
  min,
  max,
  step         = 1,
  disabled     = false,
  onChange,
}) {
  const [internal, setInternal] = useState(defaultValue);
  const isControlled = value !== undefined;
  const current = isControlled ? value : internal;

  function update(next) {
    const clamped = (min != null && next < min) ? min
      : (max != null && next > max) ? max
      : next;
    if (!isControlled) setInternal(clamped);
    onChange?.(clamped);
  }

  const atMin = min != null && current <= min;
  const atMax = max != null && current >= max;

  return (
    <div className={`number-input ds-form${disabled ? ' number-input--disabled' : ''}`}>
      <button
        className="number-input__btn"
        type="button"
        onClick={() => update(current - step)}
        disabled={disabled || atMin}
        aria-label="Decrease"
      >
        <MinusIcon />
      </button>

      <span className="number-input__value">{current}</span>

      <button
        className="number-input__btn"
        type="button"
        onClick={() => update(current + step)}
        disabled={disabled || atMax}
        aria-label="Increase"
      >
        <PlusIcon />
      </button>
    </div>
  );
}

export default NumberInput;
