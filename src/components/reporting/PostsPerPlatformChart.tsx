import { useMemo, useState } from 'react'
import { format, subMonths } from 'date-fns'
import { de } from 'date-fns/locale'
import { PLATFORM_META } from '../../constants/platforms'
import { PLATFORMS, type Post } from '../../types'
import { PlatformIcon } from '../common/PlatformIcon'

interface Props {
  posts: Post[]
  monthsBack?: number
}

interface Cell {
  monthKey: string
  monthLabel: string
  counts: Record<string, number>
}

export function PostsPerPlatformChart({ posts, monthsBack = 5 }: Props) {
  const [hover, setHover] = useState<{ month: string; platform: string; count: number } | null>(
    null
  )

  const data: Cell[] = useMemo(() => {
    const now = new Date()
    const months: Cell[] = []
    for (let i = monthsBack; i >= 0; i--) {
      const d = subMonths(now, i)
      const monthKey = format(d, 'yyyy-MM')
      months.push({
        monthKey,
        monthLabel: format(d, 'MMM yy', { locale: de }),
        counts: Object.fromEntries(PLATFORMS.map((p) => [p, 0])),
      })
    }
    const byKey = new Map(months.map((m) => [m.monthKey, m]))
    for (const post of posts) {
      if (!post.scheduledAt) continue
      const monthKey = format(new Date(post.scheduledAt), 'yyyy-MM')
      const cell = byKey.get(monthKey)
      if (!cell) continue
      for (const platform of post.platforms) {
        cell.counts[platform] = (cell.counts[platform] ?? 0) + 1
      }
    }
    return months
  }, [posts, monthsBack])

  const maxCount = Math.max(1, ...data.flatMap((m) => Object.values(m.counts)))
  const barMaxHeight = 96

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-4">
        {PLATFORMS.map((p) => (
          <div key={p} className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
            <span
              className="h-2.5 w-2.5 rounded-sm"
              style={{ backgroundColor: PLATFORM_META[p].color }}
            />
            <PlatformIcon platform={p} className="h-3.5 w-3.5" />
            {PLATFORM_META[p].label}
          </div>
        ))}
      </div>

      <div className="flex items-end gap-4 overflow-x-auto pb-2" style={{ height: barMaxHeight + 32 }}>
        {data.map((cell) => (
          <div key={cell.monthKey} className="flex flex-col items-center gap-1.5">
            <div className="flex items-end gap-0.5" style={{ height: barMaxHeight }}>
              {PLATFORMS.map((p) => {
                const count = cell.counts[p] ?? 0
                const height = count === 0 ? 0 : Math.max(3, (count / maxCount) * barMaxHeight)
                const isHovered =
                  hover?.month === cell.monthKey && hover?.platform === p
                return (
                  <div
                    key={p}
                    className="relative w-2.5 rounded-t"
                    style={{
                      height,
                      backgroundColor: PLATFORM_META[p].color,
                      opacity: isHovered ? 1 : 0.85,
                    }}
                    onMouseEnter={() => setHover({ month: cell.monthKey, platform: p, count })}
                    onMouseLeave={() => setHover(null)}
                  >
                    {isHovered && (
                      <div className="absolute -top-7 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-medium text-white">
                        {PLATFORM_META[p].label}: {count}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
            <span className="text-[11px] font-medium text-slate-500">{cell.monthLabel}</span>
          </div>
        ))}
      </div>

      <table className="mt-6 w-full border-collapse text-left text-xs">
        <caption className="mb-1 text-left text-[11px] text-slate-400">
          Tabellarische Ansicht der geplanten Posts pro Plattform und Monat
        </caption>
        <thead>
          <tr className="border-b border-slate-200 text-slate-400">
            <th className="py-1.5 pr-3 font-medium">Monat</th>
            {PLATFORMS.map((p) => (
              <th key={p} className="py-1.5 pr-3 font-medium">
                {PLATFORM_META[p].label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((cell) => (
            <tr key={cell.monthKey} className="border-b border-slate-100 text-slate-700">
              <td className="py-1.5 pr-3 font-medium">{cell.monthLabel}</td>
              {PLATFORMS.map((p) => (
                <td key={p} className="py-1.5 pr-3 tabular-nums">
                  {cell.counts[p] ?? 0}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
