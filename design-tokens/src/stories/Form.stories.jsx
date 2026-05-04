import React, { useState } from 'react';
import { FormField }    from '../components/Form/FormField';
import { TextInput }    from '../components/Form/TextInput';
import { CheckboxRadio } from '../components/Form/CheckboxRadio';
import { NumberInput }  from '../components/Form/NumberInput';

// ─── Shared icon stubs ─────────────────────────────────────────────────────
const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.4"/>
    <path d="M10.5 10.5L13 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
);
const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M1.5 8s2-4.5 6.5-4.5S14.5 8 14.5 8s-2 4.5-6.5 4.5S1.5 8 1.5 8Z" stroke="currentColor" strokeWidth="1.4"/>
    <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.4"/>
  </svg>
);
const AtIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.4"/>
    <path d="M10.5 8c0 1.933.5 3 1.5 3s1.5-1.5 1.5-3a5.5 5.5 0 1 0-2 4.243" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
);

// ═══════════════════════════════════════════════════════════════════════════
// FORMFIELD
// ═══════════════════════════════════════════════════════════════════════════
export default {
  title: 'Components/Form',
  parameters: { layout: 'padded' },
};

// ─── 1. FormField + TextInput playground ──────────────────────────────────
export const FormFieldPlayground = {
  name: 'FormField — Playground',
  argTypes: {
    label:        { control: 'text',    description: 'Label text (└ Label)' },
    showLabel:    { control: 'boolean', description: 'Toggle label visibility' },
    required:     { control: 'boolean', description: 'Show required asterisk (*) in red' },
    helperText:   { control: 'text',    description: 'Helper text below input (└ Helper Text)' },
    showHelper:   { control: 'boolean', description: 'Toggle helper text visibility' },
    error:        { control: 'boolean', description: 'Error=True — red border + error message' },
    errorMessage: { control: 'text',    description: 'Error message text' },
    showCounter:  { control: 'boolean', description: 'Show character counter (└ Counter Text)' },
    maxLength:    { control: 'number',  description: 'Max character count' },
    disabled:     { control: 'boolean', description: 'Disabled state' },
    placeholder:  { control: 'text',    description: 'Input placeholder' },
  },
  args: {
    label:        'Label',
    showLabel:    true,
    required:     true,
    helperText:   '',
    showHelper:   true,
    error:        false,
    errorMessage: 'Error text',
    showCounter:  false,
    maxLength:    240,
    disabled:     false,
    placeholder:  'Text',
  },
  render: (args) => {
    const [value, setValue] = useState('');
    return (
      <div style={{ maxWidth: 360 }}>
        <FormField
          label={args.label}
          showLabel={args.showLabel}
          required={args.required}
          helperText={args.helperText}
          showHelper={args.showHelper}
          error={args.error}
          errorMessage={args.errorMessage}
          showCounter={args.showCounter}
          maxLength={args.maxLength}
          currentLength={value.length}
        >
          <TextInput
            placeholder={args.placeholder}
            value={value}
            onChange={e => setValue(e.target.value)}
            disabled={args.disabled}
            error={args.error}
            maxLength={args.showCounter ? args.maxLength : undefined}
          />
        </FormField>
      </div>
    );
  },
};

