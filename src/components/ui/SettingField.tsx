import type { ReactNode } from "react";

export function SettingField({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="setting-field">
      <span className="setting-label">{label}</span>
      {children}
      {hint && <span className="setting-hint">{hint}</span>}
    </label>
  );
}

export function TextInput({ label, value, onChange, placeholder, type = "text", min, max, step, onBlur }: {
  label: string; value: string | number; onChange: (value: string) => void; placeholder?: string;
  type?: string; min?: number; max?: number; step?: number; onBlur?: () => void;
}) {
  return (
    <SettingField label={label}>
      <input className="control-input" type={type} value={value} placeholder={placeholder} min={min} max={max} step={step} onChange={(event) => onChange(event.target.value)} onBlur={onBlur} />
    </SettingField>
  );
}

export function TextArea({ label, value, onChange, rows = 3 }: { label: string; value: string; onChange: (value: string) => void; rows?: number }) {
  return (
    <SettingField label={label}>
      <textarea className="control-input control-textarea" rows={rows} value={value} onChange={(event) => onChange(event.target.value)} />
    </SettingField>
  );
}

export function SelectInput({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
  return (
    <SettingField label={label}>
      <select className="control-input" value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </SettingField>
  );
}

export function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <label className="toggle-row">
      <span>{label}</span>
      <input className="toggle-input" type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
      <span className="toggle-track" aria-hidden="true"><span /></span>
    </label>
  );
}

export function PanelHeading({ title, description, children }: { title: string; description?: string; children?: ReactNode }) {
  return (
    <div className="panel-heading">
      <div>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {children}
    </div>
  );
}

export function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <SettingField label={label}>
      <div className="color-control">
        <input aria-label={label} type="color" value={value} onChange={(event) => onChange(event.target.value.toUpperCase())} />
        <span>{value.toUpperCase()}</span>
      </div>
    </SettingField>
  );
}
