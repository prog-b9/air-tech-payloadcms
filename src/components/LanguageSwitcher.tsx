'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import React from 'react'
import { Button } from '@/components/ui/button'

interface LanguageSwitcherProps {
  locale: string
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ locale }) => {
  const pathname = usePathname()

  const otherLocale = locale === 'ar' ? 'en' : 'ar'
  const otherLabel = locale === 'ar' ? 'EN' : 'عربي'

  // Replace current locale in pathname with the other locale
  const newPath = pathname.replace(`/${locale}`, `/${otherLocale}`)

  return (
    <Button variant="ghost" size="sm" asChild>
      <Link href={newPath}>{otherLabel}</Link>
    </Button>
  )
}
