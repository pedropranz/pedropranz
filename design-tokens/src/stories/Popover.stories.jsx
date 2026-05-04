import React, { useState } from 'react';
import {
  Popover, PopoverSearch, PopoverList, PopoverItem,
  PopoverStatusItem, PopoverDivider, PopoverSectionLabel,
  PopoverFooter, PopoverCollapsible,
} from '../components/Popover/Popover';
import { Tooltip } from '../components/Popover/Tooltip';
import { Button } from '../components/Button/Button';

// ─── Meta ──────────────────────────────────────────────────────────────────
export default {
  title: 'Components/Popover',
  parameters: { layout: 'centered' },
};

// ─── Shared trigger ────────────────────────────────────────────────────────
const Trigger = ({ label = 'Open Popover' }) => (
  <Button style="Secondary" size="medium" label={label} />
);

// ─── 1. Tooltip – all positions ────────────────────────────────────────────
export const TooltipPositions = {
  name: 'Tooltip — Positions',
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ display: 'flex', gap: 48, alignItems: 'center', justifyContent: 'center', padding: 64, flexWrap: 'wrap' }}>
      {['top', 'bottom', 'left', 'right'].map(pos => (
        <Tooltip key={pos} position={pos} content="Tooltip content.">
          <Button style="Primary" size="medium" label={`Hover me — ${pos}`} />
        </Tooltip>
      ))}
    </div>
  ),
};

// ─── 2. Searchable List ────────────────────────────────────────────────────
const ROOMS = [
  '001: Elevator Vestibule',
  '002: Entry',
  '003: Bar',
  '004: Powder Room',
  '005: Hallway/Laundry Closet',
  '006: Kitchen',
  '007: Living/Dining',
];

export const SearchableList = {
  name: 'Popover — Searchable List',
  render: () => {
    const [query, setQuery] = useState('');
    const [selected, setSelected] = useState(new Set(['002: Entry']));
    const filtered = ROOMS.filter(r => r.toLowerCase().includes(query.toLowerCase()));

    function toggle(item) {
      setSelected(prev => {
        const next = new Set(prev);
        next.has(item) ? next.delete(item) : next.add(item);
        return next;
      });
    }

    return (
      <Popover trigger={<Trigger label="Select Rooms" />} placement="bottom-start" title="Rooms">
        <PopoverSearch value={query} onChange={setQuery} placeholder="Search rooms…" />
        <PopoverList>
          {filtered.map(room => (
            <PopoverItem
              key={room}
              label={room}
              selected={selected.has(room)}
              onClick={() => toggle(room)}
            />
          ))}
          {filtered.length === 0 && (
            <li style={{ padding: '12px 16px', fontSize: 14, color: '#9ea0a9', fontFamily: 'Inter, sans-serif' }}>
              No results
            </li>
          )}
        </PopoverList>
      </Popover>
    );
  },
};

// ─── 3. Default List ───────────────────────────────────────────────────────
const ACTIONS = ['Rename', 'Duplicate', 'Move to…', 'Share', 'Download'];
const ActionIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="4" r="1" fill="currentColor"/>
    <circle cx="8" cy="8" r="1" fill="currentColor"/>
    <circle cx="8" cy="12" r="1" fill="currentColor"/>
  </svg>
);

