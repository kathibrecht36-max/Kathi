import { PLATFORM_META } from '../constants/platforms'
import type { Post } from '../types'

function toIcsDate(iso: string): string {
  const d = new Date(iso)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(
    d.getHours()
  )}${pad(d.getMinutes())}00`
}

function escapeIcsText(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;')
}

export function exportPostsToIcs(posts: Post[]): string {
  const scheduled = posts.filter((p) => p.scheduledAt)

  const events = scheduled
    .map((post) => {
      const platformLabels = post.platforms.map((p) => PLATFORM_META[p].label).join(', ')
      const summary = `[${platformLabels}] ${post.title || 'Ohne Titel'}`
      const description = post.notes || ''
      const start = toIcsDate(post.scheduledAt!)
      return [
        'BEGIN:VEVENT',
        `UID:${post.id}@social-content-planner`,
        `DTSTAMP:${toIcsDate(new Date().toISOString())}`,
        `DTSTART:${start}`,
        `SUMMARY:${escapeIcsText(summary)}`,
        `DESCRIPTION:${escapeIcsText(description)}`,
        'END:VEVENT',
      ].join('\r\n')
    })
    .join('\r\n')

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Social Media Content Planner//DE',
    'CALSCALE:GREGORIAN',
    events,
    'END:VCALENDAR',
  ].join('\r\n')
}

export function downloadIcs(posts: Post[], filename = 'content-plan.ics') {
  const content = exportPostsToIcs(posts)
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
