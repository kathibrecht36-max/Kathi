import { Plus } from 'lucide-react'
import type { Post } from '../../types'
import { dateKey, format, isSameDay, isSameMonth, monthGridDays } from '../../utils/dateUtils'
import { DraggablePostCard } from './DraggablePostCard'
import { DroppableDay } from './DroppableDay'

interface Props {
  currentDate: Date
  posts: Post[]
  onDayClick: (day: Date) => void
  onPostClick: (post: Post) => void
}

const WEEKDAY_LABELS = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So']

export function MonthView({ currentDate, posts, onDayClick, onPostClick }: Props) {
  const days = monthGridDays(currentDate)
  const today = new Date()

  const postsByDay = (day: Date) =>
    posts
      .filter((p) => p.scheduledAt && isSameDay(new Date(p.scheduledAt), day))
      .sort((a, b) => (a.scheduledAt! < b.scheduledAt! ? -1 : 1))

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="grid grid-cols-7 border-b border-slate-200 bg-white text-xs font-medium text-slate-500">
        {WEEKDAY_LABELS.map((d) => (
          <div key={d} className="px-3 py-2">
            {d}
          </div>
        ))}
      </div>
      <div className="grid flex-1 grid-cols-7 grid-rows-6 overflow-y-auto">
        {days.map((day) => {
          const dayPosts = postsByDay(day)
          const inMonth = isSameMonth(day, currentDate)
          const isToday = isSameDay(day, today)
          return (
            <DroppableDay
              key={dateKey(day)}
              id={dateKey(day)}
              className={`group flex min-h-28 flex-col gap-1 border-b border-r border-slate-100 p-1.5 ${
                inMonth ? 'bg-white' : 'bg-slate-50/60'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full text-xs ${
                    isToday
                      ? 'bg-violet-600 font-semibold text-white'
                      : inMonth
                        ? 'text-slate-600'
                        : 'text-slate-300'
                  }`}
                >
                  {format(day, 'd')}
                </span>
                <button
                  onClick={() => onDayClick(day)}
                  className="rounded p-0.5 text-slate-300 opacity-0 hover:bg-slate-100 hover:text-violet-600 group-hover:opacity-100"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="flex flex-1 flex-col gap-1">
                {dayPosts.map((post) => (
                  <DraggablePostCard
                    key={post.id}
                    post={post}
                    onClick={() => onPostClick(post)}
                    compact
                  />
                ))}
              </div>
            </DroppableDay>
          )
        })}
      </div>
    </div>
  )
}
