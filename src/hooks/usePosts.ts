import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db/db'
import { postsRepo } from '../db/repository'
import type { Post } from '../types'

export function usePosts() {
  const posts = useLiveQuery(() => db.posts.toArray(), [], [])

  return {
    posts: posts ?? [],
    loading: posts === undefined,
    savePost: (post: Post) => postsRepo.upsert({ ...post, updatedAt: new Date().toISOString() }),
    deletePost: (id: string) => postsRepo.remove(id),
  }
}