// ═══════════════════════════════════════════════════════════════════════════
// TEXTINPUT
// ═══════════════════════════════════════════════════════════════════════════
export const TextInputPlayground = {
  name: 'TextInput — Playground',
  argTypes: {
    placeholder:  { control: 'text',    description: 'Placeholder text' },
    disabled:     { control: 'boolean', description: 'State=Disabled — bg #f4f4f5, border #d4d5d9' },
    error:        { control: 'boolean', description: 'Error state — border #ac3333 2px' },
    prefix:       { control: 'text',    description: 'Prefix text (Prefix boolean prop)' },
    suffix:       { control: 'text',    description: 'Suffix text (Suffix boolean prop)' },
    showLeftIcon: { control: 'boolean', description: 'Left Icon slot' },
    showRightIcon:{ control: 'boolean', description: 'Right Icon slot' },
  },
  args: {
    placeholder:   'Text',
    disabled:      false,
    error:         false,
    prefix:        '',
    suffix:        '',
    showLeftIcon:  false,
    showRightIcon: false,
  },
  render: (args) => {
    const [value, setValue] = useState('');
    return (
      <div style={{ maxWidth: 360 }}>
        <TextInput
          placeholder={args.placeholder}
          value={value}
          onChange={e => setValue(e.target.value)}
          disabled={args.disabled}
          error={args.error}
          prefix={args.prefix || undefined}
          suffix={args.suffix || undefined}
          leftIcon={args.showLeftIcon  ? <SearchIcon /> : undefined}
          rightIcon={args.showRightIcon ? <EyeIcon />   : undefined}
        />
      </div>
    );
  },
};

// ─── All input states ──────────────────────────────────────────────────────
export const TextInputStates = {
  name: 'TextInput — All States',
  render: () => {
    const rows = [
      { label: 'Default',  el: <TextInput placeholder="Text" /> },
      { label: 'Focus',    el: <TextInput placeholder="Text" autoFocus /> },
      { label: 'Filled',   el: <TextInput defaultValue="Hello world" /> },
      { label: 'Disabled', el: <TextInput placeholder="Text" disabled /> },
      { label: 'Error',    el: <TextInput defaultValue="bad@value" error /> },
    ];
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 400, fontFamily: 'Inter, sans-serif' }}>
        {rows.map(({ label, el }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ width: 68, fontSize: 12, fontFamily: 'monospace', color: '#63656e', flexShrink: 0 }}>{label}</span>
            <div style={{ flex: 1 }}>{el}</div>
          </div>
        ))}
      </div>
    );
  },
};

// ─── Input with adorners ───────────────────────────────────────────────────
export const TextInputAdorners = {
  name: 'TextInput — Adorners',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 400, fontFamily: 'Inter, sans-serif' }}>
      <TextInput placeholder="Search…"     leftIcon={<SearchIcon />} />
      <TextInput placeholder="Password"    rightIcon={<EyeIcon />} />
      <TextInput placeholder="Username"    leftIcon={<AtIcon />} />
      <TextInput placeholder="Amount"      prefix="$" />
      <TextInput placeholder="Domain"      suffix=".com" />
      <TextInput placeholder="Price"       prefix="USD" suffix="per unit" />
    </div>
  ),
};

// ═══════════════════════════════════════════════════════════════════════════
// CHECKBOX / RADIO
// ═══════════════════════════════════════════════════════════════════════════
export const CheckboxRadioPlayground = {
  name: 'CheckboxRadio — Playground',
  argTypes: {
    type:     { control: 'radio',   options: ['Checkbox', 'Radio'],    description: 'Type variant' },
    size:     { control: 'radio',   options: ['large', 'small'],       description: 'Size variant — large (24px) | small (18px)' },
    checked:  { control: 'boolean', description: 'isActive=True/False — toggle checked state' },
    disabled: { control: 'boolean', description: 'State=Disabled — muted colors, not interactive' },
    label:    { control: 'text',    description: 'Label text' },
  },
  args: {
    type:     'Checkbox',
    size:     'large',
    checked:  false,
    disabled: false,
    label:    'Radio/checkbox item',
  },
  render: (args) => {
    const [checked, setChecked] = useState(args.checked);
    // Sync when Controls change
    React.useEffect(() => setChecked(args.checked), [args.checked]);
    return (
      <CheckboxRadio
        type={args.type}
        size={args.size}
        checked={checked}
        disabled={args.disabled}
        label={args.label}
        onChange={setChecked}
      />
    );
  },
};

