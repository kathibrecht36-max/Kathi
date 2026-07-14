import { db } from '../db/db'
import { assetsRepo, postsRepo } from '../db/repository'
import type { AppExportData, Asset, SerializedAsset } from '../types'

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = reject
    reader.readAsDataURL(blob)
  })
}

async function dataUrlToBlob(dataUrl: string): Promise<Blob> {
  const res = await fetch(dataUrl)
  return res.blob()
}

export async function buildExportData(): Promise<AppExportData> {
  const [posts, assets] = await Promise.all([postsRepo.all(), assetsRepo.all()])
  const serializedAssets: SerializedAsset[] = await Promise.all(
    assets.map(async (asset) => ({
      ...asset,
      data: await blobToDataUrl(asset.data),
    }))
  )
  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    posts,
    assets: serializedAssets,
  }
}

export async function downloadJsonExport() {
  const data = await buildExportData()
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `content-planer-backup-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  URL.revokeObjectURL(url)
}

export async function importJsonBackup(file: File): Promise<{ posts: number; assets: number }> {
  const text = await file.text()
  const data = JSON.parse(text) as AppExportData

  if (!Array.isArray(data.posts) || !Array.isArray(data.assets)) {
    throw new Error('Ungültiges Backup-Format.')
  }

  const restoredAssets: Asset[] = await Promise.all(
    data.assets.map(async (a) => ({
      ...a,
      data: await dataUrlToBlob(a.data),
    }))
  )

  await db.transaction('rw', db.posts, db.assets, async () => {
    await postsRepo.bulkReplace(data.posts)
    await assetsRepo.bulkReplace(restoredAssets)
  })

  return { posts: data.posts.length, assets: restoredAssets.length }
}
