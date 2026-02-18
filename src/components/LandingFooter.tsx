import React from 'react'

interface SocialLink {
  platform: string
  url: string
  id?: string | null
}

interface LandingFooterProps {
  text?: string | null
  socialLinks?: SocialLink[] | null
}

export const LandingFooter: React.FC<LandingFooterProps> = ({ text, socialLinks }) => {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {text && <p className="text-sm text-muted-foreground">{text}</p>}
        {socialLinks && socialLinks.length > 0 && (
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.id ?? link.platform}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.platform}
              </a>
            ))}
          </div>
        )}
      </div>
    </footer>
  )
}
