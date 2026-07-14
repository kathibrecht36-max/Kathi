import { useRef, useState } from 'react'
import { ImagePlus, X, FolderOpen } from 'lucide-react'
import { useAssets } from '../../hooks/useAssets'
import { AssetPickerModal } from '../library/AssetPickerModal'

interface Props {
  selectedAssetIds: string[]
  onChange: (ids: string[]) => void
}

export function MediaUploader({ selectedAssetIds, onChange }: Props) {
  const { assets, objectUrls, addAssets } = useAssets()
  const inputRef = useRef<HTMLInputElement>(null)
  const [pickerOpen, setPickerOpen] = useState(false)

  const selectedAssets = selectedAssetIds
    .map((id) => assets.find((a) => a.id === id))
    .filter((a): a is NonNullable<typeof a> => Boolean(a))

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return
    const created = await addAssets(files)
    onChange([...selectedAssetIds, ...created.map((a) => a.id)])
  }

  const removeAsset = (id: string) => {
    onChange(selectedAssetIds.filter((a) => a !== id))
  }

  return (
    <div>
      <label className="mb-1 block text-xs font-medium text-slate-600">
        Medien (Bilder/Videos)
      </label>
      <div className="flex flex-wrap gap-2">
        {selectedAssets.map((asset) => (
          <div
            key={asset.id}
            className="group relative h-20 w-20 overflow-hidden rounded-md border border-slate-200 bg-slate-100"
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
            <button
              type="button"
              onClick={() => removeAsset(asset.id)}
              className="absolute right-1 top-1 rounded-full bg-slate-900/60 p-0.5 text-white opacity-0 transition-opacity group-hover:opacity-100"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex h-20 w-20 flex-col items-center justify-center gap-1 rounded-md border-2 border-dashed border-slate-300 text-slate-400 hover:border-violet-400 hover:text-violet-500"
        >
          <ImagePlus className="h-5 w-5" />
          <span className="text-[10px]">Hochladen</span>
        </button>
        <button
          type="button"
          onClick={() => setPickerOpen(true)}
          className="flex h-20 w-20 flex-col items-center justify-center gap-1 rounded-md border-2 border-dashed border-slate-300 text-slate-400 hover:border-violet-400 hover:text-violet-500"
        >
          <FolderOpen className="h-5 w-5" />
          <span className="text-[10px]">Bibliothek</span>
        </button>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*,video/*"
        multiple
        className="hidden"
        onChange={(e) => {
          void handleFiles(e.target.files)
          e.target.value = ''
        }}
      />
      <AssetPickerModal
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        selectedIds={selectedAssetIds}
        onToggle={(id) => {
          if (selectedAssetIds.includes(id)) removeAsset(id)
          else onChange([...selectedAssetIds, id])
        }}
      />
    </div>
  )
}
