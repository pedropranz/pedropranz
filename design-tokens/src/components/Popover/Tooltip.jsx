import React from 'react';
import './Popover.css';

/**
 * Tooltip — generated from Figma component "Tooltip" (node 1818:7782).
 *
 * Positions: top | bottom | left | right
 * Shows on hover / focus-within of the trigger child.
 */
export function Tooltip({
  content,
  position = 'top',
  children,
}) {
  return (
    <span className="tooltip-wrapper">
      {children}
      <span className={`tooltip tooltip--${position}`} role="tooltip">
        {/* Arrow rendered first for top/right, last for bottom/left via flex-direction */}
        <span className="tooltip__arrow" aria-hidden="true" />
        <span className="tooltip__bubble">{content}</span>
      </span>
    </span>
  );
}

export default Tooltip;
