import { v4 as uuid } from 'uuid'
import { db } from './db'
import type { Asset, AssetType, Post } from '../types'

export const postsRepo = {
  async all(): Promise<Post[]> {
    return db.posts.toArray()
  },
  async get(id: string): Promise<Post | undefined> {
    return db.posts.get(id)
  },
  async upsert(post: Post): Promise<string> {
    return db.posts.put(post)
  },
  async remove(id: string): Promise<void> {
    await db.posts.delete(id)
  },
  async bulkReplace(posts: Post[]): Promise<void> {
    await db.posts.clear()
    await db.posts.bulkPut(posts)
  },
}

export const assetsRepo = {
  async all(): Promise<Asset[]> {
    return db.assets.toArray()
  },
  async get(id: string): Promise<Asset | undefined> {
    return db.assets.get(id)
  },
  async create(file: File, tags: string[] = []): Promise<Asset> {
    const type: AssetType = file.type.startsWith('video') ? 'video' : 'image'
    const asset: Asset = {
      id: uuid(),
      name: file.name,
      type,
      mimeType: file.type,
      data: file,
      tags,
      createdAt: new Date().toISOString(),
    }
    await db.assets.put(asset)
    return asset
  },
  async update(asset: Asset): Promise<void> {
    await db.assets.put(asset)
  },
  async remove(id: string): Promise<void> {
    await db.assets.delete(id)
  },
  async bulkReplace(assets: Asset[]): Promise<void> {
    await db.assets.clear()
    await db.assets.bulkPut(assets)
  },
}
