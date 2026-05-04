import React from 'react';
import './Button.css';

/**
 * Button — generated from Figma component "Button" (node 1818:1443).
 *
 * Variants
 *   style : Primary | Secondary | Tertiary | Success | Error
 *   size  : small | medium | large
 *   state : handled via CSS (:hover, :active, :focus-visible, :disabled)
 */
export function Button({
  label = 'Button Text',
  style = 'Primary',
  size = 'large',
  leftIcon = null,
  rightIcon = null,
  disabled = false,
  fullWidth = false,
  onClick,
  type = 'button',
  ...rest
}) {
  const cls = [
    'btn',
    `btn--${size}`,
    `btn--${style.toLowerCase()}`,
    fullWidth ? 'btn--full' : '',
  ].filter(Boolean).join(' ');

  return (
    <button
      className={cls}
      type={type}
      disabled={disabled}
      aria-disabled={disabled}
      onClick={disabled ? undefined : onClick}
      {...rest}
    >
      {leftIcon && <span className="btn__icon btn__icon--left">{leftIcon}</span>}
      <span className="btn__label">{label}</span>
      {rightIcon && <span className="btn__icon btn__icon--right">{rightIcon}</span>}
    </button>
  );
}

export default Button;
