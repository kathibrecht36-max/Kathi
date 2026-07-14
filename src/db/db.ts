import Dexie, { type Table } from 'dexie'
import type { Asset, Post } from '../types'

export class ContentPlannerDB extends Dexie {
  posts!: Table<Post, string>
  assets!: Table<Asset, string>

  constructor() {
    super('social-content-planner')
    this.version(1).stores({
      posts: 'id, status, scheduledAt, createdAt, *platforms',
      assets: 'id, type, createdAt, *tags',
    })
  }
}

export const db = new ContentPlannerDB()
