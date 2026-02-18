import React from 'react'
import RichText from '@/components/RichText'
import type { Media as MediaType } from '@/payload-types'

interface AboutSectionProps {
  title: string
  description?: any
  image?: MediaType | string | null
}

export const AboutSection: React.FC<AboutSectionProps> = ({ title, description, image }) => {
  const imageUrl = typeof image === 'object' && image !== null ? image.url : undefined

  return (
    <section id="about" className="py-20 bg-card">
      <div className="container">
        <div
          className={`grid gap-12 items-center ${imageUrl ? 'md:grid-cols-2' : 'max-w-3xl mx-auto'}`}
        >
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-card-foreground">
              {title}
            </h2>
            {description && (
              <div className="mt-6 text-muted-foreground prose dark:prose-invert">
                <RichText data={description} />
              </div>
            )}
          </div>
          {imageUrl && (
            <div className="relative aspect-video overflow-hidden rounded-lg">
              <img
                src={imageUrl}
                alt={typeof image === 'object' && image !== null ? (image.alt as string) || '' : ''}
                className="object-cover w-full h-full"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
