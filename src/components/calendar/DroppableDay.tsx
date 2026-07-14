import { useDroppable } from '@dnd-kit/core'
import type { ReactNode } from 'react'

interface Props {
  id: string
  children: ReactNode
  className?: string
}

export function DroppableDay({ id, children, className = '' }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id })

  return (
    <div
      ref={setNodeRef}
      className={`${className} ${isOver ? 'bg-violet-50 ring-2 ring-inset ring-violet-300' : ''}`}
    >
      {children}
    </div>
  )
}
