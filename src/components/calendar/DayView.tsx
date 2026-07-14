import { Plus } from 'lucide-react'
import type { Post } from '../../types'
import { dateKey, formatDe, isSameDay } from '../../utils/dateUtils'
import { DraggablePostCard } from './DraggablePostCard'
import { DroppableDay } from './DroppableDay'

interface Props {
  currentDate: Date
  posts: Post[]
  onDayClick: (day: Date) => void
  onPostClick: (post: Post) => void
}

export function DayView({ currentDate, posts, onDayClick, onPostClick }: Props) {
  const dayPosts = posts
    .filter((p) => p.scheduledAt && isSameDay(new Date(p.scheduledAt), currentDate))
    .sort((a, b) => (a.scheduledAt! < b.scheduledAt! ? -1 : 1))

  return (
    <div className="flex flex-1 justify-center overflow-y-auto bg-white p-6">
      <DroppableDay id={dateKey(currentDate)} className="w-full max-w-xl rounded-lg">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-800">
            {formatDe(currentDate, 'EEEE, d. MMMM yyyy')}
          </h2>
          <button
            onClick={() => onDayClick(currentDate)}
            className="flex items-center gap-1 rounded-md bg-violet-50 px-3 py-1.5 text-sm font-medium text-violet-700 hover:bg-violet-100"
          >
            <Plus className="h-4 w-4" />
            Post hinzufügen
          </button>
        </div>
        <div className="flex flex-col gap-2">
          {dayPosts.map((post) => (
            <DraggablePostCard key={post.id} post={post} onClick={() => onPostClick(post)} />
          ))}
          {dayPosts.length === 0 && (
            <p className="mt-10 text-center text-sm text-slate-300">
              Keine Posts für diesen Tag geplant.
            </p>
          )}
        </div>
      </DroppableDay>
    </div>
  )
}
