import type { ReactNode } from "react";

export const controlInputClass = "control-input h-[39px] w-full rounded-[7px] border border-[#e0e4df] bg-white px-[11px] text-xs text-[#354139] outline-none transition placeholder:text-[#adb5af] focus:border-[#9cad9e] focus:ring-[3px] focus:ring-[#4f6f55]/[0.09]";

export function SettingField({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="setting-field flex min-w-0 flex-col gap-2">
      <span className="setting-label text-[11px] font-semibold text-[#515c54]">{label}</span>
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
      <input className={controlInputClass} type={type} value={value} placeholder={placeholder} min={min} max={max} step={step} onChange={(event) => onChange(event.target.value)} onBlur={onBlur} />
    </SettingField>
  );
}

export function TextArea({ label, value, onChange, rows = 3 }: { label: string; value: string; onChange: (value: string) => void; rows?: number }) {
  return (
    <SettingField label={label}>
      <textarea className={`${controlInputClass} control-textarea min-h-[80px] resize-y py-2.5 leading-[1.55]`} rows={rows} value={value} onChange={(event) => onChange(event.target.value)} />
    </SettingField>
  );
}

export function SelectInput({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
  return (
    <SettingField label={label}>
      <select className={controlInputClass} value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </SettingField>
  );
}

export function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <label className="toggle-row flex min-h-[42px] items-center justify-between text-[11px] font-semibold text-[#435047]">
      <span>{label}</span>
      <input className="toggle-input" type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
      <span className="toggle-track" aria-hidden="true"><span /></span>
    </label>
  );
}

export function PanelHeading({ title, description, children }: { title: string; description?: string; children?: ReactNode }) {
  return (
    <div className="panel-heading mb-5 flex items-start justify-between">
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
      <div className="color-control flex h-[39px] items-center gap-[9px] rounded-[7px] border border-[#e0e4df] bg-white pl-[5px] pr-[10px]">
        <input aria-label={label} type="color" value={value} onChange={(event) => onChange(event.target.value.toUpperCase())} />
        <span>{value.toUpperCase()}</span>
      </div>
    </SettingField>
  );
}
