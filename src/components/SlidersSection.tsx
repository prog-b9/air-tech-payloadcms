'use client'

import React from 'react'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'

interface Slide {
  image: {
    url?: string | null
    alt?: string | null
  } | string
  title?: string | null
  description?: string | null
  id?: string | null
}

interface SlidersSectionProps {
  slides: Slide[]
}

export const SlidersSection: React.FC<SlidersSectionProps> = ({ slides }) => {
  if (!slides || slides.length === 0) return null

  return (
    <section id="sliders" className="py-20">
      <div className="container">
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {slides.map((slide, index) => {
              const imageUrl =
                typeof slide.image === 'object' && slide.image !== null
                  ? slide.image.url
                  : undefined
              const imageAlt =
                typeof slide.image === 'object' && slide.image !== null
                  ? (slide.image.alt as string) || ''
                  : ''

              return (
                <CarouselItem key={slide.id ?? index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="overflow-hidden rounded-lg border border-border bg-card">
                    {imageUrl && (
                      <div className="aspect-video overflow-hidden">
                        <img
                          src={imageUrl}
                          alt={imageAlt}
                          className="object-cover w-full h-full transition-transform hover:scale-105"
                        />
                      </div>
                    )}
                    <div className="p-4">
                      {slide.title && (
                        <h3 className="text-lg font-semibold text-card-foreground">
                          {slide.title}
                        </h3>
                      )}
                      {slide.description && (
                        <p className="mt-2 text-sm text-muted-foreground">{slide.description}</p>
                      )}
                    </div>
                  </div>
                </CarouselItem>
              )
            })}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  )
}
