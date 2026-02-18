import type { GlobalConfig } from 'payload'

export const LandingPage: GlobalConfig = {
  slug: 'landing-page',
  access: {
    read: () => true,
  },
  fields: [
    // Hero Section
    {
      type: 'group',
      name: 'hero',
      label: 'Hero Section',
      fields: [
        { name: 'title', type: 'text', localized: true, required: true },
        { name: 'subtitle', type: 'text', localized: true },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
    // About Section
    {
      type: 'group',
      name: 'about',
      label: 'About Section',
      fields: [
        { name: 'title', type: 'text', localized: true, required: true },
        { name: 'description', type: 'richText', localized: true },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
    // Sliders Section
    {
      name: 'slides',
      type: 'array',
      label: 'Slides',
      admin: {
        initCollapsed: true,
      },
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        { name: 'title', type: 'text', localized: true },
        { name: 'description', type: 'text', localized: true },
      ],
    },
    // Form Button Section
    {
      type: 'group',
      name: 'formButton',
      label: 'Form Button Section',
      fields: [
        { name: 'text', type: 'text', localized: true, required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
    // Footer
    {
      type: 'group',
      name: 'footer',
      label: 'Footer',
      fields: [
        { name: 'text', type: 'text', localized: true },
        {
          name: 'socialLinks',
          type: 'array',
          admin: {
            initCollapsed: true,
          },
          fields: [
            { name: 'platform', type: 'text', required: true },
            { name: 'url', type: 'text', required: true },
          ],
        },
      ],
    },
    // Header Navigation
    {
      type: 'group',
      name: 'header',
      label: 'Header',
      fields: [
        { name: 'logoImage', type: 'upload', relationTo: 'media' },
        {
          name: 'navItems',
          type: 'array',
          admin: {
            initCollapsed: true,
          },
          fields: [
            { name: 'label', type: 'text', localized: true, required: true },
            { name: 'sectionId', type: 'text', required: true },
          ],
        },
      ],
    },
  ],
}
