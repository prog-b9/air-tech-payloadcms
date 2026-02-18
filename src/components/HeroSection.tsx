import React from 'react'
import type { Media as MediaType } from '@/payload-types'

interface HeroSectionProps {
  title: string
  subtitle?: string | null
  image?: MediaType | string | null
}

export const HeroSection: React.FC<HeroSectionProps> = ({ title, subtitle, image }) => {
  const imageUrl = typeof image === 'object' && image !== null ? image.url : undefined

  return (
    <section
      id="hero"
      className="relative flex min-h-[70vh] items-center justify-center overflow-hidden"
    >
      {imageUrl && (
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${imageUrl})` }}
        >
          <div className="absolute inset-0 bg-black/50" />
        </div>
      )}
      <div className="container relative z-10 py-24 text-center">
        <h1
          className={`text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl ${imageUrl ? 'text-white' : 'text-foreground'}`}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className={`mt-6 text-lg sm:text-xl max-w-2xl mx-auto ${imageUrl ? 'text-white/90' : 'text-muted-foreground'}`}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
