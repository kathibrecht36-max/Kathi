interface Props {
  caption: string
  hashtags: string
  onChange: (value: string) => void
}

export function HashtagEditor({ caption, hashtags, onChange }: Props) {
  const tagCount = hashtags
    .split(/\s+/)
    .map((t) => t.trim())
    .filter(Boolean).length

  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <label className="text-xs font-medium text-slate-600">Hashtags</label>
        <span className="text-xs text-slate-400">{tagCount} Tags</span>
      </div>
      <textarea
        value={hashtags}
        onChange={(e) => onChange(e.target.value)}
        rows={2}
        placeholder="#beispiel #contentplanung"
        className="w-full resize-none rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-300"
      />
      {(caption || hashtags) && (
        <div className="mt-2 rounded-md bg-slate-50 p-2 text-xs text-slate-600">
          <span className="mb-1 block font-medium text-slate-400">
            Vorschau (Text + Hashtags)
          </span>
          <p className="whitespace-pre-wrap">
            {caption}
            {caption && hashtags ? '\n\n' : ''}
            {hashtags}
          </p>
        </div>
      )}
    </div>
  )
}
