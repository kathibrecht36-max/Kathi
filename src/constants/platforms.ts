import type { Platform, PostStatus } from '../types'

export interface PlatformMeta {
  id: Platform
  label: string
  color: string
  bg: string
  border: string
  text: string
  captionLimit: number
  hashtagLimit?: number
}

export const PLATFORM_META: Record<Platform, PlatformMeta> = {
  instagram: {
    id: 'instagram',
    label: 'Instagram',
    color: '#E1306C',
    bg: 'bg-pink-100',
    border: 'border-pink-400',
    text: 'text-pink-700',
    captionLimit: 2200,
  },
  facebook: {
    id: 'facebook',
    label: 'Facebook',
    color: '#1877F2',
    bg: 'bg-blue-100',
    border: 'border-blue-400',
    text: 'text-blue-700',
    captionLimit: 63206,
  },
  pinterest: {
    id: 'pinterest',
    label: 'Pinterest',
    color: '#E60023',
    bg: 'bg-red-100',
    border: 'border-red-400',
    text: 'text-red-700',
    captionLimit: 500,
  },
  tiktok: {
    id: 'tiktok',
    label: 'TikTok',
    color: '#000000',
    bg: 'bg-slate-200',
    border: 'border-slate-500',
    text: 'text-slate-800',
    captionLimit: 2200,
  },
}

export interface StatusMeta {
  id: PostStatus
  label: string
  color: string
}

export const STATUS_META: Record<PostStatus, StatusMeta> = {
  idea: { id: 'idea', label: 'Idee', color: 'bg-slate-200 text-slate-700' },
  draft: { id: 'draft', label: 'Entwurf', color: 'bg-amber-100 text-amber-700' },
  ready: { id: 'ready', label: 'Bereit', color: 'bg-sky-100 text-sky-700' },
  scheduled: { id: 'scheduled', label: 'Geplant', color: 'bg-indigo-100 text-indigo-700' },
  published: { id: 'published', label: 'Veröffentlicht', color: 'bg-emerald-100 text-emerald-700' },
  archived: { id: 'archived', label: 'Archiviert', color: 'bg-gray-200 text-gray-600' },
}

export const BOARD_STATUSES: PostStatus[] = ['idea', 'draft', 'ready', 'scheduled', 'published']
