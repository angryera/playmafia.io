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
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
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

  const overlayStyle = { backgroundColor: `rgba(5,4,3,${overlayOpacity / 100})` }

  return (
    <div className="z-[9999] fixed inset-0 flex justify-center items-center p-4 sm:p-8 font-body" role="dialog" aria-modal="true" aria-label={title}>
      {/* Overlay */}
      <div
        className={`absolute inset-0 pop-in ${enableBlur ? 'backdrop-blur-md' : ''}`}
        style={overlayStyle}
        onClick={closeOnOverlayClick ? onClose : undefined}
        aria-hidden="true"
      />

      <div className={`relative w-full pop-in ${SIZE_CLASSES[size]} ${className}`}>
        {/* Top bar */}
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center gap-3">
            <img src="/assets/imgs/logo.png" alt="" className="rounded-full ring-1 ring-gold/50 w-8 h-8" />
            <div className="leading-tight">
              <p className="eyebrow text-gold">Now playing</p>
              <p className="font-display font-bold text-bone text-lg">{title}</p>
            </div>
          </div>
          {showCloseButton && (
            <button
              onClick={onClose}
              aria-label="Close video"
              className="flex justify-center items-center bg-ink/60 border border-white/15 hover:border-gold/60 rounded-full w-10 h-10 text-bone/80 hover:text-gold transition-colors cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Player */}
        <div className="relative bg-black shadow-[0_40px_140px_-20px_rgba(0,0,0,1),0_0_0_1px_rgba(212,166,74,0.25)] rounded-2xl sm:rounded-3xl aspect-video overflow-hidden">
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
        <p className="hidden sm:block mt-3 text-smoke/60 text-xs text-center">Press Esc or click outside to close</p>
      </div>
    </div>
  )
}
