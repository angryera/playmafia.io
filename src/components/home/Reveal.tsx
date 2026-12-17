import { type ElementType, type ReactNode, type CSSProperties } from 'react'
import { useInView } from '../../hooks/useInView'

interface RevealProps {
  children: ReactNode
  as?: ElementType
  delay?: number
  className?: string
}

/** Fades + lifts its children in when scrolled into view. */
export default function Reveal({ children, as: Tag = 'div', delay = 0, className = '' }: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>()
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? 'is-visible' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'left',
}: {
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  align?: 'left' | 'center'
}) {
  const center = align === 'center'
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-3xl`}>
      <p className={`flex items-center gap-3 mb-5 eyebrow text-gold ${center ? 'justify-center' : ''}`}>
        <span className="bg-gold/60 w-8 h-px" />
        {eyebrow}
        {center && <span className="bg-gold/60 w-8 h-px" />}
      </p>
      <h2 className="font-display font-bold text-bone text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
        {title}
      </h2>
      {lead && <p className="mt-6 font-body text-smoke text-base sm:text-lg leading-relaxed">{lead}</p>}
    </Reveal>
  )
}
