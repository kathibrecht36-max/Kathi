import { PLATFORM_META, STATUS_META } from '../../constants/platforms'
import type { Post } from '../../types'
import { PlatformIcon } from '../common/PlatformIcon'

interface Props {
  post: Post
  onClick: () => void
  compact?: boolean
  dragHandleProps?: Record<string, unknown>
}

export function PostCard({ post, onClick, compact, dragHandleProps }: Props) {
  const primaryPlatform = post.platforms[0]
  const meta = primaryPlatform ? PLATFORM_META[primaryPlatform] : null
  const statusMeta = STATUS_META[post.status]
  const time = post.scheduledAt
    ? new Date(post.scheduledAt).toLocaleTimeString('de-DE', {
        hour: '2-digit',
        minute: '2-digit',
      })
    : null

  return (
    <button
      onClick={onClick}
      {...dragHandleProps}
      className={`w-full cursor-pointer rounded-md border-l-4 bg-white p-2 text-left shadow-sm ring-1 ring-slate-200 transition-shadow hover:shadow-md ${
        meta ? meta.border : 'border-slate-300'
      }`}
    >
      <div className="flex items-center gap-1.5">
        {post.platforms.map((p) => (
          <PlatformIcon key={p} platform={p} className="h-3 w-3 text-slate-500" />
        ))}
        {time && !compact && (
          <span className="ml-auto text-[10px] font-medium text-slate-400">{time}</span>
        )}
      </div>
      <p className="mt-1 truncate text-xs font-medium text-slate-800">
        {post.title || 'Ohne Titel'}
      </p>
      {!compact && (
        <span
          className={`mt-1 inline-block rounded-full px-1.5 py-0.5 text-[10px] font-medium ${statusMeta.color}`}
        >
          {statusMeta.label}
        </span>
      )}
    </button>
  )
}
