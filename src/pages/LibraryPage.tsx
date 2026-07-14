import { useMemo, useRef, useState } from 'react'
import { Trash2, Upload, X } from 'lucide-react'
import { PageHeader } from '../components/common/PageHeader'
import { useAssets } from '../hooks/useAssets'
import type { Asset } from '../types'

export function LibraryPage() {
  const { assets, objectUrls, addAssets, updateAsset, deleteAsset } = useAssets()
  const inputRef = useRef<HTMLInputElement>(null)
  const [tagFilter, setTagFilter] = useState<string | null>(null)
  const [editingTagsFor, setEditingTagsFor] = useState<Asset | null>(null)
  const [tagInput, setTagInput] = useState('')

  const allTags = useMemo(() => {
    const set = new Set<string>()
    assets.forEach((a) => a.tags.forEach((t) => set.add(t)))
    return Array.from(set).sort()
  }, [assets])

  const visibleAssets = tagFilter
    ? assets.filter((a) => a.tags.includes(tagFilter))
    : assets

  const handleUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return
    await addAssets(files)
  }

  const addTag = () => {
    if (!editingTagsFor || !tagInput.trim()) return
    const tag = tagInput.trim()
    if (!editingTagsFor.tags.includes(tag)) {
      const updated = { ...editingTagsFor, tags: [...editingTagsFor.tags, tag] }
      updateAsset(updated)
      setEditingTagsFor(updated)
    }
    setTagInput('')
  }

  const removeTag = (tag: string) => {
    if (!editingTagsFor) return
    const updated = { ...editingTagsFor, tags: editingTagsFor.tags.filter((t) => t !== tag) }
    updateAsset(updated)
    setEditingTagsFor(updated)
  }

  return (
    <div className="flex h-full flex-col">
      <PageHeader
        title="Content-Bibliothek"
        subtitle="Alle Bilder und Videos, unabhängig vom Kalender – wiederverwendbar für mehrere Posts"
        actions={
          <button
            onClick={() => inputRef.current?.click()}
            className="flex items-center gap-1.5 rounded-md bg-violet-600 px-3 py-2 text-sm font-medium text-white hover:bg-violet-700"
          >
            <Upload className="h-4 w-4" />
            Medien hochladen
          </button>
        }
      />
      <input
        ref={inputRef}
        type="file"
        accept="image/*,video/*"
        multiple
        className="hidden"
        onChange={(e) => {
          void handleUpload(e.target.files)
          e.target.value = ''
        }}
      />

      {allTags.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 bg-white px-6 py-3">
          <span className="mr-1 text-xs font-medium uppercase tracking-wide text-slate-400">
            Tags
          </span>
          <button
            onClick={() => setTagFilter(null)}
            className={`rounded-full border px-2.5 py-1 text-xs font-medium ${
              tagFilter === null
                ? 'border-violet-400 bg-violet-50 text-violet-700'
                : 'border-slate-200 text-slate-500 hover:bg-slate-50'
            }`}
          >
            Alle
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setTagFilter(tag)}
              className={`rounded-full border px-2.5 py-1 text-xs font-medium ${
                tagFilter === tag
                  ? 'border-violet-400 bg-violet-50 text-violet-700'
                  : 'border-slate-200 text-slate-500 hover:bg-slate-50'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-6">
        {visibleAssets.length === 0 ? (
          <p className="mt-16 text-center text-sm text-slate-400">
            Noch keine Medien vorhanden. Lade Bilder oder Videos hoch, um sie hier zu verwalten.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {visibleAssets.map((asset) => (
              <div
                key={asset.id}
                className="group relative overflow-hidden rounded-lg border border-slate-200 bg-white"
              >
                <button
                  onClick={() => {
                    setEditingTagsFor(asset)
                    setTagInput('')
                  }}
                  className="block aspect-square w-full"
                >
                  {asset.type === 'image' ? (
                    <img
                      src={objectUrls.get(asset.id)}
                      alt={asset.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <video src={objectUrls.get(asset.id)} className="h-full w-full object-cover" />
                  )}
                </button>
                <button
                  onClick={() => {
                    if (confirm('Dieses Asset wirklich löschen?')) deleteAsset(asset.id)
                  }}
                  className="absolute right-1.5 top-1.5 rounded-full bg-slate-900/60 p-1 text-white opacity-0 transition-opacity group-hover:opacity-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
                <div className="p-2">
                  <p className="truncate text-xs font-medium text-slate-700">{asset.name}</p>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {asset.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-500"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {editingTagsFor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
          onClick={() => setEditingTagsFor(null)}
        >
          <div
            className="w-full max-w-sm rounded-lg bg-white p-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-800">Tags bearbeiten</h3>
              <button onClick={() => setEditingTagsFor(null)}>
                <X className="h-4 w-4 text-slate-400" />
              </button>
            </div>
            <div className="mb-3 flex flex-wrap gap-1.5">
              {editingTagsFor.tags.map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1 rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-600"
                >
                  {tag}
                  <button onClick={() => removeTag(tag)}>
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addTag()}
                placeholder="z.B. Produktfotos"
                className="flex-1 rounded-md border border-slate-300 px-2.5 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-300"
              />
              <button
                onClick={addTag}
                className="rounded-md bg-violet-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-violet-700"
              >
                Hinzufügen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
