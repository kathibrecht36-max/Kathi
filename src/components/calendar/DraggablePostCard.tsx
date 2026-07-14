import { useDraggable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import type { Post } from '../../types'
import { PostCard } from '../post/PostCard'

interface Props {
  post: Post
  onClick: () => void
  compact?: boolean
}

export function DraggablePostCard({ post, onClick, compact }: Props) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: post.id,
  })

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Translate.toString(transform),
        opacity: isDragging ? 0.4 : 1,
      }}
      {...listeners}
      {...attributes}
      className="touch-none"
    >
      <PostCard post={post} onClick={onClick} compact={compact} />
    </div>
  )
}
