export type Platform = 'instagram' | 'facebook' | 'pinterest' | 'tiktok'

export type PostStatus =
  | 'idea'
  | 'draft'
  | 'ready'
  | 'scheduled'
  | 'published'
  | 'archived'

export const POST_STATUSES: PostStatus[] = [
  'idea',
  'draft',
  'ready',
  'scheduled',
  'published',
  'archived',
]

export const PLATFORMS: Platform[] = [
  'instagram',
  'facebook',
  'pinterest',
  'tiktok',
]

export type InstagramPostType = 'feed' | 'story' | 'reel'
export type FacebookPostType = 'feed' | 'story'

export interface BasePlatformContent {
  caption: string
  hashtags: string
}

export interface InstagramContent extends BasePlatformContent {
  postType: InstagramPostType
  location: string
}

export interface FacebookContent extends BasePlatformContent {
  postType: FacebookPostType
  page: string
}

export interface PinterestContent extends BasePlatformContent {
  pinTitle: string
  description: string
  board: string
  targetUrl: string
}

export interface TikTokContent extends BasePlatformContent {
  soundNote: string
  coverAssetId: string | null
}

export interface PlatformContentMap {
  instagram: InstagramContent
  facebook: FacebookContent
  pinterest: PinterestContent
  tiktok: TikTokContent
}

export interface Post {
  id: string
  title: string
  platforms: Platform[]
  platformContent: Partial<PlatformContentMap>
  assetIds: string[]
  status: PostStatus
  notes: string
  scheduledAt: string | null // ISO datetime string
  createdAt: string
  updatedAt: string
}

export type AssetType = 'image' | 'video'

export interface Asset {
  id: string
  name: string
  type: AssetType
  mimeType: string
  data: Blob
  tags: string[]
  createdAt: string
}

export interface AppExportData {
  version: number
  exportedAt: string
  posts: Post[]
  assets: SerializedAsset[]
}

export interface SerializedAsset extends Omit<Asset, 'data'> {
  data: string // base64 data URL for JSON export
}
