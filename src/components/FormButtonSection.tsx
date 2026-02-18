import React from 'react'
import { Button } from '@/components/ui/button'

interface FormButtonSectionProps {
  text: string
  url: string
}

export const FormButtonSection: React.FC<FormButtonSectionProps> = ({ text, url }) => {
  return (
    <section id="form" className="py-20 bg-card">
      <div className="container text-center">
        <Button size="lg" asChild>
          <a href={url} target="_blank" rel="noopener noreferrer">
            {text}
          </a>
        </Button>
      </div>
    </section>
  )
}
