import { notFound } from 'next/navigation'
import React from 'react'

import { getCachedGlobal } from '@/utilities/getGlobals'
import { LandingHeader } from '@/components/LandingHeader'
import { LandingFooter } from '@/components/LandingFooter'

const validLocales = ['ar', 'en'] as const

type Args = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export const dynamic = 'force-dynamic'

export default async function LocaleLayout({ children, params }: Args) {
  const { locale } = await params

  if (!validLocales.includes(locale as 'ar' | 'en')) {
    notFound()
  }

  let landingPage: any = null
  try {
    landingPage = await getCachedGlobal('landing-page', 1, locale)()
  } catch {
    // Global may not exist yet in database
  }

  const navItems =
    landingPage?.header?.navItems?.map((item: any) => ({
      label: item.label || '',
      sectionId: item.sectionId || '',
    })) || []

  const logoImage = landingPage?.header?.logoImage
  const logoUrl = typeof logoImage === 'object' && logoImage !== null ? logoImage.url : null

  const footerData = landingPage?.footer
  const footerText = footerData?.text || null
  const socialLinks = footerData?.socialLinks || []

  return (
    <>
      <LandingHeader navItems={navItems} locale={locale} logoUrl={logoUrl} />
      <main className="flex-1">{children}</main>
      <LandingFooter text={footerText} socialLinks={socialLinks} />
    </>
  )
}
