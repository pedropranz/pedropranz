import React, { useState, useRef, useEffect } from 'react';
import './Popover.css';

/* ─── Icons (inline SVG, no deps) ─────────────────────────────────────────── */
const SearchIcon = () => (
  <svg className="popover__search-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.4"/>
    <path d="M10.5 10.5L13 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
);
const CheckIcon = () => (
  <svg className="popover__item-check" width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M2.5 7L5.5 10L11.5 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);
const ChevronDown = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M3 5L7 9L11 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

/* ─── Popover container ────────────────────────────────────────────────────── */
/**
 * Popover — floating panel anchored to a trigger element.
 *
 * Generated from Figma "PopOver" component set (nodes 4612:2922–4612:3053).
 *
 * Props
 *   trigger    — React element that opens the popover on click
 *   placement  — bottom-start | bottom-end | bottom | top-start | top-end | top
 *   title      — optional header text
 *   onClose    — optional close callback (shows × button)
 *   open       — controlled open state (uncontrolled if omitted)
 *   onOpenChange — controlled open handler
 */
export function Popover({
  trigger,
  placement = 'bottom-start',
  title,
  children,
  onClose,
  open: controlledOpen,
  onOpenChange,
}) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : internalOpen;

  const wrapperRef = useRef(null);

  function toggle() {
    if (isControlled) onOpenChange?.(!isOpen);
    else setInternalOpen(v => !v);
  }
  function close() {
    if (isControlled) onOpenChange?.(false);
    else setInternalOpen(false);
    onClose?.();
  }

  // Close on outside click
  useEffect(() => {
    if (!isOpen) return;
    function handler(e) {
      if (!wrapperRef.current?.contains(e.target)) close();
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    function handler(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen]);

  return (
    <span className="popover-wrapper" ref={wrapperRef}>
      <span onClick={toggle} style={{ cursor: 'pointer' }}>
        {trigger}
      </span>
      {isOpen && (
        <div
          className={`popover popover--${placement}`}
          role="dialog"
          aria-modal="false"
        >
          {(title || onClose) && (
            <div className="popover__header">
              {title && <span className="popover__title">{title}</span>}
              {onClose && (
                <button className="popover__close" onClick={close} aria-label="Close">
                  <CloseIcon />
                </button>
              )}
            </div>
          )}
          {children}
        </div>
      )}
    </span>
  );
}

/* ─── Popover sub-components (matches Figma content variants) ─────────────── */

/** Search input row — "PopOver / Search" */
export function PopoverSearch({ value, onChange, placeholder = 'Search…' }) {
  return (
    <div className="popover__search">
      <SearchIcon />
      <input
        className="popover__search-input"
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={e => onChange?.(e.target.value)}
      />
    </div>
  );
}

/** Scrollable list container */
export function PopoverList({ children }) {
  return <ul className="popover__list" role="listbox">{children}</ul>;
}

/** Single row item — "PopOver / Row Item" */
export function PopoverItem({
  label,
  selected = false,
  disabled = false,
  icon = null,
  badge = null,
  showCheck = true,
  onClick,
}) {
  return (
    <li
      className={[
        'popover__item',
        selected  ? 'popover__item--selected'  : '',
        disabled  ? 'popover__item--disabled'  : '',
      ].filter(Boolean).join(' ')}
      role="option"
      aria-selected={selected}
      onClick={disabled ? undefined : onClick}
    >
      <span className="popover__checkbox" aria-hidden="true">
        {selected && (
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M1.5 5L4 7.5L8.5 2.5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </span>
      {icon && <span className="popover__item-icon">{icon}</span>}
      <span style={{ flex: 1 }}>{label}</span>
      {badge != null && <span className="popover__item-badge">{badge}</span>}
      {showCheck && selected && !badge && <CheckIcon />}
    </li>
  );
}

/** Status row item — "PopOver / Row Status Item" */
export function PopoverStatusItem({
  label,
  color = '#9ea0a9',
  selected = false,
  onClick,
}) {
  return (
    <li
      className={['popover__item', selected ? 'popover__item--selected' : ''].filter(Boolean).join(' ')}
      role="option"
      aria-selected={selected}
      onClick={onClick}
    >
      <span className="popover__status-dot" style={{ background: color }} />
      <span style={{ flex: 1 }}>{label}</span>
      {selected && <CheckIcon />}
    </li>
  );
}

/** Divider */
export function PopoverDivider() {
  return <div className="popover__divider" role="separator" />;
}

/** Section label */
export function PopoverSectionLabel({ children }) {
  return <div className="popover__section-label">{children}</div>;
}

/** Footer slot */
export function PopoverFooter({ children }) {
  return <div className="popover__footer">{children}</div>;
}

/** Collapsible section */
export function PopoverCollapsible({ label, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <>
      <li
        className="popover__item"
        onClick={() => setOpen(v => !v)}
        style={{ fontWeight: 600, color: '#222326' }}
      >
        <span style={{ flex: 1 }}>{label}</span>
        <span style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 140ms', color: '#9ea0a9' }}>
          <ChevronDown />
        </span>
      </li>
      {open && children}
    </>
  );
}

export default Popover;
