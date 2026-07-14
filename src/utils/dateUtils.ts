import {
  addDays,
  addMonths,
  addWeeks,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
  subMonths,
  subWeeks,
} from 'date-fns'
import { de } from 'date-fns/locale'

export const dateKey = (d: Date) => format(d, 'yyyy-MM-dd')

export const formatDe = (d: Date, pattern: string) => format(d, pattern, { locale: de })

export function monthGridDays(current: Date): Date[] {
  const start = startOfWeek(startOfMonth(current), { weekStartsOn: 1 })
  const end = endOfWeek(endOfMonth(current), { weekStartsOn: 1 })
  return eachDayOfInterval({ start, end })
}

export function weekDays(current: Date): Date[] {
  const start = startOfWeek(current, { weekStartsOn: 1 })
  const end = endOfWeek(current, { weekStartsOn: 1 })
  return eachDayOfInterval({ start, end })
}

export function shiftDate(current: Date, view: 'month' | 'week' | 'day', dir: 1 | -1): Date {
  if (view === 'month') return dir === 1 ? addMonths(current, 1) : subMonths(current, 1)
  if (view === 'week') return dir === 1 ? addWeeks(current, 1) : subWeeks(current, 1)
  return addDays(current, dir)
}

export function combineDateAndTime(newDay: Date, referenceIso: string | null): Date {
  const ref = referenceIso ? new Date(referenceIso) : new Date()
  const combined = new Date(newDay)
  combined.setHours(ref.getHours(), ref.getMinutes(), 0, 0)
  return combined
}

export { format, isSameDay, isSameMonth, de }
