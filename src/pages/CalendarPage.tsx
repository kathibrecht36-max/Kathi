import { useState } from 'react'
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { PageHeader } from '../components/common/PageHeader'
import { FilterBar } from '../components/common/FilterBar'
import { MonthView } from '../components/calendar/MonthView'
import { WeekView } from '../components/calendar/WeekView'
import { DayView } from '../components/calendar/DayView'
import { PostFormModal } from '../components/post/PostFormModal'
import { usePosts } from '../hooks/usePosts'
import { usePostFilters } from '../hooks/usePostFilters'
import type { Post } from '../types'
import { combineDateAndTime, formatDe, shiftDate } from '../utils/dateUtils'

type ViewMode = 'month' | 'week' | 'day'

export function CalendarPage() {
  const { posts, savePost, deletePost } = usePosts()
  const { activePlatforms, activeStatuses, togglePlatform, toggleStatus, reset, filteredPosts } =
    usePostFilters(posts)

  const [viewMode, setViewMode] = useState<ViewMode>('month')
  const [currentDate, setCurrentDate] = useState(new Date())
  const [formOpen, setFormOpen] = useState(false)
  const [editingPost, setEditingPost] = useState<Post | null>(null)
  const [newPostDate, setNewPostDate] = useState<Date | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } })
  )

  const openNewPost = (day: Date) => {
    setEditingPost(null)
    setNewPostDate(day)
    setFormOpen(true)
  }

  const openEditPost = (post: Post) => {
    setEditingPost(post)
    setNewPostDate(null)
    setFormOpen(true)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (!over) return
    const post = posts.find((p) => p.id === active.id)
    if (!post) return
    const [y, m, d] = String(over.id).split('-').map(Number)
    const targetDay = new Date(y, m - 1, d)
    const newDate = combineDateAndTime(targetDay, post.scheduledAt)
    savePost({ ...post, scheduledAt: newDate.toISOString() })
  }

  const titleLabel =
    viewMode === 'month'
      ? formatDe(currentDate, 'MMMM yyyy')
      : viewMode === 'week'
        ? `Woche vom ${formatDe(currentDate, 'd. MMM yyyy')}`
        : formatDe(currentDate, 'EEEE, d. MMMM yyyy')

  return (
    <div className="flex h-full flex-col">
      <PageHeader
        title="Kalender"
        subtitle="Plane und organisiere deine Social-Media-Inhalte"
        actions={
          <button
            onClick={() => openNewPost(new Date())}
            className="flex items-center gap-1.5 rounded-md bg-violet-600 px-3 py-2 text-sm font-medium text-white hover:bg-violet-700"
          >
            <Plus className="h-4 w-4" />
            Neuer Post
          </button>
        }
      />
      <FilterBar
        activePlatforms={activePlatforms}
        activeStatuses={activeStatuses}
        onTogglePlatform={togglePlatform}
        onToggleStatus={toggleStatus}
        onReset={reset}
      />
      <div className="flex items-center justify-between bg-white px-6 py-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentDate(shiftDate(currentDate, viewMode, -1))}
            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => setCurrentDate(new Date())}
            className="rounded-md px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100"
          >
            Heute
          </button>
          <button
            onClick={() => setCurrentDate(shiftDate(currentDate, viewMode, 1))}
            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <h2 className="ml-2 text-sm font-semibold capitalize text-slate-800">{titleLabel}</h2>
        </div>
        <div className="flex rounded-md border border-slate-200 p-0.5 text-sm">
          {(['month', 'week', 'day'] as ViewMode[]).map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`rounded px-3 py-1 font-medium ${
                viewMode === mode
                  ? 'bg-violet-600 text-white'
                  : 'text-slate-500 hover:bg-slate-100'
              }`}
            >
              {mode === 'month' ? 'Monat' : mode === 'week' ? 'Woche' : 'Tag'}
            </button>
          ))}
        </div>
      </div>

      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        {viewMode === 'month' && (
          <MonthView
            currentDate={currentDate}
            posts={filteredPosts}
            onDayClick={openNewPost}
            onPostClick={openEditPost}
          />
        )}
        {viewMode === 'week' && (
          <WeekView
            currentDate={currentDate}
            posts={filteredPosts}
            onDayClick={openNewPost}
            onPostClick={openEditPost}
          />
        )}
        {viewMode === 'day' && (
          <DayView
            currentDate={currentDate}
            posts={filteredPosts}
            onDayClick={openNewPost}
            onPostClick={openEditPost}
          />
        )}
      </DndContext>

      <PostFormModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSave={savePost}
        onDelete={deletePost}
        initialPost={editingPost}
        defaultDate={newPostDate}
      />
    </div>
  )
}
