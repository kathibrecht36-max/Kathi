import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useState } from 'react'
import { db } from '../db/db'
import { assetsRepo } from '../db/repository'
import type { Asset } from '../types'

export function useAssets() {
  const assets = useLiveQuery(() => db.assets.toArray(), [], [])
  const [objectUrls, setObjectUrls] = useState<Map<string, string>>(new Map())

  useEffect(() => {
    const map = new Map<string, string>()
    for (const asset of assets ?? []) {
      map.set(asset.id, URL.createObjectURL(asset.data))
    }
    setObjectUrls(map)
    return () => {
      for (const url of map.values()) URL.revokeObjectURL(url)
    }
  }, [assets])

  return {
    assets: assets ?? [],
    loading: assets === undefined,
    objectUrls,
    addAssets: async (files: FileList | File[], tags: string[] = []) => {
      const created: Asset[] = []
      for (const file of Array.from(files)) {
        created.push(await assetsRepo.create(file, tags))
      }
      return created
    },
    updateAsset: (asset: Asset) => assetsRepo.update(asset),
    deleteAsset: (id: string) => assetsRepo.remove(id),
  }
}
