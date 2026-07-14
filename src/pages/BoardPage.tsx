import { useState } from 'react'
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import { Plus } from 'lucide-react'
import { PageHeader } from '../components/common/PageHeader'
import { FilterBar } from '../components/common/FilterBar'
import { KanbanColumn } from '../components/board/KanbanColumn'
import { PostFormModal } from '../components/post/PostFormModal'
import { usePosts } from '../hooks/usePosts'
import { usePostFilters } from '../hooks/usePostFilters'
import { BOARD_STATUSES } from '../constants/platforms'
import type { Post, PostStatus } from '../types'

export function BoardPage() {
  const { posts, savePost, deletePost } = usePosts()
  const { activePlatforms, activeStatuses, togglePlatform, toggleStatus, reset, filteredPosts } =
    usePostFilters(posts)

  const [formOpen, setFormOpen] = useState(false)
  const [editingPost, setEditingPost] = useState<Post | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } })
  )

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (!over) return
    const post = posts.find((p) => p.id === active.id)
    if (!post) return
    const targetStatus = String(over.id).replace('status:', '') as PostStatus
    if (post.status === targetStatus) return
    savePost({ ...post, status: targetStatus })
  }

  return (
    <div className="flex h-full flex-col">
      <PageHeader
        title="Board"
        subtitle="Content-Vorbereitung nach Status – von der Idee bis zur Veröffentlichung"
        actions={
          <button
            onClick={() => {
              setEditingPost(null)
              setFormOpen(true)
            }}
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
      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="flex flex-1 gap-3 overflow-x-auto p-4">
          {BOARD_STATUSES.map((status) => (
            <KanbanColumn
              key={status}
              status={status}
              posts={filteredPosts.filter((p) => p.status === status)}
              onPostClick={(post) => {
                setEditingPost(post)
                setFormOpen(true)
              }}
            />
          ))}
        </div>
      </DndContext>
      <PostFormModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSave={savePost}
        onDelete={deletePost}
        initialPost={editingPost}
      />
    </div>
  )
}
