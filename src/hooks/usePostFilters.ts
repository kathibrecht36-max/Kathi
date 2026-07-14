import { useMemo, useState } from 'react'
import type { Platform, Post, PostStatus } from '../types'

export function usePostFilters(posts: Post[]) {
  const [activePlatforms, setActivePlatforms] = useState<Platform[]>([])
  const [activeStatuses, setActiveStatuses] = useState<PostStatus[]>([])

  const togglePlatform = (p: Platform) =>
    setActivePlatforms((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
    )

  const toggleStatus = (s: PostStatus) =>
    setActiveStatuses((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    )

  const reset = () => {
    setActivePlatforms([])
    setActiveStatuses([])
  }

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      if (
        activePlatforms.length > 0 &&
        !post.platforms.some((p) => activePlatforms.includes(p))
      ) {
        return false
      }
      if (activeStatuses.length > 0 && !activeStatuses.includes(post.status)) {
        return false
      }
      return true
    })
  }, [posts, activePlatforms, activeStatuses])

  return {
    activePlatforms,
    activeStatuses,
    togglePlatform,
    toggleStatus,
    reset,
    filteredPosts,
  }
}
