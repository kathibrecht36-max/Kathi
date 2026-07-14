import { Plus } from 'lucide-react'
import type { Post } from '../../types'
import { dateKey, formatDe, isSameDay, weekDays } from '../../utils/dateUtils'
import { DraggablePostCard } from './DraggablePostCard'
import { DroppableDay } from './DroppableDay'

interface Props {
  currentDate: Date
  posts: Post[]
  onDayClick: (day: Date) => void
  onPostClick: (post: Post) => void
}

export function WeekView({ currentDate, posts, onDayClick, onPostClick }: Props) {
  const days = weekDays(currentDate)
  const today = new Date()

  const postsByDay = (day: Date) =>
    posts
      .filter((p) => p.scheduledAt && isSameDay(new Date(p.scheduledAt), day))
      .sort((a, b) => (a.scheduledAt! < b.scheduledAt! ? -1 : 1))

  return (
    <div className="grid flex-1 grid-cols-7 overflow-y-auto">
      {days.map((day) => {
        const dayPosts = postsByDay(day)
        const isToday = isSameDay(day, today)
        return (
          <DroppableDay
            key={dateKey(day)}
            id={dateKey(day)}
            className="group flex min-h-full flex-col gap-2 border-r border-slate-100 bg-white p-3"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-slate-400">{formatDe(day, 'EEEE')}</p>
                <p
                  className={`text-lg font-semibold ${isToday ? 'text-violet-600' : 'text-slate-800'}`}
                >
                  {formatDe(day, 'd. MMM')}
                </p>
              </div>
              <button
                onClick={() => onDayClick(day)}
                className="rounded p-1 text-slate-300 opacity-0 hover:bg-slate-100 hover:text-violet-600 group-hover:opacity-100"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <div className="flex flex-1 flex-col gap-2">
              {dayPosts.map((post) => (
                <DraggablePostCard key={post.id} post={post} onClick={() => onPostClick(post)} />
              ))}
              {dayPosts.length === 0 && (
                <p className="mt-4 text-center text-xs text-slate-300">Keine Posts</p>
              )}
            </div>
          </DroppableDay>
        )
      })}
    </div>
  )
}
