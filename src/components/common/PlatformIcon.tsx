import type { Platform } from '../../types'

interface GlyphProps {
  className?: string
}

function InstagramGlyph({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookGlyph({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M22 12.06C22 6.51 17.52 2 12 2S2 6.51 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94z" />
    </svg>
  )
}

function PinterestGlyph({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.182-.78 1.172-4.97 1.172-4.97s-.299-.6-.299-1.486c0-1.39.806-2.428 1.81-2.428.852 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.499 1.807 1.481 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.176-4.068-2.845 0-4.515 2.135-4.515 4.34 0 .859.331 1.781.744 2.281a.3.3 0 0 1 .069.288c-.076.317-.245.994-.278 1.133-.043.183-.144.222-.332.134-1.24-.577-2.016-2.39-2.016-3.845 0-3.13 2.274-6.007 6.556-6.007 3.442 0 6.117 2.452 6.117 5.73 0 3.42-2.156 6.173-5.148 6.173-1.005 0-1.95-.522-2.273-1.14l-.618 2.356c-.224.862-.83 1.942-1.235 2.6.93.287 1.917.442 2.941.442 5.523 0 10-4.477 10-10S17.523 2 12 2z" />
    </svg>
  )
}

function TikTokGlyph({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M16.5 2h-3.2v13.6c0 1.4-1.14 2.55-2.55 2.55a2.55 2.55 0 0 1-2.55-2.55c0-1.4 1.14-2.55 2.55-2.55.28 0 .55.04.8.13v-3.28a5.7 5.7 0 0 0-.8-.06A5.75 5.75 0 0 0 5 15.6a5.75 5.75 0 0 0 5.75 5.75 5.75 5.75 0 0 0 5.75-5.75V8.35a8.14 8.14 0 0 0 4.5 1.36V6.5a4.94 4.94 0 0 1-4.5-4.5z" />
    </svg>
  )
}

interface Props {
  platform: Platform
  className?: string
}

export function PlatformIcon({ platform, className = 'h-4 w-4' }: Props) {
  switch (platform) {
    case 'instagram':
      return <InstagramGlyph className={className} />
    case 'facebook':
      return <FacebookGlyph className={className} />
    case 'pinterest':
      return <PinterestGlyph className={className} />
    case 'tiktok':
      return <TikTokGlyph className={className} />
  }
}
