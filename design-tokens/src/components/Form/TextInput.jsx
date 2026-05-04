import React, { useState, useId } from 'react';
import './Form.css';

/**
 * TextInput — generated from Figma "Input__text" (node 1818:5252).
 *
 * States (auto via CSS focus + controlled via `state` prop for Storybook demos)
 *   Default  — border #9ea0a9 1px
 *   Focus    — border #9ea0a9 2px  (CSS :focus-within)
 *   Active   — border #9e77ed 2px  (typing / has interaction)
 *   Filled   — border #b692f6 1px  (has value, not focused)
 *   Disabled — bg #f4f4f5, border #d4d5d9 1px
 *   Error    — border #ac3333 2px  (injected by FormField)
 *
 * Extra slots (Figma boolean props)
 *   prefix / suffix   — text adorners
 *   leftIcon / rightIcon — SVG icon slots
 */
export function TextInput({
  placeholder = 'Text',
  value,
  defaultValue,
  onChange,
  disabled   = false,
  error      = false,
  prefix,
  suffix,
  leftIcon,
  rightIcon,
  id,
  name,
  type       = 'text',
  maxLength,
  autoFocus,
  ...rest
}) {
  const [internalValue, setInternalValue] = useState(defaultValue ?? '');
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  function handleChange(e) {
    if (!isControlled) setInternalValue(e.target.value);
    onChange?.(e);
  }

  // Derive visual state class
  const isFilled  = !disabled && !error && currentValue.length > 0;
  const stateClass = disabled ? 'text-input--disabled'
    : error       ? 'text-input--error'
    : isFilled    ? 'text-input--filled'
    : '';

  return (
    <div className={`text-input ds-form ${stateClass}`}>
      {leftIcon  && <span className="text-input__icon">{leftIcon}</span>}
      {prefix    && <span className="text-input__affix">{prefix}</span>}
      <input
        id={id}
        name={name}
        type={type}
        className="text-input__field"
        placeholder={placeholder}
        value={currentValue}
        onChange={handleChange}
        disabled={disabled}
        maxLength={maxLength}
        autoFocus={autoFocus}
        aria-invalid={error}
        {...rest}
      />
      {suffix    && <span className="text-input__affix">{suffix}</span>}
      {rightIcon && <span className="text-input__icon">{rightIcon}</span>}
    </div>
  );
}

export default TextInput;
