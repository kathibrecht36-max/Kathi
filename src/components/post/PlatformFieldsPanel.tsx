import { PLATFORM_META } from '../../constants/platforms'
import type {
  FacebookContent,
  InstagramContent,
  Platform,
  PinterestContent,
  PlatformContentMap,
  TikTokContent,
} from '../../types'
import { CaptionEditor } from './CaptionEditor'
import { HashtagEditor } from './HashtagEditor'
import { useAssets } from '../../hooks/useAssets'

interface Props<P extends Platform> {
  platform: P
  content: PlatformContentMap[P]
  onChange: (content: PlatformContentMap[P]) => void
  assetIds: string[]
}

export function PlatformFieldsPanel<P extends Platform>({
  platform,
  content,
  onChange,
  assetIds,
}: Props<P>) {
  const meta = PLATFORM_META[platform]

  const update = (patch: Partial<PlatformContentMap[P]>) =>
    onChange({ ...content, ...patch })

  return (
    <div className="space-y-4 rounded-lg border border-slate-200 p-4">
      <CaptionEditor
        label={platform === 'pinterest' ? 'Pin-Beschreibung (Kurztext)' : 'Caption'}
        value={content.caption}
        onChange={(caption) => update({ caption } as Partial<PlatformContentMap[P]>)}
        limit={meta.captionLimit}
      />
      <HashtagEditor
        caption={content.caption}
        hashtags={content.hashtags}
        onChange={(hashtags) => update({ hashtags } as Partial<PlatformContentMap[P]>)}
      />

      {platform === 'instagram' && (
        <InstagramExtra
          content={content as unknown as InstagramContent}
          onChange={(patch) => update(patch as Partial<PlatformContentMap[P]>)}
        />
      )}
      {platform === 'facebook' && (
        <FacebookExtra
          content={content as unknown as FacebookContent}
          onChange={(patch) => update(patch as Partial<PlatformContentMap[P]>)}
        />
      )}
      {platform === 'pinterest' && (
        <PinterestExtra
          content={content as unknown as PinterestContent}
          onChange={(patch) => update(patch as Partial<PlatformContentMap[P]>)}
        />
      )}
      {platform === 'tiktok' && (
        <TikTokExtra
          content={content as unknown as TikTokContent}
          onChange={(patch) => update(patch as Partial<PlatformContentMap[P]>)}
          assetIds={assetIds}
        />
      )}
    </div>
  )
}

function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label className="mb-1 block text-xs font-medium text-slate-600">{label}</label>
      {children}
    </div>
  )
}

const inputClass =
  'w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-300'

function InstagramExtra({
  content,
  onChange,
}: {
  content: InstagramContent
  onChange: (patch: Partial<InstagramContent>) => void
}) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Field label="Post-Typ">
        <select
          value={content.postType}
          onChange={(e) =>
            onChange({ postType: e.target.value as InstagramContent['postType'] })
          }
          className={inputClass}
        >
          <option value="feed">Feed</option>
          <option value="story">Story</option>
          <option value="reel">Reel</option>
        </select>
      </Field>
      <Field label="Standort-Tag">
        <input
          type="text"
          value={content.location}
          onChange={(e) => onChange({ location: e.target.value })}
          placeholder="z.B. Berlin, Deutschland"
          className={inputClass}
        />
      </Field>
    </div>
  )
}

function FacebookExtra({
  content,
  onChange,
}: {
  content: FacebookContent
  onChange: (patch: Partial<FacebookContent>) => void
}) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Field label="Post-Typ">
        <select
          value={content.postType}
          onChange={(e) =>
            onChange({ postType: e.target.value as FacebookContent['postType'] })
          }
          className={inputClass}
        >
          <option value="feed">Feed</option>
          <option value="story">Story</option>
        </select>
      </Field>
      <Field label="Verlinkte Seite">
        <input
          type="text"
          value={content.page}
          onChange={(e) => onChange({ page: e.target.value })}
          placeholder="Seitenname"
          className={inputClass}
        />
      </Field>
    </div>
  )
}

function PinterestExtra({
  content,
  onChange,
}: {
  content: PinterestContent
  onChange: (patch: Partial<PinterestContent>) => void
}) {
  return (
    <div className="space-y-3">
      <Field label="Pin-Titel">
        <input
          type="text"
          value={content.pinTitle}
          onChange={(e) => onChange({ pinTitle: e.target.value })}
          className={inputClass}
        />
      </Field>
      <CaptionEditor
        label="Ausführliche Pin-Beschreibung"
        value={content.description}
        onChange={(description) => onChange({ description })}
        limit={500}
        rows={3}
      />
      <div className="grid grid-cols-2 gap-3">
        <Field label="Ziel-Board">
          <input
            type="text"
            value={content.board}
            onChange={(e) => onChange({ board: e.target.value })}
            placeholder="z.B. Rezepte"
            className={inputClass}
          />
        </Field>
        <Field label="Ziel-Link / URL">
          <input
            type="text"
            value={content.targetUrl}
            onChange={(e) => onChange({ targetUrl: e.target.value })}
            placeholder="https://..."
            className={inputClass}
          />
        </Field>
      </div>
    </div>
  )
}

function TikTokExtra({
  content,
  onChange,
  assetIds,
}: {
  content: TikTokContent
  onChange: (patch: Partial<TikTokContent>) => void
  assetIds: string[]
}) {
  const { assets, objectUrls } = useAssets()
  const videoAssets = assetIds
    .map((id) => assets.find((a) => a.id === id))
    .filter((a): a is NonNullable<typeof a> => Boolean(a))

  return (
    <div className="space-y-3">
      <Field label="Sound / Musik-Notiz">
        <input
          type="text"
          value={content.soundNote}
          onChange={(e) => onChange({ soundNote: e.target.value })}
          placeholder="z.B. Original Sound - @creator"
          className={inputClass}
        />
      </Field>
      <Field label="Cover-Bild (aus zugeordneten Medien)">
        {videoAssets.length === 0 ? (
          <p className="text-xs text-slate-400">
            Füge zuerst Medien hinzu, um ein Cover auszuwählen.
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {videoAssets.map((asset) => (
              <button
                type="button"
                key={asset.id}
                onClick={() => onChange({ coverAssetId: asset.id })}
                className={`h-16 w-16 overflow-hidden rounded-md border-2 ${
                  content.coverAssetId === asset.id
                    ? 'border-violet-500'
                    : 'border-transparent'
                }`}
              >
                {asset.type === 'image' ? (
                  <img
                    src={objectUrls.get(asset.id)}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <video src={objectUrls.get(asset.id)} className="h-full w-full object-cover" />
                )}
              </button>
            ))}
          </div>
        )}
      </Field>
    </div>
  )
}
