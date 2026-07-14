import { PLATFORM_META, STATUS_META } from '../../constants/platforms'
import { PLATFORMS, POST_STATUSES, type Platform, type PostStatus } from '../../types'
import { PlatformIcon } from './PlatformIcon'

interface Props {
  activePlatforms: Platform[]
  activeStatuses: PostStatus[]
  onTogglePlatform: (p: Platform) => void
  onToggleStatus: (s: PostStatus) => void
  onReset: () => void
}

export function FilterBar({
  activePlatforms,
  activeStatuses,
  onTogglePlatform,
  onToggleStatus,
  onReset,
}: Props) {
  const hasFilters = activePlatforms.length > 0 || activeStatuses.length > 0

  return (
    <div className="flex flex-wrap items-center gap-4 border-b border-slate-200 bg-white px-6 py-3">
      <div className="flex items-center gap-1.5">
        <span className="mr-1 text-xs font-medium uppercase tracking-wide text-slate-400">
          Plattform
        </span>
        {PLATFORMS.map((p) => {
          const meta = PLATFORM_META[p]
          const active = activePlatforms.includes(p)
          return (
            <button
              key={p}
              onClick={() => onTogglePlatform(p)}
              className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                active
                  ? `${meta.bg} ${meta.border} ${meta.text}`
                  : 'border-slate-200 text-slate-500 hover:bg-slate-50'
              }`}
            >
              <PlatformIcon platform={p} className="h-3.5 w-3.5" />
              {meta.label}
            </button>
          )
        })}
      </div>
      <div className="flex items-center gap-1.5">
        <span className="mr-1 text-xs font-medium uppercase tracking-wide text-slate-400">
          Status
        </span>
        {POST_STATUSES.map((s) => {
          const meta = STATUS_META[s]
          const active = activeStatuses.includes(s)
          return (
            <button
              key={s}
              onClick={() => onToggleStatus(s)}
              className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                active
                  ? `${meta.color} border-transparent`
                  : 'border-slate-200 text-slate-500 hover:bg-slate-50'
              }`}
            >
              {meta.label}
            </button>
          )
        })}
      </div>
      {hasFilters && (
        <button
          onClick={onReset}
          className="ml-auto text-xs font-medium text-violet-600 hover:text-violet-800"
        >
          Filter zurücksetzen
        </button>
      )}
    </div>
  )
}
