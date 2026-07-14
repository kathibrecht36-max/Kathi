import { Check } from 'lucide-react'
import { useAssets } from '../../hooks/useAssets'
import { Modal } from '../common/Modal'

interface Props {
  open: boolean
  onClose: () => void
  selectedIds: string[]
  onToggle: (id: string) => void
}

export function AssetPickerModal({ open, onClose, selectedIds, onToggle }: Props) {
  const { assets, objectUrls } = useAssets()

  return (
    <Modal open={open} onClose={onClose} title="Aus Bibliothek auswählen" wide>
      {assets.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-400">
          Noch keine Assets in der Bibliothek.
        </p>
      ) : (
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-5">
          {assets.map((asset) => {
            const active = selectedIds.includes(asset.id)
            return (
              <button
                key={asset.id}
                type="button"
                onClick={() => onToggle(asset.id)}
                className={`group relative aspect-square overflow-hidden rounded-md border-2 ${
                  active ? 'border-violet-500' : 'border-transparent'
                }`}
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
                {active && (
                  <div className="absolute inset-0 flex items-center justify-center bg-violet-600/40">
                    <Check className="h-6 w-6 text-white" />
                  </div>
                )}
              </button>
            )
          })}
        </div>
      )}
    </Modal>
  )
}
