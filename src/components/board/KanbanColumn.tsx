import { useDroppable } from '@dnd-kit/core'
import type { Post, PostStatus } from '../../types'
import { STATUS_META } from '../../constants/platforms'
import { DraggablePostCard } from '../calendar/DraggablePostCard'

interface Props {
  status: PostStatus
  posts: Post[]
  onPostClick: (post: Post) => void
}

export function KanbanColumn({ status, posts, onPostClick }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id: `status:${status}` })
  const meta = STATUS_META[status]

  return (
    <div className="flex w-72 shrink-0 flex-col rounded-lg bg-slate-100">
      <div className="flex items-center justify-between px-3 py-2.5">
        <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${meta.color}`}>
          {meta.label}
        </span>
        <span className="text-xs text-slate-400">{posts.length}</span>
      </div>
      <div
        ref={setNodeRef}
        className={`flex flex-1 flex-col gap-2 overflow-y-auto p-2 pt-0 ${
          isOver ? 'bg-violet-50' : ''
        }`}
      >
        {posts.map((post) => (
          <DraggablePostCard key={post.id} post={post} onClick={() => onPostClick(post)} />
        ))}
        {posts.length === 0 && (
          <p className="mt-6 text-center text-xs text-slate-300">Keine Posts</p>
        )}
      </div>
    </div>
  )
}
