import { useEffect } from 'react'

type VideoProvider = 'youtube' | 'vimeo' | 'direct'

interface VideoConfig {
  provider: VideoProvider
  videoId?: string // For YouTube/Vimeo
  src?: string // For direct video URLs
  autoplay?: boolean
  controls?: boolean
  muted?: boolean
  loop?: boolean
  startTime?: number // In seconds
}

interface VideoPopupProps {
  isOpen: boolean
  onClose: () => void
  video: VideoConfig
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  overlayOpacity?: number // 0-100
  enableBlur?: boolean
  closeOnOverlayClick?: boolean
  closeOnEscape?: boolean
  showCloseButton?: boolean
  className?: string
  title?: string
}

const SIZE_CLASSES = {
  sm: 'max-w-2xl',
  md: 'max-w-4xl',
  lg: 'max-w-6xl',
  xl: 'max-w-7xl',
  full: 'max-w-full'
}

export default function VideoPopup({
  isOpen,
  onClose,
  video,
  size = 'md',
  overlayOpacity = 80,
  enableBlur = true,
  closeOnOverlayClick = true,
  closeOnEscape = true,
  showCloseButton = true,
  className = '',
  title = 'Video player'
}: VideoPopupProps) {
  // Handle escape key
  useEffect(() => {
    if (!isOpen || !closeOnEscape) return

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen, closeOnEscape, onClose])

  // Prevent body scroll when popup is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  if (!isOpen) return null

  const generateVideoSrc = () => {
    const { provider, videoId, src, autoplay = true, controls = true, muted = false, loop = false, startTime = 0 } = video

    switch (provider) {
      case 'youtube':
        {
          if (!videoId) return ''
          const youtubeParams = new URLSearchParams({
            autoplay: autoplay ? '1' : '0',
            controls: controls ? '1' : '0',
            rel: '0',
            modestbranding: '1',
            mute: muted ? '1' : '0',
            loop: loop ? '1' : '0',
            start: startTime.toString()
          })
          return `https://www.youtube.com/embed/${videoId}?${youtubeParams}`
        }

      case 'vimeo':
        {
          if (!videoId) return ''
          const vimeoParams = new URLSearchParams({
            autoplay: autoplay ? '1' : '0',
            controls: controls ? '1' : '0',
            muted: muted ? '1' : '0',
            loop: loop ? '1' : '0'
          })
          return `https://player.vimeo.com/video/${videoId}?${vimeoParams}`
        }

      case 'direct':
        return src || ''

      default:
        return ''
    }
  }

  const overlayClass = `absolute inset-0 bg-black/${overlayOpacity} ${enableBlur ? 'backdrop-blur-sm' : ''}`

  return (
    <div className="z-50 fixed inset-0 flex justify-center items-center">
      {/* Dark overlay */}
      <div
        className={overlayClass}
        onClick={closeOnOverlayClick ? onClose : undefined}
        role="button"
        tabIndex={-1}
        aria-label="Close video overlay"
      />

      {/* Video container */}
      <div className={`z-10 relative mx-4 w-full ${SIZE_CLASSES[size]} ${className}`}>
        {/* Close button */}
        {showCloseButton && (
          <button
            onClick={onClose}
            className="-top-2 left-full z-20 absolute p-1 rounded-full focus:outline-none focus:ring-2 focus:ring-white/20 text-white hover:text-gray-300 transition-colors"
            aria-label="Close video"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}

        {/* Video container */}
        <div className="relative bg-black shadow-2xl rounded-lg aspect-video overflow-hidden">
          {video.provider === 'direct' ? (
            <video
              src={generateVideoSrc()}
              controls={video.controls}
              autoPlay={video.autoplay}
              muted={video.muted}
              loop={video.loop}
              className="absolute inset-0 w-full h-full"
              title={title}
            />
          ) : (
            <iframe
              src={generateVideoSrc()}
              title={title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          )}
        </div>
      </div>
    </div>
  )
}
