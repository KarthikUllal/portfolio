
import { defineType, defineField } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',

  groups: [
    { name: 'branding', title: 'Branding' },
    { name: 'hero', title: 'Hero Section' },
    { name: 'about', title: 'About Section' },
    { name: 'contact', title: 'Contact Section' },
    { name: 'footer', title: 'Footer' },
    { name: 'sections', title: 'Section Management' },
  ],

  fields: [
    // Branding
    defineField({
      name: 'siteName',
      title: 'Website Name',
      type: 'string',
      group: 'branding',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      group: 'branding',
      options: { hotspot: true },
    }),

    // Hero Section
    defineField({
      name: 'heroHeading',
      title: 'Main Heading',
      type: 'text',
      rows: 3,
      group: 'hero',
    }),

    defineField({
      name: 'heroSubtitle',
      title: 'Subtitle',
      type: 'text',
      rows: 3,
      group: 'hero',
    }),

    defineField({
      name: 'heroBackgroundImage',
      title: 'Background Image',
      type: 'image',
      group: 'hero',
      options: { hotspot: true },
    }),

    defineField({
      name: 'heroBackgroundVideo',
      title: 'Background Video URL',
      type: 'url',
      group: 'hero',
      description: 'Optional. Takes priority over the background image when supported.',
    }),

    defineField({
      name: 'heroButtonText',
      title: 'Button Text',
      type: 'string',
      group: 'hero',
    }),

    defineField({
      name: 'heroButtonLink',
      title: 'Button Link',
      type: 'string',
      group: 'hero',
      description: 'Example: #work or an external URL.',
    }),

    // About Section
    defineField({
      name: 'aboutHeading',
      title: 'About Heading',
      type: 'string',
      group: 'about',
    }),

    defineField({
      name: 'aboutDescription',
      title: 'About Description',
      type: 'array',
      group: 'about',
      of: [{ type: 'block' }],
    }),

    defineField({
      name: 'aboutImage',
      title: 'Profile / About Image',
      type: 'image',
      group: 'about',
      options: { hotspot: true },
    }),

    defineField({
      name: 'skills',
      title: 'Skills',
      type: 'array',
      group: 'about',
      of: [{ type: 'string' }],
    }),

    defineField({
      name: 'statistics',
      title: 'Statistics',
      type: 'array',
      group: 'about',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'value',
              title: 'Value',
              type: 'string',
            }),
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
            }),
          ],
          preview: {
            select: {
              title: 'value',
              subtitle: 'label',
            },
          },
        },
      ],
    }),

    // Contact Section
    defineField({
      name: 'contactHeading',
      title: 'Contact Heading',
      type: 'text',
      rows: 3,
      group: 'contact',
    }),

    defineField({
      name: 'contactDescription',
      title: 'Contact Description',
      type: 'text',
      rows: 3,
      group: 'contact',
    }),

    defineField({
      name: 'contactEmail',
      title: 'Contact Email',
      type: 'string',
      group: 'contact',
    }),

    defineField({
  name: 'contactPhone',
  title: 'Contact Phone Numbers',
  type: 'array',
  group: 'contact',
  of: [{ type: 'string' }],
  description: 'Add one or more phone numbers with country code.',
}),

    defineField({
      name: 'socialLinks',
      title: 'Social Media Links',
      type: 'array',
      group: 'contact',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'platform',
              title: 'Platform',
              type: 'string',
              options: {
                list: [
                  { title: 'Instagram', value: 'instagram' },
                  { title: 'YouTube', value: 'youtube' },
                  { title: 'LinkedIn', value: 'linkedin' },
                  { title: 'Behance', value: 'behance' },
                  { title: 'Vimeo', value: 'vimeo' },
                  { title: 'Other', value: 'other' },
                ],
              },
            }),
            defineField({
              name: 'url',
              title: 'Profile URL',
              type: 'url',
            }),
          ],
          preview: {
            select: {
              title: 'platform',
              subtitle: 'url',
            },
          },
        },
      ],
    }),

    // Footer
    defineField({
      name: 'footerDescription',
      title: 'Footer Description',
      type: 'text',
      rows: 2,
      group: 'footer',
    }),

    defineField({
      name: 'copyrightText',
      title: 'Copyright Text',
      type: 'string',
      group: 'footer',
    }),

    // Section Management
    defineField({
      name: 'sections',
      title: 'Homepage Sections',
      type: 'array',
      group: 'sections',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'sectionId',
              title: 'Section',
              type: 'string',
              options: {
                list: [
                  { title: 'Hero', value: 'hero' },
                  { title: 'Work', value: 'work' },
                  { title: 'About', value: 'about' },
                  { title: 'Contact', value: 'contact' },
                ],
              },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'enabled',
              title: 'Visible',
              type: 'boolean',
              initialValue: true,
            }),
            defineField({
              name: 'order',
              title: 'Display Order',
              type: 'number',
              initialValue: 0,
            }),
          ],
          preview: {
            select: {
              title: 'sectionId',
              enabled: 'enabled',
              order: 'order',
            },
            prepare({ title, enabled, order }) {
              return {
                title: title || 'Section',
                subtitle: `${enabled ? 'Visible' : 'Hidden'} · Order: ${order ?? 0}`,
              }
            },
          },
        },
      ],
    }),
  ],

  preview: {
    prepare() {
      return {
        title: 'Site Settings',
      }
    },
  },
})
