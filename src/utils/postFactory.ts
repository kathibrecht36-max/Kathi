import { v4 as uuid } from 'uuid'
import type {
  FacebookContent,
  InstagramContent,
  PinterestContent,
  Platform,
  PlatformContentMap,
  Post,
  TikTokContent,
} from '../types'

export function createDefaultPlatformContent<P extends Platform>(
  platform: P
): PlatformContentMap[P] {
  switch (platform) {
    case 'instagram':
      return {
        caption: '',
        hashtags: '',
        postType: 'feed',
        location: '',
      } as InstagramContent as PlatformContentMap[P]
    case 'facebook':
      return {
        caption: '',
        hashtags: '',
        postType: 'feed',
        page: '',
      } as FacebookContent as PlatformContentMap[P]
    case 'pinterest':
      return {
        caption: '',
        hashtags: '',
        pinTitle: '',
        description: '',
        board: '',
        targetUrl: '',
      } as PinterestContent as PlatformContentMap[P]
    case 'tiktok':
      return {
        caption: '',
        hashtags: '',
        soundNote: '',
        coverAssetId: null,
      } as TikTokContent as PlatformContentMap[P]
    default:
      throw new Error(`Unknown platform: ${platform}`)
  }
}

export function createEmptyPost(overrides: Partial<Post> = {}): Post {
  const now = new Date().toISOString()
  return {
    id: uuid(),
    title: '',
    platforms: [],
    platformContent: {},
    assetIds: [],
    status: 'idea',
    notes: '',
    scheduledAt: null,
    createdAt: now,
    updatedAt: now,
    ...overrides,
  }
}
