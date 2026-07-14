import type { ReactNode } from 'react'

interface Props {
  className?: string
  children: ReactNode
}

export function Badge({ className = '', children }: Props) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${className}`}
    >
      {children}
    </span>
  )
}