export const DefaultList = {
  name: 'Popover — Default List',
  render: () => {
    const [active, setActive] = useState(null);
    return (
      <Popover trigger={<Trigger label="Actions" />} placement="bottom-start">
        <PopoverList>
          {ACTIONS.map(action => (
            <PopoverItem
              key={action}
              label={action}
              selected={active === action}
              showCheck={false}
              onClick={() => setActive(action)}
            />
          ))}
          <PopoverDivider />
          <PopoverItem
            label="Delete"
            showCheck={false}
            onClick={() => {}}
            icon={
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 4h10M6 4V2.5h4V4M5 4l.5 9h5L11 4" stroke="#ac3333" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            }
          />
        </PopoverList>
      </Popover>
    );
  },
};

// ─── 4. Status List ────────────────────────────────────────────────────────
const STATUSES = [
  { label: 'To Do',       color: '#9ea0a9' },
  { label: 'In Progress', color: '#778fed' },
  { label: 'In Review',   color: '#cd8b28' },
  { label: 'Done',        color: '#067503' },
  { label: 'Blocked',     color: '#ac3333' },
];

export const StatusList = {
  name: 'Popover — Status List',
  render: () => {
    const [status, setStatus] = useState('In Progress');
    return (
      <Popover trigger={<Trigger label={`Status: ${status}`} />} placement="bottom-start" title="Set Status">
        <PopoverList>
          {STATUSES.map(s => (
            <PopoverStatusItem
              key={s.label}
              label={s.label}
              color={s.color}
              selected={status === s.label}
              onClick={() => setStatus(s.label)}
            />
          ))}
        </PopoverList>
      </Popover>
    );
  },
};

// ─── 5. Collapsible List ───────────────────────────────────────────────────
export const CollapsibleList = {
  name: 'Popover — Collapsible List',
  render: () => {
    const [selected, setSelected] = useState(new Set());
    const toggle = item => setSelected(prev => { const n = new Set(prev); n.has(item) ? n.delete(item) : n.add(item); return n; });
    return (
      <Popover trigger={<Trigger label="Filter by…" />} placement="bottom-start" title="Filters">
        <PopoverList>
          <PopoverCollapsible label="Assignee" defaultOpen={true}>
            {['Alice', 'Bob', 'Carol', 'David'].map(name => (
              <PopoverItem key={name} label={name} selected={selected.has(name)} onClick={() => toggle(name)} />
            ))}
          </PopoverCollapsible>
          <PopoverDivider />
          <PopoverCollapsible label="Priority">
            {['Urgent', 'High', 'Medium', 'Low'].map(p => (
              <PopoverItem key={p} label={p} selected={selected.has(p)} onClick={() => toggle(p)} />
            ))}
          </PopoverCollapsible>
          <PopoverDivider />
          <PopoverCollapsible label="Due Date">
            {['Today', 'This week', 'This month', 'Overdue'].map(d => (
              <PopoverItem key={d} label={d} selected={selected.has(d)} onClick={() => toggle(d)} />
            ))}
          </PopoverCollapsible>
        </PopoverList>
        <PopoverFooter>
          <Button style="Tertiary" size="small" label="Clear all" onClick={() => setSelected(new Set())} />
          <Button style="Primary" size="small" label="Apply" />
        </PopoverFooter>
      </Popover>
    );
  },
};

// ─── 6. Multiple Columns ───────────────────────────────────────────────────
const COL_DATA = {
  'Floor 1': ['Lobby', 'Entry', 'Bar', 'Kitchen'],
  'Floor 2': ['Master Bedroom', 'Bathroom', 'Office', 'Hallway'],
  'Floor 3': ['Terrace', 'Storage', 'Utility'],
};

export const MultipleColumns = {
  name: 'Popover — Multiple Columns',
  render: () => {
    const [selected, setSelected] = useState(new Set());
    const toggle = item => setSelected(prev => { const n = new Set(prev); n.has(item) ? n.delete(item) : n.add(item); return n; });
    return (
      <Popover
        trigger={<Trigger label="Select Spaces" />}
        placement="bottom-start"
        title="Spaces"
        onClose={() => {}}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', minWidth: 420 }}>
          {Object.entries(COL_DATA).map(([floor, rooms], i) => (
            <div key={floor} style={{ borderRight: i < 2 ? '1px solid #e4e5e8' : 'none' }}>
              <PopoverSectionLabel>{floor}</PopoverSectionLabel>
              <PopoverList>
                {rooms.map(room => (
                  <PopoverItem
                    key={room}
                    label={room}
                    selected={selected.has(room)}
                    showCheck={false}
                    onClick={() => toggle(room)}
                  />
                ))}
              </PopoverList>
            </div>
          ))}
        </div>
        <PopoverFooter>
          <Button style="Primary" size="small" label={`Confirm (${selected.size})`} />
        </PopoverFooter>
      </Popover>
    );
  },
};

// ─── 7. With badge counts ──────────────────────────────────────────────────
const LABELS = [
  { name: 'Bug',      count: 12 },
  { name: 'Feature',  count: 4  },
  { name: 'Design',   count: 7  },
  { name: 'Backend',  count: 23 },
  { name: 'Frontend', count: 9  },
];

export const WithBadges = {
  name: 'Popover — With Badges',
  render: () => {
    const [selected, setSelected] = useState(new Set());
    const toggle = item => setSelected(prev => { const n = new Set(prev); n.has(item) ? n.delete(item) : n.add(item); return n; });
    return (
      <Popover trigger={<Trigger label="Label" />} placement="bottom-start" title="Add Label">
        <PopoverList>
          {LABELS.map(({ name, count }) => (
            <PopoverItem
              key={name}
              label={name}
              badge={count}
              selected={selected.has(name)}
              onClick={() => toggle(name)}
            />
          ))}
        </PopoverList>
      </Popover>
    );
  },
};

// ─── 8. Placements ────────────────────────────────────────────────────────
export const Placements = {
  name: 'Popover — Placements',
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', padding: 80, justifyContent: 'center', alignItems: 'center' }}>
      {['bottom-start', 'bottom', 'bottom-end', 'top-start', 'top', 'top-end'].map(p => (
        <Popover key={p} trigger={<Button style="Secondary" size="small" label={p} />} placement={p}>
          <PopoverList>
            <PopoverItem label="Option A" showCheck={false} />
            <PopoverItem label="Option B" showCheck={false} />
            <PopoverItem label="Option C" showCheck={false} />
          </PopoverList>
        </Popover>
      ))}
    </div>
  ),
};
