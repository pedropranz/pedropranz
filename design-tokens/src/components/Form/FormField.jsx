import React from 'react';
import './Form.css';

/**
 * FormField — wrapper generated from Figma "Form" component set (node 3455:2402).
 *
 * Variants
 *   label        — show/hide label (└ Label)
 *   required     — show required asterisk (   └ Required)
 *   helperText   — show/hide helper text below input (└ Helper Text)
 *   counterText  — show/hide character counter (└ Counter Text)
 *   error        — Error=True adds red border + error message (Error variant)
 */
export function FormField({
  label,
  showLabel    = true,
  required     = false,
  helperText,
  showHelper   = true,
  errorMessage,
  error        = false,
  maxLength,
  currentLength,
  showCounter  = false,
  children,
  htmlFor,
}) {
  const hasFooter = (showHelper && (helperText || error)) || showCounter;

  return (
    <div className="form-field ds-form">
      {/* Label row */}
      {showLabel && label && (
        <div className="form-field__label-row">
          <label className="form-field__label" htmlFor={htmlFor}>{label}</label>
          {required && <span className="form-field__required" aria-hidden="true">*</span>}
        </div>
      )}

      {/* Input slot — cloned to inject error prop */}
      {children}

      {/* Footer: helper/error + counter */}
      {hasFooter && (
        <div className="form-field__footer">
          {showHelper && (error ? (
            <span className="form-field__helper form-field__helper--error">
              <svg className="form-field__helper-icon" width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.4"/>
                <path d="M7 4v3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                <circle cx="7" cy="10" r="0.75" fill="currentColor"/>
              </svg>
              {errorMessage || 'Error text'}
            </span>
          ) : helperText ? (
            <span className="form-field__helper">{helperText}</span>
          ) : null)}

          {showCounter && maxLength != null && (
            <span className="form-field__counter">
              {currentLength ?? 0}/{maxLength}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default FormField;
