'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

export function SetLocaleAttrs() {
  const pathname = usePathname()

  useEffect(() => {
    const match = pathname.match(/^\/(ar|en)/)
    const locale = match ? match[1] : 'ar'
    const isRTL = locale === 'ar'

    document.documentElement.lang = locale
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr'
  }, [pathname])

  return null
}
