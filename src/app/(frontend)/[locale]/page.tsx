import React from 'react'
import { getCachedGlobal } from '@/utilities/getGlobals'

import { HeroSection } from '@/components/HeroSection'
import { AboutSection } from '@/components/AboutSection'
import { SlidersSection } from '@/components/SlidersSection'
import { FormButtonSection } from '@/components/FormButtonSection'

type Args = {
  params: Promise<{ locale: string }>
}

export default async function LandingPage({ params }: Args) {
  const { locale } = await params

  let landingPage: any = null
  try {
    landingPage = await getCachedGlobal('landing-page', 1, locale)()
  } catch {
    // Global may not exist yet in database
  }

  const hero = landingPage?.hero
  const about = landingPage?.about
  const slides = landingPage?.slides || []
  const formButton = landingPage?.formButton

  return (
    <>
      {hero?.title && (
        <HeroSection
          title={hero.title}
          subtitle={hero.subtitle}
          image={hero.image}
        />
      )}

      {about?.title && (
        <AboutSection
          title={about.title}
          description={about.description}
          image={about.image}
        />
      )}

      {slides.length > 0 && <SlidersSection slides={slides} />}

      {formButton?.text && formButton?.url && (
        <FormButtonSection text={formButton.text} url={formButton.url} />
      )}
    </>
  )
}
