interface Props {
  label: string
  value: string
  onChange: (value: string) => void
  limit: number
  rows?: number
  placeholder?: string
}

export function CaptionEditor({ label, value, onChange, limit, rows = 4, placeholder }: Props) {
  const remaining = limit - value.length
  const over = remaining < 0

  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <label className="text-xs font-medium text-slate-600">{label}</label>
        <span className={`text-xs ${over ? 'font-semibold text-red-600' : 'text-slate-400'}`}>
          {value.length} / {limit}
        </span>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        placeholder={placeholder}
        className={`w-full resize-none rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-300 ${
          over ? 'border-red-400' : 'border-slate-300'
        }`}
      />
    </div>
  )
}