// ─── All checkbox/radio variants ───────────────────────────────────────────
export const CheckboxRadioMatrix = {
  name: 'CheckboxRadio — Full Matrix',
  render: () => {
    const [state, setState] = useState({});
    const toggle = key => setState(s => ({ ...s, [key]: !s[key] }));

    const rows = [
      { key: 'cb-lg-on',  type: 'Checkbox', size: 'large',  label: 'Checkbox large — checked',    checked: true  },
      { key: 'cb-lg-off', type: 'Checkbox', size: 'large',  label: 'Checkbox large — unchecked',  checked: false },
      { key: 'cb-sm-on',  type: 'Checkbox', size: 'small',  label: 'Checkbox small — checked',    checked: true  },
      { key: 'cb-sm-off', type: 'Checkbox', size: 'small',  label: 'Checkbox small — unchecked',  checked: false },
      { key: 'rd-lg-on',  type: 'Radio',    size: 'large',  label: 'Radio large — checked',       checked: true  },
      { key: 'rd-lg-off', type: 'Radio',    size: 'large',  label: 'Radio large — unchecked',     checked: false },
      { key: 'cb-dis-on', type: 'Checkbox', size: 'large',  label: 'Checkbox disabled — checked', checked: true,  disabled: true },
      { key: 'cb-dis-off',type: 'Checkbox', size: 'large',  label: 'Checkbox disabled — unchecked',checked: false, disabled: true },
      { key: 'rd-dis-on', type: 'Radio',    size: 'large',  label: 'Radio disabled — checked',    checked: true,  disabled: true },
    ];

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {rows.map(r => (
          <CheckboxRadio
            key={r.key}
            type={r.type}
            size={r.size}
            label={r.label}
            checked={state[r.key] !== undefined ? state[r.key] : r.checked}
            disabled={r.disabled}
            onChange={() => toggle(r.key)}
          />
        ))}
      </div>
    );
  },
};

// ─── Radio group example ───────────────────────────────────────────────────
export const RadioGroup = {
  name: 'CheckboxRadio — Radio Group',
  render: () => {
    const [selected, setSelected] = useState('option-b');
    const options = [
      { value: 'option-a', label: 'Option A — Default selection' },
      { value: 'option-b', label: 'Option B — Pre-selected' },
      { value: 'option-c', label: 'Option C — Available option' },
      { value: 'option-d', label: 'Option D — Disabled', disabled: true },
    ];
    return (
      <fieldset style={{ border: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <legend style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: 16, color: '#222326', marginBottom: 8 }}>
          Select an option
        </legend>
        {options.map(o => (
          <CheckboxRadio
            key={o.value}
            type="Radio"
            size="large"
            name="demo-group"
            value={o.value}
            label={o.label}
            checked={selected === o.value}
            disabled={o.disabled}
            onChange={() => setSelected(o.value)}
          />
        ))}
      </fieldset>
    );
  },
};

// ═══════════════════════════════════════════════════════════════════════════
// NUMBER INPUT
// ═══════════════════════════════════════════════════════════════════════════
export const NumberInputPlayground = {
  name: 'NumberInput — Playground',
  argTypes: {
    defaultValue: { control: { type: 'number' }, description: 'Starting value' },
    min:          { control: { type: 'number' }, description: 'Minimum value (disables − at min)' },
    max:          { control: { type: 'number' }, description: 'Maximum value (disables + at max)' },
    step:         { control: { type: 'number' }, description: 'Increment / decrement step' },
    disabled:     { control: 'boolean',          description: 'State=Disabled — muted colors' },
  },
  args: {
    defaultValue: 3,
    min:          0,
    max:          99,
    step:         1,
    disabled:     false,
  },
  render: (args) => (
    <NumberInput
      defaultValue={args.defaultValue}
      min={args.min}
      max={args.max}
      step={args.step}
      disabled={args.disabled}
    />
  ),
};

