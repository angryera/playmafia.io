import { type ReactNode } from 'react'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="bg-black min-h-screen text-white">
      <main className="relative">
        {children}
      </main>
    </div>
  )
}
