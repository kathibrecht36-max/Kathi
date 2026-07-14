import { useEffect, useState } from 'react'
import { Trash2 } from 'lucide-react'
import { Modal } from '../common/Modal'
import { PlatformIcon } from '../common/PlatformIcon'
import { MediaUploader } from './MediaUploader'
import { PlatformFieldsPanel } from './PlatformFieldsPanel'
import { PLATFORM_META, STATUS_META } from '../../constants/platforms'
import {
  PLATFORMS,
  POST_STATUSES,
  type Platform,
  type PlatformContentMap,
  type Post,
} from '../../types'
import { createDefaultPlatformContent, createEmptyPost } from '../../utils/postFactory'

interface Props {
  open: boolean
  onClose: () => void
  onSave: (post: Post) => void
  onDelete?: (id: string) => void
  initialPost?: Post | null
  defaultDate?: Date | null
}

function toLocalInputValue(iso: string | null): string {
  if (!iso) return ''
  const d = new Date(iso)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`
}

export function PostFormModal({
  open,
  onClose,
  onSave,
  onDelete,
  initialPost,
  defaultDate,
}: Props) {
  const [post, setPost] = useState<Post>(() => createEmptyPost())
  const [activeTab, setActiveTab] = useState<Platform | null>(null)

  useEffect(() => {
    if (!open) return
    if (initialPost) {
      setPost(initialPost)
      setActiveTab(initialPost.platforms[0] ?? null)
    } else {
      const fresh = createEmptyPost({
        scheduledAt: defaultDate ? defaultDate.toISOString() : null,
      })
      setPost(fresh)
      setActiveTab(null)
    }
  }, [open, initialPost, defaultDate])

  const togglePlatform = (p: Platform) => {
    setPost((prev) => {
      const has = prev.platforms.includes(p)
      const platforms = has ? prev.platforms.filter((x) => x !== p) : [...prev.platforms, p]
      const platformContent: Partial<PlatformContentMap> = { ...prev.platformContent }
      if (has) {
        delete platformContent[p]
      } else {
        ;(platformContent as Record<Platform, unknown>)[p] = createDefaultPlatformContent(p)
      }
      return { ...prev, platforms, platformContent }
    })
    setActiveTab((prevTab) => {
      if (post.platforms.includes(p)) {
        return prevTab === p ? null : prevTab
      }
      return p
    })
  }

  const handleSave = () => {
    if (post.platforms.length === 0) {
      alert('Bitte mindestens eine Plattform auswählen.')
      return
    }
    onSave(post)
    onClose()
  }

  const isEdit = Boolean(initialPost)

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? 'Post bearbeiten' : 'Neuen Post erstellen'}
      wide
    >
      <div className="space-y-5">
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">
            Interner Titel
          </label>
          <input
            type="text"
            value={post.title}
            onChange={(e) => setPost({ ...post, title: e.target.value })}
            placeholder="z.B. Sommer-Kampagne Teaser"
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-300"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">
            Zielplattform(en)
          </label>
          <div className="flex flex-wrap gap-2">
            {PLATFORMS.map((p) => {
              const meta = PLATFORM_META[p]
              const active = post.platforms.includes(p)
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => togglePlatform(p)}
                  className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${
                    active
                      ? `${meta.bg} ${meta.border} ${meta.text}`
                      : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  <PlatformIcon platform={p} className="h-4 w-4" />
                  {meta.label}
                </button>
              )
            })}
          </div>
        </div>

        {post.platforms.length > 0 && (
          <div>
            <div className="mb-3 flex gap-1 border-b border-slate-200">
              {post.platforms.map((p) => {
                const meta = PLATFORM_META[p]
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setActiveTab(p)}
                    className={`flex items-center gap-1.5 border-b-2 px-3 py-2 text-sm font-medium ${
                      activeTab === p
                        ? `border-violet-600 ${meta.text}`
                        : 'border-transparent text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    <PlatformIcon platform={p} className="h-3.5 w-3.5" />
                    {meta.label}
                  </button>
                )
              })}
            </div>
            {activeTab && post.platformContent[activeTab] && (
              <PlatformFieldsPanel
                key={activeTab}
                platform={activeTab}
                content={post.platformContent[activeTab]!}
                assetIds={post.assetIds}
                onChange={(content) =>
                  setPost((prev) => ({
                    ...prev,
                    platformContent: { ...prev.platformContent, [activeTab]: content },
                  }))
                }
              />
            )}
          </div>
        )}

        <MediaUploader
          selectedAssetIds={post.assetIds}
          onChange={(assetIds) => setPost({ ...post, assetIds })}
        />

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">Status</label>
            <select
              value={post.status}
              onChange={(e) => setPost({ ...post, status: e.target.value as Post['status'] })}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-300"
            >
              {POST_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {STATUS_META[s].label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              Geplantes Datum &amp; Uhrzeit
            </label>
            <input
              type="datetime-local"
              value={toLocalInputValue(post.scheduledAt)}
              onChange={(e) =>
                setPost({
                  ...post,
                  scheduledAt: e.target.value ? new Date(e.target.value).toISOString() : null,
                })
              }
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-300"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">
            Interne Notizen
          </label>
          <textarea
            value={post.notes}
            onChange={(e) => setPost({ ...post, notes: e.target.value })}
            rows={2}
            placeholder="Absprachen im Team, offene Fragen, ..."
            className="w-full resize-none rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-300"
          />
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 pt-4">
          {isEdit && onDelete ? (
            <button
              type="button"
              onClick={() => {
                if (confirm('Diesen Post wirklich löschen?')) {
                  onDelete(post.id)
                  onClose()
                }
              }}
              className="flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
            >
              <Trash2 className="h-4 w-4" />
              Löschen
            </button>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
            >
              Abbrechen
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="rounded-md bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700"
            >
              Speichern
            </button>
          </div>
        </div>
      </div>
    </Modal>
  )
}