// ─── Number input states ───────────────────────────────────────────────────
export const NumberInputStates = {
  name: 'NumberInput — States',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, fontFamily: 'Inter, sans-serif' }}>
      {[
        { label: 'Default',        props: { defaultValue: 3 } },
        { label: 'At minimum',     props: { defaultValue: 0, min: 0 } },
        { label: 'At maximum',     props: { defaultValue: 10, max: 10 } },
        { label: 'Disabled',       props: { defaultValue: 3, disabled: true } },
        { label: 'Step 5',         props: { defaultValue: 10, step: 5, min: 0, max: 50 } },
      ].map(({ label, props }) => (
        <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <span style={{ width: 100, fontSize: 12, fontFamily: 'monospace', color: '#63656e', flexShrink: 0 }}>{label}</span>
          <NumberInput {...props} />
        </div>
      ))}
    </div>
  ),
};

// ═══════════════════════════════════════════════════════════════════════════
// FULL FORM EXAMPLE
// ═══════════════════════════════════════════════════════════════════════════
export const FullFormExample = {
  name: 'Full Form — Composed Example',
  render: () => {
    const [form, setForm] = useState({
      firstName: '', lastName: '', email: '',
      quantity: 1, agree: false, newsletter: false, plan: 'pro',
    });
    const [submitted, setSubmitted] = useState(false);
    const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
    const emailError = submitted && !form.email.includes('@');

    return (
      <div style={{ maxWidth: 400, fontFamily: 'Inter, sans-serif' }}>
        <h2 style={{ margin: '0 0 24px', fontSize: 20, fontWeight: 700, color: '#222326' }}>Account Details</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <FormField label="First name" required showHelper={false}>
              <TextInput placeholder="Jane" value={form.firstName} onChange={e => set('firstName', e.target.value)} />
            </FormField>
            <FormField label="Last name" required showHelper={false}>
              <TextInput placeholder="Smith" value={form.lastName} onChange={e => set('lastName', e.target.value)} />
            </FormField>
          </div>

          <FormField
            label="Email address" required
            error={emailError} errorMessage="Please enter a valid email address"
            helperText="We'll never share your email." showHelper={!emailError}
          >
            <TextInput
              type="email" placeholder="jane@example.com"
              value={form.email} onChange={e => set('email', e.target.value)}
              leftIcon={<AtIcon />} error={emailError}
            />
          </FormField>

          <FormField label="Quantity" showHelper={false}>
            <NumberInput value={form.quantity} min={1} max={99} onChange={v => set('quantity', v)} />
          </FormField>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontSize: 16, fontWeight: 600, color: '#222326' }}>Plan</span>
            {[{ v: 'starter', l: 'Starter — Free' }, { v: 'pro', l: 'Pro — $12/mo' }, { v: 'team', l: 'Team — $49/mo' }].map(o => (
              <CheckboxRadio key={o.v} type="Radio" size="large" name="plan"
                label={o.l} value={o.v} checked={form.plan === o.v} onChange={() => set('plan', o.v)} />
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <CheckboxRadio type="Checkbox" size="large"
              label="I agree to the terms and conditions" checked={form.agree}
              onChange={v => set('agree', v)} />
            <CheckboxRadio type="Checkbox" size="small"
              label="Send me product updates and news" checked={form.newsletter}
              onChange={v => set('newsletter', v)} />
          </div>

          <button
            style={{ padding: '12px 16px', background: '#7f56d9', color: '#fff', border: 'none', borderRadius: 12, fontFamily: 'inherit', fontWeight: 700, fontSize: 14, cursor: 'pointer', letterSpacing: '0.025em' }}
            onClick={() => setSubmitted(true)}
          >
            Create account
          </button>

          {submitted && form.email.includes('@') && (
            <div style={{ padding: '12px 16px', background: '#c9f3da', borderRadius: 8, fontSize: 14, color: '#194d2e', fontWeight: 500 }}>
              ✓ Account created for {form.email}
            </div>
          )}
        </div>
      </div>
    );
  },
};
